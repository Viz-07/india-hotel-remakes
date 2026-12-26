# Bogmallo Beach Resort — Website Audit & Redesign Plan

**Property:** Bogmallo Beach Resort, Bogmalo, South Goa  
**Website:** bogmallobeachresort.com  
**Google Maps:** 4.1 ★ · 13,910 reviews · 5-star  
**Price band (Dec 12–13):** ₹13.0K  
**Parent:** Trade Wings Hotel Management (independent Indian management company)  
**Platform:** RUBIQ (footer credit)

---

## 1. Current State Assessment

### What works
- Clean information architecture — all major sections in nav (Rooms, Weddings, Conferences, Dining, Facilities, Offers, Events, Gallery)
- Largest review base of the 4 independents (13,910 reviews) — strong social proof
- Holiday content visible — "Santa's Workshop", "Christmas Family Carnival", "New Year's Eve: Countdown Carnival" in Unique Experiences
- Room detail pages with video (WATCH VIDEO on each room type)
- Offers section with "Special Discount on all rooms"
- Direct email and phone prominent in header
- "VIEW BROCHURE" PDF download option

### What's missing / weak
- **No cinematic hero** — hero video exists but plays like a standard background, not a story. No headline, no narrative hook.
- **Hero video competes with booking widget** — booking form sits directly below/over the video without story context.
- **Room presentation is spec-sheet driven** — each room shows M2, guest count, bed count first. Feels like a timeshare brochure, not a luxury stay.
- **No animations** — zero scroll reveals, no image expansion, no parallax, no refined transitions. Static and dated.
- **Thin copy** — "An Exclusive Beachfront Paradise" heading but body text is functional, not evocative.
- **13,910 reviews not leveraged** — reviews carousel exists but not surfaced as a storytelling asset on the homepage.
- **Christmas content buried** — holiday events in "Unique Experiences" carousel low on page, not prominent during peak season.
- **Generic corporate footer** — investor relations, privacy, terms dominate; guest experience secondary.
- **No distinct brand voice** — reads like a commodity airport-adjacent 5-star, not a beachfront paradise near Dabolim.

---

## 2. Story Concept: "Where the Runway Meets the Arabian Sea"

**Positioning:** Bogmallo is one of the few 5-star resorts near Dabolim airport — close enough for a quick transfer, far enough to feel like an escape. The story is *transition*: from the noise of travel and the runway, to the silence of the Arabian Sea and coconut groves. It's the resort you check into the moment your plane lands.

**Narrative arc (homepage scroll):**
1. **The Arrival** — Cinematic hero: plane landing/takeoff silhouette against Goan sunset, transitioning to resort beachfront. "From runway to retreat."
2. **The Escape** — Scroll reveals the cove, the private beach, the distance from airport noise. "Seven minutes from the runway. A world away."
3. **The Stay** — Rooms as experiences: sea-facing, hill-side, chalets. Each with mood, not just metrics.
4. **The Table** — Restaurants and cafes as destination dining.
5. **The Celebration** — Weddings, conferences, events on the beach.
6. **The Season** — Christmas, New Year's Eve — front and center during holiday window.
7. **The Invitation** — Direct booking + enquiry.

---

## 3. Distinct Visual Identity

| Element | Direction |
|---------|-----------|
| **Primary palette** | Runway charcoal `#2B2B2B` + seafoam blue `#4A90A4` + sunset gold `#C9A227` + crisp white `#FFFFFF` |
| **Accent** | Aviation signal orange `#F06E2E` for CTAs |
| **Typography — Headlines** | DM Serif Display (editorial, slightly retro-travel, confident) |
| **Typography — Body/UI** | Inter (sharp, modern, travel-industry feel) |
| **Imagery** | Sunset silhouettes, runway-to-beach transitions, sea-facing room interiors, Christmas/New Year's festive shots, drone of the cove |
| **Motion** | Lenis smooth scroll + GSAP ScrollTrigger; runway-reveal wipe transitions; sea parallax; room card hover lifts |

