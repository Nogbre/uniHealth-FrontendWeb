// import { test, expect } from '@playwright/test';

// // Test 1: Registro + Login exitoso
// test('Registro y Login del paciente', async ({ page }) => {
//   // Ir al registro
//   await page.goto('http://localhost:3000/register');

//   // Crear un correo único
//   const email = `demo_${Date.now()}@unihealth.test`;
//   const password = 'UniHealth#2025';

//   // Completar formulario
//   await page.getByLabel('Correo electrónico').fill(email);
//   await page.getByLabel('Contraseña').fill(password);

//   // Enviar formulario
//   await page.getByRole('button', { name: 'Registrarse' }).click();

//   // Esperar redirección al dashboard
//   await page.waitForURL('**/dashboard', { timeout: 10000 });

//   // Verificar dashboard visible
//   await expect(page.getByText('Bienvenido')).toBeVisible();

//   // Cerrar sesión
//   await page.getByRole('button', { name: 'Salir' }).click();

//   // Ahora probar login con el usuario recién creado
//   await page.getByLabel('Correo').fill(email);
//   await page.getByLabel('Contraseña').fill(password);
//   await page.getByRole('button', { name: 'Entrar' }).click();

//   // Verificar acceso exitoso
//   await page.waitForURL('**/dashboard');
//   await expect(page.getByText('Bienvenido')).toBeVisible();
// });


import { test, expect } from '@playwright/test';

test('Registro y Login del paciente', async ({ page }) => {
  const email = `demo_${Date.now()}@unihealth.test`;
  const password = 'UniHealth#2025';

  // Ir al registro
  await page.goto('http://localhost:3000/register');

  // Completar formulario
  await page.getByLabel('Correo electrónico').fill(email);
  await page.getByLabel('Contraseña').fill(password);

  // Enviar
  await page.getByRole('button', { name: 'Registrarse' }).click();

  // Esperar Dashboard
  await page.waitForURL('**/dashboard', { timeout: 20000 });
  await expect(page.getByText('Bienvenido')).toBeVisible();

  // Logout
  await page.getByRole('button', { name: 'Salir' }).click();

  // Login con el usuario creado
  await page.getByLabel('Correo').fill(email);
  await page.getByLabel('Contraseña').fill(password);
  await page.getByRole('button', { name: 'Entrar' }).click();

  // Verificar acceso correcto
  await page.waitForURL('**/dashboard', { timeout: 20000 });
  await expect(page.getByText('Bienvenido')).toBeVisible();
});
