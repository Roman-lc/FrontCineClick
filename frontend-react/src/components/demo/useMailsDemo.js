import { useEffect, useState } from 'react';
import { DEMO_ACTIVA } from '../../lib/cuentasDemo';
import { getMailsActivos } from '../../services/demo';

/** true solo si el backend confirma que puede mandar mails: ante la duda, no se ofrece un envío que no va a salir. */
export function useMailsDemo() {
  const [activos, setActivos] = useState(false);

  useEffect(() => {
    if (!DEMO_ACTIVA) return undefined;
    let ignorar = false;
    getMailsActivos()
      .then((respuesta) => {
        if (!ignorar) setActivos(respuesta);
      })
      .catch(() => {});
    return () => {
      ignorar = true;
    };
  }, []);

  return activos;
}
