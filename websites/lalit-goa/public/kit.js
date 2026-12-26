/* Shared motion kit. Load lenis.min.js then this file in <head>, both without defer.
   data-door    link whose picture grows into the next page's hero (native page transitions)
   data-in      element that arrives once; the site's CSS decides how (.in is added)
   data-scrub   gets --p from 0 to 1 while it crosses the screen; data-scrub="pin" counts only its sticky travel
   data-drift   picture that moves inside its clipped frame; value = percent, data-axis="x" for sideways
   data-ink     section colour for the header: html[data-ink]
   video[data-src]  plays only while visible */
(function () {
  'use strict';
  var root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('js');
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clean = function (u) { return new URL(u, location.href).pathname.replace(/index\.html$/, ''); };
  var pic = function (a) { return a.querySelector('[data-pic]') || a.querySelector('img,video'); };

  /* doors: name the clicked picture so the browser carries it into the next page, and back again */
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-door]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var p = pic(a); if (!p) return;
    $$('[data-hero]').forEach(function (h) { h.style.viewTransitionName = 'none'; });
    p.style.viewTransitionName = 'door';
  });
  addEventListener('pagereveal', function (e) {
    if (!e.viewTransition || !window.navigation || !navigation.activation || !navigation.activation.from) return;
    var from = clean(navigation.activation.from.url), hero = document.querySelector('[data-hero]');
    if (hero && navigation.activation.navigationType !== 'traverse') return;
    var a = $$('a[data-door]').filter(function (x) { if (clean(x.href) !== from) return false; var r = x.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; })[0];
    var p = a && pic(a); if (!p) return;
    if (hero) hero.style.viewTransitionName = 'none';
    p.style.viewTransitionName = 'door';
    e.viewTransition.finished.finally(function () { p.style.viewTransitionName = ''; if (hero) hero.style.viewTransitionName = ''; });
  });
  addEventListener('pageshow', function (e) { if (e.persisted) $$('a[data-door]').forEach(function (a) { var p = pic(a); if (p) p.style.viewTransitionName = ''; }); });

  function start() {
    var vh = innerHeight, vw = innerWidth, live = [], ink = $$('[data-ink]');
    if (window.Lenis && !calm.matches) {
      var l = window.lenis = new Lenis({ duration: 1.05, autoRaf: true, anchors: root.dataset.anchors === 'own' ? false : { offset: -70 }, prevent: function (n) { return n.closest && !!n.closest('[data-free]'); } });
    }
    var seen = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); } }); }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    $$('[data-in]').forEach(function (n) { seen.observe(n); });
    var film = new IntersectionObserver(function (es) { es.forEach(function (x) {
      var v = x.target; if (!x.isIntersecting) return v.pause();
      if (calm.matches || (navigator.connection && navigator.connection.saveData)) return;
      if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p) p.catch(function () {});
    }); }, { rootMargin: '15% 25%' });
    $$('video[data-src]').forEach(function (v) { v.muted = true; film.observe(v); });

    var near = new IntersectionObserver(function (es) { es.forEach(function (x) { x.target._on = x.isIntersecting; }); live = all.filter(function (n) { return n._on; }); ask(); }, { rootMargin: '20% 20%' });
    var all = $$('[data-scrub],[data-drift]'); all.forEach(function (n) { near.observe(n.hasAttribute('data-drift') ? (n._f = n.closest('[data-frame]') || n.parentElement, n) : n); });
    var raf = 0, was = '';
    function frame() {
      raf = 0;
      if (!calm.matches) live.map(function (n) {
        var r = (n._f || n).getBoundingClientRect(), p;
        if (n._f) { p = n.dataset.axis === 'x' ? (r.left + r.width / 2) / vw : (r.top + r.height / 2) / vh; return [n, Math.max(-.2, Math.min(1.2, p)) - .5]; }
        p = n.dataset.scrub === 'pin' ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
        return [n, Math.max(0, Math.min(1, p))];
      }).forEach(function (q) {
        var n = q[0], amt = parseFloat(n.dataset.drift) || 9;
        if (n._f) n.style.transform = n.dataset.axis === 'x' ? 'translate3d(' + (-q[1] * 2 * amt).toFixed(2) + '%,0,0)' : 'translate3d(0,' + (-q[1] * 2 * amt).toFixed(2) + '%,0)';
        else n.style.setProperty('--p', q[1].toFixed(4));
      });
      if (ink.length) { for (var i = 0, k = ink[0].dataset.ink; i < ink.length; i++) { var t = ink[i].getBoundingClientRect(); if (t.top <= 40 && t.bottom > 40) k = ink[i].dataset.ink; } if (k !== was) root.dataset.at = was = k; }
      root.classList.toggle('moved', scrollY > 60);
    }
    function ask() { if (!raf) raf = requestAnimationFrame(frame); }
    window.kitAsk = ask;
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', function () { vh = innerHeight; vw = innerWidth; ask(); });
    ask();

    /* menu button on small screens */
    var b = document.querySelector('[data-menu]'); if (b) {
      var set = function (o) { root.classList.toggle('menu', o); b.setAttribute('aria-expanded', o); if (window.lenis) o ? lenis.stop() : lenis.start(); };
      b.addEventListener('click', function () { set(!root.classList.contains('menu')); });
      addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
      addEventListener('click', function (e) { if (root.classList.contains('menu') && e.target.closest('header a')) set(false); });
    }
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
