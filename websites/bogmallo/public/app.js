(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';

/* ---------- Split-flap engine ----------
   Each cell is four half-tiles: the resting top and bottom, and a leaf that
   falls. Letters advance through the drum in order, as the real ones do. */
const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.+-';
const STEP = 82, MAXSTEPS = 7;
const busy = new Set();
let raf = 0;

class Cell {
  constructor(ch = ' ') {
    const e = this.el = document.createElement('span');
    e.className = 'c';
    [this.t, this.b, this.ft, this.fb] = ['t', 'b', 'ft', 'fb'].map(k => {
      const i = document.createElement('i'); i.className = k; e.append(i); return i;
    });
    this.goal = ch; this.rest(ch);
  }
  rest(ch) {
    this.cur = ch; this.t.textContent = this.b.textContent = ch;
    this.el.classList.remove('go'); this.seq = null; busy.delete(this);
  }
  to(ch, delay, now) {
    if (!DRUM.includes(ch)) ch = ' ';
    if (ch === this.goal) return;
    this.goal = ch;
    if (still.matches || now === undefined) return this.rest(ch);
    // a digit wheel for numbers, the full drum for everything else
    const drum = /\d/.test(this.cur) && /\d/.test(ch) ? '0123456789' : DRUM;
    const a = drum.indexOf(this.cur), n = drum.length;
    const dist = (drum.indexOf(ch) - a + n) % n || n;
    const count = Math.min(MAXSTEPS, Math.max(2, drum === DRUM ? Math.ceil(dist / 4) : dist));
    this.seq = Array.from({ length: count + 1 }, (_, k) => drum[(a + Math.round(dist * k / count)) % n]);
    this.start = now + delay; this.k = -1;
    busy.add(this);
    if (!raf) raf = requestAnimationFrame(tick);
  }
  frame(now) {
    const x = (now - this.start) / STEP;
    if (x < 0) return;
    const k = Math.floor(x), last = this.seq.length - 1;
    if (k >= last) { this.rest(this.seq[last]); clack(); return; }
    if (k !== this.k) {
      if (this.k >= 0) clack();
      this.k = k; this.cur = this.seq[k];
      this.t.textContent = this.fb.textContent = this.seq[k + 1];
      this.b.textContent = this.ft.textContent = this.seq[k];
      this.el.classList.add('go');
    }
    const p = x - k; // the leaf falls: slow off the pin, fast at the stop
    this.ft.style.transform = `scaleY(${p < .55 ? 1 - (p / .55) ** 2 : 0})`;
    this.fb.style.transform = `scaleY(${p < .55 ? 0 : (p - .55) / .45})`;
  }
}
function tick(now) {
  for (const c of [...busy]) c.frame(now);
  raf = busy.size ? requestAnimationFrame(tick) : 0;
}
function group(el, n) {
  el.replaceChildren();
  return Array.from({ length: n }, () => { const c = new Cell(); el.append(c.el); return c; });
}
function write(cells, text, base = 0, colDelay = 9) {
  const now = cells[0].el.offsetParent ? performance.now() : undefined;
  text = text.toUpperCase().padEnd(cells.length);
  cells.forEach((c, i) => c.to(text[i], base + i * colDelay, now));
}
const onView = (el, fn) => {
  const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .35 });
  io.observe(el);
};

