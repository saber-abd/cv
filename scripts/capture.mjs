// Capture d'une page du build servi en local (npm run preview).
// node scripts/capture.mjs <chemin> <sortie.png> [--mobile] [--light] [--full] [--scroll=N] [--reduced]
import { chromium } from '@playwright/test';

const [chemin = 'fr/', sortie = 'capture.png', ...opts] = process.argv.slice(2);
const a = (n) => opts.includes(`--${n}`);
const scroll = Number((opts.find((o) => o.startsWith('--scroll=')) ?? '=0').split('=')[1]);
const navigateur = await chromium.launch();
const page = await navigateur.newPage({
  viewport: a('mobile') ? { width: 390, height: 844 } : { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  reducedMotion: a('reduced') ? 'reduce' : 'no-preference',
});
if (a('light')) await page.addInitScript(() => localStorage.setItem('cv-theme', 'light'));
await page.goto(`http://localhost:4321/cv/${chemin}`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2600);
if (scroll) {
  for (let y = 0; y < scroll; y += 400) { await page.mouse.wheel(0, 400); await page.waitForTimeout(80); }
  await page.waitForTimeout(1500);
}
await page.screenshot({ path: sortie, fullPage: a('full') });
await navigateur.close();
