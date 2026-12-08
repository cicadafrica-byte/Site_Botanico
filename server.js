'use strict';
/* Site Botanico Bénin : serveur Node 18+. Données dans data/db.json, médias dans data/uploads. */
const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.join(__dirname, 'public'), DATA = path.join(__dirname, 'data'), UP = path.join(DATA, 'uploads'), CVS = path.join(DATA, 'cvs'), DBF = path.join(DATA, 'db.json');
const MAIL_TO = process.env.MAIL_TO || 'cicadafrica@gmail.com';
fs.mkdirSync(UP, { recursive: true });
fs.mkdirSync(CVS, { recursive: true });
const today = () => new Date().toISOString().slice(0, 10);
const uid = () => crypto.randomBytes(6).toString('hex');

/* ---------- Données ---------- */
const SEED = () => ({
  admin: null,
  settings: { whatsapp: '2290155543030', phone: '+229 01 55 54 30 30', adresse: 'Boulevard de la Marina, Cotonou' },
  annonces: [],
  produits: [
    ['Anthuriums en pot', 'Plantes d’intérieur', 'Plantes fleuries et feuillages décoratifs; couleurs et disponibilités varient selon les arrivages.', 'img/anthuriums.webp'],
    ['Cactus colorés', 'Plantes d’intérieur', 'Cactus et plantes grasses aux formes variées; leurs besoins dépendent de la variété.', 'img/cactus.webp'],
    ['Cyprès en pot', 'Plantes d’extérieur', 'Silhouette verte et fine, idéale pour une terrasse ensoleillée.', 'img/cypres.webp'],
    ['Pots et céramiques', 'Pots et décoration', 'Pots géométriques et vases en céramique émaillée pour habiller vos plantes.', 'img/pots.webp'],
    ['Plantes d’intérieur variées', 'Plantes d’intérieur', 'Une sélection de plantes vertes pour le salon, le bureau ou la boutique.', 'img/boutique.webp'],
    ['Plafond végétal sur mesure', 'Aménagement paysager', 'Décor végétal suspendu pour restaurants, hôtels et halls.', 'img/hero.webp']
  ].map(([nom, categorie, desc, image]) => ({ id: uid(), nom, categorie, desc, image, prix: null, promo: 0, statut: 'demande', nouveau: false, publie: true })),
  emplois: [], messages: []
});
let db; try { db = JSON.parse(fs.readFileSync(DBF, 'utf8')); } catch { db = SEED(); save(); }
function save() { const t = DBF + '.tmp'; fs.writeFileSync(t, JSON.stringify(db, null, 1)); fs.renameSync(t, DBF); }

/* ---------- Mot de passe, sessions, limites ---------- */
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
const eq = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };
let setupCode = null;
function armSetup() { if (!db.admin) { setupCode = crypto.randomBytes(4).toString('hex').toUpperCase(); console.log(`\n  Première installation : ouvrez le site, allez sur /#admin et créez l’accès avec ce code : ${setupCode}\n`); } }
if (process.argv.includes('--reset-admin')) { db.admin = null; save(); console.log('Accès administrateur supprimé : un nouveau code d’installation va être créé.'); }
armSetup();
const sessions = new Map(); const SESS_MS = 12 * 3600e3;
const hits = new Map();
function limit(key, max, ms) { const n = Date.now(); const a = (hits.get(key) || []).filter((t) => n - t < ms); if (a.length >= max) { hits.set(key, a); return false; } a.push(n); hits.set(key, a); return true; }
setInterval(() => { const n = Date.now(); for (const [k, v] of sessions) if (v < n) sessions.delete(k); for (const [k, a] of hits) if (!a.some((t) => n - t < 3600e3)) hits.delete(k); }, 600e3).unref();
const ipOf = (req) => (process.env.TRUST_PROXY === '1' ? String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() : '') || req.socket.remoteAddress || '';
function cookies(req) { const o = {}; for (const p of String(req.headers.cookie || '').split(';')) { const i = p.indexOf('='); if (i > 0) o[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); } return o; }
const isAdmin = (req) => { const t = cookies(req).bt_s; const e = t && sessions.get(t); return !!(e && e > Date.now()); };

