import { image, link, esc } from './ui.mjs';

export function home(content) {
  const { sections, suites, diningVenues, amenities, seasonalPackages, testimonials, contact } = content;
  const mark = `<span class="brand-crest">${crest()}</span><span class="brand-name">THE LALIT<span>GOLF & SPA RESORT GOA</span></span>`;

  return `
    <section class="arrival" data-theme="media">
      <div class="arrival-side">
        <span class="eyebrow">${esc(sections.arrival.eyebrow)}</span>
        <p>Fairway.<br><em>One sea.</em></p>
        <span class="tiny-rule"></span>
        <span class="small">PALELOM, SOUTH GOA</span>
      </div>
      <div class="arrival-window">
        ${image('fairway-hero', 'Aerial view of LaLiT Golf & Spa Resort Goa where fairways meet the Arabian Sea', 'arrival-poster', true)}
        <video class="arrival-film" muted playsinline loop preload="none" data-ambient-src="/media/fairway-loop.mp4" aria-hidden="true"></video>
        <div class="arrival-shade"></div>
      </div>
      <div class="arrival-copy">
        <p class="eyebrow">${esc(sections.arrival.eyebrow)}</p>
        <h1>${sections.arrival.title}</h1>
        <p class="hero-tagline">${esc(sections.arrival.lede)}</p>
        <a href="#stay" class="hero-discover">Discover your suite <span aria-hidden="true">↗</span></a>
      </div>
      <div class="arrival-bottom">
        <span>WHERE THE FAIRWAY MEETS THE ARABIAN SEA</span>
        <button type="button" class="film-button" data-film>Watch the resort film <span aria-hidden="true">▷</span></button>
        <a href="#season" class="scroll-cue">Scroll to discover <span aria-hidden="true">↓</span></a>
      </div>
      <button class="motion-toggle" type="button" data-pause-film aria-label="Play background film" aria-pressed="false">Play film</button>
    </section>

    <section class="introduction section wrap" id="setting" data-theme="light">
      <div class="ornament">${crest()}</div>
      <p class="eyebrow">${esc(sections.setting.eyebrow)}</p>
      <h2 class="display" data-reveal>${sections.setting.title}</h2>
      <p class="lede" data-reveal>${esc(sections.setting.lede)}</p>
      <a class="text-link" href="#stay">${esc(sections.setting.cta)}<span aria-hidden="true">↗</span></a>
    </section>

    <section class="setting-section section wrap" id="setting-deep" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.setting.eyebrow)}</p>
          <h2 class="display" data-split>South Goa's quiet side.<br><em>The side you haven't seen.</em></h2>
        </div>
        <div>
          <p>While North Goa parties, South Goa's Palolem is where the discerning traveler comes to disconnect. Quiet beaches, golf course views, and space to breathe.</p>
          <p class="small">Resort photography; not verified views of individual locations.</p>
          <a class="text-link" href="#stay">Explore the suites<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="editorial-grid wrap" data-parallax>
        ${image('fairway-sea', 'Fairway meeting the Arabian Sea at LaLiT Goa', 'estate-image')}
        <div class="story-editorial">
          <p class="eyebrow">02 / The setting</p>
          <h2 class="display" data-reveal>Refined seclusion.<br><em>In South Goa.</em></h2>
          <p>Palolem's quiet beaches, manicured fairways, and the Arabian Sea on the horizon. No crowds, no noise — just space.</p>
          <a class="text-link" href="#stay">Discover the suites<span aria-hidden="true">↗</span></a>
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
          <p class="small">Suite photography; not verified views of individual suite categories.</p>
          <a class="text-link" href="#suites">${esc(sections.stay.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="suite-showcase wrap" data-stagger>
        ${suites.map((suite, i) => `
          <a class="suite-feature" href="#suite-${suite.id}">
            <div class="suite-feature-photo">
              ${image(suite.image, `${suite.name} interior`, 'suite-zoom')}
              <span class="zoom"></span>
              <span class="round-arrow" aria-hidden="true">↗</span>
            </div>
            <div class="suite-feature-meta">
              <span class="eyebrow">${esc(suite.eyebrow)}</span>
              <h3>${esc(suite.name)}</h3>
              <p>${esc(suite.size)} <span>·</span> ${esc(suite.guests)} <span>·</span> ${esc(suite.beds)}</p>
            </div>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="spa-section section wrap" id="spa" data-theme="dark">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">${esc(sections.spa.eyebrow)}</p>
          <h2 class="display" data-split>${sections.spa.title}</h2>
        </div>
        <div>
          <p>${esc(sections.spa.lede)}</p>
          <a class="text-link" href="#spa-deep">${esc(sections.spa.cta)}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="spa-frame" data-parallax>
        ${image('spa-treatment', 'Spiceology spa treatment room with sea view', 'spa-image')}
      </div>
      <div class="wrap">
        <p class="eyebrow">Spiceology - The Spa</p>
        <h3>Ayurvedic therapies by the Arabian Sea</h3>
        <p>Begin your journey of transformation at Spiceology - The Spa. Sea-view treatment rooms and wellness that moves at your pace.</p>
        <a class="button" href="#spa-book">Book a Treatment <span aria-hidden="true">↗</span></a>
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

    <section class="season-home section wrap" id="season" data-theme="dark">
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
            ${image(pkg.image, `${pkg.name} at LaLiT Goa`, 'package-image')}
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

    <section class="testimonials section wrap" data-theme="light">
      <div class="section-head wrap">
        <div>
          <p class="eyebrow">Guest Stories</p>
          <h2 class="display" data-reveal>“The quiet luxury<br><em>of South Goa.”</em></h2>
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
          <h2 class="display" data-reveal>Tell us about your plans.<br><em>We'll take care of the rest.</em></h2>
        </div>
      </div>
      <form data-enquiry action="/api/enquiry" method="post" class="enquiry-form">
        <div class="form-heading">
          <h2>Plan Your Goa Escape</h2>
          <p>Golf stay, leisure, spa retreat, or festive celebration — tell us what you have in mind.</p>
        </div>
        <div class="form-grid">
          <label><span>Name</span><input type="text" name="name" required></label>
          <label><span>Email</span><input type="email" name="email" required></label>
          <label><span>Phone</span><input type="tel" name="phone"></label>
          <label><span>Interest</span><select name="interest"><option value="leisure">Leisure stay</option><option value="golf">Golf getaway</option><option value="spa">Spa retreat</option><option value="dining">Dining experience</option><option value="event">Festive celebration</option></select></label>
          <label><span>Check-in</span><input type="date" name="date"></label>
          <label><span>Guests</span><select name="guests"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4+ guests</option></select></label>
          <label class="full"><span>Message</span><textarea name="message" rows="3"></textarea></label>
        </div>
        <div class="form-actions">
          <button type="button" class="button" data-email-enquiry>Email enquiry<span aria-hidden="true">↗</span></button>
          <button type="button" class="button" data-download-enquiry>Download enquiry<span aria-hidden="true">↗</span></button>
        </div>
        <div class="form-status"></div>
        <p class="small">No booking or payment is taken on this concept website. Your enquiry goes to LaLiT Goa's reservations team.</p>
      </form>
    </section>
  `;
}

function crest() {
  return `<svg viewBox="0 0 80 64" fill="none" aria-hidden="true"><path d="M10 58h60M15 53V29h12v24M53 53V29h12v24M27 53V23l13-13 13 13v30M8 29h22M50 29h22M12 29V20l9-9 9 9v9M50 29v-9l9-9 9 9v9M35 53V34a5 5 0 0 1 10 0v19M40 10V3M20 44h2M58 44h2M36 24h8" stroke="currentColor" stroke-width="1.5"/><path d="M40 3l-3 4h6l-3-4Z" fill="currentColor"/></svg>`;
}
