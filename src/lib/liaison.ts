// Calcul simplifié d'une liaison hertzienne point à point, partagé par le rendu serveur et le navigateur.
// Unités : distance en km, fréquence en GHz, hauteurs en m. `x` est la position sur le trajet, de 0 (site A) à 1 (site B).

/** Bandes usuelles des faisceaux hertziens, en GHz. */
export const FREQUENCES = [6, 7, 8, 11, 13, 15, 18, 23, 26, 38] as const;
export const DEPART = { distance: 22, frequence: 13, hauteur: 60 };

/** Repère du dessin : 1000 x 400 unités, étiré par le SVG ; 135 m sur la hauteur. */
export const CADRE = { l: 1000, h: 400, metres: 135 };
const PAS = 80;
/** Part de la zone de Fresnel à garder libre (règle courante). */
const SEUIL = 0.6;

export interface Reglages {
  distance: number;
  frequence: number;
  hauteur: number;
}
export type Etat = 'degagee' | 'genee' | 'coupee';
export interface Resultat {
  rayon: number;
  perte: number;
  /** Plus petit rapport (espace libre / rayon de Fresnel) sur le trajet : 1 = zone entièrement libre, négatif = masqué. */
  degagement: number;
  etat: Etat;
  traces: { relief: string; zone: string; visee: string };
  antennes: { a: number; b: number; solA: number; solB: number };
}

const cloche = (x: number, centre: number, largeur: number) => Math.exp(-(((x - centre) / largeur) ** 2));
/** Relief imaginaire, en mètres. */
const relief = (x: number) => 18 + 8 * x + 38 * cloche(x, 0.56, 0.13) + 14 * cloche(x, 0.3, 0.1) + 6 * cloche(x, 0.82, 0.07);

export const rayonFresnel = (d: number, f: number, x: number): number => 17.32 * Math.sqrt((d * x * (1 - x)) / f);
export const perteEspaceLibre = (d: number, f: number): number => 92.45 + 20 * Math.log10(d) + 20 * Math.log10(f);
/** Bombement de la Terre vu depuis la corde, avec un rayon terrestre multiplié par 4/3 (réfraction moyenne). */
export const courbure = (d: number, x: number): number => (d * x * d * (1 - x)) / (12.74 * (4 / 3));

const y = (m: number) => (CADRE.h * (1 - Math.min(Math.max(m / CADRE.metres, 0), 1))).toFixed(1);
const tracer = (points: [number, number][]) => points.map(([x, m], i) => `${i ? 'L' : 'M'}${(x * CADRE.l).toFixed(1)} ${y(m)}`).join('');

export function calculer({ distance, frequence, hauteur }: Reglages): Resultat {
  const solA = relief(0);
  const solB = relief(1);
  const visee = (x: number) => solA + hauteur + (solB - solA) * x;
  const sol = (x: number) => relief(x) + courbure(distance, x);
  const xs = Array.from({ length: PAS + 1 }, (_, i) => i / PAS);

  let degagement = Infinity;
  for (const x of xs.slice(2, -2)) degagement = Math.min(degagement, (visee(x) - sol(x)) / rayonFresnel(distance, frequence, x));

  const haut = xs.map((x): [number, number] => [x, visee(x) + rayonFresnel(distance, frequence, x)]);
  const bas = xs.map((x): [number, number] => [x, visee(x) - rayonFresnel(distance, frequence, x)]).reverse();
  return {
    rayon: rayonFresnel(distance, frequence, 0.5),
    perte: perteEspaceLibre(distance, frequence),
    degagement,
    etat: degagement >= SEUIL ? 'degagee' : degagement >= 0 ? 'genee' : 'coupee',
    traces: {
      relief: `${tracer(xs.map((x) => [x, sol(x)]))}L${CADRE.l} ${CADRE.h}L0 ${CADRE.h}Z`,
      zone: `${tracer([...haut, ...bas])}Z`,
      visee: tracer([[0, visee(0)], [1, visee(1)]]),
    },
    antennes: { a: Number(y(visee(0))), b: Number(y(visee(1))), solA: Number(y(solA)), solB: Number(y(solB)) },
  };
}
