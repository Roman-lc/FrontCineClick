import { useEffect, useRef, useState } from 'react';
import { CUENTAS_DEMO } from '../../lib/cuentasDemo';
import { useIngresoDemo } from './useIngresoDemo';
import barra from './BarraDemo.module.css';
import styles from './AccionesDemo.module.css';

const CLIENTES = [
  { cuenta: CUENTAS_DEMO.find((c) => c.nombre === 'Ana'), detalle: 'Con compras y entradas' },
  { cuenta: CUENTAS_DEMO.find((c) => c.nombre === 'Sofía'), detalle: 'Sin compras, con promoción de bienvenida' },
];

/** Atajos del administrador en la franja de la demo. El cambio de cuenta usa el login real. */
export default function AccionesDemo() {
  const [abierto, setAbierto] = useState(false);
  const { ingresando, ingresar } = useIngresoDemo();
  const ref = useRef(null);
  const botonRef = useRef(null);

  useEffect(() => {
    if (!abierto) return undefined;
    const escape = (e) => {
      if (e.key !== 'Escape') return;
      setAbierto(false);
      botonRef.current?.focus();
    };
    const afuera = (e) => !ref.current?.contains(e.target) && setAbierto(false);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', afuera);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', afuera);
    };
  }, [abierto]);

  return (
    <div ref={ref} className={styles.acciones}>
      <button
        ref={botonRef}
        type="button"
        className={barra.boton}
        aria-expanded={abierto}
        aria-controls="acciones-demo"
        onClick={() => setAbierto((a) => !a)}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
        </svg>
        Acciones rápidas
      </button>
      {abierto && (
        <section id="acciones-demo" className={styles.panel} aria-labelledby="acciones-demo-titulo">
          <h2 id="acciones-demo-titulo" className={styles.titulo}>
            Acciones rápidas de la demo
          </h2>
          <p className={styles.nota}>Son atajos para probar el sitio. Normalmente, para cambiar de cuenta hay que cerrar sesión y volver a ingresar desde el login.</p>
          <ul className={styles.lista}>
            {CLIENTES.map(({ cuenta, detalle }) => (
              <li key={cuenta.email}>
                <button type="button" className={styles.accion} onClick={() => ingresar(cuenta)} disabled={Boolean(ingresando)}>
                  <strong>{ingresando === cuenta.email ? 'Ingresando…' : `Entrar como ${cuenta.nombre}, ${cuenta.rol.toLowerCase()}`}</strong>
                  <span>{detalle}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
