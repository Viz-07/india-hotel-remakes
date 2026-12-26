(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const view = $('.view'), svg = $('#world'), cam = $('#cam'), walk = $('#walk'), pinsEl = $('.pins');
  const hero = $('.hero'), stops = JSON.parse(view.dataset.stops), cards = $$('.card'), links = $$('.holes a');
  const still = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 860px)');
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  // What the camera frames at each stop: centre x, centre y, width, height (map units).
  const wide = [1360, 800, 2060, 1520];
  const shots = [wide,
    [1230, 610, 600, 520], [1200, 400, 1250, 640], [1960, 830, 720, 760], [1010, 800, 640, 420],
    [1430, 990, 640, 420], [1370, 850, 400, 330], [800, 1225, 460, 300], [1420, 1175, 860, 500], [1840, 1225, 420, 330], wide];
  const villaShot = [712, 830, 330, 280];
  let override = null, overrideMix = 0;

  // Path lookup table
  const total = walk.getTotalLength(), M = 700, table = [];
  for (let i = 0; i <= M; i++) { const q = walk.getPointAtLength(total * i / M); table.push([q.x, q.y]); }
  const along = t => { const f = clamp(t) * M, i = Math.min(M - 1, Math.floor(f)), k = f - i; return [mix(table[i][0], table[i + 1][0], k), mix(table[i][1], table[i + 1][1], k)]; };
  const at = i => stops[clamp(i, 1, 9) - 1][2];

  // Pins
  const pins = stops.map((s, i) => {
    const d = document.createElement('div'); d.className = 'pin';
    d.innerHTML = `<svg class="flag" viewBox="0 0 76 98"><path d="M6 4V92" stroke="#123A2C" stroke-width="3.5" stroke-linecap="round"/><path d="M7 5C24 -2 36 15 70 8C64 17 64 25 70 38C40 46 26 28 7 38z" fill="#BF2C1B"/><text x="33" y="31" text-anchor="middle">${i + 1}</text></svg><button type="button" tabindex="-1"><span class="zoom">${i + 1}</span></button>`;
    $('button', d).onclick = () => go(i + 1); pinsEl.append(d); return d;
  });
  const ball = document.createElement('div'); ball.className = 'ball'; pinsEl.append(ball);

  let T = 0, W, Ht, regions, anchors, max;
  function measure() {
    W = view.clientWidth; Ht = view.clientHeight;
    svg.removeAttribute('viewBox'); svg.setAttribute('width', W); svg.setAttribute('height', Ht);
    const sm = small.matches, vh = innerHeight, y = scrollY, head = $('.top').offsetHeight;
    // region = the part of the map that is not covered by type
    regions = sm ? [[0, 32, W, Ht - 2], [6, 34, W - 6, Ht - 8]]
      : [[W * .375, 18, W - 8, Ht - 40], [64 + 24, 70, W - $('.cards').offsetWidth - 24, Ht - 40]];
    shots[2][1] = sm ? 400 : 500; // tall desktop frame: less empty sky
    const under = head + (sm ? $('.map').offsetHeight : 0), inFocus = sm ? under + (vh - under) * .45 : vh * .5, outFocus = sm ? under + (vh - under) * .55 : vh * .6;
    const box = e => { const r = e.getBoundingClientRect(); return [r.top + y, r.bottom + y]; };
    T = $('.stage').getBoundingClientRect().top + y - head;
    anchors = [[0, T + 10]];
    cards.forEach(c => { const [t, b] = box(c), pad = parseFloat(getComputedStyle(c).paddingBottom); const s = t - inFocus; anchors.push([s, Math.max(s + 60, b - pad - outFocus)]); });
    const o = box($('#out'))[0] - inFocus; anchors.push([o, o + 1e6]);
    if (sm) { // hold the whole map until the visitor has scrolled the title away
      const start = $('.map').parentElement.getBoundingClientRect().top + y + $('.hero').offsetHeight - head;
      anchors[0][1] = T + (start - T) * .3; anchors[1][0] = Math.max(anchors[1][0], T + (start - T) * .95); anchors[1][1] = Math.max(anchors[1][1], anchors[1][0] + 60);
    } else { // the map only slides left once the title has gone
      anchors[0][1] = T + vh * .36; anchors[1][0] = T + vh * .8; anchors[1][1] = Math.max(anchors[1][1], T + vh * .8 + 60);
    }
    dirty = true;
  }
  // scroll position -> stop number (fractional while travelling) + progress inside the stop
  function read(y) {
    for (let i = 0; i < anchors.length; i++) {
      const [s, e] = anchors[i];
      if (y <= e) return y >= s || !i ? [i, clamp((y - s) / (e - s))] : [i - 1 + clamp((y - anchors[i - 1][1]) / (s - anchors[i - 1][1])), 0];
    }
    return [anchors.length - 1, 1];
  }
  const fit = (v, r) => Math.min((r[2] - r[0]) / v[2], (r[3] - r[1]) / v[3]);

  let peek = -1, p = 0, inner = 0, goalP = 0, goalIn = 0, dirty = true, last = 0, active = -1, shown = 1, S = 1, K = 1;
  function draw() {
    const i = Math.min(Math.floor(p), 9), f = p - i, e = ease(f), j = i + 1;
    const mixV = clamp(overrideMix);
    const shot = n => n === 4 && mixV > 0 ? shots[4].map((v, k) => mix(v, villaShot[k], mixV)) : shots[n];
    const A = shot(i), B = shot(j), reg = n => regions[n === 0 || (n === 10 && small.matches) ? 0 : 1];
    const ra = reg(i), rb = reg(j), sa = fit(A, ra), sb = fit(B, rb);
    const ta = i === 0 ? at(1) : at(i), tb = at(j), t = mix(ta, tb, e), b = along(t);
    // camera follows the ball, not a straight line, and lifts for long moves
    const pa = along(ta), pb = along(tb), pull = i === 0 || j === 10 ? 0 : .75;
    const cx = mix(A[0], B[0], e) + (b[0] - mix(pa[0], pb[0], e)) * pull, cy = mix(A[1], B[1], e) + (b[1] - mix(pa[1], pb[1], e)) * pull;
    const far = Math.hypot(A[0] - B[0], A[1] - B[1]) * Math.min(sa, sb) / Math.max(320, rb[2] - rb[0]);
    const lift = i === 0 || j === 10 ? 0 : clamp(far * .55, .08, .62) * Math.sin(Math.PI * e);
    S = Math.exp(mix(Math.log(sa), Math.log(sb), e) - lift) * (1 + .05 * inner);
    const rx = mix((ra[0] + ra[2]) / 2, (rb[0] + rb[2]) / 2, e), ry = mix((ra[1] + ra[3]) / 2, (rb[1] + rb[3]) / 2, e);
    const tx = rx - cx * S, ty = ry - cy * S;
    cam.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${S.toFixed(4)})`);
    svg.classList.toggle('far', S < .34);
    const k = S < .75 ? 1 : S < 1.05 ? .88 : S < 1.45 ? .74 : .62; if (k !== K) svg.style.setProperty('--k', K = k);
    walk.style.strokeDasharray = '1 1'; walk.style.strokeDashoffset = (1 - t).toFixed(4);
    walk.style.strokeWidth = (3.2 / S).toFixed(2);
    pins.forEach((d, k) => { d.style.transform = `translate(${(stops[k][0] * S + tx).toFixed(1)}px,${(stops[k][1] * S + ty).toFixed(1)}px)`; });
    ball.style.transform = `translate(${(b[0] * S + tx).toFixed(1)}px,${(b[1] * S + ty).toFixed(1)}px)`;
    const near = Math.round(p), on = near >= 1 && near <= 9 && Math.abs(p - near) < .3 ? near : 0;
    ball.style.visibility = on || p < 1 || p > 9.7 ? 'hidden' : 'visible';
    if (on !== active) {
      active = on;
      pins.forEach((d, k) => d.classList.toggle('on', k + 1 === on));
      links.forEach((a, k) => { a.classList.toggle('on', k + 1 === on); k + 1 === on ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
      clearTimeout(draw.t); if (on) draw.t = setTimeout(() => mark(on), 650);
    }
    view.classList.toggle('p-main', on === 4 && override !== 'villa'); view.classList.toggle('p-villa', on === 4 && override === 'villa');
  }
  function tick(now) {
    const dt = Math.min(64, now - last || 16); last = now;
    [goalP, goalIn] = read(scrollY);
    const fade = small.matches ? 1 : 1 - clamp(((scrollY - T) / innerHeight - .14) / .22);
    if (fade !== shown) { shown = fade; hero.style.opacity = fade; hero.style.visibility = fade ? '' : 'hidden'; $('.cap').style.opacity = fade > 0 && fade < 1 ? 0 : 1; }
    const want = override === 'villa' ? 1 : 0;
    if (still.matches) { const n = Math.round(goalP); if (n !== p || overrideMix !== want || dirty) { p = n; inner = 0; overrideMix = want; dirty = false; draw(); } }
    else {
      const k = 1 - Math.exp(-dt / 130), dp = goalP - p, di = goalIn - inner, dv = want - overrideMix;
      if (dirty || Math.abs(dp) > .0004 || Math.abs(di) > .002 || Math.abs(dv) > .002) {
        p = Math.abs(dp) < .0008 ? goalP : p + dp * k; inner += di * k; overrideMix += dv * (1 - Math.exp(-dt / 220)); dirty = false; draw();
      }
    }
    requestAnimationFrame(tick);
  }

  function jump(e) { const m = parseFloat(getComputedStyle(e).scrollMarginTop) || 0; window.lenis ? lenis.scrollTo(e, { offset: -m, duration: 1.6 }) : e.scrollIntoView(); }
  function go(n) { jump($('#stop-' + n)); }
  addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'), t = a && $(a.getAttribute('href')); if (t) { e.preventDefault(); jump(t); history.replaceState(null, '', a.hash); if (a.classList.contains('skip')) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } });

  // Scorecard
  const seen = new Set(), ticks = ['M6 18C10 22 13 27 15 30C20 18 27 9 35 4', 'M5 16C9 21 12 25 14 29C18 19 26 11 36 6', 'M7 19C11 22 12 26 15 31C19 20 25 10 33 3'];
  function mark(n) {
    if (seen.has(n)) return; seen.add(n); links[n - 1].classList.add('seen');
    const cell = $(`.score tr[data-n="${n}"] td:last-child`);
    cell.innerHTML = `<svg viewBox="0 0 40 34" role="img" aria-label="Seen"><path pathLength="1" d="${ticks[n % 3]}"/></svg>`;
    const left = 9 - seen.size;
    $('.tally').textContent = left ? `${seen.size} of 9 seen. ${left === 1 ? 'One stop is' : left + ' stops are'} still open.` : 'All nine seen.';
  }

  // Suites by size
  const told = ['3 or 4 bedrooms and a private pool. 5,000 sq ft. The eight villas are marked on the map.', '2,428 sq ft, about four times the size of a Garden View suite.', '874 sq ft.', '605 sq ft. Choose Garden View, Pool View or Sea View.'];
  const squares = $$('.plan i'), picks = $$('.pick button');
  const pick = k => { squares.forEach((q, n) => q.classList.toggle('on', n === k)); picks.forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k)); $('.told').textContent = told[k]; $('#told-go').href = ['suites/villas/', 'suites/legacy/', 'suites/luxury/', 'suites/'][k]; $('#told-go').textContent = ['See the villas', 'See the Legacy Suite', 'See the Luxury Suite', 'See the three suites this size'][k]; override = k === 0 ? 'villa' : null; dirty = true; };
  picks.forEach(b => b.addEventListener('click', () => pick(+b.dataset.k))); pick(3);

  // on narrow screens the pinned map covers the top half: keep keyboard focus below it
  $('.cards').addEventListener('focusin', e => {
    if (small.matches && e.target.matches(':focus-visible')) scrollBy(0, e.target.getBoundingClientRect().top - innerHeight * .72);
  });

  // what the resort offers: seven panoramas, one open at a time
  const offer = $('.offer'), strips = $$('.strip'); let held = -1, open = 0;
  const show = k => { if (k !== open) { strips[open].classList.remove('on'); strips[open = k].classList.add('on'); } };
  const turn = () => { if (small.matches || held >= 0) return; const r = offer.getBoundingClientRect(), q = clamp(-r.top / Math.max(1, r.height - innerHeight)); show(Math.min(6, Math.floor(q * 6.99))); };
  addEventListener('scroll', () => { held = -1; turn(); }, { passive: true });
  strips.forEach((s, k) => { s.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') show(held = k); }); s.addEventListener('focus', () => show(held = k)); });
  turn();

  // dates: writes the enquiry for the guest, nothing is stored
  const form = $('#dates'), iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), day = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const inD = form.elements.in, outD = form.elements.out; inD.min = day(0); inD.value = day(14); outD.value = day(17); outD.min = day(15);
  inD.addEventListener('change', () => { if (!inD.value) return; const d = new Date(inD.value + 'T12:00'); d.setDate(d.getDate() + 1); outD.min = iso(d); if (outD.value < outD.min) outD.value = outD.min; });
  form.addEventListener('submit', e => { e.preventDefault(); const f = v => new Date(v + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    location.href = 'mailto:goaresv@thelalit.com?subject=' + encodeURIComponent('Stay from ' + f(inD.value)) + '&body=' + encodeURIComponent(`Hello,\n\nPlease could you tell me what is available?\n\nArrive: ${f(inD.value)}\nLeave: ${f(outD.value)}\nGuests: ${form.elements.n.value}\n\nThank you`); });

  measure(); addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure);
  new ResizeObserver(measure).observe($('.cards'));
  [p, inner] = read(scrollY); if (still.matches) p = Math.round(p);
  requestAnimationFrame(tick);
})();
