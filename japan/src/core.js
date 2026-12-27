// Shared helpers for Japan 47: DOM creation (no innerHTML), i18n, sheets, toasts, and original hanko stamp SVGs.
(() => {
  'use strict';
  const JP = (window.JP = window.JP || {});
  const I18N = window.JAPAN_I18N;
  const IS_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  JP.IS_LOCAL = IS_LOCAL;
  JP.API = IS_LOCAL ? '/japan-api' : 'https://alston-b550mh.tail8c7cb3.ts.net/japan-api';
  const LANG_KEY = 'japan47_lang';

  function pickLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch {}
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^ja\b/i.test(nav) ? 'ja' : 'en';
  }
  JP.lang = pickLang();
  let L = I18N[JP.lang];
  JP.L = () => L;
  JP.I18N = I18N;

  function fill(v, params) {
    if (typeof v === 'function') return v(params || {});
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (params && k in params ? String(params[k]) : m));
  }
  JP.t = (key, params) => fill(key in L ? L[key] : I18N.en[key] !== undefined ? I18N.en[key] : key, params);
  JP.setLang = (code) => {
    if (!I18N[code]) return false;
    JP.lang = code;
    L = I18N[code];
    try { localStorage.setItem(LANG_KEY, code); } catch {}
    document.documentElement.lang = code;
    document.title = JP.t('title');
    return true;
  };
  document.documentElement.lang = JP.lang;
  document.title = JP.t('title');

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
  JP.el = el;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  JP.svg = (tag, attrs, ...kids) => {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v !== null && v !== undefined) n.setAttribute(k, String(v));
    }
    for (const k of kids.flat(Infinity)) {
      if (k !== null && k !== undefined && k !== false) {
        n.append(k instanceof Node ? k : document.createTextNode(String(k)));
      }
    }
    return n;
  };

  JP.prefName = (p) => (JP.lang === 'ja' ? p.ja : p.en);
  JP.prefBoth = (p) => (JP.lang === 'ja' ? `${p.ja} · ${p.en}` : `${p.en} · ${p.ja}`);
  JP.regionName = (r) => (JP.lang === 'ja' ? r.ja : r.en);

  JP.todayIso = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  // Toast
  let toastTimer = null;
  JP.toast = (msg) => {
    const node = document.getElementById('toast');
    if (!node) return;
    node.textContent = String(msg || '');
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 3200);
  };

  // Modal / Sheet
  let activeClose = null;
  JP.closeSheet = () => {
    const root = document.getElementById('sheet-root');
    if (root) root.replaceChildren();
    document.body.classList.remove('sheet-open');
    if (activeClose) {
      const fn = activeClose;
      activeClose = null;
      fn();
    }
  };
  JP.openSheet = (titleText, bodyNode, onClose) => {
    JP.closeSheet();
    const root = document.getElementById('sheet-root');
    activeClose = onClose || null;
    const closeBtn = el('button', {
      type: 'button',
      class: 'btn small quiet',
      text: JP.t('close'),
      onclick: () => JP.closeSheet(),
    });
    const head = el('div', { class: 'sheet-head' },
      el('h2', { class: 'sheet-title', text: titleText }),
      closeBtn,
    );
    const panel = el('div', { class: 'sheet-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': titleText },
      head,
      el('div', { class: 'sheet-body' }, bodyNode),
    );
    const backdrop = el('div', {
      class: 'sheet-backdrop',
      onclick: (e) => { if (e.target === backdrop) JP.closeSheet(); },
    }, panel);
    root.replaceChildren(backdrop);
    document.body.classList.add('sheet-open');
    closeBtn.focus();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('sheet-open')) JP.closeSheet();
  });

  // Original geometric travel-stamp / hanko SVGs (8 regions + 4 milestones)
  const REGION_MOTIFS = {
    // Hokkaido: 6-point northern star / snow crystal
    hokkaido: (c) => [
      JP.svg('path', { d: 'M36 16v40M19 26l34 20M53 26L19 46', stroke: c, 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
      JP.svg('circle', { cx: 36, cy: 36, r: 5, fill: 'none', stroke: c, 'stroke-width': 2.2 }),
    ],
    // Tohoku: twin peaks + cedar wave
    tohoku: (c) => [
      JP.svg('path', { d: 'M16 48L29 24l9 15 6-9 12 18z', fill: 'none', stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }),
      JP.svg('line', { x1: 16, y1: 53, x2: 56, y2: 53, stroke: c, 'stroke-width': 2 }),
    ],
    // Kanto: crisp station lattice / Edo grid
    kanto: (c) => [
      JP.svg('rect', { x: 20, y: 20, width: 32, height: 32, fill: 'none', stroke: c, 'stroke-width': 2.4 }),
      JP.svg('path', { d: 'M36 20v32M20 36h32', stroke: c, 'stroke-width': 2 }),
      JP.svg('circle', { cx: 36, cy: 36, r: 4, fill: c }),
    ],
    // Chubu: Mt. Fuji silhouette & snowline
    chubu: (c) => [
      JP.svg('path', { d: 'M14 50L31 23h10l17 27z', fill: 'none', stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }),
      JP.svg('path', { d: 'M27 31l4.5 3 4.5-3 4.5 3 4.5-3', fill: 'none', stroke: c, 'stroke-width': 2 }),
    ],
    // Kansai: torii gate frame
    kansai: (c) => [
      JP.svg('path', { d: 'M16 24h40M20 31h32M25 24v28M47 24v28', fill: 'none', stroke: c, 'stroke-width': 2.6, 'stroke-linecap': 'round' }),
      JP.svg('line', { x1: 36, y1: 24, x2: 36, y2: 31, stroke: c, 'stroke-width': 2.4 }),
    ],
    // Chugoku: sea torii & tide lines
    chugoku: (c) => [
      JP.svg('path', { d: 'M20 24h32M23 30h26M27 24v20M45 24v20', fill: 'none', stroke: c, 'stroke-width': 2.3, 'stroke-linecap': 'round' }),
      JP.svg('path', { d: 'M16 49c6-3 12 3 20 0s14 3 20 0', fill: 'none', stroke: c, 'stroke-width': 2.2, 'stroke-linecap': 'round' }),
    ],
    // Shikoku: 4-island compass ring
    shikoku: (c) => [
      JP.svg('circle', { cx: 36, cy: 36, r: 16, fill: 'none', stroke: c, 'stroke-width': 2.2 }),
      JP.svg('path', { d: 'M36 16v8M36 48v8M16 36h8M48 36h8', stroke: c, 'stroke-width': 2.4, 'stroke-linecap': 'round' }),
      JP.svg('circle', { cx: 36, cy: 36, r: 4, fill: c }),
    ],
    // Kyushu-Okinawa: southern sun & horizon wave
    'kyushu-okinawa': (c) => [
      JP.svg('circle', { cx: 36, cy: 31, r: 9, fill: 'none', stroke: c, 'stroke-width': 2.4 }),
      JP.svg('path', { d: 'M36 16v3M23 21l2.5 2.5M49 21l-2.5 2.5M18 31h4M50 31h4', stroke: c, 'stroke-width': 2.1, 'stroke-linecap': 'round' }),
      JP.svg('path', { d: 'M16 47c7-4 13 4 20 0s13 4 20 0', fill: 'none', stroke: c, 'stroke-width': 2.3, 'stroke-linecap': 'round' }),
    ],
  };

  JP.stampSvg = (kind, id, earned) => {
    const color = earned ? '#B02E26' : '#8D8678';
    const kids = [];
    if (kind === 'milestone') {
      // Classic square hanko seal for milestones
      kids.push(JP.svg('rect', { x: 5, y: 5, width: 62, height: 62, rx: 6, fill: 'none', stroke: color, 'stroke-width': 3.2 }));
      kids.push(JP.svg('rect', { x: 10, y: 10, width: 52, height: 52, rx: 3, fill: 'none', stroke: color, 'stroke-width': 1.2, 'stroke-dasharray': earned ? '' : '3 3' }));
      const kanji = { 1: '壱', 10: '拾', 24: '半', 47: '完' }[id] || '';
      kids.push(JP.svg('text', {
        x: 36, y: 34, 'text-anchor': 'middle', fill: color,
        'font-size': 18, 'font-weight': 700, 'font-family': 'Georgia, serif',
      }, kanji));
      kids.push(JP.svg('text', {
        x: 36, y: 54, 'text-anchor': 'middle', fill: color,
        'font-size': 17, 'font-weight': 700, 'font-family': 'system-ui, sans-serif',
      }, String(id)));
    } else {
      // Classic round eki-stamp medallion for the 8 regions
      kids.push(JP.svg('circle', { cx: 36, cy: 36, r: 31, fill: 'none', stroke: color, 'stroke-width': 3 }));
      kids.push(JP.svg('circle', { cx: 36, cy: 36, r: 26, fill: 'none', stroke: color, 'stroke-width': 1.2, 'stroke-dasharray': earned ? '' : '3 3' }));
      const fn = REGION_MOTIFS[id];
      if (fn) kids.push(...fn(color));
    }
    return JP.svg('svg', {
      viewBox: '0 0 72 72',
      class: 'stamp-svg' + (earned ? ' earned' : ''),
      'aria-hidden': 'true',
    }, kids);
  };
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
