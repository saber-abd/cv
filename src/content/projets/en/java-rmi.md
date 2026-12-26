---
titre: Ticket management in Java RMI
resume: A client/server incident management application, reworked over four versions based on the lecturer’s feedback.
type: ecole
annee: 2025-2026
equipe: 4 students
role: Repository setup, documentation, concurrency handling
duree: One semester, four versions
techno: [Java 17, Java RMI, Maven, PostgreSQL, JDBC, UDP]
ordre: 3
statut: termine
terminal: java-rmi
schema: java-rmi
couvertureAlt: Architecture diagram, a client connected over RMI to an authentication server and a ticket server, itself connected to PostgreSQL and to a monitoring server.
illustration:
  src: ../../../assets/illustrations/file-tickets.jpg
  alt: A row of blank tickets hanging in order from a rail, one of them green.
---

## Context

A project for the “Parallel and distributed computing” module in my first Master’s year. The brief: an IT support application where users report incidents and agents pick them up. The constraint: programs talk to each other through Java RMI, which lets you call a method on an object living on another machine as if it were local.

## What I did

There were four of us. I set up the project’s four Git repositories (shared interfaces, authentication, server, client), wrote a good share of the documentation and took over concurrency handling in V3.

The project moved forward in versions:

- **V1**: two RMI registries, a one-hour session token, SHA-256 hashed passwords, incidents stored in a file.
- **V2**: move to PostgreSQL, an “agent” role that sees open tickets and takes them.
- **V3**: full lifecycle (open, assigned, resolved), statistics computed in SQL, and above all concurrency: two agents must not take the same ticket at the same time. Taking a ticket runs in a transaction with `SELECT … FOR UPDATE`, and the token table is protected by a read/write lock.
- **V4**: refactoring, real-time monitoring moved to a small UDP server that broadcasts the latest events to agents, and handing a ticket over to another agent.

```java
// Simplified excerpt: only one agent can take a ticket, thanks to a row lock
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

## What I took from it

Understanding what RMI brings compared with raw sockets: object serialisation and a shared interface contract between client and server. A first real encounter with concurrency, both in the database and in Java. And the habit of moving forward in versions based on feedback, rather than aiming for everything at once.
