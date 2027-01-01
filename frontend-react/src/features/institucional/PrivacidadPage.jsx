import { Link } from 'react-router-dom';
import { NOTA_LEGAL } from './contenidoTerminos';
import PaginaLectura from './PaginaLectura';
import styles from './lectura.module.css';

const SECCIONES = [
  {
    id: 'responsable',
    titulo: '1. Responsable del tratamiento',
    contenido: (
      <p>
        El responsable de tus datos es <strong>CineClick S.A.</strong> (empresa ficticia), con domicilio en Av. Ficticia 1234, Ciudad
        Autónoma de Buenos Aires. Para cualquier tema sobre tus datos escribinos a datos@cineclick.example.
      </p>
    ),
  },
  {
    id: 'datos',
    titulo: '2. Qué datos guardamos',
    contenido: (
      <>
        <ul>
          <li>
            <strong>Tu cuenta:</strong> nombre, apellido, email, contraseña, teléfono, fecha de nacimiento, género, complejo de
            preferencia, la fecha de registro, cuándo aceptaste estos términos y cuándo cambiaste la contraseña por última vez, y si
            querés recibir novedades.
          </li>
          <li>
            <strong>Tus compras:</strong> la función, las butacas, los tipos de entrada, el código promocional si usaste uno, los totales
            y el estado de cada entrada (por ejemplo, si ya se usó para entrar). Del pago guardamos el medio, la marca de la tarjeta, los
            últimos 4 dígitos, la fecha y un código de transacción.
          </li>
          <li>
            <strong>Lo que nunca guardamos:</strong> el número completo de la tarjeta, el vencimiento ni el código de seguridad. El DNI
            del titular se pide en el formulario de pago para validarlo, pero no se envía ni se guarda.
          </li>
          <li>
            <strong>Lista de espera:</strong> las películas en las que te anotaste para que te avisemos.
          </li>
          <li>
            <strong>Solicitudes:</strong> en el botón de arrepentimiento, tu nombre, email, la compra y el motivo; en Ayuda, tu nombre,
            email, el motivo, el mensaje y la compra si la indicás.
          </li>
          <li>
            <strong>El email para recibir las entradas de prueba:</strong> si lo escribís al terminar una compra de la demo, lo usamos
            solo para ese envío y no lo guardamos en CineClick. El servicio que envía los mails conserva su propio registro de envíos.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies',
    titulo: '3. Cookies y datos en tu navegador',
    contenido: (
      <>
        <p>
          CineClick no usa cookies propias ni herramientas de seguimiento, estadísticas o publicidad. Sí guarda estos datos en tu
          navegador:
        </p>
        <ul>
          <li>
            <strong>Tu sesión:</strong> nombre, apellido, email, rol y un código que la identifica. Se borra cuando cerrás sesión.
            Si no la cerrás, vence a los 7 días y se borra la próxima vez que el sitio intenta usarla.
          </li>
          <li>
            <strong>Tu compra en curso y el código promocional que elegiste:</strong> se borran al cerrar la pestaña.
          </li>
          <li>
            <strong>Preferencias y datos de la demo:</strong> si cerraste el aviso de cookies, si plegaste la lista de cuentas de
            prueba, qué tanda de datos de ejemplo usaste y, en el panel de administración, el cine elegido para validar entradas.
            Quedan guardados hasta que borrás los datos del sitio en tu navegador.
          </li>
        </ul>
        <p>
          <strong>Contenido de Google:</strong> todas las páginas cargan las tipografías de Google Fonts, y la página de cada cine
          carga un mapa de Google Maps. Al cargarlos, Google recibe tu dirección IP, y el mapa puede usar cookies de Google. Si no
          querés esas cookies, podés bloquear las de terceros en tu navegador: el resto del sitio funciona igual. Más información
          en la{' '}
          <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">
            política de privacidad de Google<span className="visually-hidden"> (se abre en una pestaña nueva)</span>
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: 'uso',
    titulo: '4. Para qué los usamos',
    contenido: (
      <ul>
        <li>Gestionar tu cuenta y tus compras, y mostrarte tus entradas.</li>
        <li>
          Enviarte por mail las entradas y el comprobante de tus compras y los enlaces para recuperar la contraseña o confirmar un cambio de email.
        </li>
        <li>Validar tus entradas en el ingreso a la sala.</li>
        <li>Atender tus solicitudes de arrepentimiento y tus consultas.</li>
        <li>Enviarte novedades de estrenos y promociones, solo si nos diste tu consentimiento expreso.</li>
      </ul>
    ),
  },
  {
    id: 'consentimiento',
    titulo: '5. Consentimiento',
    contenido: (
      <p>
        Al crear tu cuenta y al comprar nos das tu consentimiento libre, expreso e informado para usar tus datos con los fines de la
        sección anterior. Recibir novedades es opcional: se elige con una casilla aparte al pagar o con el interruptor de{' '}
        <Link to="/cuenta#comunicaciones">Mi cuenta</Link>, donde también podés revocarlo cuando quieras.
      </p>
    ),
  },
  {
    id: 'compartir',
    titulo: '6. Con quién los compartimos',
    contenido: (
      <p>
        Solo con los proveedores que necesitamos para prestar el servicio (por ejemplo, el procesador de pagos o el servicio que envía los mails), y únicamente con los
        datos que cada uno necesita. No vendemos ni alquilamos tus datos.
      </p>
    ),
  },
  {
    id: 'conservacion',
    titulo: '7. Cuánto tiempo los guardamos',
    contenido: (
      <ul>
        <li>Los datos de tu cuenta, mientras la cuenta esté activa.</li>
        <li>Las compras y los pagos, durante el plazo que exigen las normas contables y fiscales.</li>
        <li>Las solicitudes y consultas, hasta dos años después de resueltas.</li>
      </ul>
    ),
  },
  {
    id: 'seguridad',
    titulo: '8. Seguridad',
    contenido: (
      <p>
        Tomamos medidas técnicas y organizativas para proteger tus datos: la contraseña no se guarda tal como la escribís sino como
        un hash con BCrypt (no se puede volver a leer, solo comprobar al iniciar sesión), no guardamos los datos completos de la
        tarjeta, el panel de administración está restringido al personal autorizado y solo se accede a tus datos cuando hace falta
        para atenderte. Al ser un proyecto académico, estas medidas son de ejemplo y no equivalen a las de un servicio en producción:
        por ejemplo, la sesión se guarda en el navegador y no en una cookie protegida.
      </p>
    ),
  },
  {
    id: 'derechos',
    titulo: '9. Tus derechos',
    contenido: (
      <>
        <p>
          Podés ejercer tus derechos de acceso, rectificación y supresión directamente desde <Link to="/cuenta">Mi cuenta</Link>, con
          la sesión iniciada:
        </p>
        <ul>
          <li>
            <strong>Acceso:</strong> en Privacidad, &quot;Descargar mis datos&quot; te da un archivo con los datos de tu cuenta, tus
            compras y tus solicitudes.
          </li>
          <li>
            <strong>Rectificación:</strong> en Datos personales, Email y Contraseña podés corregir o actualizar tus datos.
          </li>
          <li>
            <strong>Supresión:</strong> en Privacidad, &quot;Eliminar mi cuenta&quot; borra tus datos personales. Las compras se
            conservan sin tus datos, por el plazo que exigen las normas contables y fiscales.
          </li>
        </ul>
        <p>
          También podés pedirlo escribiendo a datos@cineclick.example. Respondemos los pedidos de acceso dentro de los 10 días corridos
          y los de rectificación, actualización o supresión dentro de los 5 días hábiles, como establece la ley.
        </p>
        <p className={styles.cita}>
          El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a
          intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el
          artículo 14, inciso 3 de la Ley N° 25.326. La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control
          de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus
          derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.
        </p>
      </>
    ),
  },
  {
    id: 'baja',
    titulo: '10. Dejar de recibir novedades',
    contenido: (
      <p>
        Si te suscribiste a las novedades, podés darte de baja en cualquier momento desde el enlace que va al pie de cada email o
        escribiéndonos desde <Link to="/soporte">Ayuda</Link>.
      </p>
    ),
  },
  {
    id: 'cambios',
    titulo: '11. Cambios en esta política',
    contenido: (
      <p>
        Si cambiamos esta política, actualizamos la fecha de arriba. Si el cambio es importante, te lo avisamos antes de que se aplique.
      </p>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <PaginaLectura
      titulo="Política de privacidad"
      bajada="Qué datos guardamos, para qué los usamos y cómo podés ejercer tus derechos (Ley 25.326)."
      actualizado="31 de diciembre de 2026"
      secciones={SECCIONES}
      notaFinal={NOTA_LEGAL}
    />
  );
}
