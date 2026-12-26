# Redesign handoff (stopped 26 December 2026)

Nothing from this redesign is committed, pushed or deployed. It exists only as uncommitted changes on branch `cloud-redesign` on this laptop. The live Render sites still show the old versions.

## Where each site stands

| Site | Folder | State |
| --- | --- | --- |
| Bogmallo | `websites/bogmallo` | Design finished and checked |
| Caravela | `websites/caravela` | Design finished and checked. `film/sunset.mp4` was re-cut afterwards to remove a fade; not looked at since |
| LaLiT Goa | `websites/lalit-goa` | Design finished and checked |
| Zuri | `websites/zuri-goa` | Rebuilt: day-into-night home and 18 inner pages. Checked on desktop, phone, menu and reduced motion |
| Ideal Beach | `websites/idealbeach` | Rebuilt: pages for 5 rooms, 4 resort places, 3 events. Checked, but the last scroll fix is not rebuilt or tested |
| Resort Rio | `websites/resortrio` | Rebuilt around arches: pages for 13 rooms, 4 restaurants, spa, pool, weddings, Rio World. Builds with no type errors. Phone reviewed once, desktop screenshots never reviewed |
| Mango Villa | `websites/mangovilla` | Not started |
| Kaldan | `websites/kaldan` | Label change not started (no redesign wanted) |

## What you asked for

- Hotel first, then beautiful visuals. Photos lead to that topic's own page, with a transition.
- Real photos only, never generated ones.
- The exact line "Independent design proposal. Not the official website." in the footer of all 8 sites, and nowhere else.
- The design principles are suggestions. Each site should feel different.

## Next steps

### 1. Ideal Beach
- Run `npm run build` in its folder. Check that the page no longer jumps to the top while loading, and that Back on a phone returns to the photo you opened.
- The 4 generated images are out of the site. `src/assets` is now empty.

### 2. Resort Rio
- Review the home page and inner pages on desktop, then test a photo link and Back. The last test read the position as 0, probably because it ran before the page finished loading.
- Phone fixes seen: a dark strip behind the header when the menu is open; the Rio World arch is too narrow and its text sits over the photo.
- Check or remove lines I wrote without a source: "a lift home that takes two minutes", "seven villas", "Take off your shoes", "every bowl refilled".
- Some room types share a photo, as they do on the hotel's own site.

### 3. Mango Villa
- Add a page for each of the 4 rooms, and one for the food. Make the room and food photos link to them. Original photos are in `assets/img-src`.
- `dining-thali-1600` does not obviously match any original in `assets/img-src`. Check whether it is generated, and replace it if so.
- Remove `.concept-strip` from `index.html` and `assets/css/theme-mango-villa.css`. Replace the "Independent design concept" footer sentence with the exact line.

### 4. Kaldan
- Remove `.concept-strip` from `render.mjs` and `src/styles/index.css`, and the header offset that goes with it.
- In `render.mjs`, put the exact line in the footer and remove the "concept website" wording from the reservation dialog. Then run its tests.

### 5. All sites
- Search every site for leftover "concept", "proposal", "unofficial" and "not the official" wording outside the footer.
- Update `README.md`, `PHOTO_SOURCES.md` and the "concept" parts of `MARKET_AUDIT` where they describe the old designs. The Ideal temple photos are from Wikimedia Commons; their credits on the Mahabalipuram page must stay.

### 6. Publish
1. Commit in this repo.
2. Copy each `websites/<name>` into its own `VibezCoder` repo (removing deleted files too), commit and push `main`, no force. Repo names match the folders, except `idealbeach` goes to `idealresort`.
3. Deploy on Render with `RENDER_API_KEY` from `.env`; never print the key. Kaldan deploys on push. Ideal, Rio and Mango need a deploy triggered. The four Goa sites are untested, so check and trigger if needed.
4. Check all 8 live addresses.

| Render service | ID |
| --- | --- |
| bogmallo-resort | srv-dcje1ol9el5s739a2jgg |
| caravela-resort | srv-dcje1oks728c73826g3g |
| zuri-goa-resort | srv-dcje1ol9el5s739a2jfg |
| lalit-goa-resort | srv-dcje1ok0916s73af3nhg |
| ideal-resort | srv-dc1g2pl6e07s73d9c7ag |
| resort-rio | srv-dc1g2ot9fdbs73aoji20 |
| mango-villa | srv-dc1g2kifngtc73fifh30 |
| kaldan-samudhra | srv-dbosn6m7bikc73a60jmg |

## How the sites are built

- **Bogmallo, Caravela, LaLiT, Zuri:** plain HTML in `public/`. Inner pages come from `tools/content.py`; run `python tools/build.py` in the site folder after editing it.
- **Ideal Beach, Resort Rio:** page content is in `src/lib/places.ts`, scrolling in `src/lib/motion.ts`, photos in `public/photos`. Do not edit `src/routeTree.gen.ts`.
- **Shared files and test tools:** `docs/design/kit` and `docs/design/site-check` (`shot.mjs` takes screenshots, `door.mjs` tests a photo link and Back).
- **Old files I replaced** in Ideal and Rio can be restored from git history.
