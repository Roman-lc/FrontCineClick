import { useState } from 'react';
import { VALIDADORES } from '../../features/auth/validacionRegistro';
import { pedirComprobante } from '../../services/demo';
import { useMailsDemo } from './useMailsDemo';
import styles from './ComprobanteDemo.module.css';

/** Manda las entradas y el comprobante en PDF a la dirección que escriba el visitante. En blanco y negro, como BotonDatosPrueba. */
export default function ComprobanteDemo({ compraId }) {
  const mailsActivos = useMailsDemo();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [enviadoA, setEnviadoA] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (!mailsActivos) return null;

  const enviar = async (e) => {
    e.preventDefault();
    const destino = email.trim();
    const invalido = VALIDADORES.email({ email: destino });
    setEnviadoA('');
    setError(invalido ?? '');
    if (invalido) return;
    setEnviando(true);
    try {
      await pedirComprobante(compraId, destino);
      setEnviadoA(destino);
      setEmail('');
    } catch (err) {
      setError(err.message || 'No se pudieron mandar las entradas. Intentá de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className={styles.recuadro} aria-labelledby="titulo-comprobante-demo">
      <h2 id="titulo-comprobante-demo" className={styles.titulo}>
        Recibí las entradas en tu mail
      </h2>
      <p id="comprobante-demo-aviso">
        Solo en la demo: las cuentas de prueba no reciben mails, así que podés poner el tuyo para ver cómo llegan, en un PDF con su QR y el comprobante. Lo usamos
        únicamente para este envío y no lo guardamos en CineClick.
      </p>
      <form onSubmit={enviar} noValidate>
        <label htmlFor="comprobante-demo-email">Tu email</label>
        <div className={styles.fila}>
          <input
            id="comprobante-demo-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={100}
            placeholder="nombre@ejemplo.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'comprobante-demo-error' : 'comprobante-demo-aviso'}
          />
          <button type="submit" disabled={enviando}>
            {enviando ? 'Enviando…' : 'Enviar entradas'}
          </button>
        </div>
        {error && (
          <p id="comprobante-demo-error" className={styles.mensaje} role="alert">
            {error}
          </p>
        )}
        <p className={styles.mensaje} role="status">
          {enviadoA && `Listo, las mandamos a ${enviadoA}. Pueden tardar unos minutos: si no las ves, revisá el correo no deseado.`}
        </p>
      </form>
    </section>
  );
}
