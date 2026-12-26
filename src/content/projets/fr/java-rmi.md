---
titre: Gestion de tickets en Java RMI
resume: Une application client/serveur de gestion d’incidents, reprise en quatre versions au fil des retours de l’enseignant.
type: ecole
annee: 2025-2026
equipe: 4 étudiants
role: Mise en place des dépôts, documentation, gestion de la concurrence
duree: Un semestre, quatre versions
techno: [Java 17, Java RMI, Maven, PostgreSQL, JDBC, UDP]
ordre: 3
statut: termine
terminal: java-rmi
schema: java-rmi
couvertureAlt: Schéma de l’architecture, un client relié en RMI à un serveur d’authentification et à un serveur de tickets, lui-même relié à PostgreSQL et à un serveur de supervision.
illustration:
  src: ../../../assets/illustrations/file-tickets.jpg
  alt: Une rangée de tickets vierges accrochés dans l’ordre à une barre, dont un vert.
---

## Contexte

Projet du module « Modèles et concepts du parallélisme et de la répartition » en Master 1. Le sujet : une application de support informatique où des utilisateurs signalent des incidents et où des agents les prennent en charge. La contrainte : faire communiquer les programmes avec Java RMI, qui permet d’appeler une méthode d’un objet situé sur une autre machine comme s’il était local.

## Ce que j’ai fait

Nous étions quatre. J’ai créé les quatre dépôts Git du projet (interfaces partagées, authentification, serveur, client), rédigé une bonne partie de la documentation et repris la gestion de la concurrence en V3.

Le projet a avancé par versions :

- **V1** : deux registres RMI, un jeton de session de 1 h, des mots de passe hachés en SHA-256, des incidents enregistrés dans un fichier.
- **V2** : passage à PostgreSQL, un rôle « agent » qui voit les tickets ouverts et les prend en charge.
- **V3** : cycle de vie complet (ouvert, pris en charge, résolu), statistiques calculées en SQL, et surtout la concurrence : deux agents ne doivent pas prendre le même ticket en même temps. La prise en charge se fait dans une transaction avec `SELECT … FOR UPDATE`, et la table des jetons est protégée par un verrou lecture / écriture.
- **V4** : refactorisation, supervision en temps réel passée sur un petit serveur UDP qui diffuse les derniers événements aux agents, délégation d’un ticket à un autre agent.

```java
// Extrait simplifié : un seul agent peut prendre un ticket, grâce à un verrou sur la ligne
conn.setAutoCommit(false);
PreparedStatement sel = conn.prepareStatement(
    "SELECT statut FROM incidents WHERE id = ? FOR UPDATE");
sel.setInt(1, id);
ResultSet rs = sel.executeQuery();
if (!rs.next() || !"OPEN".equalsIgnoreCase(rs.getString("statut"))) {
    conn.rollback();
    throw new RemoteException("L'incident #" + id + " ne peut pas etre pris en charge.");
}
PreparedStatement upd = conn.prepareStatement(
    "UPDATE incidents SET statut = 'ASSIGNED', agent_uuid = ?, date_assignation = CURRENT_TIMESTAMP WHERE id = ?");
upd.setObject(1, agentUuid);
upd.setInt(2, id);
upd.executeUpdate();
conn.commit();
```

## Ce que j’en retire

Comprendre ce que RMI apporte par rapport à des sockets bruts : la sérialisation des objets et un contrat d’interfaces partagé entre client et serveur. Une première vraie rencontre avec la concurrence, côté base de données et côté Java. Et l’habitude d’avancer par versions à partir des retours, plutôt que de tout viser du premier coup.
