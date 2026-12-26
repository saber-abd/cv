// Captures de la plateforme de réservation en ligne, pour la page projet (données fictives, aucun compte).
// node scripts/captures-reservation.mjs <dossier>   -> essai.png, theme-fonce.png, à relire puis convertir en JPEG.
import { chromium } from '@playwright/test';

const base = 'https://reservation-platform.demonstration-pro.workers.dev/';
const sortie = process.argv[2] ?? '.';
const b = await chromium.launch();
const ouvrir = async (chemin) => {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
  await p.goto(base + chemin, { waitUntil: 'load', timeout: 40000 });
  await p.getByRole('button', { name: 'Tout refuser' }).click({ timeout: 4000 }).catch(() => {});
  await p.waitForTimeout(4500);
  return p;
};
await Promise.all([
  // Réservation à essayer sur l'accueil : on réserve au garage, seuls le téléphone et le planning sont gardés.
  (async () => {
    const p = await ouvrir('');
    await p.locator('.es-metiers label', { hasText: 'garage' }).click();
    await p.waitForTimeout(900);
    await p.locator('[data-heures] label').nth(4).click();
    await p.locator('[data-reserver]').click();
    await p.waitForTimeout(3500);
    await p.locator('[data-essai]').screenshot({ path: `${sortie}/essai.png` });
  })(),
  // Tableau de bord du garage, aperçu public, thème foncé.
  (async () => {
    const p = await ouvrir('demo-premium/apercu/dashboard/');
    await p.locator('[data-bouton-theme]').first().click();
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${sortie}/theme-fonce.png` });
  })(),
]);
await b.close();
