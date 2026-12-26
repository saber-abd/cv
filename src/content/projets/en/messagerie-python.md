---
titre: Mail server in Python (SMTP and POP3)
resume: A simplified mail server written with Python’s standard library, tested all the way into Thunderbird.
type: ecole
annee: 2025-2026
equipe: Team of 3
role: Joint work on the servers, storage and client
duree: Six weeks, three versions
techno: [Python 3, socket, threading, TCP, UML]
ordre: 4
statut: termine
terminal: messagerie-python
schema: messagerie-python
couvertureAlt: Diagram, a client connected to an SMTP server and a POP3 server, which share mailboxes stored as files.
illustration:
  src: ../../../assets/illustrations/tri-courrier.jpg
  alt: A wall of wooden sorting pigeonholes holding envelopes, one of them green.
echange: smtp
visuels:
  - src: ../../../assets/projets/messagerie-python/sequence-pop3.png
    alt: Sequence diagram of a POP3 session between the client, the server and the storage.
    legende: POP3 sequence, from STAT to RETR.
  - src: ../../../assets/projets/messagerie-python/diagramme-classes.png
    alt: Class diagram, a shared server class inherited by the SMTP and POP3 servers.
    legende: Both servers inherit from the same class.
---

## Context

A project for the “Interoperability” module in my first Master’s year, in a team of three. The goal: understand how email works by writing an SMTP server (sending) and a POP3 server (retrieval) ourselves, from RFC 5321 and RFC 1939, without any mail library.

## What I did

The project went through three versions, from a single server on one port to an object-oriented design:

- a shared abstract class handles network listening and starts **one thread per client**;
- the **SMTP** server handles HELO, MAIL FROM, RCPT TO, DATA (message ends on a single “.” line) and QUIT;
- the **POP3** server handles STAT, LIST, RETR and QUIT;
- each mailbox is a text file, protected by **a lock** so two clients never write at the same time;
- a command-line client checks address formats.

A small detail we were happy about: the server answers 502 to EHLO, which makes Thunderbird fall back to HELO. So a real mail client could send and fetch messages on our server.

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

## What I took from it

The command/response model and protocol reply codes, socket programming, multithreading and sharing a resource between threads. And the value of reading an RFC before coding: many bugs came from a protocol detail read too quickly.
