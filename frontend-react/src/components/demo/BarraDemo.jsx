import styles from './BarraDemo.module.css';

export default function BarraDemo() {
  return (
    <aside className={styles.barra} aria-label="Aviso de demo">
      <strong>Página demo:</strong> pagos simulados y datos de ejemplo.
    </aside>
  );
}
