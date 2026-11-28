import { test, expect } from '@playwright/test';

for (const lang of ['fr', 'en', 'it']) {
  test(`accueil ${lang} : 200 et html lang`, async ({ page }) => {
    const res = await page.goto(`${lang}/`);
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
  });
}

test.describe('redirection racine (fr-FR)', () => {
  test.use({ locale: 'fr-FR' });
  test('mène à /cv/fr/', async ({ page }) => {
    await page.goto('./');
    await page.waitForURL(/\/cv\/fr\/$/);
  });
});

test.describe('redirection racine (en-GB)', () => {
  test.use({ locale: 'en-GB' });
  test('mène à /cv/en/', async ({ page }) => {
    await page.goto('./');
    await page.waitForURL(/\/cv\/en\/$/);
  });
});
