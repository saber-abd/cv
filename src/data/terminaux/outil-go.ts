import type { Lang } from '../../lib/path';
import type { LigneTerminal } from './types';

// Session fictive et générique : illustre le principe d'un outil en ligne de commande,
// ce n'est pas l'outil réel (aucun nom, aucune donnée d'Orange). À faire valider par Saber.
const commandes = {
  aide: 'outil --help',
  traiter: 'outil traiter --entree export.csv --sortie propre.csv',
  sauver: 'outil sauvegarder --cible ./configs',
};

export const outilGo: Record<Lang, LigneTerminal[]> = {
  fr: [
    { genre: 'entree', texte: commandes.aide },
    { genre: 'sortie', texte: 'Usage : outil <commande> [options]' },
    { genre: 'sortie', texte: '  traiter       nettoie et regroupe un export de données' },
    { genre: 'sortie', texte: '  sauvegarder   archive des fichiers de configuration' },
    { genre: 'sortie', texte: '  verifier      contrôle la cohérence d’un export' },
    { genre: 'entree', texte: commandes.traiter, pause: 500 },
    { genre: 'sortie', texte: 'lecture     export.csv' },
    { genre: 'sortie', texte: 'doublons    retirés' },
    { genre: 'sortie', texte: 'écrit       propre.csv' },
    { genre: 'entree', texte: commandes.sauver, pause: 500 },
    { genre: 'sortie', texte: 'archive     configs-2026-11-29.tar.gz' },
    { genre: 'sortie', texte: 'contrôle    empreinte sha256 vérifiée' },
  ],
  en: [
    { genre: 'entree', texte: commandes.aide },
    { genre: 'sortie', texte: 'Usage: outil <command> [options]' },
    { genre: 'sortie', texte: '  traiter       cleans and groups a data export' },
    { genre: 'sortie', texte: '  sauvegarder   archives configuration files' },
    { genre: 'sortie', texte: '  verifier      checks an export for consistency' },
    { genre: 'entree', texte: commandes.traiter, pause: 500 },
    { genre: 'sortie', texte: 'reading     export.csv' },
    { genre: 'sortie', texte: 'duplicates  removed' },
    { genre: 'sortie', texte: 'written     propre.csv' },
    { genre: 'entree', texte: commandes.sauver, pause: 500 },
    { genre: 'sortie', texte: 'archive     configs-2026-11-29.tar.gz' },
    { genre: 'sortie', texte: 'check       sha256 checksum verified' },
  ],
  it: [
    { genre: 'entree', texte: commandes.aide },
    { genre: 'sortie', texte: 'Uso: outil <comando> [opzioni]' },
    { genre: 'sortie', texte: '  traiter       pulisce e raggruppa un export di dati' },
    { genre: 'sortie', texte: '  sauvegarder   archivia i file di configurazione' },
    { genre: 'sortie', texte: '  verifier      controlla la coerenza di un export' },
    { genre: 'entree', texte: commandes.traiter, pause: 500 },
    { genre: 'sortie', texte: 'lettura     export.csv' },
    { genre: 'sortie', texte: 'duplicati   rimossi' },
    { genre: 'sortie', texte: 'scritto     propre.csv' },
    { genre: 'entree', texte: commandes.sauver, pause: 500 },
    { genre: 'sortie', texte: 'archivio    configs-2026-11-29.tar.gz' },
    { genre: 'sortie', texte: 'controllo   impronta sha256 verificata' },
  ],
};
