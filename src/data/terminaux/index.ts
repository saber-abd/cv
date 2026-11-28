import type { LigneTerminal } from './types';
import { javaRmi } from './java-rmi';
import { messageriePython } from './messagerie-python';

// Sessions réelles rejouées sur les pages projet (clé = champ `terminal` du projet).
// `invite` : ce qui précède chaque ligne tapée ($ pour un shell, C: pour une session de protocole).
export const terminaux: Record<string, { invite: string; lignes: LigneTerminal[] }> = {
  'java-rmi': { invite: 'choix > ', lignes: javaRmi },
  'messagerie-python': { invite: 'C: ', lignes: messageriePython },
};
