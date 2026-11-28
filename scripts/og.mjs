// Génère les images de partage (1200x630) par langue dans public/og/, avec les polices du site.
// node scripts/og.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const police = (f) => readFileSync(`node_modules/${f}`).toString('base64');
const sans = police('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2');
const mono = police('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2');
const textes = {
  fr: ['Ingénieur réseaux & télécoms en devenir', 'Master STRI, alternant chez Orange. Disponible en septembre 2027.'],
  en: ['Network & telecoms engineer in the making', 'Master’s degree, apprentice at Orange. Available from September 2027.'],
  it: ['Futuro ingegnere reti e telecomunicazioni', 'Laurea Magistrale, apprendista in Orange. Disponibile da settembre 2027.'],
};
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, [titre, sous]] of Object.entries(textes)) {
  await p.setContent(`<!doctype html><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:100 900}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2')}
body{margin:0;width:1200px;height:630px;background:#0e0f0c;color:#ecebe4;font-family:S;position:relative;overflow:hidden}
.m{font-family:M;font-size:22px;color:#8b8a80;position:absolute;left:72px;top:64px}.m b{color:#c8f560;font-weight:400}
h1{position:absolute;left:68px;bottom:150px;margin:0;font-size:150px;line-height:.86;letter-spacing:-.05em;font-weight:620}
p{position:absolute;left:72px;bottom:64px;margin:0;font-size:30px;line-height:1.3;max-width:900px}
p span{color:#8b8a80;display:block;font-size:24px;margin-top:6px}
svg{position:absolute;right:72px;top:60px}</style>
<div class="m">SYN → SYN-ACK → ACK  <b>${lang === 'fr' ? 'connexion établie' : lang === 'en' ? 'connection established' : 'connessione stabilita'}</b></div>
<svg width="360" height="130" viewBox="0 0 360 130" fill="none"><ellipse cx="180" cy="30" rx="150" ry="22" stroke="#8b8a80" stroke-dasharray="3 6"/><path d="M30 30 Q60 10 90 30 T150 30 T210 30 T270 30 T330 30" stroke="#c8f560" stroke-width="2"/><path d="M18 128 L28 24 L38 128 M322 128 L332 24 L342 128" stroke="#ecebe4" stroke-width="1.5"/></svg>
<h1>Saber<br>ABBADI</h1><p>${titre}<span>${sous}</span></p>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/og/${lang}.png` });
}
await b.close();
