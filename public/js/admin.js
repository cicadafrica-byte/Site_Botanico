/* Espace administrateur : connexion animée, annonces, catalogue, emplois, messages, réglages. */
(function () {
  'use strict';
  var U = window.BTU, h = U.h, $ = U.$, toast = U.toast;
  var root = $('#admin'), api = null, data = null, tab = 'home';
  var NS = 'http://www.w3.org/2000/svg';
  function ico(d, size) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); if (size) { s.setAttribute('width', size); s.setAttribute('height', size); } var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.appendChild(p); return s; }
  var I = { user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', lock: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5z', key: 'M15 7a4 4 0 1 1-3.5 6L4 20.5V22h2v-2h2v-2h2l1.5-1.5A4 4 0 0 1 15 7z', x: 'M5 5l14 14M19 5L5 19' };
  var IMGS = ['img/anthuriums.webp', 'img/cactus.webp', 'img/cypres.webp', 'img/pots.webp', 'img/boutique.webp', 'img/hero.webp'];

  /* ---------- ouverture / fermeture ---------- */
  function route() { if (location.hash === '#admin') open(); else close(); }
  function open() {
    if (root.classList.contains('on')) return;
    root.classList.add('on'); document.body.style.overflow = 'hidden'; root.textContent = '';
    BT.ready.then(function (a) { api = a; return api.me().then(function () { return load().then(dash); }, function () { return api.site().then(function (s) { auth(s.configured); }); }); }).catch(function () { auth(true); });
  }
  function close() { if (!root.classList.contains('on')) return; root.classList.remove('on'); document.body.style.overflow = ''; root.textContent = ''; }
  function closeBtn() { return h('button', { class: 'ico-btn a-close', type: 'button', 'aria-label': 'Fermer l’espace administrateur', onclick: function () { location.hash = '#top'; } }, [ico(I.x, 20)]); }
  addEventListener('hashchange', route); route();
  function load() { return api.all().then(function (d) { data = d; return d; }); }

  /* ---------- connexion (panneau diagonal animé) ---------- */
  function field(id, label, type, icon, extra) { return h('div', { class: 'f' }, [h('input', Object.assign({ id: id, type: type || 'text', placeholder: ' ', required: true, autocomplete: type === 'password' ? 'current-password' : 'off', spellcheck: 'false' }, extra || {})), h('label', { for: id, text: label }), ico(icon)]); }
  function auth(configured) {
    root.textContent = '';
    var card = h('div', { class: 'auth', 'data-mode': configured ? 'login' : 'setup' });
    var err1 = h('p', { class: 'auth-err', role: 'alert' }), err2 = h('p', { class: 'auth-err', role: 'alert' });
    var bLogin = h('button', { class: 'abtn', type: 'submit', text: 'Se connecter' }), bSetup = h('button', { class: 'abtn', type: 'submit', text: 'Créer mon accès' });
    var fLogin = h('form', { class: 'auth-f l', novalidate: true }, [h('h2', { text: 'Connexion' }), field('a-user', 'Identifiant', 'text', I.user, { autocomplete: 'username' }), field('a-pw', 'Mot de passe', 'password', I.lock), err1, bLogin, h('p', { class: 'auth-hint', text: 'Réservé à l’équipe Botanico.' })]);
    var fSetup = h('form', { class: 'auth-f r setup', novalidate: true }, [h('h2', { text: 'Installation' }), field('s-code', 'Code d’installation', 'text', I.key), field('s-user', 'Identifiant', 'text', I.user, { autocomplete: 'username' }), field('s-pw', 'Mot de passe (10 car. min.)', 'password', I.lock, { autocomplete: 'new-password' }), err2, bSetup]);
    var demo = BT.api && BT.api.mode === 'demo';
    var fHelp = h('div', { class: 'auth-f r help' }, [h('h2', { text: 'Accès perdu ?' }),
      demo ? h('p', { class: 'auth-hint', text: 'Mode démonstration : les données restent dans ce navigateur. Vous pouvez tout remettre à zéro.' }) : h('p', { class: 'auth-hint', text: 'Arrêtez le serveur, puis lancez « node server.js --reset-admin ». Un nouveau code d’installation s’affiche dans la console et vous recréez votre accès ici.' }),
      demo ? h('button', { class: 'abtn', type: 'button', text: 'Réinitialiser la démo', onclick: function () { BT.Demo.reset(); U.refresh(); toast('Démo réinitialisée'); auth(false); } }) : null]);
    var sw = function (m, t) { return h('button', { class: 'sw', type: 'button', text: t, onclick: function () { card.setAttribute('data-mode', m); var f = $(m === 'login' ? '#a-user' : '#s-code', card); setTimeout(function () { if (f) f.focus(); }, 500); } }); };
    var leaf = function () { return ico('M12 21c0-7 2-11 8-14-1 7-3 12-8 14zM12 21c0-5-2-8-7-10 0 5 2 8 7 10z', 54); };
    leaf = (function (f) { return function () { var s = f(); s.setAttribute('class', 'leaf'); return s; }; })(leaf);
    var panel = h('div', { class: 'auth-panel' }, [h('div', { class: 'bg' }), h('div', { class: 'txt' }, [
      h('div', { class: 'mm m-login' }, [leaf(), h('h3', { text: 'Bienvenue' }), h('p', { text: 'Gérez vos annonces, votre catalogue et vos offres d’emploi.' }), configured ? sw('help', 'Accès perdu ?') : null]),
      h('div', { class: 'mm m-setup' }, [leaf(), h('h3', { text: 'Première fois ?' }), h('p', { text: 'Créez l’accès administrateur avec le code affiché dans la console du serveur.' }), configured ? sw('login', 'J’ai déjà un accès') : null]),
      h('div', { class: 'mm m-help' }, [leaf(), h('h3', { text: 'Pas de panique' }), h('p', { text: 'On remet votre accès sur pied.' }), sw('login', 'Retour à la connexion')])])]);
    card.appendChild(fLogin); card.appendChild(fSetup); card.appendChild(fHelp); card.appendChild(panel);
    function submit(form, call, btn, err) {
      form.addEventListener('submit', function (e) {
        e.preventDefault(); err.textContent = ''; btn.disabled = true;
        call().then(function () { return load(); }).then(dash).then(function () { U.refresh(); }, function (er) { btn.disabled = false; err.textContent = er.message; card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); });
      });
    }
    submit(fLogin, function () { return api.login({ user: $('#a-user').value, password: $('#a-pw').value }); }, bLogin, err1);
    submit(fSetup, function () { return api.setup({ code: $('#s-code').value, user: $('#s-user').value, password: $('#s-pw').value }); }, bSetup, err2);
    var wrap = h('div', { class: 'auth-wrap' }, [card]);
    root.appendChild(closeBtn()); root.appendChild(wrap);
    if (demo) wrap.appendChild(h('p', { class: 'auth-hint', style: 'position:absolute;bottom:14px;left:0;right:0;text-align:center', text: 'Aperçu en mode démonstration · code d’installation : demo' }));
    setTimeout(function () { var f = $(configured ? '#a-user' : '#s-code', card); if (f) f.focus(); }, 300);
  }

  /* ---------- tableau de bord ---------- */
  var TABS = [['home', 'Accueil'], ['annonces', 'Annonces'], ['produits', 'Catalogue'], ['emplois', 'Emplois'], ['messages', 'Messages'], ['reglages', 'Réglages']];
  function dash() {
    root.textContent = '';
    var unread = data.messages.filter(function (m) { return !m.lu; }).length;
    var side = h('aside', { class: 'side' }, [h('div', { class: 'lg' }, [h('i'), 'Botanico']),
      h('div', { role: 'tablist', style: 'display:contents' }, TABS.map(function (t) { return h('button', { class: 'tab', role: 'tab', type: 'button', 'aria-selected': String(tab === t[0]), onclick: function () { tab = t[0]; dash(); } }, [t[1], t[0] === 'messages' && unread ? h('b', { text: String(unread) }) : null]); })),
      h('div', { class: 'sp' }), h('div', { class: 'who', text: 'Connecté : ' + data.user }),
      h('button', { class: 'tab', type: 'button', text: 'Voir le site', onclick: function () { location.hash = '#top'; } }),
      h('button', { class: 'tab', type: 'button', text: 'Déconnexion', onclick: function () { api.logout().then(function () { data = null; auth(true); }); } })]);
    var main = h('main', { class: 'main' });
    root.appendChild(closeBtn()); root.appendChild(h('div', { class: 'dash' }, [side, main]));
    ({ home: vHome, annonces: function (m) { vList(m, 'annonces'); }, produits: function (m) { vList(m, 'produits'); }, emplois: function (m) { vList(m, 'emplois'); }, messages: vMsgs, reglages: vSettings })[tab](main);
  }
  function refreshAll() { return load().then(function () { dash(); return U.refresh(); }); }
  function head(m, t, s) { m.appendChild(h('h1', { text: t })); if (s) m.appendChild(h('p', { class: 'sub', text: s })); }

  function vHome(m) {
    head(m, 'Bonjour 👋', 'Voici l’état de votre site.');
    if (api.mode === 'demo') m.appendChild(h('div', { class: 'demo-note', text: 'Mode démonstration : ce que vous modifiez ici reste dans ce navigateur. Sur l’hébergement avec le serveur (npm start), les changements sont enregistrés pour tous les visiteurs.' }));
    var k = [['annonces', 'Annonces publiées', data.annonces.filter(function (a) { return a.publie; }).length], ['produits', 'Produits en ligne', data.produits.filter(function (a) { return a.publie; }).length], ['emplois', 'Offres ouvertes', data.emplois.filter(function (a) { return a.publie; }).length], ['messages', 'Messages non lus', data.messages.filter(function (a) { return !a.lu; }).length]];
    m.appendChild(h('div', { class: 'kpis' }, k.map(function (x, i) { return h('div', { class: 'kpi', style: '--i:' + i }, [h('b', { text: String(x[2]) }), h('span', { text: x[1] })]); })));
    m.appendChild(h('div', { class: 'bar' }, [h('button', { class: 'ib pr', type: 'button', text: '+ Nouvelle annonce', onclick: function () { editor('annonces'); } }), h('button', { class: 'ib pr', type: 'button', text: '+ Nouveau produit', onclick: function () { editor('produits'); } }), h('button', { class: 'ib pr', type: 'button', text: '+ Nouvelle offre d’emploi', onclick: function () { editor('emplois'); } })]));
  }

  /* ---------- listes ---------- */
  var LAB = { annonces: ['Annonces', 'Promotions, arrivages et événements affichés sur le site.', 'annonce'], produits: ['Catalogue', 'Les produits visibles par vos clients.', 'produit'], emplois: ['Offres d’emploi', 'Les postes ouverts et leur date limite.', 'offre'] };
  function vList(m, kind) {
    head(m, LAB[kind][0], LAB[kind][1]);
    m.appendChild(h('div', { class: 'bar' }, [h('button', { class: 'ib pr', type: 'button', text: '+ Ajouter', onclick: function () { editor(kind); } })]));
    var box = h('div', { class: 'lst' }); m.appendChild(box);
    if (!data[kind].length) box.appendChild(h('p', { class: 'sub', text: 'Rien pour le moment. Cliquez sur « Ajouter ».' }));
    data[kind].forEach(function (x, i) {
      var title = x.titre || x.nom, sub = kind === 'annonces' ? x.type + ' · ' + U.fdate(x.date) + (x.epingle ? ' · épinglée' : '') : kind === 'produits' ? x.categorie + ' · ' + (x.prix == null ? 'prix sur demande' : U.fcfa(x.prix)) + (x.promo ? ' · -' + x.promo + '%' : '') : x.type + ' · ' + x.lieu + (x.limite ? ' · avant le ' + U.fdate(x.limite) : '');
      var th = h('div', { class: 'th' }), mediaImage = (kind === 'annonces' || kind === 'emplois') && (x.medias || []).filter(function (a) { return a.type === 'image'; })[0];
      if (kind === 'produits' && x.image) th.style.backgroundImage = 'url("' + x.image.replace(/["\\]/g, '') + '")';
      else if (mediaImage) th.style.backgroundImage = 'url("' + (/^data:/.test(mediaImage.url) ? mediaImage.url : '/' + mediaImage.url).replace(/["\\]/g, '') + '")';
      else th.textContent = kind === 'annonces' ? '📣' : kind === 'emplois' ? '💼' : '🌿';
      box.appendChild(h('div', { class: 'it' + (x.publie ? '' : ' off'), style: '--i:' + Math.min(i, 14) }, [th,
        h('div', { class: 'tx' }, [h('b', { text: title }), h('span', { text: sub })]),
        h('div', { class: 'op' }, [h('span', { class: x.publie ? 'sw-on' : 'sw-on sw-off', text: x.publie ? 'En ligne' : 'Masqué' }),
          h('button', { class: 'ib', type: 'button', text: x.publie ? 'Masquer' : 'Publier', onclick: function () { var c = Object.assign({}, x, { publie: !x.publie }); api.save(kind, c).then(refreshAll, err); } }),
          h('button', { class: 'ib', type: 'button', text: 'Modifier', onclick: function () { editor(kind, x); } }), delBtn(function () { return api.del(kind, x.id).then(function () { toast('Supprimé'); return refreshAll(); }, err); })])]));
    });
  }
  function err(e) { toast(e.message || 'Erreur', true); }
  function delBtn(fn) { var b = h('button', { class: 'ib del', type: 'button', text: 'Supprimer' }), t; b.addEventListener('click', function () { if (b.dataset.sure) { clearTimeout(t); fn(); return; } b.dataset.sure = '1'; b.textContent = 'Confirmer ?'; t = setTimeout(function () { delete b.dataset.sure; b.textContent = 'Supprimer'; }, 3000); }); return b; }

  /* ---------- éditeur ---------- */
  function fld(label, ctl) { return h('label', null, [label, ctl]); }
  function chk(label, on, id) { return h('label', { class: 'chk' }, [h('input', { type: 'checkbox', id: id, checked: on ? true : null }), label]); }
  function opts(list, cur) { return list.map(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return h('option', { value: v, selected: v === cur ? true : null, text: t }); }); }
  var modal = null;
  function modalOpen(nodes) {
    modalClose(); modal = h('div', { class: 'modal-a on', onclick: function (e) { if (e.target === modal) modalClose(); } }, [h('div', { class: 'pan', role: 'dialog', 'aria-modal': 'true' }, nodes)]); root.appendChild(modal);
    var f = $('input,textarea,select', modal); if (f) f.focus();
  }
  function modalClose() { if (modal) { modal.remove(); modal = null; } }
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal) { e.stopPropagation(); modalClose(); } }, true);

  function resize(file) {
    return new Promise(function (ok, ko) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return ko(new Error('Image JPEG, PNG ou WebP uniquement.'));
      var fr = new FileReader(); fr.onerror = function () { ko(new Error('Lecture du fichier impossible.')); };
      fr.onload = function () { var im = new Image(); im.onerror = function () { ko(new Error('Image illisible.')); }; im.onload = function () { var r = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .82)); }; im.src = fr.result; };
      fr.readAsDataURL(file);
    });
  }
  function mediaData(file) {
    var video = /^video\/(mp4|webm)$/.test(file.type);
    if (!video && !/^image\/(jpeg|png|webp)$/.test(file.type)) return Promise.reject(new Error('Formats acceptés : JPEG, PNG, WebP, MP4 et WebM.'));
    if (file.size > (video ? 18e6 : 4e6)) return Promise.reject(new Error(video ? 'Vidéo trop lourde (18 Mo maximum).' : 'Image trop lourde (4 Mo maximum).'));
    if (!video) return resize(file).then(function (dataUrl) { return { dataUrl: dataUrl, type: 'image' }; });
    return new Promise(function (resolve, reject) {
      var reader = new FileReader(); reader.onerror = function () { reject(new Error('Lecture du fichier impossible.')); };
      reader.onload = function () { resolve({ dataUrl: reader.result, type: 'video' }); }; reader.readAsDataURL(file);
    });
  }
  function editor(kind, x) {
    var o = x || {}, f = h('form', { novalidate: true }), body = [];
    var medias = (o.medias || []).slice(0, 5), mediaBox, mediaInput, addMediaButton, mediaError = null, pendingMedia = Promise.resolve();
    function renderMedia() {
      if (!mediaBox) return;
      mediaBox.textContent = '';
      medias.forEach(function (item, i) {
        var src = /^data:/.test(item.url) ? item.url : '/' + item.url, preview = item.type === 'video' ? h('video', { class: 'media-thumb', src: src, controls: true, preload: 'metadata' }) : h('img', { class: 'media-thumb', src: src, alt: 'Média joint' });
        mediaBox.appendChild(h('div', { class: 'media-edit' }, [preview, h('button', { class: 'ib del', type: 'button', text: 'Retirer', onclick: function () { medias.splice(i, 1); renderMedia(); } })]));
      });
    }
    if (kind === 'annonces' || kind === 'emplois') {
      mediaBox = h('div', { class: 'media-list' });
      mediaInput = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp,video/mp4,video/webm', multiple: true, style: 'display:none', onchange: function () {
        var files = Array.prototype.slice.call(this.files), capacity = Math.max(0, 5 - medias.length); this.value = '';
        addMediaButton.disabled = true;
        mediaError = null;
        if (files.length > capacity) toast('Vous pouvez joindre 5 médias maximum.', true);
        var chain = pendingMedia;
        files.slice(0, capacity).forEach(function (file) {
          chain = chain.then(function () { return mediaData(file).then(function (item) { return api.upload(item.dataUrl).then(function (url) { medias.push({ url: url, type: item.type }); renderMedia(); }); }); });
        });
        pendingMedia = chain.then(function () { addMediaButton.disabled = false; }, function (error) { mediaError = error; err(error); addMediaButton.disabled = false; });
      } });
      addMediaButton = h('button', { class: 'ib', type: 'button', text: 'Ajouter des médias', onclick: function () { mediaInput.click(); } });
      renderMedia();
    }
    if (kind === 'annonces') {
      body = [fld('Titre', h('input', { id: 'e-titre', maxlength: 120, value: o.titre || '' })), fld('Texte', h('textarea', { id: 'e-texte', maxlength: 1500, value: o.texte || '' })),
        h('div', { class: 'two' }, [fld('Type', h('select', { id: 'e-type' }, opts(['Info', 'Promo', 'Événement', 'Nouveauté'], o.type || 'Info'))), fld('Date', h('input', { id: 'e-date', type: 'date', value: o.date || U.today() }))]),
        h('div', null, [h('b', { text: 'Médias (5 maximum, images et vidéos)' }), mediaBox, h('div', { class: 'up' }, [addMediaButton, mediaInput])]),
        chk('Épingler en haut', o.epingle, 'e-epingle'), chk('Publier sur le site', o.publie !== false, 'e-publie')];
    }
    if (kind === 'emplois') body = [fld('Intitulé du poste', h('input', { id: 'e-titre', maxlength: 120, value: o.titre || '' })),
      h('div', { class: 'two' }, [fld('Contrat', h('select', { id: 'e-type' }, opts(['CDI', 'CDD', 'Stage', 'Freelance', 'Saisonnier'], o.type || 'CDI'))), fld('Lieu', h('input', { id: 'e-lieu', maxlength: 100, value: o.lieu || 'Cotonou' }))]),
      fld('Description du poste', h('textarea', { id: 'e-desc', maxlength: 2000, value: o.desc || '' })), fld('Profil recherché (une ligne par point)', h('textarea', { id: 'e-exig', maxlength: 1500, value: o.exigences || '' })),
      fld('Date limite (facultatif)', h('input', { id: 'e-limite', type: 'date', value: o.limite || '' })),
      h('div', null, [h('b', { text: 'Médias (5 maximum, images et vidéos)' }), mediaBox, h('div', { class: 'up' }, [addMediaButton, mediaInput])]), chk('Publier sur le site', o.publie !== false, 'e-publie')];
    if (kind === 'produits') {
      var img = o.image || '', pv = h('div', { class: 'pv' }), setImg = function (v) { img = v; pv.style.backgroundImage = v ? 'url("' + v.replace(/["\\]/g, '') + '")' : ''; }; setImg(img);
      var file = h('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', style: 'display:none', onchange: function () { var fl = this.files[0]; if (!fl) return; resize(fl).then(function (d) { return api.upload(d); }).then(function (u) { setImg(u); toast('Photo ajoutée'); }, err); } });
      var cats = Array.from(new Set(data.produits.map(function (p) { return p.categorie; }).concat(['Plantes d’intérieur', 'Plantes d’extérieur', 'Pots et décoration', 'Aménagement paysager'])));
      body = [fld('Nom du produit', h('input', { id: 'e-nom', maxlength: 100, value: o.nom || '' })),
        h('div', { class: 'two' }, [fld('Catégorie', h('input', { id: 'e-cat', maxlength: 60, list: 'e-cats', value: o.categorie || '' })), h('datalist', { id: 'e-cats' }, cats.map(function (c) { return h('option', { value: c }); })), fld('Statut', h('select', { id: 'e-statut' }, opts([['dispo', 'Disponible'], ['demande', 'Sur demande'], ['rupture', 'En rupture']], o.statut || 'demande')))]),
        h('div', { class: 'two' }, [fld('Prix en FCFA (vide = sur demande)', h('input', { id: 'e-prix', type: 'number', min: 0, step: 100, inputmode: 'numeric', value: o.prix == null ? '' : o.prix })), fld('Promotion en %', h('input', { id: 'e-promo', type: 'number', min: 0, max: 90, value: o.promo || 0 }))]),
        fld('Description', h('textarea', { id: 'e-desc', maxlength: 900, value: o.desc || '' })),
        h('div', null, [h('b', { text: 'Photo', style: 'font-size:.9rem' }), h('div', { class: 'up', style: 'margin-top:.5rem' }, [pv, h('button', { class: 'ib', type: 'button', text: 'Téléverser une photo', onclick: function () { file.click(); } }), file]),
          h('div', { class: 'up', style: 'margin-top:.6rem' }, IMGS.map(function (s) { return h('button', { type: 'button', class: 'ib', style: 'padding:0;width:54px;height:54px;border-radius:10px;background:url(' + s + ') center/cover', 'aria-label': 'Utiliser ' + s, onclick: function () { setImg(s); } }); }))]),
        chk('Marquer « Nouveau »', o.nouveau, 'e-nouveau'), chk('Publier sur le site', o.publie !== false, 'e-publie')];
    }
    var go = h('button', { class: 'ib pr', type: 'submit', text: x ? 'Enregistrer' : 'Ajouter' });
    body.forEach(function (n) { f.appendChild(n); }); f.className = 'frm'; f.style.border = '0'; f.style.padding = '0'; f.style.background = 'none';
    f.appendChild(h('div', { class: 'bar', style: 'margin:0' }, [go, h('button', { class: 'ib', type: 'button', text: 'Annuler', onclick: modalClose })]));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = function (id) { var el = $('#' + id, f); return el ? el.value : ''; }, c = function (id) { var el = $('#' + id, f); return !!(el && el.checked); }, p = { id: o.id };
      if (kind === 'annonces') Object.assign(p, { titre: v('e-titre'), texte: v('e-texte'), medias: medias, type: v('e-type'), date: v('e-date'), epingle: c('e-epingle'), publie: c('e-publie') });
      if (kind === 'emplois') Object.assign(p, { titre: v('e-titre'), type: v('e-type'), lieu: v('e-lieu'), desc: v('e-desc'), exigences: v('e-exig'), limite: v('e-limite'), medias: medias, publie: c('e-publie') });
      if (kind === 'produits') Object.assign(p, { nom: v('e-nom'), categorie: v('e-cat'), statut: v('e-statut'), prix: v('e-prix'), promo: v('e-promo'), desc: v('e-desc'), image: img, nouveau: c('e-nouveau'), publie: c('e-publie') });
      go.disabled = true; pendingMedia.then(function () { if (mediaError) throw mediaError; return api.save(kind, p); }).then(function () { modalClose(); toast(x ? 'Modifications enregistrées' : 'Ajouté et publié'); return refreshAll(); }, function (er) { go.disabled = false; err(er); });
    });
    modalOpen([h('h2', { text: (x ? 'Modifier' : 'Nouvelle') + ' ' + LAB[kind][2] }), f]);
  }

  /* ---------- messages ---------- */
  function vMsgs(m) {
    head(m, 'Messages', 'Demandes de projet et candidatures reçues par le site.');
    var box = h('div', { class: 'lst' }); m.appendChild(box);
    if (!data.messages.length) box.appendChild(h('p', { class: 'sub', text: 'Aucun message pour le moment.' }));
    data.messages.forEach(function (x, i) {
      box.appendChild(h('div', { class: 'it' + (x.lu ? '' : ' unread'), style: '--i:' + Math.min(i, 14) }, [h('div', { class: 'th', text: x.kind === 'candidature' ? '💼' : '✉️' }),
        h('div', { class: 'tx' }, [h('b', { text: x.nom + ' · ' + (x.sujet || (x.kind === 'candidature' ? 'Candidature' : 'Projet')) }), h('span', { text: new Date(x.date).toLocaleString('fr-FR') + ' · ' + (x.tel || x.email) })]),
        h('div', { class: 'op' }, [h('button', { class: 'ib pr', type: 'button', text: 'Ouvrir', onclick: function () { showMsg(x); } })])]));
    });
  }
  function showMsg(x) {
    if (!x.lu) { x.lu = true; api.read(x.id, true).then(function () { U.refresh(); }); }
    var digits = (x.tel || '').replace(/\D/g, ''), wa = digits ? 'https://wa.me/' + (digits.length === 8 || (digits.length === 10 && digits.indexOf('01') === 0) ? '229' + digits : digits) : null;
    modalOpen([h('h2', { text: x.nom }), h('p', { class: 'sub', style: 'margin:0', text: (x.kind === 'candidature' ? 'Candidature' : 'Projet') + ' · ' + new Date(x.date).toLocaleString('fr-FR') }),
      h('p', null, [h('b', { text: 'Sujet : ' }), x.sujet || '-']), h('p', null, [h('b', { text: 'Contact : ' }), [x.tel, x.email].filter(Boolean).join(' · ') + (x.quartier ? ' · ' + x.quartier : '')]), h('p', { class: 'msgbody', text: x.message || '(pas de message)' }),
      x.cv ? h('p', null, [h('a', { class: 'ib pr', href: /^data:/.test(x.cv) ? x.cv : '/api/admin/cv/' + encodeURIComponent(x.cv), target: '_blank', rel: 'noopener', text: 'Télécharger le CV' })]) : null,
      h('div', { class: 'bar' }, [wa ? h('a', { class: 'ib pr', href: wa, target: '_blank', rel: 'noopener', text: 'Répondre sur WhatsApp' }) : null,
        h('button', { class: 'ib', type: 'button', text: 'Marquer non lu', onclick: function () { api.read(x.id, false).then(function () { modalClose(); return refreshAll(); }); } }),
        delBtn(function () { return api.del('messages', x.id).then(function () { modalClose(); return refreshAll(); }, err); }), h('button', { class: 'ib', type: 'button', text: 'Fermer', onclick: function () { modalClose(); dash(); } })])]);
  }

  /* ---------- réglages ---------- */
  function vSettings(m) {
    head(m, 'Réglages', 'Coordonnées affichées sur le site et sécurité du compte.');
    var s = data.settings, f = h('form', { class: 'frm', novalidate: true }, [fld('Numéro WhatsApp (avec indicatif, chiffres seulement)', h('input', { id: 'r-wa', inputmode: 'numeric', value: s.whatsapp })), fld('Téléphone affiché', h('input', { id: 'r-ph', value: s.phone })), fld('Adresse', h('input', { id: 'r-ad', value: s.adresse })), h('div', { class: 'bar', style: 'margin:0' }, [h('button', { class: 'ib pr', type: 'submit', text: 'Enregistrer' })])]);
    f.addEventListener('submit', function (e) { e.preventDefault(); api.settings({ whatsapp: $('#r-wa').value, phone: $('#r-ph').value, adresse: $('#r-ad').value }).then(function () { toast('Coordonnées mises à jour'); return refreshAll(); }, err); });
    var p = h('form', { class: 'frm', style: 'margin-top:1.2rem', novalidate: true }, [h('h2', { text: 'Changer le mot de passe', style: 'font:800 1.2rem var(--display)' }), fld('Mot de passe actuel', h('input', { id: 'p-old', type: 'password', autocomplete: 'current-password' })), fld('Nouveau mot de passe (10 caractères minimum)', h('input', { id: 'p-new', type: 'password', autocomplete: 'new-password' })), h('div', { class: 'bar', style: 'margin:0' }, [h('button', { class: 'ib pr', type: 'submit', text: 'Changer' })])]);
    p.addEventListener('submit', function (e) { e.preventDefault(); api.password({ old: $('#p-old').value, password: $('#p-new').value }).then(function () { toast('Mot de passe changé, reconnectez-vous'); auth(true); }, err); });
    m.appendChild(f); m.appendChild(p);
  }
})();
