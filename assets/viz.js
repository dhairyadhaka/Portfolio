/* Plays the project visuals, one step at a time, only while they are on screen.
   "Pause animations" stops all movement. Visitors who ask for less motion get still pictures. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = false, items = [];
  function all(el, s) { return [].slice.call(el.querySelectorAll(s)); }
  function light(list, el) { list.forEach(function (x) { x.classList.toggle('on', x === el); }); }

  // Each visual returns a function that draws step n and says how long to hold it.
  var kinds = {
    // A claim goes out through one channel, and comes back as one clear status.
    flow: function (el) {
      var ch = all(el, '.r3 .n'), st = all(el, '.r5 .n'), rule = el.querySelector('.rule'), start = el.querySelector('.start');
      var pipes = all(el, '.pipe'), every = [start, rule].concat(ch, st);
      var trips = [[0, 0], [1, 2], [2, 1], [1, 3], [2, 4]];
      return function (n) {
        var t = trips[Math.floor(n / 4) % trips.length], s = n % 4;
        light(every, [start, ch[t[0]], rule, st[t[1]]][s]);
        pipes.forEach(function (p, i) { p.classList.toggle('go', i === s); });
        return s === 3 ? 1500 : 750;
      };
    },
    shots: function (el) {
      var f = all(el, 'figure');
      return function (n) { light(f, f[n % f.length]); return 2200; };
    }
  };

  function run(it) {
    clearTimeout(it.t);
    if (still || paused || !it.seen) return;
    it.t = setTimeout(function () { run(it); }, it.draw(it.n++));
  }
  function init() {
    all(document, '.viz[data-viz]').forEach(function (el) { items.push({ el: el, draw: kinds[el.dataset.viz](el), n: 0, seen: false }); });
    if (!still) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          items.forEach(function (it) { if (it.el === e.target && it.seen !== e.isIntersecting) { it.seen = e.isIntersecting; run(it); } });
        });
      }, { threshold: 0.35 });
      items.forEach(function (it) { io.observe(it.el); });
    }
    all(document, '.pause').forEach(function (b) {
      if (still) { b.hidden = true; return; }
      b.addEventListener('click', function () {
        paused = !paused;
        document.documentElement.classList.toggle('is-paused', paused);
        b.textContent = paused ? 'Play animations' : 'Pause animations';
        items.forEach(run);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
