---
titre: Booking platform for independent businesses
resume: "My freelance activity: a showcase website with online booking for tradespeople and small shops, three complete demos and a fourth one devoted to design and 3D."
type: freelance
annee: Since 2026
equipe: On my own
role: Design, development, deployment
duree: Since July 2026
techno: [Astro, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Cloudflare Workers, Google Calendar API, GSAP, Three.js, Blender, Playwright]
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
galeries:
  - id: univers
    titre: "Nine worlds"
    elements:
      - nom: "The hand"
        texte: "A jewellery house. The hand unfolds as you scroll, then presents six pieces."
        alt: "A white porcelain hand reaching towards another hand, on an ultramarine background."
        video: design/main
        affiche: ../../../assets/projets/plateforme-reservation/design/main.jpg
      - nom: "The watch"
        texte: "A watchmaker. The watch opens piece by piece, and you can put it back together."
        alt: "A watch with a pale dial and blue hands on a bottle-green background."
        video: design/montre
        affiche: ../../../assets/projets/plateforme-reservation/design/montre.jpg
      - nom: "The cave"
        texte: "A museum of prehistory. The mouse becomes a lamp: light skims the rock and reveals the paintings."
        alt: "A dark cave wall with a painted bison lit by a lamp."
        video: design/grotte
        affiche: ../../../assets/projets/plateforme-reservation/design/grotte.jpg
      - nom: "The ink"
        texte: "A marbled paper workshop. You pour the ink, comb it, then lift your sheet."
        alt: "A tray of blue, red and white inks combed into patterns."
        video: design/encre
        affiche: ../../../assets/projets/plateforme-reservation/design/encre.jpg
      - nom: "The model railway"
        texte: "A miniature railway line. You follow the train and set the time and the season."
        alt: "A model train crossing a waterside village."
        video: design/maquette
        affiche: ../../../assets/projets/plateforme-reservation/design/maquette.jpg
      - nom: "The book"
        texte: "A children’s bookshop. Paper-cut scenery rises from every page."
        alt: "An open pop-up book with paper-cut scenery standing up."
        video: design/livre
        affiche: ../../../assets/projets/plateforme-reservation/design/livre.jpg
      - nom: "The record"
        texte: "A music label. You lower the arm, then go down into the groove."
        alt: "A turntable seen from above on an orange background."
        video: design/disque
        affiche: ../../../assets/projets/plateforme-reservation/design/disque.jpg
      - nom: "The control desk"
        texte: "A button maker. Every control responds and changes the machine."
        alt: "A yellow control desk with a large red button, sliders and a lever."
        video: design/pupitre
        affiche: ../../../assets/projets/plateforme-reservation/design/pupitre.jpg
      - nom: "The type case"
        texte: "A letterpress printer. The letters gain depth, can be grabbed and make up a poster."
        alt: "A word in large white raised letters on a red background."
        video: design/casse
        affiche: ../../../assets/projets/plateforme-reservation/design/casse.jpg
  - id: etapes-3d
    titre: "The making of a hand, step by step"
    etapes: true
    elements:
      - nom: "Triangles"
        texte: "A 3D shape is a skin made of triangles. The more there are, the finer the shape and the heavier the work. This light version has 10,056, the full one 40,224."
        alt: "The hand drawn by its triangles, like a net."
        video: design/3d-triangles
        affiche: ../../../assets/projets/plateforme-reservation/design/3d-triangles.jpg
      - nom: "Skeleton"
        texte: "Twenty-six bones under the skin. Triangles are never moved one by one: a bone turns, and the skin follows. Each finger reacts like a spring, with the tip arriving last."
        alt: "The bones and joints of the hand, seen through transparent skin."
        video: design/3d-squelette
        affiche: ../../../assets/projets/plateforme-reservation/design/3d-squelette.jpg
      - nom: "Volume"
        texte: "The solid skin, without colour. This is where proportions and flaws are checked, before a fine material hides them."
        alt: "The solid hand, in plain grey."
        video: design/3d-volume
        affiche: ../../../assets/projets/plateforme-reservation/design/3d-volume.jpg
      - nom: "Material"
        texte: "This says how the surface reacts: smooth or rough, shiny or matt. The skin folds are not modelled: a relief image tricks the light."
        alt: "The hand in white porcelain, with folds, blue lines and red nails."
        video: design/3d-matiere
        affiche: ../../../assets/projets/plateforme-reservation/design/3d-matiere.jpg
      - nom: "Light"
        texte: "As in a photo studio: a main lamp, a back lamp and panels reflected in the glaze. The cast shadow places the hand in space."
        alt: "The porcelain hand under lights, with its shadow on an ultramarine background."
        video: design/3d-lumiere
        affiche: ../../../assets/projets/plateforme-reservation/design/3d-lumiere.jpg
schemas:
  - nom: design-demarche
    titre: "From the idea to going online"
    alt: "The goal and written rules go to the AI agents. Their pages are captured, tested, measured on my computer, then put online once I agree. A poor image or a slow page goes back to be fixed."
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

Many small independent businesses (repair technicians, garages, hairdressers) still take bookings over the phone, often with their hands full. I wanted to offer them a website that presents their business and takes bookings for them.

To show what I offer, I built three complete demos, each with a fictional trade, then a fourth one devoted to design. All the data shown here is made up.

## What I did

- **The simplest package** (a repair technician) has no customer accounts: booking requests go straight to the professional’s Google Calendar.
- **The second one** (a garage) relies on PostgreSQL with Supabase: customer accounts, customer area, dashboard, statistics, loyalty programme and messaging.
- **The most complete one** (a hair salon) shows what can be designed around a trade. It adds a team with roles, account moderation and a copy of each booking in Google Calendar.
- **The dashboard** has the same structure everywhere, dressed in the colours of each trade. It opens on the day: the time ruler, the next customer, the requests to confirm.
- **The design demo** sells nothing. It is a testing ground for 3D, motion and interface work.

