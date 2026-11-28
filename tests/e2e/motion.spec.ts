import { test, expect, type Page } from '@playwright/test';

async function opacitesNulles(page: Page) {
  expect(await page.locator('[data-reveal], [data-reveal-group]').count()).toBeGreaterThan(0);
  return page.$$eval('[data-reveal], [data-reveal-group] > *', (els) =>
    els.filter((e) => Number(getComputedStyle(e).opacity) < 0.99).map((e) => e.outerHTML.slice(0, 80)),
  );
}

async function defilerJusquEnBas(page: Page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= h; y += 500) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(1200);
}

test.describe('mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });
  test('tout est visible sans défiler', async ({ page }) => {
    await page.goto('fr/');
    await page.waitForLoadState('load');
    expect(await opacitesNulles(page)).toEqual([]);
  });
});

test('tout est visible après avoir défilé jusqu’en bas', async ({ page }) => {
  await page.goto('fr/');
  await defilerJusquEnBas(page);
  expect(await opacitesNulles(page)).toEqual([]);
});

test('l’indicateur de saut compte 8 sections', async ({ page }) => {
  await page.goto('fr/');
  await expect(page.locator('.indicateur-saut')).toContainText('/08');
});