**Why this is distinct:** Caravela is green-and-blue tropical estate. Bogmallo is *runway-to-retreat* — charcoal, seafoam, aviation gold. More masculine, more travel-oriented, more "escape from the airport" energy. Think Ace Hotel meets a Goan beach cove — design-conscious but relaxed.

---

## 4. Animation & Motion Plan

### Five signature motions (distinct from Caravela):

| # | Motion | Where used |
|---|--------|-----------|
| 1 | **Runway wipe reveal** | Hero — horizontal wipe transition from runway silhouette to beachfront video. Used once. |
| 2 | **Sea-to-room parallax** | Room sections — sea background moves slower than room cards in foreground. |
| 3 | **Countdown reveal** | Holiday section — Christmas/New Year countdown timer ticks on scroll. |
| 4 | **Spec-to-mood transition** | Room cards — hover transforms spec metrics into mood photography. |
| 5 | **Nav runway shrink** | Transparent → solid nav on scroll with runway-line indicator. |

### Hover transforms (on `.zoom` / `.lift` wrappers):
- Room cards: spec metrics fade out, mood image fades in on hover
- Offer cards: color shift + underline slide
- Event cards: date pill slides up

---

## 5. Section-by-Section Updates

### Section 1: Hero — "From Runway to Retreat"
**Current:** Background video + booking widget below, no headline.

