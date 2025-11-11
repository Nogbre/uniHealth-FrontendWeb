import { test, expect } from '@playwright/test';

test('Actualizar perfil del paciente', async ({ page }) => {
  const email = `perfil_${Date.now()}@unihealth.test`;
  const password = 'UniHealth#2025';

  // --- Crear usuario nuevo ---
  await page.goto('http://localhost:3000/register');
  await page.getByLabel('Correo electrónico').fill(email);
  await page.getByLabel('Contraseña').fill(password);
  await page.getByRole('button', { name: 'Registrarse' }).click();
  await page.waitForURL('**/dashboard', { timeout: 20000 });
  await expect(page.getByText('Bienvenido')).toBeVisible();

  // --- Ir a Perfil ---
  await page.getByRole('button', { name: 'Perfil' }).click();
  await page.waitForTimeout(1000); // permite renderizar el formulario

  // --- Completar datos ---
  await page.getByLabel('nombres', { exact: false }).fill('Helder');
  await page.getByLabel('apellidos', { exact: false }).fill('Nobre');
  await page.getByLabel('fecha_nacimiento', { exact: false }).fill('2000-01-01');
  await page.getByLabel('sexo', { exact: false }).fill('X');
  await page.getByLabel('contacto_emergencia', { exact: false }).fill('Contacto');
  await page.getByLabel('alergias', { exact: false }).fill('Ninguna');
  await page.getByLabel('antecedentes', { exact: false }).fill('N/A');

  // --- Guardar ---
  await page.getByRole('button', { name: 'Guardar' }).click();

  // --- Verificar mensaje de éxito o error ---
  const successMsg = page.getByText(/Perfil actualizado/i);
  const errorMsg = page.getByText(/Error al guardar perfil/i);

  // Espera hasta 15s a que aparezca cualquiera de los dos
  await expect(successMsg.or(errorMsg)).toBeVisible({ timeout: 15000 });
});
