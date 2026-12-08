/* Pied de page commun (accueil + pages de services) et chargement des photos de service optionnelles. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var isService = !!document.getElementById('serviceDetail');
  var base = isService ? 'index.html' : '';
  var cfg = { phone: '+229 01 55 54 30 30', whatsapp: '2290155543030', adresse: 'Boulevard de la Marina, Cotonou' };
  var refs = {};

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function a(cls, href, kids, attrs) {
    var n = el('a', cls); n.href = href;
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (k) { n.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return n;
  }
  function icon(paths, fill) {
    var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    paths.forEach(function (d) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (fill) p.setAttribute('class', 'fill'); s.appendChild(p); });
    return s;
  }
  var IC = {
    phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z'],
    mail: ['M3 6h18v12H3z', 'M3 7l9 7 9-7'],
    pin: ['M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z', 'M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'],
    wa: ['M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.4.1.2.1.8-.1 1.4z'],
    up: ['M12 19V5M5 12l7-7 7 7']
  };
  function digits(s) { return String(s || '').replace(/[^\d+]/g, ''); }
  function waUrl(text) { return 'https://wa.me/' + cfg.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); }
  function mapUrl() { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Botanico Benin ' + cfg.adresse); }

  function action(cls, ic, label, sub, href, ext) {
    var n = a('sf-act ' + cls, href, [el('span', 'sf-ic'), (function () { var s = el('span', 'sf-tx'); s.appendChild(el('b', '', label)); s.appendChild(el('small', '', sub)); return s; })()], ext ? { target: '_blank', rel: 'noopener' } : null);
    n.firstChild.appendChild(icon(IC[ic], ic === 'wa'));
    return n;
  }

  var SOCIAL = [
    ['Instagram', 'https://www.instagram.com/botanico_benin/', ['M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M17.5 6.5h.01']],
    ['TikTok', 'https://www.tiktok.com/@botanico.benin', ['M14 4v10a3.5 3.5 0 1 1-3-3.46M14 4c.4 2.2 1.8 3.8 5 4.2']],
    ['Facebook', 'https://www.facebook.com/100088138031286/', ['M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z']],
    ['Go Africa Online', 'https://www.goafricaonline.com/bj/687130-botanico-entretien-espaces-verts-cotonou-benin', ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18']]
  ];
  var SERVICES = [['interieur', 'Plantes d’intérieur'], ['exterieur', 'Plantes d’extérieur'], ['bonsai', 'Bonsaïs'], ['terrarium', 'Terrariums sur mesure'], ['paysage', 'Aménagement paysager'], ['entretien', 'Entretien d’espaces verts']];
  var EXPLORE = [['actus', 'Actualités'], ['catalogue', 'Catalogue'], ['finder', 'Trouver ma plante'], ['emplois', 'Offres d’emploi'], ['projet', 'Nous écrire'], ['visite', 'Nous trouver']];

  function build() {
    var f = document.getElementById('siteFooter'); if (!f) return; f.textContent = '';
    f.className = 'sf';
    /* bandeau d’actions rapides */
    var cta = el('div', 'sf-cta'), ci = el('div', 'wrap sf-cta-in'), tx = el('div', 'sf-cta-tx');
    tx.appendChild(el('span', 'eyebrow', 'Une question, un projet ?')); tx.appendChild(el('h2', '', 'Parlons plantes.')); tx.appendChild(el('p', '', 'Choisissez le moyen le plus simple : l’équipe vous répond.'));
    var acts = el('div', 'sf-acts');
    refs.call = action('sf-call', 'phone', 'Appeler', cfg.phone, 'tel:' + digits(cfg.phone));
    refs.wa = action('sf-whats', 'wa', 'WhatsApp', 'Réponse rapide', waUrl('Bonjour Botanico Bénin,'), true);
    refs.mail = action('sf-mail', 'mail', 'Écrire', 'Formulaire de contact', base + '#projet');
    refs.map = action('sf-map', 'pin', 'Itinéraire', 'Ouvrir dans Maps', mapUrl(), true);
    [refs.call, refs.wa, refs.mail, refs.map].forEach(function (x) { acts.appendChild(x); });
    ci.appendChild(tx); ci.appendChild(acts); cta.appendChild(ci); f.appendChild(cta);

    /* colonnes */
    var main = el('div', 'wrap sf-main');
    var c1 = el('div', 'sf-col sf-brand');
    var logo = el('img'); logo.src = 'img/logo-192.png'; logo.alt = 'Logo Botanico Bénin'; logo.width = 96; logo.height = 96; logo.loading = 'lazy';
    c1.appendChild(logo); c1.appendChild(el('h3', '', 'Botanico Bénin')); c1.appendChild(el('p', '', 'Jardinerie et paysagisme à Cotonou. La nature prend place chez vous.'));
    var soc = el('nav', 'footer-social'); soc.setAttribute('aria-label', 'Réseaux sociaux');
    SOCIAL.forEach(function (s) { var l = a('', s[1], [icon(s[2], s[0] === 'Facebook')], { target: '_blank', rel: 'noopener', 'aria-label': s[0] + ' Botanico Bénin', title: s[0] }); soc.appendChild(l); });
    c1.appendChild(soc); main.appendChild(c1);

    var c2 = el('div', 'sf-col'); c2.appendChild(el('h4', '', 'Nos services'));
    var u2 = el('ul'); SERVICES.forEach(function (s) { var li = el('li'); li.appendChild(a('', 'service.html?service=' + s[0], [s[1]])); u2.appendChild(li); }); c2.appendChild(u2); main.appendChild(c2);

    var c3 = el('div', 'sf-col'); c3.appendChild(el('h4', '', 'Explorer'));
    var u3 = el('ul'); EXPLORE.forEach(function (s) { var li = el('li'); li.appendChild(a('', base + '#' + s[0], [s[1]])); u3.appendChild(li); }); c3.appendChild(u3); main.appendChild(c3);

    var c4 = el('div', 'sf-col'); c4.appendChild(el('h4', '', 'Nous joindre'));
    var u4 = el('ul', 'sf-contact');
    refs.adr = el('span', '', cfg.adresse);
    refs.tel = a('', 'tel:' + digits(cfg.phone), [cfg.phone]);
    refs.wa2 = a('', waUrl(), ['WhatsApp'], { target: '_blank', rel: 'noopener' });
    [['pin', refs.adr], ['phone', refs.tel], ['wa', refs.wa2]].forEach(function (r) { var li = el('li'); var ic = el('span', 'sf-li'); ic.appendChild(icon(IC[r[0]], r[0] === 'wa')); li.appendChild(ic); li.appendChild(r[1]); u4.appendChild(li); });
    c4.appendChild(u4);
    c4.appendChild(el('p', 'sf-note', 'Près du rond-point Erevan, en venant de la Présidence.'));
    main.appendChild(c4); f.appendChild(main);

    /* bas de page */
    var bot = el('div', 'sf-bottom'), bi = el('div', 'wrap sf-bottom-in');
    bi.appendChild(el('span', '', '© ' + new Date().getFullYear() + ' Botanico Bénin · Tous droits réservés'));
    var links = el('span', 'sf-bl');
    links.appendChild(a('', base + '#admin', ['Espace administrateur']));
    var up = a('sf-up', '#top', [icon(IC.up), 'Haut de page']); links.appendChild(up);
    bi.appendChild(links); bot.appendChild(bi); f.appendChild(bot);
    up.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

    /* masque le bouton WhatsApp flottant quand le pied de page est visible */
    var fl = document.getElementById('waFloat');
    if (fl && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { fl.classList.toggle('away', es[0].isIntersecting); }, { threshold: 0.05 }).observe(f);
  }

  function update(s) {
    if (!s) return;
    if (s.phone) cfg.phone = s.phone; if (s.whatsapp) cfg.whatsapp = digits(s.whatsapp).replace('+', ''); if (s.adresse) cfg.adresse = s.adresse;
    if (!refs.call) return;
    refs.call.href = 'tel:' + digits(cfg.phone); refs.call.querySelector('small').textContent = cfg.phone;
    refs.wa.href = waUrl('Bonjour Botanico Bénin,'); refs.map.href = mapUrl();
    refs.adr.textContent = cfg.adresse; refs.tel.href = 'tel:' + digits(cfg.phone); refs.tel.textContent = cfg.phone; refs.wa2.href = waUrl();
  }

  /* photos propres à un service : utilisées si le fichier existe, sinon l’illustration reste affichée */
  function upgrade(root) {
    Array.prototype.slice.call((root || document).querySelectorAll('img[data-photo]')).forEach(function (img) {
      var src = img.getAttribute('data-photo'); img.removeAttribute('data-photo');
      var t = new Image(); t.onload = function () { img.src = src; img.classList.add('is-photo'); if (img.parentNode && img.parentNode.classList.contains('service-idea-ph')) img.parentNode.classList.add('has-photo'); }; t.src = src;
    });
  }

  window.BTFooter = { update: update, wa: waUrl, cfg: function () { return cfg; } };
  window.BTImg = { upgrade: upgrade };
  build();
  if (isService) { try { fetch('/api/site', { headers: { 'X-Requested-With': 'botanico' } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.settings) update(j.settings); }).catch(function () {}); } catch (e) {} }
  upgrade();
})();
