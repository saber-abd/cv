---
titre: Infrastruttura sicura di una PMI immaginaria
resume: In diciassette, progettare e costruire l’infrastruttura di un’azienda software immaginaria, con sicurezza e automazione come regole di partenza.
type: ecole
annee: 2026-2027
equipe: 17 studenti, tre sottogruppi
role: Sottogruppo DevOps, automazione, documentazione, collegamento tra gruppi
duree: Da ottobre 2026
techno: [Ansible, OpenTofu / Terraform, cloud-init, nftables, pfSense, Cloudflare Tunnel, GitHub Actions, Proxmox, KVM]
ordre: 1
statut: en-cours
schema: infra-securisee
couvertureAlt: Schema della catena di deployment, dal repository Git a due piattaforme di virtualizzazione, poi Ansible che applica la stessa configurazione ovunque.
visuels:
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

## Cosa ne ho ricavato

La scoperta dell’infrastructure as code su una piattaforma vera, condivisa e vincolata, dove un errore tocca gli altri. Imparare a difendere una scelta di fronte ai vincoli: l’architettura ideale prevedeva due firewall, ne abbiamo tenuto uno per sede, e bisognava motivarlo. E abitudini di squadra in diciassette: un’unica fonte di verità, chi fa il lavoro non lo approva da solo, e test che si possono rilanciare prima di dire « finito ».
