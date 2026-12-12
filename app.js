/* AVERO INVITE PROJECT — application logic. All event data lives in config.js. */
(function () {
'use strict';
const cfg = window.AVERO_CONFIG;
if (!cfg) { document.body.textContent = 'config.js not found'; return; }

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const safeHref = u => /^(https?:|mailto:|tel:)/i.test(u) ? u : '#';
const PFX = cfg.storage.prefix, R = cfg.restaurant;

/* ---------- language ---------- */
const langs = cfg.languages.enabled.map(l => l.code), I18N = cfg.i18n;
let lang = cfg.languages.default;
try { const s = localStorage.getItem(PFX + '_lang'); if (langs.includes(s)) lang = s; } catch (e) {}
const L = o => o ? (o[lang] || o[cfg.languages.default] || Object.values(o)[0] || '') : '';
const tr = k => (I18N[lang] && I18N[lang][k]) || (I18N[cfg.languages.default] || {})[k] || k;
const binds = [];
const bind = (node, fn) => { binds.push([node, fn]); node.textContent = fn(); return node; };

/* ---------- storage adapter (this device only; a shared backend is a later stage) ---------- */
if (cfg.storage.mode !== 'local') console.warn('AVERO: only storage.mode "local" is implemented; using device storage.');
const storage = {
  async list(kind) { try { const v = JSON.parse(localStorage.getItem(PFX + '_' + kind) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } },
  async add(kind, item, max) { const a = await this.list(kind); a.push(item); try { localStorage.setItem(PFX + '_' + kind, JSON.stringify(a.slice(-max))); return true; } catch (e) { return false; } }
};
const cleanRsvp = r => r && typeof r === 'object' ? { name: clean(r.name, 60), table: Number(r.table) | 0, count: Math.min(12, Math.max(1, Number(r.count) | 0)), note: clean(r.note, 200), at: clean(r.at, 40) } : null;
const cleanWish = w => w && typeof w === 'object' && clean(w.msg, 280) ? { name: clean(w.name, 40) || '✧', msg: clean(w.msg, 280), at: clean(w.at, 40) } : null;

/* ---------- toast ---------- */
let toastTimer;
function showToast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- static config -> DOM ---------- */
const B = cfg.brand;
['brandName', 'iceBrandName'].forEach(i => $(i).textContent = B.name);
['brandSub', 'iceBrandSub'].forEach(i => $(i).textContent = B.subtitle);
$('footerCredit').hidden = B.footerCredit === false;
$('footerCredit').querySelector('b').textContent = B.name + ' ' + B.subtitle;

const sel = $('language');
cfg.languages.enabled.forEach(l => { const o = el('option', null, l.label); o.value = l.code; sel.appendChild(o); });
if (langs.length < 2) sel.hidden = true;
sel.addEventListener('change', e => setLanguage(e.target.value));

function fmtEvent() {
  const d = new Date(cfg.event.start), tz = cfg.event.timeZone, loc = { hy: 'hy-AM', ru: 'ru-RU', en: 'en-GB' }[lang] || lang;
  try {
    const date = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', timeZone: tz }).format(d);
    const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(d);
    return '✦ ' + date.toUpperCase() + ' · ' + time;
  } catch (e) { return '✦ ' + d.toISOString().slice(0, 16).replace('T', ' · '); }
}
bind($('dateChip'), fmtEvent);
bind($('placeChip'), () => '❄ ' + L(R.name).toUpperCase());

/* ---------- sections generated from config ---------- */
const card = (cls, parent, icon, iconCls, item, price) => {
  const a = el('article', cls + ' glass reveal'); a.appendChild(el('div', iconCls, icon));
  a.appendChild(bind(el('h3'), () => L(item.title))); a.appendChild(bind(el('p'), () => L(item.text)));
  if (price) a.appendChild(el('span', 'price', price));
  parent.appendChild(a);
};
cfg.experience.forEach(x => card('feature', $('experienceGrid'), x.icon, 'symbol', x));
cfg.menu.forEach(x => card('menu-card', $('menuGrid'), x.icon, 'emoji', x, x.price));
cfg.program.forEach(x => {
  const ev = el('div', 'event'), box = el('div');
  box.append(bind(el('h3'), () => L(x.title)), bind(el('p'), () => L(x.text)));
  ev.append(el('time', null, x.time), box); $('timeline').appendChild(ev);
});
cfg.gallery.forEach(g => {
  const t = el('div', 'gallery-tile'), sp = el('span');
  if (g.image) { t.classList.add('has-photo'); t.style.backgroundImage = 'linear-gradient(180deg,transparent 40%,#071725cc),url("' + encodeURI(g.image) + '")'; }
  sp.append(g.icon + ' ', bind(el('span'), () => L(g.text)));
  if (g.tag) sp.appendChild(el('small', null, g.tag));
  t.appendChild(sp); $('galleryGrid').appendChild(t);
});
// details: venue address + contacts
bind($('locationText'), () => L(R.address) ? L(R.name) + ' · ' + L(R.address) : tr('locationText'));
if (R.mapUrl) { const a = el('a'); a.href = safeHref(R.mapUrl); a.target = '_blank'; a.rel = 'noopener'; bind(a, () => tr('mapLink')); $('locationText').parentNode.appendChild(a); }
[['phone', v => 'tel:' + v.replace(/[^\d+]/g, ''), v => v], ['email', v => 'mailto:' + v, v => v], ['instagram', v => v, () => 'Instagram'], ['website', v => v, v => v.replace(/^https?:\/\//, '')]]
  .forEach(([k, href, label]) => { if (R[k]) { const a = el('a', null, label(R[k])); a.href = safeHref(href(R[k])); if (k !== 'phone' && k !== 'email') { a.target = '_blank'; a.rel = 'noopener'; } $('contactLinks').appendChild(a); } });
$('contactLinks').hidden = !$('contactLinks').children.length;

/* ---------- snow ---------- */
if (cfg.theme.snow !== false && !reduced) {
  const snow = $('snow');
  for (let i = 0; i < (cfg.theme.snowFlakes || 76); i++) {
    const f = el('i', 'flake', i % 5 ? '❄' : '✧');
    f.style.left = Math.random() * 100 + '%'; f.style.fontSize = (6 + Math.random() * 13) + 'px';
    f.style.animationDuration = (10 + Math.random() * 19) + 's'; f.style.animationDelay = (-Math.random() * 25) + 's';
    f.style.setProperty('--drift', (Math.random() * 130 - 65) + 'px'); snow.appendChild(f);
  }
}

/* ---------- countdown (target from config) ---------- */
const target = new Date(cfg.event.countdownTo || cfg.event.start).getTime();
let cdTimer;
function tick() {
  const d = Math.max(0, target - Date.now());
  [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60]
    .forEach((v, i) => $(['days', 'hours', 'minutes', 'seconds'][i]).textContent = String(v).padStart(2, '0'));
  if (!d) clearInterval(cdTimer);
}
tick(); cdTimer = setInterval(tick, 1000);

/* ---------- seating, RSVP, wishes ---------- */
const tables = cfg.tables, seatsOf = {}; tables.forEach(t => seatsOf[t.id] = t.seats);
let rsvps = [], wishes = [], occupied = {}, chosen = null, guestCount = 2, rsvpMsg = '';
function rebuildOccupied() {
  occupied = {};
  if (cfg.storage.showDemoGuests) cfg.demoGuests.forEach(g => { if (seatsOf[g.table]) occupied[g.table] = { name: g.name, count: g.count }; });
  rsvps.forEach(r => { if (seatsOf[r.table] && !occupied[r.table]) occupied[r.table] = { name: r.count > 1 ? r.name + ' + ' + (r.count - 1) : r.name, count: r.count }; });
}
async function loadState() {
  const [r, w] = await Promise.all([storage.list('rsvp'), storage.list('wishes')]);
  rsvps = r.map(cleanRsvp).filter(Boolean); wishes = w.map(cleanWish).filter(Boolean); rebuildOccupied();
}
function updateHint() { $('selectHint').textContent = chosen ? tr('selectTable') + ': ' + tr('table') + ' ' + chosen + ' · ' + seatsOf[chosen] + ' ' + tr('seats') : tr('selectHint'); }
function setStatus(key) { rsvpMsg = key; $('rsvpStatus').textContent = key ? tr(key) : ''; }
function renderTables() {
  const grid = $('tableGrid'); grid.textContent = '';
  tables.forEach(t => {
    const busy = occupied[t.id], b = el('button', 'table' + (busy ? ' busy' : '') + (chosen === t.id ? ' selected' : ''));
    b.type = 'button'; b.disabled = !!busy; b.setAttribute('aria-pressed', String(chosen === t.id));
    b.append(el('strong', null, tr('table') + ' ' + t.id), el('small', null, t.seats + ' ' + tr('seats')), el('span', 'occupants', busy ? '✦ ' + busy.name : tr('freeTable')));
    b.onclick = () => { chosen = t.id; guestCount = Math.min(2, t.seats); $('guestCountNum').textContent = guestCount; updateHint(); renderTables(); };
    grid.appendChild(b);
  });
  const free = tables.length - Object.keys(occupied).length;
  $('availability').textContent = free + ' ' + (free === 1 ? tr('oneFree') : tr('manyFree'));
}
function renderGuests() {
  const box = $('guestList'); box.textContent = '';
  Object.keys(occupied).forEach(id => {
    const v = occupied[id], row = el('div', 'guest-row', '✧ ' + tr('table') + ' ' + id + ' · ' + v.name + ' ');
    const s = el('span', null, '(' + v.count + ' ' + tr('people') + ')'); s.style.color = '#9dbdca'; row.appendChild(s); box.appendChild(row);
  });
}
function renderWishes() {
  const box = $('wishList'); box.textContent = '';
  wishes.slice(-50).reverse().forEach(w => { const d = el('div', 'wish'); d.append(el('b', null, w.name), el('span', null, w.msg)); box.appendChild(d); });
}
$('minus').onclick = () => { guestCount = Math.max(1, guestCount - 1); $('guestCountNum').textContent = guestCount; };
$('plus').onclick = () => { guestCount = Math.min(chosen ? seatsOf[chosen] : 12, guestCount + 1); $('guestCountNum').textContent = guestCount; };
$('rsvpForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = clean($('guestName').value, 60);
  if (!name) return setStatus('enterName');
  if (!chosen) return setStatus('chooseTable');
  if (guestCount > seatsOf[chosen]) return setStatus('tooMany');
  await loadState();                                            // re-check: another tab may have taken the table
  if (occupied[chosen]) { chosen = null; updateHint(); renderTables(); return setStatus('tableTaken'); }
  const data = { name, table: chosen, count: guestCount, note: clean($('guestNote').value, 200), at: new Date().toISOString() };
  if (!(await storage.add('rsvp', data, 500))) return setStatus('storageFail');
  await loadState(); chosen = null; updateHint(); setStatus('saved');
  $('guestName').value = ''; $('guestNote').value = ''; renderTables(); renderGuests();
});
$('wishForm').addEventListener('submit', async e => {
  e.preventDefault();
  const msg = clean($('wishMessage').value, 280);
  if (!msg) return showToast(tr('emptyWish'));
  const ok = await storage.add('wishes', { name: clean($('wishName').value, 40) || '✧', msg, at: new Date().toISOString() }, cfg.storage.maxWishes || 200);
  if (!ok) return showToast(tr('storageFail'));
  await loadState(); renderWishes(); $('wishMessage').value = ''; showToast(tr('wishSaved'));
});
if (cfg.storage.mode === 'local') {
  $('localNote').hidden = false;
  const n = el('p', 'local-note'); n.dataset.t = 'localOnly'; $('wishForm').appendChild(n);
}
addEventListener('storage', ev => { if (ev.key && ev.key.indexOf(PFX + '_') === 0) loadState().then(() => { renderTables(); renderGuests(); renderWishes(); }); });

/* ---------- apply language ---------- */
function setLanguage(v) {
  if (!langs.includes(v)) v = cfg.languages.default;
  lang = v; root.lang = v; sel.value = v;
  try { localStorage.setItem(PFX + '_lang', v); } catch (e) {}
  document.querySelectorAll('[data-t]').forEach(n => n.textContent = tr(n.dataset.t));
  document.querySelectorAll('[data-t-html]').forEach(n => n.innerHTML = tr(n.dataset.tHtml));   // trusted config strings only
  binds.forEach(([n, fn]) => n.textContent = fn());
  $('musicBtn').setAttribute('aria-label', tr('musicBtn'));
  renderTables(); renderGuests(); renderWishes(); updateHint(); setStatus(rsvpMsg); updateIceText();
}

/* ---------- ice intro ---------- */
const intro = $('iceIntro'), canvas = $('iceCanvas'), ctx = canvas.getContext('2d'), iceCfg = cfg.intro || {}, img = new Image();
const lockEls = ['header', 'main', 'footer'].map(s => document.querySelector(s)).filter(Boolean);
const GW = 30, GH = 48, grid = new Uint8Array(GW * GH), threshold = iceCfg.revealThreshold || 0.5;
let opened = false, active = false, coverage = 0, last = null; const pts = [];     // strokes kept in normalised units -> survive rotation
function lock(on) { root.classList.toggle('intro-lock', on); lockEls.forEach(n => { n.inert = on; on ? n.setAttribute('aria-hidden', 'true') : n.removeAttribute('aria-hidden'); }); }
function paintIce() {
  const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), m = Math.min(w, h);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over';
  if (img.complete && img.naturalWidth) { const s = Math.max(w / img.width, h / img.height), iw = img.width * s, ih = img.height * s; ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih); }
  else { ctx.fillStyle = '#d8edf5'; ctx.fillRect(0, 0, w, h); }
  ctx.fillStyle = 'rgba(234,249,255,.2)'; ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'destination-out';
  pts.forEach(p => { ctx.beginPath(); ctx.arc(p[0] * w, p[1] * h, p[2] * m, 0, 6.2832); ctx.fill(); });
}
function eraseAt(x, y) {
  const w = innerWidth, h = innerHeight, r = Math.max(35, Math.min(w, h) * .055);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  if (pts.length < 8000) pts.push([x / w, y / h, r / Math.min(w, h)]);
  const gx = Math.floor(x / w * GW), gy = Math.floor(y / h * GH), rx = Math.ceil(r / w * GW), ry = Math.ceil(r / h * GH);
  for (let yy = Math.max(0, gy - ry); yy <= Math.min(GH - 1, gy + ry); yy++) for (let xx = Math.max(0, gx - rx); xx <= Math.min(GW - 1, gx + rx); xx++) {
    const id = yy * GW + xx;
    if (!grid[id] && ((xx + .5) / GW * w - x) ** 2 + ((yy + .5) / GH * h - y) ** 2 < r * r * 1.3) { grid[id] = 1; coverage++; }
  }
  updateIceText();
}
let keepGoing = false;
function updateIceText() {
  const pct = Math.min(100, Math.round(coverage / grid.length * 100)), goal = Math.round(threshold * 100);
  $('iceProgress').style.width = pct + '%';
  $('icePercent').textContent = pct + '% · ' + (keepGoing && !opened ? tr('iceKeep') + ' ' + goal + '%' : goal + '%');
}
function releaseIce() { if (!active || opened) return; active = false; if (coverage / grid.length >= threshold) openIce(); else { keepGoing = true; updateIceText(); } }
canvas.addEventListener('pointerdown', e => { if (opened) return; active = true; last = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); eraseAt(last.x, last.y); });
canvas.addEventListener('pointermove', e => {
  if (!active || opened) return;
  const dx = e.clientX - last.x, dy = e.clientY - last.y, steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 16));
  for (let i = 1; i <= steps; i++) eraseAt(last.x + dx * i / steps, last.y + dy * i / steps);
  last = { x: e.clientX, y: e.clientY };
});
canvas.addEventListener('pointerup', releaseIce); canvas.addEventListener('pointercancel', releaseIce);
function openIce() {
  if (opened) return; opened = true; intro.classList.add('melting'); music.autoStart();
  setTimeout(() => { intro.classList.add('gone'); lock(false); const h = document.querySelector('main h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }, reduced ? 0 : 1700);
}
$('skipIntro').onclick = openIce;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !opened && iceCfg.enabled !== false) openIce(); });
let rz = 0; const relayout = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (!opened) paintIce(); }); };
addEventListener('resize', relayout); addEventListener('orientationchange', () => setTimeout(relayout, 250));

