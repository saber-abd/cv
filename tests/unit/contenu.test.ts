import { describe, it, expect } from 'vitest';
import { getCv } from '../../src/data';
import { fr } from '../../src/i18n/fr';
import { en } from '../../src/i18n/en';
import { it as itDict } from '../../src/i18n/it';
import { verifierTexte } from './regles';
import { TELEPHONES, PRENOMS, GARDE_FOUS_PRESENTS } from './garde-fous';

describe('garde-fou', () => {
  it('détecte un tiret long, un téléphone et un nom interne', () => {
    expect(verifierTexte('a — b')).not.toEqual([]);
    if (GARDE_FOUS_PRESENTS) expect(verifierTexte(TELEPHONES[1])).not.toEqual([]);
    if (GARDE_FOUS_PRESENTS) expect(verifierTexte(`Merci à ${PRENOMS[0]} pour l’aide`)).not.toEqual([]);
    expect(verifierTexte('projet HelpOps')).not.toEqual([]);
    expect(verifierTexte('Bonjour, je suis Saber.')).toEqual([]);
  });
});

for (const lang of ['fr', 'en', 'it'] as const) {
  describe(`CV ${lang}`, () => {
    const cv = getCv(lang);
    it('a 6 atouts et 5 étapes, le dernier à venir', () => {
      expect(cv.atouts).toHaveLength(6);
      expect(cv.etapes).toHaveLength(5);
      expect(cv.etapes.at(-1)?.statut).toBe('a-venir');
    });
    it('reprend les 8 compétences pratiques du CV', () => {
      expect(cv.competences.pratique).toHaveLength(8);
      expect(cv.competences.pratique.slice(0, 6).map((c) => c.nom)).toEqual(['Power BI', 'SQL', 'Python', 'Java', 'Excel', 'Git/GitHub']);
    });
    it('mêmes preuves, vers les mêmes pages, que la version française', () => {
      const liens = (c: typeof cv) => [...c.competences.pratique, ...c.competences.notions].map((x) => x.preuves.map((p) => p.lien));
      expect(liens(cv)).toEqual(liens(getCv('fr')));
    });
    it('respecte les règles de contenu', () => {
      expect(verifierTexte(JSON.stringify(cv))).toEqual([]);
    });
  });
}

it('les dictionnaires respectent les règles de contenu', () => {
  for (const d of [fr, en, itDict]) expect(verifierTexte(JSON.stringify(d))).toEqual([]);
});
