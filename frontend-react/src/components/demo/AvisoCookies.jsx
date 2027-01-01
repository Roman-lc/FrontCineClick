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

/** Un "antiaviso": el sitio no usa cookies propias, asi que no hay nada que aceptar. El texto tiene que coincidir con PrivacidadPage. */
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
        Un aviso de cookies, pero sin cookies propias
      </h2>
      <p>
        CineClick no usa cookies propias ni te sigue, así que no hay nada que aceptar. Solo guarda en tu navegador tu sesión, la
        compra en curso y algunas preferencias. Las tipografías y el mapa de cada cine son de Google, que recibe tu dirección IP,
        y el mapa puede usar cookies de Google.
      </p>
      <div className={styles.acciones}>
        <button type="button" className="btn btn-primary" onClick={cerrar}>
          Entendido
        </button>
        <Link to="/privacidad#cookies" className="btn" onClick={cerrar}>
          Ver el detalle
        </Link>
      </div>
    </section>
  );
}
