# Brief: redesign the 4 newer hotel sites

Sites: `caravela-concept`, `bogmallo-concept`, `lalit-concept`, `zuri-concept`.
The owner finds them poor-looking and too alike. Read `AGENTS.md` and
`india-hotel-market-audit/` before starting. Work without asking questions.

## 1. Four distinct stories
- Before coding, write a one-page direction for each hotel in `design/directions/`.
- Each tells a different story, based on verifiable facts about that hotel.
- No two may share a hero type, page structure, navigation, type pairing,
  palette or motion style. Rebuild the layouts; do not just recolour them.

## 2. Original photos
- Use photos from each hotel's own official website. Save optimised copies in
  the repo and record each source URL in a `PHOTO_SOURCES.md` per site.
- Do not hotlink, use photos of other hotels, or invent facts, reviews or prices.
- If a hotel's website is blocked or unreachable, say so in the pull request.
  Do not substitute stock photos without labelling them.

## 3. Remove Lovable
- Remove all Lovable logos, badges, favicons, meta tags, packages and text from
  the 4 sites above and from `resortrio`, `mangovilla`, `idealbeach`, `kaldan`.
- Look at the image files and built output too, not just source text.

## 4. Verify
- Build every site. Take desktop and mobile screenshots and compare the 4 side
  by side. Redo any that still look related.
- Fix broken images, horizontal overflow and console errors.

## 5. Deliver
- Work on a branch. Commit and push after each site, so progress is never lost.
- Finish with a pull request containing screenshots, what was verified, and
  anything that could not be finished.
