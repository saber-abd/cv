import { test, expect } from '@playwright/test';

test.describe('bandeau de navigation (bureau)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('le survol déroule le bon groupe, la sortie le referme', async ({ page }) => {
    await page.goto('fr/');
    const nav = page.locator('.bandeau');
    await expect(nav).toHaveAttribute('data-ouvert', 'false');
    await nav.locator('.onglet-lien').nth(1).hover();
    await expect(nav).toHaveAttribute('data-ouvert', 'true');
    await expect(nav.locator('.onglet[data-actif="true"]')).toHaveAttribute('data-i', '1');
    await expect(nav.locator('.projet-lien').first()).toBeVisible();
    await page.mouse.move(700, 850);
    await expect(nav).toHaveAttribute('data-ouvert', 'false');
  });

  test('clavier : le focus ouvre, Échap referme et rend le focus à l’onglet', async ({ page }) => {
    await page.goto('fr/');
    const nav = page.locator('.bandeau');
    const onglet = nav.locator('.onglet-lien').nth(2);
    await onglet.focus();
    await expect(nav).toHaveAttribute('data-ouvert', 'true');
    await page.keyboard.press('Escape');
    await expect(nav).toHaveAttribute('data-ouvert', 'false');
    await expect(onglet).toBeFocused();
  });

  test('le sommaire mène aux sections de l’accueil et marque la section courante', async ({ page }) => {
    await page.goto('fr/');
    const liens = page.locator('.bandeau .saut-lien');
    await expect(liens).toHaveCount(8);
    await expect(liens.first()).toHaveAttribute('href', '/cv/fr/#liaison');
    await expect(page.locator('.bandeau .saut-lien[data-ici="true"]')).toHaveCount(1);
  });

  test('sur une page projet, l’aperçu montre le projet courant', async ({ page }) => {
    await page.goto('en/projects/java-rmi/');
    const courant = page.locator('.bandeau .projet-lien[aria-current="page"]');
    await expect(courant).toHaveCount(1);
    const i = await courant.getAttribute('data-apercu');
    await expect(page.locator('.bandeau .apercu').nth(Number(i))).toHaveAttribute('data-actif', 'true');
  });
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('les onglets restent de simples liens, aucun groupe affiché', async ({ page }) => {
    await page.goto('fr/');
    await expect(page.locator('.bandeau .onglet-lien')).toHaveCount(3);
    await expect(page.locator('.bandeau .groupe').first()).toBeHidden();
  });
});

test('mobile : pas de bandeau, pas de débordement', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('fr/');
  await expect(page.locator('.bandeau')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
