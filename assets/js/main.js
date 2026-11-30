(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Godziny otwarcia: status liczony w strefie Europe/Warsaw --- */
  function warsawNow() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Warsaw', weekday: 'short', hour: '2-digit', minute: '2-digit', year: 'numeric', hour12: false
    }).formatToParts(new Date());
    var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
    return {
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
      mins: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10),
      year: parseInt(get('year'), 10)
    };
  }

  var now = warsawNow();
  var workday = now.day >= 1 && now.day <= 5;
  var open = workday && now.mins >= 480 && now.mins < 1020;
  var text;
  if (open) {
    text = 'Teraz otwarte, do 17:00';
  } else {
    var next;
    if (workday && now.mins < 480) next = 'dziś od 8:00';
    else if (now.day >= 1 && now.day <= 4) next = 'jutro od 8:00';
    else next = 'w poniedziałek od 8:00';
    text = 'Zamknięte, zapraszamy ' + next;
  }
  document.querySelectorAll('[data-status-text]').forEach(function (el) { el.textContent = text; });
  document.querySelectorAll('[data-status-dot]').forEach(function (el) { el.classList.toggle('is-open', open); });
  var today = document.querySelector('.hours tr[data-day="' + now.day + '"]');
  if (today) today.classList.add('is-today');

  /* --- Lata działalności --- */
  var years = now.year - 1997;
  document.querySelectorAll('[data-years]').forEach(function (el) { el.textContent = years; });

  /* --- Nagłówek: szkło po przewinięciu --- */
  var top = document.getElementById('top');
  var onScroll = function () { top.classList.toggle('is-scrolled', window.scrollY > 24); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- Pojawianie się sekcji --- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 4) * 90 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* --- Licznik lat: 1997 → bieżący rok --- */
  var odo = document.querySelector('.odo');
  if (odo) {
    var target = now.year;
    var run = function () {
      if (reduce) { odo.textContent = target; odo.classList.add('is-done'); return; }
      var start = null, from = 1997, dur = 1800;
      var step = function (t) {
        if (!start) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        odo.textContent = Math.round(from + (target - from) * eased);
        if (p < 1) requestAnimationFrame(step); else odo.classList.add('is-done');
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      var oio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { run(); oio.disconnect(); }
      }, { threshold: 0.6 });
      oio.observe(odo);
    } else { run(); }
  }

  /* --- Światło podążające za kursorem na kafelkach --- */
  document.querySelectorAll('.tile').forEach(function (tile) {
    tile.addEventListener('pointermove', function (e) {
      var r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      tile.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* --- Panorama przesuwa się w poziomie podczas przewijania --- */
  var pano = document.querySelector('.pano');
  var img = pano && pano.querySelector('.pano__img');
  if (pano && img && !reduce) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var r = pano.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh - r.top) / (vh + r.height);
      p = Math.max(0, Math.min(1, p));
      var overflow = img.offsetWidth - pano.offsetWidth;
      if (overflow > 0) img.style.transform = 'translate3d(' + (-overflow * p) + 'px,0,0)';
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    img.complete ? update() : img.addEventListener('load', update);
  }
})();
