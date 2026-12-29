import { test, expect } from '@playwright/test';

test('l’index liste les projets et le filtre fonctionne', async ({ page }) => {
  await page.goto('fr/projets/');
  const cartes = page.locator('.carte-projet');
  const total = await cartes.count();
  expect(total).toBeGreaterThan(1);
  const bouton = page.getByRole('button', { name: 'Formation', exact: true });
  await bouton.click();
  await expect(bouton).toHaveAttribute('aria-pressed', 'true');
  const visibles = page.locator('.carte-projet:visible');
  const nbVisibles = await visibles.count();
  for (let i = 0; i < nbVisibles; i++) await expect(visibles.nth(i)).toHaveAttribute('data-type', 'ecole');
  await page.getByRole('button', { name: 'Tous', exact: true }).click();
  await expect(page.locator('.carte-projet:visible')).toHaveCount(total);
});

test('une page projet a ses trois sections et un projet suivant', async ({ page }) => {
  await page.goto('fr/projets/java-rmi/');
  await expect(page.locator('h1')).toBeVisible();
  for (const titre of ['Contexte', 'Ce que j’ai fait', 'Ce que j’en retire'])
    await expect(page.getByRole('heading', { level: 2, name: titre })).toBeVisible();
  const suivant = page.locator('a.projet-suivant');
  const href = await suivant.getAttribute('href');
  expect(href).toMatch(/^\/cv\/fr\/projets\/[a-z-]+\/$/);
  expect(href).not.toBe('/cv/fr/projets/java-rmi/');
});

test('le sélecteur EN mène à la même page projet en anglais', async ({ page }) => {
  await page.goto('fr/projets/java-rmi/');
  await page.getByRole('link', { name: 'EN', exact: true }).first().click();
  await page.waitForURL(/\/cv\/en\/projects\/java-rmi\/$/);
});

test('la visionneuse s’ouvre, se ferme avec Échap et rend le focus', async ({ page }) => {
  await page.goto('fr/projets/messagerie-python/');
  const declencheur = page.locator('[data-visionneuse]').first();
  await declencheur.click();
  const dialogue = page.locator('dialog.visionneuse');
  await expect(dialogue).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialogue).toBeHidden();
  await expect(declencheur).toBeFocused();
});

test('l’accueil montre les cartes de projets et un lien vers l’index', async ({ page }) => {
  await page.goto('it/');
  expect(await page.locator('#projets .carte-projet').count()).toBeGreaterThan(1);
  await expect(page.locator('#projets a[href="/cv/it/progetti/"]')).toHaveCount(1);
});

test('le sommaire mène aux parties de la page projet', async ({ page }) => {
  await page.goto('fr/projets/messagerie-python/');
  const liens = page.locator('.lien-sommaire');
  await expect(liens).toHaveText(['Contexte', 'Ce que j’ai fait', 'Ce que j’en retire', 'Un message envoyé, étape par étape', 'Visuels', 'Session réelle, rejouée']);
  await liens.nth(4).click();
  await expect(page.locator('#titre-visuels')).toBeInViewport();
  await expect(liens.nth(4)).toHaveAttribute('aria-current', 'location');
});

test('projet de réservation : les vidéos se chargent à l’approche et la pause tient', async ({ page }) => {
  await page.goto('fr/projets/plateforme-reservation/');
  const videos = page.locator('video[data-sequence]');
  await expect(videos).toHaveCount(4);
  const pont = page.locator('video[data-sequence$="/pont"]');
  await expect(pont).not.toHaveAttribute('src', /./);
  await pont.evaluate((v) => v.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await expect(pont).toHaveAttribute('src', /\/cv\/video\/pont\.mp4$/);
  await page.locator('.cadre-video', { has: pont }).getByRole('button').evaluate((b: HTMLButtonElement) => {
    b.hidden = false;
    b.click();
  });
  await expect.poll(() => pont.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test.describe('projet de réservation : galeries', () => {
  const page3d = 'fr/projets/plateforme-reservation/';

  test('un seul extrait est chargé à la fois, celui qu’on choisit', async ({ page }) => {
    await page.goto(page3d);
    const g = page.locator('[data-galerie="univers"]');
    const videos = g.locator('video');
    await expect(videos).toHaveCount(9);
    await expect(g.locator('video[src]')).toHaveCount(0);
    await g.evaluate((e) => e.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await expect(g.locator('video[src]')).toHaveCount(1);
    const montre = g.getByRole('button', { name: 'La montre' });
    await montre.click();
    await expect(montre).toHaveAttribute('aria-pressed', 'true');
    await expect(g.locator('button[aria-pressed="true"]')).toHaveCount(1);
    await expect(videos.nth(1)).toHaveAttribute('src', /\/cv\/video\/design\/montre\.mp4$/);
    await expect(g.locator('video[src]')).toHaveCount(2);
    await expect(g.locator('figcaption p:visible')).toHaveText(/^La montre\./);
    await expect(g.locator('.vue:visible')).toHaveCount(1);
  });

  test('au clavier, et la pause est gardée d’un extrait à l’autre', async ({ page }) => {
    await page.goto(page3d);
    const g = page.locator('[data-galerie="etapes-3d"]');
    await g.evaluate((e) => e.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await g.locator('.commande').evaluate((b: HTMLButtonElement) => {
      b.hidden = false;
      b.click();
    });
    await g.getByRole('button', { name: /Volume/ }).focus();
    await page.keyboard.press('Enter');
    await expect(g.locator('figcaption p:visible')).toHaveText(/^Volume\./);
    await expect(g.getByRole('button', { name: 'Lire la vidéo' })).toBeVisible();
    expect(await g.locator('video').evaluateAll((l) => (l as HTMLVideoElement[]).every((v) => v.paused))).toBe(true);
  });

  test('mouvement réduit : les images changent, aucune vidéo ne se charge', async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.goto(page3d);
    const g = page.locator('[data-galerie="etapes-3d"]');
    await g.evaluate((e) => e.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await g.getByRole('button', { name: /Lumière/ }).click();
    await expect(g.locator('.vue:visible img')).toHaveAttribute('alt', /ombre/);
    await expect(g.locator('video[src]')).toHaveCount(0);
    await page.close();
  });

  test('sans JavaScript : une image et tous les textes', async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(page3d);
    const g = page.locator('[data-galerie="univers"]');
    await expect(g.locator('.vue:visible')).toHaveCount(1);
    await expect(g.locator('figcaption p:visible')).toHaveCount(9);
    await expect(g.locator('.choix')).toBeHidden();
    await page.close();
  });

  test('chaque schéma et chaque galerie sont dans le texte, une seule fois', async ({ page }) => {
    for (const chemin of [page3d, 'en/projects/plateforme-reservation/', 'it/progetti/plateforme-reservation/']) {
      await page.goto(chemin);
      await expect(page.locator('.media [data-galerie]')).toHaveCount(2);
      await expect(page.locator('.media .schema')).toHaveCount(3);
      await expect(page.locator('article .schema')).toHaveCount(3);
    }
  });
});
