import { datosPagoDemo } from '../../lib/cuentasDemo';
import { useToast } from '../ui/useToast';
import styles from './BotonDatosPrueba.module.css';

/** Completa el pago con una tarjeta de prueba. Va en blanco y negro para que se note que no es parte del sitio. */
export default function BotonDatosPrueba({ onCompletar, deshabilitado }) {
  const { mostrarAviso } = useToast();

  const completar = () => {
    onCompletar(datosPagoDemo());
    mostrarAviso('Datos de prueba cargados. Ya podés pagar.', 'exito');
  };

  return (
    <button type="button" className={styles.boton} onClick={completar} disabled={deshabilitado}>
      <strong>Completar con datos de prueba</strong>
      <span>Solo en la demo: tarjeta ficticia y términos aceptados</span>
    </button>
  );
}
