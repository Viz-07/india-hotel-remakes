import { image, link, esc } from './ui.mjs';

export function home(content) {
  const { sections, rooms, diningVenues, amenities, seasonalPackages, testimonials, contact } = content;
  const mark = `<span class="brand-crest">${crest()}</span><span class="brand-name">THE ZURI<span>WHITE SANDS GOA</span></span>`;

  return `
    <section class="arrival" data-theme="media">
      <div class="arrival-side">
        <span class="eyebrow">${esc(sections.arrival.eyebrow)}</span>
        <p>Beach.<br><em>One casino.</em></p>
        <span class="tiny-rule"></span>
        <span class="small">VARCA, SOUTH GOA</span>
      </div>
      <div class="arrival-window">
        ${image('zuri-hero', 'Aerial view of Zuri White Sands Goa where beach meets casino at night', 'arrival-poster', true)}
        <video class="arrival-film" muted playsinline loop preload="none" data-ambient-src="/media/zuri-loop.mp4" aria-hidden="true"></video>
        <div class="arrival-shade"></div>
      </div>
      <div class="arrival-copy">
        <p class="eyebrow">${esc(sections.arrival.eyebrow)}</p>
        <h1>${sections.arrival.title}</h1>
        <p class="hero-tagline">${esc(sections.arrival.lede)}</p>
        <a href="#stay" class="hero-discover">Discover your room <span aria-hidden="true">↗</span></a>
      </div>
      <div class="arrival-bottom">
        <span>DAYS OF SUN. NIGHTS OF PLAY.</span>
        <button type="button" class="film-button" data-film>Watch the resort film <span aria-hidden="true">▷</span></button>
        <a href="#season" class="scroll-cue">Scroll to discover <span aria-hidden="true">↓</span></a>
      </div>
      <button class="motion-toggle" type="button" data-pause-film aria-label="Play background film" aria-pressed="false">Play film</button>
    </section>

    <section class="introduction section wrap" id="energy" data-theme="light">
      <div class="ornament">${crest()}</div>
      <p class="eyebrow">${esc(sections.energy.eyebrow)}</p>
      <h2 class="display" data-reveal>${sections.energy.title}</h2>
      <p class="lede" data-reveal>${esc(sections.energy.lede)}</p>
      <a class="text-link" href="#stay">${esc(sections.energy.cta)}<span aria-hidden="true">↗</span></a>
    </section>

    <section class="energy-section section wrap" id="energy-deep" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.energy.eyebrow)}</p>
          <h2 class="display" data-split>Beach by day.<br><em>Casino by night.</em></h2>
        </div>
        <div>
          <p>The rhythm of Zuri White Sands — pool lounging by day, casino lights by night. It's not a quiet retreat, it's premium lifestyle with energy.</p>
          <p class="small">Resort photography; not verified views of individual locations.</p>
          <a class="text-link" href="#stay">Explore the rooms<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="editorial-grid wrap" data-parallax>
        ${image('zuri-casino', 'Casino interior at night with premium lighting', 'estate-image')}
        <div class="story-editorial">
          <p class="eyebrow">02 / The energy</p>
          <h2 class="display" data-reveal>Premium lifestyle.<br><em>With a pulse.</em></h2>
          <p>Days of sun by the beach. Nights of play at the casino. Premium lifestyle with energy that sets Zuri White Sands apart.</p>
          <a class="text-link" href="#play">Explore the play<span aria-hidden="true">↗</span></a>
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

    <section class="play-section section wrap" id="play" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.play.eyebrow)}</p>
          <h2 class="display" data-split>${sections.play.title}</h2>
        </div>
        <div>
          <p>${esc(sections.play.lede)}</p>
          <a class="text-link" href="#play-deep">${esc(sections.play.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="play-grid wrap" data-stagger>
        ${['Casino', 'Pool Bar', 'Beach Bar'].map((name, i) => {
          const desc = name === 'Casino' ? 'Evening gaming with live entertainment and sea views.' :
                     name === 'Pool Bar' ? 'Cocktails and light bites by the swimming pool.' :
                     'Sunset drinks and casual bites right on Varca beach.';
          return `
            <div class="play-card">
              <img src="/media/play-${name.toLowerCase().replace(' ', '-')}-1600.webp" srcset="/media/play-${name.toLowerCase().replace(' ', '-')}-800.webp 800w, /media/play-${name.toLowerCase().replace(' ', '-')}-1600.webp 1600w" sizes="(max-width: 700px) 100vw, 70vw" width="1600" height="1067" alt="${esc(name)}" loading="lazy" decoding="async">
              <span class="zoom"></span>
              <div class="play-card-content">
                <p class="eyebrow">${esc(name)}</p>
                <h3>${esc(name)}</h3>
                <p>${esc(desc)}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="dining-home section wrap" id="dining" data-theme="dark">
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

    <section class="season-home section wrap" id="season" data-theme="media">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.season.eyebrow)}</p>
          <h2 class="display" data-split>${sections.season.title}</h2>
        </div>
        <div>
          <p>${esc(sections.season.lede)}</p>
          <a class="button coral" href="#packages">${esc(sections.season.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="package-grid wrap" data-stagger>
        ${seasonalPackages.map(pkg => `
          <div class="package-card">
            ${image(pkg.image, `${pkg.name} at Zuri White Sands`, 'package-image')}
            <span class="zoom"></span>
            <div class="package-card-content">
              <p class="eyebrow">${esc(pkg.name)}</p>
              <h3>${esc(pkg.name)}</h3>
              <p>${esc(pkg.description)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="testimonials section wrap" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">Guest Stories</p>
          <h2 class="display" data-reveal>“Premium lifestyle<br><em>with a pulse.”</em></h2>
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

    <section class="enquiry section wrap" id="enquiry" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">07 / Your Invitation</p>
          <h2 class="display" data-reveal>Tell us about your plans.<br><em>We'll take care of the rest.</em></h2>
        </div>
      </div>
      <form data-enquiry action="/api/enquiry" method="post" class="enquiry-form">
        <div class="form-heading">
          <h2>Plan Your Goa Escape</h2>
          <p>Leisure stay, casino night, wedding, or festive celebration — tell us what you have in mind.</p>
        </div>
        <div class="form-grid">
          <label><span>Name</span><input type="text" name="name" required></label>
          <label><span>Email</span><input type="email" name="email" required></label>
          <label><span>Phone</span><input type="tel" name="phone"></label>
          <label><span>Interest</span><select name="interest"><option value="leisure">Leisure stay</option><option value="casino">Casino night</option><option value="wedding">Beach wedding</option><option value="dining">Dining experience</option><option value="event">Festive celebration</option></select></label>
          <label><span>Check-in</span><input type="date" name="date"></label>
          <label><span>Guests</span><select name="guests"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4+ guests</option></select></label>
          <label class="full"><span>Message</span><textarea name="message" rows="3"></textarea></label>
        </div>
        <div class="form-actions">
          <button type="button" class="button" data-email-enquiry>Email enquiry<span aria-hidden="true">↗</span></button>
          <button type="button" class="button" data-download-enquiry>Download enquiry<span aria-hidden="true">↗</span></button>
        </div>
        <div class="form-status"></div>
        <p class="small">No booking or payment is taken on this concept website. Your enquiry goes to Zuri White Sands' reservations team.</p>
      </form>
    </section>
  `;
}

function crest() {
  return `<svg viewBox="0 0 80 64" fill="none" aria-hidden="true"><path d="M10 58h60M15 53V29h12v24M53 53V29h12v24M27 53V23l13-13 13 13v30M8 29h22M50 29h22M12 29V20l9-9 9 9v9M50 29v-9l9-9 9 9v9M35 53V34a5 5 0 0 1 10 0v19M40 10V3M20 44h2M58 44h2M36 24h8" stroke="currentColor" stroke-width="1.5"/><path d="M40 3l-3 4h6l-3-4Z" fill="currentColor"/></svg>`;
}
