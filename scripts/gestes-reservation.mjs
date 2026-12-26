// Filme le geste de chaque démo de la plateforme de réservation, image par image : l'horloge de la page est arrêtée
// et avance de 40 ms à chaque capture, le résultat est donc fluide même sans carte graphique.
// node scripts/gestes-reservation.mjs <panne|pont|ciseaux> <dossier>   -> 110 images à 25 par seconde, puis :
// ffmpeg -framerate 25 -i <dossier>/%03d.jpg -vf "scale=1280:720,tpad=stop_mode=clone:stop_duration=1" -an \
//   -c:v libx264 -preset slow -pix_fmt yuv420p -crf 24 -movflags +faststart public/video/<nom>.mp4
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const [, , nom, sortie] = process.argv;
const PAGES = { panne: ['demo-standard/', 'h1'], pont: ['demo-premium/?3d', '[data-pont]'], ciseaux: ['demo-diamant/?3d', '[data-geste]'] };
if (!PAGES[nom] || !sortie) throw new Error('Usage : gestes-reservation.mjs <panne|pont|ciseaux> <dossier>');
const [chemin, section] = PAGES[nom];
const IMAGES = 110;
const PAS = 40;
mkdirSync(sortie, { recursive: true });

const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1440, height: 810 } });
await p.clock.install();
await p.goto('https://reservation-platform.demonstration-pro.workers.dev/' + chemin, { waitUntil: 'load', timeout: 40000 });
await p.getByRole('button', { name: 'Tout refuser' }).click({ timeout: 4000 }).catch(() => {});
await p.mouse.move(700, 300);
await p.waitForTimeout(3500);
const aller = (y) => p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
if (nom === 'panne') {
  await aller(60);
  await p.waitForTimeout(800);
} else {
  // Approche par paliers : la scène 3D se charge avant d'arriver à l'écran.
  const y = await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, section);
  for (const d of [900, 300, 0]) {
    await aller(y - d);
    await p.waitForTimeout(1200);
  }
  await p.waitForTimeout(6000);
}
const centre = async (l) => {
  const r = await l.boundingBox();
  return [r.x + r.width / 2, r.y + r.height / 2];
};
/** Ce que fait la souris, par numéro d'image. */
const gestes = {};
if (nom === 'panne') {
  const batterie = await centre(p.getByText('La batterie ne tient plus').first());
  const ecran = await centre(p.getByText(/cran est noir/).first());
  gestes[4] = () => p.mouse.move(...batterie, { steps: 4 });
  gestes[8] = () => p.mouse.click(...batterie);
  gestes[52] = () => p.mouse.move(...ecran, { steps: 4 });
  gestes[56] = () => p.mouse.click(...ecran);
} else if (nom === 'pont') {
  const bouton = await centre(p.locator('[data-pont-bouton]'));
  gestes[3] = () => p.mouse.move(...bouton, { steps: 4 });
  gestes[8] = () => p.mouse.down();
  gestes[75] = () => p.mouse.up();
} else {
  const couper = await centre(p.locator('[data-geste-couper]'));
  gestes[3] = () => p.mouse.move(...couper, { steps: 4 });
  gestes[8] = () => p.mouse.click(...couper);
  gestes[62] = () => p.mouse.click(...couper);
}
await p.clock.pauseAt(new Date(Date.now() + 500));
for (let i = 0; i < IMAGES; i++) {
  await gestes[i]?.();
  await p.clock.runFor(PAS);
  // Les transitions CSS ne suivent pas l'horloge simulée : on les avance à la main.
  await p.evaluate((d) => {
    for (const a of document.getAnimations()) {
      if (a.playState === 'finished' || a.timeline !== document.timeline) continue; // sauf celles liées au défilement
      a.pause();
      const suite = (Number(a.currentTime) || 0) + d;
      if (suite >= Number(a.effect?.getComputedTiming().endTime ?? Infinity)) a.finish();
      else a.currentTime = suite;
    }
  }, PAS);
  await p.screenshot({ path: `${sortie}/${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 94 });
}
await b.close();
