import { expect, type APIRequestContext } from '@playwright/test';

export const API_URL = 'http://localhost:8080';

export interface Funcion {
  id: number;
  peliculaId: number;
  peliculaTitulo: string;
  cineNombre: string;
  fechaHoraInicio: string;
  estado: string;
  butacasLibres: number;
}

interface Butaca {
  codigo: string;
  disponible: boolean;
}

interface Precio {
  tipo: string;
  precio: number;
}

async function leer<T>(request: APIRequestContext, ruta: string): Promise<T> {
  const respuesta = await request.get(`${API_URL}${ruta}`);
  expect(respuesta.ok(), `GET ${ruta} respondió ${respuesta.status()}`).toBe(true);
  return respuesta.json();
}

/** Fecha local de Buenos Aires en formato AAAA-MM-DD, tantos días después de hoy. */
function fechaEnDias(dias: number): string {
  const fecha = new Date(Date.now() + dias * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }).format(fecha);
}

/**
 * Busca una función con lugar de sobra. Empieza por mañana, para que ninguna arranque en medio del test.
 * Cada test pide una posición distinta y así no compiten por las mismas butacas al correr en paralelo.
 */
export async function buscarFuncion(request: APIRequestContext, posicion: number): Promise<Funcion> {
  const manana = fechaEnDias(1);
  // El selector de días de la película muestra hoy y los cuatro días siguientes
  const limite = fechaEnDias(4);
  const funciones = await leer<Funcion[]>(request, `/api/funciones?desde=${manana}`);
  const candidatas = funciones
    .filter((f) => f.estado === 'PROGRAMADA' && f.butacasLibres >= 20)
    .filter((f) => f.fechaHoraInicio.slice(0, 10) >= manana && f.fechaHoraInicio.slice(0, 10) <= limite)
    .sort((a, b) => a.id - b.id);
  expect(candidatas.length, 'No hay funciones con lugar en los próximos días').toBeGreaterThan(posicion);
  return candidatas[posicion];
}

export async function precioGeneral(request: APIRequestContext, funcionId: number): Promise<number> {
  const precios = await leer<Precio[]>(request, `/api/funciones/${funcionId}/precios`);
  const general = precios.find((p) => p.tipo === 'GENERAL');
  expect(general, 'La función no tiene entrada General').toBeDefined();
  return Number(general!.precio);
}

export async function estaLibre(request: APIRequestContext, funcionId: number, codigo: string): Promise<boolean> {
  const butacas = await leer<Butaca[]>(request, `/api/funciones/${funcionId}/butacas-disponibles`);
  const butaca = butacas.find((b) => b.codigo === codigo);
  expect(butaca, `No existe la butaca ${codigo}`).toBeDefined();
  return butaca!.disponible;
}
