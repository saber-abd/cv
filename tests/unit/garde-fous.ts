// Données sensibles des garde-fous (téléphone, prénoms à ne jamais publier) : lues depuis un fichier
// local non versionné, pour ne pas les publier dans le dépôt lui-même.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const fichier = join(process.cwd(), '_sources/garde-fous.json');
const donnees = existsSync(fichier)
  ? (JSON.parse(readFileSync(fichier, 'utf8')) as { telephones: string[]; motifTelephone: string; prenoms: string[] })
  : { telephones: [], motifTelephone: '(?!x)x', prenoms: [] };

export const TELEPHONES = donnees.telephones;
export const MOTIF_TELEPHONE = new RegExp(donnees.motifTelephone);
export const PRENOMS = donnees.prenoms;
export const GARDE_FOUS_PRESENTS = existsSync(fichier);
