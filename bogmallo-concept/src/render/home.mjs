import { image, link, esc } from './ui.mjs';

export function home(content) {
  const { sections, rooms, diningVenues, amenities, seasonalEvents, testimonials, contact } = content;
  const mark = `<span class="brand-crest">${crest()}</span><span class="brand-name">BOG MALLO<span>BEACH RESORT</span></span>`;

  return `
    <section class="arrival" data-theme="media">
      <div class="arrival-side">
        <span class="eyebrow">${esc(sections.arrival.eyebrow)}</span>
        <p>Seven minutes.<br><em>One coastline.</em></p>
        <span class="tiny-rule"></span>
        <span class="small">BOGMALLO, SOUTH GOA</span>
      </div>
      <div class="arrival-window">
        ${image('runway-hero', 'Aerial view of Bogmallo Beach Resort where runway meets the Arabian Sea', 'arrival-poster', true)}
        <video class="arrival-film" muted playsinline loop preload="none" data-ambient-src="/media/runway-loop.mp4" aria-hidden="true"></video>
        <div class="arrival-shade"></div>
      </div>
      <div class="arrival-copy">
        <p class="eyebrow">${esc(sections.arrival.eyebrow)}</p>
        <h1>${sections.arrival.title}</h1>
        <p class="hero-tagline">${esc(sections.arrival.lede)}</p>
        <a href="#stay" class="hero-discover">Discover your stay <span aria-hidden="true">↗</span></a>
      </div>
      <div class="arrival-bottom">
        <span>SEVEN MINUTES FROM THE RUNWAY</span>
        <button type="button" class="film-button" data-film>Watch the resort film <span aria-hidden="true">▷</span></button>
        <a href="#events" class="scroll-cue">Scroll to discover <span aria-hidden="true">↓</span></a>
      </div>
      <button class="motion-toggle" type="button" data-pause-film aria-label="Play background film" aria-pressed="false">Play film</button>
    </section>

    <section class="introduction section wrap" id="escape" data-theme="light">
      <div class="ornament">${crest()}</div>
      <p class="eyebrow">${esc(sections.escape.eyebrow)}</p>
      <h2 class="display" data-reveal>${sections.escape.title}</h2>
      <p class="lede" data-reveal>${esc(sections.escape.lede)}</p>
      <a class="text-link" href="#stay">${esc(sections.escape.cta)}<span aria-hidden="true">↗</span></a>
    </section>

    <section class="escape-section section wrap" id="escape-deep" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.escape.eyebrow)}</p>
          <h2 class="display" data-split>The runway fades.<br><em>The sea takes over.</em></h2>
        </div>
        <div>
          <p>Seven minutes from Dabolim airport. A world away from airport crowds. This cove is your private slice of Arabian Sea, wrapped in lush greenery and minute personal attention.</p>
          <p class="small">Resort photography; not verified views of individual locations.</p>
          <a class="text-link" href="#stay">Explore the grounds<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="editorial-grid wrap" data-parallax>
        ${image('escape-cove', 'Bogmallo Beach Resort cove with Arabian Sea', 'estate-image')}
        <div class="story-editorial">
          <p class="eyebrow">02 / The escape</p>
          <h2 class="display" data-reveal>Seven minutes.<br><em>A world away.</em></h2>
          <p>From the noise of travel and the runway, to the silence of the Arabian Sea and coconut groves. The resort you check into the moment your plane lands.</p>
          <a class="text-link" href="#stay">Book your escape<span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section class="stay-section section" id="stay" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.stay.eyebrow)}</p>
          <h2 class="display" data-split>${sections.stay.title}</h2>
        </div>
        <div>
          <p>${esc(sections.stay.lede)}</p>
          <p class="small">Room photography; not verified views of individual room categories.</p>
          <a class="text-link" href="#rooms">${esc(sections.stay.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="room-showcase wrap" data-stagger>
        ${rooms.map((room, i) => `
          <a class="room-feature" href="#room-${room.id}">
            <div class="room-feature-photo">
              ${image(room.image, `${room.name} interior`, 'room-zoom')}
              <span class="zoom"></span>
              <span class="round-arrow" aria-hidden="true">↗</span>
            </div>
            <div class="room-feature-meta">
              <span class="eyebrow">${esc(room.eyebrow)}</span>
              <h3>${esc(room.name)}</h3>
              <p>${esc(room.size)} <span>·</span> ${esc(room.guests)} <span>·</span> ${esc(room.beds)}</p>
            </div>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="dining-home section wrap" id="dining" data-theme="light">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.dining.eyebrow)}</p>
          <h2 class="display" data-split>${sections.dining.title}</h2>
        </div>
        <div>
          <p>${esc(sections.dining.lede)}</p>
          <a class="text-link" href="#dining-deep">${esc(sections.dining.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="dining-grid wrap" data-stagger>
        ${diningVenues.map(venue => `
          <div class="dining-card">
            <img src="/media/${venue.image}-1600.webp" srcset="/media/${venue.image}-800.webp 800w, /media/${venue.image}-1600.webp 1600w" sizes="(max-width: 700px) 100vw, 70vw" width="1600" height="1067" alt="${esc(venue.name)}" loading="lazy" decoding="async">
            <span class="zoom"></span>
            <div class="dining-card-content">
              <p class="eyebrow">${esc(venue.name)}</p>
              <h3>${esc(venue.name)}</h3>
              <p>${esc(venue.description)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="facilities-home section wrap" id="facilities" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.facilities.eyebrow)}</p>
          <h2 class="display" data-split>${sections.facilities.title}</h2>
        </div>
        <div>
          <p>${esc(sections.facilities.lede)}</p>
          <a class="text-link" href="#facilities-deep">${esc(sections.facilities.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="facilities-grid wrap" data-stagger>
        ${amenities.map(amenity => `
          <div class="facility-card">
            <img src="/media/${amenity.image}-1600.webp" srcset="/media/${amenity.image}-800.webp 800w, /media/${amenity.image}-1600.webp 1600w" sizes="(max-width: 700px) 100vw, 70vw" width="1600" height="1067" alt="${esc(amenity.label)}" loading="lazy" decoding="async">
            <p>${esc(amenity.label)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="events-home section wrap" id="events" data-theme="media">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.events.eyebrow)}</p>
          <h2 class="display" data-split>${sections.events.title}</h2>
        </div>
        <div>
          <p>${esc(sections.events.lede)}</p>
          <a class="button coral" href="#events-deep">${esc(sections.events.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="events-grid wrap" data-stagger>
        ${seasonalEvents.map(event => `
          <div class="event-card">
            ${image(event.image, `${event.name} at Bogmallo Beach Resort`, 'event-image')}
            <span class="zoom"></span>
            <div class="event-card-content">
              <p class="eyebrow">${esc(event.name)}</p>
              <h3>${esc(event.name)}</h3>
              <p>${esc(event.description)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="testimonials section wrap" data-theme="light">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">Guest Stories</p>
          <h2 class="display" data-reveal>“One of the best<br><em>5-star hotels in Goa.”</em></h2>
        </div>
      </div>
      <div class="testimonial-grid wrap" data-stagger>
        ${testimonials.map((t, i) => `
          <div class="testimonial-card">
            <div class="stars">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</div>
            <p>${esc(t.text)}</p>
            <p class="author">${esc(t.author)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="enquiry section wrap" id="enquiry" data-theme="light">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">07 / Your Invitation</p>
          <h2 class="display" data-reveal>Tell us about your plans.<br><em>We’ll take care of the rest.</em></h2>
        </div>
      </div>
      <form data-enquiry action="/api/enquiry" method="post" class="enquiry-form">
        <div class="form-heading">
          <h2>Plan Your Goa Escape</h2>
          <p>Leisure stay, wedding, conference, or seasonal event — tell us what you have in mind.</p>
        </div>
        <div class="form-grid">
          <label><span>Name</span><input type="text" name="name" required></label>
          <label><span>Email</span><input type="email" name="email" required></label>
          <label><span>Phone</span><input type="tel" name="phone"></label>
          <label><span>Interest</span><select name="interest"><option value="leisure">Leisure stay</option><option value="wedding">Beach wedding</option><option value="conference">Conference</option><option value="event">Seasonal event</option></select></label>
          <label><span>Check-in</span><input type="date" name="date"></label>
          <label><span>Guests</span><select name="guests"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4+ guests</option></select></label>
          <label class="full"><span>Message</span><textarea name="message" rows="3"></textarea></label>
        </div>
        <div class="form-actions">
          <button type="button" class="button" data-email-enquiry>Email enquiry<span aria-hidden="true">↗</span></button>
          <button type="button" class="button" data-download-enquiry>Download enquiry<span aria-hidden="true">↗</span></button>
        </div>
        <div class="form-status"></div>
        <p class="small">No booking or payment is taken on this concept website. Your enquiry goes to Bogmallo's reservations team.</p>
      </form>
    </section>
  `;
}

function crest() {
  return `<svg viewBox="0 0 80 64" fill="none" aria-hidden="true"><path d="M10 58h60M15 53V29h12v24M53 53V29h12v24M27 53V23l13-13 13 13v30M8 29h22M50 29h22M12 29V20l9-9 9 9v9M50 29v-9l9-9 9 9v9M35 53V34a5 5 0 0 1 10 0v19M40 10V3M20 44h2M58 44h2M36 24h8" stroke="currentColor" stroke-width="1.5"/><path d="M40 3l-3 4h6l-3-4Z" fill="currentColor"/></svg>`;
}
