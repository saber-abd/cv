import { test, expect } from '@playwright/test';
import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { MOTIF_TELEPHONE, PRENOMS } from '../unit/garde-fous';

// Toutes les pages HTML construites (hors redirection racine et 404).
function pages(dossier = 'dist'): string[] {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return pages(chemin);
    return nom === 'index.html' && chemin !== join('dist', 'index.html') ? [relative('dist', dossier).split(sep).join('/') + '/'] : [];
  });
}
const PAGES = pages();
const INTERDITS = [MOTIF_TELEPHONE, /HELP'?OPS/i, /SENTINEL/i, ...PRENOMS.map((p) => new RegExp(`\\b${p}\\b`)), /[–—]/];

test('il y a bien des pages à vérifier dans les trois langues', () => {
  expect(PAGES.length).toBeGreaterThanOrEqual(3 * 6);
});

for (const chemin of PAGES) {
  test.describe(chemin, () => {
    test('200, sans erreur, liens sous /cv/, images chargées, rien d’interdit', async ({ page }) => {
      const erreurs: string[] = [];
      page.on('pageerror', (e) => erreurs.push(e.message));
      page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()));
      const res = await page.goto(chemin);
      expect(res?.status()).toBe(200);
      await page.waitForLoadState('networkidle');
      const mauvaisLiens = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!).filter((h) => !h.startsWith('/cv/')));
      expect(mauvaisLiens).toEqual([]);
      // Toutes les images (y compris paresseuses) se chargent.
      await page.$$eval('img', (imgs) => imgs.forEach((i) => (i.loading = 'eager')));
      await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 15000 });
      const cassees = await page.$$eval('img', (imgs) => imgs.filter((i) => (i.getAttribute('src') || i.currentSrc) && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
      expect(cassees).toEqual([]);
      const texte = await page.locator('body').innerText();
      const html = await page.content();
      for (const motif of INTERDITS) {
        expect(motif.test(texte), `${motif} dans le texte`).toBe(false);
        expect(MOTIF_TELEPHONE.test(html), 'téléphone dans le HTML').toBe(false);
      }
      expect(erreurs).toEqual([]);
    });

    test('360 px : pas de défilement horizontal', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(chemin);
      await page.waitForLoadState('networkidle');
      const deborde = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(deborde).toBe(false);
    });
  });

  test.describe(`${chemin} (mouvement réduit)`, () => {
    test.use({ reducedMotion: 'reduce' });
    test('aucun élément animé ne reste invisible', async ({ page }) => {
      await page.goto(chemin);
      await page.waitForLoadState('networkidle');
      const invisibles = await page.$$eval('[data-reveal], [data-reveal-group] > *, .photo, .nom', (els) =>
        els.filter((e) => Number(getComputedStyle(e).opacity) < 0.99 || getComputedStyle(e).clipPath.includes('100%')).length,
      );
      expect(invisibles).toBe(0);
    });
  });
}
