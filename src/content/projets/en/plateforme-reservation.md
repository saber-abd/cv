---
titre: Booking platform for independent businesses
resume: My freelance activity, a showcase website with online booking for tradespeople and small shops, presented through three complete demos.
type: freelance
annee: Since 2026
equipe: Two people, sole developer
role: Design, development, deployment
duree: Since July 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Three.js, Playwright]
ordre: 2
statut: en-cours
couverture: ../../../assets/projets/plateforme-reservation/aujourdhui.jpg
couvertureAlt: “Today” page of a fictional hair salon, with the day on a time ruler, the next customer in large type and a request to confirm.
film:
  nom: film
  affiche: ../../../assets/video/film.jpg
  legende: Opening of the presentation film, in French. The three close-ups are rendered by scripts, with Blender.
sequences:
  - nom: pont
    affiche: ../../../assets/video/pont.jpg
    legende: The garage. Hold the button, the car goes up, the wheel comes off and the quote writes itself.
  - nom: panne
    affiche: ../../../assets/video/panne.jpg
    legende: The repair technician. Name the fault, the part slides out and the price appears.
  - nom: ciseaux
    affiche: ../../../assets/video/ciseaux.jpg
    legende: The salon. One snip cuts the photo and moves on to the next step.
schemas:
  - nom: reservation-parcours
    titre: A booking, from the customer’s phone to the dashboard
    alt: The customer picks a time on the site, served by Cloudflare Workers. PostgreSQL saves the request and rejects overlaps, then the professional confirms or declines it from the dashboard. An email and a copy in Google Calendar go out afterwards.
  - nom: droits-lignes
    titre: Who can read and edit what
    alt: Owner, employee, demo account and customer all go through PostgreSQL row-level rules before reaching the data of one business.
visuels:
  - src: ../../../assets/projets/plateforme-reservation/essai.jpg
    alt: A phone shows that the booking is made and, next to it, the garage schedule displays the new 2 pm appointment.
    legende: The booking anyone can try on the home page. The visitor books on the left, the professional’s schedule fills up on the right.
  - src: ../../../assets/projets/plateforme-reservation/permissions.jpg
    alt: Permission table of the salon, listing what the admin, the employee and the demo account can do in each tab.
    legende: What each role can do, explained to the owner.
  - src: ../../../assets/projets/plateforme-reservation/statistiques.jpg
    alt: Three months of statistics for the fictional salon, with daily revenue as bars.
    legende: Statistics over a chosen period.
  - src: ../../../assets/projets/plateforme-reservation/espace-client.jpg
    alt: Customer area of the garage, with the next appointment to change or cancel and the history.
    legende: The customer area, where customers move or cancel their own appointments.
  - src: ../../../assets/projets/plateforme-reservation/theme-fonce.jpg
    alt: The garage dashboard in its dark theme.
    legende: The same dashboard in its dark theme.
lienExterne:
  libelle: See the live demos
  url: https://reservation-platform.demonstration-pro.workers.dev/
---

## Context

Many small independent businesses (repair technicians, garages, hairdressers) still take bookings over the phone, often with their hands full. I wanted to offer them a website that presents their business and takes bookings for them. There are two of us: I build the tool, my partner looks after client relations.

To show what we offer, I built three complete demos, each with a fictional trade. All the data shown here is made up.

## What I did

- **The simplest package** (a repair technician) has no customer accounts: booking requests go straight into the professional’s Google Calendar.
- **The second one** (a garage) runs on PostgreSQL with Supabase: customer accounts, a customer area, a dashboard, statistics, a loyalty programme and messaging.
- **The most complete one** (a salon) shows what can be designed around a trade. It adds a team with roles, account moderation and a copy of each booking in Google Calendar.
- **The dashboard** has the same structure everywhere, dressed in the colours of each trade. It opens on the day: the time ruler, the next customer, the requests to confirm.

I work with AI agents that I frame with context files, written rules and tests: it is also a training ground for that way of working.

## Two customers, one slot

If two people book the same time at the same moment, checking in the interface is not enough. The database decides, with a constraint that forbids two active appointments of the same professional from overlapping:

```sql
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_no_overlap
  EXCLUDE USING gist (
    professional_id WITH =,
    tstzrange(start_time, end_time) WITH &&
  ) WHERE (status IN ('pending', 'confirmed'));
```

The second request is rejected and the customer picks another time.

## Reviewing my own access rules

Permissions are enforced in the database, through row-level rules. In December 2026, a full review showed that my rules let too much through: any account could declare itself a professional, then read the customer records of a demo. A fifteenth migration closed that access, removed duplicate rules and withdrew rights nobody needed. I then checked that the same attempt was refused.

I took a habit from it: when two rules exist for the same action, PostgreSQL applies the more permissive one.

## Keeping quality up as the site grows

- **295 Playwright tests** as of 26 December 2026: public pages, dashboards with a simulated database, booking, the gestures of each demo and text contrast in both themes.
- **Animations that are measured.** The home page had dropped to 3 or 4 frames per second on a machine without a graphics card. I replaced a 3D scene with CSS and removed the effects that redrew the whole page: at least 46 frames per second afterwards.
- **3D only when it means something**: never on phones, never when the visitor asks for less motion. A still image takes its place.

## What is left to do

Email or text reminders and deposit payments are not developed yet. Moving and cancelling events in Google Calendar is tested with a simulated calendar, not with a real one yet.

## What I took from it

Building a product end to end makes you think about what school projects let you skip: the security of a real client’s data, hosting costs, performance on a modest machine, and copy that speaks to the trade rather than to the developer. It is also where I learnt the most about web animation, which this very site relies on.
