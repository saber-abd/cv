import { test, expect } from '@playwright/test';

test('5 étapes, de la plus récente à la plus ancienne, statut écrit en texte', async ({ page }) => {
  await page.goto('fr/');
  const etapes = page.locator('#parcours .etape');
  await expect(etapes).toHaveCount(5);
  await expect(etapes.nth(0)).toContainText('à venir');
  await expect(etapes.nth(1)).toContainText('en cours');
  await expect(etapes.nth(4)).toContainText('2021 - 2024');
  await expect(etapes.nth(4)).toContainText('terminé');
});
