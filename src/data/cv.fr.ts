import type { CvData } from './types';

// Textes repris du CV validé (docs/CONTEXTE.md). Ne rien ajouter sans l'accord de Saber.
export const cvFr: CvData = {
  nom: 'Saber ABBADI',
  titre: 'Étudiant ingénieur Réseaux & Télécoms, Master STRI (Bac+5), alternant chez Orange',
  dispo: 'Disponible à partir de septembre 2027 pour un premier poste d’ingénieur.',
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
      exemple: 'Je répare du matériel informatique sur mon temps libre : démonter pour comprendre reste le meilleur tutoriel.',
    },
  ],
  sauts: [
    {
      annee: '2021 - 2024',
      titre: 'Licence Informatique (L1-L2)',
      lieu: 'Université Toulouse III - Paul Sabatier',
      statut: 'termine',
      detail: 'Les bases : programmation, algorithmique, systèmes.',
      latence: 4,
    },
    {
      annee: '2024 - 2025',
      titre: 'Licence 3 STRI',
      lieu: 'UPSSITECH, Toulouse III',
      statut: 'termine',
      detail: 'Informatique, réseaux et télécoms : le virage vers les réseaux.',
      latence: 9,
    },
    {
      annee: '2025 - 2026',
      titre: 'Master 1 STRI + alternance Orange',
      lieu: 'UPSSITECH et Orange, Blagnac',
      statut: 'termine',
      detail: 'Début de l’alternance au Domaine Transmission d’Orange, en parallèle du Master.',
      latence: 14,
    },
    {
      annee: '2026 - 2027',
      titre: 'Master 2 STRI',
      lieu: 'UPSSITECH, Toulouse III',
      statut: 'en-cours',
      detail: 'Dernière année : sécurité des SI, systèmes répartis, sûreté de fonctionnement, ITIL 4.',
      latence: 21,
    },
    {
      annee: 'Sept. 2027',
      titre: 'Premier poste d’ingénieur',
      lieu: 'Réseaux, télécoms, sécurité ou données',
      statut: 'a-venir',
      detail: 'Je cherche une équipe où continuer à apprendre et à être utile.',
      latence: 0,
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
    legendeIllustration: 'Illustrations, pas l’outil réel : les données d’Orange restent chez Orange.',
  },
  competences: {
    pratique: ['Power BI', 'SQL', 'Python', 'Java', 'Excel', 'Git/GitHub', 'IA générative', 'Gestion de projet'],
    notions: [
      'Réseaux (TCP/IP, VLAN, routage)',
      'Linux',
      'Windows Server / Active Directory',
      'Virtualisation',
      'Sécurité des SI',
      'Télécoms (faisceaux hertziens, réseaux mobiles)',
      'Go',
      'ITIL 4',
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
    dns: 'Si quelque chose ne charge pas, c’est le DNS. C’est toujours le DNS.',
    traceroute: '* * *  vous, peut-être ?',
    boxe: 'Boxe anglaise et thaï : pratique pour encaisser les relectures de rapport.',
    sudo: 'Bien tenté. Écrivez-moi plutôt.',
    quatreCentQuatre: 'Ce paquet s’est perdu entre deux routeurs.',
  },
};
