# Brief: completely transform 4 hotel sites

In scope: `caravela-concept`, `bogmallo-concept`, `lalit-concept`, `zuri-concept`.
Finished, do not modify: `kaldan`, `resortrio`, `mangovilla`, `idealbeach`,
and everything else in this repo. You may read them for the quality bar.

The owner finds the 4 sites poor-looking and too alike. Each must tell its own
story. Read `AGENTS.md` and `india-hotel-market-audit/` before starting.
Work without asking questions and do not stop until all 4 are transformed.

## 0. Preflight, before any design work
- Create branch `claude/hotel-redesign` from `origin/cloud-redesign`, add
  `design/directions/STATUS.md`, commit and push. If the push fails, report
  the exact error and stop, because unsaved work would be lost.
- Test whether each hotel's official website is reachable. Record the results
  in STATUS.md. If blocked, continue using the audits and web search, and say so.

## 1. Four distinct stories
- Study each hotel's official website for its character, setting, history and
  offering. Take inspiration; do not copy its text or layout.
- Write a one-page direction per hotel in `design/directions/` before coding:
  story, facts it rests on (with sources), structure, type, palette, motion.
- No two sites may share a hero type, page structure, navigation, type pairing,
  palette, motion style or signature interaction. Compare the 4 directions and
  fix any overlap before coding.
- Rebuild the layouts and components. Recolouring the existing pages is a fail.

## 2. Images and facts
- Photos from the original websites are optional, not required. If any are
  used, take them only from that hotel's official site, store them locally and
  list source URLs in that site's `PHOTO_SOURCES.md`.
- Never present a photo of another place as this hotel. Illustration, maps,
  typography and texture are good alternatives. Every image must load.
- Do not invent facts, reviews, awards or prices.

## 3. Remove Lovable from these 4 sites
- Remove all logos, badges, favicons, meta tags, packages and text. Look at the
  image files and built output too, not just source text.

## 4. Verify each site
- Build it, including the committed `public/` output if that is what it deploys.
- Take desktop and mobile screenshots and actually look at them. Fix broken
  images, overflow, unreadable text, console errors and dead links.
- Respect `prefers-reduced-motion`; keep keyboard access working.
- After all 4, compare screenshots side by side. Redo any that look related.

## 5. Deliver
- Commit and push after each site, and update STATUS.md each time.
- Finish with a pull request into `main` (do not merge it): screenshots, what
  was verified, and anything unfinished. If a PR cannot be opened, leave the
  branch pushed and put that summary in STATUS.md.
