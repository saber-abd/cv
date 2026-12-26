---
titre: Infrastruttura sicura di una PMI immaginaria
resume: In diciassette, progettare e costruire l’infrastruttura di un’azienda software immaginaria, con sicurezza e automazione come regole di partenza.
type: ecole
annee: 2026-2027
equipe: 17 studenti, tre sottogruppi
role: Sottogruppo DevOps, automazione, documentazione, collegamento tra gruppi
duree: Da ottobre 2026
techno: [Ansible, OpenTofu / Terraform, cloud-init, GitHub Actions, Prometheus, Grafana, Ansible Vault, nftables, pfSense, WireGuard, Cloudflare Tunnel, Proxmox, KVM]
ordre: 1
statut: en-cours
schema: infra-securisee
couvertureAlt: Schema della catena di deployment, dal repository Git a due piattaforme di virtualizzazione, poi Ansible che applica la stessa configurazione ovunque.
illustration:
  src: ../../../assets/illustrations/salle-reseau.jpg
  alt: "Una piccola sala di rete: un rack con cavi verdi, un tavolo e un portatile chiuso."
schemas:
  - nom: supervision
    titre: Il monitoraggio, dalla macchina al ticket
    alt: Schema, le macchine inviano misure e log; Prometheus alimenta Grafana e Alertmanager, che apre un ticket GitHub.
  - nom: verifications
    titre: I controlli GitHub Actions su ogni pull request
    alt: Schema, una pull request passa per quattro controlli (YAML, Terraform, Ansible, script), poi una revisione, prima di entrare in main.
visuels:
  - src: ../../../assets/projets/infra-securisee/grafana-supervision.png
    alt: Pannello Grafana, sei spie in alto, la mappa della rete al centro e un allarme attivo sull’esca.
    legende: La schermata principale della squadra in Grafana, riprodotta con dati dimostrativi e nomi neutri (in francese).
  - src: ../../../assets/projets/infra-securisee/grafana-machines.png
    alt: Pannello Grafana, stato di ogni macchina, curve del processore e della memoria.
    legende: Il dettaglio delle macchine, stessi dati dimostrativi.
  - src: ../../../assets/projets/infra-securisee/hld-vue-cible.png
    alt: Vista d’insieme dell’architettura obiettivo, con DMZ, produzione SaaS, server interni, postazioni, supervisione, backup e sede di Parigi.
    legende: L’architettura obiettivo del gruppo, prima dei compromessi imposti dalla piattaforma condivisa.
---

## Contesto

Progetto del modulo di sicurezza dei sistemi informativi, secondo anno di Magistrale. Il corso è diviso in due squadre e ognuna progetta l’infrastruttura di una PMI inventata. Il corso impone tre regole: segmentare la rete, pensare alla sicurezza fin dalla progettazione e poter ricostruire tutto automaticamente.

La nostra azienda: un editore di software online di circa 200 persone, con sede a Tolosa e una filiale a Parigi. Tutto gira sugli hypervisor del campus, condivisi con l’altra squadra e con i docenti. La discussione del 18 dicembre 2026 è andata bene. Il progetto è ancora **in corso**: continua quest’anno nel secondo anno della Magistrale, con miglioramenti da apportare.

## Cosa ho fatto

Faccio parte del sottogruppo DevOps (sette persone), in coppia su uno degli hypervisor. In concreto:

- una prima architettura dell’azienda e la **matrice dei flussi** autorizzati tra le zone;
- un **ruolo Ansible di hardening** applicato a tutte le macchine (SSH con chiave, firewall nftables che rifiuta per default, log centralizzati) e un modello cloud-init;
- un modulo **OpenTofu / Terraform** per il nostro hypervisor con dei paletti: otto configurazioni pericolose vengono rifiutate prima di toccare la macchina, perché è condivisa. Provato da cima a fondo su una VM usa e getta: avvio, connessione, secondo passaggio senza modifiche, distruzione pulita;
- la pubblicazione di un server web dietro **Cloudflare Tunnel**, senza alcuna porta aperta in ingresso, con 22 test di validazione (21 passati al primo colpo, e la causa dell’ultimo è stata trovata);
- la configurazione a mano della VM di routing e firewall, con il suo script di test;
- la raccolta del codice e della documentazione della squadra in un solo repository, con controlli **GitHub Actions** su ogni pull request e un unico script di deployment, che mostra prima cosa cambierà;
- una cassaforte **Ansible Vault** per i 24 segreti generati da Ansible, che fino ad allora erano in file in chiaro;
- l’area clienti dimostrativa (accesso, dati separati tra abbonati) e il deployment della directory, delle postazioni e dell’esca;
- gli script di test in sola lettura: 90 controlli, tutti superati il giorno prima della discussione;
- buona parte della documentazione (relazione, documento di architettura, LLD di 17 pagine) e le regole di lavoro della squadra;
- la revisione dei documenti di tutta la squadra con un grafo della conoscenza: 24 contraddizioni individuate tra i documenti.

Ho anche proposto la suddivisione delle piattaforme che la squadra ha adottato con un voto, e fatto da collegamento con il sottogruppo architettura e con l’altra squadra per condividere gli intervalli di rete.

```hcl
# Paletto: una VM non può usare un'interfaccia riservata all'altro gruppo
validation {
  condition     = alltrue([for n, v in var.vms : v.tap >= var.taps_autorises.min && v.tap <= var.taps_autorises.max])
  error_message = "Un tap de VM sort du bloc attribué à notre groupe."
}
```

## A che punto è il progetto

L’infrastruttura è in funzione: diciannove macchine virtuali, su due piattaforme collegate da un tunnel **WireGuard**. Cosa ha realizzato la squadra da novembre:

- **il monitoraggio**: **Prometheus** interroga ogni macchina ogni 30 secondi e valuta 18 allarmi; **Grafana** mostra sei spie e una mappa della rete in diretta; un allarme grave apre da solo un ticket GitHub;
- **i deployment**: un secondo workflow **GitHub Actions** crea o distrugge una macchina virtuale, con dei paletti prima di ogni azione;
- **la sicurezza quotidiana**: log centralizzati e cifrati, backup ogni notte con un ripristino provato per la directory e il database, e un’esca che fa scattare un allarme appena qualcuno la tocca.

Il monitoraggio e il portale di creazione delle macchine sono stati realizzati soprattutto da altri membri del sottogruppo DevOps. Ho partecipato con la revisione, i test e la documentazione. Il seguito: collegare le postazioni al dominio, tenere una copia dei backup altrove ed esercitarsi a ricostruire tutto.

## Cosa ne ho ricavato

La scoperta dell’infrastructure as code su una piattaforma vera, condivisa e vincolata, dove un errore tocca gli altri. Imparare a difendere una scelta di fronte ai vincoli: l’architettura ideale prevedeva due firewall, ne abbiamo tenuto uno per sede, e bisognava motivarlo. E abitudini di squadra in diciassette: un’unica fonte di verità, chi fa il lavoro non lo approva da solo, e test che si possono rilanciare prima di dire « finito ».
