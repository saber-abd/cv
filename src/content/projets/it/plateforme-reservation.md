---
titre: Piattaforma di prenotazione per professionisti indipendenti
resume: La mia attività freelance, un sito vetrina con prenotazione online per artigiani e piccoli negozi, mostrato con tre demo complete.
type: freelance
annee: Dal 2026
equipe: In due, unico sviluppatore
role: Progettazione, sviluppo, messa online
duree: Da luglio 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Three.js, Playwright]
ordre: 2
statut: en-cours
couverture: ../../../assets/projets/plateforme-reservation/aujourdhui.jpg
couvertureAlt: Pagina « Oggi » di un salone immaginario, con la giornata su una scala oraria, il prossimo cliente in grande e una richiesta da confermare.
film:
  nom: film
  affiche: ../../../assets/video/film.jpg
  legende: Inizio del film di presentazione, in francese. I tre primi piani sono calcolati da script, con Blender.
sequences:
  - nom: pont
    affiche: ../../../assets/video/pont.jpg
    legende: L’officina. Si tiene premuto il pulsante, l’auto sale, la ruota si smonta e il preventivo si scrive.
  - nom: panne
    affiche: ../../../assets/video/panne.jpg
    legende: Il tecnico. Si indica il guasto, il pezzo esce e appare il prezzo.
  - nom: ciseaux
    affiche: ../../../assets/video/ciseaux.jpg
    legende: Il salone. Un colpo di forbici taglia la foto e passa alla fase successiva.
schemas:
  - nom: reservation-parcours
    titre: Una prenotazione, dal telefono del cliente alla dashboard
    alt: Il cliente sceglie un’ora sul sito, servito da Cloudflare Workers. PostgreSQL registra la richiesta e rifiuta i doppioni, poi il professionista la conferma o la rifiuta dalla dashboard. Un’e-mail e una copia in Google Calendar partono in seguito.
  - nom: droits-lignes
    titre: Chi può leggere e modificare cosa
    alt: Titolare, dipendente, account demo e cliente passano tutti dalle regole a livello di riga di PostgreSQL prima di raggiungere i dati di un’attività.
visuels:
  - src: ../../../assets/projets/plateforme-reservation/essai.jpg
    alt: Un telefono indica che la prenotazione è fatta e, accanto, l’agenda dell’officina mostra il nuovo appuntamento delle 14.
    legende: La prenotazione da provare nella home page. Il visitatore prenota a sinistra, l’agenda del professionista si riempie a destra.
  - src: ../../../assets/projets/plateforme-reservation/permissions.jpg
    alt: Tabella dei permessi del salone, con ciò che amministratore, dipendente e account demo possono fare in ogni scheda.
    legende: I diritti di ogni ruolo, spiegati al titolare.
  - src: ../../../assets/projets/plateforme-reservation/statistiques.jpg
    alt: Statistiche del salone immaginario su tre mesi, con il fatturato giornaliero a barre.
    legende: Le statistiche su un periodo scelto.
  - src: ../../../assets/projets/plateforme-reservation/espace-client.jpg
    alt: Area clienti dell’officina, con il prossimo appuntamento da modificare o annullare e lo storico.
    legende: L’area del cliente, che sposta o annulla da solo il proprio appuntamento.
  - src: ../../../assets/projets/plateforme-reservation/theme-fonce.jpg
    alt: Dashboard dell’officina con il tema scuro.
    legende: La stessa dashboard con il tema scuro.
lienExterne:
  libelle: Vedi le demo online
  url: https://reservation-platform.demonstration-pro.workers.dev/
---

## Contesto

Molti piccoli professionisti (tecnici, officine, parrucchieri) prendono ancora gli appuntamenti al telefono, spesso con le mani occupate. Ho voluto proporre loro un sito che presenti la loro attività e prenda le prenotazioni al posto loro. Siamo in due: io costruisco lo strumento, l’altra persona segue il rapporto con i clienti.

Per mostrare ciò che proponiamo ho costruito tre demo complete, ognuna con un mestiere immaginario. Tutti i dati visibili qui sono inventati.

## Cosa ho fatto

- **La formula più semplice** (un tecnico) non ha account clienti: le richieste arrivano direttamente nel calendario Google del professionista.
- **La seconda** (un’officina) si basa su PostgreSQL con Supabase: account clienti, area clienti, dashboard, statistiche, programma fedeltà e messaggistica.
- **La più completa** (un salone) mostra ciò che si può disegnare attorno a un mestiere. Aggiunge un gruppo di lavoro con ruoli, la moderazione degli account e la copia degli appuntamenti in Google Calendar.
- **La dashboard** ha la stessa struttura ovunque, con i colori di ogni mestiere. Si apre sulla giornata: la scala oraria, il prossimo cliente, le richieste da confermare.

Lavoro con agenti IA che inquadro con file di contesto, regole scritte e test: è anche un campo di allenamento per questo modo di lavorare.

## Due clienti, un solo orario

Se due persone prenotano la stessa ora nello stesso momento, controllare nell’interfaccia non basta. Decide il database, con un vincolo che vieta a due appuntamenti attivi dello stesso professionista di sovrapporsi:

```sql
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_no_overlap
  EXCLUDE USING gist (
    professional_id WITH =,
    tstzrange(start_time, end_time) WITH &&
  ) WHERE (status IN ('pending', 'confirmed'));
```

La seconda richiesta viene rifiutata e il cliente sceglie un’altra ora.

## Rileggere le mie regole di accesso

I permessi sono applicati nel database, con regole a livello di riga. A dicembre 2026 una rilettura completa ha mostrato che le mie regole lasciavano passare troppo: un account qualsiasi poteva dichiararsi professionista e poi leggere le schede dei clienti di una demo. Una quindicesima migrazione ha chiuso questo accesso, eliminato le regole doppie e tolto diritti inutili. Ho poi verificato che lo stesso tentativo fosse rifiutato.

Ne ho tratto un’abitudine: quando esistono due regole per la stessa azione, PostgreSQL applica la più permissiva.

## Mantenere la qualità quando il sito cresce

- **295 test Playwright** al 26 dicembre 2026: pagine pubbliche, dashboard con un database simulato, prenotazione, gesti delle demo e contrasto dei testi nei due temi.
- **Animazioni misurate.** La home page era scesa a 3 o 4 immagini al secondo su una macchina senza scheda grafica. Ho sostituito una scena 3D con del CSS e tolto gli effetti che ridisegnavano tutta la pagina: almeno 46 immagini al secondo in seguito.
- **Il 3D solo quando ha un senso**: mai sul telefono, mai se il visitatore chiede meno movimento. Un’immagine fissa lo sostituisce.

## Cosa resta da fare

I promemoria via e-mail o SMS e il pagamento di un acconto non sono ancora sviluppati. Lo spostamento e l’annullamento in Google Calendar sono testati con un calendario simulato, non ancora con uno vero.

## Cosa ne ho ricavato

Costruire un prodotto da cima a fondo obbliga a pensare a ciò che nei progetti universitari si può ignorare: la sicurezza dei dati di un cliente vero, i costi di hosting, le prestazioni su una macchina modesta e testi che parlano al mestiere più che allo sviluppatore. È anche lì che ho imparato di più sull’animazione web, su cui si basa questo stesso sito.
