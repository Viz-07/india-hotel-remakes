# White till six

An independent design proposal for The Zuri White Sands, Goa Resort & Casino. It is not the hotel's website and was not commissioned by it. Official site: https://www.thezurihotels.com/beach-resorts-in-goa

## The idea

One address, two hotels: white sand by day, a casino floor after dark. The page is one day. Scrolling moves a giant clock from 6:00 am to 2:00 am and the light over a drawn beach changes with it. At six in the evening the sand stops being white. At half past, every lamp and every word changes over in the same minute.

The hour dial is the navigation. Drag it, click it, or focus it and use the arrow keys, Page Up/Down, Home and End. On a phone it becomes a large wheel under the thumb. The page also offers to jump to the current time in Goa.

## Run it

    npm start

or serve `public/` with any static server. There is no build step and no dependency.

## Deploy it

Upload the contents of `public/` to any static host. On Vercel or Netlify: no framework, no build command, output directory `public`. All URLs are relative, so a sub-folder works. Search engines are told not to index it (`robots.txt` and a meta tag). Keep that until the hotel has agreed to anything.

## How it is made

- `public/light.js`: the colours of the day. Twelve hand-set skies mixed in OKLab. Text colours are worked out from the surface behind them: 4.5:1 or better for text, 3:1 or better for the giant numerals, at every minute.
- `public/app.js`: scroll to time, the drawing, the dial, the room picker.
- `public/style.css`: layout for desktop, short laptop, upright tablet and phone.
- Without JavaScript the page is a plain readable document. With reduced motion the scene follows the scroll directly, with no easing or fades.

## Provenance

- Facts come from the hotel's website and its 2026 brochure. The hours on the clock are a suggested day, and the page says so. The only opening times stated are the hotel's own: Blue Lagoon from 11am, Waterfall Cafe 24 hours (brochure).
- Photographs belong to the hotel. See `PHOTO_SOURCES.md`. Get permission before any public launch.
- The hotel publishes no casino photograph, so the wheel is a drawing and is captioned as one. Nothing on the page can be played.
- Fonts: Bricolage Grotesque (cut to its 96pt optical size) and Onest, both SIL Open Font License, self-hosted.
