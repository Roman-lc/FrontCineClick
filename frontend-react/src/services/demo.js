import { api } from './http';

// EstadoDemoDTO: { lista, siembra }. lista es false mientras el backend no termino de crear los datos de ejemplo;
// siembra cambia cada vez que se vuelven a crear.
export async function getEstadoDemo(milisegundos) {
  return api.get('/api/demo/estado', { signal: AbortSignal.timeout(milisegundos) });
}

export async function getMailsActivos() {
  const { activos } = await api.get('/api/demo/mails');
  return activos === true;
}

export async function pedirComprobante(compraId, email) {
  return api.post(`/api/demo/compras/${compraId}/comprobante`, { email });
}
