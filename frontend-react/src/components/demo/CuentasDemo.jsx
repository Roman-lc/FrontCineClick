import { useId, useState } from 'react';
import { CUENTAS_DEMO } from '../../lib/cuentasDemo';
import { useIngresoDemo } from './useIngresoDemo';
import styles from './CuentasDemo.module.css';

const CLAVE_PLEGADO = 'cineclick_demo_plegado';
const leerPlegado = () => {
  try {
    return localStorage.getItem(CLAVE_PLEGADO) === 'true';
  } catch {
    return false;
  }
};

export default function CuentasDemo({ plegable = false, destino }) {
  const { ingresando, ingresar } = useIngresoDemo();
  const id = useId();
  const [plegado, setPlegado] = useState(() => plegable && leerPlegado());

  const alternar = () => {
    setPlegado((p) => {
      try {
        localStorage.setItem(CLAVE_PLEGADO, String(!p));
      } catch {}
      return !p;
    });
  };

  const lista = (
    <ul className={styles.lista} id={`${id}-cuentas`}>
      {CUENTAS_DEMO.map((c) => (
        <li key={c.email} className={styles.cuenta}>
          <p className={styles.rol}>{c.rol}</p>
          <p className={styles.muestra}>{c.muestra}</p>
          <dl className={styles.credenciales}>
            <dt>Email</dt>
            <dd>{c.email}</dd>
            <dt>Contraseña</dt>
            <dd>{c.password}</dd>
          </dl>
          <button type="button" className="btn btn-sm" onClick={() => ingresar(c, destino)} disabled={Boolean(ingresando)}>
            {ingresando === c.email ? 'Ingresando…' : 'Ingresar con esta cuenta'}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <section className={styles.panel} aria-labelledby={`${id}-titulo`}>
      <div className={styles.cabecera}>
        <h2 id={`${id}-titulo`} className={styles.titulo}>
          Cuentas de prueba
        </h2>
        {plegable && (
          <button type="button" className={styles.plegar} aria-expanded={!plegado} aria-controls={`${id}-cuentas`} onClick={alternar}>
            {plegado ? 'Mostrar' : 'Ocultar'}
          </button>
        )}
      </div>
      {!plegado && (
        <>
          <p className={styles.bajada}>Datos de demostración: cada cuenta muestra un caso distinto del sitio.</p>
          {lista}
        </>
      )}
    </section>
  );
}
