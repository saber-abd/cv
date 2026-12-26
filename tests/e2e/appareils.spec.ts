import { test, expect, devices } from '@playwright/test';

// `main` et `html` masquent ce qui dépasse à droite : la largeur de défilement ne révèle donc rien.
// On mesure chaque élément.
const TAILLES: [string, number, number][] = [
  ['petit téléphone', 320, 568],
  ['Android', 360, 780],
  ['iPhone', 390, 844],
  ['grand téléphone', 430, 932],
  ['téléphone couché', 844, 390],
  ['tablette debout', 768, 1024],
  ['tablette couchée', 1024, 768],
  ['petit portable', 1280, 720],
  ['ordinateur', 1440, 900],
  ['grand écran', 1920, 1080],
];
const PAGES = ['fr/', 'en/', 'it/', 'fr/projets/', 'fr/projets/infra-securisee/', 'it/progetti/java-rmi/', 'en/projects/messagerie-python/', 'fr/projets/plateforme-reservation/', 'en/projects/plateforme-reservation/', 'it/progetti/plateforme-reservation/', 'it/in-breve/', 'fr/nexistepas/'];

for (const [nom, width, height] of TAILLES) {
  test(`${nom} (${width} x ${height}) : rien ne dépasse, rien n’est coupé`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const chemin of PAGES) {
      await page.goto(chemin);
      await page.evaluate(() => document.fonts.ready);
      const defauts = await page.evaluate(() => {
        const l = document.documentElement.clientWidth;
        const nom = (e: Element) => `${e.tagName}.${e.getAttribute('class') ?? ''} « ${(e.textContent ?? '').trim().slice(0, 30)} »`;
        const visibles = [...document.querySelectorAll('header *, main *, footer *')].filter((e) => {
          const r = e.getBoundingClientRect();
          // Les crêtes du décor débordent exprès : leur SVG les coupe, et lui est bien mesuré.
          // Les blocs de code défilent dans leur cadre ; les textes réservés aux lecteurs d'écran sont hors champ exprès.
          return r.width > 1 && r.height > 1 && !e.closest('pre code, .sr-only, .evitement, .crete');
        });
        const depasse = visibles.filter((e) => {
          const r = e.getBoundingClientRect();
          return r.right > l + 1 || r.left < -1;
        });
        // Texte des schémas : dans sa boîte.
        const horsBoite = [...document.querySelectorAll<SVGGElement>('.noeud')].filter((g) => {
          const b = g.querySelector('rect')!.getBoundingClientRect();
          return b.width > 0 && [...g.querySelectorAll('text')].some((t) => {
            const r = t.getBoundingClientRect();
            return r.left < b.left + 2 || r.right > b.right - 2;
          });
        });
        return [...depasse, ...horsBoite].map(nom);
      });
      expect(defauts, chemin).toEqual([]);
    }
  });
}

test('téléphone : boutons et liens principaux font au moins 44 px de haut', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const chemin of ['fr/', 'fr/projets/', 'fr/projets/java-rmi/', 'fr/en-bref/']) {
    await page.goto(chemin);
    const petits = await page.$$eval('header a, header button, .bouton, .filtre, summary, input[type="range"], footer a', (els) =>
      els.filter((e) => e.getBoundingClientRect().height > 0 && e.getBoundingClientRect().height < 43.5).map((e) => e.outerHTML.slice(0, 90)),
    );
    expect(petits, chemin).toEqual([]);
  }
});

test('téléphone : les schémas gardent un texte lisible (11 px au moins)', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('fr/projets/infra-securisee/');
  const tailles = await page.locator('main .schema .forme-etroite').evaluateAll((l) => l.map((s) => (14 * s.getBoundingClientRect().width) / (s as unknown as SVGSVGElement).viewBox.baseVal.width));
  await expect(page.locator('main .schema .forme-large:visible')).toHaveCount(0);
  expect(tailles).toHaveLength(3);
  expect(Math.min(...tailles)).toBeGreaterThanOrEqual(11);
});

test.describe('au doigt, sur un vrai profil de téléphone', () => {
  const { defaultBrowserType: _, ...pixel } = devices['Pixel 7'];
  test.use(pixel);

  test('le menu s’ouvre, mène à la section et se referme', async ({ page }) => {
    await page.goto('fr/');
    const menu = page.locator('dialog.menu');
    await page.getByRole('button', { name: 'Menu', exact: true }).tap();
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Compétences' }).tap();
    await expect(menu).toBeHidden();
    await expect(page.locator('#competences h2')).toBeInViewport();
  });

  test('changer de langue depuis le menu garde la page', async ({ page }) => {
    await page.goto('fr/en-bref/');
    await page.getByRole('button', { name: 'Menu', exact: true }).tap();
    await page.locator('dialog.menu').getByRole('link', { name: 'IT', exact: true }).tap();
    await page.waitForURL(/\/it\/in-breve\/$/);
  });

  test('une compétence s’ouvre au doigt', async ({ page }) => {
    await page.goto('fr/');
    const java = page.locator('#competences summary', { hasText: 'Java' });
    await java.tap();
    await expect(page.locator('#competences details[open]', { hasText: 'Java RMI' })).toBeVisible();
  });
});

test('menu ouvert puis écran agrandi : le menu se ferme', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto('fr/');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect(page.locator('dialog.menu')).toBeHidden();
  await expect(page.locator('.liens')).toBeVisible();
});
