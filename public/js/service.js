(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var root = document.getElementById('serviceDetail');
  var slug = new URLSearchParams(location.search).get('service');
  var S = window.BTServices, service = S && S[slug];
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function link(cls, href, text, ext) { var n = el('a', cls, text); n.href = href; if (ext) { n.target = '_blank'; n.rel = 'noopener'; } return n; }
  function img(src, alt, photo, lazy) { var n = el('img'); n.src = src; n.alt = alt || ''; if (photo) n.setAttribute('data-photo', photo); if (lazy) n.loading = 'lazy'; return n; }
  function wa(text) { return window.BTFooter ? BTFooter.wa(text) : 'https://wa.me/2290155543030?text=' + encodeURIComponent(text); }
  function slugify(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function sec(cls) { var s = el('section', cls + ' rv-sec'); root.appendChild(s); return s; }

  if (!service) {
    document.title = 'Service introuvable · Botanico Bénin';
    var missing = el('section', 'service-missing');
    missing.appendChild(el('h1', '', 'Cette page de service est introuvable.'));
    missing.appendChild(link('btn pri', 'index.html#savoir-faire', 'Découvrir nos services'));
    root.appendChild(missing); return;
  }
  document.title = service.title + ' · Botanico Bénin';
  var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', service.intro);

  /* en-tête */
  var hero = sec('service-hero'), cover = img(service.image, service.imageAlt, service.photo, false);
  cover.className = 'service-hero-image'; cover.fetchPriority = 'high'; hero.appendChild(cover);
  hero.appendChild(el('div', 'service-hero-shade'));
  var copy = el('div', 'service-hero-copy');
  copy.appendChild(link('service-breadcrumb', 'index.html#savoir-faire', 'Botanico Bénin  /  Nos savoir-faire'));
  copy.appendChild(el('span', 'eyebrow', 'Jardinerie et paysagisme · Cotonou'));
  copy.appendChild(el('h1', '', service.title));
  copy.appendChild(el('p', 'service-hero-lead', service.intro));
  var act = el('div', 'service-hero-actions');
  act.appendChild(link('btn pri', 'index.html#projet', 'Parler de mon projet'));
  act.appendChild(link('btn ghost', wa(service.wa), 'Écrire sur WhatsApp', true));
  copy.appendChild(act); hero.appendChild(copy);

  /* histoire + visuel */
  var ov = sec('service-overview'), grid = el('div', 'wrap service-overview-grid'), story = el('div', 'service-story');
  story.appendChild(el('span', 'eyebrow', 'Notre approche'));
  story.appendChild(el('h2', '', service.storyTitle));
  service.story.forEach(function (p) { story.appendChild(el('p', '', p)); });
  var pts = el('ul', 'service-points'); service.points.forEach(function (p) { pts.appendChild(el('li', '', p)); }); story.appendChild(pts);
  grid.appendChild(story);
  var vis = el('figure', 'service-visual'); vis.appendChild(img(service.gallery, service.caption, service.galleryPhoto, true)); vis.appendChild(el('figcaption', '', service.caption));
  grid.appendChild(vis); ov.appendChild(grid);

  /* trois repères */
  var fs = sec('service-facts'), fw = el('div', 'wrap');
  fw.appendChild(el('h2', 'service-h2', service.factsTitle));
  var fg = el('div', 'service-fact-grid');
  service.facts.forEach(function (f, i) { var c = el('article', 'service-fact rv'); c.style.setProperty('--d', i * .08 + 's'); c.appendChild(el('span', 'service-fact-n', String(i + 1))); c.appendChild(el('h3', '', f[0])); c.appendChild(el('p', '', f[1])); fg.appendChild(c); });
  fw.appendChild(fg); fs.appendChild(fw);

  /* idées / variétés */
  var id = sec('service-ideas'), iw = el('div', 'wrap'), ih = el('div', 'head');
  ih.appendChild(el('span', 'eyebrow', 'À découvrir')); ih.appendChild(el('h2', '', service.ideasTitle)); ih.appendChild(el('p', '', service.ideasIntro)); iw.appendChild(ih);
  var ig = el('div', 'service-idea-grid');
  service.ideas.forEach(function (d, i) {
    var c = el('article', 'service-idea rv'); c.style.setProperty('--d', (i % 3) * .08 + 's');
    var ph = el('div', 'service-idea-ph'); ph.appendChild(img('', d[0], 'img/plantes/' + slugify(d[0]) + '.webp', true)); ph.firstChild.removeAttribute('src'); c.appendChild(ph);
    c.appendChild(el('h3', '', d[0])); c.appendChild(el('p', '', d[1]));
    var tg = el('ul', 'service-tags'); d[2].forEach(function (t) { tg.appendChild(el('li', '', t)); }); c.appendChild(tg);
    ig.appendChild(c);
  });
  iw.appendChild(ig); id.appendChild(iw);

  /* démarche */
  var pr = sec('service-process'), pw = el('div', 'wrap'), ph = el('div', 'head service-process-head');
  ph.appendChild(el('span', 'eyebrow', 'Notre démarche')); ph.appendChild(el('h2', '', service.stepsTitle)); pw.appendChild(ph);
  var steps = el('ol', 'service-steps');
  service.steps.forEach(function (s, i) { var it = el('li', 'service-step rv'); it.style.setProperty('--d', i * .08 + 's'); it.appendChild(el('span', 'service-step-number', String(i + 1).padStart(2, '0'))); it.appendChild(el('h3', '', s[0])); it.appendChild(el('p', '', s[1])); steps.appendChild(it); });
  pw.appendChild(steps); pr.appendChild(pw);

  /* conseils */
  var tp = sec('service-tips'), tw = el('div', 'wrap service-tips-in'), th = el('div', 'service-tips-head');
  th.appendChild(el('span', 'eyebrow', 'Nos conseils')); th.appendChild(el('h2', '', service.tipsTitle)); th.appendChild(el('p', '', 'Les questions qu’on nous pose le plus souvent. Une autre question ? Écrivez-nous.'));
  tw.appendChild(th);
  var list = el('div', 'service-faq');
  service.tips.forEach(function (t, i) {
    var d = el('details', 'service-q'); if (i === 0) d.open = true;
    var s = el('summary'); s.appendChild(el('span', '', t[0])); s.appendChild(el('i', 'plus', '+')); d.appendChild(s); d.appendChild(el('p', '', t[1])); list.appendChild(d);
  });
  tw.appendChild(list); tp.appendChild(tw);

  /* autres services */
  var ot = sec('service-others'), ow = el('div', 'wrap');
  ow.appendChild(el('h2', 'service-h2', 'Découvrez nos autres savoir-faire'));
  var og = el('div', 'service-other-grid');
  (window.BTServiceOrder || Object.keys(S)).filter(function (k) { return k !== slug; }).forEach(function (k) {
    var o = S[k], a = link('service-other', 'service.html?service=' + k); a.appendChild(img(o.image, '', o.photo, true));
    var b = el('span', 'service-other-t'); b.appendChild(el('b', '', o.title)); b.appendChild(el('small', '', 'En savoir plus →')); a.appendChild(b); og.appendChild(a);
  });
  ow.appendChild(og); ot.appendChild(ow);

  /* appel à l’action */
  var co = sec('service-callout'), ci = el('div', 'wrap service-callout-inner');
  ci.appendChild(el('span', 'eyebrow', 'Votre projet commence ici')); ci.appendChild(el('h2', '', service.calloutTitle)); ci.appendChild(el('p', '', service.calloutText));
  var ca = el('div', 'service-callout-actions');
  ca.appendChild(link('btn pri', 'index.html#projet', 'Nous écrire'));
  ca.appendChild(link('btn ghost', wa(service.wa), 'WhatsApp', true));
  ci.appendChild(ca); co.appendChild(ci);

  if (window.BTImg) BTImg.upgrade(root);
  var io = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 }) : null;
  Array.prototype.forEach.call(root.querySelectorAll('.rv'), function (n) { if (io) io.observe(n); else n.classList.add('in'); });
})();
