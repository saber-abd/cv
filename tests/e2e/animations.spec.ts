import { test, expect } from '@playwright/test';

test('changement de thème : cercle depuis le bouton, puis plus aucune trace', async ({ page }) => {
  await page.goto('fr/');
  await page.waitForTimeout(1200);
  await page.locator('.bascule-theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-bascule', '');
  await expect
    .poll(() => page.evaluate(() => document.getAnimations().some((a) => (a.effect as KeyframeEffect).pseudoElement === '::view-transition-new(root)')), { intervals: [20], timeout: 1500 })
    .toBe(true);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).not.toHaveAttribute('data-bascule', '');
});

test('en descendant la page, rien ne reste caché', async ({ page }) => {
  await page.goto('fr/');
  const hauteur = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < hauteur; y += 500) {
    await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y);
    await page.waitForTimeout(60);
  }
  await expect
    .poll(() => page.$$eval('[data-apparait]:not([data-apparait="suite"]), [data-apparait="suite"] > *, main .noeud, main .trait', (els) =>
        // Chaque schéma a une version large et une étroite : seule celle qui est affichée compte.
        els.filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).opacity !== '1').length,
      ),
    )
    .toBe(0);
});

test('une ancre directe affiche la partie visée et celles du dessus', async ({ page }) => {
  await page.goto('fr/#contact');
  await expect
    .poll(() => page.$$eval('[data-apparait]:not([data-apparait="suite"])', (els) => els.filter((e) => e.getBoundingClientRect().bottom < 0 && getComputedStyle(e).opacity !== '1').length))
    .toBe(0);
});

test('le parcours se remplit avec la lecture', async ({ page }) => {
  await page.goto('fr/');
  const lu = () => page.locator('#parcours .frise').evaluate((e) => Number((e as HTMLElement).style.getPropertyValue('--lu')));
  expect(await lu()).toBe(0);
  await page.locator('#profil').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
  await expect.poll(lu).toBe(1);
});

test('vidéo : chargée à l’approche, arrêtée par son bouton', async ({ page }) => {
  await page.goto('fr/');
  const video = page.locator('#alternance video');
  await expect(video).not.toHaveAttribute('src', /./);
  await video.evaluate((v) => v.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await expect(video).toHaveAttribute('src', /\/cv\/video\/relais\.mp4$/);
  const pause = page.getByRole('button', { name: 'Mettre la vidéo en pause' });
  await pause.click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.getByRole('button', { name: 'Lire la vidéo' })).toBeVisible();
});

test.describe('mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });
  test('image fixe à la place de la vidéo, tout est visible d’emblée', async ({ page }) => {
    await page.goto('fr/');
    const video = page.locator('#alternance video');
    await video.evaluate((v) => v.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await page.waitForTimeout(400);
    await expect(video).not.toHaveAttribute('src', /./);
    await expect(page.locator('#alternance .sequence img')).toBeVisible();
    const caches = await page.$$eval('[data-apparait]:not([data-apparait="suite"]), [data-apparait="suite"] > *, main .noeud', (els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
    expect(caches).toBe(0);
    await page.locator('.bascule-theme').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).not.toHaveAttribute('data-bascule', '');
  });
});

test('messagerie : l’échange SMTP se joue, reste lisible, et se rejoue', async ({ page }) => {
  await page.goto('fr/projets/messagerie-python/');
  const bloc = page.locator('[data-echange]');
  await expect(bloc).toHaveAttribute('data-etat', 'attente');
  await bloc.scrollIntoViewIfNeeded();
  await expect(bloc).toHaveAttribute('data-etat', 'joue');
  await expect(bloc.locator('.message')).toHaveCount(13);
  const enCours = () => bloc.evaluate((b) => b.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length);
  await expect.poll(enCours, { timeout: 12000 }).toBe(0);
  await expect(bloc.locator('.message').last()).toHaveCSS('opacity', '1');
  await bloc.getByRole('button').click();
  expect(await enCours()).toBeGreaterThan(0);
});

test('infrastructure : schémas de supervision et de vérification dessinés une fois à l’écran', async ({ page }) => {
  await page.goto('fr/projets/infra-securisee/');
  const schemas = page.locator('#schemas .schema');
  await expect(schemas).toHaveCount(2);
  for (const i of [0, 1]) {
    await schemas.nth(i).scrollIntoViewIfNeeded();
    await expect(schemas.nth(i)).toHaveAttribute('data-anime', 'fait');
    await expect.poll(() => schemas.nth(i).locator('svg:visible .noeud').last().evaluate((n) => getComputedStyle(n).opacity)).toBe('1');
  }
});
