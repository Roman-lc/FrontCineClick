import { useEffect, useRef, useState } from 'react';
import PantallaCarga from './PantallaCarga';
import { getEstadoDemo } from '../../services/demo';
import { registrarSiembra, siembraCambio } from '../../lib/siembra';

// Con el servidor despierto la respuesta llega antes y la pantalla de carga no aparece
const ESPERA_ANTES_DE_MOSTRAR = 800;
const MINIMO_VISIBLE = 1200;
const ENTRE_INTENTOS = 2000;
const LIMITE_POR_INTENTO = 20_000;
const LIMITE_TOTAL = 5 * 60_000;
const AUSENCIA_LARGA = 10 * 60_000;

const pausa = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

// Devuelve { lista, siembra }. Un 404 es un backend despierto que todavia no tiene este endpoint.
async function consultar(limite = LIMITE_POR_INTENTO) {
  try {
    const { lista, siembra } = await getEstadoDemo(limite);
    return { lista: lista === true, siembra };
  } catch (error) {
    return { lista: error.status === 404, siembra: null };
  }
}

/**
 * Muestra la app recien cuando el backend de la demo tiene los datos listos. El hosting gratuito lo apaga si nadie
 * lo usa, y al volver a arrancar crea los datos de cero.
 */
export default function CargaDemo({ children }) {
  // 'consultando' | 'cargando' | 'sin-respuesta' | 'lista'
  const [estado, setEstado] = useState('consultando');
  const [intento, setIntento] = useState(0);
  const ocultaDesde = useRef(null);

  const reintentar = () => {
    setEstado('consultando');
    setIntento((n) => n + 1);
  };

  useEffect(() => {
    let vigente = true;
    const inicio = Date.now();
    const mostrar = setTimeout(() => setEstado('cargando'), ESPERA_ANTES_DE_MOSTRAR);

    (async () => {
      while (vigente && Date.now() - inicio < LIMITE_TOTAL) {
        const { lista, siembra } = await consultar();
        if (!vigente) return;
        if (lista) {
          clearTimeout(mostrar);
          const visible = Date.now() - inicio - ESPERA_ANTES_DE_MOSTRAR;
          if (visible > 0 && visible < MINIMO_VISIBLE) await pausa(MINIMO_VISIBLE - visible);
          if (!vigente) return;
          if (siembra) registrarSiembra(siembra);
          setEstado('lista');
          return;
        }
        await pausa(ENTRE_INTENTOS);
      }
      if (vigente) setEstado('sin-respuesta');
    })();

    return () => {
      vigente = false;
      clearTimeout(mostrar);
    };
  }, [intento]);

  // Al volver a una pestaña que quedo abierta, el servidor puede haberse apagado o haber creado los datos de nuevo
  useEffect(() => {
    if (estado !== 'lista') return undefined;
    const alCambiar = async () => {
      if (document.hidden) {
        ocultaDesde.current = Date.now();
        return;
      }
      const ausencia = ocultaDesde.current ? Date.now() - ocultaDesde.current : 0;
      ocultaDesde.current = null;
      if (ausencia < AUSENCIA_LARGA) return;
      const { lista, siembra } = await consultar(3000);
      if (lista && !(siembra && siembraCambio(siembra))) return;
      reintentar();
    };
    document.addEventListener('visibilitychange', alCambiar);
    return () => document.removeEventListener('visibilitychange', alCambiar);
  }, [estado]);

  if (estado === 'lista') return children;
  if (estado === 'consultando') return null;
  return <PantallaCarga sinRespuesta={estado === 'sin-respuesta'} onReintentar={reintentar} />;
}
