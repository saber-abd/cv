import type { CvData } from './types';

// Textes repris du CV validé (docs/CONTEXTE.md). Ne rien ajouter sans l'accord de Saber.
export const cvFr: CvData = {
  nom: 'Saber ABBADI',
  titre: 'Étudiant ingénieur Réseaux & Télécoms, Master STRI (Bac+5), alternant chez Orange',
  dispo: 'Disponible à partir de septembre 2027 pour un premier poste d’ingénieur.',
  pratique: ['Toulouse (31)', 'Permis B, véhiculé'],
  profil:
    'Étudiant en dernière année du Master STRI, en alternance chez Orange depuis 2025. Profil polyvalent : j’ai abordé les réseaux, les télécoms, la sécurité, la donnée et le développement, et je m’adapte rapidement à un nouvel environnement ou à un nouvel outil. Utilisateur avancé de l’IA générative pour organiser et accélérer mon travail.',
  atouts: [
    {
      titre: 'Adaptabilité',
      texte: 'Passage du réseau à la donnée et au développement selon les besoins de l’équipe en alternance.',
      exemple: 'Chez Orange, je suis passé du suivi des faisceaux hertziens aux tableaux de bord Power BI, puis à un outil en Go, au fil de ce dont l’équipe avait besoin.',
    },
    {
      titre: 'Apprentissage autonome',
      texte: 'Power BI et le langage Go appris sur le terrain, à partir de la documentation et de l’IA.',
      exemple: 'Power BI, SQL et la modélisation de données appris seul, jusqu’à des tableaux de bord que l’équipe utilise au quotidien.',
    },
    {
      titre: 'Rigueur',
      texte: 'Documentation de mes travaux et vérification systématique de mes résultats.',
      exemple: 'Sur le projet d’infrastructure, 22 tests de validation écrits avant de dire « c’est fini » : 21 passaient, la cause du dernier a été trouvée.',
    },
    {
      titre: 'Usage avancé de l’IA',
      texte: 'Agents, MCP, fichiers de contexte (CLAUDE.md), workflows, choix du modèle selon la tâche, optimisation des tokens.',
      exemple: 'Relecture des documents d’une équipe de 16 à l’aide d’un graphe de connaissances : 24 contradictions relevées et corrigées avant le rendu.',
    },
    {
      titre: 'Travail en équipe et coordination',
      texte: 'Projet de formation mené à 16 étudiants, en lien entre plusieurs sous-équipes.',
      exemple: 'Lien entre les sous-équipes architecture et DevOps, et partage des plages réseau avec l’autre équipe de la promo.',
    },
    {
      titre: 'Curiosité',
      texte: 'Envie de comprendre comment fonctionnent les outils et les systèmes que j’utilise.',
      exemple: 'Je répare du matériel informatique sur mon temps libre : démonter une machine m’aide à comprendre comment elle marche.',
    },
  ],
  etapes: [
    {
      annee: '2021 - 2024',
      titre: 'Licence Informatique (L1-L2)',
      lieu: 'Université Toulouse III - Paul Sabatier',
      statut: 'termine',
      detail: 'Les bases : programmation, algorithmique, systèmes.',
    },
    {
      annee: '2024 - 2025',
      titre: 'Licence 3 STRI',
      lieu: 'UPSSITECH, Toulouse III',
      statut: 'termine',
      detail: 'Informatique, réseaux et télécoms : le virage vers les réseaux.',
    },
    {
      annee: '2025 - 2026',
      titre: 'Master 1 STRI + alternance Orange',
      lieu: 'UPSSITECH et Orange, Blagnac',
      statut: 'termine',
      detail: 'Début de l’alternance au Domaine Transmission d’Orange, en parallèle du Master.',
    },
    {
      annee: '2026 - 2027',
      titre: 'Master 2 STRI',
      lieu: 'UPSSITECH, Toulouse III',
      statut: 'en-cours',
      detail: 'Dernière année : sécurité des SI, systèmes répartis, sûreté de fonctionnement, ITIL 4.',
    },
    {
      annee: 'Sept. 2027',
      titre: 'Premier poste d’ingénieur',
      lieu: 'Réseaux, télécoms, sécurité ou données',
      statut: 'a-venir',
      detail: 'Je cherche une équipe où continuer à apprendre et à être utile.',
    },
  ],
  alternance: {
    poste: 'Concepteur Analyste Réseaux FH (alternance)',
    lieu: 'Orange, Domaine Transmission, Blagnac',
    dates: 'Sept. 2025 - sept. 2027',
    volets: [
      {
        titre: 'Data analyse',
        texte: 'Création de tableaux de bord Power BI (suivi du parc de faisceaux hertziens, équipements en fin de support, KPI). Apprentissage en autonomie de Power BI, de SQL et de la modélisation de données. Les tableaux de bord sont utilisés par l’équipe.',
      },
      {
        titre: 'Automatisation',
        texte: 'Scripts de traitement de données et de sauvegarde, regroupés dans un outil interne en Go. Découverte des bonnes pratiques DevSecOps (tests, analyse de code, documentation, licences).',
      },
      {
        titre: 'Communication',
        texte: 'Présentation de mes travaux à des équipes et à des clients internes.',
      },
      {
        titre: 'IA en entreprise',
        texte: 'Utilisation de l’IA générative dans un cadre sécurisé (confidentialité des données, gestion des quotas).',
      },
    ],
  },
  competences: {
    pratique: [
      {
        nom: 'Power BI',
        preuves: [
          { texte: 'Tableaux de bord du parc de faisceaux hertziens, des équipements en fin de support et des KPI, utilisés par l’équipe.', lien: 'alternance' },
        ],
      },
      {
        nom: 'SQL',
        preuves: [
          { texte: 'Appris en autonomie, avec la modélisation de données, pour les tableaux de bord.', lien: 'alternance' },
          { texte: 'Statistiques calculées en SQL, et prise en charge d’un ticket protégée par une transaction.', lien: 'java-rmi' },
          { texte: 'Droits appliqués dans PostgreSQL par des règles au niveau des lignes.', lien: 'plateforme-reservation' },
        ],
      },
      {
        nom: 'Python',
        preuves: [
          { texte: 'Serveurs SMTP et POP3 écrits avec la bibliothèque standard, un thread par client.', lien: 'messagerie-python' },
        ],
      },
      {
        nom: 'Java',
        preuves: [
          { texte: 'Application client/serveur en Java RMI, reprise en quatre versions.', lien: 'java-rmi' },
        ],
      },
      { nom: 'Excel', preuves: [] },
      {
        nom: 'Git/GitHub',
        preuves: [
          { texte: 'Demandes de fusion relues et contrôles automatiques avec GitHub Actions.', lien: 'infra-securisee' },
          { texte: 'Création des quatre dépôts du projet.', lien: 'java-rmi' },
        ],
      },
      {
        nom: 'IA générative',
        preuves: [
          { texte: 'Utilisée dans un cadre sécurisé : confidentialité des données, gestion des quotas.', lien: 'alternance' },
          { texte: 'Agents cadrés par des fichiers de contexte, des règles écrites et des tests.', lien: 'plateforme-reservation' },
          { texte: 'Relecture des documents de l’équipe avec un graphe de connaissances.', lien: 'infra-securisee' },
        ],
      },
      {
        nom: 'Gestion de projet',
        preuves: [
          { texte: 'Mise en situation en Master 2 : chef de projet d’une équipe de 4, réponse à un appel d’offres avec planning et suivi des risques.' },
          { texte: 'Lien entre les sous-équipes d’un groupe de 16 étudiants.', lien: 'infra-securisee' },
        ],
      },
    ],
    notions: [
      {
        nom: 'Réseaux (TCP/IP, VLAN, routage)',
        preuves: [
          { texte: 'Matrice des flux autorisés entre zones, configuration de la VM de routage et de pare-feu.', lien: 'infra-securisee' },
          { texte: 'Étude de dimensionnement réseau en Master 1 : Wi-Fi et téléphonie IP.' },
        ],
      },
      {
        nom: 'Linux',
        preuves: [
          { texte: 'Rôle Ansible de durcissement : SSH par clé, pare-feu nftables, journaux centralisés.', lien: 'infra-securisee' },
        ],
      },
      { nom: 'Windows Server / Active Directory', preuves: [] },
      {
        nom: 'Virtualisation',
        preuves: [
          { texte: 'Machines virtuelles sur KVM et Proxmox, créées par Terraform et cloud-init.', lien: 'infra-securisee' },
        ],
      },
      {
        nom: 'Sécurité des SI',
        preuves: [
          { texte: 'Pare-feu en refus par défaut et publication d’un serveur web sans port ouvert en entrée.', lien: 'infra-securisee' },
          { texte: 'Simulation de crise cyber en Master 2, en trinôme.' },
        ],
      },
      {
        nom: 'Télécoms (faisceaux hertziens, réseaux mobiles)',
        preuves: [
          { texte: 'Faisceaux hertziens au Domaine Transmission d’Orange.', lien: 'alternance' },
        ],
      },
      {
        nom: 'Go',
        preuves: [
          { texte: 'Outil interne qui regroupe des scripts de traitement et de sauvegarde.', lien: 'alternance' },
        ],
      },
      {
        nom: 'ITIL 4',
        preuves: [
          { texte: 'Module suivi en Master 2.' },
        ],
      },
    ],
  },
  langues: [
    { nom: 'Français', niveau: 'langue maternelle' },
    { nom: 'Italien', niveau: 'langue maternelle' },
    { nom: 'Arabe', niveau: 'C1' },
    { nom: 'Anglais', niveau: 'B2' },
  ],
  interets: ['Réparation de matériel informatique', 'Randonnée (Pyrénées)', 'Boxe anglaise et thaï'],
  blagues: {
    sudo: 'Bien tenté. Écrivez-moi plutôt.',
    quatreCentQuatre: 'Ce paquet s’est perdu entre deux routeurs.',
  },
};
