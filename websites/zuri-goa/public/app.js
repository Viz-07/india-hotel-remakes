(function () {
  'use strict';
  var L = window.Light, root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var phone = matchMedia('(max-width: 759px)');
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ramp = function (v, a, b) { return clamp((v - a) / (b - a), 0, 1); };

  var day = $('.day'), frame = $('.frame'), dial = $('.dial'), dialSvg = $('.dial svg');
  var moments = $$('.moment').map(function (el) { return { el: el, t: +el.dataset.t, name: el.dataset.name }; });
  var stops = moments.map(function (m) { return m.t; }), last = stops.length - 1;
  var nums = $$('[data-num]'), ap = $('[data-ap]'), themeMeta = $('meta[name=theme-color]');

  /* ---- small seeded random so the drawing is the same every visit ---- */
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  /* ---- drawing: stars, umbrellas, sun path, bulbs, wheel, dial ---- */
  (function draw() {
    var i, s = '';
    for (i = 0; i < 46; i++) s += '<circle cx="' + (rnd() * 100).toFixed(1) + '%" cy="' + (5 + rnd() * 85).toFixed(1) + '%" r="' + (0.5 + rnd() * 0.8).toFixed(2) + '"/>';
    $('.stars').innerHTML = s;

    s = '';
    for (i = 0; i < 26; i++) { var w = 12 + i * 3.2 + rnd() * 34, x = 100 - w / 2 + (rnd() - 0.5) * 30; s += '<rect x="' + x.toFixed(1) + '" y="' + (i * 3.8 + 1).toFixed(1) + '" width="' + w.toFixed(1) + '" height="1.5" rx=".7"/>'; }
    $('.glint').innerHTML = s;

    function umbrella(cx, top, r, foot) {
      var h = r * 0.62, d = 'M' + cx + ' ' + top, n = 22, k, a, straw = '';
      d += 'Q' + (cx + r * 0.42) + ' ' + (top + h * 0.42) + ' ' + (cx + r) + ' ' + (top + h);
      for (k = n; k >= 0; k--) { a = -1 + 2 * k / n; d += 'L' + (cx + a * r * (0.985 + rnd() * 0.03)).toFixed(1) + ' ' + (top + h + (k % 2 ? 11 : 1) + (1 - a * a) * 13 + rnd() * 4).toFixed(1); }
      d += 'Q' + (cx - r * 0.42) + ' ' + (top + h * 0.42) + ' ' + cx + ' ' + top + 'Z';
      for (k = 1; k < 14; k++) { a = -1 + 2 * k / 14; straw += 'M' + (cx + a * r * 0.16).toFixed(1) + ' ' + (top + h * 0.22).toFixed(1) + 'Q' + (cx + a * r * 0.52).toFixed(1) + ' ' + (top + h * 0.55).toFixed(1) + ' ' + (cx + a * r * 0.9).toFixed(1) + ' ' + (top + h * 0.98 + (1 - a * a) * 9).toFixed(1); }
      return '<ellipse class="cast" data-cx="' + cx + '" data-cy="' + foot + '" cx="0" cy="0" rx="' + r * 0.86 + '" ry="' + r * 0.17 + '"/><path class="pole" d="M' + cx + ' ' + (top + 6) + 'V' + foot + '"/><path class="t1" d="' + d + '"/><path class="t2" d="' + straw + '"/>';
    }
    function lounger(x, y, f) { return '<g class="lounge" transform="translate(' + x + ' ' + y + ') scale(' + f + ' 1)"><path class="pole" style="stroke-width:5" d="M0 0H58L82 -24M8 0V14M52 0V14"/></g>'; }
    $('.shade').innerHTML = umbrella(318, 34, 74, 150) + umbrella(118, 14, 108, 196) + lounger(30, 184, 1) + lounger(214, 184, -1);

    // The casino has no photograph on the hotel's site, so it is drawn: a roulette wheel, still.
    var N = 37, o = '<circle cx="200" cy="200" r="198" fill="#3a1a12"/><circle cx="200" cy="200" r="186" fill="#55281a"/><circle cx="200" cy="200" r="164" fill="#0d0b14"/>';
    function P(r, a) { a = (a - 90) * Math.PI / 180; return (200 + r * Math.cos(a)).toFixed(2) + ' ' + (200 + r * Math.sin(a)).toFixed(2); }
    for (i = 0; i < N; i++) {
      var a0 = i * 360 / N, a1 = (i + 1) * 360 / N, col = i === 0 ? '#1f7a56' : i % 2 ? '#b3261e' : '#17141f';
      o += '<path fill="' + col + '" stroke="#e8c27a" stroke-width="1" d="M' + P(158, a0) + 'A158 158 0 0 1 ' + P(158, a1) + 'L' + P(112, a1) + 'A112 112 0 0 0 ' + P(112, a0) + 'Z"/>';
    }
    o += '<circle cx="200" cy="200" r="135" fill="none" stroke="#e8c27a" stroke-width="1"/><circle cx="200" cy="200" r="111" fill="#6a3421"/>';
    for (i = 0; i < 8; i++) o += '<path d="M200 200L' + P(111, i * 45) + 'A111 111 0 0 1 ' + P(111, i * 45 + 22.5) + 'Z" fill="#7d4029"/><rect x="196" y="21" width="8" height="15" rx="4" fill="#e8c27a" transform="rotate(' + (i * 45 + 22.5) + ' 200 200)"/>';
    o += '<circle cx="200" cy="200" r="54" fill="#8a4a30"/><path d="M200 128V272M128 200H272" stroke="#e8c27a" stroke-width="11" stroke-linecap="round"/><circle cx="200" cy="200" r="25" fill="#e8c27a"/><circle cx="200" cy="200" r="13" fill="#b98d42"/><circle cx="' + P(124, 4.86 * 7).split(' ')[0] + '" cy="' + P(124, 4.86 * 7).split(' ')[1] + '" r="8.5" fill="#fff8ea"/>';
    $('.wheel').innerHTML = o;

    // Dial: 24 hours, noon on top. The top half is the white hotel, the bottom half the dark one.
    s = '<g class="face"><circle class="d-night" r="116"/><path class="d-day" d="M-116 0A116 116 0 0 1 116 0Z"/>';
    var c = Math.cos(Math.PI / 6), n = Math.sin(Math.PI / 6); // 2am to 6am: nothing to show
    s += '<path class="d-off" d="M0 0L' + (-116) + ' 0A116 116 0 0 0 ' + (-116 * n) + ' ' + (116 * c) + 'Z"/>';
    for (i = 6; i <= 26; i++) {
      var night = i > 18, cls = night ? 'on-night' : 'on-day', big = i % 3 === 0 || i === 26, ang = (i - 12) * 15;
      var isStop = stops.indexOf(i) > -1;
      s += '<g transform="rotate(' + ang + ')">' + (isStop ? '<circle class="' + cls + '" cy="-104" r="3.6"/>' : '<path stroke="' + (night ? '#fff4e2' : '#1b1726') + '" stroke-width="1.2" d="M0 -108V-100"/>');
      if (big) s += '<text class="' + cls + '" y="-84" data-a="' + ang + '" transform="rotate(0 0 -84)">' + ((i - 1) % 12 + 1) + (i === 6 || i === 26 ? 'am' : i === 18 ? 'pm' : '') + '</text>';
      s += '</g>';
    }
    s += '</g><circle class="d-ring" r="118"/><g class="hand"><path class="d-hand" d="M0 0V-92"/><circle class="d-knob" cy="-104" r="9.5"/></g>';
    dialSvg.innerHTML = s;
  })();
  var face = $('.face'), hand = $('.hand'), handLine = $('.d-hand'), casts = $$('.cast'), bulbs = [];

  function strings() {
    var svg = $('.bulbs'), W = innerWidth, H = frame.offsetHeight, m = phone.matches, s = '', id = 0;
    var top = hd;
    var runs = m ? [[-10, top - 3, W * 0.62, top + 1, 9], [W * 0.62, top + 1, W + 10, top - 6, 7]]
      : [[-20, top + 24, W * 0.36, top + 8, H * 0.075], [W * 0.36, top + 8, W * 0.72, top + 22, H * 0.085], [W * 0.72, top + 22, W + 20, top + 2, H * 0.06]];
    runs.forEach(function (r) {
      var x0 = r[0], y0 = r[1], x1 = r[2], y1 = r[3], sag = r[4], n = Math.round((x1 - x0) / (m ? 27 : 44)), d = '', b = '';
      for (var i = 0; i <= n; i++) {
        var k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + sag * 4 * k * (1 - k);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
        if (i < n) b += '<g data-b="' + (id++) + '"><circle class="h" cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="' + (m ? 13 : 24) + '"/><circle class="b" cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="' + (m ? 2.3 : 3.5) + '"/></g>';
      }
      s += '<path d="' + d + '"/>' + b;
    });
    svg.innerHTML = '<defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd98f" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc46a" stop-opacity=".38"/><stop offset="1" stop-color="#ffb454" stop-opacity="0"/></radialGradient></defs>' + s; bulbs = $$('g', svg); litCount = -1;
  }
  var litCount = -1;

  /* ---- scroll is time ---- */
  // Time slows near each stop and never quite stops, so the clock keeps ticking while you read.
  function ease(f) { return 0.1 * f + 0.9 * (f * f * f * (f * (6 * f - 15) + 10)); }
  function timeAt(p) { p = clamp(p, 0, last); var i = Math.min(last - 1, Math.floor(p)); return stops[i] + (stops[i + 1] - stops[i]) * ease(p - i); }
  function posAt(t) { var lo = 0, hi = last; for (var i = 0; i < 30; i++) { var m = (lo + hi) / 2; if (timeAt(m) < t) lo = m; else hi = m; } return (lo + hi) / 2; }
  var step = 1, dayTop = 0, hd = 0, hz = 0;
  function measure() {
    var h = frame.offsetHeight; step = h * (phone.matches ? 0.95 : 1.05);
    day.style.height = Math.round(step * last + h) + 'px';
    dayTop = day.getBoundingClientRect().top + scrollY;
    hd = parseFloat(getComputedStyle(root).getPropertyValue('--hd')); hz = parseFloat(getComputedStyle($('.sea')).top);
    strings(); shown = -1; tick();
  }
  function target() { return clamp((scrollY - dayTop) / step, 0, last); }
  function go(p, instant) { scrollTo({ top: dayTop + p * step, behavior: instant || calm.matches ? 'instant' : 'smooth' }); }

  function clock(t) {
    var m = Math.round(t * 12) * 5, h = Math.floor(m / 60) % 24, mm = m % 60;
    return { n: ((h + 11) % 12 + 1) + ':' + (mm < 10 ? '0' : '') + mm, a: h < 12 ? 'am' : 'pm' };
  }

  var pos = 0, shown = -1, raf = 0, dragging = false, current = -1, lastClock = '';
  var stage = $('.stage');
  function set(k, v) { (k.indexOf('--ink') ? stage : root).style.setProperty(k, v); }

  function paint(p) {
    var t = timeAt(p), c = L.at(t), css = L.css, i;
    set('--top', css(c.top)); set('--mid', css(c.mid)); set('--hor', css(c.hor));
    set('--seaFar', css(c.seaFar)); set('--seaNear', css(c.seaNear)); set('--sand', css(c.sand));
    set('--num', css(c.num)); set('--inkSky', css(c.inkSky)); set('--inkSand', css(c.inkSand));
    set('--wet', css(L.mixRgb(c.sand, c.seaNear, 0.42)));
    set('--foam', css(L.mixRgb(c.seaNear, [255, 255, 255], c.day ? 0.85 : 0.22)));
    var thatch = L.mixRgb([96, 66, 44], c.sand, c.day ? 0.12 : 0.35);
    if (!c.day) thatch = L.mixRgb(thatch, [8, 7, 14], ramp(t, 18.5, 19.4) * 0.72);
    set('--thatch', css(thatch)); set('--thatch2', css(L.mixRgb(thatch, c.day ? [255, 240, 205] : [255, 205, 130], c.day ? 0.4 : 0.16)));
    set('--far', css(L.mixRgb(c.seaFar, [20, 14, 26], c.day ? 0.62 : 0.5)));
    set('--cast', css(L.mixRgb(c.sand, [40, 26, 60], 0.55), 0.62 * (1 - ramp(t, 17.9, 18.5)) * (0.35 + 0.65 * ramp(t, 6, 11))));
    set('--wire', css(L.mixRgb(c.top, c.day ? [40, 34, 60] : [255, 255, 255], c.day ? 0.45 : 0.25)));
    set('--stars', ramp(t, 19, 21.5) * 0.7);

    // Varca faces west: the morning sun is behind you, the afternoon sun comes down into the sea at six.
    var set6 = ramp(t, 14, 18), D = phone.matches ? 62 : 118;
    var y0 = hd + D * 0.62, y = y0 + (hz - D * 0.3 - y0) * Math.pow(set6, 1.12) + ramp(t, 18, 18.42) * D * 1.05;
    set('--sund', D + 'px'); set('--suny', y.toFixed(1) + 'px');
    set('--sunx', (phone.matches ? 84 - 6 * set6 : 54.5 - 2 * set6).toFixed(2) + 'vw');
    set('--suncut', clamp((y + D / 2 - hz) / D * 100, 0, 100).toFixed(1) + '%');
    set('--suno', t < 18.5 ? ramp(t, 14, 15.4) : 0);
    set('--sunc', css(L.mixRgb([255, 253, 240], [255, 236, 150], ramp(t, 15.5, 18))));
    set('--glowo', (ramp(t, 14, 17.6) * (1 - ramp(t, 18, 18.4)) * 0.8).toFixed(3));
    set('--glint', (ramp(t, 14, 17.4) * (1 - ramp(t, 18.1, 18.45)) * 0.75).toFixed(3));

    // Umbrella shadows: toward the sea in the morning, short at noon, long toward you by evening.
    var along = clamp((t - 12.5) / 5.5, -1, 1);
    casts.forEach(function (e) {
      var len = Math.abs(along);
      e.setAttribute('transform', 'translate(' + (+e.dataset.cx - along * 34).toFixed(1) + ' ' + (+e.dataset.cy + along * 34).toFixed(1) + ') rotate(' + (-along * 9).toFixed(1) + ') scale(' + (0.92 + len * 0.3).toFixed(2) + ' ' + (0.9 + len * 0.55).toFixed(2) + ')');
    });

    // Lamps come on one after another from the minute the page goes dark.
    var lit = c.day ? 0 : Math.max(1, Math.round(bulbs.length * ramp(t, L.FLIP, L.FLIP + 0.3)));
    if (lit !== litCount) { bulbs.forEach(function (b, k) { b.setAttribute('class', k < lit ? 'on' : ''); }); root.classList.toggle('lamps', !c.day); litCount = lit; }

    var k = clock(t), label = k.n + ' ' + k.a;
    if (label !== lastClock) { nums.forEach(function (n) { n.textContent = k.n; }); ap.textContent = k.a; lastClock = label; }

    var near = Math.round(p);
    for (i = 0; i <= last; i++) {
      moments[i].el.classList.toggle('on', i === near); // words swap whole, so they are never read half faded
    }
    if (near !== current) {
      current = near;
      $$('.top nav a').forEach(function (a) { if (a.hash === '#' + moments[near].el.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      [near, near + 1].forEach(function (j) { var im = moments[j] && $('img', moments[j].el); if (im) im.loading = 'eager'; });
      themeMeta.content = '#' + c.top.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
    }
    var ang = (t - 12) * 15, wheel = phone.matches;
    face.setAttribute('transform', wheel ? 'rotate(' + -ang + ')' : '');
    hand.setAttribute('transform', wheel ? '' : 'rotate(' + ang + ')');
    handLine.setAttribute('stroke', wheel ? 'none' : t > 18 ? '#fff4e2' : '#1b1726');
    dial.setAttribute('aria-valuenow', t.toFixed(2));
    dial.setAttribute('aria-valuetext', label + ', ' + moments[near].name);
    if (p > 0.3) root.classList.add('turned');
  }
  function labels() {
    // Fixed dial: labels stand upright, and the two sixes step clear of the line. Thumb wheel: labels follow the rim.
    $$('.dial text').forEach(function (x) {
      var a = +x.dataset.a, nudge = a === -90 ? 9 : a === 90 || a > 200 ? -9 : 0;
      x.setAttribute('transform', phone.matches ? 'rotate(' + nudge + ')' : 'rotate(' + nudge + ') rotate(' + (-a - nudge) + ' 0 -84)');
    });
  }

  var before = 0;
  function tick(now) {
    raf = 0;
    var dt = Math.min(100, Math.max(8, (now || 0) - before)); before = now || 0;
    var to = target(), d = to - pos;
    pos = calm.matches || dragging || Math.abs(d) < 0.0015 ? to : pos + d * (1 - Math.exp(-dt / 95));
    if (pos !== shown) { paint(pos); shown = pos; }
    if (pos !== to) queue();
  }
  function queue() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', queue, { passive: true });
  var lastW = 0, lastH = 0;
  function resized() {
    var w = innerWidth, h = frame.offsetHeight; if (w === lastW && h === lastH) return;
    var keep = target(), inside = lastW && scrollY < dayTop + step * last + 2; lastW = w; lastH = h;
    labels(); measure(); if (inside) go(keep, true);
  }
  addEventListener('resize', resized);

  /* ---- the dial: drag, click, arrow keys ---- */
  var start = null;
  function hourFrom(e) {
    var r = dial.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
    var a = Math.atan2(dx, -dy) * 180 / Math.PI; // 0 at the top
    if (phone.matches) return clamp(timeAt(pos) + a / 15, 6, 26);
    var t = 12 + a / 15; if (t < 4) t += 24; // 2am to 6am is dead ground: go to the nearer end
    return clamp(t, 6, 26);
  }
  dial.addEventListener('pointerdown', function (e) {
    if (e.button) return;
    start = { x: e.clientX, y: e.clientY, t: timeAt(target()), moved: false };
    dial.setPointerCapture(e.pointerId);
  });
  dial.addEventListener('pointermove', function (e) {
    if (!start) return;
    if (!start.moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) return;
    start.moved = dragging = true; root.classList.add('turned');
    var t;
    if (phone.matches) t = start.t - (e.clientX - start.x) / (dial.offsetWidth / 2 * Math.PI / 12);
    else { t = hourFrom(e); var was = timeAt(pos); if (Math.abs(t - was) > 10) t = was > 16 ? 26 : 6; } // no jumping across the gap
    go(posAt(clamp(t, 6, 26)), true); queue();
  });
  function drop(e) {
    if (!start) return;
    var p = start.moved ? target() : e.type === 'pointerup' ? posAt(hourFrom(e)) : null;
    start = null; dragging = false;
    if (p !== null) go(Math.round(p)); // settle on the nearest thing to read
  }
  dial.addEventListener('pointerup', drop); dial.addEventListener('pointercancel', drop);
  // Past 2am the written day covers the dial: bring the stage back so keyboard focus can be seen.
  dial.addEventListener('focus', function () { if (dial.matches(':focus-visible') && scrollY > dayTop + step * last + 1) go(last, true); });
  var aim = null, aimTimer;
  dial.addEventListener('keydown', function (e) {
    var from = aim == null ? Math.round(target()) : aim, n;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n = from + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n = from - 1;
    else if (e.key === 'PageUp') n = from + 3; else if (e.key === 'PageDown') n = from - 3;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = last; else return;
    e.preventDefault(); aim = clamp(n, 0, last); go(aim);
    clearTimeout(aimTimer); aimTimer = setTimeout(function () { aim = null; }, 900);
  });

  /* ---- links to a moment, keyboard focus, deep links ---- */
  function indexOf(id) { for (var i = 0; i <= last; i++) if (moments[i].el.id === id) return i; return -1; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var i = indexOf(a.hash.slice(1)); if (i < 0) return;
    e.preventDefault(); history.replaceState(null, '', a.hash); go(i, Math.abs(i - target()) > 4 && a.closest('.morning'));
  });
  frame.addEventListener('focusin', function (e) {
    var i = indexOf(e.target.closest('.moment').id);
    if (i !== Math.round(target())) go(i);
  });

  /* ---- what do you want to wake up to? ---- */
  var ROOMS = {
    garden: ['room-garden', 'Superior Room', 'Superior Room: a couple having breakfast in bed beside an arched window'],
    pool: ['room-pool', 'Premium Room', 'Premium Room, with an arched door open to the greenery outside'],
    lawns: ['room-lawns', 'Deluxe Room', 'Deluxe Room, with white curtains drawn back from an arched door'],
    living: ['suite-living', 'Executive Suite, the living area', 'Executive Suite living area, with a corner sofa and a dining table'],
    bar: ['suite-zuri', 'Zuri Suite', 'Zuri Suite bedroom, with a four-poster bed and a lit room beyond the door']
  };
  function room(key) {
    $$('[data-room]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.room === key)); });
    $$('[data-answer]').forEach(function (p) { p.classList.toggle('on', p.dataset.answer === key); });
    var r = ROOMS[key], im = $('[data-roomimg]');
    im.src = 'images/' + r[0] + '.webp'; im.alt = r[2]; $('[data-roomcap]').textContent = r[1];
  }
  $$('[data-room]').forEach(function (b) { b.addEventListener('click', function () { room(b.dataset.room); }); });
  room('garden');

  /* ---- what time is it at the hotel? ---- */
  (function () {
    var btn = $('[data-now]'), t;
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':');
      t = +parts[0] + parts[1] / 60;
    } catch (e) { return; }
    if (t < 2) t += 24;
    var h = Math.floor(t) % 24, label = ((h + 11) % 12 + 1) + ':' + ('0' + Math.floor(t % 1 * 60)).slice(-2) + (h < 12 ? ' am' : ' pm');
    if (t < 6.5) return;
    btn.textContent = 'It is ' + label + ' in Goa. Go to now.';
    btn.parentNode.hidden = false;
    btn.addEventListener('click', function () { go(Math.round(posAt(t))); });
  })();

  history.scrollRestoration = 'manual';
  resized();
  var first = indexOf(location.hash.slice(1));
  if (first > 0) { go(first, true); pos = first; }
  tick();
  if (document.fonts) document.fonts.ready.then(function () { shown = -1; queue(); });
})();
