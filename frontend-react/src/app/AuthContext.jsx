import { useCallback, useEffect, useState } from 'react';
import { useToast } from '../components/ui/useToast';
import { borrarCompra } from '../features/compra/estadoCompra';
import { escucharSesionVencida, guardarSesion, leerSesion } from '../lib/sesion';
import { cerrarSesion, getSesion } from '../services/auth';
import { AuthContext } from './useAuth';

// data: LoginResponseDTO
const usuarioDesde = (data, token) => ({
  usuarioId: data.usuarioId ?? null,
  clienteId: data.clienteId ?? null,
  nombre: data.nombre || data.nombreCompleto || data.email,
  apellido: data.apellido || '',
  email: data.email || '',
  rol: data.rol || '',
  token,
});

// La sesion se guarda en el momento del login, antes de que las pantallas siguientes pidan datos con el token.
// Lo que hay en el navegador es solo para la interfaz: los permisos los decide el backend a partir del token.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(leerSesion);
  const [sesionVencida, setSesionVencida] = useState(false);
  const { mostrarAviso } = useToast();

  const login = (data) => {
    const usuario = usuarioDesde(data, data.token);
    guardarSesion(usuario);
    setSesionVencida(false);
    setUser(usuario);
  };

  const logout = () => {
    cerrarSesion().catch(() => {});
    guardarSesion(null);
    setUser(null);
  };

  // Las rutas que piden sesion (App.jsx) llevan solas al login
  useEffect(() =>
    escucharSesionVencida(() => {
      guardarSesion(null);
      borrarCompra();
      setSesionVencida(true);
      setUser(null);
      mostrarAviso('Tu sesión venció. Volvé a ingresar.', 'info');
    }),
  );

  // Al abrir el sitio se confirma la sesion guardada y se toman los datos del backend, incluido el rol. Si ya no
  // existe, la respuesta 401 la cierra (ver http.js); si no hay conexion, queda como estaba.
  useEffect(() => {
    const token = leerSesion()?.token;
    if (!token) return;
    getSesion()
      .then((data) => {
        if (leerSesion()?.token !== token) return;
        const usuario = usuarioDesde(data, token);
        guardarSesion(usuario);
        setUser(usuario);
      })
      .catch(() => {});
  }, []);

  const actualizarSesion = useCallback((cuenta) => {
    setUser((actual) => {
      if (!actual) return actual;
      const usuario = { ...actual, nombre: cuenta.nombre, apellido: cuenta.apellido, email: cuenta.email };
      guardarSesion(usuario);
      return usuario;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        sesionVencida,
        login,
        logout,
        actualizarSesion,
        isAdmin: user?.rol === 'ADMIN',
        isLoggedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