/* ---------- Clatter, off until asked for ---------- */
let ac = null, buf = null, lastClack = 0;
function clack() {
  if (!ac) return;
  const t = ac.currentTime;
  if (t - lastClack < .014) return;
  lastClack = t;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = buf; s.playbackRate.value = .8 + Math.random() * .5;
  f.type = 'bandpass'; f.frequency.value = 1700 + Math.random() * 1500; f.Q.value = 1.1;
  g.gain.value = .1 + Math.random() * .08;
  s.connect(f).connect(g).connect(ac.destination); s.start();
}
const soundBtn = $('#sound');
soundBtn.addEventListener('click', () => {
  if (ac) { ac.close(); ac = null; }
  else {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC(); lastClack = 0;
    buf = ac.createBuffer(1, ac.sampleRate * .03, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 6;
  }
  soundBtn.textContent = ac ? 'Sound on' : 'Sound off';
  soundBtn.setAttribute('aria-pressed', !!ac);
  if (ac) { wipe(); draw(); } // let it be heard at once
});

/* ---------- What fits the day ---------- */
const PLANS = {
  drive:   ['To the hotel',  '10 min drive',  '10 minute drive'],
  yoga:    ['Beach yoga',    'The beach',     'The beach'],
  coffee:  ['Coffee + cake', 'Lounge Cafe',   'Lounge Café'],
  water:   ['Water sports',  'The beach',     'The beach'],
  scuba:   ['Scuba diving',  'Arabian Sea',   'Arabian Sea'],
  pool:    ['Infinity pool', 'Over the sea',  'Over the sea'],
  gazebo:  ['Poolside bite', 'Gazebo',        'Gazebo'],
  spa:     ['Spa treatment', 'Divinum Spa',   'Divinum Spa'],
  sunset:  ['Sunset walk',   'The beach',     'The beach'],
  grove:   ['Goan buffet',   'Coconut Grove', 'Coconut Grove'],
  palmera: ['Fine dining',   'La Palmera',    'La Palmera'],
  band:    ['Live band',     'Lara Laram',    'Lara Laram Restobar'],
  bed:     ['Lights out',    'Your room',     'Your room'],
  fun:     ['Fun Zone',      'Games + gym',   'Games and gym']
};
const ALL = [['AM', 'yoga'], ['AM', 'coffee'], ['AM', 'scuba'], ['DAY', 'water'], ['DAY', 'pool'], ['DAY', 'gazebo'], ['DAY', 'spa'], ['DAY', 'fun'], ['EVE', 'sunset'], ['EVE', 'grove'], ['EVE', 'palmera'], ['EVE', 'band'], ['LATE', 'bed']];
const KIND = { coffee: 'To eat', gazebo: 'To eat', grove: 'To eat', palmera: 'To eat', band: 'To hear', bed: 'To sleep' };
const h = (a, b = 0) => a * 60 + b;
const DAY1 = [[h(7), 'yoga'], [h(8, 30), 'coffee'], [h(9, 45), 'water'], [h(11, 30), 'pool'], [h(13), 'gazebo'], [h(15), 'spa'], [h(16, 30), 'pool'], [h(18), 'sunset'], [h(19, 30), 'grove'], [h(21), 'band'], [h(21, 45), 'band'], [h(22, 45), 'bed']];
const DAY2 = [[h(7), 'yoga'], [h(8, 30), 'coffee'], [h(10), 'scuba'], [h(12, 30), 'gazebo'], [h(14), 'pool'], [h(16), 'spa'], [h(18), 'sunset'], [h(19, 30), 'palmera'], [h(21), 'band']];
// First thing to do on arrival, by when you reach the hotel (before each limit)
const FIRST = [[h(5), 'bed'], [h(6, 45), 'yoga'], [h(10), 'coffee'], [h(11, 30), 'pool'], [h(14), 'gazebo'], [h(17, 15), 'pool'], [h(18, 15), 'sunset'], [h(20, 30), 'grove'], [h(22, 15), 'band'], [h(24), 'bed']];
const OPENING = {
  yoga: 'you could be doing yoga on the sand', coffee: 'you could be at coffee and cake', pool: 'you could be in the pool',
  gazebo: 'you could be at lunch by the pool', sunset: 'you could be watching the sun go down on the beach', grove: 'you could be at the Goan buffet', band: 'you could be listening to the band'
};
const clockOf = m => { m = (m % 1440 + 1440) % 1440; return String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const ROWS = 8;

function dayFrom(land) {
  const out = [], used = new Set(['drive']);
  const add = (abs, id) => { out.push({ abs, id }); if (id !== 'bed') used.add(id); };
  const leave = land + 45, there = leave + 10, free = there + 25;
  add(leave, 'drive');
  const tod = free % 1440, first = FIRST.find(f => tod < f[0])[1];
  add(free, first);
  const night = first === 'bed';
  // Small hours: sleep, then the same calendar day is still ahead
  const base = free >= 1440 || tod < h(5) ? Math.floor(free / 1440) * 1440 : 0;
  let after = night ? 0 : tod + 70;
  const crossed = free >= 1440 || (night && tod > h(12));
  if (!crossed) {
    let today = DAY1.filter(([t, id]) => t >= after && !(night && id === 'bed'));
    const seen = new Set(used); today = today.filter(([, id]) => !seen.has(id) && seen.add(id));
    if (today.length > ROWS - 2) today = today.filter(([, id]) => id !== 'gazebo');
    if (today.length > ROWS - 2) today = today.filter(([, id]) => id !== 'bed');
    for (const [t, id] of today) if (out.length < ROWS) add(t, id);
  }
  const next = crossed && free >= 1440 ? base : 1440;
  for (const [t, id] of DAY2) if (out.length < ROWS && !used.has(id)) add(next + t, id);
  return out.map(r => {
    const inDay = r.abs % 1440;
    const small = inDay < h(5) || r.abs < 1440 && inDay >= h(18, 30);
    return { id: r.id, time: clockOf(r.abs), when: small ? 'Tonight' : r.abs >= 1440 ? 'Tomorrow' : 'Today' };
  });
}

/* ---------- Board ---------- */
const store = {}, rowsEl = $('#rows'), rows = [];
document.querySelectorAll('#items article').forEach(a => { store[a.dataset.id] = a; });
let mode = 'day', land = 870, open = null;

function makeRow(i) {
  const li = document.createElement('li');
  li.innerHTML = `<h3><button type="button" class="row" aria-expanded="false" aria-controls="p${i}"><span class="sr"></span><span class="g time" aria-hidden="true"></span><span class="g plan" aria-hidden="true"></span><span class="g place" aria-hidden="true"></span><span class="g when" aria-hidden="true"></span><span class="sub" aria-hidden="true"></span><span class="ind" aria-hidden="true">${arrow}</span></button></h3><div class="panel" id="p${i}" hidden></div>`;
  rowsEl.append(li);
  const r = { li, btn: $('.row', li), sr: $('.sr', li), sub: $('.sub', li), panel: $('.panel', li),
    time: group($('.time', li), 5), plan: group($('.plan', li), 13), place: group($('.place', li), 13), when: group($('.when', li), 8) };
  r.btn.addEventListener('click', () => toggle(r));
  return r;
}
function close() {
  if (!open) return;
  open.btn.setAttribute('aria-expanded', 'false'); open.panel.hidden = true;
  store[open.id] && $('#items').append(store[open.id]);
  open = null;
}
function toggle(r) {
  const was = open === r, y = r.btn.getBoundingClientRect().top;
  close();
  if (!was) {
    r.panel.append(store[r.id]); r.panel.hidden = false;
    r.btn.setAttribute('aria-expanded', 'true'); open = r;
  }
  // keep the row under the thumb, then lift it if its panel would be cut off
  scrollBy(0, r.btn.getBoundingClientRect().top - y);
  if (open) {
    const top = $('.notice').offsetHeight, b = r.panel.getBoundingClientRect().bottom, at = r.btn.getBoundingClientRect().top;
    if (b > innerHeight) scrollBy(0, Math.min(b - innerHeight + 8, at - top - 4));
  }
}
function wipe() { rows.forEach(r => ['time', 'plan', 'place', 'when'].forEach(k => r[k].forEach(c => { c.goal = ' '; c.rest(' '); }))); }
function draw() {
  close();
  const list = mode === 'day' ? dayFrom(land) : ALL.map(([time, id]) => ({ id, time, when: KIND[id] || 'To do' }));
  while (rows.length < list.length) rows.push(makeRow(rows.length));
  rows.forEach((r, i) => {
    const d = list[i]; r.li.hidden = !d;
    if (!d) return;
    const [plan, place, full] = PLANS[d.id];
    r.id = d.id; r.btn.dataset.s = d.when.toUpperCase();
    const part = { AM: 'Morning', DAY: 'Daytime', EVE: 'Evening', LATE: 'Late' }[d.time];
    r.sr.textContent = `${part || d.time}, ${plan.replace('+', 'and')}, ${full}${d.when ? ', ' + d.when.toLowerCase() : ''}`;
    r.sub.textContent = full + (d.when ? ', ' + d.when.toLowerCase() : '');
    const base = i * 28;
    write(r.time, d.time, base); write(r.plan, plan, base + 45); write(r.place, place, base + 162); write(r.when, d.when, base + 279);
  });
  $('#boardh').textContent = mode === 'day' ? 'Your first day' : 'Everything here';
  $('.cols span:last-child').textContent = mode === 'day' ? 'When' : 'What for';
  if (mode === 'day') {
    const left = list.filter(d => d.when !== 'Tomorrow' && d.id !== 'bed' && d.id !== 'drive').length;
    const f = list[1];
    $('#answer').textContent = f.id === 'bed'
      ? `Land at ${clockOf(land)} and the answer is bed, barely 10 minutes away. We would start the morning with yoga on the sand.`
      : `Land at ${clockOf(land)} and ${OPENING[f.id]} by ${f.time}. ${left > 1 ? `${left} plans still fit today.` : 'That still fits today.'}`;
  }
}

/* ---------- Time picker ---------- */
const range = $('#land'), clockEl = $('#clock');
const digits = group(clockEl, 5); digits[2].el.classList.add('colon');
let wait = 0;
function setLand(v, soon) {
  land = (v + 1440) % 1440; range.value = land;
  range.setAttribute('aria-valuetext', clockOf(land));
  write(digits, clockOf(land), 0, 14);
  clearTimeout(wait);
  if (mode !== 'day') setMode('day', false);
  wait = setTimeout(draw, soon ? 0 : 170); // let the hand settle before the board turns
}
range.addEventListener('input', () => setLand(+range.value));
document.querySelectorAll('.step').forEach(b => b.addEventListener('click', () => setLand(land + +b.dataset.step)));
$('#now').addEventListener('click', () => {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':');
  setLand(Math.floor((p[0] * 60 + +p[1]) / 15) * 15, true);
});
function setMode(m, paint = true) {
  mode = m;
  $('#mDay').setAttribute('aria-pressed', m === 'day'); $('#mAll').setAttribute('aria-pressed', m === 'all');
  if (paint) draw();
}
$('#mDay').addEventListener('click', () => setMode('day'));
$('#mAll').addEventListener('click', () => setMode('all'));

/* ---------- Other flaps ---------- */
function flapify(el, start) {
  const text = el.textContent, cells = group(el, text.length);
  if (start) cells.forEach((c, i) => { c.goal = start[i]; c.rest(start[i]); });
  return () => write(cells, text, 0, 40);
}
const bigFlips = [...document.querySelectorAll('#big b')].map((b, i) => { const f = flapify(b, i ? '5' : '4'); b.style.display = 'flex'; return f; });
onView($('#big'), () => bigFlips.forEach(f => f()));
const nyeFlips = [...document.querySelectorAll('#nyeflaps b')].map(b => flapify(b));
onView($('#nyeflaps'), () => nyeFlips.forEach(f => f()));

/* ---------- Rooms ---------- */
const gates = [...document.querySelectorAll('#gates li')], pass = $('#pass'), passcol = $('#passcol');
const size = group($('#pSize'), 5), narrow = matchMedia('(max-width: 700px)');
let picked = null;
const side = m => 100 * Math.sqrt(m / 47.9);
gates.forEach(li => {
  const name = $('h3', li).textContent, b = document.createElement('button');
  b.type = 'button'; b.className = 'gate';
  b.innerHTML = `<span>${name}</span><span class="m">${li.dataset.m} m²</span><span class="bar" style="width:${li.dataset.m / 47.9 * 100}%"></span>`;
  li.replaceChildren(b); li.dataset.name = name;
  b.addEventListener('click', () => pick(narrow.matches && picked === li ? null : li, true));
});
function pick(li, user) {
  const y = li && li.getBoundingClientRect().top;
  picked = li;
  gates.forEach(g => {
    const b = $('.gate', g), on = g === li;
    b.removeAttribute(narrow.matches ? 'aria-pressed' : 'aria-expanded');
    b.setAttribute(narrow.matches ? 'aria-expanded' : 'aria-pressed', on);
  });
  if (!li) return pass.remove();
  if (narrow.matches) li.append(pass); else passcol.append(pass);
  if (user && narrow.matches) scrollBy(0, li.getBoundingClientRect().top - y);
  const d = li.dataset, img = $('#pImg');
  img.width = d.w; img.height = d.h; img.alt = d.alt; img.src = `images/${d.img}.webp`;
  $('#pCap').textContent = d.cap; $('#pName').textContent = d.name;
  $('#pView').textContent = d.view === 'Ask' ? 'Ask hotel' : d.view; $('#pG').textContent = d.g; $('#pNote').textContent = d.note;
  $('#pSizeSr').textContent = d.m; write(size, d.m, 0, 30);
  const s = side(d.m);
  $('#pArea').innerHTML = `<rect y="${100 - s}" width="${s}" height="${s}" fill="#ffc60a"/>` +
    gates.map(g => { const q = side(g.dataset.m); return `<rect y="${100 - q}" width="${q}" height="${q}" fill="none" stroke="#0b0b0b" stroke-width="${g === li ? 4 : .9}"/>`; }).join('');
}
const start = () => pick(gates[5]);
start(); narrow.addEventListener('change', () => pick(picked || gates[5]));

/* ---------- Go. ?land=2330 opens at a given time ---------- */
const q = (new URLSearchParams(location.search).get('land') || '').replace(':', '').match(/^([01]\d|2[0-3])([0-5]\d)$/);
if (q) land = Math.floor((q[1] * 60 + +q[2]) / 15) * 15;
/* The New Year's Eve section retires itself once 2027 begins in Goa. */
if (Date.now() >= Date.parse('2027-01-01T00:00:00+05:30')) document.querySelectorAll('#nye, a[href="#nye"]').forEach(e => e.remove());

const go = () => setLand(land, true);
document.fonts && document.fonts.load ? Promise.race([document.fonts.load('700 20px "B612 Mono"'), new Promise(r => setTimeout(r, 800))]).then(go, go) : go();
})();
