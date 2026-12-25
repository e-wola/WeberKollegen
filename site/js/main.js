(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);
  document.documentElement.classList.add('js');

  // smooth in-page links (in JS, not CSS, so ScrollTrigger can measure correctly)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.pathname !== location.pathname) return;
    var id = a.hash.slice(1), t = id && document.getElementById(id);
    if (!t) return;
    e.preventDefault(); history.pushState(null, '', a.hash);
    if (t.classList.contains('row')) openRow(t);
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  // menu
  var burger = $('.burger'), nav = $('#nav');
  function menu(open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen'); }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // GSAP "headline-rise"
  function headline() {
    if (!G || reduce || !$('.hero h1')) return;
    G.fromTo('.hero h1 .' + document.body.getAttribute('data-view') + ' .ln>span', { yPercent: 105 }, { yPercent: 0, duration: .9, stagger: .09, ease: 'power4.out' });
  }
  // GSAP "hero-assemble": statue lifts, panels settle in
  if (G && !reduce && $('.phero')) {
    if ($('.phero .art')) G.from('.phero .art', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' });
    G.from('.phero h1 .ln>span', { yPercent: 105, duration: .9, stagger: .09, ease: 'power4.out' });
  }
  if (G && !reduce && $('.hero-art')) {
    G.from('.hero-art', { y: 70, opacity: 0, duration: 1.2, ease: 'power3.out' });
    G.from('.hero .rise', { y: 24, duration: .8, stagger: .12, delay: .35, ease: 'power2.out', clearProps: 'transform' });
  }
  // GSAP "object-parallax"
  if (G && ST && !reduce && $('.hero-art')) G.matchMedia().add('(min-width:901px)', function () {
    G.to('.hero-art img', { y: 50, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  function setView(v) {
    if (document.body.getAttribute('data-view') === v) return;
    document.body.setAttribute('data-view', v);
    $$('.switch button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-side') === v); });
    var r = $('input[name=rolle]'); if (r) r.value = v === 'an' ? 'Arbeitnehmer' : 'Arbeitgeber';
    headline(); if (ST) ST.refresh();
  }
  $$('.switch button').forEach(function (b) { b.addEventListener('click', function () { setView(b.getAttribute('data-side')); }); });
  if (new URLSearchParams(location.search).get('rolle') === 'arbeitgeber') setView('ag');
  headline();

  var topic = new URLSearchParams(location.search).get('anliegen');
  $$('input[name=thema]').forEach(function (x) { if (x.value === topic) x.checked = true; });
  $$('[data-rolle-link]').forEach(function (a) { a.addEventListener('click', function () {
    if (document.body.getAttribute('data-view') === 'ag' && a.href.indexOf('rolle=') < 0) a.href += '&rolle=arbeitgeber';
  }); });

  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () {
    var x = $('input[name=thema][value="' + a.getAttribute('data-pick') + '"]'); if (x) x.checked = true;
  }); });

  // deadline panel (§ 4 KSchG, Bavarian holidays)
  function ymd(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function easter(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), t = h + l - 7 * m + 114; return new Date(y, Math.floor(t / 31) - 1, (t % 31) + 1); }
  function free(d) {
    if (d.getDay() === 0 || d.getDay() === 6) return true;
    var y = d.getFullYear(), e = easter(y);
    return [[0, 1], [0, 6], [4, 1], [7, 15], [9, 3], [10, 1], [11, 25], [11, 26]].map(function (p) { return new Date(y, p[0], p[1]); })
      .concat([-2, 1, 39, 50, 60].map(function (o) { return new Date(y, e.getMonth(), e.getDate() + o); }))
      .some(function (h) { return ymd(h) === ymd(d); });
  }
  var kc = $('#kc'), day = $('#kc-d');
  function deadline() {
    var out = $('#kc-out'), today = new Date(); today.setHours(0, 0, 0, 0);
    var z = day.value ? new Date(day.value + 'T00:00:00') : null;
    kc.classList.remove('done'); $$('.bars i').forEach(function (b) { b.classList.remove('gone'); });
    if (!z || z.getFullYear() < 2000) { out.textContent = 'Zugangstag wählen und den letzten Tag sehen.'; return; }
    if (z > today) { out.textContent = 'Der Zugang kann nicht in der Zukunft liegen.'; return; }
    var end = new Date(z.getFullYear(), z.getMonth(), z.getDate() + 21);
    while (free(end)) end.setDate(end.getDate() + 1);
    var left = Math.round((end - today) / 864e5), passed = Math.round((today - z) / 864e5);
    var when = end.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
    var rest = left < 0 ? 'Frist rechnerisch abgelaufen. Trotzdem anrufen (§ 5 KSchG).' : left === 0 ? 'Heute ist der letzte Tag für die Klage.' : 'Noch ' + left + (left === 1 ? ' Tag' : ' Tage') + ' für die Klage. Ohne Gewähr.';
    out.innerHTML = '<b>' + when + '</b>' + rest;
    kc.classList.add('done'); $$('.bars i').forEach(function (b, i) { b.classList.toggle('gone', i < passed); });
  }
  if (kc) { day.addEventListener('input', deadline); day.addEventListener('change', deadline); kc.addEventListener('submit', function (e) { e.preventDefault(); deadline(); }); }

  // severance orientation
  var ab = $('#ab');
  function severance() {
    var j = parseFloat($('#ab-j').value), g = parseFloat($('#ab-g').value);
    var years = j > 0 ? Math.floor(j) + (j % 1 >= .5 ? 1 : 0) : 0;
    $('#ab-n').textContent = years > 0 && g > 0 ? Math.round(.5 * g * years).toLocaleString('de-DE') + ' €' : '–';
  }
  if (ab) { ab.addEventListener('input', severance); ab.addEventListener('submit', function (e) { e.preventDefault(); }); }

  // GSAP "statement-reveal": words darken as they are read
  if (ST && !reduce) $$('.lead-xl').forEach(function (p) {
    var w = $$('.w', p);
    function light(x) { var n = Math.round(x * w.length); w.forEach(function (s, i) { s.classList.toggle('lit', i < n); }); }
    ST.create({ trigger: p, start: 'top 82%', end: 'bottom 48%', onUpdate: function (s) { light(s.progress); }, onRefresh: function (s) { light(s.progress); } });
  });
  else $$('.lead-xl .w').forEach(function (s) { s.classList.add('lit'); });

  // GSAP "practice-index": the list drives the picture
  var rows = $$('.row'), views = $$('.pr-view figure');
  function openRow(r) {
    var i = rows.indexOf(r);
    rows.forEach(function (x, k) { var on = k === i; x.classList.toggle('on', on); $('button', x).setAttribute('aria-expanded', on); });
    views.forEach(function (v, k) { v.classList.toggle('on', k === i); });
  }
  rows.forEach(function (r) { $('button', r).addEventListener('click', function () {
    var before = r.getBoundingClientRect().top; openRow(r);
    // keep the clicked heading where it was while the rows above close
    setTimeout(function () { window.scrollBy({ top: r.getBoundingClientRect().top - before, behavior: 'instant' }); if (ST) ST.refresh(); }, reduce ? 0 : 470);
  }); });

  // GSAP "clause-mark": the clause belonging to the note in view is highlighted
  var notes = $$('.note'), clauses = $$('.clause');
  function pick(id) {
    var last = clauses.findIndex(function (c) { return c.getAttribute('data-c') === id; });
    clauses.forEach(function (c, i) { c.classList.toggle('on', i === last); if (i <= last) c.classList.add('seen'); });
    notes.forEach(function (n) { n.classList.toggle('on', n.getAttribute('data-c') === id); });
  }
  clauses.forEach(function (c) { c.addEventListener('click', function () {
    var id = c.getAttribute('data-c'); pick(id);
    if (innerWidth <= 900) $('#n-' + id).scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }); });
  notes.forEach(function (n) { n.addEventListener('mouseenter', function () { pick(n.getAttribute('data-c')); }); });
  if (ST && !reduce) {
    G.matchMedia().add('(min-width:901px)', function () { notes.forEach(function (n) { ST.create({ trigger: n, start: 'top 60%', end: 'bottom 60%', onToggle: function (s) { if (s.isActive) pick(n.getAttribute('data-c')); } }); }); });
    G.matchMedia().add('(max-width:900px)', function () { clauses.forEach(function (c) { ST.create({ trigger: c, start: 'top 68%', end: 'bottom 40%', onToggle: function (s) { if (s.isActive) pick(c.getAttribute('data-c')); } }); }); notes.forEach(function (n) { n.classList.add('on'); }); });
  } else { notes.forEach(function (n) { n.classList.add('on'); }); clauses.forEach(function (c) { c.classList.add('seen'); }); }

  // GSAP "proceed-line"
  var list = $('.steps'), steps = $$('.step');
  function stage(p) { list.style.setProperty('--p', p); var k = Math.min(steps.length - 1, Math.floor(p * steps.length)); steps.forEach(function (s, i) { s.classList.toggle('done', i <= k); }); }
  if (list && ST && !reduce) ST.create({ trigger: list, start: 'top 78%', end: 'bottom 55%', onUpdate: function (s) { stage(s.progress); }, onRefresh: function (s) { stage(s.progress); } });
  else if (list) { list.style.setProperty('--p', 1); steps.forEach(function (s) { s.classList.add('done'); }); }

  // scroll spy: services row and navigation chip
  var links = $$('#nav a[data-sec]'), ticking = false, home = !!$('.hero');
  var idx = $$('.idx a[href^="#"]');
  function spy() {
    ticking = false;
    if (home) {
      var cur = links[0];
      links.forEach(function (a) { var t = document.getElementById(a.getAttribute('data-sec')); if (t && t.getBoundingClientRect().top <= innerHeight * .4) cur = a; });
      links.forEach(function (a) { a.classList.toggle('on', a === cur); });
    }
    if (idx.length) {
      var at = idx[0];
      idx.forEach(function (a) { var t = document.getElementById(a.hash.slice(1)); if (t && t.getBoundingClientRect().top <= innerHeight * .4) at = a; });
      idx.forEach(function (a) { a.classList.toggle('on', a === at); });
    }
    if (innerWidth > 900) {
      var line = innerHeight * .55, hit = null;
      rows.forEach(function (r) { if (r.getBoundingClientRect().top < line) hit = r; });
      if (hit && !hit.classList.contains('on') && $('.pr').getBoundingClientRect().bottom > line) openRow(hit);
    }
  }
  spy();
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });

  // enquiry form
  var kf = $('#kf');
  if (kf) kf.addEventListener('submit', function (e) {
    var err = $('#kf-err'), miss = [];
    if (!kf.elements.name.value.trim()) miss.push('Name');
    if (kf.elements.telefon.value.replace(/\D/g, '').length < 6) miss.push('Telefonnummer');
    if (!kf.elements.consent.checked) miss.push('Einwilligung');
    err.hidden = !miss.length; err.textContent = miss.length ? 'Bitte ergänzen Sie: ' + miss.join(', ') + '.' : '';
    e.preventDefault();
    if (!miss.length && !kf.elements.website.value) location.href = kf.getAttribute('action');
  });
  addEventListener('load', function () { if (ST) ST.refresh(); });
})();
