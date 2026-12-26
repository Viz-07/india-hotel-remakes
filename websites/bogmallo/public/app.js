(function () {
  var $ = function (s) { return document.querySelector(s); }, all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  /* landing time: one line of advice and one photograph */
  var t = $('#t'); if (t) {
    var o = $('#o'), plan = $('#plan'), view = $('#view'), where = $('#where'), pics = all('#view img'), last = 1;
    var f = function (m) { m = (m + 1440) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); };
    var opt = [['Coffee and something from the pastry case, then the whole day.', 'Lounge Cafe', 'dining/lounge-cafe/'], ['', 'The pool', 'stay/pool/'], ['Drop the bags and go straight down. The sun sets over the water.', 'The beach', 'stay/play/'], ['Dinner under the big timber roof, with the beach at its edge.', 'Coconut Grove', 'dining/coconut-grove/'], ['Two chairs, the dark sea, no plans. Tomorrow starts early.', 'Your verandah', 'rooms/sea-view-chalet/']];
    var go = function () {
      var v = +t.value, k = v < 630 ? 0 : v < 960 ? 1 : v < 1080 ? 2 : v < 1290 ? 3 : 4; o.textContent = f(v);
      plan.textContent = k === 1 ? 'In the pool by ' + f(v + 80) + ', with the evening still ahead.' : opt[k][0];
      if (k !== last) { pics.forEach(function (p, i) { p.classList.toggle('on', i === k); }); where.textContent = opt[k][1]; view.href = opt[k][2]; last = k; }
    }; t.addEventListener('input', go); go();
  }
  /* dining: the list changes the picture, and the picture travels to the page */
  var see = all('.see img'), rows = all('.dine li a'), cur = 0;
  rows.forEach(function (a, i) {
    var on = function () { if (i === cur) return; see.forEach(function (p, j) { p.classList.toggle('was', j === cur); p.classList.toggle('on', j === i); }); rows[cur].classList.remove('on'); a.classList.add('on'); cur = i; };
    a.addEventListener('pointerenter', on); a.addEventListener('focus', on);
    a.addEventListener('click', function () { if (see[i].offsetWidth) { a.querySelector('img').style.viewTransitionName = 'none'; see[i].style.viewTransitionName = 'door'; } });
  });
  if (rows[0]) rows[0].classList.add('on');
  /* once a photograph has opened, drop the clip so nothing is trimmed */
  all('[data-in]').forEach(function (n) { n.addEventListener('transitionend', function (e) { if (e.propertyName === '--s') n.classList.add('done'); }); });
})();
