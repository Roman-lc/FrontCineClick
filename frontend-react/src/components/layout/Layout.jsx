import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import AyudaFlotante from './AyudaFlotante';
import BarraAdmin from './BarraAdmin';
import { useAuth } from '../../app/useAuth';
import { useColorDeTema } from '../../lib/useColorDeTema';
import Footer from './Footer';
import AvisoCookies from '../demo/AvisoCookies';
import BarraDemo from '../demo/BarraDemo';
import { DEMO_ACTIVA } from '../../lib/cuentasDemo';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { isAdmin } = useAuth();
  useColorDeTema();
  const mainRef = useRef(null);
  const rutaAnterior = useRef(pathname);

  useEffect(() => {
    if (rutaAnterior.current === pathname) return;
    rutaAnterior.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus();
    // Un enlace a una seccion (/privacidad#datos) baja hasta ella
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      {DEMO_ACTIVA && <BarraDemo />}
      {isAdmin && <BarraAdmin />}
      <Header />
      <main id="contenido" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <AyudaFlotante />
      {DEMO_ACTIVA && <AvisoCookies />}
    </>
  );
}
