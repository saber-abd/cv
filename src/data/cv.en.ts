import type { CvData } from './types';

// Wording taken from the validated Irish CV (docs/CONTEXTE.md).
export const cvEn: CvData = {
  nom: 'Saber ABBADI',
  titre: 'Network & Telecommunications Engineering Student, Master’s degree (apprenticeship at Orange)',
  dispo: 'Available from September 2027 for a graduate engineering role.',
  profil:
    'Final-year Master’s student in Telecommunications and Computer Networks, working as an apprentice at Orange since 2025. Versatile profile: I have worked on networks, telecoms, security, data and software development, and I adapt quickly to new environments and tools. Advanced user of generative AI to organise and speed up my work.',
  atouts: [
    {
      titre: 'Adaptability',
      texte: 'Moved between networks, data and software development to meet my team’s needs during my apprenticeship.',
      exemple: 'At Orange, I went from microwave link monitoring to Power BI dashboards, then to a tool written in Go, following what the team needed.',
    },
    {
      titre: 'Self-directed learning',
      texte: 'Learnt Power BI and the Go language on the job, using documentation and AI tools.',
      exemple: 'Learnt Power BI, SQL and data modelling on my own, up to dashboards the team uses every day.',
    },
    {
      titre: 'Attention to detail',
      texte: 'I document my work and systematically check my results.',
      exemple: 'On the infrastructure project, I wrote 22 validation tests before calling it done: 21 passed, and the cause of the last one was found.',
    },
    {
      titre: 'Advanced use of AI',
      texte: 'Agents, MCP, context files (CLAUDE.md), workflows, choosing the right model for each task, token optimisation.',
      exemple: 'Reviewed a 16-person team’s documents with a knowledge graph: 24 contradictions found and fixed before submission.',
    },
    {
      titre: 'Teamwork and coordination',
      texte: 'University project run by 16 students, acting as a link between several sub-teams.',
      exemple: 'Linked the architecture and DevOps sub-teams, and shared network ranges with the other team in my year.',
    },
    {
      titre: 'Curiosity',
      texte: 'I like to understand how the tools and systems I use actually work.',
      exemple: 'I repair computer hardware in my spare time: taking things apart is still the best tutorial.',
    },
  ],
  sauts: [
    {
      annee: '2021 - 2024',
      titre: 'Computer Science (first and second year)',
      lieu: 'University of Toulouse III - Paul Sabatier',
      statut: 'termine',
      detail: 'The foundations: programming, algorithms, systems.',
      latence: 4,
    },
    {
      annee: '2024 - 2025',
      titre: 'Bachelor’s degree STRI',
      lieu: 'UPSSITECH, University of Toulouse III',
      statut: 'termine',
      detail: 'Computer science, networks and telecoms: the turn towards networking.',
      latence: 9,
    },
    {
      annee: '2025 - 2026',
      titre: 'Master’s year 1 STRI + Orange apprenticeship',
      lieu: 'UPSSITECH and Orange, Toulouse',
      statut: 'termine',
      detail: 'Started my apprenticeship in Orange’s Transmission department alongside the Master’s.',
      latence: 14,
    },
    {
      annee: '2026 - 2027',
      titre: 'Master’s year 2 STRI',
      lieu: 'UPSSITECH, University of Toulouse III',
      statut: 'en-cours',
      detail: 'Final year: information security, distributed systems, reliability engineering, ITIL 4.',
      latence: 21,
    },
    {
      annee: 'Sep 2027',
      titre: 'Graduate engineering role',
      lieu: 'Networks, telecoms, security or data',
      statut: 'a-venir',
      detail: 'Looking for a team where I can keep learning and be useful.',
      latence: 0,
    },
  ],
  alternance: {
    poste: 'Network Design Analyst, Microwave Transmission (apprenticeship)',
    lieu: 'Orange, Toulouse, France',
    dates: 'Sep 2025 - Sep 2027',
    volets: [
      {
        titre: 'Data analysis',
        texte: 'Built Power BI dashboards (microwave link inventory, end-of-support equipment, KPIs). Learnt Power BI, SQL and data modelling on my own. The dashboards are used by the team.',
      },
      {
        titre: 'Automation',
        texte: 'Data-processing and backup scripts, grouped into an internal tool written in Go. Introduction to DevSecOps good practice (testing, code analysis, documentation, licensing).',
      },
      {
        titre: 'Communication',
        texte: 'Presented my work to internal teams and internal clients.',
      },
      {
        titre: 'AI in the workplace',
        texte: 'Used generative AI within a secure corporate framework (data confidentiality, usage quotas).',
      },
    ],
    legendeIllustration: 'Illustrations, not the real tool: Orange’s data stays at Orange.',
  },
  competences: {
    pratique: ['Power BI', 'SQL', 'Python', 'Java', 'Excel', 'Git/GitHub', 'Generative AI', 'Project management'],
    notions: [
      'Networking (TCP/IP, VLAN, routing)',
      'Linux',
      'Windows Server / Active Directory',
      'Virtualisation',
      'Information security',
      'Telecoms (microwave links, mobile networks)',
      'Go',
      'ITIL 4',
    ],
  },
  langues: [
    { nom: 'French', niveau: 'native' },
    { nom: 'Italian', niveau: 'native' },
    { nom: 'Arabic', niveau: 'C1' },
    { nom: 'English', niveau: 'B2' },
  ],
  interets: ['Computer hardware repair', 'Hiking (Pyrenees)', 'Boxing and Muay Thai'],
  blagues: {
    dns: 'If something doesn’t load, it’s DNS. It’s always DNS.',
    traceroute: '* * *  you, maybe?',
    boxe: 'Boxing and Muay Thai: handy for taking report reviews on the chin.',
    sudo: 'Nice try. Just send me an email.',
    quatreCentQuatre: 'This packet got lost somewhere between two routers.',
  },
};
