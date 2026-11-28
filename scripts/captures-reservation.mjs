// Captures de la plateforme de réservation en ligne (bureau 1440 px), pour la page projet.
// node scripts/captures-reservation.mjs
import { chromium } from '@playwright/test';

const base = 'https://reservation-platform.demonstration-pro.workers.dev/';
const pages = [
  ['standard', 'demo-standard/'],
  ['premium', 'demo-premium/'],
  ['diamant', 'demo-diamant/'],
  ['dashboard', 'demo-premium/apercu/dashboard/'],
];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
for (const [nom, chemin] of pages) {
  await p.goto(base + chemin, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.getByRole('button', { name: 'Tout refuser' }).click({ timeout: 3000 }).catch(() => {});
  await p.waitForTimeout(3500);
  await p.screenshot({ path: `src/assets/projets/plateforme-reservation/${nom}.png` });
  console.log(nom, p.url());
}
await b.close();
