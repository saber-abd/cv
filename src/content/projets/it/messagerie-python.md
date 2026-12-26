---
titre: Server di posta in Python (SMTP e POP3)
resume: Un server di posta semplificato scritto con la libreria standard di Python, provato fino a Thunderbird.
type: ecole
annee: 2025-2026
equipe: Gruppo di tre
role: Lavoro comune su server, archiviazione e client
duree: Sei settimane, tre versioni
techno: [Python 3, socket, threading, TCP, UML]
ordre: 4
statut: termine
terminal: messagerie-python
schema: messagerie-python
couvertureAlt: Schema, un client collegato a un server SMTP e a un server POP3, che condividono caselle di posta salvate in file.
illustration:
  src: ../../../assets/illustrations/tri-courrier.jpg
  alt: Una parete di caselle di smistamento in legno con delle buste, una verde.
echange: smtp
visuels:
  - src: ../../../assets/projets/messagerie-python/sequence-pop3.png
    alt: Diagramma di sequenza di una sessione POP3 tra client, server e archiviazione.
    legende: Sequenza POP3, da STAT a RETR.
  - src: ../../../assets/projets/messagerie-python/diagramme-classes.png
    alt: Diagramma delle classi, una classe server comune da cui ereditano i server SMTP e POP3.
    legende: I due server ereditano dalla stessa classe.
---

## Contesto

Progetto del modulo « Interoperabilità » al primo anno di Magistrale, in un gruppo di tre. L’obiettivo: capire come funziona la posta elettronica scrivendo da soli un server SMTP (invio) e un server POP3 (ricezione), partendo dalle RFC 5321 e 1939, senza librerie di posta.

## Cosa ho fatto

Il progetto è passato per tre versioni, da un unico server su una sola porta a un’architettura a oggetti:

- una classe astratta comune gestisce l’ascolto di rete e avvia **un thread per client**;
- il server **SMTP** gestisce HELO, MAIL FROM, RCPT TO, DATA (il messaggio termina con una riga « . ») e QUIT;
- il server **POP3** gestisce STAT, LIST, RETR e QUIT;
- ogni casella è un file di testo, protetto da **un lock** perché due client non scrivano contemporaneamente;
- un client a riga di comando controlla il formato degli indirizzi.

Un piccolo dettaglio che ci ha fatto piacere: il server risponde 502 a EHLO, e così Thunderbird ripiega su HELO. Un vero client di posta ha potuto inviare e scaricare messaggi dal nostro server.

```python
def _boucle_ecoute(self):
    """Accepte les connexions et crée un thread par client"""
    while self.en_execution:
        try:
            socket_client, adresse_client = self.socket_ecoute.accept()
            thread_client = threading.Thread(
                target=self.gerer_client,
                args=(socket_client, adresse_client),
                daemon=False,
            )
            thread_client.start()
            self.threads_clients.append(thread_client)
        except socket.timeout:
            continue
```

## Cosa ne ho ricavato

Il modello comando / risposta e i codici di ritorno dei protocolli, la programmazione con i socket, il multithreading e la condivisione di una risorsa tra thread. E l’utilità di leggere una RFC prima di scrivere codice: molti bug venivano da un dettaglio del protocollo letto troppo in fretta.
