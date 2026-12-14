// JLPT Practice: shared helpers (DOM, language, storage, data, sheets, toasts, routing).
// Every file adds to window.J; no innerHTML anywhere, text goes in with textContent.
(() => {
  'use strict';

  const J = (window.J = window.J || {});
  const I18N = window.JLPT_I18N;
  const IS_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  J.IS_LOCAL = IS_LOCAL;
  J.API = IS_LOCAL ? '/jlpt-api' : 'https://alston-b550mh.tail8c7cb3.ts.net/jlpt-api';
  J.DATA = 'data/';
  J.DATA_V = '2026.12.3';
  J.LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
  J.READY_LEVELS = ['N5'];             // replaced at start by the levels data/meta.json has (app.js)
  const LANG_KEY = 'jlpt_lang';

  // ── Language ────────────────────────────────────────────────────────────────

  function pickLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch {}
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^ja\b/i.test(nav) ? 'ja' : 'en';
  }
  J.lang = pickLang();
  let L = I18N[J.lang];
  function fill(v, params) {
    if (typeof v === 'function') return v(params || {});
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (params && k in params ? String(params[k]) : m));
  }
  J.fill = fill;
  J.t = (key, params) => fill(key in L ? L[key] : I18N.en[key] !== undefined ? I18N.en[key] : key, params);
  J.fillStrict = (v, params) => {
    if (typeof v === 'function') return v(params || {});
    return String(v).replace(/\{(\w+)\}/g, (_, k) => {
      if (!params || params[k] === undefined || params[k] === null || params[k] === '') throw new Error();
      return String(params[k]);
    });
  };
  J.L = () => L;
  J.I18N = I18N;
  J.setLang = (code) => {
    if (!I18N[code]) return false;
    J.lang = code;
    L = I18N[code];
    try { localStorage.setItem(LANG_KEY, code); } catch {}
    document.documentElement.lang = code;
    document.title = J.t('title');
    return true;
  };
  document.documentElement.lang = J.lang;

  // ── DOM ─────────────────────────────────────────────────────────────────────

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = String(v);
        else if (k === 'value') node.value = String(v);
        else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(v));
      }
    }
    for (const ch of children.flat(Infinity)) {
      if (ch === null || ch === undefined || ch === false) continue;
      node.append(ch instanceof Node ? ch : document.createTextNode(String(ch)));
    }
    return node;
  }
  J.el = el;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  J.SVG_NS = SVG_NS;
  J.svg = (tag, attrs, ...kids) => {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, String(v));
    for (const k of kids.flat()) if (k) n.append(k);
    return n;
  };
  const ICONS = {
    home: 'M4 11l8-7 8 7M6 9.5V20h12V9.5',
    practice: 'M5 4h10l4 4v12H5zM14 4v5h5M8 13h8M8 17h5',
    review: 'M4 7h12v12H4zM8 3h12v12',
    test: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    speak: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11',
    plus: 'M12 5v14M5 12h14',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    x: 'M6 6l12 12M18 6L6 18',
    back: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    play: 'M8 5.5v13l10-6.5z',
    stop: 'M7 7h10v10H7z',
    flame: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .5 2 1.5 3 2.5 3 0-3-1-5 0-8z',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20',
    book: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',
    ear: 'M8 9a4 4 0 1 1 8 0c0 3-3 3.5-3 6.5a2.5 2.5 0 0 1-5 0M10.5 10a1.5 1.5 0 1 1 3 0',
    lookup: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20M8 10.5h5',
  };
  J.icon = (name, size) => {
    const s = J.svg('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2,
      'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', width: size || 22, height: size || 22 });
    s.append(J.svg('path', { d: ICONS[name] }));
    return s;
  };

  const toastEl = () => document.getElementById('toast');
  let toastTimer = null;
  J.toast = (msg) => {
    const n = toastEl();
    n.textContent = msg;
    n.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => n.classList.remove('show'), 4200);
  };

  // ── Sheets (bottom sheets on phones, a centred panel on wide screens) ───────

  let sheetReturnFocus = null;
  let sheetLocked = () => false;
  const sheetRoot = () => document.getElementById('sheet-root');
  J.openSheet = (labelId, build, opts = {}) => {
    sheetReturnFocus = opts.returnFocus || document.activeElement;
    sheetLocked = opts.locked || (() => false);
    const sheet = el('div', { class: 'sheet' + (opts.wide ? ' wide' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': labelId });
    const scrim = el('div', { class: 'scrim', onclick: (e) => { if (e.target === scrim && !sheetLocked()) J.closeSheet(); } }, sheet);
    sheetRoot().replaceChildren(scrim);
    document.body.classList.add('sheet-open');
    build(sheet);
    const first = sheet.querySelector('[autofocus], input, textarea, button');
    if (first) first.focus({ preventScroll: true });
    return sheet;
  };
  J.closeSheet = () => {
    const root = sheetRoot();
    if (!root.firstChild) return;
    root.replaceChildren();
    document.body.classList.remove('sheet-open');
    if (sheetReturnFocus && sheetReturnFocus.isConnected) sheetReturnFocus.focus({ preventScroll: true });
    sheetReturnFocus = null;
  };
  J.sheetOpen = () => !!sheetRoot().firstChild;
  document.addEventListener('keydown', (e) => {
    const root = sheetRoot();
    if (!root || !root.firstChild) return;
    if (e.key === 'Escape' && !sheetLocked()) J.closeSheet();
    if (e.key === 'Tab') {
      const items = [...root.querySelectorAll('button, input, select, textarea, a[href]')].filter((n) => !n.disabled);
      if (!items.length) return;
      const [a, z] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // ── Dates ───────────────────────────────────────────────────────────────────

  const pad = (n) => String(n).padStart(2, '0');
  J.pad = pad;
  J.today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  J.addDays = (iso, n) => {
    const d = new Date(iso + 'T12:00:00');
    d.setDate(d.getDate() + n);
    return J.today(d);
  };
  // The JLPT is held on the first Sunday of July and of December.
  J.nextExam = (which, from = new Date()) => {
    const firstSunday = (y, m) => { const d = new Date(y, m, 1); d.setDate(1 + ((7 - d.getDay()) % 7)); return d; };
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const months = which === 'jul' ? [6] : which === 'dec' ? [11] : [6, 11];
    for (let y = start.getFullYear(); y <= start.getFullYear() + 1; y++) {
      for (const m of months) {
        const d = firstSunday(y, m);
        if (d >= start) return { date: d, days: Math.round((d - start) / 86400000) };
      }
    }
    return null;
  };
  J.uid = (n = 16) => {
    const a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return [...a].map((b) => 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 56]).join('');
  };

  // ── Study data (static JSON next to the app, cached per session) ────────────

  const cache = new Map();
  J.load = (path) => {
    if (!cache.has(path)) {
      cache.set(path, fetch(J.DATA + path + '?v=' + J.DATA_V).then((r) => {
        if (!r.ok) throw new Error('data ' + r.status);
        return r.json();
      }).catch((e) => { cache.delete(path); throw e; }));
    }
    return cache.get(path);
  };
  J.lvl = (level) => String(level).toLowerCase();
  // Drills: ours and JLPTSuccess (drills.json) plus the Japanese AI Coach bank, kept in its own file.
  J.levelData = (level, name) => (name !== 'drills' ? J.load(`${J.lvl(level)}/${name}.json`)
    : Promise.all([J.load(`${J.lvl(level)}/drills.json`), J.load(`${J.lvl(level)}/aicoach.json`).catch(() => ({}))]).then(([d, a]) => {
      const out = { ...d };
      for (const [k, v] of Object.entries(a)) out[k] = [...(out[k] || []), ...v];
      return out;
    }));

  // ── Routing (#/view/arg) ────────────────────────────────────────────────────

  J.views = {};
  J.go = (hash) => { if (location.hash === hash) J.route(); else location.hash = hash; };
  J.leaveGuard = null;      // a function returning a message while leaving should be confirmed
  let lastHash = location.hash;
  J.route = () => {
    if (J.leaveGuard && location.hash !== lastHash) {
      const msg = J.leaveGuard();
      if (msg && !confirm(msg)) { history.replaceState(null, '', lastHash || '#/'); return; }
      J.leaveGuard = null;
    }
    lastHash = location.hash;
    const [name, ...args] = (location.hash.replace(/^#\/?/, '') || 'home').split('/').map(decodeURIComponent);
    const view = J.views[name] || J.views.home;
    J.closeSheet();
    if (J.audio) J.audio.stop();
    J.current = name in J.views ? name : 'home';
    J.renderShell();
    const main = document.getElementById('main');
    main.replaceChildren();
    window.scrollTo(0, 0);
    Promise.resolve(view(main, ...args)).catch((e) => {
      console.error(e);
      main.replaceChildren(el('div', { class: 'card' }, el('p', { text: J.t('loadFailed') }),
        el('button', { class: 'btn', type: 'button', text: J.t('tryAgain'), onclick: () => J.route() })));
    });
  };
  window.addEventListener('hashchange', () => J.route());
  window.addEventListener('beforeunload', (e) => {
    if (J.leaveGuard && J.leaveGuard()) { e.preventDefault(); e.returnValue = ''; }
  });

  J.shuffle = (arr, seed) => {
    const a = arr.slice();
    let s = seed === undefined ? Math.random() * 2 ** 31 : seed;
    const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor((seed === undefined ? Math.random() : rnd()) * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
})();
