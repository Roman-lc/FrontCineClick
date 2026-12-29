import { api, RUTA_LOGIN } from './http';

export async function iniciarSesion(email, password) {
  return api.post(RUTA_LOGIN, { email, password });
}

// Los mismos datos del login (sin el token) si la sesion sigue abierta; si no, 401
export async function getSesion() {
  return api.get('/api/auth/sesion');
}

export async function cerrarSesion() {
  return api.post('/api/auth/logout');
}

export async function registrarCliente(datos) {
  return api.post('/api/clientes', datos);
}

export async function solicitarRecuperacion(email) {
  return api.post('/api/auth/recuperar', { email });
}

export async function validarTokenRecuperacion(token) {
  return api.get(`/api/auth/recuperar/${encodeURIComponent(token)}`);
}

export async function restablecerPassword(token, password) {
  return api.post('/api/auth/restablecer', { token, password });
}
