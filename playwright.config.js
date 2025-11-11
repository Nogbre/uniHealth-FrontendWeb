// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* Aumenta el timeout global de cada prueba */
  timeout: 60000,

  /* Ejecuta las pruebas una por una (más estable para UI local) */
  fullyParallel: false,

  /* Evita errores si se deja test.only por accidente */
  forbidOnly: !!process.env.CI,

  /* No reintentes salvo en CI */
  retries: 0,

  /* Usa un solo worker (más estable en local) */
  workers: 1,

  /* Reporter HTML */
  reporter: [['html', { open: 'never' }]],

  use: {
    /* Desactiva headless si quieres ver la ejecución */
    headless: false,

    /* Viewport más grande */
    viewport: { width: 1280, height: 800 },

    /* Graba video y screenshot solo en fallos */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    /* Rastrear solo si hay error */
    trace: 'on-first-retry',
  },

  /* Solo Chromium */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Si quieres levantar automáticamente el frontend antes de las pruebas (opcional) */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
