import { test, expect } from '@playwright/test';

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('toutes les lignes du terminal de l’alternance sont dans la page', async ({ page }) => {
    await page.goto('fr/');
    const lignes = page.locator('#alternance .terminal .tl');
    expect(await lignes.count()).toBeGreaterThan(5);
    await expect(page.locator('#alternance .terminal')).toContainText('outil traiter');
  });
});

test.describe('mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });
  test('toutes les lignes sont visibles d’emblée', async ({ page }) => {
    await page.goto('fr/');
    await page.locator('#alternance').scrollIntoViewIfNeeded();
    expect(await page.locator('#alternance .terminal .tl').count()).toBeGreaterThan(5);
    const cachees = await page.$$eval('#alternance .terminal .tl', (els) =>
      els.filter((e) => getComputedStyle(e).visibility === 'hidden' || getComputedStyle(e).display === 'none').length,
    );
    expect(cachees).toBe(0);
  });
});

test('la légende signale une illustration et rien ne cite Orange dans le terminal', async ({ page }) => {
  await page.goto('fr/');
  await expect(page.locator('#alternance')).toContainText('Illustrations, pas l’outil réel');
  const texte = await page.locator('#alternance .terminal').innerText();
  expect(texte.toLowerCase()).not.toContain('orange');
});

test('le bouton rejouer relance la frappe', async ({ page }) => {
  await page.goto('fr/');
  await page.locator('#alternance .terminal').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Rejouer' }).first().click();
  await expect(page.locator('#alternance .terminal')).toHaveAttribute('data-etat', 'frappe');
});
