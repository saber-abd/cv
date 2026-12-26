---
titre: Infrastructure sécurisée d’une PME fictive
resume: À dix-sept, concevoir et monter l’infrastructure d’un éditeur de logiciel imaginaire, avec la sécurité et l’automatisation comme règles de départ.
type: ecole
annee: 2026-2027
equipe: 17 étudiants, trois sous-équipes
role: Sous-équipe DevOps, automatisation, documentation, lien entre équipes
duree: Depuis octobre 2026
techno: [Ansible, OpenTofu / Terraform, cloud-init, GitHub Actions, Prometheus, Grafana, Ansible Vault, nftables, pfSense, WireGuard, Cloudflare Tunnel, Proxmox, KVM]
ordre: 1
statut: en-cours
schema: infra-securisee
couvertureAlt: Schéma de la chaîne de déploiement, du dépôt Git vers deux plateformes de virtualisation, puis Ansible qui applique la même configuration partout.
illustration:
  src: ../../../assets/illustrations/salle-reseau.jpg
  alt: "Une petite salle réseau : une baie avec des câbles verts, une table et un ordinateur fermé."
schemas:
  - nom: supervision
    titre: La supervision, de la machine au ticket
    alt: Schéma, les machines envoient mesures et journaux ; Prometheus alimente Grafana et Alertmanager, qui ouvre un ticket GitHub.
  - nom: verifications
    titre: Les contrôles GitHub Actions sur chaque demande de fusion
    alt: Schéma, une Pull Request passe par quatre contrôles (YAML, Terraform, Ansible, scripts), puis une relecture, avant de rejoindre main.
visuels:
  - src: ../../../assets/projets/infra-securisee/grafana-supervision.png
    alt: Tableau Grafana, six voyants en haut, la carte du réseau au milieu et une alerte en cours sur le leurre.
    legende: L’écran principal de l’équipe dans Grafana, rejoué avec des données de démonstration et des noms neutres.
  - src: ../../../assets/projets/infra-securisee/grafana-machines.png
    alt: Tableau Grafana, état de chaque machine, courbes du processeur et de la mémoire.
    legende: Le détail des machines, mêmes données de démonstration.
  - src: ../../../assets/projets/infra-securisee/hld-vue-cible.png
    alt: Vue d’ensemble de l’architecture cible, avec DMZ, production SaaS, serveurs internes, postes, supervision, sauvegarde et site de Paris.
    legende: La vue cible de l’équipe, avant les compromis imposés par la plateforme partagée.
---

## Contexte

Projet du module de sécurité des systèmes d’information en Master 2. La promo est coupée en deux équipes, et chacune conçoit l’infrastructure d’une PME qu’elle invente. Le cours impose trois règles : segmenter le réseau, penser la sécurité dès la conception, et pouvoir tout reconstruire automatiquement.

Notre entreprise : un éditeur de logiciel en ligne d’environ 200 personnes, avec un siège à Toulouse et une agence à Paris. Le tout tourne sur les hyperviseurs du campus, partagés avec l’autre équipe et les enseignants. La soutenance du 18 décembre 2026 s’est bien passée. Le projet est toujours **en cours** : il continue cette année en Master 2, avec des améliorations à apporter.

## Ce que j’ai fait

Je suis dans la sous-équipe DevOps (sept personnes), en binôme sur l’un des hyperviseurs. Concrètement :

- une première architecture de l’entreprise et la **matrice des flux** autorisés entre zones ;
- un **rôle Ansible de durcissement** appliqué à toutes les machines (SSH par clé, pare-feu nftables en refus par défaut, journaux centralisés) et un modèle cloud-init ;
- un module **OpenTofu / Terraform** pour notre hyperviseur avec des garde-fous : huit configurations dangereuses sont refusées avant même de toucher la machine, parce qu’elle est partagée. Testé de bout en bout sur une VM jetable : démarrage, connexion, second passage sans changement, destruction propre ;
- la publication d’un serveur web derrière **Cloudflare Tunnel**, sans aucun port ouvert en entrée, avec 22 tests de validation (21 passaient au premier essai, la cause du dernier a été trouvée) ;
- la configuration à la main de la VM de routage et de pare-feu, et son script de test ;
- le regroupement du code et de la documentation de l’équipe dans un seul dépôt, avec des contrôles **GitHub Actions** sur chaque demande de fusion et un seul script pour déployer, qui montre d’abord ce qui va changer ;
- un **coffre Ansible Vault** pour les 24 secrets générés par Ansible, qui étaient jusque-là dans des fichiers en clair ;
- l’espace client de démonstration (connexion, données séparées entre abonnés) et le déploiement de l’annuaire, des postes et du leurre ;
- les scripts de test en lecture seule : 90 contrôles, tous passés la veille de la soutenance ;
- une bonne part de la documentation (rapport, dossier d’architecture, LLD de 17 pages) et les règles de travail de l’équipe ;
- la relecture des documents de toute l’équipe à l’aide d’un graphe de connaissances : 24 contradictions relevées entre documents.

J’ai aussi proposé le découpage des plateformes que l’équipe a adopté par vote, et fait le lien avec la sous-équipe architecture et avec l’autre équipe pour partager les plages réseau.

```hcl
# Garde-fou : une VM ne peut pas utiliser une interface réservée à l'autre groupe
validation {
  condition     = alltrue([for n, v in var.vms : v.tap >= var.taps_autorises.min && v.tap <= var.taps_autorises.max])
  error_message = "Un tap de VM sort du bloc attribué à notre groupe."
}
```

## Où en est le projet

L’infrastructure tourne : dix-neuf machines virtuelles, sur deux plateformes reliées par un tunnel **WireGuard**. Ce que l’équipe a mis en place depuis novembre :

- **la supervision** : **Prometheus** interroge chaque machine toutes les 30 secondes et évalue 18 alertes ; **Grafana** affiche six voyants et une carte du réseau en direct ; une alerte grave ouvre toute seule un ticket GitHub ;
- **les déploiements** : un second workflow **GitHub Actions** crée ou détruit une machine virtuelle, avec des garde-fous avant chaque action ;
- **la sécurité au quotidien** : journaux centralisés et chiffrés, sauvegarde chaque nuit avec une restauration testée pour l’annuaire et la base, et un leurre qui déclenche une alerte dès qu’on le touche.

La supervision et le portail de création de machines ont surtout été montés par d’autres membres du pôle DevOps. J’y ai participé par la relecture, les tests et la documentation. Pour la suite : raccorder les postes au domaine, garder une copie des sauvegardes ailleurs et s’exercer à tout reconstruire.

## Ce que j’en retire

La découverte de l’infrastructure as code sur une vraie plateforme, partagée et contrainte, où une erreur touche les autres. Apprendre à défendre un choix face aux contraintes : la vue idéale prévoyait deux pare-feux, nous en avons gardé un par site, et il a fallu l’argumenter. Et des habitudes d’équipe à dix-sept : une seule source de vérité, celui qui fait ne valide pas son propre travail, et des tests qu’on peut relancer avant de dire « c’est fini ».
