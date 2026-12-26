import { test, expect } from '@playwright/test';

test.describe('menu déroulant (ordinateur)', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('le survol ouvre le bon groupe, l’aperçu suit le projet, la sortie referme', async ({ page }) => {
    await page.goto('fr/');
    const nav = page.locator('.bandeau');
    const projets = nav.getByRole('link', { name: 'Projets', exact: true });
    await expect(nav.locator('.projet-lien').first()).toBeHidden();
    await projets.hover();
    await expect(projets).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.locator('.projet-lien')).toHaveCount(4);
    await expect(nav.locator('.projet-lien').first()).toBeVisible();
    await nav.locator('.projet-lien').nth(2).hover();
    await expect(nav.locator('.apercu').nth(2)).toHaveAttribute('data-actif', 'true');
    await expect(nav).toHaveAttribute('data-ouvert', 'true');
    await page.mouse.move(700, 880);
    await expect(nav).toHaveAttribute('data-ouvert', 'false');
    await expect(nav.locator('.projet-lien').first()).toBeHidden();
  });

  test('passer d’un onglet à l’autre change de groupe, « En bref » n’en a pas', async ({ page }) => {
    await page.goto('fr/');
    const nav = page.locator('.bandeau');
    await nav.locator('.lien-nav').nth(2).hover();
    await expect(nav.getByRole('link', { name: 'Power BI' })).toBeVisible();
    await nav.locator('.lien-nav').nth(3).hover();
    await expect(nav.getByRole('link', { name: /Master 2 STRI/ })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Power BI' })).toBeHidden();
    await nav.locator('.lien-nav').nth(5).hover();
    await expect(nav).toHaveAttribute('data-ouvert', 'false');
  });

  test('clavier : le focus ouvre, Échap referme et rend le focus à l’onglet', async ({ page }) => {
    await page.goto('fr/');
    const nav = page.locator('.bandeau');
    const alternance = nav.locator('.lien-nav').first();
    await page.locator('header a').first().focus();
    await page.keyboard.press('Tab');
    await expect(alternance).toBeFocused();
    await expect(nav).toHaveAttribute('data-ouvert', 'true');
    await page.keyboard.press('Tab');
    await expect(nav.locator('.groupe a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(nav).toHaveAttribute('data-ouvert', 'false');
    await expect(alternance).toBeFocused();
  });

  test('chaque lien du menu mène à une partie qui existe', async ({ page }) => {
    await page.goto('fr/');
    const absents = await page.$$eval('.bandeau a[href*="#"]', (as) => as.map((a) => (a as HTMLAnchorElement).hash.slice(1)).filter((id) => !document.getElementById(id)));
    expect(absents).toEqual([]);
  });

  test('depuis le menu, une compétence s’ouvre sur ses exemples', async ({ page }) => {
    await page.goto('fr/');
    await page.locator('.bandeau .lien-nav').nth(2).hover();
    await page.locator('.bandeau').getByRole('link', { name: 'Python' }).click();
    await expect(page.locator('#competences details', { hasText: 'Python' }).first()).toHaveAttribute('open', '');
    await expect(page.locator('.bandeau')).toHaveAttribute('data-ouvert', 'false');
  });

  for (const width of [1024, 1280, 1920]) {
    test(`l’aperçu montre le schéma en entier (${width} px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('fr/');
      await page.locator('.bandeau .lien-nav').nth(1).hover();
      await page.locator('.projet-lien').nth(2).hover();
      const cadre = (await page.locator('.apercus').boundingBox())!;
      const dessin = (await page.locator('.apercu').nth(2).locator('svg:visible').boundingBox())!;
      expect(dessin.y).toBeGreaterThanOrEqual(cadre.y);
      expect(dessin.y + dessin.height).toBeLessThanOrEqual(cadre.y + cadre.height);
    });
  }

  test('écran bas : le groupe tient dans la fenêtre', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 500 });
    await page.goto('it/');
    await page.locator('.bandeau .lien-nav').nth(1).hover();
    const groupe = page.locator('.onglet[data-actif="true"] .groupe');
    await expect(groupe).toBeVisible();
    const boite = (await groupe.boundingBox())!;
    expect(boite.y + boite.height).toBeLessThanOrEqual(501);
  });
});

test.describe('tablette tactile large', () => {
  test.use({ viewport: { width: 1180, height: 820 }, hasTouch: true });
  test('un toucher suit le lien sans laisser le menu ouvert', async ({ page }) => {
    await page.goto('fr/');
    await page.locator('.bandeau .lien-nav').nth(3).tap();
    await expect(page).toHaveURL(/#parcours$/);
    await page.waitForTimeout(400);
    await expect(page.locator('.bandeau')).toHaveAttribute('data-ouvert', 'false');
  });
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  test('les onglets restent des liens et tout le contenu est visible', async ({ page }) => {
    await page.goto('fr/');
    await expect(page.locator('.bandeau .lien-nav')).toHaveCount(6);
    await expect(page.locator('.bandeau .groupe').first()).toBeHidden();
    const caches = await page.$$eval('[data-apparait], [data-apparait="suite"] > *', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
    expect(caches).toBe(0);
  });
});

test('téléphone : le menu liste aussi les projets', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('fr/');
  await expect(page.locator('.bandeau')).toBeHidden();
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.locator('dialog.menu .sous-menu a')).toHaveCount(4);
  await expect(page.locator('dialog.menu .sous-menu a').last()).toBeVisible();
});
