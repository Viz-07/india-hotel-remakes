# Shared rules for the four Goa concepts

Goal: a cold visitor (the hotel's owner or GM) opens the link on a phone and
within five seconds thinks "this could only be about MY hotel".

The previous versions failed: one template recoloured four times, every image
and font 404, scripts crashing, another hotel's rooms, invented reviews.
Do not reuse their code, copy, palettes or audit "visual identity" tables.

## Differences are assigned, not chosen
| | Caravela | Bogmallo | LaLiT Goa | Zuri |
|---|---|---|---|---|
| Story | A building that bows to its trees | Your holiday starts on landing | Nine stops between hills, river, sea | One day, from white sand to night |
| Hero | Drawn architectural elevation | Split-flap arrivals board | Illustrated map | Giant clock over a drawn sky |
| Structure | Sideways walk to the sea | Timetable rows that open | Map pinned, scorecard moves | One fixed stage, scroll = time |
| Navigation | Distance ruler, bottom | Board rows are the menu | Hole numbers 1-9, side | Hour dial |
| Palette | Tile blue, lime white, laterite | Signal yellow, black, sea | Bottle green, chalk, flag red | Shifts white to ink with the hour |
| Type | Young Serif + Instrument Sans | B612 + B612 Mono | Vollkorn + Cabin | Bricolage Grotesque + Onest |
| Motion | Lateral travel, line drawing | Mechanical flips, hard cuts | Camera pan along a path | Colour and light only |
Do not drift toward a neighbour's column.

## Build
- Static, no framework and no build step. `public/` holds index.html,
  style.css, app.js, images/, fonts/, robots.txt, favicon.svg. It must work
  when `public/` is served by any static host, with relative URLs.
- Vanilla JS. No CDN requests at runtime. Self-host latin woff2 fonts (get from
  https://cdn.jsdelivr.net/fontsource/fonts/<id>@latest/latin-<weight>-normal.woff2).
- Photos: WebP, at most about 1600px wide, sensible quality, width/height set,
  lazy below the fold. Never show one much larger than its real pixels.
  Page weight under 3 MB, first view under 700 KB.
- Hover transforms go on an inner element, never on one that scroll animates.
- Content readable without JS and under prefers-reduced-motion. Real buttons
  and links, visible focus, AA contrast, one h1, landmarks, alt text.
- Mobile is designed, not collapsed: most owners open links on a phone.

## Honesty
- Use only facts in your brief. No invented reviews, prices, awards, distances,
  opening dates or quotes. Drawings are labelled illustrative where they could
  be read as a survey or plan.
- First screen carries a small, readable line: "Independent design proposal.
  Not the official website of <hotel>." Footer repeats it with a link to the
  official site. `<meta name="robots" content="noindex, nofollow">`, and
  robots.txt disallows all.
- No forms and no collection of guest data. Booking and contact actions go to
  the hotel's own site, phone or email. Do not use the hotel's logo file; set
  the name in type.

## Copy
Short, specific, plain. Say the fact, not the feeling. Banned: nestled,
unforgettable, oasis, paradise, elevate, curated, "where X meets Y",
"not just X", "a world away", em dashes, rhetorical triples.
No eyebrow label above every heading, no 01/02/03 numbering unless it is the
real structure (LaLiT's holes are), no identical card grids, no pill badges,
no gradients behind text, no fade-up on every section.

## Deliver in the site folder
`public/`, `README.md` (what it is, story, how to run, how to deploy as a
static site, provenance), `PHOTO_SOURCES.md` (file to source URL),
`package.json` with only a `start` script using `npx --yes serve public`.

## Check before finishing
`docs/design/site-check/static.mjs PORT=dir` serves a folder;
`docs/design/site-check/shot.mjs OUT URL W H scrollCsv settleMs` screenshots and
reports console errors, 4xx, broken images and overflow (env RM=1 for reduced
motion, JS='expr' to run an expression first). Look at the images at 1440x900,
390x844 and one short laptop size (1280x640). Fix, then look again. Use the
interactive parts as a visitor would. Stop only the server you started.
