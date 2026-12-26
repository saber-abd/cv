// Forme des données du CV, identique pour les trois langues.
export interface Etape {
  annee: string;
  titre: string;
  lieu: string;
  statut: 'termine' | 'en-cours' | 'a-venir';
  detail: string;
}

/** Où une compétence a servi. `lien` : slug d'un projet, ou « alternance » ; absent si rien n'est publié à ce sujet. */
export interface Preuve {
  texte: string;
  lien?: string;
}

export interface Competence {
  nom: string;
  preuves: Preuve[];
}

export interface CvData {
  nom: string;
  titre: string;
  dispo: string;
  /** Informations pratiques, reprises des CV PDF. */
  pratique: string[];
  profil: string;
  atouts: { titre: string; texte: string; exemple: string }[];
  etapes: Etape[];
  alternance: {
    poste: string;
    lieu: string;
    dates: string;
    volets: { titre: string; texte: string }[];
  };
  competences: { pratique: Competence[]; notions: Competence[] };
  langues: { nom: string; niveau: string }[];
  interets: string[];
  blagues: { sudo: string; quatreCentQuatre: string };
}
