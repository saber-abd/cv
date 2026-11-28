import type { Lang } from '../lib/path';
import { fr } from './fr';
import { en } from './en';
import { it } from './it';

export type UiKey = keyof typeof fr;

const DICTS: Record<Lang, Record<UiKey, string>> = { fr, en, it };

export function t(lang: Lang, key: UiKey): string {
  return DICTS[lang][key];
}
