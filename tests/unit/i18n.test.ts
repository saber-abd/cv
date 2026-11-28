import { describe, it, expect } from 'vitest';
import { fr } from '../../src/i18n/fr';
import { en } from '../../src/i18n/en';
import { it as itDict } from '../../src/i18n/it';

describe('dictionnaires', () => {
  const cles = Object.keys(fr).sort();
  for (const [nom, d] of [['en', en], ['it', itDict]] as const) {
    it(`${nom} a exactement les clés de fr`, () => {
      expect(Object.keys(d).sort()).toEqual(cles);
    });
  }
  it('aucune valeur vide', () => {
    for (const d of [fr, en, itDict]) for (const v of Object.values(d)) expect(String(v).trim()).not.toBe('');
  });
});
