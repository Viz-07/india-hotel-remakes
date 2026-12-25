# Caravela Beach Resort — Website Audit & Redesign Plan

**Property:** Caravela Beach Resort, Varca, South Goa  
**Website:** caravelabeachresortgoa.com  
**Google Maps:** 4.5 ★ · 9,991 reviews · 5-star  
**Price band (Dec 12–13):** ₹40.9K  
**Holiday signal:** Active "Book Dec 11–12, save ₹18,443" on Maps  
**Platform:** Simplotel (template-based hotel CMS + booking engine)

---

## 1. Current State Assessment

### What works
- Strong visual asset library (27,963 photos on Google Maps — aerial golf, coconut lawns, pool, beach, weddings, dining)
- Clear booking widget (Check-in / Check-out / Rooms & Guests / Promo Code / Book Now)
- Dedicated sections: Rooms, Weddings, Dining, Amenities, Offers
- Instagram integration (@caravelabeachresort)
- Key amenities highlighted (Swimming Pool, Fitness Centre, 9-hole Golf Course, Private Jacuzzi in Presidential Villas)

### What's missing / weak
- **No hero story** — the homepage opens into an image carousel with no cinematic headline or narrative hook. The visitor sees photos but doesn't *feel* the property.
- **Booking widget competes with the hero** — the conversion layer sits on top of visuals without a story to justify it.
- **Template feel** — Simplotel-powered, generic hotel layout. No distinct personality.
- **Zero animations** — no scroll-triggered reveals, no image expansion, no parallax, no refined transitions. Feels static.
- **Minimal copy** — section headings exist ("WAKE UP TO GORGEOUS VIEWS", "LAID-BACK VIBES") but the body text is thin and functional, not evocative.
- **Videos present but not cinematic** — embedded players with controls visible, not autoplaying atmospheric background film.
- **No distinct brand voice** — reads like a commodity 5-star resort, not a 23-acre tropical estate with a golf course and private beach.

---

## 2. Story Concept: "The Green & The Blue"

**Positioning:** Caravela isn't just a beach resort — it's a 23-acre estate where the Arabian Sea meets a manicured 9-hole golf course, coconut lawns, and Portuguese-Goan soul. The story is the tension and harmony between *green* (the estate, golf, lawns, tropical gardens) and *blue* (the sea, pool, sky, horizon).

**Narrative arc (homepage scroll):**
1. **Arrival** — Cinematic hero: aerial drone sweep over the 23-acre estate, green meeting blue at the horizon. One headline. Booking tucked away.
2. **The Estate** — Scroll reveals the golf course and coconut groves. "This is where green begins."
3. **The Sea** — Transition to beachfront. "And where blue ends."
4. **The Stay** — Room categories presented as invitations, not product listings.
5. **The Table** — Beach Hut, Castaways, Swim-up Bar — Goan food as experience.
6. **The Celebration** — Beach weddings, private events.
7. **The Invitation** — Direct booking CTA + enquiry.

---

## 3. Distinct Visual Identity

| Element | Direction |
|---------|-----------|
| **Primary palette** | Deep ocean teal `#0F3D3E` + sunset amber `#E8A33D` + sand white `#F7F3EE` |
| **Accent** | Coral `#E87A5A` (Goan sunset) for CTAs and small details |
| **Typography — Headlines** | Cormorant Garamond (regal, editorial, slightly colonial-Goan feel) |
| **Typography — Body/UI** | Manrope (clean, contemporary, legible on mobile) |
| **Imagery** | Aerial drone footage for hero, golden-hour beach shots, macro food close-ups, golf course at dawn |
| **Motion** | Lenis smooth scroll + GSAP ScrollTrigger; image expansion on scroll; text reveal line-by-line; subtle parallax between sea and estate layers |

**Why this is distinct:** Unlike Taj (royal palace), Oberoi (formal luxury), or LaLiT (corporate group), Caravela's identity is *tropical estate meets seaside club* — relaxed, green, coastal, with a golf-course soul. Think Aman-i-khas meets a Goan beach shack — premium but not stiff.

