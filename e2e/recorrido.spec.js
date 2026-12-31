import { test, expect } from '@playwright/test';

test('landing → login rápido → panel → crear receta → borrar con confirmación propia', async ({ page }) => {
  let dialogosNativos = 0;
  page.on('dialog', (d) => { dialogosNativos += 1; d.dismiss(); });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Forja cada foto');
  await page.getByRole('link', { name: 'Entrar' }).first().click();

  await expect(page).toHaveURL(/#\/login/);
  await page.getByRole('button', { name: 'Administradora' }).click();
  await expect(page).toHaveURL(/#\/panel$/);
  await expect(page.getByText('Tu forja está lista')).toBeVisible();

  await page.getByRole('link', { name: /^Recetas/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Recetas de');
  await page.getByRole('button', { name: 'Nueva receta' }).click();
  const modal = page.getByRole('dialog');
  await modal.getByLabel(/^Nombre de la receta/).fill('Luz de mediodía');
  await modal.getByRole('button', { name: 'Crear receta' }).click();
  await expect(modal).toBeHidden();
  await expect(page.getByRole('tab', { name: /Todos\s*9/ })).toBeVisible();

  await page.getByPlaceholder(/Buscar recetas/).fill('mediodía');
  await page.getByRole('button', { name: /^Borrar Luz de mediodía/ }).first().click();
  const confirmar = page.getByRole('dialog', { name: /Borrar receta/ });
  await expect(confirmar).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(confirmar).toBeHidden();
  await page.getByRole('button', { name: /^Borrar Luz de mediodía/ }).first().click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(page.getByText('Nada coincide con tu búsqueda')).toBeVisible();
  expect(dialogosNativos).toBe(0);
});

test('las páginas legales del footer existen', async ({ page }) => {
  for (const [ruta, texto] of [['privacidad', 'privacidad'], ['terminos', 'uso'], ['cookies', 'cookies']]) {
    await page.goto(`/#/${ruta}`);
    await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
    await expect(page.getByText(texto, { exact: false }).first()).toBeVisible();
  }
});
