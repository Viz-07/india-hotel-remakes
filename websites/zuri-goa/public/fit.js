/* Which space fits: the hotel's own capacity table, answered in words. */
(function () {
  var s = document.querySelector('.fit'); if (!s) return;
  var n = s.querySelector('input'), k = s.querySelector('select'), li = [].slice.call(s.querySelectorAll('li')), say = s.querySelector('.fitsay');
  s.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); });
  function run() {
    var g = +n.value || 0, i = +k.value, hit = [];
    li.forEach(function (l) { var c = +l.dataset.c.split(',')[i], ok = c >= g && g > 0; l.classList.toggle('ok', ok); l.querySelector('em').textContent = c ? 'up to ' + c.toLocaleString('en-IN') : 'not set up this way'; if (ok) hit.push([c, l.querySelector('b').textContent]); });
    hit.sort(function (a, b) { return a[0] - b[0]; });
    say.textContent = hit.length ? 'Start with ' + hit[0][1] + '.' + (hit.length > 1 ? ' ' + (hit.length - 1) + ' more would work too.' : '') : g > 0 ? 'Not in one space this way. Try standing with drinks, or split the group.' : 'How many people?';
  }
  n.addEventListener('input', run); k.addEventListener('change', run); run();
})();
