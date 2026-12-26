// Génère les images de partage (1200x630) par langue dans public/og/, avec les polices du site.
// node scripts/og.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const police = (f) => readFileSync(`node_modules/${f}`).toString('base64');
const sans = police('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2');
const photo = readFileSync('src/assets/photo/saber.jpg').toString('base64');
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
body{margin:0;width:1200px;height:630px;background:#f4f6f3;color:#15211b;font-family:S;display:grid;grid-template-columns:1fr 470px}
div{padding:0 40px 0 72px;align-self:center}
h1{margin:0 0 0 -5px;font-size:142px;line-height:.88;letter-spacing:-.055em;font-weight:650}
p{margin:34px 0 0;font-size:30px;line-height:1.3}p span{color:#1d5a41;display:block;font-size:25px;margin-top:12px}
img{width:470px;height:630px;object-fit:cover;object-position:50% 25%}</style>
<div><h1>Saber<br>ABBADI</h1><p>${titre}<span>${sous}</span></p></div><img src="data:image/jpeg;base64,${photo}">`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/og/${lang}.png` });
}
await b.close();
