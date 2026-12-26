# Nine, between the hills and the sea

An independent design proposal for The LaLiT Golf & Spa Resort Goa. It is not the hotel's official website, which is https://www.thelalit.com/the-lalit-goa/

## Story
The resort lies between the Sahyadri hills, the Talpone River and the Arabian Sea, with a nine-hole links course through it. The page is a round of nine stops on one drawn map. The map stays pinned while the camera follows a dotted path from stop to stop. A scorecard at the end fills in as stops are seen. The stops are a storytelling device, not the holes of the golf course.

## Run
`npm start`, or serve the `public/` folder with any static server.

## Deploy
Upload `public/` as it is. There is no build step and all URLs are relative. `robots.txt` and a meta tag keep the proposal out of search engines.

## Files
- `public/index.html`: content, with the map inline as SVG
- `public/style.css`, `public/app.js`: styling, camera, scorecard, suite comparison
- `tools/draw-map.mjs`: redraws the map into `index.html`. Only needed to change the drawing.

## Provenance
Facts come from the hotel's official website. The map was drawn for this proposal using the hotel's aerial photograph as a guide. It is illustrative and not to scale. Photographs belong to the hotel; see `PHOTO_SOURCES.md`. Permission is needed before any public launch. Fonts are Vollkorn and Cabin (SIL Open Font License), self-hosted from Fontsource.
