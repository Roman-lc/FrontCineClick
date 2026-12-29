import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/useAuth';
import AccionesDemo from './AccionesDemo';
import styles from './BarraDemo.module.css';

/** Franja de arriba de todo. Con sesion iniciada permite cerrarla; como administrador suma las acciones rapidas. */
export default function BarraDemo() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className={styles.barra} aria-label="Aviso de demo">
      <p className={styles.texto}>
        <strong>Página demo:</strong> pagos simulados y datos de ejemplo.
      </p>
      {user && (
        <div className={styles.botones}>
          {isAdmin && <AccionesDemo />}
          <button type="button" className={styles.boton} onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      )}
    </aside>
  );
}
