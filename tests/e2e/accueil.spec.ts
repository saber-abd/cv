import { test, expect } from '@playwright/test';

for (const [width, height] of [[1440, 900], [1280, 720], [820, 1180], [390, 844], [844, 390], [667, 375]]) test(`ouverture ${width} x ${height} : nom, disponibilité, CV et contact sans défiler`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await page.goto('fr/');
  await expect(page.locator('h1')).toHaveText(/Saber\s+ABBADI/);
  const ouverture = page.locator('#accueil');
  await expect(ouverture.getByText('Disponible à partir de septembre 2027')).toBeInViewport({ ratio: 1 });
  await expect(ouverture.getByRole('link', { name: 'Télécharger le CV' })).toBeInViewport({ ratio: 1 });
  await expect(ouverture.getByRole('link', { name: 'Me contacter' })).toBeInViewport({ ratio: 1 });
});

test('la photo a un texte alternatif', async ({ page }) => {
  await page.goto('en/');
  await expect(page.locator('#accueil img')).toHaveAttribute('alt', 'Portrait of Saber ABBADI');
});

test('profil : les 6 atouts et leur exemple sont lisibles sans clic', async ({ page }) => {
  await page.goto('fr/');
  const atouts = page.locator('#profil .atout');
  await expect(atouts).toHaveCount(6);
  await expect(atouts.nth(1)).toContainText('appris seul');
});

test('l’humour réseau ne sort pas de la page 404 et du terminal caché', async ({ page }) => {
  await page.goto('fr/');
  const texte = await page.locator('body').innerText();
  for (const mot of ['SYN', 'traceroute', 'DNS', 'connexion établie', 'vous, peut-être']) expect(texte).not.toContain(mot);
});

test('la navigation marque la section lue', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('fr/');
  await page.locator('.lien-nav[data-section="parcours"]').click();
  await expect(page.locator('.lien-nav[data-section="parcours"]')).toHaveAttribute('aria-current', 'location');
  await expect(page.locator('#parcours h2')).toBeInViewport();
  await expect(page.locator('.lien-nav[aria-current]')).toHaveCount(1);
});
