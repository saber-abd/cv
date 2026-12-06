import { test, expect } from '@playwright/test';

test('héros : nom, disponibilité et poignée de main décorative', async ({ page }) => {
  await page.goto('fr/');
  const h1 = page.locator('h1');
  await expect(h1).toContainText('Saber');
  await expect(h1).toContainText('ABBADI');
  await expect(page.locator('#liaison').getByText('Disponible à partir de septembre 2027')).toBeVisible();
  const poignee = page.locator('.poignee');
  await expect(poignee).toContainText('SYN');
  await expect(poignee).toContainText('ACK');
  await expect(poignee).toHaveAttribute('aria-hidden', 'true');
});

test('profil : 6 atouts dont l’exemple se déplie', async ({ page }) => {
  await page.goto('fr/');
  const atouts = page.locator('#profil .atout');
  await expect(atouts).toHaveCount(6);
  const bouton = atouts.first().getByRole('button');
  await expect(bouton).toHaveAttribute('aria-expanded', 'false');
  const exemple = atouts.first().locator('.atout-exemple');
  await expect(exemple).toBeHidden();
  await bouton.click();
  await expect(bouton).toHaveAttribute('aria-expanded', 'true');
  await expect(exemple).toBeVisible();
});

test('la photo a un texte alternatif', async ({ page }) => {
  await page.goto('en/');
  await expect(page.locator('#profil img')).toHaveAttribute('alt', 'Portrait of Saber ABBADI');
});