/* ---------- Validation ---------- */
const S = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const B = (v) => v === true || v === 'true' || v === 1;
const D = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? String(v) : '');
const EMAIL = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || ''));
const IMG = (v) => { v = S(v, 300); return /^(img\/|uploads\/)[\w./-]+$/.test(v) && !v.includes('..') ? v : ''; };
const MEDIA = (v) => Array.isArray(v) ? v.slice(0, 5).map((m) => {
  const url = S(m && m.url, 300), type = m && m.type;
  const image = /\.(jpg|jpeg|png|webp)$/i.test(url), video = /\.(mp4|webm)$/i.test(url);
  return /^uploads\/[\w.-]+$/.test(url) && ((type === 'image' && image) || (type === 'video' && video)) ? { url, type } : null;
}).filter(Boolean) : [];
const KINDS = {
  annonces: (b, old) => ({ titre: S(b.titre, 120), texte: S(b.texte, 1500), medias: MEDIA(b.medias === undefined && old ? old.medias : b.medias), type: ['Info', 'Promo', 'Événement', 'Nouveauté'].includes(b.type) ? b.type : 'Info', date: D(b.date) || (old && old.date) || today(), epingle: B(b.epingle), publie: b.publie === undefined ? true : B(b.publie) }),
  produits: (b) => ({ nom: S(b.nom, 100), categorie: S(b.categorie, 60) || 'Divers', desc: S(b.desc, 900), image: IMG(b.image), prix: b.prix === '' || b.prix == null ? null : Math.max(0, Math.min(1e9, Math.round(Number(b.prix)) || 0)), promo: Math.max(0, Math.min(90, Math.round(Number(b.promo)) || 0)), statut: ['dispo', 'demande', 'rupture'].includes(b.statut) ? b.statut : 'demande', nouveau: B(b.nouveau), publie: b.publie === undefined ? true : B(b.publie) }),
  emplois: (b, old) => ({ titre: S(b.titre, 120), medias: MEDIA(b.medias === undefined && old ? old.medias : b.medias), type: ['CDI', 'CDD', 'Stage', 'Freelance', 'Saisonnier'].includes(b.type) ? b.type : 'CDI', lieu: S(b.lieu, 100) || 'Cotonou', desc: S(b.desc, 2000), exigences: S(b.exigences, 1500), limite: D(b.limite), publie: b.publie === undefined ? true : B(b.publie) })
};
const REQ = { annonces: ['titre'], produits: ['nom'], emplois: ['titre'] };

