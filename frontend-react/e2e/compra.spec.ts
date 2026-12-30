import { expect, test, type Page } from '@playwright/test';
import { buscarFuncion, estaLibre, precioGeneral } from './apoyo/api';
import {
  ANA,
  DIEGO,
  MARTIN,
  SOFIA,
  TARJETA_APROBADA,
  TARJETA_RECHAZADA,
  completarLogin,
  completarPago,
  elegirButaca,
  elegirEntradasGenerales,
  entrarALaCompra,
  pagar,
  pesos,
  primerasLibres,
} from './apoyo/compra';

test.describe.configure({ mode: 'parallel' });

test('compra completa: del horario a las entradas con QR', async ({ page, request }) => {
  const funcion = await buscarFuncion(request, 0);
  const total = pesos((await precioGeneral(request, funcion.id)) * 2);
  const [fecha, hora] = funcion.fechaHoraInicio.split('T');

  await test.step('elige el cine, el día y el horario', async () => {
    await page.goto(`/peliculas/${funcion.peliculaId}`);
    await page.getByLabel('Horarios en').click();
    await page.getByRole('option', { name: funcion.cineNombre.replace(/^CineClick /, '') }).click();
    await page
      .getByRole('group', { name: 'Día' })
      .getByRole('button', { name: new RegExp(`(^|\\D)${Number(fecha.slice(8))}/`) })
      .click();
    await page.getByRole('button', { name: new RegExp(`^${hora.slice(0, 5)}, `) }).click();
    await page.getByRole('button', { name: 'Comprar entradas' }).click();
  });

  await test.step('ingresa y vuelve a la compra que había empezado', async () => {
    await completarLogin(page, ANA);
    await expect(page).toHaveURL(`/compra/${funcion.id}/entradas`);
  });

  await elegirEntradasGenerales(page, 2);
  const butacas = await primerasLibres(page, 2);

  await test.step('elige dos butacas y las reserva', async () => {
    for (const codigo of butacas) await elegirButaca(page, codigo);
    await page.getByRole('button', { name: 'Continuar' }).click();
    await expect(page).toHaveURL(`/compra/${funcion.id}/pago`);
  });

  await test.step('paga', async () => {
    await completarPago(page, TARJETA_APROBADA);
    await pagar(page);
    await expect(page.getByRole('heading', { name: '¡Compra confirmada!' })).toBeVisible();
  });

  await test.step('recibe una entrada con QR por butaca y el total correcto', async () => {
    for (const codigo of butacas) {
      await expect(page.getByRole('img', { name: `Código QR de la butaca ${codigo}`, exact: true })).toBeVisible();
      expect(await estaLibre(request, funcion.id, codigo)).toBe(false);
    }
    await expect(page.getByRole('term').filter({ hasText: 'Total pagado' }).locator('+ dd')).toHaveText(total);
  });
});

test('pago rechazado: conserva la reserva y permite pagar con otra tarjeta', async ({ page, request }) => {
  const funcion = await buscarFuncion(request, 1);
  await entrarALaCompra(page, funcion, MARTIN);
  await elegirEntradasGenerales(page, 1);
  const [butaca] = await primerasLibres(page, 1);
  await elegirButaca(page, butaca);
  await page.getByRole('button', { name: 'Continuar' }).click();

  await test.step('la tarjeta es rechazada', async () => {
    await completarPago(page, TARJETA_RECHAZADA);
    await pagar(page);
    await expect(page.getByRole('alert').filter({ hasText: 'El pago fue rechazado' })).toBeVisible();
  });

  await test.step('la butaca sigue reservada', async () => {
    await expect(page).toHaveURL(`/compra/${funcion.id}/pago`);
    await expect(page.getByRole('region', { name: 'Butacas' })).toContainText(butaca);
    expect(await estaLibre(request, funcion.id, butaca)).toBe(false);
  });

  await test.step('con otra tarjeta termina la compra', async () => {
    await page.getByLabel('Número de tarjeta').fill(TARJETA_APROBADA);
    await pagar(page);
    await expect(page.getByRole('heading', { name: '¡Compra confirmada!' })).toBeVisible();
    await expect(page.getByRole('img', { name: `Código QR de la butaca ${butaca}`, exact: true })).toBeVisible();
  });
});

test('dos personas eligen la misma butaca: solo una la reserva', async ({ browser, request }) => {
  const funcion = await buscarFuncion(request, 2);
  // Cada contexto es un navegador aparte, con su propia sesión
  const contextos = await Promise.all([browser.newContext(), browser.newContext()]);
  const [sofia, diego] = await Promise.all(contextos.map((contexto) => contexto.newPage()));
  const personas = [sofia, diego];

  await Promise.all([entrarALaCompra(sofia, funcion, SOFIA), entrarALaCompra(diego, funcion, DIEGO)]);
  await Promise.all(personas.map((pagina) => elegirEntradasGenerales(pagina, 1)));
  const [butaca] = await primerasLibres(sofia, 1);
  await Promise.all(personas.map((pagina) => elegirButaca(pagina, butaca)));

  const codigos = await test.step('las dos reservan al mismo tiempo', async () => {
    await soltarJuntas(personas);
    const respuestas = personas.map((pagina) => pagina.waitForResponse(esReserva));
    await Promise.all(personas.map((pagina) => pagina.getByRole('button', { name: 'Continuar' }).click()));
    return (await Promise.all(respuestas)).map((respuesta) => respuesta.status());
  });

  expect([...codigos].sort()).toEqual([201, 409]);
  const gano = personas[codigos.indexOf(201)];
  const perdio = personas[codigos.indexOf(409)];

  await expect(gano).toHaveURL(`/compra/${funcion.id}/pago`);
  await expect(perdio.getByRole('alert')).toHaveText('Esa butaca se acaba de ocupar. Elegí otra');
  await expect(perdio.getByRole('button', { name: `Butaca ${butaca}, no disponible`, exact: true })).toBeDisabled();
  await expect(perdio.getByRole('button', { name: 'Continuar' })).toBeDisabled();

  await Promise.all(contextos.map((contexto) => contexto.close()));
});

const esReserva = (respuesta: { url(): string; request(): { method(): string } }) =>
  new URL(respuesta.url()).pathname === '/api/compras' && respuesta.request().method() === 'POST';

/** Frena el pedido de reserva de cada página hasta que llegaron todos, y ahí los manda juntos al backend. */
async function soltarJuntas(paginas: Page[]) {
  let esperando = 0;
  let soltar = () => {};
  const todasListas = new Promise<void>((resolver) => {
    soltar = resolver;
  });
  for (const pagina of paginas) {
    await pagina.route('**/api/compras', async (ruta) => {
      if (ruta.request().method() === 'POST') {
        esperando += 1;
        if (esperando === paginas.length) soltar();
        await todasListas;
      }
      await ruta.continue();
    });
  }
}
