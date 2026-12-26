# Caravela Beach Resort: "No building taller than its trees"

An unpaid, independent website concept for Caravela Beach Resort, Varca, Goa. It is not the hotel's website and is set to stay out of search engines.

## Story
The founders kept every building lower than the 300 trees on the site. The whole page is one long drawn elevation, from the portico through the atrium, rooms, pool, tables and lawns to the sea. A dashed line at tree height runs along it. Trees cross it. Nothing built does, and that includes the text and the photographs.

- **Wide screens:** scrolling moves you sideways. The bottom ruler, arrow keys, sideways trackpad swipes and dragging the drawing also work.
- **Phones and portrait tablets:** a vertical walk through the same places, with the tree line down the left edge and the ruler under the thumb.
- **Add a floor:** press the button, or pull the roof up with a mouse. An extra storey appears, the dome bends the tree line, and the line sends it back down.
- **Rooms:** pick a room to change the photograph in the arched window.
- Without JavaScript the drawing becomes a plain sideways-scrolling strip (a normal page on phones). Reduced-motion settings remove the gliding, line drawing and roof animation.

## Run
`npm start`, or serve `public/` with any static file server.

## Deploy
Upload the contents of `public/`. There is no build step and every URL is relative.

## Change the drawing
The SVG inside `public/index.html` is written by `drawing/elevation.mjs`, between the `<!--svg:...-->` markers. Edit that file and run `node drawing/elevation.mjs`. Do not edit the SVG by hand.

## Provenance
- Facts come from https://www.caravelabeachresortgoa.com/. Its About page says 196 rooms and villas, another page says 198; this page uses 196. Hours and the mid-October to May season for Beach Hut, Castaways and Sunset Bar are from its dining page, checked 26 December 2026.
- Drawings are original and illustrative. They are based on the hotel's published photographs and are not a survey. The sailing ship is a play on the name.
- Photographs belong to the hotel: see `PHOTO_SOURCES.md`.
- Fonts: Young Serif and Instrument Sans, SIL Open Font License, self-hosted.