<!-- media:sequences -->

## A demo about design

The goal: to show that a website can have a real identity, and not just do a job. I imagined a cabinet of curiosities. Each drawer opens a page on a different subject, with its own colours, lettering and material, and above all **a gesture of its own**: lighting up a cave wall, combing ink, taking a watch apart.

The nine businesses shown are fictional. Pick a world to see the clip, or [open the demo](https://reservation-platform.demonstration-pro.workers.dev/demo-design/) (in French) to try the gestures.

<!-- media:univers -->

Behind the effect there are interface rules: everything done with the mouse also works with the keyboard, text stays readable over the scenes, sound is off by default, and a visitor who asks for less motion gets a complete still version.

## Understanding 3D

I am not a 3D artist: I learned the basics with this project. What interests me is understanding how a scene works, so that I know what to ask for, can spot what is wrong and do not slow the page down. Here is the same hand, in the same movement, at five stages of its making.

<!-- media:etapes-3d -->

There are two ways of getting a shape here. Mechanical objects, like the watch, are built by code with Three.js. The hand starts from a free model, reworked by Python scripts in Blender, then exported for the web.

After that, the browser redraws the scene for every frame. At 60 frames per second, it has about 16 milliseconds to do everything. If the computer cannot keep up, the page lowers the resolution of the scene by itself:

```ts
// Simplified extract: 24 frames in a row, the three slowest left out
const average = samples
  .sort((a, b) => a - b)
  .slice(0, 21)
  .reduce((sum, ms) => sum + ms, 0) / 21;

// Above 20.5 ms per frame, draw slightly fewer pixels
if (average > 20.5 && step < RESOLUTIONS.length - 1) {
  lighten(RESOLUTIONS[++step]); // 1, then 0.8, then 0.6
}
```

## The approach, with AI

Throughout the project, I work with AI agents that I frame with context files, rules and tests. They wrote the code of this demo, and I would rather say so. My job was to know what I wanted, to put it into words, then to judge the result.

1. **The goal.** One idea and a single strong gesture per page, with a few websites as examples.
2. **Written rules.** A shared brief: what a page must contain, the effects to avoid, and a budget of 2.5 MB and 150,000 triangles per page.
3. **One agent per world.** Each one works in its own folder, without touching the others.
4. **Look, then fix.** Every page is captured, criticised and reworked several times, on desktop and on phone.
5. **Check.** Tests replay the gestures, then I measure smoothness on my own computer. Nothing goes online without my agreement.

<!-- media:design-demarche -->

## Making the pages smooth

A page can look good and be unpleasant to use. The first versions froze on arrival. Measuring showed why: the graphics card was preparing every material at once, in the middle of the animation. They are now prepared ahead of time, in small pieces.

| Freeze on arrival | Before | After |
| --- | --- | --- |
| The model railway | 2.9 s | 0.5 s |
| The record | 0.9 s | 0.1 s |
| The book | 0.7 s | 0.3 s |

Measured on 28 December 2026 on my computer, which has a recent graphics card. The rule I keep from it: measure, find the cause, fix one thing, measure again.

## Two customers, one slot

If two people book the same time at the same moment, checking in the interface is not enough. The database decides, with a constraint that prevents two active bookings of the same professional from overlapping:

```sql
ALTER TABLE public.appointments
  ADD CONSTRAINT appointments_no_overlap
  EXCLUDE USING gist (
    professional_id WITH =,
    tstzrange(start_time, end_time) WITH &&
  ) WHERE (status IN ('pending', 'confirmed'));
```

The second request is refused, and the customer picks another time.

<!-- media:reservation-parcours -->

## Security, layer by layer

The principle: never trust the browser. Hiding a button protects nothing if the database still answers.

- **In the database.** Every table has its access rules, row by row. A customer only reads their own bookings, an employee sees the schedule, the owner manages the rest. A visitor without an account only receives the hours already taken, with no names.
- **On the server.** Secret keys never reach the browser. Requests coming from another website are refused, incoming text is cleaned before it goes out by e-mail, and calendar entries are limited to prevent abuse.
- **In the browser.** The connection is always encrypted, and the pages cannot be displayed inside another website, a technique used to hijack clicks.
- **For people.** A customer can export or delete their data.

An example of a rule. It says that a signed-in customer can only write a message in their own name:

```sql
CREATE POLICY messages_insert_participant ON public.messages
  FOR INSERT TO authenticated
  WITH CHECK (sender = 'client' AND (SELECT auth.uid()) = client_id);
```

<!-- media:droits-lignes -->

In December 2026, I had all these rules reviewed, one by one. The database was then rebuilt from scratch on an empty server, to check that everything goes back in place in the right order.

## Keeping quality up as the site grows

- **440 Playwright tests** as of 29 December 2026: public pages, dashboards with a simulated database, booking, demo gestures and text contrast in both themes.
- **A guide for rebuilding.** The documentation explains how to redo the website for another trade: colours, database, order of work, checks.

## What is left to do

E-mail or SMS reminders and deposit payments are not developed yet. Moving and cancelling events in Google Calendar is tested with a simulated calendar, not yet with a real one. The smoothness of the design demo has not been measured on a real phone yet.

## What I took from it

Building a product from start to finish means thinking about what school projects leave out: the security of a real customer’s data, hosting costs, performance on a modest machine, and wording that speaks to the trade rather than to the developer. And working with AI taught me that a precise request, rules and checks matter more than how fast the code gets written.
