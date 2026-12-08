/* Couche de données : serveur réel (/api) ou mode démonstration (navigateur). */
(function () {
  'use strict';
  var HDR = { 'Content-Type': 'application/json', 'X-Requested-With': 'botanico' };
  function req(method, url, body) {
    return fetch(url, { method: method, headers: HDR, credentials: 'same-origin', body: body === undefined ? undefined : JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || 'Une erreur est survenue.'); e.status = r.status; throw e; }
        return j;
      });
    });
  }
  var ServerData = {
    mode: 'server',
    site: function () { return req('GET', '/api/site'); },
    send: function (m) { return req('POST', '/api/messages', m); },
    setup: function (b) { return req('POST', '/api/admin/setup', b); },
    login: function (b) { return req('POST', '/api/admin/login', b); },
    logout: function () { return req('POST', '/api/admin/logout', {}); },
    me: function () { return req('GET', '/api/admin/me'); },
    all: function () { return req('GET', '/api/admin/all'); },
    save: function (kind, o) { return req('POST', '/api/admin/item/' + kind, o); },
    del: function (kind, id) { return req('DELETE', '/api/admin/item/' + kind + '/' + id); },
    read: function (id, lu) { return req('POST', '/api/admin/messages/' + id, { lu: lu }); },
    settings: function (o) { return req('PUT', '/api/admin/settings', o); },
    password: function (o) { return req('POST', '/api/admin/password', o); },
    upload: function (dataUrl) { return req('POST', '/api/admin/upload', { dataUrl: dataUrl }).then(function (j) { return j.url; }); }
  };

  /* ---- Mode démonstration : tout reste dans ce navigateur (localStorage). Ne sert qu'à l'aperçu. ---- */
  var KEY = 'botanico-demo-v2', mem = null, logged = false;
  function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function seed() {
    var P = [['Anthuriums en pot', 'Plantes d’intérieur', 'Plantes fleuries et feuillages décoratifs; couleurs et disponibilités varient selon les arrivages.', 'img/anthuriums.webp'],
      ['Cactus colorés', 'Plantes d’intérieur', 'Cactus et plantes grasses aux formes variées; leurs besoins dépendent de la variété.', 'img/cactus.webp'],
      ['Cyprès en pot', 'Plantes d’extérieur', 'Silhouette verte et fine, idéale pour une terrasse ensoleillée.', 'img/cypres.webp'],
      ['Pots et céramiques', 'Pots et décoration', 'Pots géométriques et vases en céramique émaillée pour habiller vos plantes.', 'img/pots.webp'],
      ['Plantes d’intérieur variées', 'Plantes d’intérieur', 'Une sélection de plantes vertes pour le salon, le bureau ou la boutique.', 'img/boutique.webp'],
      ['Plafond végétal sur mesure', 'Aménagement paysager', 'Décor végétal suspendu pour restaurants, hôtels et halls.', 'img/hero.webp']];
    return {
      admin: null,
      settings: { whatsapp: '2290155543030', phone: '+229 01 55 54 30 30', adresse: 'Boulevard de la Marina, Cotonou' },
      annonces: [],
      produits: P.map(function (p) { return { id: uid(), nom: p[0], categorie: p[1], desc: p[2], image: p[3], prix: null, promo: 0, statut: 'demande', nouveau: false, publie: true }; }),
      emplois: [],
      messages: []
    };
  }
  function load() {
    if (mem) return mem;
    try {
      var s = localStorage.getItem(KEY);
      if (s) {
        mem = JSON.parse(s);
        var notices = mem.annonces.length, jobs = mem.emplois.length;
        mem.annonces = mem.annonces.filter(function (a) { return a.titre !== 'Bienvenue sur notre nouveau site'; });
        mem.emplois = mem.emplois.filter(function (j) { return j.titre !== 'Vendeur(se) conseil en jardinerie (exemple)'; });
        if (notices !== mem.annonces.length || jobs !== mem.emplois.length) persist();
        return mem;
      }
    } catch (e) {}
    mem = seed(); persist(); return mem;
  }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* stockage plein ou bloqué : les données restent en mémoire */ } }
  function S(v, n) { return String(v == null ? '' : v).trim().slice(0, n); }
  function bad(m, st) { var e = new Error(m); e.status = st || 400; return Promise.reject(e); }
  var CLEAN = {
    annonces: function (b, old) { return { titre: S(b.titre, 120), texte: S(b.texte, 1500), medias: Array.isArray(b.medias) ? b.medias.slice(0, 5).map(function (m) { return { url: S(m.url, 300), type: m.type === 'video' ? 'video' : 'image' }; }) : [], type: ['Info', 'Promo', 'Événement', 'Nouveauté'].indexOf(b.type) > -1 ? b.type : 'Info', date: /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : (old && old.date) || today(), epingle: !!b.epingle, publie: b.publie !== false }; },
    produits: function (b) { var pr = b.prix === '' || b.prix == null ? null : Math.max(0, Math.round(Number(b.prix)) || 0); return { nom: S(b.nom, 100), categorie: S(b.categorie, 60) || 'Divers', desc: S(b.desc, 900), image: S(b.image, 3000000), prix: pr, promo: Math.max(0, Math.min(90, Math.round(Number(b.promo)) || 0)), statut: ['dispo', 'demande', 'rupture'].indexOf(b.statut) > -1 ? b.statut : 'demande', nouveau: !!b.nouveau, publie: b.publie !== false }; },
    emplois: function (b) { return { titre: S(b.titre, 120), medias: Array.isArray(b.medias) ? b.medias.slice(0, 5).map(function (m) { return { url: S(m.url, 3000000), type: m.type === 'video' ? 'video' : 'image' }; }) : [], type: ['CDI', 'CDD', 'Stage', 'Freelance', 'Saisonnier'].indexOf(b.type) > -1 ? b.type : 'CDI', lieu: S(b.lieu, 100) || 'Cotonou', desc: S(b.desc, 2000), exigences: S(b.exigences, 1500), limite: /^\d{4}-\d{2}-\d{2}$/.test(b.limite) ? b.limite : '', publie: b.publie !== false }; }
  };
  var DemoData = {
    mode: 'demo',
    site: function () { var d = load(); return Promise.resolve({ configured: !!d.admin, settings: d.settings, annonces: d.annonces.filter(function (x) { return x.publie; }), produits: d.produits.filter(function (x) { return x.publie; }), emplois: d.emplois.filter(function (x) { return x.publie; }) }); },
    send: function (m) {
      var d = load(), o = { id: uid(), kind: m.kind === 'candidature' ? 'candidature' : 'projet', date: new Date().toISOString(), nom: S(m.nom, 100), tel: S(m.tel, 40), email: S(m.email, 120), quartier: S(m.quartier, 80), sujet: S(m.sujet, 140), message: S(m.message, 3000), cv: m.cv || null, lu: false };
      if (!o.nom || (!o.tel && !o.email)) return bad('Indiquez votre nom et un téléphone ou un e-mail.');
      if (o.kind === 'projet' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email)) return bad('Indiquez une adresse e-mail valide pour recevoir notre réponse.');
      if (o.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email)) return bad('Adresse e-mail invalide.');
      d.messages.unshift(o); persist(); return Promise.resolve({ ok: true });
    },
    setup: function (b) {
      var d = load(); if (d.admin) return bad('L’accès administrateur existe déjà.', 409);
      if (String(b.code || '').trim().toLowerCase() !== 'demo') return bad('En mode démonstration, le code d’installation est : demo', 403);
      if (!/^[\w.@-]{3,40}$/.test(S(b.user, 40))) return bad('Identifiant : 3 à 40 caractères (lettres, chiffres, . _ - @).');
      if (String(b.password || '').length < 10) return bad('Mot de passe : 10 caractères minimum.');
      d.admin = { user: S(b.user, 40), pw: String(b.password) }; persist(); logged = true; return Promise.resolve({ ok: true });
    },
    login: function (b) {
      var d = load(); if (d.admin && S(b.user, 40) === d.admin.user && String(b.password || '') === d.admin.pw) { logged = true; return Promise.resolve({ ok: true }); }
      return bad('Identifiant ou mot de passe incorrect.', 401);
    },
    logout: function () { logged = false; return Promise.resolve({ ok: true }); },
    me: function () { return logged ? Promise.resolve({ admin: true, user: load().admin.user }) : bad('Connexion requise.', 401); },
    all: function () { if (!logged) return bad('Connexion requise.', 401); var d = load(); return Promise.resolve({ settings: d.settings, annonces: d.annonces, produits: d.produits, emplois: d.emplois, messages: d.messages, user: d.admin.user }); },
    save: function (kind, o) {
      if (!logged) return bad('Connexion requise.', 401);
      var d = load(), old = o.id ? d[kind].filter(function (x) { return x.id === o.id; })[0] : null, v = CLEAN[kind](o, old);
      if (!(v.titre || v.nom)) return bad('Le titre ou le nom est obligatoire.');
      if (old) { Object.keys(v).forEach(function (k) { old[k] = v[k]; }); persist(); return Promise.resolve(old); }
      v.id = uid(); d[kind].unshift(v); persist(); return Promise.resolve(v);
    },
    del: function (kind, id) { if (!logged) return bad('Connexion requise.', 401); var d = load(); d[kind] = d[kind].filter(function (x) { return x.id !== id; }); persist(); return Promise.resolve({ ok: true }); },
    read: function (id, lu) { var m = load().messages.filter(function (x) { return x.id === id; })[0]; if (m) { m.lu = !!lu; persist(); } return Promise.resolve({ ok: true }); },
    settings: function (o) { var d = load(); d.settings = { whatsapp: S(o.whatsapp, 20).replace(/\D/g, '') || d.settings.whatsapp, phone: S(o.phone, 40) || d.settings.phone, adresse: S(o.adresse, 160) || d.settings.adresse }; persist(); return Promise.resolve(d.settings); },
    password: function (o) { var d = load(); if (String(o.old || '') !== d.admin.pw) return bad('Mot de passe actuel incorrect.', 403); if (String(o.password || '').length < 10) return bad('Mot de passe : 10 caractères minimum.'); d.admin.pw = String(o.password); persist(); logged = false; return Promise.resolve({ ok: true }); },
    upload: function (dataUrl) { return Promise.resolve(dataUrl); },
    reset: function () { mem = seed(); persist(); logged = false; }
  };

  var done = fetch('/api/site', { headers: { 'X-Requested-With': 'botanico' }, credentials: 'same-origin' }).then(function (r) {
    var ct = r.headers.get('content-type') || ''; return r.ok && ct.indexOf('json') > -1 ? ServerData : DemoData;
  }).catch(function () { return DemoData; });
  window.BT = { ready: done, api: null, Demo: DemoData };
  done.then(function (a) { window.BT.api = a; });
})();
