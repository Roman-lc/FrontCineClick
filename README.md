<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="frontend-react/public/brand/cineclick-logo-oscuro.svg">
    <img src="frontend-react/public/brand/cineclick-logo-claro.svg" alt="CineClick" height="64">
  </picture>
</p>

# CineClick · Frontend

Sitio de venta de entradas de cine: cartelera, elección de butacas, pago simulado, entradas con QR y un panel de administración. Es el trabajo práctico grupal (TPO) de la materia Aplicaciones Interactivas, adaptado como demo pública.

[![Tests](https://github.com/Roman-lc/FrontCineClick/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/Roman-lc/FrontCineClick/actions/workflows/tests.yml)

### [Abrir la demo](https://cineclick.rlc.com.ar)

Si el servidor está apagado, tarda unos segundos en arrancar y aparece una pantalla de carga.

**Frontend:** React 19, React Router y Vite · **Backend:** Java 21, Spring Boot 3.3, JPA y H2, en [BackCineClick](https://github.com/Roman-lc/BackCineClick)

![Portada de CineClick con el aviso de demo y los accesos rápidos](docs/capturas/portada.jpg)

## Para reclutadores

En la portada, **Entrar como cliente** y **Entrar como administrador** ingresan con un clic, sin registrarse. Los pagos son simulados y los datos, de ejemplo.

Un recorrido de tres minutos:

1. **Comprá una entrada.** Entrá como cliente, elegí un horario y dos butacas, y en el pago tocá **Completar con datos de prueba**. Al final están las entradas con su QR.
2. **Probá un pago rechazado.** Cambiá el número de tarjeta por `4000 0000 0000 0002`: el pago falla y la reserva de las butacas se conserva.
3. **Pasá al panel.** Volvé a la portada y entrá como administrador: métricas, gestión de la cartelera y validación de entradas. Desde ahí, **Acciones rápidas**, en la franja de arriba, permite cambiar a una cuenta de cliente.

| Elección de butacas | Entradas con QR | Panel de administración |
|---|---|---|
| ![Mapa de butacas](docs/capturas/butacas.jpg) | ![Entradas compradas](docs/capturas/entradas.jpg) | ![Métricas del panel](docs/capturas/panel.jpg) |

### Qué mirar en el código

| Tema | Dónde |
|---|---|
| Flujo de compra en pasos, con reserva de 8 minutos | [`features/compra/`](frontend-react/src/features/compra) |
| Panel de administración, que se descarga solo al abrirlo | [`features/admin/`](frontend-react/src/features/admin) y [`App.jsx`](frontend-react/src/app/App.jsx) |
| Lectura de QR con la cámara para validar entradas | [`features/admin/validar/`](frontend-react/src/features/admin/validar) |
| Dos personas no pueden comprar la misma butaca: lo impide una restricción en la base | [Reglas de negocio del back](https://github.com/Roman-lc/BackCineClick#reglas-de-negocio-principales) |
| Sesiones con token, contraseñas con BCrypt y límite de intentos | [Control de acceso del back](https://github.com/Roman-lc/BackCineClick#control-de-acceso-y-contraseñas) |
| Tests de punta a punta con Playwright, incluida la doble reserva de una butaca | [`e2e/`](frontend-react/e2e) |
| Tests de integración de la API | [Tests del back](https://github.com/Roman-lc/BackCineClick#tests) |

## Equipo

Trabajo grupal de:

- Roman: [@Roman-lc](https://github.com/Roman-lc). Primera versión del front en HTML y JavaScript: cartelera con filtros por cine y fecha, y mejoras al flujo de compra. Migración inicial a React. Backend, en conjunto con el equipo.
- Gianluca: [@malfattigianluca](https://github.com/malfattigianluca)
- Lucas: [@LucasGagliani](https://github.com/LucasGagliani)
- Rodrigo: [@RodriNaco](https://github.com/RodriNaco)

El backend lo hicimos entre los cuatro desde una misma computadora. Por eso el autor que figura en sus commits no refleja quién participó.

## Contenido del repositorio

- [`frontend-react/`](frontend-react/README.md): **el frontend actual**. Ahí están la documentación técnica, las variables de entorno, las cuentas de prueba y las rutas.
- `frontend/`: la primera versión, en HTML, CSS y JavaScript sin frameworks. Queda como referencia; no se usa.

## Inicio rápido

Con Java 21 y Node 22.12 o superior:

```bash
# 1. Backend (otra terminal): siembra los datos de demo la primera vez
git clone https://github.com/Roman-lc/BackCineClick.git
cd BackCineClick
./mvnw spring-boot:run            # http://localhost:8080

# 2. Frontend
git clone https://github.com/Roman-lc/FrontCineClick.git
cd FrontCineClick/frontend-react
cp .env.example .env
npm install
npm run dev                       # http://localhost:5173
```

En la portada están los accesos rápidos y, en **Ingresar**, el listado **Cuentas de prueba** permite entrar como administrador o como cada tipo de cliente.
