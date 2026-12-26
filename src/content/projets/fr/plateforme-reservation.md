---
titre: Plateforme de réservation pour indépendants
resume: Mon activité freelance, un site vitrine avec prise de rendez-vous en ligne pour les artisans et commerces, montré par trois démonstrations complètes.
type: freelance
annee: Depuis 2026
equipe: À deux, seul au développement
role: Conception, développement, mise en ligne
duree: Depuis juillet 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Three.js, Playwright]
ordre: 2
statut: en-cours
couverture: ../../../assets/projets/plateforme-reservation/aujourdhui.jpg
couvertureAlt: Page « Aujourd’hui » d’un salon de coiffure fictif, avec la journée sur une règle horaire, le prochain client en grand et une demande à confirmer.
film:
  nom: film
  affiche: ../../../assets/video/film.jpg
  legende: Début du film de présentation. Les trois gros plans sont calculés par des scripts, avec Blender.
sequences:
  - nom: pont
    affiche: ../../../assets/video/pont.jpg
    legende: Le garage. On maintient le bouton, la voiture monte, la roue se dépose et le devis s’écrit.
  - nom: panne
    affiche: ../../../assets/video/panne.jpg
    legende: Le dépanneur. On dit la panne, la pièce sort et le prix s’affiche.
  - nom: ciseaux
    affiche: ../../../assets/video/ciseaux.jpg
    legende: Le salon. Un coup de ciseaux coupe la photo et passe à l’étape suivante.
schemas:
  - nom: reservation-parcours
    titre: Une réservation, du téléphone du client au tableau de bord
    alt: Le client choisit une heure sur le site, servi par Cloudflare Workers. PostgreSQL enregistre la demande et refuse les doublons, puis le professionnel la confirme ou la refuse depuis son tableau de bord. Un e-mail et une copie dans Google Agenda partent ensuite.
  - nom: droits-lignes
    titre: Qui peut lire et modifier quoi
    alt: Gérant, employé, compte de démonstration et client passent tous par les règles au niveau des lignes de PostgreSQL avant d’atteindre les données d’un établissement.
visuels:
  - src: ../../../assets/projets/plateforme-reservation/essai.jpg
    alt: Un téléphone affiche « C’est réservé » et, à côté, le planning du garage montre le nouveau rendez-vous de 14 h.
    legende: La réservation à essayer sur l’accueil. Le visiteur réserve à gauche, le planning du professionnel se remplit à droite.
  - src: ../../../assets/projets/plateforme-reservation/permissions.jpg
    alt: Tableau des permissions du salon, avec les droits de l’administrateur, de l’employé et du compte de démonstration pour chaque onglet.
    legende: Les droits de chaque rôle, expliqués au gérant.
  - src: ../../../assets/projets/plateforme-reservation/statistiques.jpg
    alt: Statistiques du salon fictif sur trois mois, avec le chiffre d’affaires par jour en barres.
    legende: Les statistiques sur une période choisie.
  - src: ../../../assets/projets/plateforme-reservation/espace-client.jpg
    alt: Espace client du garage, avec le prochain rendez-vous à modifier ou annuler et l’historique.
    legende: L’espace du client, qui déplace ou annule lui-même son rendez-vous.
  - src: ../../../assets/projets/plateforme-reservation/theme-fonce.jpg
    alt: Tableau de bord du garage en thème foncé.
    legende: Le même tableau de bord en thème foncé.
lienExterne:
  libelle: Voir les démos en ligne
  url: https://reservation-platform.demonstration-pro.workers.dev/
---

## Contexte

Beaucoup de petits indépendants (dépanneurs, garages, coiffeurs) prennent encore leurs rendez-vous au téléphone, souvent les mains prises. J’ai voulu leur proposer un site qui présente leur activité et prend les rendez-vous à leur place. Nous sommes deux : je construis l’outil, mon binôme s’occupe de la relation avec les clients.

Pour montrer ce que nous proposons, j’ai construit trois démonstrations complètes, chacune avec un métier fictif. Toutes les données visibles ici sont inventées.

## Ce que j’ai fait

- **La formule la plus simple** (un dépanneur) n’a pas de comptes clients : les demandes de rendez-vous arrivent directement dans l’agenda Google du professionnel.
- **La deuxième** (un garage) repose sur PostgreSQL avec Supabase : comptes clients, espace client, tableau de bord, statistiques, programme de fidélité et messagerie.
- **La plus complète** (un salon) montre ce qu’on peut dessiner autour d’un métier. Elle ajoute une équipe avec des rôles, la modération des comptes et la copie des rendez-vous dans Google Agenda.
- **Le tableau de bord** a la même structure partout, habillée aux couleurs de chaque métier. Il s’ouvre sur la journée : la règle horaire, le prochain client, les demandes à confirmer.

Je travaille avec des agents IA que je cadre par des fichiers de contexte, des règles écrites et des tests : c’est aussi un terrain d’entraînement pour cette façon de travailler.

## Deux clients, un seul créneau

Si deux personnes réservent la même heure au même moment, vérifier dans l’interface ne suffit pas. C’est la base qui tranche, avec une contrainte qui interdit à deux rendez-vous actifs d’un même professionnel de se chevaucher :

```sql
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_no_overlap
  EXCLUDE USING gist (
    professional_id WITH =,
    tstzrange(start_time, end_time) WITH &&
  ) WHERE (status IN ('pending', 'confirmed'));
```

La seconde demande est refusée, et le client choisit une autre heure.

## Relire mes propres règles d’accès

Les droits sont appliqués dans la base, par des règles au niveau des lignes. En décembre 2026, une relecture complète a montré que mes règles laissaient passer trop de choses : un compte quelconque pouvait se déclarer professionnel, puis lire les fiches des clients d’une démonstration. Une quinzième migration a fermé cet accès, supprimé les règles en double et retiré des droits inutiles. J’ai contrôlé ensuite que la même tentative était bien refusée.

J’en garde un réflexe : quand deux règles existent pour la même action, PostgreSQL retient la plus permissive.

## Tenir la qualité quand le site grossit

- **295 tests Playwright** au 26 décembre 2026 : pages publiques, tableaux de bord avec une base simulée, réservation, gestes des démos et contraste des textes dans les deux thèmes.
- **Des animations mesurées.** L’accueil était tombé à 3 ou 4 images par seconde sur une machine sans carte graphique. J’ai remplacé une scène 3D par du CSS et retiré les effets qui redessinaient toute la page : au moins 46 images par seconde ensuite.
- **La 3D seulement quand elle a un sens** : jamais sur téléphone, jamais si le visiteur demande moins de mouvement. Une image fixe la remplace.

## Ce qui reste à faire

Les rappels par e-mail ou SMS et le paiement d’un acompte ne sont pas encore développés. Le déplacement et l’annulation dans Google Agenda sont testés avec un agenda simulé, pas encore avec un vrai.

## Ce que j’en retire

Construire un produit de bout en bout oblige à penser à ce qu’on oublie en projet d’école : la sécurité des données d’un vrai client, les coûts d’hébergement, la performance sur une machine modeste, et des textes qui parlent au métier plutôt qu’au développeur. C’est aussi là que j’ai appris le plus sur l’animation web, qui sert ce site-ci.
