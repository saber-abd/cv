import { test, expect } from '@playwright/test';

test('5 sauts dans l’ordre, statut écrit en texte, blague au dernier', async ({ page }) => {
  await page.goto('fr/');
  const sauts = page.locator('#parcours .saut');
  await expect(sauts).toHaveCount(5);
  await expect(sauts.nth(0)).toContainText('2021 - 2024');
  await expect(sauts.nth(0)).toContainText('terminé');
  await expect(sauts.nth(3)).toContainText('en cours');
  await expect(sauts.nth(4)).toContainText('à venir');
  await expect(sauts.nth(4)).toContainText('vous, peut-être ?');
});

test('bureau : la section est épinglée', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('fr/');
  await page.locator('#parcours').scrollIntoViewIfNeeded();
  await expect(page.locator('.pin-spacer > .parcours-scene')).toHaveCount(1);
});

test('mobile : pas d’épinglage ni de débordement', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('fr/');
  await page.locator('#parcours').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(deborde).toBe(false);
});
