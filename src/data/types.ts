// Forme des données du CV, identique pour les trois langues.
export interface Saut {
  annee: string;
  titre: string;
  lieu: string;
  statut: 'termine' | 'en-cours' | 'a-venir';
  detail: string;
  latence: number;
}

export interface CvData {
  nom: string;
  titre: string;
  dispo: string;
  profil: string;
  atouts: { titre: string; texte: string; exemple: string }[];
  sauts: Saut[];
  alternance: {
    poste: string;
    lieu: string;
    dates: string;
    volets: { titre: string; texte: string }[];
    legendeIllustration: string;
  };
  competences: { pratique: string[]; notions: string[] };
  langues: { nom: string; niveau: string }[];
  interets: string[];
  blagues: { dns: string; traceroute: string; boxe: string; sudo: string; quatreCentQuatre: string };
}
