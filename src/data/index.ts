import type { Lang } from '../lib/path';
import type { CvData } from './types';
import { cvFr } from './cv.fr';
import { cvEn } from './cv.en';
import { cvIt } from './cv.it';

const CV: Record<Lang, CvData> = { fr: cvFr, en: cvEn, it: cvIt };

export function getCv(lang: Lang): CvData {
  return CV[lang];
}

/** « Français, italien, arabe » : en français et en italien, seule la première entrée garde sa majuscule. */
export function enumerer(lang: Lang, xs: string[]): string {
  if (lang === 'en') return xs.join(', ');
  return xs.map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ');
}

export type { Competence, CvData, Etape, Preuve } from './types';