/* ---------- music (iOS: starts only from a user gesture; iOS ignores audio.volume) ---------- */
const music = (() => {
  const c = cfg.music || {}, btn = $('musicBtn');
  if (!c.src) return { autoStart() {} };
  btn.hidden = false;
  const a = new Audio(); a.src = c.src; a.loop = true; a.preload = 'none'; a.setAttribute('playsinline', '');
  let broken = false, resume = false;
  const sync = () => { const on = !a.paused; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', String(on)); };
  const play = silent => { const p = a.play(); if (p && p.catch) p.catch(err => { if (err.name === 'NotSupportedError' || broken) { broken = true; if (!silent) showToast(tr('musicMissing')); } else if (!silent) showToast(tr('musicBlocked')); sync(); }); };
  a.addEventListener('play', sync); a.addEventListener('pause', sync); a.addEventListener('error', () => { broken = true; sync(); });
  btn.onclick = () => { if (a.paused) play(false); else a.pause(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { resume = !a.paused; if (resume) a.pause(); } else if (resume) { resume = false; play(true); } });
  if ('mediaSession' in navigator && window.MediaMetadata) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: c.title || L(R.name), artist: B.name + ' ' + B.subtitle });
    navigator.mediaSession.setActionHandler('play', () => play(true)); navigator.mediaSession.setActionHandler('pause', () => a.pause());
  }
  return { autoStart() { if (c.autoStartAfterIntro) play(true); } };
})();

/* ---------- reveal on scroll ---------- */
const revealObs = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } }), { threshold: .12 }) : null;
document.querySelectorAll('.reveal').forEach(n => revealObs ? revealObs.observe(n) : n.classList.add('visible'));

/* ---------- start ---------- */
setLanguage(lang);
if (iceCfg.enabled === false) { intro.remove(); lock(false); }
else { lock(true); img.onload = paintIce; img.src = iceCfg.image || 'ice-texture.jpg'; paintIce(); $('skipIntro').focus({ preventScroll: true }); }
loadState().then(() => { renderTables(); renderGuests(); renderWishes(); });
})();
