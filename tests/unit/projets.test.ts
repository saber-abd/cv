import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { verifierTexte } from './regles';

const racine = join(process.cwd(), 'src/content/projets');
const langues = ['fr', 'en', 'it'];
const fichiers = (l: string) => readdirSync(join(racine, l)).filter((f) => f.endsWith('.md')).sort();

describe('collection projets', () => {
  it('chaque projet existe dans les trois langues', () => {
    expect(fichiers('fr').length).toBeGreaterThan(1);
    expect(fichiers('en')).toEqual(fichiers('fr'));
    expect(fichiers('it')).toEqual(fichiers('fr'));
  });
  it('l’ordre est unique et identique entre langues', () => {
    for (const l of langues) {
      const ordres = fichiers(l).map((f) => readFileSync(join(racine, l, f), 'utf8').match(/^ordre:\s*(\d+)/m)?.[1]);
      expect(new Set(ordres).size).toBe(ordres.length);
    }
  });
  it('les textes respectent les règles de contenu', () => {
    for (const l of langues)
      for (const f of fichiers(l)) expect(verifierTexte(readFileSync(join(racine, l, f), 'utf8')), `${l}/${f}`).toEqual([]);
  });
});
