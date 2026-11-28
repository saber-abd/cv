// Garde-fous de contenu partagés par les tests unitaires et e2e.
import { MOTIF_TELEPHONE, PRENOMS } from './garde-fous';
const TIRETS = /[–—]/;
const MOTS_INTERDITS = [
  'excellence', 'eccellenza', 'passion', 'passione', 'sur-mesure', 'sur mesure', "d'exception",
  'libérer le potentiel', 'unleash', 'sans compromis', 'innovant', 'innovative', 'innovativ', 'synergie', 'synergy', 'sinergia',
];
const TELEPHONE = MOTIF_TELEPHONE;
const NOMS_INTERNES = /HELP'?OPS|SENTINEL/i;

export function verifierTexte(s: string): string[] {
  const v: string[] = [];
  if (TIRETS.test(s)) v.push('tiret long ou moyen');
  const bas = s.toLowerCase();
  for (const m of MOTS_INTERDITS) if (bas.includes(m)) v.push(`mot interdit : ${m}`);
  if (TELEPHONE.test(s)) v.push('numéro de téléphone');
  if (NOMS_INTERNES.test(s)) v.push('nom interne de projet');
  for (const p of PRENOMS) if (new RegExp(`\\b${p}\\b`).test(s)) v.push(`prénom interdit : ${p}`);
  return v;
}
