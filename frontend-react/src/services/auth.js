import { api, RUTA_LOGIN } from './http';

// LoginResponseDTO: { usuarioId, clienteId (null para ADMIN), nombre, apellido, nombreCompleto,
//   email, rol: 'ADMIN' | 'CLIENTE', mensaje, token }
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

// ClienteRequestDTO: { nombre, apellido, email, password, telefono }
export async function registrarCliente(datos) {
  return api.post('/api/clientes', datos);
}


export async function solicitarRecuperacion(email) {
  return api.post('/api/auth/recuperar-password', { email });
}

export async function restablecerPassword(token, nuevaPassword) {
  return api.post('/api/auth/restablecer-password', { token, nuevaPassword });
}
