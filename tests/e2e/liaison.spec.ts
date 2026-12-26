import { test, expect } from '@playwright/test';

test('baisser les antennes coupe la liaison, les chiffres suivent', async ({ page }) => {
  await page.goto('fr/');
  const l = page.locator('.liaison');
  await expect(l).toHaveAttribute('data-etat', 'degagee');
  await expect(l.locator('[data-mesure="rayon"]')).toHaveText('11,3 m');
  await l.getByRole('slider', { name: /Hauteur/ }).fill('20');
  await expect(l).toHaveAttribute('data-etat', 'coupee');
  await expect(l.getByRole('status')).toContainText('Liaison coupée');
  await l.getByRole('slider', { name: /Fréquence/ }).fill('9');
  await expect(l.locator('[data-sortie="frequence"]')).toHaveText('38 GHz');
  await expect(l.locator('[data-mesure="rayon"]')).toHaveText('6,6 m');
});

test('les curseurs se règlent au clavier', async ({ page }) => {
  await page.goto('en/');
  const d = page.getByRole('slider', { name: /Distance/ });
  await d.focus();
  await page.keyboard.press('End');
  await expect(d).toHaveAttribute('aria-valuetext', '50 km');
  await expect(page.locator('.liaison')).toHaveAttribute('data-etat', 'coupee');
});

test('l’outil se présente comme un calcul simplifié, pas comme un outil d’Orange', async ({ page }) => {
  await page.goto('fr/');
  await expect(page.locator('.liaison')).toContainText('Ce n’est pas un outil d’Orange');
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('le schéma et les chiffres sont là, les curseurs inutiles sont masqués', async ({ page }) => {
    await page.goto('fr/');
    await expect(page.locator('.liaison [data-mesure="perte"]')).toHaveText('141,6 dB');
    await expect(page.locator('.liaison .visee')).toHaveAttribute('d', /^M0/);
    await expect(page.locator('.liaison .reglages')).toBeHidden();
  });
});
