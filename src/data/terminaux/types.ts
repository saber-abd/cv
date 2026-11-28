// Une ligne de terminal rejoué : commande tapée, sortie, journal serveur ou note.
export type LigneTerminal = { genre: 'entree' | 'sortie' | 'serveur' | 'note'; texte: string; pause?: number };