/* ---------- HTTP ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
function send(res, code, body, headers) { const h = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'Content-Security-Policy': CSP, ...headers }; if (typeof body === 'object' && !Buffer.isBuffer(body)) { body = JSON.stringify(body); h['Content-Type'] = 'application/json; charset=utf-8'; h['Cache-Control'] = 'no-store'; } res.writeHead(code, h); res.end(body); }
const fail = (res, code, msg) => send(res, code, { error: msg });
function readBody(req, max) { return new Promise((ok, ko) => { let n = 0; const ch = []; req.on('data', (c) => { n += c.length; if (n > max) { ko(Object.assign(new Error('Contenu trop volumineux.'), { code: 413 })); req.destroy(); } else ch.push(c); }); req.on('end', () => { try { ok(JSON.parse(Buffer.concat(ch).toString() || '{}')); } catch { ko(Object.assign(new Error('Requête invalide.'), { code: 400 })); } }); req.on('error', ko); }); }
const publicView = () => ({ configured: !!db.admin, settings: db.settings, annonces: db.annonces.filter((a) => a.publie), produits: db.produits.filter((p) => p.publie), emplois: db.emplois.filter((e) => e.publie) });
let mailer;
async function sendNotification(msg) {
  const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, pass = process.env.SMTP_PASSWORD;
  if (!host || !user || !pass) throw new Error('SMTP non configuré : définir SMTP_HOST, SMTP_USER et SMTP_PASSWORD.');
  const port = Number(process.env.SMTP_PORT) || 587;
  if (!mailer) {
    const nodemailer = require('nodemailer');
    mailer = nodemailer.createTransport({
      host, port, secure: process.env.SMTP_SECURE === '1' || port === 465,
      auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000
    });
  }
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email) ? msg.email : undefined;
  const attachments = msg.cv ? [{ filename: 'CV-candidature.pdf', content: fs.readFileSync(path.join(CVS, msg.cv)), contentType: 'application/pdf' }] : [];
  await mailer.sendMail({
    from: process.env.SMTP_FROM || user, to: MAIL_TO, replyTo,
    subject: '[Botanico Bénin] ' + (msg.kind === 'candidature' ? 'Candidature' : 'Demande de projet'),
    text: [
      'Nouvelle ' + (msg.kind === 'candidature' ? 'candidature' : 'demande de projet') + ' reçue depuis le site.',
      'Nom : ' + msg.nom, 'Téléphone : ' + (msg.tel || '-'), 'E-mail : ' + (msg.email || '-'),
      'Quartier : ' + (msg.quartier || '-'), 'Sujet : ' + (msg.sujet || '-'), '',
      'Message :', msg.message || '(aucun message)', msg.cv ? '\nLe CV PDF est joint à ce courriel.' : ''
    ].join('\n'),
    attachments
  });
}

async function api(req, res, url) {
  const m = req.method, p = url.pathname;
  if (m === 'GET' && p === '/api/site') return send(res, 200, publicView());
  if (m !== 'GET' && req.headers['x-requested-with'] !== 'botanico') return fail(res, 403, 'Requête refusée.');
  const ip = ipOf(req);
  if (m === 'POST' && p === '/api/messages') {
    if (!limit('msg:' + ip, 8, 3600e3)) return fail(res, 429, 'Trop de messages. Réessayez plus tard ou appelez-nous.');
    const b = await readBody(req, 6e6); const kind = b.kind === 'candidature' ? 'candidature' : 'projet';
    const msg = { id: uid(), kind, date: new Date().toISOString(), nom: S(b.nom, 100), tel: S(b.tel, 40), email: S(b.email, 120), quartier: S(b.quartier, 80), sujet: S(b.sujet, 140), message: S(b.message, 3000), lu: false };
    if (!msg.nom || (!msg.tel && !msg.email)) return fail(res, 400, 'Indiquez votre nom et un téléphone ou un e-mail.');
    if (kind === 'projet' && !msg.message) return fail(res, 400, 'Rédigez un message pour que notre équipe puisse vous répondre.');
    if (kind === 'projet' && !EMAIL(msg.email)) return fail(res, 400, 'Indiquez une adresse e-mail valide pour recevoir notre réponse.');
    if (msg.email && !EMAIL(msg.email)) return fail(res, 400, 'Adresse e-mail invalide.');
    if (b.cv) {
      if (kind !== 'candidature') return fail(res, 400, 'Le CV est réservé aux candidatures.');
      const cv = /^data:application\/pdf;base64,([A-Za-z0-9+/=]+)$/.exec(String(b.cv));
      if (!cv) return fail(res, 400, 'CV invalide. Joignez un fichier PDF.');
      const buf = Buffer.from(cv[1], 'base64');
      if (buf.length > 4e6) return fail(res, 413, 'CV trop volumineux (4 Mo maximum).');
      if (buf.length < 5 || buf.subarray(0, 5).toString() !== '%PDF-') return fail(res, 400, 'Le fichier joint n’est pas un PDF valide.');
      const file = uid() + uid() + '.pdf';
      fs.writeFileSync(path.join(CVS, file), buf);
      msg.cv = file;
    }
    db.messages.unshift(msg); db.messages = db.messages.slice(0, 1000); save();
    try { await sendNotification(msg); } catch (e) {
      console.error('Échec de notification par e-mail :', e.message);
      return fail(res, 503, 'Votre demande est enregistrée, mais le courriel n’a pas pu être envoyé. Vérifiez la configuration SMTP ou contactez-nous directement.');
    }
    return send(res, 200, { ok: true });
  }
  if (m === 'POST' && p === '/api/admin/setup') {
    if (db.admin) return fail(res, 409, 'L’accès administrateur existe déjà.');
    if (!limit('adm:' + ip, 8, 600e3)) return fail(res, 429, 'Trop de tentatives. Patientez 10 minutes.');
    const b = await readBody(req, 5e3);
    if (!setupCode || !eq(String(b.code || '').toUpperCase().trim(), setupCode)) return fail(res, 403, 'Code d’installation incorrect (il est affiché dans la console du serveur).');
    const user = S(b.user, 40), pw = String(b.password || '');
    if (!/^[\w.@-]{3,40}$/.test(user)) return fail(res, 400, 'Identifiant : 3 à 40 caractères (lettres, chiffres, . _ - @).');
    if (pw.length < 10) return fail(res, 400, 'Mot de passe : 10 caractères minimum.');
    const salt = crypto.randomBytes(16).toString('hex'); db.admin = { user, salt, hash: hash(pw, salt) }; save(); setupCode = null; return session(res, req);
  }
  if (m === 'POST' && p === '/api/admin/login') {
    if (!limit('adm:' + ip, 8, 600e3)) return fail(res, 429, 'Trop de tentatives. Patientez 10 minutes.');
    const b = await readBody(req, 5e3);
    const ok = db.admin && eq(S(b.user, 40), db.admin.user) && eq(hash(String(b.password || ''), db.admin.salt), db.admin.hash);
    if (!ok) { await new Promise((r) => setTimeout(r, 600)); return fail(res, 401, 'Identifiant ou mot de passe incorrect.'); }
    return session(res, req);
  }
  if (p.startsWith('/api/admin/')) {
    if (m === 'POST' && p === '/api/admin/logout') { const t = cookies(req).bt_s; sessions.delete(t); return send(res, 200, { ok: true }, { 'Set-Cookie': 'bt_s=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0' }); }
    if (!isAdmin(req)) return fail(res, 401, 'Connexion requise.');
    let r;
    if (m === 'GET' && p === '/api/admin/all') return send(res, 200, { settings: db.settings, annonces: db.annonces, produits: db.produits, emplois: db.emplois, messages: db.messages, user: db.admin.user });
    if (m === 'GET' && (r = p.match(/^\/api\/admin\/cv\/([a-f0-9]{24}\.pdf)$/))) {
      const file = path.join(CVS, r[1]);
      return fs.readFile(file, (e, buf) => e ? fail(res, 404, 'CV introuvable.') : send(res, 200, buf, { 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="CV-candidature.pdf"', 'Cache-Control': 'no-store' }));
    }
    if (m === 'GET' && p === '/api/admin/me') return send(res, 200, { admin: true, user: db.admin.user });
    if (m === 'POST' && (r = p.match(/^\/api\/admin\/item\/(annonces|produits|emplois)$/))) {
      const kind = r[1], b = await readBody(req, 20e3); const old = b.id ? db[kind].find((x) => x.id === b.id) : null; if (b.id && !old) return fail(res, 404, 'Élément introuvable.');
      const v = KINDS[kind](b, old); if (REQ[kind].some((k) => !v[k])) return fail(res, 400, 'Le titre ou le nom est obligatoire.');
      if (old) Object.assign(old, v); else db[kind].unshift({ id: uid(), ...v }); save(); return send(res, 200, old || db[kind][0]);
    }
    if (m === 'DELETE' && (r = p.match(/^\/api\/admin\/item\/(annonces|produits|emplois|messages)\/(\w+)$/))) { const removed = db[r[1]].find((x) => x.id === r[2]); db[r[1]] = db[r[1]].filter((x) => x.id !== r[2]); if (r[1] === 'messages' && removed && /^[a-f0-9]{24}\.pdf$/.test(removed.cv || '')) { try { fs.unlinkSync(path.join(CVS, removed.cv)); } catch (e) { if (e.code !== 'ENOENT') throw e; } } save(); return send(res, 200, { ok: true }); }
    if (m === 'POST' && (r = p.match(/^\/api\/admin\/messages\/(\w+)$/))) { const b = await readBody(req, 1e3); const x = db.messages.find((y) => y.id === r[1]); if (x) { x.lu = B(b.lu); save(); } return send(res, 200, { ok: true }); }
    if (m === 'PUT' && p === '/api/admin/settings') { const b = await readBody(req, 5e3); db.settings = { whatsapp: S(b.whatsapp, 20).replace(/\D/g, '') || db.settings.whatsapp, phone: S(b.phone, 40) || db.settings.phone, adresse: S(b.adresse, 160) || db.settings.adresse }; save(); return send(res, 200, db.settings); }
    if (m === 'POST' && p === '/api/admin/password') {
      const b = await readBody(req, 5e3); if (!eq(hash(String(b.old || ''), db.admin.salt), db.admin.hash)) return fail(res, 403, 'Mot de passe actuel incorrect.');
      if (String(b.password || '').length < 10) return fail(res, 400, 'Mot de passe : 10 caractères minimum.');
      db.admin.salt = crypto.randomBytes(16).toString('hex'); db.admin.hash = hash(String(b.password), db.admin.salt); save(); sessions.clear(); return send(res, 200, { ok: true }, { 'Set-Cookie': 'bt_s=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0' });
    }
    if (m === 'POST' && p === '/api/admin/upload') {
      const b = await readBody(req, 25e6); const mm = /^data:(image\/(jpeg|png|webp)|video\/(mp4|webm));base64,([A-Za-z0-9+/=]+)$/.exec(String(b.dataUrl || ''));
      if (!mm) return fail(res, 400, 'Média invalide (JPEG, PNG, WebP, MP4 ou WebM).');
      const buf = Buffer.from(mm[4], 'base64'), ext = mm[2] ? (mm[2] === 'jpeg' ? 'jpg' : mm[2]) : mm[3];
      const max = mm[2] ? 4e6 : 18e6;
      if (buf.length > max) return fail(res, 413, mm[2] ? 'Image trop lourde (4 Mo maximum).' : 'Vidéo trop lourde (18 Mo maximum).');
      const valid = mm[2] === 'jpeg' ? buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff
        : mm[2] === 'png' ? buf.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
          : mm[2] === 'webp' ? buf.length >= 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP'
            : mm[3] === 'mp4' ? buf.length >= 8 && buf.toString('ascii', 4, 8) === 'ftyp'
              : buf.length >= 4 && buf.subarray(0, 4).equals(Buffer.from([26, 69, 223, 163]));
      if (!valid) return fail(res, 400, 'Le contenu du fichier ne correspond pas au format annoncé.');
      const f = uid() + uid() + '.' + ext; fs.writeFileSync(path.join(UP, f), buf); return send(res, 200, { url: 'uploads/' + f });
    }
  }
  return fail(res, 404, 'Introuvable.');
}
function session(res, req) { const t = crypto.randomBytes(24).toString('hex'); sessions.set(t, Date.now() + SESS_MS); const sec = process.env.HTTPS_ONLY === '1' || req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''; send(res, 200, { ok: true }, { 'Set-Cookie': `bt_s=${t}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESS_MS / 1000}${sec}` }); }

function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname); if (rel === '/') rel = '/index.html';
  const base = rel.startsWith('/uploads/') ? UP : ROOT; const sub = rel.startsWith('/uploads/') ? rel.slice(9) : rel.slice(1);
  const file = path.resolve(base, sub); if (!file.startsWith(base + path.sep)) return fail(res, 403, 'Refusé.');
  fs.readFile(file, (e, buf) => {
    if (e) return fail(res, 404, 'Page introuvable.');
    const ext = path.extname(file).toLowerCase(); if (!MIME[ext]) return fail(res, 404, 'Introuvable.');
    const etag = '"' + crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16) + '"';
    if (req.headers['if-none-match'] === etag) { res.writeHead(304); return res.end(); }
    send(res, 200, buf, { 'Content-Type': MIME[ext], ETag: etag, 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600' });
  });
}
http.createServer(async (req, res) => {
  try { const url = new URL(req.url, 'http://x'); if (url.pathname.startsWith('/api/')) return await api(req, res, url); if (req.method !== 'GET' && req.method !== 'HEAD') return fail(res, 405, 'Méthode non autorisée.'); serveStatic(req, res, url); }
  catch (e) { if (!res.headersSent) fail(res, e.code === 413 || e.code === 400 ? e.code : 500, e.code ? e.message : 'Erreur du serveur.'); }
}).listen(PORT, () => console.log(`Botanico Bénin : http://localhost:${PORT}`));
