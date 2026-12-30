import { expect, type Page } from '@playwright/test';
import type { Funcion } from './api';

// Cuentas que crea el seed del backend (ver "Cuentas de prueba" en el README)
export const ANA = { email: 'ana@cineclick.com', password: 'ana123' };
export const MARTIN = { email: 'martin@cineclick.com', password: 'martin123' };
export const SOFIA = { email: 'sofia@cineclick.com', password: 'sofia123' };
export const DIEGO = { email: 'diego@cineclick.com', password: 'diego123' };

type Cuenta = typeof ANA;

export const TARJETA_APROBADA = '4111 1111 1111 1111';
export const TARJETA_RECHAZADA = '4000 0000 0000 0002';

export async function completarLogin(page: Page, cuenta: Cuenta) {
  await page.getByLabel('Email').fill(cuenta.email);
  await page.getByLabel('Contraseña', { exact: true }).fill(cuenta.password);
  await page.getByRole('button', { name: 'Ingresar', exact: true }).click();
}

/** Abre la compra de una función sin sesión: el sitio pide el login y después vuelve a la compra. */
export async function entrarALaCompra(page: Page, funcion: Funcion, cuenta: Cuenta) {
  await page.goto(`/compra/${funcion.id}/entradas`);
  await completarLogin(page, cuenta);
  await expect(page.getByRole('heading', { name: 'Entradas', level: 1 })).toBeVisible();
}

export async function elegirEntradasGenerales(page: Page, cantidad: number) {
  const sumar = page.getByRole('button', { name: 'Sumar una entrada General', exact: true });
  for (let i = 0; i < cantidad; i++) await sumar.click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Seleccioná tus butacas' })).toBeVisible();
}

/** Códigos (A1, A2...) de las primeras butacas comunes que el mapa muestra como libres. */
export async function primerasLibres(page: Page, cantidad: number): Promise<string[]> {
  const libres = page.getByRole('button', { name: /^Butaca \w+, disponible$/ });
  await expect(libres.first()).toBeVisible();
  const nombres = await libres.evaluateAll((botones) => botones.map((b) => b.getAttribute('aria-label') ?? ''));
  expect(nombres.length).toBeGreaterThanOrEqual(cantidad);
  return nombres.slice(0, cantidad).map((nombre) => nombre.split(/[ ,]/)[1]);
}

export async function elegirButaca(page: Page, codigo: string) {
  await page.getByRole('button', { name: `Butaca ${codigo}, disponible`, exact: true }).click();
  await expect(page.getByRole('button', { name: `Butaca ${codigo}, seleccionada`, exact: true })).toBeVisible();
}

export async function completarPago(page: Page, numeroTarjeta: string) {
  const anio = String(new Date().getFullYear() + 2).slice(-2);
  await page.getByLabel('Número de tarjeta').fill(numeroTarjeta);
  await page.getByLabel('Vencimiento').fill(`12/${anio}`);
  await page.getByRole('textbox', { name: 'Código de seguridad' }).fill('123');
  await page.getByLabel('Nombre del titular').fill('Titular de Prueba');
  await page.getByLabel('DNI del titular').fill('12345678');
  await page.getByRole('checkbox', { name: /Leí y acepto/ }).check();
  // Solo aparece en las películas con restricción de edad
  const declaracion = page.getByRole('checkbox', { name: /^Declaro que/ });
  if (await declaracion.isVisible()) await declaracion.check();
}

export async function pagar(page: Page) {
  await page.getByRole('button', { name: 'Pagar', exact: true }).click();
}

export function pesos(monto: number): string {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(monto);
}
