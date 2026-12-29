import { avisarSesionVencida, leerSesion } from '../lib/sesion';

// Cliente HTTP. La URL del backend sale de VITE_API_URL (ver .env.example). Con "/" usa rutas relativas
// (/api/...), que en desarrollo pasan por el proxy de Vite: sirve para abrir el sitio desde un celular.
const API_URL = import.meta.env.VITE_API_URL;
const BASE = API_URL === '/' ? '' : (API_URL ?? '').replace(/\/+$/, '');

if (!API_URL) {
  console.error(
    '[CineClick] Falta la variable VITE_API_URL. Copiá .env.example como .env (o definila en el entorno) y reiniciá Vite. ' +
      'Sin ella no se puede llamar a la API.'
  );
}

export const RUTA_LOGIN = '/api/auth/login';

// Misma forma que ErrorResponseDTO del backend: { status, mensaje, detalles }.
// status 0 significa que no se pudo llegar al servidor.
export class ApiError extends Error {
  constructor(status, mensaje, detalles = []) {
    super(mensaje);
    this.name = 'ApiError';
    this.status = status;
    this.detalles = detalles;
  }
}

// Con sesion iniciada, cada pedido lleva el token que devolvio el login. El backend saca de ahi quien es el usuario.
function cabecerasDeSesion(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  if (!API_URL) throw new ApiError(0, 'Falta configurar la URL de la API (VITE_API_URL)');
  const token = leerSesion()?.token;
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...cabecerasDeSesion(token), ...options.headers },
    });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor');
  }
  if (!res.ok) {
    let cuerpo = {};
    try {
      cuerpo = await res.json();
    } catch {
      // La respuesta de error no trae JSON
    }
    // En el login, un 401 es una contraseña incorrecta y no una sesion vencida
    if (res.status === 401 && token && path !== RUTA_LOGIN) avisarSesionVencida(token);
    throw new ApiError(res.status, cuerpo.mensaje || `Error ${res.status}`, cuerpo.detalles || []);
  }
  if (res.status === 204) return null;
  return res.json();
}

const conCuerpo = (body) => (body === undefined ? undefined : JSON.stringify(body));

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: conCuerpo(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: conCuerpo(body) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: conCuerpo(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
};
