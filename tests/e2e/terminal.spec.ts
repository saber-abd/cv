import { test, expect } from '@playwright/test';

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('toutes les lignes du terminal du projet Java RMI sont dans la page', async ({ page }) => {
    await page.goto('fr/projets/java-rmi/');
    const lignes = page.locator('#session .terminal .tl');
    expect(await lignes.count()).toBeGreaterThan(5);
    await expect(page.locator('#session .terminal')).toContainText('SUPERVISION');
  });
});

test.describe('mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });
  test('toutes les lignes sont visibles d’emblée', async ({ page }) => {
    await page.goto('fr/projets/java-rmi/');
    await page.locator('#session').scrollIntoViewIfNeeded();
    expect(await page.locator('#session .terminal .tl').count()).toBeGreaterThan(5);
    const cachees = await page.$$eval('#session .terminal .tl', (els) =>
      els.filter((e) => getComputedStyle(e).visibility === 'hidden' || getComputedStyle(e).display === 'none').length,
    );
    expect(cachees).toBe(0);
  });
});

test('le bouton rejouer relance la frappe', async ({ page }) => {
  await page.goto('fr/projets/java-rmi/');
  await page.locator('#session .terminal').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Rejouer' }).first().click();
  await expect(page.locator('#session .terminal')).toHaveAttribute('data-etat', 'frappe');
});
