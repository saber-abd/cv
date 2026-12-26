import type { Lang } from '../lib/path';

// Schémas des projets, dessinés en SVG par Schema.astro avec les couleurs du thème.
// Chaque schéma a deux dispositions : `large` (680 x 420) et `etroite` (360 x 440, téléphone).
type Texte = string | Record<Lang, string>;
type Boite = [x: number, y: number, l: number, h: number];
export interface Noeud {
  titre: Texte;
  detail: Texte;
  pointille?: boolean;
  large: Boite;
  etroite: Boite;
}
export interface Trait {
  large: string;
  etroite: string;
  /** Trait secondaire (diffusion, vérification) : pointillé. */
  pointille?: boolean;
}
export interface Legende {
  texte: Texte;
  large: [x: number, y: number];
  etroite?: [x: number, y: number];
}
export interface SchemaProjet {
  noeuds: Noeud[];
  traits: Trait[];
  legendes?: Legende[];
  note?: Texte;
}

export const SCHEMAS: Record<string, SchemaProjet> = {
  'infra-securisee': {
    noeuds: [
      { titre: 'Git', detail: { fr: 'PR relue, CI', en: 'reviewed PR, CI', it: 'PR revisionata, CI' }, large: [6, 173, 134, 74], etroite: [100, 6, 160, 66] },
      { titre: 'YAML, cloud-init', detail: { fr: 'garde-fous', en: 'guardrails', it: 'controlli' }, large: [186, 60, 134, 74], etroite: [8, 124, 160, 66] },
      { titre: 'Terraform', detail: { fr: 'clone d’un modèle', en: 'template clone', it: 'clone di un modello' }, large: [186, 286, 134, 74], etroite: [192, 124, 160, 66] },
      { titre: 'VM KVM', detail: { fr: 'SSH par clé', en: 'key-based SSH', it: 'SSH con chiave' }, large: [360, 60, 134, 74], etroite: [8, 242, 160, 66] },
      { titre: 'VM Proxmox', detail: { fr: 'SSH par clé', en: 'key-based SSH', it: 'SSH con chiave' }, large: [360, 286, 134, 74], etroite: [192, 242, 160, 66] },
      { titre: 'Ansible', detail: { fr: 'rôle commun', en: 'shared role', it: 'ruolo comune' }, large: [540, 173, 134, 74], etroite: [100, 360, 160, 66] },
    ],
    traits: [
      { large: 'M140 210H163V97H186', etroite: 'M180 72V98H88V124' },
      { large: 'M140 210H163V323H186', etroite: 'M180 72V98H272V124' },
      { large: 'M320 97H360', etroite: 'M88 190V242' },
      { large: 'M320 323H360', etroite: 'M272 190V242' },
      { large: 'M494 97H517V210H540', etroite: 'M88 308V334H180V360' },
      { large: 'M494 323H517V210H540', etroite: 'M272 308V334H180V360' },
    ],
    note: {
      fr: 'Même résultat sur les deux plateformes : comptes nominatifs, nftables en refus par défaut, journaux centralisés.',
      en: 'Same result on both platforms: named accounts, default-deny nftables, centralised logs.',
      it: 'Stesso risultato sulle due piattaforme: account nominativi, nftables con rifiuto predefinito, log centralizzati.',
    },
  },
  'java-rmi': {
    noeuds: [
      { titre: { fr: 'Client', en: 'Client', it: 'Client' }, detail: { fr: 'console Java', en: 'Java console', it: 'console Java' }, large: [6, 173, 140, 74], etroite: [105, 6, 150, 66] },
      { titre: { fr: 'Authentification', en: 'Authentication', it: 'Autenticazione' }, detail: { fr: 'jetons, rôles', en: 'tokens, roles', it: 'token, ruoli' }, large: [268, 70, 144, 74], etroite: [24, 130, 150, 66] },
      { titre: 'Tickets', detail: { fr: 'cycle de vie', en: 'life cycle', it: 'ciclo di vita' }, large: [268, 276, 144, 74], etroite: [202, 130, 150, 66] },
      { titre: { fr: 'Supervision', en: 'Monitoring', it: 'Monitoraggio' }, detail: { fr: 'événements en UDP', en: 'events over UDP', it: 'eventi in UDP' }, pointille: true, large: [530, 70, 144, 74], etroite: [24, 280, 150, 66] },
      { titre: 'PostgreSQL', detail: 'SELECT FOR UPDATE', large: [530, 276, 144, 74], etroite: [202, 280, 150, 66] },
    ],
    traits: [
      { large: 'M146 200H207V107H268', etroite: 'M180 72V100H99V130' },
      { large: 'M146 220H207V313H268', etroite: 'M180 72V100H277V130' },
      { large: 'M412 325H530', etroite: 'M300 196V280' },
      { large: 'M340 144V276', etroite: 'M174 163H202', pointille: true },
      { large: 'M412 300H471V107H530', etroite: 'M240 196V240H99V280' },
      { large: 'M602 70V30H76V173', etroite: 'M24 313H10V39H105', pointille: true },
    ],
    legendes: [
      { texte: 'RMI', large: [172, 192], etroite: [200, 91] },
      { texte: 'JDBC', large: [500, 341], etroite: [325, 256] },
      { texte: { fr: 'vérifie le jeton', en: 'checks the token', it: 'verifica il token' }, large: [340, 214] },
      { texte: { fr: 'diffusion aux agents', en: 'broadcast to agents', it: 'diffusione agli agenti' }, large: [340, 22], etroite: [99, 366] },
    ],
  },
  'messagerie-python': {
    noeuds: [
      { titre: 'Client', detail: 'CLI, Thunderbird', large: [6, 173, 140, 74], etroite: [105, 6, 150, 66] },
      { titre: 'SMTP', detail: 'HELO, MAIL, RCPT, DATA', large: [246, 70, 180, 74], etroite: [2, 150, 196, 66] },
      { titre: 'POP3', detail: 'STAT, LIST, RETR', large: [246, 276, 180, 74], etroite: [208, 150, 150, 66] },
      { titre: { fr: 'Boîtes mail', en: 'Mailboxes', it: 'Caselle di posta' }, detail: { fr: 'fichiers et verrou', en: 'files and lock', it: 'file e lock' }, large: [526, 173, 148, 74], etroite: [105, 294, 150, 66] },
    ],
    traits: [
      { large: 'M146 200H196V107H246', etroite: 'M180 72V111H100V150' },
      { large: 'M146 220H196V313H246', etroite: 'M180 72V111H283V150' },
      { large: 'M426 107H476V200H526', etroite: 'M100 216V255H180V294', pointille: true },
      { large: 'M426 313H476V220H526', etroite: 'M283 216V255H180V294', pointille: true },
    ],
    note: {
      fr: 'Un thread par client connecté, un verrou par boîte mail.',
      en: 'One thread per connected client, one lock per mailbox.',
      it: 'Un thread per ogni client connesso, un lock per ogni casella.',
    },
  },
};
