---
titre: Gestione di ticket in Java RMI
resume: Un’applicazione client/server per la gestione degli incidenti, rivista in quattro versioni seguendo i riscontri del docente.
type: ecole
annee: 2025-2026
equipe: 4 studenti
role: Creazione dei repository, documentazione, gestione della concorrenza
duree: Un semestre, quattro versioni
techno: [Java 17, Java RMI, Maven, PostgreSQL, JDBC, UDP]
ordre: 3
statut: termine
terminal: java-rmi
schema: java-rmi
couvertureAlt: Schema dell’architettura, un client collegato in RMI a un server di autenticazione e a un server dei ticket, a sua volta collegato a PostgreSQL e a un server di supervisione.
illustration:
  src: ../../../assets/illustrations/file-tickets.jpg
  alt: Una fila di ticket bianchi appesi in ordine a una barra, uno verde.
---

## Contesto

Progetto del modulo « Modelli e concetti del parallelismo e della distribuzione », primo anno di Magistrale. Il tema: un’applicazione di supporto informatico in cui gli utenti segnalano incidenti e gli operatori li prendono in carico. Il vincolo: far comunicare i programmi con Java RMI, che permette di chiamare un metodo di un oggetto su un’altra macchina come se fosse locale.

## Cosa ho fatto

Eravamo in quattro. Ho creato i quattro repository Git del progetto (interfacce condivise, autenticazione, server, client), scritto buona parte della documentazione e ripreso la gestione della concorrenza nella V3.

Il progetto è andato avanti per versioni:

- **V1**: due registri RMI, un token di sessione di 1 ora, password con hash SHA-256, incidenti salvati in un file.
- **V2**: passaggio a PostgreSQL, un ruolo « operatore » che vede i ticket aperti e li prende in carico.
- **V3**: ciclo di vita completo (aperto, assegnato, risolto), statistiche calcolate in SQL e soprattutto la concorrenza: due operatori non devono prendere lo stesso ticket nello stesso momento. La presa in carico avviene in una transazione con `SELECT … FOR UPDATE` e la tabella dei token è protetta da un lock di lettura / scrittura.
- **V4**: refactoring, supervisione in tempo reale spostata su un piccolo server UDP che diffonde gli ultimi eventi agli operatori, delega di un ticket a un altro operatore.

```java
// Estratto semplificato: un solo agente può prendere un ticket, grazie a un lock sulla riga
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

## Cosa ne ho ricavato

Capire cosa porta RMI rispetto ai socket grezzi: la serializzazione degli oggetti e un contratto di interfacce condiviso tra client e server. Un primo vero incontro con la concorrenza, lato database e lato Java. E l’abitudine di procedere per versioni a partire dai riscontri, invece di puntare a tutto subito.
