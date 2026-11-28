---
titre: Booking platform for independent businesses
resume: My freelance activity, a showcase website with online booking for tradespeople and small shops, offered as three demo packages.
type: freelance
annee: Since 2026
equipe: Sole developer
role: Design, development, deployment
duree: Since July 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Playwright]
ordre: 2
statut: en-cours
couverture: ../../../assets/projets/plateforme-reservation/dashboard.png
couvertureAlt: Dashboard of a fictional garage, showing the next appointment in large type, the week’s bookings and revenue.
visuels:
  - src: ../../../assets/projets/plateforme-reservation/standard.png
    alt: Demo for a computer repair technician, a light home page with a photo of a circuit board.
    legende: The simplest package, for a computer repair technician, with no database.
  - src: ../../../assets/projets/plateforme-reservation/premium.png
    alt: Demo for a car garage, a dark home page with a large red and white headline.
    legende: A garage, with a customer area and a dashboard.
  - src: ../../../assets/projets/plateforme-reservation/diamant.png
    alt: Demo for a hair salon, an editorial home page in ivory and terracotta tones.
    legende: A hair salon, with team roles and messaging.
lienExterne:
  libelle: See the live demos
  url: https://reservation-platform.demonstration-pro.workers.dev/
---

## Context

Many small independent businesses (repair technicians, garages, hairdressers) still take bookings over the phone. I wanted to offer them a website that presents their business and takes bookings for them, with hosting costs close to zero. To show what I offer, I built three complete demos, one per package, each with a fictional trade.

## What I did

Everything, from the database schema to deployment:

- **the simplest package** runs without a database: content lives in a configuration file and bookings go straight into the professional’s Google Calendar;
- **the other two** run on PostgreSQL (Supabase): customer accounts, a customer area, a dashboard for the professional, a loyalty programme, messaging between customer and professional;
- **the most complete one** adds team roles (admin, employee, read-only demo account), with permissions enforced in the database through row-level security rules, not just in the interface;
- the site is served by Cloudflare Workers, emails go out through EmailJS, and a suite of **167 Playwright tests** checks pages and dashboards before every release.

I work with AI agents that I frame with context files, written rules and those tests: it is also a training ground for that way of working.

## What I took from it

Building a product end to end makes you think about what school projects let you skip: the security of a real client’s data, hosting costs, performance on a modest machine, and copy that speaks to the trade rather than to the developer. It is also where I learnt the most about web animation, which this very site relies on.
