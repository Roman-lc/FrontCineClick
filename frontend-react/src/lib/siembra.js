import { guardarSesion } from './sesion';
import { borrarCompra } from '../features/compra/estadoCompra';

// Que tanda de datos de ejemplo uso este navegador la ultima vez.
const CLAVE = 'cineclick_siembra';

export function siembraCambio(siembra) {
  try {
    const anterior = localStorage.getItem(CLAVE);
    return anterior !== null && anterior !== siembra;
  } catch {
    return false;
  }
}

// Si los datos se crearon de nuevo, la cuenta y la reserva guardadas pueden no existir mas, o ser de otra persona.
export function registrarSiembra(siembra) {
  if (siembraCambio(siembra)) {
    guardarSesion(null);
    borrarCompra();
  }
  try {
    localStorage.setItem(CLAVE, siembra);
  } catch {
    // Sin storage tampoco hay sesion guardada que revisar
  }
}
