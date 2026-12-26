import { test, expect } from '@playwright/test';

test('deux groupes de 8, aucune barre ni pourcentage', async ({ page }) => {
  await page.goto('fr/');
  const section = page.locator('#competences');
  await expect(section.locator('.groupe')).toHaveCount(2);
  for (const g of ['pratique', 'notions']) await expect(section.locator(`[data-groupe="${g}"] .competence`)).toHaveCount(8);
  expect(await section.innerText()).not.toMatch(/%/);
  await expect(section.locator('progress, [role="progressbar"], meter')).toHaveCount(0);
});

test('ouvrir Python montre le projet de messagerie et y mène', async ({ page }) => {
  await page.goto('fr/');
  const python = page.locator('#competences .competence', { hasText: 'Python' }).first();
  const lien = python.getByRole('link', { name: 'Serveur de messagerie en Python (SMTP et POP3)' });
  await expect(lien).toBeHidden();
  await python.locator('summary').click();
  await expect(lien).toBeVisible();
  await lien.click();
  await page.waitForURL(/\/fr\/projets\/messagerie-python\/$/);
});

test('une compétence sans exemple publié ne propose rien à ouvrir', async ({ page }) => {
  await page.goto('fr/');
  await expect(page.locator('#competences .competence', { hasText: 'Excel' }).locator('details')).toHaveCount(0);
});
