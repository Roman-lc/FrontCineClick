import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './AvisoCookies.module.css';

const CLAVE = 'cineclick_aviso_cookies';
const leerCerrado = () => {
  try {
    return localStorage.getItem(CLAVE) === 'cerrado';
  } catch {
    return false;
  }
};

/** Un "antiaviso": el sitio no usa cookies, asi que no hay nada que aceptar. El texto tiene que coincidir con PrivacidadPage. */
export default function AvisoCookies() {
  const [cerrado, setCerrado] = useState(leerCerrado);
  const { pathname } = useLocation();
  if (cerrado || pathname.startsWith('/compra/')) return null;

  const cerrar = () => {
    try {
      localStorage.setItem(CLAVE, 'cerrado');
    } catch {}
    setCerrado(true);
  };

  return (
    <section className={styles.aviso} aria-labelledby="aviso-cookies">
      <h2 id="aviso-cookies" className={styles.titulo}>
        Este no es un aviso de cookies
      </h2>
      <p>
        CineClick no usa cookies propias, ni para seguirte ni para mostrarte publicidad. Solo guarda en tu navegador lo necesario para
        que funcione, como tu sesión. El mapa de cada cine es de Google y puede usar las suyas.
      </p>
      <div className={styles.acciones}>
        <button type="button" className="btn btn-primary" onClick={cerrar}>
          Aceptar las 0 cookies
        </button>
        <Link to="/privacidad#datos" className="btn" onClick={cerrar}>
          Ver el detalle
        </Link>
      </div>
    </section>
  );
}
