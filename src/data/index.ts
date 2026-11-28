import type { Lang } from '../lib/path';
import type { CvData } from './types';
import { cvFr } from './cv.fr';
import { cvEn } from './cv.en';
import { cvIt } from './cv.it';

const CV: Record<Lang, CvData> = { fr: cvFr, en: cvEn, it: cvIt };

export function getCv(lang: Lang): CvData {
  return CV[lang];
}

export type { CvData, Saut } from './types';
