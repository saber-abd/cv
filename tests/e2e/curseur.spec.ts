import { test, expect, type Page } from '@playwright/test';

const curseur = (page: Page) => page.locator('.curseur-site');

/** Amène l'élément au milieu de l'écran puis pose la souris dessus (en fraction de sa taille). */
async function survoler(page: Page, selecteur: string, fx = 0.5, fy = 0.5) {
  const cible = page.locator(selecteur).first();
  await cible.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const r = (await cible.boundingBox())!;
  await page.mouse.move(r.x + r.width * fx, r.y + r.height * fy, { steps: 3 });
}

test('accueil : le curseur change avec la zone survolée', async ({ page }) => {
  await page.goto('fr/');
  await expect(page.locator('html')).not.toHaveClass(/curseur-actif/);
  for (const [selecteur, mode] of [
    ['.nom', 'viseur'],
    ['.heros-photo', 'focale'],
    ['#profil h2', 'focale'],
    ['#liaison .cadre', 'viseur'],
    ['#parcours h2', 'paquet'],
    ['#competences h2', 'inverse'],
    ['#projets .carte-lien', 'ouvrir'],
    ['#contact h2', 'ping'],
    ['#contact a.bouton', 'lien'],
  ]) {
    await survoler(page, selecteur);
    await expect(curseur(page), selecteur).toHaveAttribute('data-mode', mode);
    await expect(curseur(page)).toHaveAttribute('data-visible', 'true');
  }
  await expect(page.locator('html')).toHaveClass(/curseur-actif/);
});

test('parcours : le numéro suit l’étape survolée', async ({ page }) => {
  await page.goto('fr/');
  await survoler(page, '#etape-2 h3');
  await expect(page.locator('.curseur-lecture')).toHaveText('ttl=2');
});

test('contact : un clic envoie un écho, les boutons suivent la souris', async ({ page }) => {
  await page.goto('fr/');
  await survoler(page, '#contact h2');
  await expect(curseur(page)).toHaveAttribute('data-fond', 'vert');
  await page.mouse.down();
  await expect(page.locator('.curseur-onde')).toHaveCount(1);
  await page.mouse.up();
  await expect(page.locator('.curseur-lecture')).toHaveText('icmp_seq=1 ttl=64');
  await expect(page.locator('.curseur-onde')).toHaveCount(0);
  await survoler(page, '#contact a.lien-cv', 0.85, 0.5);
  await expect.poll(() => page.locator('#contact a.lien-cv').evaluate((e) => e.style.translate)).not.toBe('');
  await page.mouse.move(5, 5);
  await expect.poll(() => page.locator('#contact a.lien-cv').evaluate((e) => e.style.translate)).toBe('');
});

test('page projet : loupe sur les visuels, curseur bloc sur le code, curseur normal dans la visionneuse', async ({ page }) => {
  await page.goto('fr/projets/plateforme-reservation/');
  await survoler(page, 'pre.astro-code');
  await expect(curseur(page)).toHaveAttribute('data-mode', 'terminal');
  await survoler(page, '[data-visionneuse]');
  await expect(curseur(page)).toHaveAttribute('data-mode', 'loupe');
  await expect.poll(() => page.locator('.curseur-anneau').evaluate((e) => e.style.backgroundImage)).toContain('url(');
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.locator('dialog[open]')).toBeVisible();
  await expect.poll(() => page.locator('dialog[open]').evaluate((e) => getComputedStyle(e).cursor)).toBe('auto');
});

test.describe('mouvement réduit', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('curseur normal', async ({ page }) => {
    await page.goto('fr/');
    await survoler(page, '.nom');
    await expect(page.locator('html')).not.toHaveClass(/curseur-actif/);
    await expect(page.locator('.curseur-point')).toHaveCSS('opacity', '0');
  });
});
