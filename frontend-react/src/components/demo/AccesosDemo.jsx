import { Link } from 'react-router-dom';
import { useAuth } from '../../app/useAuth';
import { CUENTAS_DEMO, REPOSITORIOS } from '../../lib/cuentasDemo';
import { useIngresoDemo } from './useIngresoDemo';
import styles from './AccesosDemo.module.css';

const ACCESOS = [
  {
    cuenta: CUENTAS_DEMO.find((c) => c.nombre === 'Ana'),
    boton: 'Entrar como cliente',
    muestra: 'Compras con su QR, promociones y el flujo completo para sacar entradas.',
  },
  {
    cuenta: CUENTAS_DEMO.find((c) => c.rol === 'Administrador'),
    boton: 'Entrar como administrador',
    muestra: 'Métricas, gestión de la cartelera y validación de entradas.',
  },
];

/** Accesos rapidos de la portada. Con una sesion de prueba ofrece los otros; con una cuenta propia no aparece. */
export default function AccesosDemo() {
  const { user } = useAuth();
  const { ingresando, ingresar } = useIngresoDemo();

  if (user && !CUENTAS_DEMO.some((c) => c.email === user.email)) return null;
  const accesos = ACCESOS.filter(({ cuenta }) => cuenta.email !== user?.email);

  return (
    <section className={styles.panel} aria-labelledby="accesos-demo">
      <div className={styles.texto}>
        <h2 id="accesos-demo" className={styles.titulo}>
          {user ? 'Seguí con otra cuenta' : '¿Estás evaluando este proyecto?'}
        </h2>
        <p>{user ? 'Cambiá de cuenta con un clic para ver la otra parte del sitio.' : 'Entrá con un clic, sin registrarte.'}</p>
        <p className={styles.enlaces}>
          <Link to="/login">Ver las {CUENTAS_DEMO.length} cuentas</Link>
          {REPOSITORIOS.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">
              {r.texto}
              <span className="visually-hidden"> (se abre en otra pestaña)</span>
            </a>
          ))}
        </p>
      </div>
      <ul className={styles.accesos}>
        {accesos.map(({ cuenta, boton, muestra }) => (
          <li key={cuenta.email}>
            <button type="button" className="btn btn-primary" onClick={() => ingresar(cuenta)} disabled={Boolean(ingresando)}>
              {ingresando === cuenta.email ? 'Ingresando…' : boton}
            </button>
            <p>{muestra}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
