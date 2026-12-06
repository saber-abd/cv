import { test, expect } from '@playwright/test';

test('l’indicateur de saut s’efface au-dessus du pied de page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('fr/');
  const ind = page.locator('.indicateur-saut');
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(ind).toHaveAttribute('data-pied', 'true');
  await expect(ind).toHaveCSS('opacity', '0');
});
