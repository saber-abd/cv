import { test, expect } from '@playwright/test';

test('hreflang fr, en, it et x-default sur l’accueil', async ({ page }) => {
  for (const lang of ['fr', 'en', 'it']) {
    await page.goto(`${lang}/`);
    for (const h of ['fr', 'en', 'it', 'x-default']) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${h}"]`)).toHaveCount(1);
    }
  }
});

test('le sélecteur EN mène à la version anglaise', async ({ page }) => {
  await page.goto('fr/');
  await page.getByRole('link', { name: 'EN', exact: true }).first().click();
  await page.waitForURL(/\/cv\/en\/$/);
});

test('thème clair par défaut ; le sombre survit au rechargement', async ({ page }) => {
  await page.goto('fr/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Changer de thème' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('page 404 avec retour vers l’accueil de la langue', async ({ page }) => {
  await page.goto('fr/nexistepas/');
  await expect(page.getByText('Ce paquet s’est perdu entre deux routeurs.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Revenir à l’accueil' })).toHaveAttribute('href', '/cv/fr/');
});
