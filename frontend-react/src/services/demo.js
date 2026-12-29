import { api } from './http';

// EstadoDemoDTO: { lista, siembra }. lista es false mientras el backend no termino de crear los datos de ejemplo;
// siembra cambia cada vez que se vuelven a crear.
export async function getEstadoDemo(milisegundos) {
  return api.get('/api/demo/estado', { signal: AbortSignal.timeout(milisegundos) });
}
