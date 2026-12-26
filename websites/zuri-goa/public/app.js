/* One day. The page's own colours come from the hour (light.js), and the hour comes from how far you have read. */
(function () {
  'use strict';
  var L = window.Light, root = document.documentElement, $ = function (s) { return document.querySelector(s); }, all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var secs = all('[data-t]'), line = $('.sunline'), dot = line.querySelector('span'), lab = line.querySelector('em'), meta = $('meta[name=theme-color]');
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); }, marks = [], last = -1, raf = 0, drag = false;
  function measure() { marks = secs.map(function (s, i) { var r = s.getBoundingClientRect(), y = r.top + scrollY; return [i ? y - innerHeight * .35 : 0, +s.dataset.t]; }); marks.push([document.documentElement.scrollHeight - innerHeight, 26]); last = -1; ask(); }
  function hour(y) { for (var i = 0; i < marks.length - 1; i++) if (y < marks[i + 1][0]) { var f = clamp((y - marks[i][0]) / Math.max(1, marks[i + 1][0] - marks[i][0]), 0, 1); return marks[i][1] + (marks[i + 1][1] - marks[i][1]) * f; } return 26; }
  function place(t) { for (var i = 0; i < marks.length - 1; i++) if (t <= marks[i + 1][1]) { var g = marks[i + 1][1] - marks[i][1]; return marks[i][0] + (marks[i + 1][0] - marks[i][0]) * (g ? (t - marks[i][1]) / g : 0); } return marks[marks.length - 1][0]; }
  function say(t) { var m = Math.round(t * 12) * 5, h = Math.floor(m / 60) % 24, n = m % 60; return ((h + 11) % 12 + 1) + ':' + (n < 10 ? '0' : '') + n + (h < 12 ? ' am' : ' pm'); }
  function paint() {
    raf = 0; var t = hour(scrollY); if (Math.abs(t - last) < .004) return; last = t;
    var c = L.at(t), css = L.css, st = root.style;
    st.setProperty('--bg', css(c.sand)); st.setProperty('--fg', css(c.inkSand)); st.setProperty('--hi', css(c.num)); st.setProperty('--sky', css(c.hor));
    dot.style.left = (t - 6) * 5 + '%'; lab.textContent = say(t); root.classList.toggle('dark', !c.day); line.classList.toggle('end', t > 23.4);
    line.setAttribute('aria-valuenow', t.toFixed(2)); line.setAttribute('aria-valuetext', say(t)); meta.content = css(c.sand);
  }
  function ask() { if (!raf) raf = requestAnimationFrame(paint); }
  function go(t, now) { var y = place(clamp(t, 6, 26)); window.lenis ? lenis.scrollTo(y, now ? { immediate: true } : { duration: 1.4 }) : scrollTo(0, y); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure); measure(); if (document.fonts) document.fonts.ready.then(measure);
  var at = function (e) { var r = line.getBoundingClientRect(); return 6 + 20 * clamp((e.clientX - r.left) / r.width, 0, 1); };
  line.addEventListener('pointerdown', function (e) { if (e.button) return; drag = false; line.setPointerCapture(e.pointerId); line.dataset.x = e.clientX; });
  line.addEventListener('pointermove', function (e) { if (!line.hasPointerCapture(e.pointerId)) return; if (Math.abs(e.clientX - line.dataset.x) > 4) drag = true; if (drag) go(at(e), true); });
  line.addEventListener('pointerup', function (e) { if (!drag) go(at(e)); });
  line.addEventListener('keydown', function (e) { var k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 }[e.key], t = k ? last + k : e.key === 'Home' ? 6 : e.key === 'End' ? 26 : null; if (t === null) return; e.preventDefault(); go(t); });

  /* rooms: the view opens like the sun coming round */
  var rows = all('.wake li a'), pics = all('.orb img'), cur = 0, top = 1;
  rows.forEach(function (a, i) {
    var on = function () { if (i === cur) return; rows[cur].classList.remove('on'); a.classList.add('on'); cur = i; pics[i].style.zIndex = ++top; pics[i].classList.remove('on'); void pics[i].offsetWidth; pics[i].classList.add('on'); };
    a.addEventListener('pointerenter', on); a.addEventListener('focus', on);
    a.addEventListener('click', function () { var o = $('.orb'); if (o.offsetWidth) { a.querySelector('img').style.viewTransitionName = 'none'; pics[i].style.viewTransitionName = 'door'; } });
  });

  /* the hotel has no photograph of its wheel, so this one is drawn */
  (function () {
    var i;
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

  })();
})();
