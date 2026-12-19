import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc, image, link, crest } from './src/render/ui.mjs';
import { home } from './src/render/home.mjs';
import { getPages } from './src/render/pages.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const content = JSON.parse(fs.readFileSync(path.join(root, 'src/data/hotel-content.json'), 'utf8'));
const contact = content.contact;
const booking = content.bookingEngine;

const navigation = [
  ['Arrival', '/#energy'],
  ['The Energy', '/#energy-deep'],
  ['Rooms', '/#stay'],
  ['The Play', '/#play'],
  ['Dining', '/#dining'],
  ['This December', '/#season'],
  ['Contact', '/#enquiry']
];

const mark = `<span class="brand-crest">${crest()}</span><span class="brand-name">THE ZURI<span>WHITE SANDS GOA</span></span>`;
const pages = [
  {
    path: '/',
    title: 'Days of Sun. Nights of Play. | Zuri White Sands Goa Resort & Casino',
    description: 'Experience the premium lifestyle of The Zuri White Sands, Goa Resort & Casino. Beach by day, casino by night. Rooms, dining, events and festive stays.',
    home: true,
    body: home(content)
  },
  ...getPages(content)
];

function header(page) {
  const navLink = (name, href) => `<a href="${href}" ${page.path.startsWith(href) ? 'aria-current="page"' : ''}>${name}</a>`;
  return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header" data-theme="media"><div class="header-left"><button class="menu-toggle" type="button" data-open-menu aria-label="Open navigation" aria-controls="site-menu"><span></span><span></span></button><nav aria-label="Primary">${navLink('Arrival', '/#energy')}${navLink('The Energy', '/#energy-deep')}${navLink('Rooms', '/#stay')}</nav></div><a class="brand" href="/" aria-label="The Zuri White Sands, Goa Resort & Casino, home">${mark}</a><div class="header-right"><nav aria-label="More destinations">${navLink('Dining', '/#dining')}${navLink('This December', '/#season')}</nav><a class="reserve-button" href="${booking}" target="_blank" rel="noopener noreferrer" aria-label="Reserve a stay — opens Zuri’s official booking service in a new tab">Reserve <span aria-hidden="true">↗</span></a></div></header>
  <dialog data-lenis-prevent class="menu-dialog" id="site-menu" aria-labelledby="menu-title"><div class="menu-top"><a class="brand" href="/">${mark}</a><button class="close-button" type="button" data-close aria-label="Close navigation">Close <span aria-hidden="true">×</span></button></div><div class="menu-layout"><div class="menu-picture">${image('zuri-hero', 'The Zuri White Sands Goa resort', 'menu-picture-img')}<p>A world apart.<br><em>Yours to discover.</em></p></div><div class="menu-navigation"><p class="eyebrow" id="menu-title">Explore Zuri Goa</p><nav aria-label="All pages">${navigation.map(([name, href], i) => `<a href="${href}"><span>${String(i + 1).padStart(2, '0')}</span>${name}<i aria-hidden="true">↗</i></a>`).join('')}</nav></div></div><div class="menu-bottom"><a href="tel:${contact.phone.replace(/\s/g, '')}">${esc(contact.phone)}</a><span>Varca · South Goa</span></div></dialog><noscript><nav class="noscript-nav" aria-label="All destinations">${navigation.map(([n, h]) => navLink(n, h)).join('')}</nav></noscript>`;
}

function footer() {
  return `<section class="invitation" data-theme="media">${image('zuri-wide', 'The resort and the Arabian Sea at night with casino lights', 'invitation-photo')}<div class="invitation-shade"></div><div class="invitation-copy"><p class="eyebrow">Your invitation to the extraordinary</p><h2>Come for a stay.<br><em>Leave with a story.</em></h2><div class="actions"><a class="button gold" href="${booking}" data-reserve>Begin your Zuri escape <span aria-hidden="true">↗</span></a><a class="text-link" href="#enquiry">Speak to us <span aria-hidden="true">↗</span></a></div></div></section>
  <footer class="footer" data-theme="dark"><div class="footer-top wrap"><div class="footer-brand"><a class="brand" href="/">${mark}</a><p>Days of sun. Nights of play.<br>A welcome from the heart.</p></div><div><h2 class="eyebrow">Find your way</h2><nav aria-label="Footer destinations">${navigation.slice(0, 6).map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</nav></div><div><h2 class="eyebrow">At your service</h2><a href="tel:${contact.phone.replace(/\s/g, '')}">${esc(contact.phone)}</a><a class="footer-email" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a><address>${esc(contact.address)}</address>${link('#location', 'Find the resort')}</div></div><div class="footer-bottom wrap"><p>© ${new Date().getFullYear()} The Zuri White Sands, Goa Resort & Casino</p><div><a href="#faqs">FAQs</a><a href="#terms">Terms & conditions</a><a href="#contact">Contact</a></div><p class="concept-note">Independent design concept · Not the official hotel website</p></div></footer>
  <dialog data-lenis-prevent class="reserve-dialog" id="reservation" aria-labelledby="reservation-title"><button class="close-button" data-close type="button" aria-label="Close reservations">Close <span aria-hidden="true">×</span></button><div class="reserve-visual">${image('room-sea-view', 'Zuri room interior')}</div><div class="reserve-copy"><p class="eyebrow">The resort awaits</p><h2 id="reservation-title">Make yourself<br><em>at home.</em></h2><p>For live room availability, rates and secure payment, continue to Zuri’s official reservation service.</p>${link(booking, 'Check official availability', 'button')}<p class="small">Opens the hotel’s booking website in a new tab. No booking or payment is taken on this concept website.</p><div class="reserve-options">${link('#stay', 'Explore rooms')}${link('#enquiry', 'Plan a special stay')}</div><a class="reservation-phone" href="tel:${contact.phone.replace(/\s/g, '')}">${esc(contact.phone)}</a></div></dialog>
  <dialog data-lenis-prevent class="lightbox" id="lightbox" aria-label="Gallery image"><button class="close-button" type="button" data-close aria-label="Close gallery">Close <span aria-hidden="true">×</span></button><figure><img src="/media/zuri-wide-800.webp" alt=""><figcaption></figcaption></figure><div class="lightbox-controls"><button type="button" data-gallery-prev aria-label="Previous image">←</button><span data-gallery-count></span><button type="button" data-gallery-next aria-label="Next image">→</button></div></dialog>
  <dialog data-lenis-prevent class="film-dialog" id="zuri-film" aria-label="Zuri White Sands resort film"><button class="close-button" type="button" data-close aria-label="Close film">Close <span aria-hidden="true">×</span></button><video controls playsinline preload="none" poster="/media/zuri-hero-1600.webp" data-src="/media/zuri-film.mp4"></video></dialog>`;
}

for (const page of pages) {
  const hero = page.home ? '' : `<section class="page-hero" data-theme="media">${image(page.image || 'zuri-hero', 'The Zuri White Sands, Goa Resort & Casino', 'page-hero-image', true)}<div class="page-hero-shade"></div><div class="page-hero-copy wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>${esc(page.eyebrow || page.title)}</span></nav><p class="eyebrow">${esc(page.eyebrow || 'Discover Zuri Goa')}</p><h1>${esc(page.headline || page.title)}</h1>${page.description ? `<p>${esc(page.description)}</p>` : ''}</div></section>`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(page.title)} | The Zuri White Sands, Goa Resort & Casino</title><meta name="description" content="${esc(page.description || page.title)}"><meta name="theme-color" content="#1A1A2E"><meta name="robots" content="noindex, nofollow"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="preload" href="/fonts/montserrat-400-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/open-sans-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/src/styles/index.css"><script type="module" src="/src/js/main.js"></script></head><body ${page.home ? 'data-home' : ''}>${header(page)}<main id="main" tabindex="-1">${hero}${page.body}</main>${footer()}</body></html>`;
  const target = path.join(root, page.path === '/' ? 'index.html' : `${page.path.slice(1)}index.html`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}
fs.writeFileSync(path.join(root, 'public/routes.json'), JSON.stringify(pages.map(({ path, title }) => ({ path, title })), null, 2));
fs.writeFileSync(path.join(root, '.page-inputs.json'), JSON.stringify(pages.map(page => page.path === '/' ? 'index.html' : `${page.path.slice(1)}index.html`)));
console.log(`Rendered ${pages.length} complete pages.`);
