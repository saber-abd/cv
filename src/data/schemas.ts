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
  'reservation-parcours': {
    noeuds: [
      { titre: { fr: 'Client', en: 'Customer', it: 'Cliente' }, detail: { fr: 'choisit une heure', en: 'picks a time', it: 'sceglie un’ora' }, large: [6, 173, 124, 74], etroite: [100, 6, 160, 66] },
      { titre: { fr: 'Site', en: 'Website', it: 'Sito' }, detail: 'Cloudflare Workers', large: [168, 173, 140, 74], etroite: [100, 112, 160, 66] },
      { titre: 'E-mail', detail: { fr: 'demande reçue', en: 'request received', it: 'richiesta ricevuta' }, pointille: true, large: [354, 40, 140, 74], etroite: [8, 430, 160, 66] },
      { titre: 'PostgreSQL', detail: { fr: 'refuse les doublons', en: 'rejects overlaps', it: 'rifiuta i doppioni' }, large: [354, 173, 140, 74], etroite: [100, 218, 160, 66] },
      { titre: { fr: 'Google Agenda', en: 'Google Calendar', it: 'Google Calendar' }, detail: { fr: 'copie ajoutée', en: 'copy of the booking', it: 'copia dell’evento' }, pointille: true, large: [354, 306, 140, 74], etroite: [192, 430, 160, 66] },
      { titre: { fr: 'Tableau de bord', en: 'Dashboard', it: 'Dashboard' }, detail: { fr: 'confirme ou refuse', en: 'confirm or decline', it: 'conferma o rifiuta' }, large: [538, 173, 136, 74], etroite: [100, 324, 160, 66] },
    ],
    traits: [
      { large: 'M130 210H168', etroite: 'M180 72V112' },
      { large: 'M308 210H354', etroite: 'M180 178V218' },
      { large: 'M494 210H538', etroite: 'M180 284V324' },
      { large: 'M308 210H331V77H354', etroite: 'M100 145H50V430', pointille: true },
      { large: 'M308 210H331V343H354', etroite: 'M260 145H310V430', pointille: true },
    ],
    note: {
      fr: 'En pointillé, ce qui part une fois le rendez-vous enregistré : un échec à cet endroit ne fait pas perdre la réservation.',
      en: 'Dashed lines show what goes out once the booking is saved: a failure there does not lose the booking.',
      it: 'Le linee tratteggiate mostrano ciò che parte dopo la registrazione: un errore in quel punto non fa perdere la prenotazione.',
    },
  },
  'design-demarche': {
    noeuds: [
      { titre: { fr: 'Objectif', en: 'Goal', it: 'Obiettivo' }, detail: { fr: 'un geste par page', en: 'one gesture a page', it: 'un gesto a pagina' }, large: [6, 60, 152, 74], etroite: [8, 6, 160, 62] },
      { titre: { fr: 'Règles écrites', en: 'Written rules', it: 'Regole scritte' }, detail: { fr: 'budget, interdits', en: 'budget, limits', it: 'budget, divieti' }, large: [176, 60, 152, 74], etroite: [192, 6, 160, 62] },
      { titre: { fr: 'Agents IA', en: 'AI agents', it: 'Agenti IA' }, detail: { fr: 'un par univers', en: 'one per world', it: 'uno per universo' }, large: [346, 60, 152, 74], etroite: [192, 116, 160, 62] },
      { titre: { fr: 'Captures', en: 'Screenshots', it: 'Schermate' }, detail: { fr: 'critiquées', en: 'reviewed', it: 'esaminate' }, large: [516, 60, 152, 74], etroite: [8, 116, 160, 62] },
      { titre: { fr: 'Tests', en: 'Tests', it: 'Test' }, detail: { fr: 'chaque geste', en: 'every gesture', it: 'ogni gesto' }, large: [516, 250, 152, 74], etroite: [8, 226, 160, 62] },
      { titre: { fr: 'Mon ordinateur', en: 'My computer', it: 'Il mio computer' }, detail: { fr: 'fluidité mesurée', en: 'smoothness', it: 'fluidità misurata' }, large: [346, 250, 152, 74], etroite: [192, 226, 160, 62] },
      { titre: { fr: 'En ligne', en: 'Online', it: 'Online' }, detail: { fr: 'après mon accord', en: 'once I agree', it: 'dopo il mio sì' }, large: [176, 250, 152, 74], etroite: [192, 336, 160, 62] },
    ],
    traits: [
      { large: 'M158 97H176', etroite: 'M168 37H192' },
      { large: 'M328 97H346', etroite: 'M272 68V116' },
      { large: 'M498 97H516', etroite: 'M192 134H168' },
      { large: 'M592 134V250', etroite: 'M88 178V226' },
      { large: 'M516 287H498', etroite: 'M168 257H192' },
      { large: 'M346 287H328', etroite: 'M272 288V336' },
      { large: 'M556 134V172H458V134', etroite: 'M168 160H192', pointille: true },
      { large: 'M422 250V134', etroite: 'M272 226V178', pointille: true },
    ],
    note: {
      fr: 'En pointillé, les retours : une image ratée ou une page trop lente repart en correction.',
      en: 'Dashed lines are the way back: a poor image or a slow page goes back to be fixed.',
      it: 'Tratteggiati, i ritorni: un’immagine non riuscita o una pagina lenta torna in correzione.',
    },
  },
  'droits-lignes': {
    noeuds: [
      { titre: { fr: 'Gérant, admin', en: 'Owner, admin', it: 'Titolare, admin' }, detail: { fr: 'lit, modifie, modère', en: 'read, edit, moderate', it: 'legge, scrive, modera' }, large: [6, 6, 184, 74], etroite: [4, 6, 166, 62] },
      { titre: { fr: 'Employé', en: 'Employee', it: 'Dipendente' }, detail: { fr: 'lit et modifie', en: 'read and edit', it: 'legge e modifica' }, large: [6, 114, 184, 74], etroite: [190, 6, 166, 62] },
      { titre: { fr: 'Compte de démo', en: 'Demo account', it: 'Account demo' }, detail: { fr: 'lecture seule', en: 'read only', it: 'sola lettura' }, large: [6, 222, 184, 74], etroite: [4, 88, 166, 62] },
      { titre: { fr: 'Client', en: 'Customer', it: 'Cliente' }, detail: { fr: 'ses rendez-vous', en: 'their own bookings', it: 'i propri appuntamenti' }, large: [6, 330, 184, 74], etroite: [190, 88, 166, 62] },
      { titre: { fr: 'Règles par ligne', en: 'Row-level rules', it: 'Regole per riga' }, detail: { fr: 'dans PostgreSQL', en: 'inside PostgreSQL', it: 'in PostgreSQL' }, large: [280, 168, 164, 74], etroite: [97, 206, 166, 62] },
      { titre: { fr: 'Données', en: 'Data', it: 'Dati' }, detail: { fr: 'd’un établissement', en: 'of one business', it: 'di un’attività' }, large: [524, 168, 150, 74], etroite: [97, 318, 166, 62] },
    ],
    traits: [
      { large: 'M190 43H235V205H280', etroite: 'M170 37H180V206' },
      { large: 'M190 151H235V205H280', etroite: 'M190 37H180V206' },
      { large: 'M190 259H235V205H280', etroite: 'M170 119H180V206' },
      { large: 'M190 367H235V205H280', etroite: 'M190 119H180V206' },
      { large: 'M444 205H524', etroite: 'M180 268V318' },
    ],
    note: {
      fr: 'Un visiteur sans compte ne reçoit que les heures déjà prises, jamais le nom des clients.',
      en: 'A visitor without an account only receives the hours already taken, never customer names.',
      it: 'Un visitatore senza account riceve solo le ore già occupate, mai i nomi dei clienti.',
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
