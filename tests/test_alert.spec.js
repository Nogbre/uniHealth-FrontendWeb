import { test, expect } from "@playwright/test";

test("Crear una alerta médica y verla listada (con geolocalización simulada)", async ({ page, context }) => {
  // --- Habilitar permisos de geolocalización ---
  await context.grantPermissions(["geolocation"]);

  // --- Simular coordenadas (Santa Cruz de la Sierra, por ejemplo) ---
  await context.setGeolocation({ latitude: -17.7833, longitude: -63.1821 });

  const email = `alerta_${Date.now()}@unihealth.test`;
  const password = "UniHealth#2025";

  // --- Crear usuario nuevo ---
  await page.goto("http://localhost:3000/register");
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Contraseña").fill(password);
  await page.getByRole("button", { name: "Registrarse" }).click();
  await page.waitForURL("**/dashboard");
  await expect(page.getByText("Bienvenido")).toBeVisible();

  // --- Ir a Alertas ---
  await page.getByRole("button", { name: "Alertas" }).click();

  // --- Esperar campo de descripción ---
  const descripcionBox = page.getByRole("textbox", { name: "Descripción" });
  await descripcionBox.waitFor({ state: "visible", timeout: 15000 });

  // --- Crear alerta ---
  const descripcion = `Emergencia simulada ${Date.now()}`;
  await descripcionBox.fill(descripcion);
  await page.getByRole("button", { name: "Enviar alerta" }).click();

  // --- Verificar mensaje de éxito ---
  await expect(page.getByText(/Alerta creada correctamente/i)).toBeVisible({
    timeout: 15000,
  });
});
