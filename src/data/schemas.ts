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
      fr: 'Même résultat sur les deux plateformes : SSH par clé, nftables en refus par défaut, journaux centralisés.',
      en: 'Same result on both platforms: key-based SSH, default-deny nftables, centralised logs.',
      it: 'Stesso risultato sulle due piattaforme: SSH con chiave, nftables con rifiuto predefinito, log centralizzati.',
    },
  },
  supervision: {
    noeuds: [
      { titre: { fr: '19 machines', en: '19 machines', it: '19 macchine' }, detail: { fr: 'mesures, journaux', en: 'metrics, logs', it: 'misure, log' }, large: [6, 173, 140, 74], etroite: [105, 6, 150, 66] },
      { titre: 'Prometheus', detail: { fr: '18 alertes', en: '18 alerts', it: '18 allarmi' }, large: [206, 70, 140, 74], etroite: [8, 124, 160, 66] },
      { titre: 'rsyslog', detail: { fr: 'chiffré en TLS', en: 'encrypted with TLS', it: 'cifrato con TLS' }, large: [206, 276, 140, 74], etroite: [192, 124, 160, 66] },
      { titre: 'Grafana', detail: { fr: 'six voyants, carte', en: 'six lights, map', it: 'sei spie, mappa' }, large: [406, 6, 134, 74], etroite: [8, 242, 160, 66] },
      { titre: 'Alertmanager', detail: { fr: 'alertes graves', en: 'serious alerts', it: 'allarmi gravi' }, large: [406, 134, 134, 74], etroite: [192, 242, 160, 66] },
      { titre: { fr: 'Ticket GitHub', en: 'GitHub issue', it: 'Ticket GitHub' }, detail: { fr: 'ouvert, puis fermé', en: 'opened, then closed', it: 'aperto, poi chiuso' }, large: [530, 276, 144, 74], etroite: [192, 360, 160, 66] },
    ],
    traits: [
      { large: 'M146 200H176V107H206', etroite: 'M180 72V98H88V124' },
      { large: 'M146 220H176V313H206', etroite: 'M180 72V98H272V124' },
      { large: 'M346 97H376V43H406', etroite: 'M88 190V242' },
      { large: 'M346 117H376V171H406', etroite: 'M88 190V216H272V242' },
      { large: 'M540 171H602V276', etroite: 'M272 308V360' },
    ],
    note: {
      fr: 'Prometheus interroge chaque machine toutes les 30 secondes. Rien n’est publié sur Internet.',
      en: 'Prometheus queries each machine every 30 seconds. Nothing is published on the Internet.',
      it: 'Prometheus interroga ogni macchina ogni 30 secondi. Niente è pubblicato su Internet.',
    },
  },
  verifications: {
    noeuds: [
      { titre: 'Pull Request', detail: { fr: 'une branche', en: 'one branch', it: 'un branch' }, large: [6, 173, 130, 74], etroite: [100, 6, 160, 62] },
      { titre: 'YAML', detail: 'yamllint', large: [196, 6, 170, 74], etroite: [8, 112, 160, 62] },
      { titre: 'Terraform', detail: 'fmt, validate', large: [196, 114, 170, 74], etroite: [192, 112, 160, 62] },
      { titre: 'Ansible', detail: { fr: 'syntaxe des playbooks', en: 'playbook syntax', it: 'sintassi dei playbook' }, large: [196, 222, 170, 74], etroite: [8, 206, 160, 62] },
      { titre: 'Scripts', detail: 'shell, PHP, Python', large: [196, 330, 170, 74], etroite: [192, 206, 160, 62] },
      { titre: { fr: 'Relecture', en: 'Review', it: 'Revisione' }, detail: { fr: 'un autre membre', en: 'another member', it: 'un altro membro' }, large: [426, 173, 124, 74], etroite: [100, 312, 160, 62] },
      { titre: 'main', detail: { fr: 'à jour', en: 'updated', it: 'aggiornato' }, large: [584, 173, 90, 74], etroite: [100, 410, 160, 62] },
    ],
    traits: [
      { large: 'M136 210H166V43H196', etroite: 'M180 68V90H88V112' },
      { large: 'M136 210H166V151H196', etroite: 'M180 68V90H272V112' },
      { large: 'M136 210H166V259H196', etroite: 'M180 68V237H168' },
      { large: 'M136 210H166V367H196', etroite: 'M180 68V237H192' },
      { large: 'M366 43H396V210H426', etroite: 'M88 268V290H180V312' },
      { large: 'M366 151H396V210H426', etroite: 'M272 268V290H180V312' },
      { large: 'M366 259H396V210H426', etroite: 'M88 174V206' },
      { large: 'M366 367H396V210H426', etroite: 'M272 174V206' },
      { large: 'M550 210H584', etroite: 'M180 374V410' },
    ],
    note: {
      fr: 'Ces contrôles tournent chez GitHub, sans accès à l’infrastructure ni secret.',
      en: 'These checks run at GitHub, with no access to the infrastructure and no secrets.',
      it: 'Questi controlli girano su GitHub, senza accesso all’infrastruttura né segreti.',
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
