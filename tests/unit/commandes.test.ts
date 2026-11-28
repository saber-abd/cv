import { describe, it, expect } from 'vitest';
import { executer } from '../../src/lib/commandes';
import { getCv } from '../../src/data';

describe('terminal caché', () => {
  it('sudo embauche saber renvoie la blague', () => {
    expect(executer('sudo embauche saber', 'fr').sortie[0]).toBe(getCv('fr').blagues.sudo);
  });
  it('ping saber mène au contact de la langue', () => {
    expect(executer('ping saber', 'en').action).toEqual({ type: 'aller', url: '/cv/en/#contact' });
  });
  it('une commande inconnue renvoie vers help', () => {
    expect(executer('xyz', 'it').sortie.join(' ')).toContain('help');
  });
  it('ignore la casse et les espaces en trop', () => {
    expect(executer('  WHOAMI ', 'fr').sortie[0]).toBe('Saber ABBADI');
  });
  it('cat atouts liste les six atouts', () => {
    expect(executer('cat atouts', 'fr').sortie).toHaveLength(6);
  });
  it('ls projets liste les projets fournis', () => {
    expect(executer('ls projets', 'fr', [{ slug: 'java-rmi', titre: 'Java RMI' }]).sortie[0]).toContain('java-rmi');
  });
});
