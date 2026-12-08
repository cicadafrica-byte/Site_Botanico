/* Site public : rendu dynamique (annonces, catalogue, emplois) + animations. Aucune donnée n'est injectée en HTML : tout passe par le DOM. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---------- utilitaires partagés avec admin.js ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'style') e.setAttribute('style', v);
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  var tt;
  function toast(msg, err) { var t = $('#toast'); t.textContent = msg; t.className = 'on' + (err ? ' err' : ''); clearTimeout(tt); tt = setTimeout(function () { t.className = ''; }, 3600); }
  function fcfa(n) { return Number(n).toLocaleString('fr-FR') + ' FCFA'; }
  function fdate(d) { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } }
  function today() { return new Date().toISOString().slice(0, 10); }
  function openUrl(u) { var a = h('a', { href: u, target: '_blank', rel: 'noopener' }); document.body.appendChild(a); a.click(); a.remove(); }
  function copy(txt, ok) {
    var done = function () { toast(ok); };
    var fb = function () { var ta = h('textarea', { style: 'position:fixed;opacity:0' }); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Copie impossible, sélectionnez le texte à la main.', true); } ta.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
  }
  window.BTU = { h: h, toast: toast, fcfa: fcfa, fdate: fdate, today: today, $: $, $$: $$ };

  var api, state = { settings: {}, annonces: [], produits: [], emplois: [] };
  var wa = function (text) { return 'https://wa.me/' + (state.settings.whatsapp || '2290155543030') + (text ? '?text=' + encodeURIComponent(text) : ''); };

  /* ---------- thème, menu, défilement ---------- */
  var KEY = 'botanico-theme', root = document.documentElement;
  try { var sv = localStorage.getItem(KEY); if (sv) root.setAttribute('data-theme', sv); } catch (e) {}
  $('#theme').addEventListener('click', function () { var cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), n = cur === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', n); try { localStorage.setItem(KEY, n); } catch (e) {} });
  var links = $('#links'), burger = $('#burger');
  function menu(o) { links.classList.toggle('open', o); nav.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; }
  burger.addEventListener('click', function () { menu(!links.classList.contains('open')); });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });

  var nav = $('#nav'), prog = $('#prog'), heroBg = $('#heroBg'), tick = false;
  function onScroll() {
    var y = scrollY, hh = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (hh > 0 ? y / hh : 0) + ')'; nav.classList.toggle('stuck', y > 40);
    if (!reduce) heroBg.style.translate = '0 ' + (y * .25) + 'px';
    tick = false;
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

  var io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
  $$('.rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });

  var names = ['Anthurium', 'Orchidée', 'Bonsaï', 'Cactus', 'Terrarium', 'Sansevieria', 'Cyprès', 'Aloès', 'Monstera', 'Ficus', 'Plantes d’intérieur', 'Plantes d’extérieur', 'Paysagisme'];
  names.concat(names).forEach(function (n) { $('#mq').appendChild(h('span', { text: n })); });

  /* feuilles qui tombent */
  (function () {
    var cv = $('#leaves'); if (!cv || reduce) return; var ctx = cv.getContext('2d'), W, H, L = [], raf;
    function size() { var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); W = r.width; H = r.height; }
    function mk(top) { return { x: Math.random() * W, y: top ? -20 : Math.random() * H, s: 6 + Math.random() * 12, v: .25 + Math.random() * .7, a: Math.random() * 6.28, w: .01 + Math.random() * .02, sw: 20 + Math.random() * 30, c: ['#5fcf8a', '#9be37a', '#2fa36b', '#d8f26a'][Math.floor(Math.random() * 4)], o: .35 + Math.random() * .45 }; }
    function init() { size(); var n = Math.round(Math.min(34, W / 38)); L = []; for (var i = 0; i < n; i++) L.push(mk(false)); }
    function draw() { ctx.clearRect(0, 0, W, H); L.forEach(function (l, i) { l.y += l.v; l.a += l.w; var x = l.x + Math.sin(l.a) * l.sw; if (l.y > H + 20) L[i] = mk(true); ctx.save(); ctx.translate(x, l.y); ctx.rotate(Math.sin(l.a) * 1.1); ctx.globalAlpha = l.o; ctx.fillStyle = l.c; ctx.beginPath(); ctx.moveTo(0, -l.s); ctx.quadraticCurveTo(l.s * .9, -l.s * .2, 0, l.s); ctx.quadraticCurveTo(-l.s * .9, -l.s * .2, 0, -l.s); ctx.fill(); ctx.restore(); }); raf = requestAnimationFrame(draw); }
    init(); draw(); addEventListener('resize', init);
    document.addEventListener('visibilitychange', function () { if (document.hidden) cancelAnimationFrame(raf); else draw(); });
  })();

  /* ---------- fenêtres ---------- */
  var mdl = $('#mdl'), mdlp = $('#mdlp'), lastFocus = null;
  function openModal(nodes) {
    lastFocus = document.activeElement; mdlp.textContent = '';
    mdlp.appendChild(h('button', { class: 'ico-btn x', type: 'button', 'aria-label': 'Fermer', onclick: closeModal }, [xIcon()]));
    nodes.forEach(function (n) { mdlp.appendChild(n); }); mdl.classList.add('on'); document.body.style.overflow = 'hidden';
    var f = $('input,textarea,select,.btn', mdlp); if (f) f.focus();
  }
  function closeModal() { mdl.classList.remove('on'); document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function xIcon() { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', 20); s.setAttribute('height', 20); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', 2.4); s.setAttribute('stroke-linecap', 'round'); var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M5 5l14 14M19 5L5 19'); s.appendChild(p); return s; }
  mdl.addEventListener('click', function (e) { if (e.target === mdl) closeModal(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (mdl.classList.contains('on')) closeModal(); menu(false); } });

  $$('[data-service]').forEach(function (button) {
    button.addEventListener('click', function () {
      location.href = 'service.html?service=' + encodeURIComponent(button.getAttribute('data-service'));
    });
  });


  /* ---------- annonces ---------- */
  var annIdx = 0, annTimer;
  function renderAnnonces() {
    var list = state.annonces.slice().sort(function (a, b) { return (b.epingle - a.epingle) || (b.date < a.date ? -1 : 1); });
    var box = $('#news'); box.textContent = '';
    if (!list.length) box.appendChild(h('p', { class: 'empty', text: 'Pas d’annonce pour le moment. Revenez bientôt !' }));
    list.slice(0, 9).forEach(function (a, i) {
      var medias = (a.medias || []).map(function (m) {
        var src = /^data:/.test(m.url) ? m.url : '/' + m.url;
        return m.type === 'video'
          ? h('video', { class: 'nmedia', src: src, controls: true, preload: 'metadata', 'aria-label': 'Vidéo : ' + a.titre })
          : h('img', { class: 'nmedia', src: src, alt: a.titre, loading: 'lazy' });
      });
      box.appendChild(h('article', { class: 'ncard rv' + (a.epingle ? ' pin' : ''), style: '--d:' + (i % 3) * .08 + 's' }, [
        medias.length ? h('div', { class: 'nmedia-list' }, medias) : null,
        h('div', { class: 'meta' }, [h('span', { class: 'chip ' + a.type, text: a.type }), h('span', { text: fdate(a.date) })]),
        h('h3', { text: a.titre }), a.texte ? h('p', { text: a.texte }) : null]));
    });
    $$('#news .rv').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
    var bar = $('#annbar'); clearInterval(annTimer);
    if (!list.length) { bar.classList.remove('on'); return; }
    bar.classList.add('on'); annIdx = 0;
    var show = function () { var a = list[annIdx % list.length]; $('#annT').textContent = a.type; var m = $('#annM'); m.textContent = a.titre; m.style.animation = 'none'; void m.offsetWidth; m.style.animation = ''; annIdx++; };
    show(); if (list.length > 1 && !reduce) annTimer = setInterval(show, 5500);
  }

  /* ---------- catalogue ---------- */
  var cat = 'Tout', query = '', pick = {};
  function ptag(t, c) { return h('span', { class: 'tag ' + (c || ''), text: t }); }
  function priceNode(p) {
    if (p.prix == null) return h('div', { class: 'pr' }, [h('span', { class: 'dem', text: 'Prix sur demande' })]);
    var now = p.promo ? Math.round(p.prix * (100 - p.promo) / 100) : p.prix;
    return h('div', { class: 'pr' }, [h('span', { text: fcfa(now) }), p.promo ? h('s', { text: fcfa(p.prix) }) : null]);
  }
  function renderCats() {
    var set = {}; state.produits.forEach(function (p) { set[p.categorie] = 1; });
    var all = ['Tout'].concat(Object.keys(set).sort()); if (all.indexOf(cat) < 0) cat = 'Tout';
    var box = $('#cats'); box.textContent = '';
    all.forEach(function (c) { box.appendChild(h('button', { class: 'cat', type: 'button', 'aria-pressed': String(c === cat), text: c, onclick: function () { cat = c; renderCats(); renderCat(); } })); });
  }
  function renderCat() {
    var box = $('#cat'); box.textContent = '';
    var q = query.toLowerCase(), list = state.produits.filter(function (p) { return (cat === 'Tout' || p.categorie === cat) && (!q || (p.nom + ' ' + p.categorie + ' ' + p.desc).toLowerCase().indexOf(q) > -1); });
    list.sort(function (a, b) { return (b.nouveau - a.nouveau) || (b.promo > 0) - (a.promo > 0); });
    if (!list.length) { box.appendChild(h('p', { class: 'empty', text: state.produits.length ? 'Aucun produit ne correspond à votre recherche.' : 'Le catalogue sera bientôt en ligne.' })); return; }
    list.forEach(function (p, i) {
      var tags = [p.nouveau ? ptag('Nouveau') : null, p.promo ? ptag('-' + p.promo + '%', 'promo') : null, p.statut === 'rupture' ? ptag('Rupture', 'rupt') : null];
      var open = function () { openProduct(p); };
      box.appendChild(h('article', { class: 'pcard' + (p.statut === 'rupture' ? ' out' : ''), style: '--i:' + Math.min(i, 12) }, [
        h('button', { class: 'ph', type: 'button', 'aria-label': 'Voir ' + p.nom, onclick: open }, [h('div', { class: 'tags' }, tags), h('img', { src: p.image || 'img/boutique.webp', alt: p.nom, loading: 'lazy' })]),
        h('div', { class: 'bd' }, [h('span', { class: 'c', text: p.categorie }), h('h3', { text: p.nom }), priceNode(p),
          h('div', { class: 'acts' }, [h('button', { class: 'btn pri sm', type: 'button', onclick: function () { addPick(p); }, text: pick[p.id] ? 'Dans ma liste ✓' : '+ Ma liste' }), h('button', { class: 'btn line sm', type: 'button', onclick: open, text: 'Détails' })])])]));
    });
  }
  $('#q').addEventListener('input', function () { query = this.value.trim(); renderCat(); });
  function openProduct(p) {
    openModal([h('div', { class: 'pic' }, [h('img', { src: p.image || 'img/boutique.webp', alt: p.nom })]), h('div', { class: 'pad' }, [
      h('span', { class: 'eyebrow', text: p.categorie }), h('h2', { text: p.nom, style: 'font-size:clamp(1.7rem,4vw,2.4rem)' }), priceNode(p),
      p.desc ? h('p', { text: p.desc, style: 'color:var(--mut)' }) : null,
      p.statut === 'dispo' ? h('p', { class: 'note', text: 'Disponible en boutique.' }) : p.statut === 'rupture' ? h('p', { class: 'note', text: 'Momentanément en rupture : demandez-nous la date de réassort.' }) : h('p', { class: 'note', text: 'Disponibilité à confirmer avec l’équipe.' }),
      h('div', { class: 'row' }, [h('button', { class: 'btn pri', type: 'button', text: 'Ajouter à ma liste', onclick: function () { addPick(p); closeModal(); } }),
        h('a', { class: 'btn line', target: '_blank', rel: 'noopener', href: wa('Bonjour Botanico, je suis intéressé(e) par : ' + p.nom + '.'), text: 'Demander sur WhatsApp' })])])]);
  }
  function addPick(p) { if (pick[p.id]) delete pick[p.id]; else pick[p.id] = p.nom; toast(pick[p.id] ? p.nom + ' ajouté à votre liste' : p.nom + ' retiré'); renderFab(); renderCat(); }
  function renderFab() { var n = Object.keys(pick).length; $('#fab').classList.toggle('on', n > 0); $('#fabN').textContent = n; }
  $('#fab').addEventListener('click', function () {
    var ids = Object.keys(pick); if (!ids.length) return;
    var rows = ids.map(function (id) { return h('div', { class: 'sel-row' }, [h('span', { text: pick[id] }), h('button', { type: 'button', text: 'Retirer', onclick: function () { delete pick[id]; renderFab(); renderCat(); if (Object.keys(pick).length) $('#fab').click(); else closeModal(); } })]); });
    var txt = 'Bonjour Botanico Bénin, je souhaite des informations (prix et disponibilité) sur :\n' + ids.map(function (i) { return '- ' + pick[i]; }).join('\n');
    openModal([h('div', { class: 'pad' }, [h('h2', { text: 'Ma liste', style: 'font-size:1.8rem' })].concat(rows, [h('div', { class: 'row' }, [h('a', { class: 'btn pri', target: '_blank', rel: 'noopener', href: wa(txt), text: 'Envoyer sur WhatsApp' }), h('button', { class: 'btn line', type: 'button', text: 'Copier la liste', onclick: function () { copy(txt, 'Liste copiée.'); } })])]))]);
  });

  /* ---------- offres d'emploi ---------- */
  function renderJobs() {
    var box = $('#jobs'); box.textContent = '';
    if (!state.emplois.length) {
      box.appendChild(h('div', { class: 'empty' }, [h('p', { text: 'Aucune offre ouverte pour le moment.' }), h('p', { style: 'margin-top:1rem' }, [h('button', { class: 'btn line', type: 'button', text: 'Candidature spontanée', onclick: function () { applyForm(null); } })])])); return;
    }
    state.emplois.forEach(function (j) {
      var closed = j.limite && j.limite < today();
      box.appendChild(h('details', { class: 'job' + (closed ? ' closed' : '') }, [
        h('summary', null, [h('h3', { text: j.titre }), h('div', { class: 'mt' }, [h('span', { class: 'chip', text: j.type }), h('span', { text: j.lieu }), j.limite ? h('span', { text: (closed ? 'Clôturée le ' : 'Avant le ') + fdate(j.limite) }) : null]), h('span', { class: 'plus', 'aria-hidden': 'true', text: '+' })]),
        h('div', { class: 'jb' }, [(j.medias || []).length ? h('div', { class: 'nmedia-list' }, j.medias.map(function (m) { var src = /^data:/.test(m.url) ? m.url : '/' + m.url; return m.type === 'video' ? h('video', { class: 'nmedia', src: src, controls: true, preload: 'metadata', 'aria-label': 'Vidéo : ' + j.titre }) : h('img', { class: 'nmedia', src: src, alt: j.titre, loading: 'lazy' }); })) : null, j.desc ? h('p', { text: j.desc }) : null, j.exigences ? h('div', null, [h('b', { text: 'Profil recherché' }), h('p', { text: j.exigences })]) : null,
          closed ? h('p', { class: 'note', text: 'Cette offre est clôturée.' }) : h('div', null, [h('button', { class: 'btn pri', type: 'button', text: 'Postuler', onclick: function () { applyForm(j); } })])])]));
    });
  }
  function field(id, label, attrs, tag) { return h('label', { for: id }, [label, h(tag || 'input', Object.assign({ id: id }, attrs || {}))]); }
  function applyForm(j) {
    var status = h('p', { class: 'note', text: 'Vos informations et votre CV (facultatif, PDF de 4 Mo maximum) sont transmis uniquement à l’équipe Botanico.' });
    var f = h('form', { class: 'pad', novalidate: true }, [
      h('h2', { text: j ? 'Postuler : ' + j.titre : 'Candidature spontanée', style: 'font-size:1.6rem;padding-right:2.5rem' }),
      field('c-nom', 'Votre nom', { autocomplete: 'name', maxlength: 100 }), h('div', { class: 'two' }, [field('c-tel', 'Téléphone', { autocomplete: 'tel', maxlength: 40 }), field('c-mail', 'E-mail', { type: 'email', autocomplete: 'email', maxlength: 120 })]),
      field('c-msg', 'Quelques mots sur vous', { maxlength: 3000, placeholder: 'Expérience, disponibilité…' }, 'textarea'),
      field('c-cv', 'Joindre votre CV (PDF)', { type: 'file', accept: 'application/pdf,.pdf' }),
      h('button', { class: 'btn pri', type: 'submit', text: 'Envoyer ma candidature' }), status]);
    $('#c-cv', f).addEventListener('change', function () {
      var file = this.files[0];
      status.textContent = file ? file.name + ' · ' + (file.size / 1024 / 1024).toFixed(1) + ' Mo' : 'Vos informations et votre CV (facultatif, PDF de 4 Mo maximum) sont transmis uniquement à l’équipe Botanico.';
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = $('button', f), file = $('#c-cv', f).files[0]; b.disabled = true;
      if (api.mode === 'demo') { b.disabled = false; status.textContent = 'Mode aperçu : la candidature ne sera pas transmise. Utilisez le site connecté au serveur pour envoyer votre dossier.'; return; }
      if (file && (file.size > 4e6 || !/\.pdf$/i.test(file.name) || (file.type && file.type !== 'application/pdf'))) {
        b.disabled = false; toast(file.size > 4e6 ? 'CV trop volumineux (4 Mo maximum).' : 'Veuillez joindre un fichier PDF.', true); return;
      }
      var readCv = file ? new Promise(function (resolve, reject) {
        var reader = new FileReader(); reader.onload = function () { resolve(reader.result); }; reader.onerror = function () { reject(new Error('Lecture du CV impossible.')); }; reader.readAsDataURL(file);
      }) : Promise.resolve(null);
      readCv.then(function (cv) {
        return api.send({ kind: 'candidature', nom: $('#c-nom').value, tel: $('#c-tel').value, email: $('#c-mail').value, sujet: j ? j.titre : 'Candidature spontanée', message: $('#c-msg').value, cv: cv });
      }).then(function () { closeModal(); toast('Candidature envoyée. Merci !'); }, function (er) { b.disabled = false; toast(er.message, true); });
    });
    openModal([f]);
  }

  /* ---------- formulaire projet ---------- */
  function projMsg() { var n = $('#nom').value.trim(), q = $('#quartier').value.trim(), email = $('#email').value.trim(), t = $('#type').value, m = $('#msg').value.trim(); return 'Bonjour Botanico Bénin,' + (n ? ' je suis ' + n + (q ? ' (' + q + ')' : '') + '.' : '') + (email ? '\nE-mail : ' + email : '') + '\nProjet : ' + t + '.' + (m ? '\n' + m : ''); }
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault(); var c = $('#tel').value.trim(), b = $('#send'); b.disabled = true;
    if (api.mode === 'demo') { b.disabled = false; $('#note').textContent = 'Mode aperçu : le message ne sera pas envoyé par e-mail. Utilisez le site connecté au serveur ou contactez-nous sur WhatsApp.'; return; }
    api.send({ kind: 'projet', nom: $('#nom').value, tel: c, email: $('#email').value, quartier: $('#quartier').value, sujet: $('#type').value, message: $('#msg').value })
      .then(function () { $('#note').textContent = 'Votre e-mail a été envoyé à l’équipe Botanico.'; toast('Message envoyé par e-mail'); $('#form').reset(); b.disabled = false; }, function (er) { b.disabled = false; $('#note').textContent = er.message; toast(er.message, true); });
  });
  $('#wa2').addEventListener('click', function () { openUrl(wa(projMsg())); $('#note').textContent = 'WhatsApp s’ouvre dans un nouvel onglet.'; });

  function applySettings() {
    var s = state.settings; if (s.adresse) $('#adr').textContent = s.adresse;
    $('#mapLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Botanico Bénin ' + (s.adresse || 'Cotonou'));
    $('#waFloat').href = wa();
    if ($('#mWa')) $('#mWa').href = wa();
    if ($('#mTel') && s.phone) $('#mTel').href = 'tel:' + String(s.phone).replace(/[^\d+]/g, '');
    if (window.BTFooter) BTFooter.update(s);
  }

  /* ---------- sélecteur de plante ---------- */
  var P = { a: { n: 'Sansevieria (langue de belle-mère)', d: 'Presque indestructible, supporte l’ombre et les oublis d’arrosage.', t: ['peu', 'moy', 'fort', 'int', 'bur', 'zero'] }, b: { n: 'Zamioculcas', d: 'Feuillage brillant, tolère la faible lumière et la sécheresse.', t: ['peu', 'moy', 'int', 'bur', 'zero'] }, c: { n: 'Pothos', d: 'Retombant et généreux, facile à bouturer et à vivre.', t: ['peu', 'moy', 'int', 'bur', 'zero', 'reg'] }, d: { n: 'Anthurium', d: 'Fleurs rouges, roses ou blanches toute l’année avec une lumière douce.', t: ['moy', 'int', 'bur', 'reg', 'pas'] }, e: { n: 'Orchidée', d: 'Élégante, parfaite en cadeau, aime la lumière douce et les soins réguliers.', t: ['moy', 'int', 'bur', 'pas'] }, f: { n: 'Monstera', d: 'Grandes feuilles découpées, l’effet jungle immédiat.', t: ['moy', 'int', 'bur', 'reg', 'pas'] }, g: { n: 'Cactus et plantes grasses', d: 'Colorés et sculpturaux, ils adorent le soleil et peu d’eau.', t: ['fort', 'int', 'bur', 'zero', 'reg'] }, h: { n: 'Aloe vera', d: 'Soleil, peu d’arrosage, et une plante utile à la maison.', t: ['fort', 'moy', 'int', 'ext', 'zero'] }, i: { n: 'Cyprès en pot', d: 'Silhouette verte et fine pour une terrasse ensoleillée.', t: ['fort', 'ext', 'reg', 'pas'] }, j: { n: 'Ficus', d: 'Arbre d’intérieur ou de jardin, structure un espace.', t: ['moy', 'fort', 'int', 'ext', 'bur', 'reg', 'pas'] }, k: { n: 'Bonsaï', d: 'Pour les passionnés : un petit arbre qui se façonne avec patience.', t: ['moy', 'fort', 'int', 'bur', 'pas'] }, l: { n: 'Bougainvillier', d: 'Floraison éclatante en plein soleil, pour terrasse et jardin.', t: ['fort', 'ext', 'reg', 'pas'] } };
  var ans = {}, res = $('#res');
  function renderFinder() {
    res.textContent = ''; var keys = Object.keys(ans);
    if (keys.length < 3) { res.appendChild(h('h3', { text: 'Vos plantes idéales' })); res.appendChild(h('p', { style: 'color:#a9c2b2', text: keys.length ? 'Encore ' + (3 - keys.length) + ' réponse' + (3 - keys.length > 1 ? 's' : '') + ' pour affiner.' : 'Répondez aux trois questions à gauche, vos suggestions apparaissent ici.' })); return; }
    var vals = keys.map(function (k) { return ans[k]; });
    var top = Object.keys(P).map(function (k) { return { k: k, s: vals.filter(function (v) { return P[k].t.indexOf(v) > -1; }).length }; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 4);
    res.appendChild(h('h3', { text: 'Nos idées pour vous' }));
    top.forEach(function (x, i) { var p = P[x.k]; res.appendChild(h('div', { class: 'pick', style: '--i:' + i }, [h('div', { class: 'n', text: String(i + 1) }), h('strong', { text: p.n }), h('span', { text: p.d })])); });
    res.appendChild(h('a', { class: 'btn pri', target: '_blank', rel: 'noopener', href: wa('Bonjour Botanico, j’aimerais voir en boutique : ' + top.map(function (x) { return P[x.k].n; }).join(', ') + '.'), text: 'Demander la disponibilité' }));
  }
  $$('.opts').forEach(function (g) { g.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; $$('.opt', g).forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); ans[g.dataset.k] = b.dataset.v; renderFinder(); }); });
  renderFinder();

  /* ---------- démarrage et rafraîchissement ---------- */
  function render() { applySettings(); renderAnnonces(); renderCats(); renderCat(); renderJobs(); }
  function refresh() { return api.site().then(function (s) { state = s; render(); }); }
  window.BTU.refresh = function () { return BT.ready.then(function () { return refresh(); }); };
  window.BTU.getState = function () { return state; };
  BT.ready.then(function (a) { api = a; return refresh(); }).catch(function () { toast('Chargement du contenu impossible. Rechargez la page.', true); });
  if (api === undefined) { /* le contenu apparaît dès que les données sont prêtes */ }
})();
