import type { CvData } from './types';

// Traduzione del CV validato (docs/CONTEXTE.md). Da far rileggere a Saber.
export const cvIt: CvData = {
  nom: 'Saber ABBADI',
  titre: 'Studente ingegnere Reti e Telecomunicazioni, Laurea Magistrale STRI, apprendista in Orange',
  dispo: 'Disponibile da settembre 2027 per un primo impiego da ingegnere.',
  profil:
    'Studente all’ultimo anno della Laurea Magistrale STRI (Telecomunicazioni e Reti Informatiche), in apprendistato presso Orange dal 2025. Profilo versatile: ho affrontato reti, telecomunicazioni, sicurezza, dati e sviluppo, e mi adatto rapidamente a un nuovo ambiente o a un nuovo strumento. Utente avanzato dell’IA generativa per organizzare e velocizzare il mio lavoro.',
  atouts: [
    {
      titre: 'Adattabilità',
      texte: 'Passaggio dalle reti ai dati e allo sviluppo in base alle esigenze del team durante l’apprendistato.',
      exemple: 'In Orange sono passato dal monitoraggio dei ponti radio alle dashboard Power BI, poi a uno strumento in Go, seguendo ciò di cui il team aveva bisogno.',
    },
    {
      titre: 'Apprendimento autonomo',
      texte: 'Power BI e il linguaggio Go imparati sul campo, partendo dalla documentazione e dall’IA.',
      exemple: 'Power BI, SQL e la modellazione dei dati imparati da solo, fino a dashboard che il team usa ogni giorno.',
    },
    {
      titre: 'Rigore',
      texte: 'Documento il mio lavoro e verifico sistematicamente i risultati.',
      exemple: 'Nel progetto di infrastruttura ho scritto 22 test di validazione prima di dire « fatto »: 21 passavano, e la causa dell’ultimo è stata trovata.',
    },
    {
      titre: 'Uso avanzato dell’IA',
      texte: 'Agenti, MCP, file di contesto (CLAUDE.md), workflow, scelta del modello in base al compito, ottimizzazione dei token.',
      exemple: 'Revisione dei documenti di un team di 16 persone con un grafo della conoscenza: 24 contraddizioni individuate e corrette prima della consegna.',
    },
    {
      titre: 'Lavoro di squadra e coordinamento',
      texte: 'Progetto universitario svolto da 16 studenti, facendo da collegamento tra più sottogruppi.',
      exemple: 'Collegamento tra i sottogruppi architettura e DevOps, e condivisione degli intervalli di rete con l’altra squadra del corso.',
    },
    {
      titre: 'Curiosità',
      texte: 'Voglia di capire come funzionano gli strumenti e i sistemi che uso.',
      exemple: 'Nel tempo libero riparo hardware informatico: smontare per capire resta il miglior tutorial.',
    },
  ],
  sauts: [
    {
      annee: '2021 - 2024',
      titre: 'Laurea in Informatica (primo e secondo anno)',
      lieu: 'Università di Tolosa III - Paul Sabatier',
      statut: 'termine',
      detail: 'Le basi: programmazione, algoritmi, sistemi.',
      latence: 4,
    },
    {
      annee: '2024 - 2025',
      titre: 'Terzo anno di Laurea STRI',
      lieu: 'UPSSITECH, Università di Tolosa III',
      statut: 'termine',
      detail: 'Informatica, reti e telecomunicazioni: la svolta verso le reti.',
      latence: 9,
    },
    {
      annee: '2025 - 2026',
      titre: 'Magistrale STRI, primo anno + apprendistato Orange',
      lieu: 'UPSSITECH e Orange, Tolosa',
      statut: 'termine',
      detail: 'Inizio dell’apprendistato nel reparto Trasmissione di Orange, in parallelo alla Magistrale.',
      latence: 14,
    },
    {
      annee: '2026 - 2027',
      titre: 'Magistrale STRI, secondo anno',
      lieu: 'UPSSITECH, Università di Tolosa III',
      statut: 'en-cours',
      detail: 'Ultimo anno: sicurezza dei sistemi informativi, sistemi distribuiti, affidabilità, ITIL 4.',
      latence: 21,
    },
    {
      annee: 'Set. 2027',
      titre: 'Primo impiego da ingegnere',
      lieu: 'Reti, telecomunicazioni, sicurezza o dati',
      statut: 'a-venir',
      detail: 'Cerco un team in cui continuare a imparare e rendermi utile.',
      latence: 0,
    },
  ],
  alternance: {
    poste: 'Progettista Analista Reti in ponte radio (apprendistato)',
    lieu: 'Orange, reparto Trasmissione, Tolosa',
    dates: 'Set. 2025 - set. 2027',
    volets: [
      {
        titre: 'Analisi dei dati',
        texte: 'Creazione di dashboard Power BI (monitoraggio del parco ponti radio, apparati a fine supporto, KPI). Apprendimento in autonomia di Power BI, SQL e modellazione dei dati. Le dashboard sono usate dal team.',
      },
      {
        titre: 'Automazione',
        texte: 'Script di elaborazione dati e di backup, raccolti in uno strumento interno scritto in Go. Scoperta delle buone pratiche DevSecOps (test, analisi del codice, documentazione, licenze).',
      },
      {
        titre: 'Comunicazione',
        texte: 'Presentazione del mio lavoro a team e clienti interni.',
      },
      {
        titre: 'IA in azienda',
        texte: 'Uso dell’IA generativa in un contesto sicuro (riservatezza dei dati, gestione delle quote).',
      },
    ],
    legendeIllustration: 'Illustrazioni, non lo strumento reale: i dati di Orange restano in Orange.',
  },
  competences: {
    pratique: ['Power BI', 'SQL', 'Python', 'Java', 'Excel', 'Git/GitHub', 'IA generativa', 'Gestione di progetto'],
    notions: [
      'Reti (TCP/IP, VLAN, routing)',
      'Linux',
      'Windows Server / Active Directory',
      'Virtualizzazione',
      'Sicurezza dei sistemi informativi',
      'Telecomunicazioni (ponti radio, reti mobili)',
      'Go',
      'ITIL 4',
    ],
  },
  langues: [
    { nom: 'Francese', niveau: 'madrelingua' },
    { nom: 'Italiano', niveau: 'madrelingua' },
    { nom: 'Arabo', niveau: 'C1' },
    { nom: 'Inglese', niveau: 'B2' },
  ],
  interets: ['Riparazione di hardware informatico', 'Escursionismo (Pirenei)', 'Pugilato e Muay Thai'],
  blagues: {
    dns: 'Se qualcosa non si carica, è il DNS. È sempre il DNS.',
    traceroute: '* * *  forse tu?',
    boxe: 'Pugilato e Muay Thai: utili per incassare le revisioni dei report.',
    sudo: 'Bel tentativo. Scrivimi piuttosto.',
    quatreCentQuatre: 'Questo pacchetto si è perso tra due router.',
  },
};
