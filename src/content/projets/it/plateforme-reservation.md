---
titre: Piattaforma di prenotazione per professionisti indipendenti
resume: La mia attività freelance, un sito vetrina con prenotazione online per artigiani e piccoli negozi, proposto in tre formule dimostrative.
type: freelance
annee: Dal 2026
equipe: Unico sviluppatore
role: Progettazione, sviluppo, messa online
duree: Da luglio 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Playwright]
ordre: 2
statut: en-cours
couverture: ../../../assets/projets/plateforme-reservation/dashboard.png
couvertureAlt: Dashboard di un’officina immaginaria, con il prossimo appuntamento in grande, le prenotazioni della settimana e il fatturato.
visuels:
  - src: ../../../assets/projets/plateforme-reservation/standard.png
    alt: Demo per un tecnico informatico, home page chiara con la foto di una scheda elettronica.
    legende: La formula più semplice, per un tecnico informatico, senza database.
  - src: ../../../assets/projets/plateforme-reservation/premium.png
    alt: Demo per un’officina auto, home page scura con un grande titolo rosso e bianco.
    legende: Un’officina, con area clienti e dashboard.
  - src: ../../../assets/projets/plateforme-reservation/diamant.png
    alt: Demo per un salone di parrucchiere, home page editoriale nei toni avorio e terracotta.
    legende: Un salone di parrucchiere, con ruoli del personale e messaggistica.
lienExterne:
  libelle: Vedi le demo online
  url: https://reservation-platform.demonstration-pro.workers.dev/
---

## Contesto

Molti piccoli professionisti (tecnici, officine, parrucchieri) prendono ancora gli appuntamenti al telefono. Ho voluto proporre loro un sito che presenti la loro attività e prenda le prenotazioni al posto loro, con costi di hosting vicini allo zero. Per mostrare ciò che propongo ho costruito tre demo complete, una per formula, ognuna con un mestiere immaginario.

## Cosa ho fatto

Tutto, dallo schema del database alla messa online:

- **la formula più semplice** funziona senza database: i contenuti stanno in un file di configurazione e le prenotazioni arrivano direttamente nel calendario Google del professionista;
- **le altre due** si basano su PostgreSQL (Supabase): account clienti, area clienti, dashboard per il professionista, programma fedeltà, messaggistica tra cliente e professionista;
- **la più completa** aggiunge i ruoli del personale (amministratore, dipendente, account demo in sola lettura), con permessi applicati nel database tramite regole di sicurezza a livello di riga, non solo nell’interfaccia;
- il sito è servito da Cloudflare Workers, le e-mail partono tramite EmailJS e una suite di **167 test Playwright** controlla pagine e dashboard prima di ogni rilascio.

Lavoro con agenti IA che inquadro con file di contesto, regole scritte e questi test: è anche un campo di allenamento per questo modo di lavorare.

## Cosa ne ho ricavato

Costruire un prodotto da cima a fondo obbliga a pensare a ciò che nei progetti universitari si può ignorare: la sicurezza dei dati di un cliente vero, i costi di hosting, le prestazioni su una macchina modesta e testi che parlano al mestiere più che allo sviluppatore. È anche lì che ho imparato di più sull’animazione web, su cui si basa questo stesso sito.
