import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/useAuth';
import { iniciarSesion } from '../../services/auth';
import { useToast } from '../ui/useToast';

/**
 * Ingreso con un clic a una cuenta de prueba, por el mismo login que cualquier usuario.
 *
 * Devuelve:
 * - ingresando: email de la cuenta que esta entrando, o ''
 * - ingresar(cuenta, destino): destino reemplaza al de la cuenta, salvo para el administrador
 */
export function useIngresoDemo() {
  const { login } = useAuth();
  const { mostrarAviso } = useToast();
  const navigate = useNavigate();
  const [ingresando, setIngresando] = useState('');

  const ingresar = async (cuenta, destino) => {
    setIngresando(cuenta.email);
    try {
      const sesion = await iniciarSesion(cuenta.email, cuenta.password);
      // Al salir de una pantalla restringida (el panel), su redireccion tiene que correr antes que el navigate de abajo
      flushSync(() => login(sesion));
      mostrarAviso(`Ingresaste como ${cuenta.nombre} (${cuenta.rol.toLowerCase()})`, 'exito');
      navigate(cuenta.rol === 'Administrador' ? cuenta.destino : destino || cuenta.destino);
    } catch (err) {
      mostrarAviso(err.status === 401 ? 'Esa cuenta no existe en la base: reiniciá la demo (ver README).' : 'No se pudo ingresar. ¿Está corriendo el backend?', 'error');
    } finally {
      setIngresando('');
    }
  };

  return { ingresando, ingresar };
}
