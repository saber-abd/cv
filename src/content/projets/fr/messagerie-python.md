---
titre: Serveur de messagerie en Python (SMTP et POP3)
resume: Un serveur de mail simplifié écrit avec la bibliothèque standard de Python, testé jusque dans Thunderbird.
type: ecole
annee: 2025-2026
equipe: Trinôme
role: Travail commun sur les serveurs, le stockage et le client
duree: Six semaines, trois versions
techno: [Python 3, socket, threading, TCP, UML]
ordre: 4
statut: termine
terminal: messagerie-python
schema: messagerie-python
couvertureAlt: Schéma, un client relié à un serveur SMTP et à un serveur POP3, qui partagent des boîtes mail stockées dans des fichiers.
illustration:
  src: ../../../assets/illustrations/tri-courrier.jpg
  alt: Un mur de casiers de tri en bois garnis d’enveloppes, dont une verte.
echange: smtp
visuels:
  - src: ../../../assets/projets/messagerie-python/sequence-pop3.png
    alt: Diagramme de séquence d’une session POP3 entre le client, le serveur et le stockage.
    legende: Séquence POP3, du STAT au RETR.
  - src: ../../../assets/projets/messagerie-python/diagramme-classes.png
    alt: Diagramme de classes, une classe serveur commune dont héritent les serveurs SMTP et POP3.
    legende: Les deux serveurs héritent d’une même classe.
---

## Contexte

Projet du module « Interopérabilité » en Master 1, en trinôme. Le but : comprendre comment fonctionne le courrier électronique en réécrivant soi-même un serveur SMTP (envoi) et un serveur POP3 (relève), à partir des RFC 5321 et 1939, sans bibliothèque de mail.

## Ce que j’ai fait

Le projet a évolué en trois versions, d’un serveur unique sur un seul port vers une architecture orientée objet :

- une classe abstraite commune gère l’écoute réseau et lance **un thread par client** ;
- le serveur **SMTP** traite HELO, MAIL FROM, RCPT TO, DATA (fin du message sur une ligne « . ») et QUIT ;
- le serveur **POP3** traite STAT, LIST, RETR et QUIT ;
- chaque boîte mail est un fichier texte, protégé par **un verrou** pour que deux clients n’écrivent pas en même temps ;
- un client en ligne de commande vérifie le format des adresses.

Petit détail qui nous a fait plaisir : le serveur répond 502 à EHLO, ce qui pousse Thunderbird à se rabattre sur HELO. Un vrai client mail a donc pu envoyer et relever des messages sur notre serveur.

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

## Ce que j’en retire

Le modèle commande / réponse et les codes de retour des protocoles, la programmation avec des sockets, le multithreading et le partage d’une ressource entre threads. Et l’intérêt de lire une RFC avant de coder : beaucoup de bugs venaient d’un détail du protocole lu trop vite.
