import { useEffect, useState } from 'react';
import Logo from '../ui/Logo';
import IconoButaca from '../ui/IconoButaca';
import styles from './PantallaCarga.module.css';

const BUTACAS = 20;
const SEGUNDOS_POR_BUTACA = 3;
const ESPERA_NORMAL = BUTACAS * SEGUNDOS_POR_BUTACA;

/**
 * Espera mientras arranca el servidor de la demo. La sala se llena en un minuto, que es lo que deberia tardar.
 *
 * Props:
 * - sinRespuesta: se dejo de intentar; cambia el texto y ofrece reintentar
 * - onReintentar
 */
export default function PantallaCarga({ sinRespuesta, onReintentar }) {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    if (sinRespuesta) return undefined;
    const inicio = Date.now();
    const reloj = setInterval(() => setSegundos(Math.floor((Date.now() - inicio) / 1000)), 1000);
    return () => clearInterval(reloj);
  }, [sinRespuesta]);

  if (sinRespuesta) {
    return (
      <main className={styles.pantalla}>
        <Logo height={40} />
        <div role="alert">
          <h1>El servidor de la demo no responde</h1>
          <p>Puede ser algo pasajero. Probá de nuevo en unos minutos.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onReintentar}>
          Reintentar
        </button>
      </main>
    );
  }

  const ocupadas = Math.min(BUTACAS - 1, Math.floor(segundos / SEGUNDOS_POR_BUTACA) + 1);
  const demorada = segundos >= ESPERA_NORMAL;

  return (
    <main className={styles.pantalla}>
      <Logo height={40} />

      <div className={styles.sala} aria-hidden="true">
        <div className={styles.telon} />
        <div className={styles.butacas}>
          {Array.from({ length: BUTACAS }, (_, i) => (
            <span key={i} className={i < ocupadas ? styles.ocupada : undefined}>
              <IconoButaca tamano={22} />
            </span>
          ))}
        </div>
      </div>

      <div>
        <h1>Cargando datos de ejemplo</h1>
        <p role="status">
          {demorada
            ? 'Está tardando más de lo normal, pero sigue cargando. No hace falta recargar la página.'
            : 'Debería tardar menos de un minuto.'}
        </p>
      </div>

      <div className={styles.nota}>
        <p className={styles.gracias}>¡Gracias por tomarte el tiempo de revisar mi trabajo!</p>
        <p>
          Esta espera existe solo porque es una demo: el servidor se apaga cuando nadie la usa y vuelve a crear los
          datos al arrancar.
        </p>
        <p>Probá todo con confianza: las cuentas, compras y cambios que hagas se borran cuando el servidor se apaga.</p>
      </div>
    </main>
  );
}
