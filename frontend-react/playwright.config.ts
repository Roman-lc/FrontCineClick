import { defineConfig, devices } from '@playwright/test';
import { API_URL } from './e2e/apoyo/api';

// Un puerto propio, para no mezclarse con el `npm run dev` que puede estar abierto en el 5173
const FRONT_URL = 'http://localhost:5174';

export default defineConfig({
  testDir: './e2e',
  globalSetup: './e2e/apoyo/verificar-backend.ts',
  forbidOnly: Boolean(process.env.CI),
  // Sin reintentos: un test que a veces falla tiene que verse, no taparse
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: FRONT_URL,
    locale: 'es-AR',
    timezoneId: 'America/Argentina/Buenos_Aires',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run dev -- --port 5174 --strictPort',
    url: FRONT_URL,
    // Estas variables le ganan al .env: los tests nunca apuntan a la demo publica
    env: { VITE_API_URL: API_URL, VITE_DEMO_MODE: 'false' },
  },
});
