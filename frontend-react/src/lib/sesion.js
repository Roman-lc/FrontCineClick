// Sesion guardada en el navegador. La lee AuthContext para la interfaz y http.js para mandar el token.
const CLAVE = 'cineclick_user';

export function leerSesion() {
  try {
    const raw = localStorage.getItem(CLAVE);
    const usuario = raw ? JSON.parse(raw) : null;
    // Una sesion sin token es de una version anterior del sitio y el backend ya no la acepta
    return usuario?.token ? usuario : null;
  } catch {
    return null;
  }
}

export function guardarSesion(usuario) {
  try {
    if (usuario) localStorage.setItem(CLAVE, JSON.stringify(usuario));
    else localStorage.removeItem(CLAVE);
  } catch {
    // Sin acceso al storage la sesion dura hasta recargar
  }
}

// http.js avisa por aca cuando el backend ya no reconoce el token (vencio o la base se creo de nuevo).
let alVencer = null;

export function escucharSesionVencida(funcion) {
  alVencer = funcion;
  return () => {
    if (alVencer === funcion) alVencer = null;
  };
}

export function avisarSesionVencida(token) {
  // Si mientras tanto se inicio otra sesion, la respuesta vieja no la tiene que cerrar
  if (leerSesion()?.token === token) alVencer?.();
}
