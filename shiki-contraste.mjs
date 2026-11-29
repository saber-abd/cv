// Thèmes Shiki vitesse, couleurs des jetons ajustées pour atteindre le contraste AA (4,5:1) sur le fond du bloc de code.
// Les teintes sont gardées : seule la luminosité bouge, et seulement pour les jetons trop pâles.
// shiki est une dépendance directe d'astro, donc toujours présent dans node_modules.
import vitesseDark from 'shiki/themes/vitesse-dark.mjs';
import vitesseLight from 'shiki/themes/vitesse-light.mjs';

const CIBLE = 4.6;

const hexVersRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgbVersHex = (c) => '#' + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');
const luminance = (c) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/** Couleur opaque (alpha éventuel aplati sur le fond), rapprochée du blanc ou du noir jusqu'au contraste visé. */
function corriger(couleur, fond, sombre) {
  if (typeof couleur !== 'string' || !/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(couleur)) return couleur;
  const alpha = couleur.length === 9 ? parseInt(couleur.slice(7), 16) / 255 : 1;
  let c = hexVersRgb(couleur).map((v, i) => v * alpha + fond[i] * (1 - alpha));
  if (contraste(c, fond) >= CIBLE && alpha === 1) return couleur;
  const vers = sombre ? 255 : 0;
  for (let k = 0; k < 100 && contraste(c, fond) < CIBLE; k++) c = c.map((v) => v + (vers - v) * 0.04);
  return rgbVersHex(c);
}

function ajuster(theme, nom) {
  const fond = hexVersRgb(theme.colors['editor.background']);
  const sombre = theme.type === 'dark';
  return {
    ...theme,
    name: nom,
    tokenColors: theme.tokenColors.map((r) =>
      r.settings?.foreground ? { ...r, settings: { ...r.settings, foreground: corriger(r.settings.foreground, fond, sombre) } } : r,
    ),
    semanticTokenColors: Object.fromEntries(
      Object.entries(theme.semanticTokenColors ?? {}).map(([k, v]) => [
        k,
        typeof v === 'string' ? corriger(v, fond, sombre) : v?.foreground ? { ...v, foreground: corriger(v.foreground, fond, sombre) } : v,
      ]),
    ),
  };
}

export const themeSombre = ajuster(vitesseDark, 'vitesse-dark-aa');
export const themeClair = ajuster(vitesseLight, 'vitesse-light-aa');
