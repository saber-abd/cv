import { describe, it, expect } from 'vitest';
import { FREQUENCES, calculer, rayonFresnel, perteEspaceLibre, courbure } from '../../src/lib/liaison';

describe('liaison hertzienne', () => {
  it('rayon de la première zone de Fresnel au milieu : 17,32 √(d / 4f)', () => {
    expect(rayonFresnel(22, 13, 0.5)).toBeCloseTo(11.27, 1);
    expect(rayonFresnel(22, 13, 0)).toBe(0);
  });
  it('affaiblissement en espace libre : 92,45 + 20 log d + 20 log f', () => {
    expect(perteEspaceLibre(22, 13)).toBeCloseTo(141.58, 1);
    expect(perteEspaceLibre(44, 13) - perteEspaceLibre(22, 13)).toBeCloseTo(6.02, 2);
  });
  it('la Terre (facteur 4/3) masque environ 37 m au milieu de 50 km', () => {
    expect(courbure(50, 0.5)).toBeCloseTo(36.8, 0);
  });
  it('réglages de départ : liaison dégagée', () => {
    expect(calculer({ distance: 22, frequence: 13, hauteur: 60 }).etat).toBe('degagee');
  });
  it('baisser les antennes gêne puis coupe la liaison', () => {
    expect(calculer({ distance: 22, frequence: 13, hauteur: 50 }).etat).toBe('genee');
    expect(calculer({ distance: 22, frequence: 13, hauteur: 20 }).etat).toBe('coupee');
  });
  it('monter en fréquence réduit la zone de Fresnel, allonger la liaison réduit le dégagement', () => {
    expect(rayonFresnel(22, 38, 0.5)).toBeLessThan(rayonFresnel(22, 6, 0.5));
    expect(calculer({ distance: 50, frequence: 13, hauteur: 60 }).degagement).toBeLessThan(
      calculer({ distance: 10, frequence: 13, hauteur: 60 }).degagement,
    );
  });
  it('tous les réglages possibles restent dans le cadre et donnent des nombres finis', () => {
    for (let distance = 5; distance <= 50; distance += 5)
      for (const frequence of FREQUENCES)
        for (let hauteur = 20; hauteur <= 80; hauteur += 5) {
          const r = calculer({ distance, frequence, hauteur });
          expect(Number.isFinite(r.degagement)).toBe(true);
          for (const trace of [r.traces.relief, r.traces.zone, r.traces.visee]) {
            const ys = [...trace.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => Number(m[2]));
            expect(ys.length).toBeGreaterThan(1);
            expect(Math.min(...ys)).toBeGreaterThanOrEqual(0);
            expect(Math.max(...ys)).toBeLessThanOrEqual(400);
          }
        }
  });
});
