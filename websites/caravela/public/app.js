/* Caravela concept: lateral walk, ruler, the roof that will not pass the trees, room windows. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wide = matchMedia('(min-width:900px) and (min-height:540px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const walk = $('.walk'), stage = $('#stage'), world = $('#world'), foot = $('.foot'), mark = $('#mark');
  const places = $$('.place'), links = $$('.ruler a'), rail = $('.rail');
  let dist = 0, x = 0, raf = 0, tops = [];
  const PACE = .74; // scroll pixels per pixel travelled

  /* photographs: shutters open, pictures drift, and four windows grow to fill the screen */
  const wins = $$('.win'), vistas = $$('.vista'), ease = t => t * t * (3 - 2 * t), lim = v => Math.max(0, Math.min(1, v));
  const peek = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('opened'); peek.unobserve(e.target) } }), { threshold: .3 });
  wins.forEach(w => peek.observe(w));
  function look() {
    if (calm.matches) return; const w = innerWidth, h = innerHeight, side = wide.matches;
    const jobs = [];
    wins.forEach(n => { const r = n.getBoundingClientRect(); if (r.right > 0 && r.left < w && r.bottom > 0 && r.top < h) jobs.push([n, '--d', (.5 - (side ? (r.left + r.width / 2) / w : (r.top + r.height / 2) / h)).toFixed(3)]) });
    vistas.forEach(n => { const r = n.getBoundingClientRect(); if (r.right < -9 || r.left > w + 9 || r.bottom < -9 || r.top > h + 9) return;
      const t = side ? (w - r.left) / w : (h - r.top) / h, q = side ? lim((t - .72) / .6) : lim((t - .4) / .56);
      jobs.push([n, '--q', q.toFixed(3)], [n, '--e', (ease(q) ** 1.6).toFixed(4)], [n, '--v', q > .995 ? 'hidden' : 'visible']) });
    jobs.forEach(([n, k, v]) => n.style.setProperty(k, v));
  }
  function measure() {
    if (wide.matches) {
      dist = Math.max(0, world.scrollWidth - innerWidth);
      const last = places.at(-1); dist = Math.max(0, last.offsetLeft + last.offsetWidth - innerWidth);
      walk.style.height = Math.round(dist * PACE + innerHeight) + 'px';
      tops = places.map(p => Math.min(1, p.offsetLeft / dist));
      links.forEach((a, i) => a.parentNode.style.setProperty('--p', (tops[i] * 100).toFixed(2) + '%'));
    } else {
      walk.style.height = ''; world.style.transform = ''; x = 0; foot.classList.remove('on');
      tops = places.map(p => p.getBoundingClientRect().top + scrollY - 54);
    }
    tick(true);
  }
  const goal = () => Math.min(dist, Math.max(0, scrollY / PACE));
  function tick(jump) {
    raf = 0; let f, cur = 0;
    if (wide.matches) {
      const g = goal(); x = (jump === true || calm.matches) ? g : x + (g - x) * .115;
      if (Math.abs(g - x) < .4) x = g; else raf = requestAnimationFrame(tick);
      world.style.transform = `translate3d(${-x.toFixed(2)}px,0,0)`;
      f = dist ? x / dist : 0;
      places.forEach((p, i) => { if (p.offsetLeft <= x + innerWidth * .42) cur = i });
      if (f > .985) cur = places.length - 1;
      foot.classList.toggle('on', x > dist - 60);
      places.forEach(p => { if (p.offsetLeft < x + innerWidth * .8 && p.offsetLeft + p.offsetWidth > x) p.classList.add('in') });
    } else {
      const y = scrollY; f = 0;
      tops.forEach((t, i) => { if (t <= y + innerHeight * .4) cur = i; if (t < y + innerHeight * .85) places[i].classList.add('in') });
      const n = places.length, next = tops[cur + 1] ?? document.documentElement.scrollHeight - innerHeight * .6;
      const a = links[cur].getBoundingClientRect(), b = links[Math.min(n - 1, cur + 1)].getBoundingClientRect();
      const q = Math.max(0, Math.min(1, (y + innerHeight * .4 - tops[cur]) / Math.max(1, next - tops[cur])));
      f = (a.left + a.width / 2 + (cur < n - 1 ? (b.left + b.width / 2 - a.left - a.width / 2) * q : 0)) / innerWidth;
    }
    look(); mark.style.left = (f * 100).toFixed(2) + '%';
    links.forEach((a, i) => i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(tick) };
  addEventListener('scroll', ask, { passive: true });
  let rt; const again = () => { clearTimeout(rt); rt = setTimeout(measure, 120) };
  addEventListener('resize', again); wide.addEventListener('change', measure); document.fonts?.ready.then(measure); addEventListener('load', measure);

  function goTo(id, smooth = true) {
    const p = document.getElementById(id); if (!p || !p.classList.contains('place')) return false;
    // the last place is wider than the screen: go to the end of the walk so the booking block is whole
    const y = wide.matches ? (p === places.at(-1) ? dist : Math.min(p.offsetLeft, dist)) * PACE : p.getBoundingClientRect().top + scrollY - 54;
    scrollTo({ top: Math.round(y), behavior: smooth && !calm.matches ? 'smooth' : 'instant' }); return true;
  }
  addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1);
    if (goTo(id)) { e.preventDefault(); history.replaceState(null, '', '#' + id);
      if (a.classList.contains('skip')) { const h = $('#' + id + ' h2'); h.tabIndex = -1; h.focus({ preventScroll: true }) } }
  });
  // keyboard focus brings its place into view
  world.addEventListener('focusin', e => {
    if (!wide.matches || !e.target.matches(':focus-visible')) return;
    const r = e.target.getBoundingClientRect(); if (r.left > 40 && r.right < innerWidth - 40) return;
    scrollTo({ top: (x + r.left - innerWidth * .35) * PACE, behavior: 'instant' }); stage.scrollLeft = 0;
  });
  addEventListener('keydown', e => {
    if (!wide.matches || e.altKey || e.ctrlKey || e.metaKey || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault(); scrollBy({ top: (e.key === 'ArrowRight' ? 1 : -1) * innerWidth * .4 * PACE, behavior: calm.matches ? 'instant' : 'smooth' });
  });
  // sideways trackpads and a hand on the paper both work
  stage.addEventListener('wheel', e => { if (wide.matches && !e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); scrollBy({ top: e.deltaX * PACE, behavior: 'instant' }) } }, { passive: false });
  let pan = null; stage.style.touchAction = 'pan-y';
  stage.addEventListener('pointerdown', e => { if (wide.matches && e.button === 0 && !e.target.closest('a,button,#lift,p,h1,h2,li,figcaption')) pan = { x: e.clientX, y: scrollY } });
  addEventListener('pointermove', e => { if (pan) scrollTo({ top: pan.y + (pan.x - e.clientX) * PACE, behavior: 'instant' }) });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { pan = null });
  stage.addEventListener('dragstart', e => e.preventDefault());

  /* The rule: pull the roof up and the tree line sends it back. Units are drawing units. */
  const lift = $('#lift'), line = $('#line1'), btn = $('#raise'), say = $('#raise-say');
  const FREE = 88, TIP = 1090; let up = 0, anim = 0, hold = null;
  function set(v, wob = 0) {
    up = Math.max(0, v); lift.setAttribute('transform', `translate(0 ${(-up).toFixed(2)})`);
    const b = Math.max(0, up - FREE) + wob, l = TIP - 300, r = TIP + 300;
    line.setAttribute('d', Math.abs(b) < .1 ? 'M0 190H1600' : `M0 190H${l}Q${TIP - 150} 190 ${TIP - 78} ${(190 - b * .9).toFixed(1)}L${TIP} ${(190 - b).toFixed(1)}L${TIP + 78} ${(190 - b * .9).toFixed(1)}Q${TIP + 150} 190 ${r} 190H1600`);
  }
  function play(fn) { cancelAnimationFrame(anim); const t0 = performance.now(); const step = t => { if (fn((t - t0) / 1000)) anim = requestAnimationFrame(step) }; anim = requestAnimationFrame(step) }
  function drop(from) { // falls back, line rings like a string
    const k = Math.max(0, from - FREE);
    play(s => { const y = from * Math.max(0, 1 - Math.pow(s / .75, 2.2)); const w = -k * Math.exp(-s * 3.2) * Math.cos(s * 34) ;
      set(y, y > FREE ? 0 : w); if (s < 1.9) return true; set(0); btn.disabled = false; return false });
  }
  const told = 'The roof reached the tree line and came back down.';
  function tryFloor() {
    btn.disabled = true; say.textContent = '';
    if (calm.matches) { set(FREE); setTimeout(() => { set(0); btn.disabled = false; say.textContent = told }, 900); return }
    play(s => { const t = Math.min(1, s / 1.15), e = 1 - Math.pow(1 - t, 3); set((FREE + 32) * e); if (t < 1) return true; drop(FREE + 32); say.textContent = told; btn.textContent = 'Try it again'; return false });
  }
  btn.hidden = false; btn.addEventListener('click', tryFloor);
  lift.addEventListener('click', () => { if (!wide.matches && !btn.disabled) tryFloor() });
  lift.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || btn.disabled) return; e.preventDefault(); e.stopPropagation(); cancelAnimationFrame(anim);
    const s = lift.ownerSVGElement.getBoundingClientRect().height / 840; hold = { y: e.clientY + up * s, s }; lift.classList.add('held'); lift.setPointerCapture(e.pointerId);
  });
  lift.addEventListener('pointermove', e => { if (!hold) return; const v = (hold.y - e.clientY) / hold.s; set(v <= FREE ? v : FREE + 34 * (1 - Math.exp(-(v - FREE) / 70))) });
  for (const t of ['pointerup', 'pointercancel']) lift.addEventListener(t, () => { if (!hold) return; hold = null; lift.classList.remove('held'); if (up > 1) { btn.disabled = true; drop(up); } });

  /* rooms: pointing changes the window, clicking walks through it */
  const img = $('#roomimg'), cap = $('#roomcap'), door = $('#roomwin .open'), pane = $('#roomwin .pane'), items = $$('#roomlist li');
  const pick = li => {
    if (li.classList.contains('now')) return; items.forEach(o => { o.classList.toggle('now', o === li); o.firstChild.classList.toggle('on', o === li) });
    const n = new Image(); n.src = `images/room-${li.dataset.i}.webp`;
    const show = () => { if (!li.classList.contains('now')) return; img.src = n.src; img.alt = li.dataset.a; img.animate?.([{ opacity: .2 }, { opacity: 1 }], 420) };
    n.decode ? n.decode().then(show, show) : n.onload = show;
    door.href = li.firstChild.href; $('.plate', pane).textContent = li.textContent;
    cap.innerHTML = ''; const s = document.createElement('b'); s.textContent = li.textContent; cap.append(s, ' ' + li.dataset.t);
  };
  items.forEach(li => {
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pick(li) }); li.addEventListener('focusin', () => pick(li));
    li.firstChild.addEventListener('click', () => { pick(li); const r = pane.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) pane.style.viewTransitionName = 'door' });
  });
  addEventListener('pageshow', () => { pane.style.viewTransitionName = '' });
  pick(items[8]);

  /* Lazy loading misjudges a sideways strip, so fetch the rest once the first view is in. */
  const fill = () => { if (wide.matches) document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); };
  if (document.readyState === 'complete') fill(); else addEventListener('load', fill);
  wide.addEventListener('change', fill);

  measure(); if (location.hash) requestAnimationFrame(() => goTo(location.hash.slice(1), false));
})();
