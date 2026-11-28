// Rend un SVG de couverture en PNG 1600x1000 avec la police JetBrains Mono du site.
// node scripts/svg-vers-png.mjs src/assets/projets/<slug>/architecture.svg
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const svg = resolve(process.argv[2]);
const police = resolve('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2');
const html = `<!doctype html><style>
@font-face{font-family:'JetBrains Mono';src:url('data:font/woff2;base64,${readFileSync(police).toString('base64')}') format('woff2');font-weight:100 800}
html,body{margin:0}svg{display:block;width:1600px;height:1000px}</style>${readFileSync(svg, 'utf8')}`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
await p.setContent(html);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: svg.replace(/\.svg$/, '.png') });
await b.close();
