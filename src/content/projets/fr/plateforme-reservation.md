---
titre: Plateforme de réservation pour indépendants
resume: Mon activité freelance, un site vitrine avec prise de rendez-vous en ligne pour les artisans et commerces, décliné en trois formules de démonstration.
type: freelance
annee: Depuis 2026
equipe: Seul au développement
role: Conception, développement, mise en ligne
duree: Depuis juillet 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Playwright]
ordre: 2
statut: en-cours
couverture: ../../../assets/projets/plateforme-reservation/dashboard.png
couvertureAlt: Tableau de bord d’un garage fictif, avec le prochain rendez-vous en grand, les rendez-vous de la semaine et le chiffre d’affaires.
visuels:
  - src: ../../../assets/projets/plateforme-reservation/standard.png
    alt: Démo d’un dépanneur informatique, accueil clair avec une photo de carte électronique.
    legende: La formule la plus simple, pour un dépanneur informatique, sans base de données.
  - src: ../../../assets/projets/plateforme-reservation/premium.png
    alt: Démo d’un garage automobile, accueil sombre avec un grand titre rouge et blanc.
    legende: Un garage, avec espace client et tableau de bord.
  - src: ../../../assets/projets/plateforme-reservation/diamant.png
    alt: Démo d’un salon de coiffure, accueil éditorial aux tons ivoire et terre cuite.
    legende: Un salon de coiffure, avec rôles d’équipe et messagerie.
lienExterne:
  libelle: Voir les démos en ligne
  url: https://reservation-platform.demonstration-pro.workers.dev/
---

## Contexte

Beaucoup de petits indépendants (dépanneurs, garages, coiffeurs) prennent encore leurs rendez-vous au téléphone. J’ai voulu leur proposer un site qui présente leur activité et prend les rendez-vous à leur place, à un coût d’hébergement proche de zéro. Pour montrer ce que je propose, j’ai construit trois démonstrations complètes, une par formule, chacune avec un métier fictif.

## Ce que j’ai fait

Tout, du schéma de la base à la mise en ligne :

- **la formule la plus simple** fonctionne sans base de données : le contenu est dans un fichier de configuration et les rendez-vous arrivent directement dans l’agenda Google du professionnel ;
- **les deux autres** reposent sur PostgreSQL (Supabase) : comptes clients, espace client, tableau de bord pour le professionnel, programme de fidélité, messagerie entre le client et le professionnel ;
- **la plus complète** ajoute des rôles d’équipe (administrateur, employé, compte de démonstration en lecture seule), avec des droits appliqués côté base par des règles de sécurité au niveau des lignes, et non seulement dans l’interface ;
- le site est servi par Cloudflare Workers, les e-mails partent par EmailJS, et une suite de **167 tests Playwright** vérifie les pages et les tableaux de bord avant chaque mise en ligne.

Je travaille avec des agents IA que je cadre par des fichiers de contexte, des règles écrites et ces tests : c’est aussi un terrain d’entraînement pour cette façon de travailler.

## Ce que j’en retire

Construire un produit de bout en bout oblige à penser à ce qu’on oublie en projet d’école : la sécurité des données d’un vrai client, les coûts d’hébergement, la performance sur une machine modeste, et des textes qui parlent au métier plutôt qu’au développeur. C’est aussi là que j’ai appris le plus sur l’animation web, qui sert ce site-ci.