**Proposed:**
- Split hero: top half = cinematic video (airplane landing at dusk over Goa coastline, transitioning to resort cove); bottom half = story text overlay
- **Headline:** *"Seven Minutes from the Runway. A World Away."* — DM Serif Display, oversized
- **Sub-headline:** *"Bogmallo Beach Resort — 5-Star Luxury Near Dabolim Airport, South Goa"* — Inter
- **CTA:** "Check Availability" (secondary, restrained) — booking widget moves below the fold
- Motion: Runway wipe reveal (Motion #1)

### Section 2: The Escape — "Seven Minutes from the Runway"
**Current:** "An Exclusive Beachfront Paradise" with thin copy.

**Proposed:**
- Full-width section: left = story text, right = aerial of resort cove with runway hint in distance
- Headline: *"Seven Minutes from the Runway"* (text reveal line-by-line)
- Body: Proximity to Dabolim airport, the transition from travel noise to sea silence, the cove's privacy
- Image: Drone shot, parallax between runway hint and sea foreground
- CTA: "Book Your Escape" → booking engine
- Motion: Text reveal + image parallax

### Section 3: The Stay — "Rooms With a View, Not Just Metrics"
**Current:** Room carousel showing M2, guests, beds first — spec sheet feel.

**Proposed:**
- Room cards: mood photography first (sea view from balcony, hill-side greenery, chalet privacy)
- On hover: spec metrics (M2, guests, beds) slide up from bottom (Motion #4)
- Categories: Sea View Deluxe, Sea View Corner Suite, Hill Side Room, Chalets (Deluxe/Premium/Standard), Family Room, Sea View Premium Room
- Each room: one evocative sentence + "View Details"
- Motion: Staggered card reveal, hover lift on `.lift` wrapper

### Section 4: The Season — "Christmas. New Year's. Goa."
**Current:** Holiday events buried in "Unique Experiences" carousel low on page.

**Proposed:**
- Dedicated holiday section during Dec–Jan window:
  - Santa's Workshop, Christmas Family Carnival, Christmas Tree Lighting, Children's Christmas Party, Christmas Eve Celebration, New Year's Eve Countdown Carnival
  - Each event: festive image, date, "Book Now" → offers page
  - Countdown timer: "Days until Christmas Eve" / "Days until New Year's Eve" (Motion #3)
- Motion: Countdown animation, festive image hover

### Section 5: The Table — "Dining by the Cove"
**Current:** "Restaurants and Cafes" as a simple link.

**Proposed:**
- Three venue cards with food photography: signature Goan seafood, beachside café, pool bar
- Each: mood image, 2-line description, "View Menu"
- Warm, appetizing, sunset-lit photography
- Motion: Image expansion on scroll

### Section 6: The Celebration — "Weddings & Conferences"
**Current:** Simple links with "FIND OUT MORE".

**Proposed:**
- Split section: Weddings (beach arch, sunset, red carpet) | Conferences (meeting rooms, sea view, airport proximity for fly-in guests)
- Each: hero image, evocative headline, CTA → enquiry form
- Wedding CTA: "Plan Your Beach Wedding"
- Conference CTA: "Host Your Conference"
- Motion: Split-screen reveal, image expansion

### Section 7: Social Proof — "13,910 Guests Can't Be Wrong"
**Current:** Reviews carousel at bottom, not leveraged.

**Proposed:**
- Prominent review section mid-page: star rating (4.1), review count (13,910), 3-4 guest quotes with photos
- Quote carousel with fade transitions
- "Read all 13,910 reviews" → TripAdvisor/Google
- Motion: Quote fade-in on scroll

### Section 8: Enquiry & Booking — "The Invitation"
**Current:** Booking widget dominates top of page.

**Proposed:**
- Move booking below the story
- Enquiry form: "I'm interested in: Leisure / Wedding / Conference / Event" + guests + date + email
- "Book Direct and Avail Special Discount" — keep this messaging but make it design-led, not widget-led
- Motion: Form fields fade in sequentially

### Section 9: Footer
**Current:** Corporate-heavy (investor relations, privacy, terms, RUBIQ credit).

**Proposed:**
- Guest-first: Address, contact, social, newsletter, navigation
- Move corporate links to subpage
- Charcoal background, seafoam accents
- Motion: Fade-up on load

---

## 6. Technical Recommendations

| Issue | Fix |
|-------|-----|
| RUQIQ template limitations | Rebuild frontend as independent prototype |
| Booking widget above story | Story first, booking second — widget below fold |
| No schema markup | Add `Hotel`, `HotelRoom`, `GeoCoordinates`, `PostalAddress`, `Offer`, `Event` (Christmas/New Year's), `Review` |
| No GA4 funnel | Instrument: `hero_video_play`, `room_view`, `booking_cta_click`, `event_view` (Christmas/NYE), `enquiry_form_submit` |
| Room spec-sheet UX | Mood-first, spec-on-hover |
| Holiday content buried | Front-and-center during Dec–Jan |

---

## 7. Measurement Framework

| Event | Purpose |
|-------|---------|
| `hero_video_play` | Runway-to-retreat story engagement |
| `runway_scroll_depth` | How far into the escape narrative |
| `room_view` | Room category interest |
| `christmas_view` / `nye_view` | Holiday event interest |
| `booking_cta_click` | Direct booking intent |
| `enquiry_form_submit` | Wedding/conference/leisure lead |

---

## 8. Why This Won't Look Like Caravela

- **Caravela:** Ocean teal + sunset amber + tropical estate — relaxed, green, coastal premium
- **Bogmallo:** Runway charcoal + seafoam blue + aviation gold — masculine, travel-oriented, escape-from-airport energy
- Caravela tells a *green-and-blue estate* story; Bogmallo tells a *runway-to-retreat* story
- Caravela's motions are soft (image expansion, parallax); Bogmallo's are crisper (wipe reveals, countdowns, spec-to-mood)

---

## 9. Deliverables for Pitch

1. **Homepage prototype** — runway-to-retreat hero, escape story, rooms as mood, holiday season section, dining cards, wedding/conference, enquiry
2. **Motion system** — 5 signature animations, GSAP + ScrollTrigger, Lenis
3. **Visual direction** — charcoal/seafoam/gold palette, DM Serif Display + Inter, photography direction
4. **Audit sheet** — current → proposed → priority
5. **Event tracking plan** — GA4 funnel for direct bookings
