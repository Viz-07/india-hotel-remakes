/* The light. Given an hour (6 = 6am, 26 = 2am the next morning) this returns every
   colour on the stage. Skies are mixed in OKLab so amber turns to violet without going
   grey. Text colours are not keyframed: they are worked out from the surface behind
   them, so contrast holds at every minute, not just at the stops. */
(function (root) {
  'use strict';

  // hour, sky top, sky middle, sky at horizon, sea far, sea near, sand, numerals
  var KEYS = [
    [6,    '#e9eef3', '#f4f3f2', '#fdeee4', '#c9d8de', '#e3ecec', '#faf8f4', '#54708f'],
    [8,    '#cfe5f4', '#dfeef6', '#f4f8f6', '#93c3d1', '#cbe5e3', '#fcfaf5', '#2b6288'],
    [11,   '#8ccbf0', '#aedbf3', '#dff1f8', '#2b9db8', '#9adbd8', '#ffffff', '#07426b'],
    [13,   '#74bff0', '#9ad3f4', '#d8f0fa', '#1391b0', '#86d5d4', '#ffffff', '#06365c'],
    [15,   '#93cbe9', '#bcdfee', '#eef3e9', '#2f9ab0', '#a1d8d2', '#fffdf6', '#0b3a55'],
    [17,   '#b5cbd3', '#efd9b4', '#ffcf8a', '#77a3a4', '#dcc9a0', '#fdebcd', '#5a2a1c'],
    [18,   '#e0936f', '#f3a259', '#ffc562', '#c9713f', '#e79a5a', '#f2b682', '#4a1216'],
    [18.5, '#8a6793', '#ab6a8b', '#ca7571', '#7b4f7b', '#a4647f', '#a9657a', '#1d0a1c'],
    [19,   '#33265c', '#4d3370', '#a4557f', '#3a2a63', '#5a3c72', '#3d2c56', '#ffd489'],
    [21,   '#12112b', '#1b1839', '#3a2b5a', '#17163a', '#28234a', '#1b172e', '#ffd489'],
    [23,   '#0a0a15', '#0f0e1f', '#1d1a34', '#0c0c1c', '#171629', '#12101c', '#ffcf80'],
    [26,   '#07070d', '#0a0a13', '#12111e', '#08080f', '#0f0e18', '#0c0b13', '#d9bd90']
  ];
  var FLIP = 18.5; // lamps on. Sky top and sand are both pinned to luminance .179 here.

  function lin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function gam(c) { c = Math.min(1, Math.max(0, c)); return 255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055); }
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function lum(c) { return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function lab(c) {
    var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  function rgb(o) {
    var l = Math.pow(o[0] + 0.3963377774 * o[1] + 0.2158037573 * o[2], 3);
    var m = Math.pow(o[0] - 0.1055613458 * o[1] - 0.0638541728 * o[2], 3);
    var s = Math.pow(o[0] - 0.0894841775 * o[1] - 1.291485548 * o[2], 3);
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(function (v) { return Math.round(gam(v)); });
  }
  function mix(a, b, k) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * k; }); }
  function mixRgb(a, b, k) { return rgb(mix(lab(a), lab(b), k)); }
  // move a colour's lightness until it has the luminance asked for
  function atLum(c, target) {
    var o = lab(c), lo = 0, hi = 1;
    for (var i = 0; i < 24; i++) { var m = (lo + hi) / 2; if (lum(rgb([m, o[1], o[2]])) < target) lo = m; else hi = m; }
    return rgb([lo, o[1], o[2]]);
  }
  var T = KEYS.map(function (k) {
    var c = k.slice(1).map(hex);
    if (k[0] === FLIP) { c[0] = atLum(c[0], 0.179); c[5] = atLum(c[5], 0.179); }
    return { t: k[0], c: c, o: c.map(lab) };
  });

  // Push `want` toward pure black or white until it clears `min` on every surface given.
  function readable(want, surfaces, min, dark) {
    var pole = dark ? [0, 0, 0] : [255, 255, 255];
    for (var k = 0; k <= 1.0001; k += 0.05) {
      var c = k ? mix(want, pole, k).map(Math.round) : want;
      if (surfaces.every(function (s) { return ratio(c, s) >= min; })) return c;
    }
    return pole;
  }

  function at(t) {
    t = Math.min(26, Math.max(6, t));
    var i = 0; while (i < T.length - 2 && T[i + 1].t <= t) i++;
    var a = T[i], b = T[i + 1], k = (t - a.t) / (b.t - a.t);
    var c = a.o.map(function (o, j) { return rgb(mix(o, b.o[j], k)); });
    var day = t < FLIP;
    var top = c[0], mid = c[1], hor = c[2], sand = c[5];
    return {
      top: top, mid: mid, hor: hor, seaFar: c[3], seaNear: c[4], sand: sand,
      num: readable(day ? (t > 18 ? T[6].c[6] : c[6]) : (t < 19 ? T[8].c[6] : c[6]), [top, mid, hor], 3.05, day),
      inkSky: readable(day ? [27, 23, 38] : [255, 244, 226], [top], 4.55, day),
      inkSand: readable(day ? [27, 23, 38] : [255, 244, 226], [sand], 4.55, day),
      lit: day ? 0 : 1, day: day
    };
  }

  root.Light = { at: at, ratio: ratio, mixRgb: mixRgb, FLIP: FLIP,
    css: function (c, a) { return a == null ? 'rgb(' + c.join(' ') + ')' : 'rgb(' + c.join(' ') + ' / ' + a + ')'; } };
})(typeof window === 'undefined' ? globalThis : window);