---

## 4. Animation & Motion Plan (per AGENTS.md motion rules)

**Core stack:** GSAP + ScrollTrigger (scroll-linked), Lenis (smooth scroll), CSS transitions (hover). Hover transforms go on inner `.zoom`/`.lift` elements — never on GSAP-animated elements.

### Five signature motions (repeated consistently):

| # | Motion | Where used |
|---|--------|-----------|
| 1 | **Cinematic hero reveal** | Hero — video fades in, headline drifts up, nav settles. Used once on homepage. |
| 2 | **Scroll-triggered image expansion** | Estate + beach sections — images begin rounded/smaller, expand toward viewport edges on scroll. |
| 3 | **Editorial text reveal** | Section headlines — line-by-line opacity + vertical movement. |
| 4 | **Subtle image parallax** | Large photographic sections (golf lawn, beach) — image moves slower than container. |
| 5 | **Refined navigation transitions** | Transparent → solid nav on scroll; smooth menu open/close. |

### Hover transforms (on `.zoom` / `.inner` wrappers, never on animated elements):
- Room cards: subtle lift + image zoom on hover
- Dining venue cards: image expands, text slides up
- CTA buttons: background color shift + underline animation

---

## 5. Section-by-Section Updates

### Section 1: Hero (Replace image carousel with cinematic story)
**Current:** Auto-playing image carousel, no headline, booking widget overlaying visuals.

