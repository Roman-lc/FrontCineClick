import { API_URL } from './api';

const ESPERA_MAXIMA = 120_000;

/** Espera a que el backend termine de crear los datos de ejemplo. Si no está corriendo, corta con un mensaje claro. */
export default async function verificarBackend() {
  const fin = Date.now() + (process.env.CI ? ESPERA_MAXIMA : 20_000);
  while (Date.now() < fin) {
    try {
      const respuesta = await fetch(`${API_URL}/api/demo/estado`);
      if (respuesta.ok && (await respuesta.json()).lista) return;
    } catch {
      // Todavía no responde
    }
    await new Promise((resolver) => setTimeout(resolver, 1000));
  }
  throw new Error(`El backend no está listo en ${API_URL}. Levantalo con "./mvnw spring-boot:run" en BackCineClick.`);
}
