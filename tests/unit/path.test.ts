import { describe, it, expect } from 'vitest';
import { withBase, localizedPath, alternatePaths, isLang } from '../../src/lib/path';

describe('withBase', () => {
  it('préfixe /cv avec ou sans barre initiale', () => {
    expect(withBase('/fr/')).toBe('/cv/fr/');
    expect(withBase('fr/')).toBe('/cv/fr/');
  });
});

describe('localizedPath', () => {
  it('construit les routes traduites', () => {
    expect(localizedPath('fr', 'home')).toBe('/cv/fr/');
    expect(localizedPath('en', 'projects')).toBe('/cv/en/projects/');
    expect(localizedPath('it', 'project', 'messagerie-python')).toBe('/cv/it/progetti/messagerie-python/');
    expect(localizedPath('en', 'summary')).toBe('/cv/en/at-a-glance/');
  });
});

describe('alternatePaths', () => {
  it('donne la même page dans les trois langues', () => {
    expect(alternatePaths('project', 'java-rmi')).toEqual({
      fr: '/cv/fr/projets/java-rmi/',
      en: '/cv/en/projects/java-rmi/',
      it: '/cv/it/progetti/java-rmi/',
    });
  });
});

describe('isLang', () => {
  it('refuse une langue inconnue', () => {
    expect(isLang('de')).toBe(false);
    expect(isLang('it')).toBe(true);
  });
});