**Proposed:**
- Full-viewport cinematic video (aerial: 23-acre estate, golf course meeting the sea at horizon)
- Scrim layer `rgba(0,0,0,0.35)` for text legibility
- **Headline (in hero, not below):** *"Where 23 Acres of Green Meet the Arabian Sea"* — Cormorant Garamond, oversized
- **Sub-headline:** *"Caravela Beach Resort, South Goa"* — Manrope, letter-spaced
- Minimal logo (top-left), nav (top-right), one scroll indicator
- **Booking:** Reduced to one restrained secondary trigger ("Check Availability") — not a full widget on the fold
- Motion: Hero reveal (Motion #1)

### Section 2: The Estate — "This Is Where Green Begins"
**Current:** "IN THE SPOTLIGHT" carousel with thin copy.

**Proposed:**
- Split section: left = editorial text, right = full-bleed golf course / coconut lawn photography
- Headline: *"This Is Where Green Begins"* (text reveal, Motion #3)
- Body: 2-3 paragraphs about the 23-acre estate, 9-hole golf course, morning dew on fairways, Portuguese-Goan architecture
- Image: Full-bleed, scroll-expands (Motion #2), subtle parallax (Motion #4)
- CTA: "Explore the Estate" → accommodations page
- Motion: Image expansion + text reveal on scroll

### Section 3: The Sea — "And Where Blue Ends"
**Current:** "WAKE UP TO GORGEOUS VIEWS" + beach photos.

**Proposed:**
- Full-bleed beach photography (powdery sand, Arabian Sea, sunset)
- Headline: *"And Where Blue Ends"* 
- Body: Private beach, beachfront rooms, sound of waves, sea-facing balconies
- Image: Horizon-focused, parallax between sky and sea layers
- Motion: Parallax (Motion #4), fade-in on scroll

### Section 4: The Stay — "Spaces That Breathe"
**Current:** Room carousel with metrics (M2, guests, beds) — feels like a product listing.

**Proposed:**
- Room categories as editorial invitations, not spec sheets
- Each room: hero image + one evocative sentence + "View Details" → room page
- Categories: Sea View Deluxe, Sea View Corner Suite, Hill Side Room, Chalets, Family Room
- Card hover: image zoom + subtle lift (on `.zoom` wrapper)
- Motion: Staggered card reveal (Motion #2 variant), hover lift

### Section 5: The Table — "Goan Flavors, Beachside"
**Current:** "LAID-BACK VIBES, BEACH BARS & AUTHENTIC GOAN DINING" with thin descriptions.

**Proposed:**
- Three venue cards: The Beach Hut (traditional Goan shack), Castaways (pizzas, burgers, sandwiches), Swim-up Bar (floating luxury in the pool)
- Each: food close-up image, 2-line description, "View Menu" → dining page
- Warm, appetizing photography — golden hour, candlelight, close-ups of Goan curry, fresh seafood, cocktails
- Motion: Staggered card reveal, image expansion on scroll

### Section 6: The Celebration — "Beach Weddings"
**Current:** "BEACH WEDDINGS AT ONE OF THE BEST SOUTH GOA RESORTS" with video embed.

**Proposed:**
- Cinematic background video (wedding arch on beach, red carpet, sunset) — autoplay, muted, loop
- Overlay text: *"Let the Waves Sing Over Your Union"*
- CTA: "Enquire About Your Wedding" → wedding enquiry form
- Motion: Video fade-in, text slide-up

### Section 7: Enquiry — "The Invitation"
**Current:** Booking widget dominates.

**Proposed:**
- Dedicated enquiry experience (not just booking):
  - "I'm interested in: Leisure stay / Beach wedding / Dining / Golf / Corporate event"
  - Expected guests, preferred date, email
  - Subtle, not obstructive — placed after the story, not before it
- Motion: Form fields fade in sequentially

### Section 8: Footer
**Current:** Simplotel credit, corporate links, investor relations.

**Proposed:**
- Simplify: Address, contact, social, newsletter, navigation
- Remove "Investor Relations" from guest-facing footer (move to corporate subpage)
- Deep teal background, warm ivory text
- Motion: Subtle fade-up on load

---

## 6. Technical Recommendations

| Issue | Fix |
|-------|-----|
| Simplotel template rigidity | Rebuild frontend as independent prototype (Next.js or React + GSAP) — don't fight the CMS |
| Booking widget on hero fold | Move booking to secondary trigger; story first, conversion second |
| No schema markup | Add `Hotel`, `HotelRoom`, `GeoCoordinates`, `PostalAddress`, `Offer`, `Review` JSON-LD |
| No GA4 funnel events | Instrument: `hero_video_play`, `room_view`, `booking_cta_click`, `enquiry_form_submit`, `wedding_enquiry` |
| Image weight | 27,963 photos on Maps — serve WebP/AVIF, lazy load, responsive sizes |
| Video not cinematic | Re-encode hero video as 1080p HEVC/AV1, poster frame, mobile-specific cut, no controls on hero |

---

## 7. Measurement Framework (GA4 + GTM)

| Event | What it tells you |
|-------|------------------|
| `hero_video_play` | Visitors engaging with the cinematic introduction |
| `estate_scroll_depth` | How far visitors scroll into the green/blue story |
| `room_view` | Interest in accommodation categories |
| `dining_click` | Interest in F&B venues |
| `booking_cta_click` | Booking intent |
| `enquiry_form_submit` | Wedding/dining/corporate lead |
| `wedding_enquiry` | High-margin segment lead |

---

## 8. Why This Won't Look Like the Others

- **Kaldan:** Royal palace by the sea — deep olive, muted gold, Rajasthani heritage
- **Ideal Beach Resort:** 1978 family-run, tired rooms, beachfront — needs honest, warm renovation story
- **Resortrio:** (Previous project) — distinct identity
- **Caravela:** **Tropical estate + golf course + sea** — ocean teal, sunset amber, relaxed coastal premium. Not a palace, not a heritage hotel — a *clubby beach estate* with green acreage.

---

## 9. Deliverables for Pitch

1. **Homepage prototype** — cinematic hero, estate/sea story, rooms as invitations, dining cards, wedding section, enquiry form
2. **Motion system** — 5 signature animations, GSAP + ScrollTrigger, Lenis smooth scroll
3. **Visual direction** — color palette, typography, photography direction, moodboard
4. **Audit sheet** — current problems → proposed improvements → priority (same format as Kaldan homepage audit)
5. **Event tracking plan** — GA4 events for funnel measurement
