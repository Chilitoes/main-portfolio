(() => {
  'use strict';

  const IS_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const API = IS_LOCAL ? '/warranty-api' : 'https://alston-b550mh.tail8c7cb3.ts.net/warranty-api';
  const TOKEN_KEY = 'warranty_session_token';

  const ITEM_TYPES = ['Aircon', 'Fridge', 'TV', 'Washing machine', 'Microwave', 'Air purifier', 'Phone', 'Laptop', 'Fan', 'Other'];
  // The big buttons on "Add an item": the type and its short label.
  const QUICK_TYPES = [['Aircon', 'Aircon'], ['Fridge', 'Fridge'], ['TV', 'TV'], ['Washing machine', 'Washer'], ['Phone', 'Phone'], ['Laptop', 'Laptop'], ['Fan', 'Fan'], ['Other', 'Other']];
  const DEFAULT_ROOMS = ['Living room', 'Kitchen', 'Bedroom', 'Laundry', 'Study'];
  const CURRENCIES = ['SGD', 'USD', 'MYR', 'EUR', 'GBP', 'AUD', 'JPY', 'CNY', 'HKD', 'TWD', 'THB', 'IDR', 'KRW', 'PHP', 'INR', 'NZD', 'CAD', 'CHF'];
  const PHOTO_KIND_LABEL = {
    receipt: 'Receipt',
    product: 'Product',
    warranty_card: 'Warranty card',
    invoice: 'Invoice',
    other: 'Other',
  };
  const HISTORY_KIND_LABEL = {
    service: 'Service',
    repair: 'Repair',
    claim: 'Warranty claim',
    other: 'Note',
  };
  const CLAIM_STATUS_LABEL = {
    '': 'None',
    open: 'Open',
    in_progress: 'In progress',
    approved: 'Approved',
    resolved: 'Resolved',
    denied: 'Denied',
  };

  const state = {
    config: null,
    user: null,
    token: localStorage.getItem(TOKEN_KEY) || null,
    today: localTodayIso(),
    view: 'loading', // loading | signin | home | item | form | schedule | log | reminders | error
    items: [],
    reminders: { today: '', badgeCount: 0, needsLook: [], comingUp: [], later: [] },
    currentItem: null,
    groupBy: 'room',
    filter: 'All',
    search: '',
    routeParams: {},
    modal: null,
    loadErr: '',
    authErr: '',
    googleReady: null,
    busy: false,
  };

  const appRoot = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const photoBlobUrls = new Map();     // photoId -> objectURL
  const photoFetches = new Map();      // photoId -> Promise<string|null>
  let toastTimer = null;

  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

  // ── Pure DOM helpers (zero innerHTML anywhere) ──────────────────────────────

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = String(v);
        else if (k === 'value') node.value = String(v);
        else if (k === 'checked') node.checked = Boolean(v);
        else if (k === 'style' && typeof v === 'object') {
          for (const [sk, sv] of Object.entries(v)) {
            if (sk.startsWith('--')) node.style.setProperty(sk, String(sv));
            else node.style[sk] = sv;
          }
        } else if (k.startsWith('on') && typeof v === 'function') {
          node.addEventListener(k.slice(2), v);
        } else if (v === true) {
          node.setAttribute(k, '');
        } else {
          node.setAttribute(k, String(v));
        }
      }
    }
    for (const ch of children.flat()) {
      if (ch === null || ch === undefined || ch === false) continue;
      node.append(ch instanceof Node ? ch : document.createTextNode(String(ch)));
    }
    return node;
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICON_SHAPES = {
    aircon: [
      ['rect', { x: 3, y: 5, width: 18, height: 8, rx: 2 }],
      ['path', { d: 'M6 10h12M7.5 16c0 1.5-.6 2.6-1.5 3.5M12 16v3.5M16.5 16c0 1.5.6 2.6 1.5 3.5' }],
    ],
    fridge: [
      ['rect', { x: 6, y: 2.5, width: 12, height: 19, rx: 2 }],
      ['path', { d: 'M6 9.5h12M9 5.5v2M9 12v3' }],
    ],
    tv: [
      ['rect', { x: 2.5, y: 4, width: 19, height: 13, rx: 2 }],
      ['path', { d: 'M8 21h8M12 17v4' }],
    ],
    washer: [
      ['rect', { x: 4, y: 2.5, width: 16, height: 19, rx: 2 }],
      ['circle', { cx: 12, cy: 13.5, r: 4.6 }],
      ['path', { d: 'M7 6h3' }],
      ['circle', { cx: 16, cy: 6, r: 0.7 }],
    ],
    microwave: [
      ['rect', { x: 2.5, y: 5, width: 19, height: 14, rx: 2 }],
      ['rect', { x: 5, y: 8, width: 10, height: 8, rx: 1 }],
      ['path', { d: 'M18 9v.01M18 12v.01M18 15v.01' }],
    ],
    purifier: [
      ['rect', { x: 7, y: 3, width: 10, height: 18, rx: 3 }],
      ['path', { d: 'M10 8h4M10 11h4M10 14h4' }],
    ],
    drop: [
      ['path', { d: 'M12 3.5C9 7.5 6.5 10.5 6.5 14a5.5 5.5 0 0 0 11 0c0-3.5-2.5-6.5-5.5-10.5z' }],
    ],
    wrench: [
      ['path', { d: 'M14.5 6.5a4 4 0 0 0-5.2 5.2L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.2-5.2l-2.4 2.4-2.6-.4-.4-2.6z' }],
    ],
    shield: [
      ['path', { d: 'M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6z' }],
      ['path', { d: 'M9 12l2 2 4-4' }],
    ],
    bell: [
      ['path', { d: 'M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z' }],
      ['path', { d: 'M10 20.5a2 2 0 0 0 4 0' }],
    ],
    camera: [
      ['path', { d: 'M4 8h3l2-3h6l2 3h3v11H4z' }],
      ['circle', { cx: 12, cy: 13, r: 3.5 }],
    ],
    mobile: [
      ['rect', { x: 7, y: 2.5, width: 10, height: 19, rx: 2 }],
      ['path', { d: 'M11 18.5h2' }],
    ],
    laptop: [
      ['rect', { x: 4.5, y: 5, width: 15, height: 10, rx: 1.5 }],
      ['path', { d: 'M2.5 19h19' }],
    ],
    fan: [
      ['circle', { cx: 12, cy: 8.5, r: 5.5 }],
      ['path', { d: 'M12 14v7M8 21h8M12 8.5V5M12 8.5l3 1.7M12 8.5l-3 1.7' }],
    ],
    plus: [['path', { d: 'M12 5v14M5 12h14' }]],
    home: [['path', { d: 'M3 11l9-7 9 7M5.5 9.5V20h13V9.5' }]],
    chev: [['path', { d: 'M9 6l6 6-6 6' }]],
    back: [['path', { d: 'M15 6l-6 6 6 6' }]],
    phone: [['path', { d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z' }]],
    mail: [
      ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
      ['path', { d: 'M4 7l8 6 8-6' }],
    ],
    link: [['path', { d: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1' }]],
    note: [
      ['rect', { x: 5, y: 3, width: 14, height: 18, rx: 2 }],
      ['path', { d: 'M8.5 8h7M8.5 12h7M8.5 16h4' }],
    ],
    check: [['path', { d: 'M5 12.5l4.5 4.5L19 7.5' }]],
    clock: [
      ['circle', { cx: 12, cy: 12, r: 8.5 }],
      ['path', { d: 'M12 7.5V12l3 2' }],
    ],
    receipt: [
      ['path', { d: 'M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5z' }],
      ['path', { d: 'M9 8h6M9 12h6M9 16h3' }],
    ],
    calendar: [
      ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
      ['path', { d: 'M3 10h18M8 3v4M16 3v4' }],
    ],
    search: [
      ['circle', { cx: 11, cy: 11, r: 6.5 }],
      ['path', { d: 'M16 16l4.5 4.5' }],
    ],
    edit: [['path', { d: 'M4 20h4L19 9l-4-4L4 16z' }]],
    trash: [
      ['path', { d: 'M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13' }],
    ],
  };

  function icon(name, cls = '') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', cls ? `ic ${cls}` : 'ic');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const shapes = ICON_SHAPES[name] || ICON_SHAPES.shield;
    for (const [tag, attrs] of shapes) {
      const node = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      svg.appendChild(node);
    }
    return svg;
  }

  function typeIconName(itemType) {
    const s = String(itemType || '').toLowerCase();
    if (s.includes('aircon') || s.includes('air con') || /\bac\b/.test(s)) return 'aircon';
    if (s.includes('fridge') || s.includes('refrig') || s.includes('freezer')) return 'fridge';
    if (s === 'tv' || s.includes('television')) return 'tv';
    if (s.includes('wash') || s.includes('dryer') || s.includes('laundry')) return 'washer';
    if (s.includes('microwave') || s.includes('oven')) return 'microwave';
    if (s.includes('purifier') || s.includes('dehumid')) return 'purifier';
    if (/laptop|macbook|notebook/.test(s)) return 'laptop';
    if (/\b(i|hand|smart)?phone\b|\bmobile\b/.test(s)) return 'mobile';
    if (/\bfan\b/.test(s)) return 'fan';
    if (s.includes('filter') || s.includes('water')) return 'drop';
    return 'shield';
  }

  // On phones the message docks onto the top of the bottom bar, under the raised Add button,
  // and the page makes room for it (extra bottom space, scrolled up by the same amount), so it
  // never hides content or blocks a tap. Desktop, and phones with a dialog open, keep the pill.
  let toastRoom = 0;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    placeToast(true);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      clearToastRoom();
    }, Math.max(2800, msg.length * 60)); // longer messages stay long enough to read
  }

  // Also runs after every render (a save that changes screens swaps the bottom bar under it).
  // Only a new toast scrolls the page; a new screen stays at the top.
  function placeToast(scroll) {
    if (!toastEl.classList.contains('show')) return;
    const bar = window.matchMedia('(max-width: 899px)').matches && !document.querySelector('.backdrop')
      ? [...document.querySelectorAll('.tabbar, .savebar')].find(n => n.getClientRects().length)
      : null;
    toastEl.classList.toggle('docked', Boolean(bar));
    if (!bar) {
      toastEl.style.bottom = '';
      toastEl.style.paddingBottom = '';
      clearToastRoom();
      return;
    }
    const barTop = bar.getBoundingClientRect().top;
    const rects = [bar, ...bar.querySelectorAll('*')].map(n => n.getBoundingClientRect()).filter(r => r.height);
    const bump = Math.max(0, barTop - Math.min(...rects.map(r => r.top)));
    toastEl.style.bottom = (window.innerHeight - barTop) + 'px';
    toastEl.style.paddingBottom = (bump + 10) + 'px';
    const room = toastEl.offsetHeight;
    if (room !== toastRoom) {
      document.body.style.paddingBottom = room + 'px';
      if (scroll === true) window.scrollBy(0, room - toastRoom);
      toastRoom = room;
    }
  }

  function clearToastRoom() {
    if (!toastRoom) return;
    document.body.style.paddingBottom = '';
    toastRoom = 0;
  }

  function initials(name) {
    const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function firstName(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    return parts[0] || '';
  }

  // ── Date & Currency helpers ─────────────────────────────────────────────────

  function localTodayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseIso(iso) {
    if (!iso) return null;
    const [y, m, d] = String(iso).split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  function fmtDate(iso) {
    const d = parseIso(iso);
    if (!d) return '';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function fmtShortDate(iso) {
    const d = parseIso(iso);
    if (!d) return '';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).replace(/ /g, '\u00a0');  // "18 Dec" stays on one line
  }

  function addMonthsIso(iso, months) {
    const d = parseIso(iso);
    if (!d || !Number.isFinite(months) || months < 1) return '';
    const total = d.getFullYear() * 12 + d.getMonth() + months;
    const y = Math.floor(total / 12);
    const m = total % 12;
    const maxDay = new Date(y, m + 1, 0).getDate();
    const day = Math.min(d.getDate(), maxDay);
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function daysBetween(fromIso, toIso) {
    const a = parseIso(fromIso);
    const b = parseIso(toIso);
    if (!a || !b) return null;
    return Math.round((b - a) / 86400000);
  }

  function relDaysText(days, mode) {
    if (days === null || days === undefined) return '';
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    if (days === -1) return mode === 'service' ? '1 day late' : 'Yesterday';
    if (days > 1) {
      if (mode === 'warranty') return `${days} days left`;
      return `In ${days} days`;
    }
    const abs = Math.abs(days);
    return mode === 'service' ? `${abs} days late` : `${abs} days ago`;
  }

  function longRemainingText(days) {
    if (days === null || days === undefined) return '';
    if (days < 0) return 'Expired';
    if (days === 0) return 'Ends today';
    if (days === 1) return '1 day left';
    if (days < 60) return `${days} days left`;
    const months = Math.round(days / 30.4375);
    const y = Math.floor(months / 12);
    const m = months % 12;
    const parts = [];
    if (y) parts.push(`${y} year${y > 1 ? 's' : ''}`);
    if (m) parts.push(`${m} month${m > 1 ? 's' : ''}`);
    return (parts.join(', ') || `${days} days`) + ' left';
  }

  function fmtMoney(amount, currency = 'SGD') {
    if (amount === null || amount === undefined || amount === '') return '';
    const n = Number(amount);
    if (!Number.isFinite(n)) return '';
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: currency || 'SGD',
        maximumFractionDigits: Number.isInteger(n) ? 0 : 2,
      }).format(n);
    } catch {
      return `${currency || 'SGD'} ${n.toFixed(Number.isInteger(n) ? 0 : 2)}`;
    }
  }

  function fmtBytes(bytes) {
    const b = Number(bytes) || 0;
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(0)} KB`;
    return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  }

  function statusTag(kind, text) {
    return el('span', { class: `tag t-${kind}` }, el('i', { 'aria-hidden': 'true' }), text);
  }

  function itemTags(it) {
    const out = [];
    if (it.warrantyStatus === 'ending_soon') {
      out.push(statusTag('soon', it.daysLeft === 0 ? 'Ends today' : 'Ending soon'));
    } else if (it.warrantyStatus === 'covered') {
      out.push(statusTag('covered', it.warrantyExtendedActive ? 'Covered, extended' : 'Covered'));
    } else if (it.warrantyStatus === 'expired') {
      out.push(statusTag('expired', 'Expired'));
    }
    if (it.serviceDue && it.nextService) {
      const s = it.nextService;
      const lbl = s.overdue ? 'Service overdue' : `Service due ${fmtShortDate(s.nextDueDate)}`;
      out.push(statusTag('service', lbl));
    }
    return out;
  }

  // ── Authenticated Photo Blob Cache ──────────────────────────────────────────

  function revokeAllPhotos() {
    for (const url of photoBlobUrls.values()) {
      try { URL.revokeObjectURL(url); } catch {}
    }
    photoBlobUrls.clear();
    photoFetches.clear();
  }

  function revokePhoto(photoId) {
    const url = photoBlobUrls.get(photoId);
    if (url) {
      try { URL.revokeObjectURL(url); } catch {}
      photoBlobUrls.delete(photoId);
    }
    photoFetches.delete(photoId);
  }

  function loadPhotoBlob(photoId) {
    if (photoBlobUrls.has(photoId)) return Promise.resolve(photoBlobUrls.get(photoId));
    if (photoFetches.has(photoId)) return photoFetches.get(photoId);
    const tokenAtStart = state.token;
    const p = fetch(`${API}/photos/${photoId}`, {
      headers: tokenAtStart ? { Authorization: 'Bearer ' + tokenAtStart } : {},
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const blob = await res.blob();
        if (state.token !== tokenAtStart) return null;
        const url = URL.createObjectURL(blob);
        photoBlobUrls.set(photoId, url);
        return url;
      })
      .catch(() => null)
      .finally(() => {
        photoFetches.delete(photoId);
      });
    photoFetches.set(photoId, p);
    return p;
  }

  function authImg(photo, altText, className = '') {
    const img = el('img', { alt: altText || PHOTO_KIND_LABEL[photo.kind] || 'Photo', class: className });
    const cached = photoBlobUrls.get(photo.id);
    if (cached) {
      img.src = cached;
    } else {
      loadPhotoBlob(photo.id).then((url) => {
        if (url && img.isConnected) img.src = url;
      });
    }
    return img;
  }

  // ── API client ──────────────────────────────────────────────────────────────

  function friendlyError(status, detail, method) {
    if (status === 507) return 'Storage is full right now, so nothing new can be added. You can still edit or remove old items.';
    if (status === 429) return 'That’s a lot at once. Wait a moment and try again.';
    if (status === 413) return typeof detail === 'string' && detail ? detail : 'That’s too large to save.';
    if (status === 503 && typeof detail === 'string' && detail) return detail;
    if (status >= 500) return 'Something went wrong on our side. Try again in a moment.';
    if (typeof detail === 'string' && detail) return detail;
    if (status === 422) return 'Something there didn’t look right. Check it and try again.';
    return method === 'GET' ? 'Couldn’t load that. Try again.' : 'Couldn’t save. Try again.';
  }

  let scanWait = Promise.resolve(); // the last receipt scan sent: the server reads one per person at a time

  async function api(method, path, body) {
    const headers = {};
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    let payload;
    if (body instanceof FormData) {
      payload = body;
    } else if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
      payload = JSON.stringify(body);
    }
    let res;
    try {
      res = await fetch(API + path, { method, headers, body: payload });
    } catch {
      const err = new Error(method === 'GET'
        ? 'Couldn’t reach Warranty. Check your connection and try again.'
        : 'Couldn’t save. Check your connection and try again.');
      err.network = true;
      throw err;
    }
    let data = null;
    try { data = await res.json(); } catch {}
    if (!res.ok) {
      if (res.status === 401 && !path.startsWith('/auth/')) {
        clearSession();
        render();
        toast('You’ve been signed out. Sign in again to carry on.');
      }
      const err = new Error(friendlyError(res.status, data && data.detail, method));
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function setSession(user, token) {
    state.user = { id: user.id, name: user.name, email: user.email, usage: user.usage || null };
    if (token) {
      state.token = token;
      localStorage.setItem(TOKEN_KEY, token);
    }
  }

  function clearSession() {
    revokeAllPhotos();
    state.user = null;
    state.token = null;
    state.items = [];
    state.currentItem = null;
    state.reminders = { today: state.today, badgeCount: 0, needsLook: [], comingUp: [], later: [] };
    state.modal = null;
    state.view = 'signin';
    localStorage.removeItem(TOKEN_KEY);
  }

  // ── Google Sign-In ──────────────────────────────────────────────────────────

  async function ensureConfig() {
    if (state.config) return state.config;
    state.config = await api('GET', '/config');
    return state.config;
  }

  function loadGsiScript() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      return Promise.resolve();
    }
    if (!state.googleReady) {
      state.googleReady = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Couldn’t load Google sign-in.'));
        document.head.appendChild(s);
      });
    }
    return state.googleReady;
  }

  async function signInWithCredential(credential) {
    state.authErr = '';
    try {
      const me = await api('POST', '/auth/google', { credential });
      setSession(me, me.token);
      navigate('#/');
    } catch (e) {
      state.authErr = e.message || 'Sign-in didn’t work. Try again.';
      render();
    }
  }

  async function mountGoogleButton(slotEl) {
    try {
      const cfg = await ensureConfig();
      if (!cfg.googleClientId) {
        state.authErr = 'Google sign-in isn’t set up yet.';
        if (slotEl.isConnected) render();
        return;
      }
      await loadGsiScript();
      if (!slotEl.isConnected) return;
      window.google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        callback: (r) => { if (r && r.credential) signInWithCredential(r.credential); },
      });
      slotEl.replaceChildren();
      window.google.accounts.id.renderButton(slotEl, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        width: Math.min(320, Math.max(240, slotEl.clientWidth || 300)),
      });
    } catch (e) {
      if (slotEl.isConnected) {
        slotEl.replaceChildren(el('p', { class: 'fine', text: e.message || 'Google sign-in couldn’t load.' }));
      }
    }
  }

  // ── Routing & Data Loading ──────────────────────────────────────────────────

  function navigate(hash) {
    if (location.hash === hash) {
      routeFromHash();
    } else {
      location.hash = hash;
    }
  }

  async function refreshListAndReminders() {
    const [itemsRes, remRes] = await Promise.all([
      api('GET', '/items'),
      api('GET', '/reminders'),
    ]);
    state.items = itemsRes.items || [];
    state.reminders = remRes || { today: state.today, badgeCount: 0, needsLook: [], comingUp: [], later: [] };
    if (remRes && remRes.today) state.today = remRes.today;
    else if (itemsRes && itemsRes.today) state.today = itemsRes.today;
  }

  async function refreshItem(itemId) {
    const [detail, remRes] = await Promise.all([
      api('GET', `/items/${itemId}`),
      api('GET', '/reminders'),
    ]);
    state.currentItem = detail;
    state.reminders = remRes || state.reminders;
    if (remRes && remRes.today) state.today = remRes.today;
  }

  async function routeFromHash() {
    if (!state.token) {
      state.view = 'signin';
      render();
      return;
    }
    const raw = (location.hash || '#/').replace(/^#/, '') || '/';
    state.loadErr = '';
    state.modal = null;

    try {
      if (!state.user) {
        const me = await api('GET', '/me');
        setSession(me, null);
      }

      let m;
      if (raw === '/' || raw === '/home') {
        state.view = 'home';
        await refreshListAndReminders();
      } else if (raw === '/add') {
        state.view = 'form';
        state.routeParams = { mode: 'create' };
        state.currentItem = null;
        if (!state.items.length) await refreshListAndReminders();
      } else if (raw === '/reminders') {
        state.view = 'reminders';
        const remRes = await api('GET', '/reminders');
        state.reminders = remRes;
        if (remRes && remRes.today) state.today = remRes.today;
      } else if ((m = raw.match(/^\/item\/(\d+)$/))) {
        state.view = 'item';
        state.routeParams = { itemId: Number(m[1]) };
        await refreshItem(Number(m[1]));
      } else if ((m = raw.match(/^\/item\/(\d+)\/edit$/))) {
        state.view = 'form';
        state.routeParams = { mode: 'edit', itemId: Number(m[1]) };
        await refreshItem(Number(m[1]));
      } else if ((m = raw.match(/^\/item\/(\d+)\/schedule\/new$/))) {
        state.view = 'schedule';
        state.routeParams = { itemId: Number(m[1]), scheduleId: null };
        await refreshItem(Number(m[1]));
      } else if ((m = raw.match(/^\/item\/(\d+)\/schedule\/(\d+)$/))) {
        state.view = 'schedule';
        state.routeParams = { itemId: Number(m[1]), scheduleId: Number(m[2]) };
        await refreshItem(Number(m[1]));
      } else if ((m = raw.match(/^\/item\/(\d+)\/log\/done\/(\d+)$/))) {
        state.view = 'log';
        state.routeParams = { itemId: Number(m[1]), scheduleId: Number(m[2]), historyId: null };
        await refreshItem(Number(m[1]));
      } else if ((m = raw.match(/^\/item\/(\d+)\/log\/(\d+)$/))) {
        state.view = 'log';
        state.routeParams = { itemId: Number(m[1]), scheduleId: null, historyId: Number(m[2]) };
        await refreshItem(Number(m[1]));
      } else if ((m = raw.match(/^\/item\/(\d+)\/log$/))) {
        state.view = 'log';
        state.routeParams = { itemId: Number(m[1]), scheduleId: null, historyId: null };
        await refreshItem(Number(m[1]));
      } else {
        state.view = 'home';
        await refreshListAndReminders();
      }
      render();
      window.scrollTo(0, 0);
    } catch (e) {
      if (e.status === 401) return; // already signed out by api()
      if (e.status === 404) {
        toast('We couldn’t find that item.');
        navigate('#/');
        return;
      }
      state.loadErr = e.message || 'Couldn’t load Warranty.';
      state.view = 'error';
      render();
    }
  }

  // ── Chrome (Top bar, Bottom tab bar, Account button) ───────────────────────

  function brandEl() {
    return el(
      'a',
      {
        class: 'brand',
        href: '#/',
        onclick: (e) => { e.preventDefault(); navigate('#/'); },
      },
      el('span', { class: 'mk', 'aria-hidden': 'true' }, icon('shield')),
      el('b', { text: 'Warranty' }),
      el('small', { text: 'alstonshi.com' }),
    );
  }

  function avatarBtn() {
    return el('button', {
      class: 'me',
      type: 'button',
      'aria-label': 'Account menu',
      text: initials(state.user ? state.user.name : '?'),
      onclick: () => openAccountModal(),
    });
  }

  function navButtons(active) {
    const count = state.reminders ? state.reminders.badgeCount || 0 : 0;
    return [
      el(
        'button',
        { type: 'button', class: active === 'home' ? 'on' : '', onclick: () => navigate('#/') },
        icon('home'),
        el('span', { text: 'Home' }),
      ),
      el(
        'button',
        { type: 'button', class: `addtab${active === 'add' ? ' on' : ''}`, onclick: () => navigate('#/add') },
        icon('plus'),
        el('span', { text: 'Add item' }),
      ),
      el(
        'button',
        { type: 'button', class: active === 'reminders' ? 'on' : '', onclick: () => navigate('#/reminders') },
        icon('bell'),
        el('span', { text: 'Reminders' }),
        count > 0 ? el('b', { class: 'badge', 'aria-label': `${count} need a look`, text: count }) : null,
      ),
    ];
  }

  function wrapChrome(pageContent, { active = '', title = '', backHash = '', backLabel = 'Back', showTabs = true, pageClass = '', saveBar = null } = {}) {
    const header = backHash
      ? el(
          'header',
          { class: 'top sub' },
          el(
            'button',
            { class: 'backbtn', type: 'button', onclick: () => navigate(backHash) },
            icon('back'),
            el('span', { text: backLabel }),
          ),
          el('h1', { class: 'subtitle', text: title }),
          el('div', { class: 'sp' }),
          avatarBtn(),
        )
      : el(
          'header',
          { class: 'top' },
          brandEl(),
          el('nav', { class: 'toptabs', 'aria-label': 'Main navigation' }, ...navButtons(active)),
          el('div', { class: 'sp' }),
          avatarBtn(),
        );

    return el(
      'div',
      { class: 'main' },
      header,
      el('main', { class: `page ${pageClass}`.trim() }, pageContent),
      saveBar || null,
      showTabs ? el('nav', { class: 'tabbar', 'aria-label': 'Main navigation' }, ...navButtons(active)) : null,
    );
  }

  // ── 1. Sign-in View ─────────────────────────────────────────────────────────

  function buildSignIn() {
    const gSlot = el('div', { class: 'gwrap' }, el('p', { class: 'fine', text: 'Loading Google sign-in…' }));
    setTimeout(() => mountGoogleButton(gSlot), 0);

    const artCards = ['fridge', 'aircon', 'tv'].map((t, i) =>
      el(
        'div',
        { class: `keep k${i}` },
        el('span', { class: 'kic' }, icon(t)),
        el('i'),
        el('i'),
        el('span', { class: 'kring', style: { '--p': [0.7, 0.25, 0.9][i] } }),
      ),
    );

    return el(
      'main',
      { class: 'signin' },
      el(
        'section',
        { class: 'si-copy' },
        brandEl(),
        el('h1', { text: 'Keep every receipt, warranty and service date in one place.' }),
        el('p', { class: 'lede', text: 'Track warranties and regular servicing for your home appliances, with receipt photos saved safely alongside them.' }),
        el(
          'ul',
          { class: 'points' },
          el('li', null, icon('receipt'), 'Keep warranty dates and receipt photos together'),
          el('li', null, icon('bell'), 'In-app reminders when you choose'),
          el('li', null, icon('shield'), 'Your items and photos are private to you'),
        ),
        state.authErr ? el('div', { class: 'errbox', role: 'alert', text: state.authErr }) : null,
        gSlot,
        window.WARRANTY_SAMPLE ? el('button', { type: 'button', class: 'ghost', text: 'Try a sample receipt', onclick: openSample }) : null,
        el('p', { class: 'fine', text: 'Same Google sign-in as Kerbside, ChartDesk, Crate and Board.' }),
      ),
      el('section', { class: 'si-art', 'aria-hidden': 'true' }, el('div', { class: 'keeps' }, ...artCards)),
    );
  }

  // A draft page can offer a made-up receipt to people who are not signed in (window.WARRANTY_SAMPLE).
  function openSample() {
    state.view = 'form';
    state.routeParams = { mode: 'create' };
    state.currentItem = null;
    render();
    window.scrollTo(0, 0);
  }

  // ── 2. Home View (Coming up stacked top to bottom) ──────────────────────────

  function comingCard(r) {
    const icName = r.targetKind === 'service' ? 'wrench' : 'shield';
    const mode = r.targetKind === 'service' ? 'service' : 'warranty';
    const countText = r.daysUntil >= 60 ? longRemainingText(r.daysUntil) : relDaysText(r.daysUntil, mode);
    const sub = r.snoozedUntil
      ? `${r.title} · Snoozed until ${fmtShortDate(r.snoozedUntil)}`
      : `${r.title} · ${fmtShortDate(r.dueDate)}`;
    return el(
      'button',
      {
        type: 'button',
        class: `cu cu-${r.kind}`,
        onclick: () => navigate(`#/item/${r.itemId}`),
      },
      el('span', { class: 'cu-ic' }, icon(icName)),
      el(
        'span',
        { class: 'cu-text' },
        el('b', { text: r.itemName }),
        el('span', { text: sub }),
      ),
      el('span', { class: 'cu-count', text: countText }),
    );
  }

  function itemRow(it) {
    const bits = [];
    const bm = [it.brand, it.model].filter(Boolean).join(' ');
    if (bm) bits.push(bm);
    if (it.activeWarrantyEnd) {
      bits.push(it.warrantyStatus === 'expired'
        ? `Ended ${fmtDate(it.activeWarrantyEnd)}`
        : `Until ${fmtDate(it.activeWarrantyEnd)}`);
    } else if (it.room) {
      bits.push(it.room);
    }

    return el(
      'button',
      {
        type: 'button',
        class: 'it',
        onclick: () => navigate(`#/item/${it.id}`),
      },
      el('span', { class: 'it-ic' }, icon(typeIconName(it.itemType))),
      el(
        'span',
        { class: 'it-text' },
        el('b', { text: it.name }),
        bits.length ? el('small', { text: bits.join(' · ') }) : null,
      ),
      el('span', { class: 'it-tags' }, ...itemTags(it)),
      el('span', { class: 'it-go' }, icon('chev')),
    );
  }

  function buildHome() {
    const fn = firstName(state.user && state.user.name);
    const greeting = el('div', { class: 'hello' }, el('h1', { text: fn ? `Hello, ${fn}` : 'Hello' }));

    if (!state.items.length) {
      const empty = el(
        'section',
        { class: 'empty' },
        el('span', { class: 'eic' }, icon('shield')),
        el('h2', { text: 'Add your first item' }),
        el('p', { text: 'Save an appliance or gadget with its warranty dates, receipt photos and service schedule so you never miss a renewal or servicing.' }),
        el('button', {
          type: 'button',
          class: 'primary',
          onclick: () => navigate('#/add'),
        }, icon('plus'), 'Add your first item'),
      );
      return wrapChrome(el('div', null, greeting, empty), { active: 'home', pageClass: 'page-home' });
    }

    // Coming up: stacked top to bottom (needsLook first, then comingUp, up to 6)
    const comingItems = [...(state.reminders.needsLook || []), ...(state.reminders.comingUp || [])].slice(0, 6);
    const comingSection = el(
      'section',
      { class: 'coming', 'aria-labelledby': 'cuh' },
      el(
        'div',
        { class: 'sechead' },
        el('h2', { id: 'cuh', text: 'Coming up' }),
        el('button', {
          type: 'button',
          class: 'more',
          text: 'All reminders',
          onclick: () => navigate('#/reminders'),
        }),
      ),
      comingItems.length
        ? el('div', { class: 'culist' }, ...comingItems.map(comingCard))
        : el('p', { class: 'quiet-note', text: 'Nothing coming up in the next 60 days.' }),
    );

    // Search + grouping
    const q = state.search.trim().toLowerCase();
    const filtered = q
      ? state.items.filter((it) => {
          const hay = [it.name, it.brand, it.model, it.room, it.itemType, it.shop, it.serialNumber].join(' ').toLowerCase();
          return hay.includes(q);
        })
      : state.items;

    const keyOf = (it) => (state.groupBy === 'room' ? (it.room || 'No room') : (it.itemType || 'Other'));
    const allKeys = [...new Set(filtered.map(keyOf))].sort((a, b) => a.localeCompare(b));
    if (state.filter !== 'All' && !allKeys.includes(state.filter)) state.filter = 'All';
    const shownKeys = state.filter === 'All' ? allKeys : allKeys.filter((k) => k === state.filter);

    const searchInput = el('input', {
      type: 'search',
      placeholder: 'Search by name, brand, room or model',
      'aria-label': 'Search your items',
      value: state.search,
      oninput: (e) => {
        const pos = e.target.selectionStart;
        state.search = e.target.value;
        renderHomeGroupsOnly();
        if (searchInput.isConnected && pos !== null) {
          try { searchInput.setSelectionRange(pos, pos); } catch {}
        }
      },
    });

    const groupsContainer = el('div', { class: 'groups', id: 'home-groups' });
    const chipsContainer = el('div', { class: 'chips', role: 'group', 'aria-label': 'Filter items', id: 'home-chips' });

    function populateGroupsAndChips() {
      const sq = state.search.trim().toLowerCase();
      const list = sq
        ? state.items.filter((it) =>
            [it.name, it.brand, it.model, it.room, it.itemType, it.shop, it.serialNumber].join(' ').toLowerCase().includes(sq),
          )
        : state.items;
      const keys = [...new Set(list.map(keyOf))].sort((a, b) => a.localeCompare(b));
      if (state.filter !== 'All' && !keys.includes(state.filter)) state.filter = 'All';
      const activeKeys = state.filter === 'All' ? keys : keys.filter((k) => k === state.filter);

      chipsContainer.replaceChildren(
        ...['All', ...keys].map((k) =>
          el('button', {
            type: 'button',
            class: `chip${state.filter === k ? ' on' : ''}`,
            text: k,
            onclick: () => {
              state.filter = k;
              populateGroupsAndChips();
            },
          }),
        ),
      );

      if (!activeKeys.length) {
        groupsContainer.replaceChildren(
          el('p', { class: 'quiet-note', style: { marginTop: '14px' }, text: 'No items match that search.' }),
        );
        return;
      }

      groupsContainer.replaceChildren(
        ...activeKeys.map((k) => {
          const members = list.filter((it) => keyOf(it) === k);
          return el(
            'section',
            { class: 'group' },
            el('h3', null, k, ' ', el('span', { text: members.length })),
            el('div', { class: 'items' }, ...members.map(itemRow)),
          );
        }),
      );
    }

    function renderHomeGroupsOnly() {
      populateGroupsAndChips();
    }

    populateGroupsAndChips();

    const allSection = el(
      'section',
      { class: 'all', 'aria-labelledby': 'allh' },
      el(
        'div',
        { class: 'sechead' },
        el('h2', { id: 'allh' }, 'All your things', el('span', { class: 'cnt', text: state.items.length })),
        el(
          'div',
          { class: 'seg', role: 'group', 'aria-label': 'Group by' },
          el('button', {
            type: 'button',
            class: state.groupBy === 'room' ? 'on' : '',
            text: 'By room',
            onclick: () => { state.groupBy = 'room'; state.filter = 'All'; render(); },
          }),
          el('button', {
            type: 'button',
            class: state.groupBy === 'type' ? 'on' : '',
            text: 'By type',
            onclick: () => { state.groupBy = 'type'; state.filter = 'All'; render(); },
          }),
        ),
      ),
      el(
        'div',
        { class: 'searchbox' },
        icon('search'),
        searchInput,
        state.search
          ? el('button', {
              type: 'button',
              class: 'searchclear',
              'aria-label': 'Clear search',
              text: '×',
              onclick: () => { state.search = ''; render(); },
            })
          : null,
      ),
      chipsContainer,
      groupsContainer,
    );

    const frag = document.createDocumentFragment();
    frag.append(greeting, comingSection, allSection);
    return wrapChrome(frag, { active: 'home', pageClass: 'page-home has-items' });
  }

  // ── 3. Add / Edit Item Form (by hand, or filled in from a receipt photo) ────

  function buildItemForm() {
    const isEdit = state.routeParams.mode === 'edit' && state.currentItem;
    const it = isEdit ? state.currentItem : null;
    const quick = !isEdit;   // adding is one short screen and starts with nothing chosen, so no guess is saved by accident

    const draft = {
      name: it ? it.name : '',
      itemType: it ? it.itemType : '',
      customType: it && !ITEM_TYPES.includes(it.itemType) ? it.itemType : '',
      room: it ? it.room : '',
      brand: it ? it.brand : '',
      model: it ? it.model : '',
      serialNumber: it ? it.serialNumber : '',
      shop: it ? it.shop : '',
      purchaseDate: it && it.purchaseDate ? it.purchaseDate : '',
      price: it && it.price !== null && it.price !== undefined ? String(it.price) : '',
      currency: it ? it.currency : 'SGD',
      warrantyPreset: it
        ? ([12, 24, 36, 60].includes(it.warrantyMonths) ? String(it.warrantyMonths) : (it.warrantyMonths || it.warrantyEndDate ? 'custom' : 'none'))
        : '',
      warrantyMonths: it && it.warrantyMonths ? String(it.warrantyMonths) : '',
      warrantyEndDate: it && it.warrantyEndDate ? it.warrantyEndDate : '',
      showExtended: Boolean(it && (it.extendedWarrantyEndDate || it.extendedWarrantyNote)),
      extendedWarrantyEndDate: it && it.extendedWarrantyEndDate ? it.extendedWarrantyEndDate : '',
      extendedWarrantyNote: it && it.extendedWarrantyNote ? it.extendedWarrantyNote : '',
      remindPreset: it ? ([30, 7].includes(it.remindDays) ? String(it.remindDays) : 'custom') : '30',
      remindDays: it ? String(it.remindDays) : '30',
      serviceContactName: it ? it.serviceContactName : '',
      serviceContactPhone: it ? it.serviceContactPhone : '',
      serviceContactEmail: it ? it.serviceContactEmail : '',
      claimUrl: it ? it.claimUrl : '',
      notes: it ? it.notes : '',
      pendingPhotos: [], // { file, kind, previewUrl }
    };

    const formEl = el('form', { class: 'form', novalidate: true });
    const errSlot = el('div');
    const saveBtn = el('button', { type: 'button', class: 'primary', text: isEdit ? 'Save changes' : 'Save item', onclick: submitForm });
    const sumLine = el('p', { class: 'sum', role: 'status' });
    function saveLabel() {
      if (isEdit) return 'Save changes';
      const t = QUICK_TYPES.find(([k]) => k === activeTypeChip);
      return !t || t[0] === 'Other' ? 'Save item' : `Save ${t[0] === 'TV' ? 'TV' : t[1].toLowerCase()}`;
    }
    // A button used by hand is drawn again: keep the keyboard on it, and drop the message about it.
    function answered(group) {
      errSlot.replaceChildren();
      const on = group.querySelector('.on');
      if (on) on.focus({ preventScroll: true });
    }

    function fieldBlock(labelText, inputEl, { opt = false, hint = '', id = '' } = {}) {
      if (id) inputEl.id = id;
      return el(
        'div',
        { class: 'field' },
        el(
          'div',
          { class: 'flab' },
          id ? el('label', { for: id, text: labelText }) : el('span', { class: 'lab', text: labelText }),
          opt ? el('span', { class: 'opt', text: 'Optional' }) : null,
        ),
        inputEl,
        hint ? el('p', { class: 'fhint', text: hint }) : null,
      );
    }

    // Item basics
    const nameInput = el('input', { value: draft.name, placeholder: 'e.g. Living room aircon', required: true });
    const customTypeInput = el('input', {
      value: draft.customType,
      placeholder: quick ? 'What is it? e.g. Water heater' : 'Type of item (e.g. Water heater)',
      'aria-label': 'Type of item',
      style: { marginTop: '10px', display: draft.itemType === 'Other' || draft.customType ? 'block' : 'none' },
    });
    const known = quick ? QUICK_TYPES.map(([t]) => t) : ITEM_TYPES;
    const typeChips = el('div', { class: quick ? 'tiles' : 'chips', role: 'group', 'aria-label': 'Item type' });
    let activeTypeChip = quick ? '' : ITEM_TYPES.includes(draft.itemType) ? draft.itemType : 'Other';
    function renderTypeChips() {
      typeChips.replaceChildren(
        ...(quick ? QUICK_TYPES : ITEM_TYPES.map((t) => [t, t])).map(([t, label]) =>
          el('button', {
            type: 'button',
            class: `${quick ? 'tile' : 'chip'}${activeTypeChip === t ? ' on' : ''}`,
            'aria-pressed': String(activeTypeChip === t),
            onclick: () => {
              activeTypeChip = t;
              customTypeInput.style.display = t === 'Other' ? 'block' : 'none';
              renderTypeChips();
              answered(typeChips);
              if (quick && t === 'Other') customTypeInput.focus({ preventScroll: true });
            },
          }, quick ? icon(t === 'Other' ? 'plus' : typeIconName(t)) : null, label),
        ),
      );
      if (quick) saveBtn.textContent = saveLabel();
    }
    renderTypeChips();

    const brandInput = el('input', { value: draft.brand, placeholder: 'e.g. Daikin, LG, Samsung' });
    const modelInput = el('input', { value: draft.model, placeholder: 'e.g. FTKM35' });
    const serialInput = el('input', { value: draft.serialNumber, placeholder: 'Usually on a sticker on the back or side' });

    // Purchase
    const shopInput = el('input', { value: draft.shop, placeholder: 'e.g. Courts, Gain City, Shopee' });
    const purchaseInput = el('input', { type: 'date', value: draft.purchaseDate });
    let when = '';
    const whenChips = el('div', { class: 'chips even', role: 'group', 'aria-label': 'When did you buy it' });
    const dayBefore = (iso) => { const d = parseIso(iso); d.setDate(d.getDate() - 1); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };
    function renderWhen() {
      purchaseInput.style.display = when === 'pick' ? '' : 'none';
      whenChips.replaceChildren(
        ...[['today', 'Today'], ['yesterday', 'Yesterday'], ['pick', 'Pick a date']].map(([val, lbl]) =>
          el('button', {
            type: 'button',
            class: `chip${when === val ? ' on' : ''}`,
            'aria-pressed': String(when === val),
            text: lbl,
            onclick: () => {
              when = val;
              if (val !== 'pick') purchaseInput.value = val === 'today' ? state.today : dayBefore(state.today);
              renderWhen();
              purchaseInput.dispatchEvent(new Event('change'));
              answered(whenChips);
              if (val === 'pick') { try { purchaseInput.showPicker(); } catch { purchaseInput.focus({ preventScroll: true }); } }
            },
          }),
        ),
      );
    }
    if (quick) renderWhen();
    const currencySelect = el(
      'select',
      { 'aria-label': 'Currency' },
      ...CURRENCIES.map((c) => el('option', { value: c, text: c })),
    );
    currencySelect.value = draft.currency;
    const priceInput = el('input', { type: 'number', step: '0.01', min: '0', inputmode: 'decimal', value: draft.price, placeholder: '0.00' });

    // Warranty length + live end date
    const wMonthsInput = el('input', { type: 'number', min: '1', max: '600', inputmode: 'numeric', value: draft.warrantyMonths, 'aria-label': 'Custom warranty months' });
    const wEndInput = el('input', { type: 'date', value: draft.warrantyEndDate });
    const wMore = el('div', { class: 'chips even', role: 'group', 'aria-label': 'Other warranty lengths' });
    const wCustomRow = quick
      ? el('div', { class: 'len-other' }, wMore,
          el('div', { class: 'len-row' }, el('div', { class: 'custom-inline' }, wMonthsInput, el('span', { text: 'months' })),
            el('label', { class: 'custom-inline' }, el('span', { text: 'or until' }), wEndInput)))
      : el('div', { class: 'custom-inline' }, wMonthsInput, el('span', { text: 'months' }));
    const showCustom = () => { wCustomRow.style.display = draft.warrantyPreset === 'custom' ? '' : 'none'; };
    showCustom();
    function renderWMore() {
      if (!quick) return;
      wMore.replaceChildren(
        ...[['6', '6 months'], ['36', '3 years'], ['60', '5 years']].map(([m, lbl]) =>
          el('button', {
            type: 'button',
            class: `chip${wMonthsInput.value === m ? ' on' : ''}`,
            'aria-pressed': String(wMonthsInput.value === m),
            text: lbl,
            onclick: () => { wMonthsInput.value = m; wMonthsInput.dispatchEvent(new Event('input')); answered(wMore); },
          }),
        ),
      );
    }
    const wEndPreview = el('p', { class: 'endline' });
    // A date typed by hand wins over the length: it isn't recomputed and no length is saved.
    let endEditedByHand = Boolean(it && it.warrantyEndDate && !it.warrantyMonths);

    function updateWarrantyPreview() {
      const end = wEndInput.value;
      if (quick) {
        const p = parseIso(end), days = parseInt(rCustomInput.value, 10);
        if (!end) { sumLine.textContent = draft.warrantyPreset === 'none' ? 'No end date yet. You can add it later.' : 'Pick the date and length to see when it ends.'; return; }
        if (end < state.today) { sumLine.replaceChildren('Cover ended ', el('b', { text: fmtDate(end) })); return; }
        sumLine.replaceChildren('Covered until ', el('b', { text: fmtDate(end) }));
        if (!(days >= 0)) return;
        p.setDate(p.getDate() - days);
        const iso = [p.getFullYear(), p.getMonth() + 1, p.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
        if (iso > state.today) sumLine.append(' · reminder ', el('b', { text: iso.slice(0, 4) === end.slice(0, 4) ? fmtShortDate(iso) : fmtDate(iso) }));
        return;
      }
      if (end) {
        wEndPreview.replaceChildren(icon('shield'), el('span', null, 'Covered until ', el('b', { text: fmtDate(end) })));
      } else {
        wEndPreview.replaceChildren(icon('shield'), el('span', { text: 'No warranty end date set.' }));
      }
    }

    function recomputeEndFromLength() {
      if (draft.warrantyPreset === 'none') {
        wEndInput.value = '';
        updateWarrantyPreview();
        return;
      }
      const m = draft.warrantyPreset === 'custom' ? Number(wMonthsInput.value) : Number(draft.warrantyPreset);
      if (purchaseInput.value && Number.isFinite(m) && m >= 1 && m <= 600) {
        wEndInput.value = addMonthsIso(purchaseInput.value, m);
      } else if (quick) wEndInput.value = '';
      updateWarrantyPreview();
    }

    purchaseInput.addEventListener('change', () => { if (!endEditedByHand) recomputeEndFromLength(); });
    wMonthsInput.addEventListener('input', () => { endEditedByHand = false; recomputeEndFromLength(); renderWMore(); });
    wEndInput.addEventListener('change', () => {
      endEditedByHand = true;
      if (quick) { wMonthsInput.value = ''; renderWMore(); }
      updateWarrantyPreview();
    });
    renderWMore();

    const wLengthOpts = quick ? [['12', '1 year'], ['24', '2 years'], ['custom', 'Other'], ['none', 'Not sure']] : [
      ['12', '1 year'],
      ['24', '2 years'],
      ['36', '3 years'],
      ['60', '5 years'],
      ['custom', 'Custom'],
      ['none', 'No warranty'],
    ];
    const wChips = el('div', { class: quick ? 'chips even' : 'chips', role: 'group', 'aria-label': 'Warranty length' });
    function renderWChips() {
      wChips.replaceChildren(
        ...wLengthOpts.map(([val, lbl]) =>
          el('button', {
            type: 'button',
            class: `chip${draft.warrantyPreset === val ? ' on' : ''}`,
            'aria-pressed': String(draft.warrantyPreset === val),
            text: lbl,
            onclick: () => {
              draft.warrantyPreset = val;
              showCustom();
              endEditedByHand = false;
              recomputeEndFromLength();
              renderWChips();
              answered(wChips);
            },
          }),
        ),
      );
    }
    renderWChips();

    // Extended warranty
    const extEndInput = el('input', { type: 'date', value: draft.extendedWarrantyEndDate });
    const extNoteInput = el('input', { value: draft.extendedWarrantyNote, placeholder: 'e.g. Compressor, or shop extended cover' });
    const extPanel = el(
      'div',
      { class: 'ext-panel', style: { display: draft.showExtended ? 'block' : 'none' } },
      fieldBlock('Extended warranty ends', extEndInput, { id: 'f-ext-end' }),
      fieldBlock('What it covers', extNoteInput, { opt: true, id: 'f-ext-note' }),
    );
    const extToggle = el(
      'button',
      {
        type: 'button',
        class: 'addmore',
        onclick: () => {
          draft.showExtended = !draft.showExtended;
          extPanel.style.display = draft.showExtended ? 'block' : 'none';
          extToggle.replaceChildren(icon('plus'), draft.showExtended ? 'Hide extended warranty' : 'Add extended warranty (e.g. compressor or shop cover)');
        },
      },
      icon('plus'),
      draft.showExtended ? 'Hide extended warranty' : 'Add extended warranty (e.g. compressor or shop cover)',
    );

    // Reminder timing
    const rCustomInput = el('input', { type: 'number', min: '0', max: '365', inputmode: 'numeric', value: draft.remindDays, 'aria-label': 'Custom reminder days' });
    const rCustomRow = el('div', { class: 'custom-inline', style: { display: draft.remindPreset === 'custom' ? 'flex' : 'none' } }, rCustomInput, el('span', { text: 'days before it ends' }));
    const rChips = el('div', { class: 'chips', role: 'group', 'aria-label': 'Remind me before warranty ends' });
    function renderRChips() {
      const opts = [['30', '30 days before'], ['7', '7 days before'], ['custom', 'Custom']];
      rChips.replaceChildren(
        ...opts.map(([val, lbl]) =>
          el('button', {
            type: 'button',
            class: `chip${draft.remindPreset === val ? ' on' : ''}`,
            text: lbl,
            onclick: () => {
              draft.remindPreset = val;
              if (val !== 'custom') rCustomInput.value = val;
              rCustomRow.style.display = val === 'custom' ? 'flex' : 'none';
              renderRChips();
              updateWarrantyPreview();
            },
          }),
        ),
      );
    }
    renderRChips();
    rCustomInput.addEventListener('input', updateWarrantyPreview);
    updateWarrantyPreview();

    // Room
    const existingRooms = [...new Set([...DEFAULT_ROOMS, ...state.items.map((x) => x.room).filter(Boolean)])];
    const roomInput = el('input', { value: draft.room, placeholder: 'Or type a room name', style: { marginTop: '10px' } });
    const roomChips = el('div', { class: 'chips', role: 'group', 'aria-label': 'Room' });
    function renderRoomChips() {
      roomChips.replaceChildren(
        ...existingRooms.map((rm) =>
          el('button', {
            type: 'button',
            class: `chip${roomInput.value.trim() === rm ? ' on' : ''}`,
            text: rm,
            onclick: () => {
              roomInput.value = roomInput.value.trim() === rm ? '' : rm;
              renderRoomChips();
            },
          }),
        ),
      );
    }
    roomInput.addEventListener('input', renderRoomChips);
    renderRoomChips();

    // Brand service contact & notes
    const contactNameInput = el('input', { value: draft.serviceContactName, placeholder: 'e.g. Daikin Service Centre' });
    const contactPhoneInput = el('input', { type: 'tel', value: draft.serviceContactPhone, placeholder: 'e.g. 6583 8888' });
    const contactEmailInput = el('input', { type: 'email', value: draft.serviceContactEmail, placeholder: 'e.g. support@brand.com' });
    const claimUrlInput = el('input', { type: 'url', value: draft.claimUrl, placeholder: 'e.g. https://brand.com/warranty' });
    const notesInput = el('textarea', { value: draft.notes, placeholder: 'Anything handy to remember (battery size, filter code, login hint…)' });

    // Optional photos section (on Add)
    const pendingListEl = el('div', { class: 'pending-photos' });
    const fileInput = el('input', { type: 'file', accept: 'image/*', multiple: true, class: 'sr-only', id: 'f-item-photos' });

    function renderPendingPhotos() {
      pendingListEl.replaceChildren(
        ...draft.pendingPhotos.map((p, idx) => {
          const kindSel = el(
            'select',
            { 'aria-label': 'Photo type' },
            ...Object.entries(PHOTO_KIND_LABEL).map(([k, lbl]) => el('option', { value: k, text: lbl })),
          );
          kindSel.value = p.kind;
          kindSel.addEventListener('change', () => { p.kind = kindSel.value; });
          return el(
            'div',
            { class: 'pphoto' },
            el('img', { src: p.previewUrl, alt: p.file.name }),
            el(
              'div',
              { class: 'pphoto-info' },
              el('span', { class: 'pphoto-name', text: p.file.name }),
              kindSel,
            ),
            el('button', {
              type: 'button',
              class: 'ghost sm',
              text: 'Remove',
              onclick: () => {
                try { URL.revokeObjectURL(p.previewUrl); } catch {}
                draft.pendingPhotos.splice(idx, 1);
                if (p === scanPhoto) {
                  scanPhoto = null;
                  const im = scanCard.querySelector('.scan-img');
                  if (im) im.replaceWith(el('span', { class: 'scan-ic' }, icon('receipt')));
                }
                renderPendingPhotos();
              },
            }),
          );
        }),
      );
    }

    fileInput.addEventListener('change', () => {
      for (const f of Array.from(fileInput.files || [])) {
        if (draft.pendingPhotos.length >= 10) {
          toast('You can attach up to 10 photos at once.');
          break;
        }
        draft.pendingPhotos.push({ file: f, kind: draft.pendingPhotos.length === 0 ? 'receipt' : 'product', previewUrl: URL.createObjectURL(f) });
      }
      fileInput.value = '';
      renderPendingPhotos();
    });

    const photosBlock = isEdit
      ? el('p', { class: 'fhint', text: 'You can add or remove photos directly on the item page.' })
      : el(
          'div',
          { class: 'field' },
          el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Receipt, product or warranty card photos' }), el('span', { class: 'opt', text: 'Optional' })),
          fileInput,
          el(
            'button',
            { type: 'button', class: 'addmore', onclick: () => fileInput.click() },
            icon('camera'),
            'Take or upload photos (JPEG, PNG, WebP, HEIC)',
          ),
          el('p', { class: 'fhint', text: 'Photos are kept with this item. Location data is stripped automatically.' }),
          pendingListEl,
        );

    // Scan a receipt: reads the photo on the server and suggests values. Only fields the person
    // hasn't touched are filled, each is marked until they change it, and nothing is saved here.
    const scanCard = el('section', { class: 'scan', 'aria-labelledby': 'scan-h', hidden: true });
    const scanInput = el('input', { type: 'file', accept: 'image/*', class: 'sr-only', id: 'f-scan', tabindex: '-1', 'aria-hidden': 'true' });
    const orLine = el('p', { class: 'or', hidden: true });
    const touched = new Set();
    let scanPhoto = null;   // the pending photo that came from the scan
    let scanRun = null;     // the scan whose answer is still wanted
    let scannedCurrency = false;
    // The large photo, the marks and the travelling values (receipt.js). The form works without it too.
    const stage = window.ReceiptStage ? window.ReceiptStage(scanCard, formEl) : {
      load: async () => false, slot: () => null, begin: (draw) => draw(), open() {}, say: () => false,
      slide: (change) => change(), close: (draw) => draw(), play: async () => ({ ok: true }), leave() {},
    };
    const sample = window.WARRANTY_SAMPLE;               // only a draft page sets this: a made-up receipt to try

    const scanFields = {
      purchaseDate: purchaseInput, name: nameInput, brand: brandInput, model: modelInput, serialNumber: serialInput,
      shop: shopInput, price: priceInput,   // in the order of the form
    };
    function unmark(input) {
      const f = input.closest('.field');
      if (!f || !f.classList.contains('scanned')) return;
      f.classList.remove('scanned');
      const tag = f.querySelector('.from-scan');
      if (tag) tag.remove();
    }
    function mark(input) {
      const f = input.closest('.field');
      if (!f) return;
      f.classList.add('scanned');
      if (!f.querySelector('.from-scan')) f.querySelector('.flab').append(el('span', { class: 'from-scan', text: 'From receipt' }));
    }
    for (const [key, input] of Object.entries(scanFields)) {
      const onEdit = () => { touched.add(key); unmark(input); };
      input.addEventListener('input', onEdit);
      input.addEventListener('change', onEdit);
    }
    currencySelect.addEventListener('change', () => touched.add('currency'));
    typeChips.addEventListener('click', () => { touched.add('type'); unmark(typeChips); });
    for (const c of [wChips, wMore]) c.addEventListener('click', () => { touched.add('warranty'); unmark(wChips); });
    for (const i of [wMonthsInput, wEndInput]) i.addEventListener('input', () => { touched.add('warranty'); unmark(wChips); });

    function applyScan(f) {
      let filled = 0;
      for (const [key, input] of Object.entries(scanFields)) {
        if (touched.has(key)) continue;
        const v = f[key];
        const has = v !== null && v !== undefined && v !== '';
        // A second scan replaces what the first one filled in, also with nothing.
        const wasScanned = Boolean(input.closest('.field.scanned'));
        if (has) {
          input.value = key === 'price' ? Number(v).toFixed(2) : String(v);
          mark(input);
          filled += 1;
          if (key === 'purchaseDate') { when = 'pick'; renderWhen(); } else more(true);
        } else if (wasScanned) {
          input.value = '';
          if (key === 'purchaseDate') { when = ''; renderWhen(); }
          unmark(input);
        }
      }
      if (f.price && f.currency && CURRENCIES.includes(f.currency) && !touched.has('currency') && !touched.has('price')) {
        currencySelect.value = f.currency;
        scannedCurrency = true;
      } else if (scannedCurrency && !touched.has('currency') && !touched.has('price')) {
        currencySelect.value = draft.currency;
        scannedCurrency = false;
      }
      if (f.itemType && !touched.has('type')) {
        activeTypeChip = known.includes(f.itemType) ? f.itemType : 'Other';
        customTypeInput.value = known.includes(f.itemType) ? '' : f.itemType;
        customTypeInput.style.display = activeTypeChip === 'Other' ? 'block' : 'none';
        renderTypeChips();
        mark(typeChips);
      } else if (!touched.has('type') && typeChips.closest('.field.scanned')) {
        activeTypeChip = draft.itemType;
        customTypeInput.style.display = 'none';
        renderTypeChips();
        unmark(typeChips);
      }
      if (f.warrantyMonths && !touched.has('warranty')) {
        const m = String(f.warrantyMonths);
        draft.warrantyPreset = ['12', '24'].includes(m) ? m : 'custom';
        wMonthsInput.value = m;
        renderWMore();
        showCustom();
        renderWChips();
        mark(wChips);
        filled += 1;
      } else if (!touched.has('warranty') && wChips.closest('.field.scanned')) {
        draft.warrantyPreset = '';
        wMonthsInput.value = '';
        renderWMore();
        showCustom();
        renderWChips();
        unmark(wChips);
      }
      if (!endEditedByHand) recomputeEndFromLength();
      return filled;
    }

    function setScanPhoto(file) {
      if (scanPhoto) {
        const i = draft.pendingPhotos.indexOf(scanPhoto);
        if (i >= 0) draft.pendingPhotos.splice(i, 1);
        try { URL.revokeObjectURL(scanPhoto.previewUrl); } catch {}
        scanPhoto = null;
      }
      if (file && draft.pendingPhotos.length < 10) {
        scanPhoto = { file, kind: 'receipt', previewUrl: URL.createObjectURL(file) };
        draft.pendingPhotos.unshift(scanPhoto);
      } else if (file) toast('Up to 10 photos at a time, so this receipt photo won’t be kept.');
      renderPendingPhotos();
    }

    function drawScan(kind, title, text, back) { stage.close(() => drawCard(kind, title, text), back); }
    function drawCard(kind, title, text) {
      const again = kind !== 'idle';
      scanCard.className = `scan ${kind}`;
      orLine.textContent = again && kind !== 'busy' ? 'Check the details' : 'or tap it in';
      if (!again) {
        scanCard.replaceChildren(scanInput, el('button', { type: 'button', class: 'scan-go', onclick: () => (sample ? trySample() : scanInput.click()) },
          el('span', { class: 'scan-ic' }, icon('camera')),
          el('span', { class: 'scan-txt' }, el('b', { id: 'scan-h', text: sample ? 'Try a sample receipt' : title }), el('small', { text }))));
        return;
      }
      scanCard.replaceChildren(
        scanInput,
        el('div', { class: 'scan-top' },
          scanPhoto
            ? stage.slot(scanPhoto.previewUrl) || el('img', { class: 'scan-img', src: scanPhoto.previewUrl, alt: 'Your receipt' })
            : el('span', { class: 'scan-ic' }, icon('receipt')),
          el('div', { class: 'scan-txt', role: kind === 'error' ? 'alert' : 'status' },
            el('h2', { id: 'scan-h', text: title }), el('p', { text }))),
        kind === 'busy'
          ? el('div', { class: 'scan-bar', 'aria-hidden': 'true' }, el('i'))
          : el('button', { type: 'button', class: 'ghost sm', onclick: () => (sample ? trySample() : scanInput.click()) },
              icon('camera'), sample ? 'Try a sample receipt' : 'Scan another photo'),
      );
    }

    const kept = () => (scanPhoto ? ' The photo will be kept with this item.' : '');

    async function trySample() {
      const blob = await (await fetch(sample.file)).blob();
      runScan(new File([blob], 'sample-receipt.jpg', { type: blob.type }), wait(2600).then(() => sample.answer));
    }

    async function runScan(file, answer) {
      const run = {};
      scanRun = run;
      setScanPhoto(file);
      stage.begin(() => drawCard('busy', 'Reading your receipt…', 'This usually takes a few seconds.'));
      const slow = setTimeout(() => {
        const words = ['Still reading…', 'The first scan takes a little longer.'];
        if (scanRun === run && !stage.say(...words)) drawScan('busy', ...words);
      }, 8000);
      const current = () => scanRun === run && formEl.isConnected;
      if (scanPhoto) {
        stage.load(scanPhoto.previewUrl).then((ok) => { if (ok && current()) stage.open('Reading your receipt…', 'This usually takes a few seconds.'); });
      }
      try {
        const fd = new FormData();
        fd.append('file', file);
        await scanWait;           // an earlier scan nobody waits for any more
        if (!current()) return;
        const sent = answer || api('POST', '/scan', fd);
        scanWait = sent.then(() => {}, () => {});
        const res = await sent;
        if (!current()) return;
        const f = res.fields || {};
        let filled = 0;
        stage.slide(() => { filled = applyScan(f); });
        const missing = [['shop', 'shop'], ['purchaseDate', 'purchase date'], ['price', 'price'], ['warrantyMonths', 'warranty length']]
          .filter(([k]) => !f[k] && !touched.has(k === 'warrantyMonths' ? 'warranty' : k)).map(([, label]) => label);
        if (!filled) {
          drawScan('error', 'Couldn’t read much from that', 'Try again in good light with the whole receipt in view, or fill in the details below.' + kept());
        } else {
          clearTimeout(slow);
          stage.say('Filled in from your receipt', 'Check the details before you save.');
          const shown = await stage.play(res.places, Object.entries(scanFields).filter(([k]) => !touched.has(k)));
          if (!shown.ok || !current()) return;
          drawScan('done', 'Filled in from your receipt', `Check the highlighted details before you save.${missing.length ? ` Not found: ${missing.join(', ')}.` : ''}`, shown.back);
        }
      } catch (e) {
        if (!current()) return;
        const badPhoto = e.status === 400 || e.status === 413;
        if (badPhoto) setScanPhoto(null);
        const msg = e.network ? 'Couldn’t reach Warranty. Check your connection and try again.' : e.message;
        drawScan('error', 'Couldn’t scan that', msg + kept());
      } finally {
        clearTimeout(slow);
        if (scanRun === run) scanRun = null;
      }
    }
    scanInput.addEventListener('change', () => {
      const f = scanInput.files && scanInput.files[0];
      scanInput.value = '';
      if (f && !state.busy) runScan(f);
    });
    window.addEventListener('hashchange', () => { // leaving the form
      scanRun = null;
      stage.leave();
      for (const p of draft.pendingPhotos) URL.revokeObjectURL(p.previewUrl);
    }, { once: true });
    if (!isEdit) {
      drawScan('idle', 'Take a photo of the receipt', 'Shop, date and price fill in for you');
      const canScan = (c) => { if (c && c.receiptScan) scanCard.hidden = orLine.hidden = false; };
      canScan(sample ? { receiptScan: true } : state.config);
      if (scanCard.hidden) ensureConfig().then(canScan).catch(() => {});
    }

    // Adding: three taps and Save; everything else waits behind "Optional".
    const morePanel = el('div', { class: 'more-panel', id: 'f-more', hidden: true });
    const moreBtn = el('button', { type: 'button', class: 'more-btn', 'aria-expanded': 'false', 'aria-controls': 'f-more', onclick: () => more(morePanel.hidden) },
      el('span', { text: 'Brand, serial number, room…' }), el('span', { class: 'more-opt' }, 'Optional', icon('chev')));
    function more(open) {
      morePanel.hidden = !open;
      moreBtn.setAttribute('aria-expanded', String(open));
    }
    const titled = (text, opt, ...nodes) => el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text }), opt ? el('span', { class: 'opt', text: 'Optional' }) : null), ...nodes);

    if (quick) {
      morePanel.append(
        fieldBlock('Name', nameInput, { id: 'f-name' }),
        el('div', { class: 'row2' }, fieldBlock('Brand', brandInput, { id: 'f-brand' }), fieldBlock('Model', modelInput, { id: 'f-model' })),
        fieldBlock('Serial number', serialInput, { id: 'f-serial' }),
        el('div', { class: 'row2' }, fieldBlock('Shop', shopInput, { id: 'f-shop' }),
          el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'f-price', text: 'Price' })), el('div', { class: 'price-row' }, currencySelect, (priceInput.id = 'f-price', priceInput)))),
        titled('Room', false, roomChips, roomInput),
        photosBlock,
        titled('Remind me before it ends', false, rChips, rCustomRow),
        titled('Extended warranty', false, extToggle, extPanel),
        fieldBlock('Service centre or contact', contactNameInput, { id: 'f-cname' }),
        el('div', { class: 'row2' }, fieldBlock('Phone', contactPhoneInput, { id: 'f-cphone' }), fieldBlock('Email', contactEmailInput, { id: 'f-cemail' })),
        fieldBlock('Warranty claim link', claimUrlInput, { id: 'f-curl' }),
        fieldBlock('Notes', notesInput, { id: 'f-notes' }),
      );
      purchaseInput.setAttribute('aria-label', 'Purchase date');
      formEl.classList.add('quick');
      formEl.append(
        errSlot,
        el('h2', { class: 'fsec', text: 'What did you buy?' }),
        scanCard,
        orLine,
        el('div', { class: 'field' }, el('div', { class: 'flab bare' }), typeChips, customTypeInput),
        titled('When?', false, whenChips, purchaseInput),
        titled('How long is the warranty?', false, wChips, wCustomRow),
        moreBtn,
        morePanel,
      );
    } else {
      formEl.append(
        errSlot,
        el('h2', { class: 'fsec', text: 'The item' }),
        fieldBlock('Name', nameInput, { id: 'f-name' }),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Type' })), typeChips, customTypeInput),
        el('div', { class: 'row2' }, fieldBlock('Brand', brandInput, { opt: true, id: 'f-brand' }), fieldBlock('Model', modelInput, { opt: true, id: 'f-model' })),
        fieldBlock('Serial number', serialInput, { opt: true, id: 'f-serial' }),

        el('h2', { class: 'fsec', text: 'Where and when you bought it' }),
        fieldBlock('Shop', shopInput, { opt: true, id: 'f-shop' }),
        el(
          'div',
          { class: 'row2' },
          fieldBlock('Purchase date', purchaseInput, { opt: true, id: 'f-bought' }),
          el(
            'div',
            { class: 'field' },
            el('div', { class: 'flab' }, el('label', { for: 'f-price', text: 'Price' }), el('span', { class: 'opt', text: 'Optional' })),
            el('div', { class: 'price-row' }, currencySelect, (priceInput.id = 'f-price', priceInput)),
          ),
        ),

        el('h2', { class: 'fsec', text: 'Warranty' }),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'How long it’s covered' })), wChips, wCustomRow, wEndPreview),
        fieldBlock('Warranty end date', wEndInput, { opt: true, id: 'f-wend', hint: 'Filled automatically from purchase date and length, or set your own.' }),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Extended warranty' }), el('span', { class: 'opt', text: 'Optional' })), extToggle, extPanel),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Remind me before it ends' })), rChips, rCustomRow, el('p', { class: 'fhint', text: 'This item turns amber ("Ending soon") from this time.' })),

        el('h2', { class: 'fsec', text: 'Where it lives' }),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Room' }), el('span', { class: 'opt', text: 'Optional' })), roomChips, roomInput),

        el('h2', { class: 'fsec', text: 'Brand service and claims' }),
        fieldBlock('Service centre or contact', contactNameInput, { opt: true, id: 'f-cname' }),
        el('div', { class: 'row2' }, fieldBlock('Phone', contactPhoneInput, { opt: true, id: 'f-cphone' }), fieldBlock('Email', contactEmailInput, { opt: true, id: 'f-cemail' })),
        fieldBlock('Warranty claim link', claimUrlInput, { opt: true, id: 'f-curl' }),

        el('h2', { class: 'fsec', text: 'Notes and photos' }),
        fieldBlock('Notes', notesInput, { opt: true, id: 'f-notes' }),
        photosBlock,
      );
    }

    const cancelBtn = el('button', {
      type: 'button',
      class: 'ghost',
      text: 'Cancel',
      onclick: () => navigate(isEdit ? `#/item/${it.id}` : '#/'),
    });

    // No name typed: "Aircon", then "Bedroom aircon" or "Aircon 2" when there is one already.
    function autoName() {
      const base = activeTypeChip === 'Other' ? customTypeInput.value.trim() : QUICK_TYPES.find(([t]) => t === activeTypeChip)[1];
      const taken = new Set(state.items.map((x) => x.name.toLowerCase())), room = roomInput.value.trim();
      const names = [base, ...(room ? [`${room} ${base === 'TV' ? base : base.toLowerCase()}`] : [])];
      for (let n = 2; n < 1000; n += 1) names.push(`${base} ${n}`);
      return names.find((n) => !taken.has(n.toLowerCase())) || base;
    }

    async function submitForm() {
      if (state.busy) return;
      if (sample && !state.user) { toast('This is only a sample, so nothing is saved.'); return; }
      errSlot.replaceChildren();
      if (isEdit) formEl.prepend(errSlot);
      // On the short form the message stands at the question it is about.
      const ask = (node, text) => {
        const f = node.closest('.field');
        if (morePanel.contains(f)) more(true);
        f.append(errSlot);
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text }));
        f.scrollIntoView({ block: 'center', behavior: 'smooth' });
      };
      const custom = customTypeInput.value.trim();
      if (quick) {
        const len = draft.warrantyPreset, months = Number(len === 'custom' ? wMonthsInput.value : len), until = endEditedByHand && wEndInput.value;
        if (!activeTypeChip) return ask(typeChips, 'Tap what you bought first.');
        if (activeTypeChip === 'Other' && !custom && !nameInput.value.trim()) return ask(typeChips, 'Type what it is, e.g. Water heater.');
        if (!purchaseInput.value && len !== 'none' && !until) return ask(whenChips, 'When did you buy it? The warranty is counted from that day.');
        if (!len) return ask(wChips, 'Choose a length, or tap “Not sure”.');
        if (len === 'custom' && !until && !(Number.isInteger(months) && months >= 1 && months <= 600)) return ask(wChips, 'Choose a length, or the date it ends.');
      }
      const name = nameInput.value.trim() || (quick ? autoName() : '');
      if (!name) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Give this item a name first.' }));
        nameInput.focus();
        return;
      }
      const chosenType = activeTypeChip === 'Other' ? (customTypeInput.value.trim() || 'Other') : activeTypeChip;
      let wMonths = null;
      if (draft.warrantyPreset === 'custom') {
        const m = parseInt(wMonthsInput.value, 10);
        if (Number.isFinite(m) && m >= 1) wMonths = m;
      } else if (draft.warrantyPreset !== 'none') {
        wMonths = parseInt(draft.warrantyPreset, 10);
      }
      const remindVal = draft.remindPreset === 'custom' ? parseInt(rCustomInput.value, 10) : parseInt(draft.remindPreset, 10);
      if (!Number.isFinite(remindVal) || remindVal < 0 || remindVal > 365) {
        if (quick) return ask(rChips, 'Enter reminder days between 0 and 365.');
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Enter reminder days between 0 and 365.' }));
        return;
      }
      const priceVal = priceInput.value.trim() === '' ? null : Number(priceInput.value);
      if (priceVal !== null && (!Number.isFinite(priceVal) || priceVal < 0)) {
        if (quick) return ask(priceInput, 'Enter a valid price.');
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Enter a valid price.' }));
        return;
      }

      const payload = {
        name,
        itemType: chosenType,
        room: roomInput.value.trim(),
        brand: brandInput.value.trim(),
        model: modelInput.value.trim(),
        serialNumber: serialInput.value.trim(),
        shop: shopInput.value.trim(),
        purchaseDate: purchaseInput.value || null,
        price: priceVal,
        currency: currencySelect.value,
        warrantyMonths: endEditedByHand ? null : wMonths,
        warrantyEndDate: wEndInput.value || null,
        extendedWarrantyEndDate: draft.showExtended && extEndInput.value ? extEndInput.value : null,
        extendedWarrantyNote: draft.showExtended ? extNoteInput.value.trim() : '',
        remindDays: remindVal,
        serviceContactName: contactNameInput.value.trim(),
        serviceContactPhone: contactPhoneInput.value.trim(),
        serviceContactEmail: contactEmailInput.value.trim(),
        claimUrl: claimUrlInput.value.trim(),
        notes: notesInput.value.trim(),
      };

      if (scanRun) { // saving goes ahead without the scan; seen only if the save fails
        scanRun = null;
        drawScan('stopped', 'Scan stopped', `You saved before it finished.${kept()}`);
      }
      state.busy = true;
      saveBtn.disabled = true;
      cancelBtn.disabled = true;
      saveBtn.textContent = 'Saving…';

      try {
        const saved = isEdit
          ? await api('PATCH', `/items/${it.id}`, payload)
          : await api('POST', '/items', payload);

        let photoErrors = 0;
        let photoErr = '';
        if (!isEdit && draft.pendingPhotos.length) {
          saveBtn.textContent = 'Uploading photos…';
          for (const p of draft.pendingPhotos) {
            try {
              const fd = new FormData();
              fd.append('file', p.file);
              fd.append('kind', p.kind);
              await api('POST', `/items/${saved.id}/photos`, fd);
            } catch (e) {
              photoErrors += 1;
              photoErr = photoErr || e.message;
            }
            try { URL.revokeObjectURL(p.previewUrl); } catch {}
          }
        }

        if (photoErrors) {
          toast(`Item saved, but ${photoErrors === 1 ? 'a photo' : `${photoErrors} photos`} couldn’t be added: ${photoErr} You can add ${photoErrors === 1 ? 'it' : 'them'} on the item page.`);
        } else {
          toast(isEdit ? 'Changes saved.' : 'Item saved.');
        }
        navigate(`#/item/${saved.id}`);
      } catch (e) {
        formEl.prepend(errSlot);
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: e.message }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } finally {
        state.busy = false;
        saveBtn.disabled = false;
        cancelBtn.disabled = false;
        saveBtn.textContent = saveLabel();
      }
    }

    return wrapChrome(formEl, {
      title: isEdit ? 'Edit item' : 'Add an item',
      backHash: isEdit ? `#/item/${it.id}` : '#/',
      backLabel: 'Cancel',
      showTabs: false,
      pageClass: 'page-form',
      saveBar: quick ? el('div', { class: 'savebar one' }, sumLine, saveBtn) : el('div', { class: 'savebar' }, cancelBtn, saveBtn),
    });
  }

  // ── 4. Item Detail View ─────────────────────────────────────────────────────

  function buildItemDetail() {
    const it = state.currentItem;
    if (!it) return wrapChrome(el('p', { text: 'Loading…' }), { active: 'home' });

    const pics = it.photos || [];
    let photoArea;
    const addPhotoBtn = el(
      'button',
      { type: 'button', class: 'ph ph-add', onclick: () => openPhotoUploadModal(it.id) },
      icon('camera'),
      el('span', { text: 'Add photo' }),
    );

    if (pics.length === 0) {
      photoArea = el('div', { class: 'photos empty-photos' }, addPhotoBtn);
    } else if (pics.length === 1) {
      const p0 = pics[0];
      photoArea = el(
        'div',
        { class: 'photos single' },
        el(
          'button',
          { type: 'button', class: 'ph ph-main', onclick: () => openLightbox(p0) },
          authImg(p0, `${it.name} photo`),
          el('span', { class: 'ph-cap', text: PHOTO_KIND_LABEL[p0.kind] || 'Photo' }),
        ),
        addPhotoBtn,
      );
    } else {
      const p0 = pics[0];
      const p1 = pics[1];
      const extraStrip = pics.length > 2
        ? el(
            'div',
            { class: 'photo-strip' },
            ...pics.slice(2).map((px) =>
              el(
                'button',
                { type: 'button', class: 'photo-thumb', onclick: () => openLightbox(px) },
                authImg(px, `${it.name} photo`),
              ),
            ),
          )
        : null;
      photoArea = el(
        'div',
        null,
        el(
          'div',
          { class: 'photos' },
          el(
            'button',
            { type: 'button', class: 'ph ph-main', onclick: () => openLightbox(p0) },
            authImg(p0, `${it.name} photo`),
            el('span', { class: 'ph-cap', text: PHOTO_KIND_LABEL[p0.kind] || 'Photo' }),
          ),
          el(
            'button',
            { type: 'button', class: 'ph', onclick: () => openLightbox(p1) },
            authImg(p1, `${it.name} photo`),
            el('span', { class: 'ph-cap', text: PHOTO_KIND_LABEL[p1.kind] || 'Photo' }),
          ),
          addPhotoBtn,
        ),
        extraStrip,
      );
    }

    const metaLine = [it.brand, it.model ? `Model ${it.model}` : ''].filter(Boolean).join(' · ');
    const headerBlock = el(
      'div',
      { class: 'ihead' },
      photoArea,
      el(
        'div',
        { class: 'ititle' },
        el('p', { class: 'iroom', text: [it.room, it.itemType].filter(Boolean).join(' · ') }),
        el('h1', { text: it.name }),
        metaLine ? el('p', { class: 'imeta', text: metaLine }) : null,
        el('div', { class: 'itags' }, ...itemTags(it)),
        el(
          'div',
          { class: 'iacts' },
          el('button', {
            type: 'button',
            class: 'ghost sm',
            onclick: () => navigate(`#/item/${it.id}/edit`),
          }, icon('edit'), 'Edit item'),
          el('button', {
            type: 'button',
            class: 'danger-ghost sm',
            onclick: () => openDeleteItemModal(it),
          }, icon('trash'), 'Delete'),
        ),
      ),
    );

    // Warranty card with countdown ring
    let ringFrac = 0;
    let ringNum = '—';
    let ringSub = 'no warranty';
    let ringCls = 'ring';
    let wBig = 'No warranty date saved';
    let wSub = 'Add a purchase date or warranty end date to track cover.';

    if (it.activeWarrantyEnd) {
      const end = it.activeWarrantyEnd;
      const daysLeft = it.daysLeft;
      if (it.warrantyStatus === 'expired') {
        ringFrac = 0;
        ringNum = '0';
        ringSub = 'expired';
        ringCls = 'ring r-expired';
        wBig = `Ended ${fmtDate(end)}`;
        wSub = 'Warranty cover has ended.';
      } else {
        ringCls = it.warrantyStatus === 'ending_soon' ? 'ring r-soon' : 'ring r-covered';
        const totalSpan = it.purchaseDate ? Math.max(1, daysBetween(it.purchaseDate, end) || 365) : 365;
        ringFrac = Math.max(0.03, Math.min(1, daysLeft / totalSpan));
        if (daysLeft === 0) {
          ringNum = 'Today';
          ringSub = 'last day';
        } else if (daysLeft < 1000) {
          ringNum = String(daysLeft);
          ringSub = daysLeft === 1 ? 'day left' : 'days left';
        } else {
          ringNum = `${Math.round(daysLeft / 365)}y`;
          ringSub = 'left';
        }
        wBig = `Covered until ${fmtDate(end)}`;
        wSub = longRemainingText(daysLeft) + (it.warrantyMonths ? ` (${it.warrantyMonths % 12 === 0 ? `${it.warrantyMonths / 12}-year` : `${it.warrantyMonths}-month`} warranty)` : '');
      }
    }

    const warrantyCard = el(
      'section',
      { class: 'card warranty' },
      el('h2', null, icon('shield'), 'Warranty'),
      el(
        'div',
        { class: 'count' },
        el('div', { class: ringCls, style: { '--p': ringFrac } }, el('b', { text: ringNum }), el('small', { text: ringSub })),
        el('div', { class: 'ctext' }, el('p', { class: 'big', text: wBig }), el('p', { text: wSub })),
      ),
      it.extendedWarrantyEndDate
        ? el(
            'p',
            { class: 'extra' },
            icon('plus'),
            el('span', null, el('b', { text: 'Extended: ' }), `${it.extendedWarrantyNote ? it.extendedWarrantyNote + ', ' : ''}until ${fmtDate(it.extendedWarrantyEndDate)}`),
          )
        : null,
      it.activeWarrantyEnd
        ? el(
            'p',
            { class: 'remindline' },
            icon('bell'),
            el('span', { text: `App reminder ${it.remindDays === 0 ? 'on the last day' : `${it.remindDays} day${it.remindDays === 1 ? '' : 's'} before`}` }),
            el('button', {
              type: 'button',
              class: 'link',
              text: 'Change',
              onclick: () => openRemindDaysModal('warranty', it.id, it.remindDays, it.name),
            }),
          )
        : null,
      it.activeWarrantyEnd && it.warrantyStatus !== 'expired'
        ? el('button', { type: 'button', class: 'ghost calbtn', onclick: (e) => addToCalendar(it, e.currentTarget) }, icon('calendar'), 'Add to calendar')
        : null,
    );

    // Servicing schedules card
    const scheds = it.schedules || [];
    const servicingCard = el(
      'section',
      { class: 'card service' },
      el('h2', null, icon('wrench'), 'Servicing'),
      scheds.length
        ? el(
            'div',
            { class: 'sched-list' },
            ...scheds.map((s) =>
              el(
                'div',
                { class: 'sched-block' },
                el(
                  'div',
                  { class: 'next' },
                  el('span', { class: 'nlabel', text: `Next ${s.title}` }),
                  el('b', { text: fmtDate(s.nextDueDate) }),
                  statusTag(s.dueSoon ? 'service' : 'covered', relDaysText(s.daysUntil, 'service')),
                ),
                el('p', {
                  class: 'every',
                  text: [
                    `Every ${s.intervalMonths} month${s.intervalMonths > 1 ? 's' : ''}`,
                    `remind ${s.remindDays === 0 ? 'on the day' : `${s.remindDays} days before`}`,
                    s.provider || '',
                  ].filter(Boolean).join(' · '),
                }),
                el(
                  'div',
                  { class: 'acts' },
                  el('button', {
                    type: 'button',
                    class: 'primary sm',
                    onclick: () => navigate(`#/item/${it.id}/log/done/${s.id}`),
                  }, icon('check'), 'Log it as done'),
                  el('button', {
                    type: 'button',
                    class: 'ghost sm',
                    text: 'Edit schedule',
                    onclick: () => navigate(`#/item/${it.id}/schedule/${s.id}`),
                  }),
                ),
              ),
            ),
          )
        : el('p', { style: { color: 'var(--dim)', marginBottom: '12px' }, text: 'No regular service schedule set up yet.' }),
      el(
        'div',
        { class: 'acts' },
        el('button', {
          type: 'button',
          class: 'ghost sm',
          onclick: () => navigate(`#/item/${it.id}/schedule/new`),
        }, icon('plus'), 'Add service schedule'),
      ),
    );

    // History & claims card
    const hist = it.history || [];
    const historyCard = el(
      'section',
      { class: 'card history' },
      el('h2', null, icon('clock'), 'Service and repair history'),
      hist.length
        ? el(
            'ol',
            { class: 'hist' },
            ...hist.map((h) => {
              const subBits = [];
              if (h.provider) subBits.push(h.provider);
              if (h.cost !== null && h.cost !== undefined) subBits.push(h.cost === 0 ? 'Free' : fmtMoney(h.cost, h.currency));
              if (h.caseNumber) subBits.push(`Case ${h.caseNumber}`);
              return el(
                'li',
                { class: `h-${h.kind}` },
                el(
                  'div',
                  { class: 'hhead' },
                  el('span', { class: 'hdate', text: fmtDate(h.eventDate) }),
                  el('span', { class: 'hkind', text: HISTORY_KIND_LABEL[h.kind] || h.kind }),
                  h.claimStatus ? statusTag(h.claimStatus === 'resolved' || h.claimStatus === 'approved' ? 'covered' : h.claimStatus === 'denied' ? 'expired' : 'soon', CLAIM_STATUS_LABEL[h.claimStatus] || h.claimStatus) : null,
                ),
                el('p', { text: h.summary }),
                h.notes ? el('small', { text: h.notes }) : null,
                subBits.length ? el('small', { text: subBits.join(' · ') }) : null,
                el(
                  'div',
                  { class: 'hacts' },
                  el('button', { type: 'button', class: 'link', text: 'Edit', onclick: () => navigate(`#/item/${it.id}/log/${h.id}`) }),
                  el('button', { type: 'button', class: 'link danger', text: 'Delete', onclick: () => confirmDeleteHistory(it.id, h.id) }),
                ),
              );
            }),
          )
        : el('p', { style: { color: 'var(--dim)', marginBottom: '12px' }, text: 'No services, repairs or warranty claims logged yet.' }),
      el(
        'div',
        { class: 'acts' },
        el('button', {
          type: 'button',
          class: 'ghost sm',
          onclick: () => navigate(`#/item/${it.id}/log`),
        }, icon('plus'), 'Add log or claim'),
      ),
    );

    const gridCards = [warrantyCard, servicingCard, historyCard];

    // Brand service & claims contact card
    if (it.serviceContactName || it.serviceContactPhone || it.serviceContactEmail || it.claimUrl) {
      gridCards.push(
        el(
          'section',
          { class: 'card contact' },
          el('h2', null, icon('phone'), 'Brand service and claims'),
          it.serviceContactName
            ? el('p', { class: 'ctrow' }, icon('wrench'), el('span', null, el('b', { text: 'Service centre' }), el('span', { class: 'ctval', text: it.serviceContactName })))
            : null,
          it.serviceContactPhone
            ? el('p', { class: 'ctrow' }, icon('phone'), el('span', null, el('b', { text: 'Phone' }), el('a', { href: `tel:${it.serviceContactPhone.replace(/[^+\d]/g, '')}`, text: it.serviceContactPhone })))
            : null,
          it.serviceContactEmail
            ? el('p', { class: 'ctrow' }, icon('mail'), el('span', null, el('b', { text: 'Email' }), el('a', { href: `mailto:${it.serviceContactEmail}`, text: it.serviceContactEmail })))
            : null,
          it.claimUrl
            ? el('p', { class: 'ctrow' }, icon('link'), el('span', null, el('b', { text: 'Warranty claim page' }), el('a', { href: it.claimUrl, target: '_blank', rel: 'noopener noreferrer', text: it.claimUrl.replace(/^https?:\/\//, '') })))
            : null,
        ),
      );
    }

    // Purchase details card
    if (it.shop || it.purchaseDate || it.price !== null || it.serialNumber) {
      const dl = el('dl');
      if (it.shop) dl.append(el('dt', { text: 'Shop' }), el('dd', { text: it.shop }));
      if (it.purchaseDate) dl.append(el('dt', { text: 'Bought on' }), el('dd', { text: fmtDate(it.purchaseDate) }));
      if (it.price !== null && it.price !== undefined) dl.append(el('dt', { text: 'Price' }), el('dd', { text: fmtMoney(it.price, it.currency) }));
      if (it.serialNumber) dl.append(el('dt', { text: 'Serial number' }), el('dd', { text: it.serialNumber }));
      gridCards.push(
        el('section', { class: 'card details' }, el('h2', null, icon('receipt'), 'Purchase details'), dl),
      );
    }

    // Notes card
    if (it.notes) {
      gridCards.push(
        el('section', { class: 'card notes' }, el('h2', null, icon('note'), 'Notes'), el('p', { class: 'notetext', text: it.notes })),
      );
    }

    return wrapChrome(
      el('div', null, headerBlock, el('div', { class: 'igrid' }, ...gridCards)),
      { title: it.name, backHash: '#/', backLabel: 'Home', active: 'home', pageClass: 'page-item' },
    );
  }

  // ── 5. Service Schedule Form ────────────────────────────────────────────────

  function buildScheduleForm() {
    const it = state.currentItem;
    if (!it) return wrapChrome(el('p', { text: 'Loading…' }));
    const existing = state.routeParams.scheduleId
      ? (it.schedules || []).find((s) => s.id === state.routeParams.scheduleId)
      : null;

    let interval = existing ? existing.intervalMonths : 3;
    let remindPreset = existing ? ([0, 3, 7].includes(existing.remindDays) ? String(existing.remindDays) : 'custom') : '7';

    const titleInput = el('input', { value: existing ? existing.title : 'Aircon servicing', placeholder: 'e.g. Aircon servicing, Filter change' });
    const lastDoneInput = el('input', { type: 'date', value: existing && existing.lastDoneDate ? existing.lastDoneDate : '' });
    const nextDueInput = el('input', { type: 'date', value: existing ? existing.nextDueDate : addMonthsIso(state.today, interval) });
    const remindCustomInput = el('input', { type: 'number', min: '0', max: '365', inputmode: 'numeric', value: existing ? String(existing.remindDays) : '7' });
    const providerInput = el('input', { value: existing ? existing.provider : '', placeholder: 'e.g. CoolCare' });
    const errSlot = el('div');

    const stepVal = el('b', { text: interval });
    const stepUnit = el('span', null, stepVal, ` month${interval > 1 ? 's' : ''}`);
    const nextPreview = el('p', { class: 'endline' });

    function updateNextPreview() {
      const nd = nextDueInput.value;
      nextPreview.replaceChildren(
        icon('calendar'),
        el('span', null, 'Next one due ', el('b', { text: nd ? fmtDate(nd) : '—' }), `, then every ${interval} month${interval > 1 ? 's' : ''}.`),
      );
    }

    function setIntervalMonths(n) {
      interval = Math.max(1, Math.min(120, n));
      stepUnit.replaceChildren(el('b', { text: interval }), ` month${interval > 1 ? 's' : ''}`);
      const base = lastDoneInput.value || state.today;
      nextDueInput.value = addMonthsIso(base, interval);
      renderIntervalChips();
      updateNextPreview();
    }

    lastDoneInput.addEventListener('change', () => {
      const base = lastDoneInput.value || state.today;
      nextDueInput.value = addMonthsIso(base, interval);
      updateNextPreview();
    });
    nextDueInput.addEventListener('change', updateNextPreview);

    const suggChips = el('div', { class: 'chips', style: { marginTop: '8px' } });
    ['Aircon servicing', 'Filter change', 'Chemical wash', 'General check'].forEach((lbl) => {
      suggChips.append(el('button', {
        type: 'button',
        class: 'chip',
        text: lbl,
        onclick: () => { titleInput.value = lbl; },
      }));
    });

    const intervalChips = el('div', { class: 'chips' });
    function renderIntervalChips() {
      intervalChips.replaceChildren(
        ...[1, 3, 6, 12].map((m) =>
          el('button', {
            type: 'button',
            class: `chip${interval === m ? ' on' : ''}`,
            text: m === 1 ? '1 month' : `${m} months`,
            onclick: () => setIntervalMonths(m),
          }),
        ),
      );
    }
    renderIntervalChips();
    updateNextPreview();

    const rCustomRow = el('div', { class: 'custom-inline', style: { display: remindPreset === 'custom' ? 'flex' : 'none' } }, remindCustomInput, el('span', { text: 'days before' }));
    const rChips = el('div', { class: 'chips' });
    function renderRChips() {
      const opts = [['0', 'On the day'], ['3', '3 days before'], ['7', '7 days before'], ['custom', 'Custom']];
      rChips.replaceChildren(
        ...opts.map(([v, lbl]) =>
          el('button', {
            type: 'button',
            class: `chip${remindPreset === v ? ' on' : ''}`,
            text: lbl,
            onclick: () => {
              remindPreset = v;
              if (v !== 'custom') remindCustomInput.value = v;
              rCustomRow.style.display = v === 'custom' ? 'flex' : 'none';
              renderRChips();
            },
          }),
        ),
      );
    }
    renderRChips();

    const head = el(
      'div',
      { class: 'formhead' },
      el('span', { class: 'fh-ic' }, icon(typeIconName(it.itemType))),
      el('div', null, el('p', { class: 'iroom', text: 'For' }), el('h1', { text: it.name })),
    );

    const form = el(
      'form',
      { class: 'form', novalidate: true },
      errSlot,
      el('h2', { class: 'fsec', text: existing ? 'Edit service schedule' : 'Set up regular servicing' }),
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'sv-title', text: 'What needs doing' })), (titleInput.id = 'sv-title', titleInput), suggChips),
      el(
        'div',
        { class: 'field' },
        el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Repeats every' })),
        el(
          'div',
          { class: 'stepper' },
          el('button', { type: 'button', 'aria-label': 'Fewer months', text: '−', onclick: () => setIntervalMonths(interval - 1) }),
          stepUnit,
          el('button', { type: 'button', 'aria-label': 'More months', text: '+', onclick: () => setIntervalMonths(interval + 1) }),
        ),
        intervalChips,
      ),
      el(
        'div',
        { class: 'row2' },
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'sv-last', text: 'Last done' }), el('span', { class: 'opt', text: 'Optional' })), (lastDoneInput.id = 'sv-last', lastDoneInput)),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'sv-next', text: 'Next due' })), (nextDueInput.id = 'sv-next', nextDueInput)),
      ),
      nextPreview,
      el('div', { class: 'field', style: { marginTop: '16px' } }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Remind me' })), rChips, rCustomRow),
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'sv-prov', text: 'Who usually does it' }), el('span', { class: 'opt', text: 'Optional' })), (providerInput.id = 'sv-prov', providerInput)),
      existing
        ? el('div', { style: { marginTop: '20px' } }, el('button', {
            type: 'button',
            class: 'danger-ghost',
            text: 'Delete this schedule',
            onclick: () => {
              state.modal = { type: 'delete-schedule', itemId: it.id, scheduleId: existing.id, title: existing.title };
              renderModal();
            },
          }))
        : null,
    );

    const cancelBtn = el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: () => navigate(`#/item/${it.id}`) });
    const saveBtn = el('button', { type: 'button', class: 'primary', text: existing ? 'Save changes' : 'Save schedule', onclick: submitSchedule });

    async function submitSchedule() {
      if (state.busy) return;
      errSlot.replaceChildren();
      const title = titleInput.value.trim();
      if (!title) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Enter what needs doing.' }));
        titleInput.focus();
        return;
      }
      if (!nextDueInput.value) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Choose the next due date.' }));
        return;
      }
      const rDays = remindPreset === 'custom' ? parseInt(remindCustomInput.value, 10) : parseInt(remindPreset, 10);
      if (!Number.isFinite(rDays) || rDays < 0 || rDays > 365) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Enter reminder days between 0 and 365.' }));
        return;
      }

      const payload = {
        title,
        intervalMonths: interval,
        lastDoneDate: lastDoneInput.value || null,
        nextDueDate: nextDueInput.value,
        remindDays: rDays,
        provider: providerInput.value.trim(),
      };

      state.busy = true;
      saveBtn.disabled = true;
      cancelBtn.disabled = true;
      saveBtn.textContent = 'Saving…';
      try {
        if (existing) await api('PATCH', `/schedules/${existing.id}`, payload);
        else await api('POST', `/items/${it.id}/schedules`, payload);
        toast(existing ? 'Schedule updated.' : 'Service schedule saved.');
        navigate(`#/item/${it.id}`);
      } catch (e) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: e.message }));
      } finally {
        state.busy = false;
        saveBtn.disabled = false;
        cancelBtn.disabled = false;
        saveBtn.textContent = existing ? 'Save changes' : 'Save schedule';
      }
    }

    return wrapChrome(el('div', null, head, form), {
      title: existing ? 'Edit schedule' : 'Add a service schedule',
      backHash: `#/item/${it.id}`,
      backLabel: 'Back',
      showTabs: false,
      saveBar: el('div', { class: 'savebar' }, cancelBtn, saveBtn),
    });
  }

  // ── 6. Log a Service / Repair / Warranty Claim ──────────────────────────────

  function buildLogForm() {
    const it = state.currentItem;
    if (!it) return wrapChrome(el('p', { text: 'Loading…' }));
    const sched = state.routeParams.scheduleId
      ? (it.schedules || []).find((s) => s.id === state.routeParams.scheduleId)
      : null;
    const existing = state.routeParams.historyId
      ? (it.history || []).find((h) => h.id === state.routeParams.historyId)
      : null;

    let kind = existing ? existing.kind : 'service';
    let claimStatus = existing ? existing.claimStatus : (kind === 'claim' ? 'open' : '');
    let invoiceFile = null;

    const dateInput = el('input', { type: 'date', value: existing ? existing.eventDate : state.today });
    const currencySel = el('select', { 'aria-label': 'Currency' }, ...CURRENCIES.map((c) => el('option', { value: c, text: c })));
    currencySel.value = existing ? existing.currency : (it.currency || 'SGD');
    const costInput = el('input', { type: 'number', step: '0.01', min: '0', inputmode: 'decimal', value: existing && existing.cost !== null ? String(existing.cost) : '', placeholder: '0.00' });
    const summaryInput = el('input', { value: existing ? existing.summary : (sched ? sched.title : ''), placeholder: 'e.g. Cleaned filters and coils' });
    const providerInput = el('input', { value: existing ? existing.provider : (sched ? sched.provider : ''), placeholder: 'e.g. CoolCare, Brand service centre' });
    const caseInput = el('input', { value: existing ? existing.caseNumber : '', placeholder: 'e.g. CLM-1042' });
    const notesInput = el('textarea', { value: existing ? existing.notes : '', placeholder: 'Optional details' });
    const errSlot = el('div');

    const nextRollLine = el('p', { class: 'endline' });
    function updateRollLine() {
      if (!sched) return;
      const base = dateInput.value || state.today;
      const nextIso = addMonthsIso(base, sched.intervalMonths);
      nextRollLine.replaceChildren(icon('calendar'), el('span', null, 'This moves the next service to ', el('b', { text: fmtDate(nextIso) }), '.'));
    }
    if (sched) {
      dateInput.addEventListener('change', updateRollLine);
      updateRollLine();
    }

    const claimFields = el('div', { style: { display: kind === 'claim' || kind === 'repair' ? 'block' : 'none' } });
    const statusChips = el('div', { class: 'chips' });
    function renderStatusChips() {
      statusChips.replaceChildren(
        ...['open', 'in_progress', 'approved', 'resolved', 'denied'].map((st) =>
          el('button', {
            type: 'button',
            class: `chip${claimStatus === st ? ' on' : ''}`,
            text: CLAIM_STATUS_LABEL[st],
            onclick: () => {
              claimStatus = claimStatus === st ? '' : st;
              renderStatusChips();
            },
          }),
        ),
      );
    }
    renderStatusChips();
    claimFields.append(
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'lg-case', text: 'Case or claim number' }), el('span', { class: 'opt', text: 'Optional' })), (caseInput.id = 'lg-case', caseInput)),
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Claim status' }), el('span', { class: 'opt', text: 'Optional' })), statusChips),
    );

    const kindChips = el('div', { class: 'chips' });
    function renderKindChips() {
      const opts = [['service', 'Regular service'], ['repair', 'Repair'], ['claim', 'Warranty claim'], ['other', 'Something else']];
      kindChips.replaceChildren(
        ...opts.map(([val, lbl]) =>
          el('button', {
            type: 'button',
            class: `chip${kind === val ? ' on' : ''}`,
            text: lbl,
            onclick: () => {
              kind = val;
              claimFields.style.display = (kind === 'claim' || kind === 'repair') ? 'block' : 'none';
              if (kind === 'claim' && !claimStatus) { claimStatus = 'open'; renderStatusChips(); }
              renderKindChips();
            },
          }),
        ),
      );
    }
    renderKindChips();

    const invoiceInput = el('input', { type: 'file', accept: 'image/*', class: 'sr-only', id: 'lg-invoice' });
    const invoiceLabel = el('span', { text: 'Add a photo of the invoice or claim' });
    invoiceInput.addEventListener('change', () => {
      invoiceFile = invoiceInput.files && invoiceInput.files[0] ? invoiceInput.files[0] : null;
      invoiceLabel.textContent = invoiceFile ? `Selected: ${invoiceFile.name}` : 'Add a photo of the invoice or claim';
    });

    const head = el(
      'div',
      { class: 'formhead' },
      el('span', { class: 'fh-ic' }, icon(typeIconName(it.itemType))),
      el('div', null, el('p', { class: 'iroom', text: 'For' }), el('h1', { text: it.name })),
    );

    const form = el(
      'form',
      { class: 'form', novalidate: true },
      errSlot,
      el('h2', { class: 'fsec', text: sched ? `Log "${sched.title}" as done` : (existing ? 'Edit history entry' : 'Log a service, repair or claim') }),
      !sched ? el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'What was it?' })), kindChips) : null,
      el(
        'div',
        { class: 'row2' },
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'lg-date', text: 'Date' })), (dateInput.id = 'lg-date', dateInput)),
        el(
          'div',
          { class: 'field' },
          el('div', { class: 'flab' }, el('label', { for: 'lg-cost', text: 'Cost' }), el('span', { class: 'opt', text: 'Optional' })),
          el('div', { class: 'price-row' }, currencySel, (costInput.id = 'lg-cost', costInput)),
        ),
      ),
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'lg-sum', text: 'What was done' })), (summaryInput.id = 'lg-sum', summaryInput)),
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'lg-prov', text: 'Done by' }), el('span', { class: 'opt', text: 'Optional' })), (providerInput.id = 'lg-prov', providerInput)),
      !sched ? claimFields : null,
      el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'lg-notes', text: 'Notes' }), el('span', { class: 'opt', text: 'Optional' })), (notesInput.id = 'lg-notes', notesInput)),
      !existing
        ? el(
            'div',
            { class: 'field' },
            el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'Invoice photo' }), el('span', { class: 'opt', text: 'Optional' })),
            invoiceInput,
            el('button', { type: 'button', class: 'addmore', onclick: () => invoiceInput.click() }, icon('camera'), invoiceLabel),
          )
        : null,
      sched ? nextRollLine : null,
    );

    const cancelBtn = el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: () => navigate(`#/item/${it.id}`) });
    const saveBtn = el('button', { type: 'button', class: 'primary', text: existing ? 'Save changes' : 'Save to history', onclick: submitLog });

    async function submitLog() {
      if (state.busy) return;
      errSlot.replaceChildren();
      const summary = summaryInput.value.trim();
      if (!sched && !summary) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Describe what was done.' }));
        summaryInput.focus();
        return;
      }
      const costVal = costInput.value.trim() === '' ? null : Number(costInput.value);
      if (costVal !== null && (!Number.isFinite(costVal) || costVal < 0)) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: 'Enter a valid cost.' }));
        return;
      }

      state.busy = true;
      saveBtn.disabled = true;
      cancelBtn.disabled = true;
      saveBtn.textContent = 'Saving…';

      try {
        let historyId = null;
        if (sched) {
          const res = await api('POST', `/schedules/${sched.id}/done`, {
            eventDate: dateInput.value || state.today,
            summary: summary || sched.title,
            provider: providerInput.value.trim(),
            cost: costVal,
            currency: currencySel.value,
            notes: notesInput.value.trim(),
          });
          historyId = res.historyEntry && res.historyEntry.id;
        } else if (existing) {
          await api('PATCH', `/history/${existing.id}`, {
            kind,
            eventDate: dateInput.value || state.today,
            summary,
            provider: providerInput.value.trim(),
            cost: costVal,
            currency: currencySel.value,
            caseNumber: (kind === 'claim' || kind === 'repair') ? caseInput.value.trim() : '',
            claimStatus: (kind === 'claim' || kind === 'repair') ? claimStatus : '',
            notes: notesInput.value.trim(),
          });
        } else {
          const created = await api('POST', `/items/${it.id}/history`, {
            kind,
            eventDate: dateInput.value || state.today,
            summary,
            provider: providerInput.value.trim(),
            cost: costVal,
            currency: currencySel.value,
            caseNumber: (kind === 'claim' || kind === 'repair') ? caseInput.value.trim() : '',
            claimStatus: (kind === 'claim' || kind === 'repair') ? claimStatus : '',
            notes: notesInput.value.trim(),
          });
          historyId = created.id;
        }

        // The entry is saved now. If the photo fails, don't stay on the form (Save again would
        // log it twice): go to the item page and say so.
        let photoErr = '';
        if (invoiceFile && !existing) {
          saveBtn.textContent = 'Uploading photo…';
          try {
            const fd = new FormData();
            fd.append('file', invoiceFile);
            fd.append('kind', 'invoice');
            if (historyId) fd.append('historyId', String(historyId));
            await api('POST', `/items/${it.id}/photos`, fd);
          } catch (e) {
            photoErr = e.message;
          }
        }

        toast(photoErr
          ? `Saved. The photo couldn’t be added: ${photoErr} You can add it on the item page.`
          : (sched ? 'Service logged and next date moved on.' : (existing ? 'History updated.' : 'Saved to history.')));
        navigate(`#/item/${it.id}`);
      } catch (e) {
        errSlot.replaceChildren(el('div', { class: 'errbox', role: 'alert', text: e.message }));
      } finally {
        state.busy = false;
        saveBtn.disabled = false;
        cancelBtn.disabled = false;
        saveBtn.textContent = existing ? 'Save changes' : 'Save to history';
      }
    }

    return wrapChrome(el('div', null, head, form), {
      title: sched ? 'Log a service' : (existing ? 'Edit log' : 'Add to history'),
      backHash: `#/item/${it.id}`,
      backLabel: 'Back',
      showTabs: false,
      saveBar: el('div', { class: 'savebar' }, cancelBtn, saveBtn),
    });
  }

  // ── 7. Reminders View ───────────────────────────────────────────────────────

  function reminderRow(r, isActive) {
    const mode = r.targetKind === 'service' ? 'service' : 'warranty';
    const icName = r.targetKind === 'service' ? 'wrench' : 'shield';
    const countText = r.daysUntil >= 60 ? longRemainingText(r.daysUntil) : relDaysText(r.daysUntil, mode);

    let setText;
    if (r.snoozedUntil) {
      setText = `Snoozed until ${fmtDate(r.snoozedUntil)}`;
    } else if (r.returnedOnLastDay) {
      setText = 'Last day today · returned after earlier dismissal';
    } else if (isActive) {
      setText = r.remindDays === 0 ? 'Reminded on the day' : `Reminded ${r.remindDays} days before`;
    } else {
      setText = r.remindDays === 0
        ? `Reminder on ${fmtShortDate(r.dueDate)}`
        : `Reminder on ${fmtDate(r.remindDate)} (${r.remindDays} days before)`;
    }

    const acts = [];
    if (isActive) {
      if (r.targetKind === 'service') {
        acts.push(el('button', {
          type: 'button',
          class: 'primary sm',
          text: 'Log it as done',
          onclick: () => navigate(`#/item/${r.itemId}/log/done/${r.scheduleId}`),
        }));
      } else {
        acts.push(el('button', {
          type: 'button',
          class: 'ghost sm',
          text: 'See details',
          onclick: () => navigate(`#/item/${r.itemId}`),
        }));
      }
      if (r.targetKind === 'service' || r.daysUntil > 0) {  // a warranty's last day can't be put off
        acts.push(el('button', {
          type: 'button',
          class: 'ghost sm',
          text: 'Remind me in 3 days',
          onclick: () => runReminderAction(r, 'snooze'),
        }));
      }
      acts.push(el('button', {
        type: 'button',
        class: 'ghost sm',
        text: 'Got it',
        onclick: () => runReminderAction(r, 'dismiss'),
      }));
    } else {
      acts.push(el('button', {
        type: 'button',
        class: 'ghost sm',
        text: 'See details',
        onclick: () => navigate(`#/item/${r.itemId}`),
      }));
    }

    return el(
      'li',
      { class: `rem rem-${r.kind}` },
      el('span', { class: 'rem-ic' }, icon(icName)),
      el(
        'div',
        { class: 'rem-body' },
        el('p', { class: 'rem-t' }, el('b', { text: r.itemName }), ` · ${r.title}`),
        el(
          'p',
          { class: 'rem-when' },
          statusTag(r.kind, countText),
          el('span', { text: fmtDate(r.dueDate) }),
        ),
        el(
          'p',
          { class: 'rem-set' },
          icon('bell'),
          el('span', { text: setText }),
          el('button', {
            type: 'button',
            class: 'link',
            text: 'Change',
            onclick: () => openRemindDaysModal(r.targetKind, r.targetId, r.remindDays, `${r.itemName} · ${r.title}`),
          }),
        ),
        el('div', { class: 'rem-acts' }, ...acts),
      ),
    );
  }

  async function runReminderAction(r, action) {
    try {
      const updated = await api('POST', '/reminders/action', {
        targetKind: r.targetKind,
        targetId: r.targetId,
        action,
        days: 3,
      });
      state.reminders = updated;
      render();
      if (action === 'snooze') {
        toast(r.targetKind !== 'service' && r.daysUntil <= 3
          ? 'Okay, we’ll remind you again on the last day.'
          : 'Okay, we’ll remind you again in 3 days.');
      } else if (r.targetKind === 'service') {
        toast('Got it. Dismissed for this service.');
      } else if (r.daysUntil > 0) {
        toast('Got it. We’ll remind you once more on the last day.');
      } else {
        toast('Got it. Dismissed.');
      }
    } catch (e) {
      toast(e.message);
    }
  }

  function buildReminders() {
    const rem = state.reminders || { needsLook: [], comingUp: [], later: [] };
    const needs = rem.needsLook || [];
    const coming = rem.comingUp || [];
    const later = rem.later || [];

    const sections = [
      el('div', { class: 'hello' }, el('h1', { text: 'Reminders' })),
      el('p', { class: 'intro', text: 'Reminders show here and as a number on the Reminders tab. You choose when each one comes up.' }),
    ];

    if (!needs.length && !coming.length && !later.length) {
      sections.push(
        el(
          'section',
          { class: 'empty' },
          el('span', { class: 'eic' }, icon('bell')),
          el('h2', { text: 'All caught up' }),
          el('p', { text: 'Add an item with a warranty end date or a service schedule, and its reminders will appear here.' }),
          el('button', { type: 'button', class: 'primary', onclick: () => navigate('#/add') }, icon('plus'), 'Add item'),
        ),
      );
    } else {
      if (needs.length) {
        sections.push(
          el(
            'section',
            { class: 'remsec' },
            el('h2', null, 'Needs a look', el('span', { class: 'cnt', text: needs.length })),
            el('ul', { class: 'rems' }, ...needs.map((r) => reminderRow(r, true))),
          ),
        );
      } else {
        sections.push(el('p', { class: 'quiet-note', style: { marginTop: '14px' }, text: 'Nothing needs a look right now.' }));
      }
      if (coming.length) {
        sections.push(
          el(
            'section',
            { class: 'remsec' },
            el('h2', { text: 'Coming up' }),
            el('ul', { class: 'rems' }, ...coming.map((r) => reminderRow(r, false))),
          ),
        );
      }
      if (later.length) {
        sections.push(
          el(
            'section',
            { class: 'remsec' },
            el('h2', { text: 'Later' }),
            el('ul', { class: 'rems' }, ...later.map((r) => reminderRow(r, false))),
          ),
        );
      }
    }

    return wrapChrome(el('div', null, ...sections), { active: 'reminders', pageClass: 'page-reminders' });
  }

  // ── Modals (Account, Delete, Photo Upload, Lightbox, Change Reminder) ──────

  function closeModal() {
    state.modal = null;
    renderModal();
  }

  async function openAccountModal() {
    state.modal = { type: 'account', confirmDelete: false };
    renderModal();
    try {
      const me = await api('GET', '/me');
      setSession(me, null);
      if (state.modal && state.modal.type === 'account') renderModal();
    } catch {}
  }

  function openDeleteItemModal(it) {
    state.modal = { type: 'delete-item', item: it };
    renderModal();
  }

  function openPhotoUploadModal(itemId) {
    state.modal = { type: 'upload-photo', itemId };
    renderModal();
  }

  function openLightbox(photo) {
    state.modal = { type: 'lightbox', photo };
    renderModal();
  }

  function openRemindDaysModal(targetKind, targetId, currentDays, label) {
    state.modal = { type: 'remind-days', targetKind, targetId, currentDays, label };
    renderModal();
  }

  // Apple devices open the calendar file straight in Calendar; elsewhere people choose.
  function addToCalendar(it, btn) {
    if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) openCalendarFile(it, btn, false);
    else { state.modal = { type: 'calendar', item: it }; renderModal(); }
  }

  async function openCalendarFile(it, btn, save) {
    btn.disabled = true;
    try {
      const { path } = await api('POST', `/items/${it.id}/calendar`);
      location.href = `${API}${path}${save ? '?save=1' : ''}`;
      if (save) closeModal();
    } catch (e) {
      toast(e.network ? 'Couldn’t reach Warranty. Check your connection and try again.' : e.message);
    } finally {
      btn.disabled = false;
    }
  }

  // Google can't take alerts from a link, so this event sits on the reminder day itself, at 9 in the morning.
  function googleCalendarUrl(it) {
    const end = it.activeWarrantyEnd, d = parseIso(end);
    d.setDate(d.getDate() - it.remindDays);
    const iso = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    const day = (iso > state.today ? iso : end).replace(/-/g, '');
    const q = new URLSearchParams({
      action: 'TEMPLATE', text: `${it.name} warranty ends ${fmtDate(end)}`, dates: `${day}T090000/${day}T091500`,
      details: `Receipt and details: https://alstonshi.com/warranty/#/item/${it.id}`,
    });
    return `https://calendar.google.com/calendar/render?${q}`;
  }

  async function confirmDeleteHistory(itemId, historyId) {
    state.modal = { type: 'delete-history', itemId, historyId };
    renderModal();
  }

  function renderModal() {
    queueMicrotask(placeToast);
    const existing = document.querySelector('.backdrop');
    if (existing) existing.remove();
    if (!state.modal) return;

    const m = state.modal;
    const modalEl = el('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' });

    if (m.type === 'account') {
      const u = state.user;
      const usage = u && u.usage;
      if (!m.confirmDelete) {
        modalEl.append(
          el('h2', { text: 'Your account' }),
          el(
            'div',
            { class: 'acct-box' },
            el('b', { text: u ? u.name : '' }),
            el('span', { text: u ? u.email : '' }),
            usage
              ? el('span', {
                  text: `${usage.itemCount} item${usage.itemCount === 1 ? '' : 's'} · ${usage.photoCount} photo${usage.photoCount === 1 ? '' : 's'} (${fmtBytes(usage.photoBytes)} of ${fmtBytes(usage.maxPhotoBytes)})`,
                })
              : null,
          ),
          el('p', { text: 'Everything you save here is private to your Google account.' }),
          el(
            'div',
            { class: 'modal-acts' },
            el('button', {
              type: 'button',
              class: 'ghost',
              text: 'Sign out',
              onclick: async () => {
                try { await api('POST', '/auth/logout'); } catch {}
                clearSession();
                history.replaceState(null, '', '#/');
                render();
                toast('Signed out.');
              },
            }),
            el('button', { type: 'button', class: 'primary', text: 'Close', onclick: closeModal }),
          ),
          el('button', {
            type: 'button',
            class: 'link danger',
            style: { alignSelf: 'flex-start' },
            text: 'Delete my account…',
            onclick: () => {
              state.modal = { type: 'account', confirmDelete: true };
              renderModal();
            },
          }),
        );
      } else {
        const delBtn = el('button', {
          type: 'button',
          class: 'danger-btn',
          text: 'Yes, delete my account',
          onclick: async () => {
            delBtn.disabled = true;
            delBtn.textContent = 'Deleting…';
            try {
              await api('DELETE', '/me');
              clearSession();
              history.replaceState(null, '', '#/');
              render();
              toast('Your account, items and photos have been deleted.');
            } catch (e) {
              delBtn.disabled = false;
              delBtn.textContent = 'Yes, delete my account';
              toast(e.message);
            }
          },
        });
        modalEl.append(
          el('h2', { text: 'Delete your account?' }),
          el('p', { text: 'This permanently deletes all your saved items, service schedules, history and photos. It cannot be undone.' }),
          el(
            'div',
            { class: 'modal-acts' },
            el('button', {
              type: 'button',
              class: 'ghost',
              text: 'Keep account',
              onclick: () => { state.modal = { type: 'account', confirmDelete: false }; renderModal(); },
            }),
            delBtn,
          ),
        );
      }
    } else if (m.type === 'delete-item') {
      const delBtn = el('button', {
        type: 'button',
        class: 'danger-btn',
        text: 'Delete item',
        onclick: async () => {
          delBtn.disabled = true;
          try {
            for (const p of (m.item.photos || [])) revokePhoto(p.id);
            await api('DELETE', `/items/${m.item.id}`);
            closeModal();
            toast('Item deleted.');
            navigate('#/');
          } catch (e) {
            delBtn.disabled = false;
            toast(e.message);
          }
        },
      });
      modalEl.append(
        el('h2', { text: `Delete “${m.item.name}”?` }),
        el('p', { text: 'This deletes the item, its service schedules, history and photos.' }),
        el('div', { class: 'modal-acts' }, el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeModal }), delBtn),
      );
    } else if (m.type === 'delete-schedule') {
      const delBtn = el('button', {
        type: 'button',
        class: 'danger-btn',
        text: 'Delete schedule',
        onclick: async () => {
          delBtn.disabled = true;
          try {
            await api('DELETE', `/schedules/${m.scheduleId}`);
            closeModal();
            toast('Service schedule deleted.');
            navigate(`#/item/${m.itemId}`);
          } catch (e) {
            delBtn.disabled = false;
            toast(e.message);
          }
        },
      });
      modalEl.append(
        el('h2', { text: `Delete “${m.title}”?` }),
        el('p', { text: 'Its reminders stop. Service history you already logged stays on the item.' }),
        el('div', { class: 'modal-acts' }, el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeModal }), delBtn),
      );
    } else if (m.type === 'delete-history') {
      const delBtn = el('button', {
        type: 'button',
        class: 'danger-btn',
        text: 'Delete entry',
        onclick: async () => {
          delBtn.disabled = true;
          try {
            await api('DELETE', `/history/${m.historyId}`);
            closeModal();
            await refreshItem(m.itemId);
            render();
            toast('Entry deleted.');
          } catch (e) {
            delBtn.disabled = false;
            toast(e.message);
          }
        },
      });
      modalEl.append(
        el('h2', { text: 'Delete this history entry?' }),
        el('p', { text: 'It will be removed from this item’s log, along with any invoice photo saved with it.' }),
        el('div', { class: 'modal-acts' }, el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeModal }), delBtn),
      );
    } else if (m.type === 'upload-photo') {
      let chosenKind = 'receipt';
      const fileInp = el('input', { type: 'file', accept: 'image/*' });
      const capInp = el('input', { placeholder: 'e.g. Front of receipt (optional)' });
      const errSlot = el('div');
      const kindChips = el('div', { class: 'chips' });
      function drawKinds() {
        kindChips.replaceChildren(
          ...Object.entries(PHOTO_KIND_LABEL).map(([k, lbl]) =>
            el('button', {
              type: 'button',
              class: `chip${chosenKind === k ? ' on' : ''}`,
              text: lbl,
              onclick: () => { chosenKind = k; drawKinds(); },
            }),
          ),
        );
      }
      drawKinds();

      const upBtn = el('button', {
        type: 'button',
        class: 'primary',
        text: 'Upload photo',
        onclick: async () => {
          errSlot.replaceChildren();
          const f = fileInp.files && fileInp.files[0];
          if (!f) {
            errSlot.replaceChildren(el('div', { class: 'errbox', text: 'Choose a photo first.' }));
            return;
          }
          upBtn.disabled = true;
          upBtn.textContent = 'Uploading…';
          try {
            const fd = new FormData();
            fd.append('file', f);
            fd.append('kind', chosenKind);
            fd.append('caption', capInp.value.trim());
            await api('POST', `/items/${m.itemId}/photos`, fd);
            closeModal();
            await refreshItem(m.itemId);
            render();
            toast('Photo saved.');
          } catch (e) {
            errSlot.replaceChildren(el('div', { class: 'errbox', text: e.message }));
            upBtn.disabled = false;
            upBtn.textContent = 'Upload photo';
          }
        },
      });

      modalEl.append(
        el('h2', { text: 'Add a photo' }),
        errSlot,
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('span', { class: 'lab', text: 'What is it?' })), kindChips),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'up-file', text: 'Photo' })), (fileInp.id = 'up-file', fileInp), el('p', { class: 'fhint', text: 'JPEG, PNG, WebP or iPhone HEIC, up to 10 MB. Location data is stripped.' })),
        el('div', { class: 'field' }, el('div', { class: 'flab' }, el('label', { for: 'up-cap', text: 'Caption' }), el('span', { class: 'opt', text: 'Optional' })), (capInp.id = 'up-cap', capInp)),
        el('div', { class: 'modal-acts' }, el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeModal }), upBtn),
      );
    } else if (m.type === 'lightbox') {
      const p = m.photo;
      const delBtn = el('button', {
        type: 'button',
        class: 'danger-ghost',
        text: 'Delete photo',
        onclick: async () => {
          delBtn.disabled = true;
          try {
            await api('DELETE', `/photos/${p.id}`);
            revokePhoto(p.id);
            closeModal();
            if (state.currentItem) await refreshItem(state.currentItem.id);
            render();
            toast('Photo deleted.');
          } catch (e) {
            delBtn.disabled = false;
            toast(e.message);
          }
        },
      });
      modalEl.append(
        el('h2', { text: PHOTO_KIND_LABEL[p.kind] || 'Photo' }),
        authImg(p, p.caption || PHOTO_KIND_LABEL[p.kind], 'lightbox-img'),
        p.caption ? el('p', { text: p.caption }) : null,
        el('div', { class: 'modal-acts' }, delBtn, el('button', { type: 'button', class: 'primary', text: 'Close', onclick: closeModal })),
      );
    } else if (m.type === 'calendar') {
      modalEl.append(
        el('h2', { text: 'Add to calendar' }),
        el('p', { text: 'You’ll get an alert before the warranty ends.' }),
        el('div', { class: 'cal-ways' },
          el('a', { class: 'primary', href: googleCalendarUrl(m.item), target: '_blank', rel: 'noopener noreferrer', onclick: () => setTimeout(closeModal, 0) }, 'Google Calendar'),
          el('button', { type: 'button', class: 'ghost', onclick: (e) => openCalendarFile(m.item, e.currentTarget, true) }, 'Another calendar (file)')),
        el('div', { class: 'modal-acts' }, el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeModal })),
      );
    } else if (m.type === 'remind-days') {
      const presets = m.targetKind === 'service' ? [0, 3, 7, 14] : [7, 30, 60];
      let chosen = presets.includes(m.currentDays) ? String(m.currentDays) : 'custom';
      const numInp = el('input', { type: 'number', min: '0', max: '365', inputmode: 'numeric', value: String(m.currentDays) });
      const customRow = el('div', { class: 'custom-inline', style: { display: chosen === 'custom' ? 'flex' : 'none' } }, numInp, el('span', { text: 'days before' }));
      const chips = el('div', { class: 'chips' });
      function draw() {
        const opts = [...presets.map((n) => [String(n), n === 0 ? 'On the day' : `${n} days before`]), ['custom', 'Custom']];
        chips.replaceChildren(
          ...opts.map(([val, lbl]) =>
            el('button', {
              type: 'button',
              class: `chip${chosen === val ? ' on' : ''}`,
              text: lbl,
              onclick: () => {
                chosen = val;
                if (val !== 'custom') numInp.value = val;
                customRow.style.display = val === 'custom' ? 'flex' : 'none';
                draw();
              },
            }),
          ),
        );
      }
      draw();
      const saveBtn = el('button', {
        type: 'button',
        class: 'primary',
        text: 'Save',
        onclick: async () => {
          const days = chosen === 'custom' ? parseInt(numInp.value, 10) : parseInt(chosen, 10);
          if (!Number.isFinite(days) || days < 0 || days > 365) {
            toast('Enter a number of days between 0 and 365.');
            return;
          }
          saveBtn.disabled = true;
          try {
            if (m.targetKind === 'service') {
              await api('PATCH', `/schedules/${m.targetId}`, { remindDays: days });
            } else {
              await api('PATCH', `/items/${m.targetId}`, { remindDays: days });
            }
            closeModal();
            await routeFromHash();
            toast('Reminder timing updated.');
          } catch (e) {
            saveBtn.disabled = false;
            toast(e.message);
          }
        },
      });
      modalEl.append(
        el('h2', { text: 'Reminder timing' }),
        el('p', { text: m.label }),
        chips,
        customRow,
        el('div', { class: 'modal-acts' }, el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeModal }), saveBtn),
      );
    }

    const backdrop = el(
      'div',
      {
        class: 'backdrop',
        onclick: (e) => { if (e.target === backdrop) closeModal(); },
      },
      modalEl,
    );
    document.body.appendChild(backdrop);
  }

  // ── Error & Loading Views ──────────────────────────────────────────────────

  function buildError() {
    return wrapChrome(
      el(
        'section',
        { class: 'empty' },
        el('span', { class: 'eic' }, icon('shield')),
        el('h2', { text: 'Couldn’t load Warranty' }),
        el('p', { text: state.loadErr || 'Check your connection and try again.' }),
        el('button', { type: 'button', class: 'primary', text: 'Try again', onclick: () => routeFromHash() }),
      ),
      { active: 'home' },
    );
  }

  function buildLoading() {
    return el(
      'div',
      { class: 'main' },
      el('main', { class: 'page' }, el('p', { style: { color: 'var(--dim)', paddingTop: '40px', textAlign: 'center' }, text: 'Loading Warranty…' })),
    );
  }

  // ── Main Render ─────────────────────────────────────────────────────────────

  function render() {
    let node;
    switch (state.view) {
      case 'signin': node = buildSignIn(); break;
      case 'home': node = buildHome(); break;
      case 'form': node = buildItemForm(); break;
      case 'item': node = buildItemDetail(); break;
      case 'schedule': node = buildScheduleForm(); break;
      case 'log': node = buildLogForm(); break;
      case 'reminders': node = buildReminders(); break;
      case 'error': node = buildError(); break;
      default: node = buildLoading(); break;
    }
    appRoot.replaceChildren(node);
    renderModal();
  }

  window.addEventListener('hashchange', () => routeFromHash());
  window.addEventListener('resize', () => placeToast());
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.modal) closeModal();
  });

  // Boot
  routeFromHash();
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
