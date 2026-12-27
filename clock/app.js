(() => {
  'use strict';

  const IS_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const API = IS_LOCAL ? '/clock-api' : 'https://alston-b550mh.tail8c7cb3.ts.net/clock-api';
  const TOKEN_KEY = 'clock_session_token';
  const LANG_KEY = 'clock_lang';
  const I18N = window.CLOCK_I18N;

  // First visit follows the browser language (ja* opens in Japanese); a choice is kept on the device.
  function pickLang() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch {}
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^ja\b/i.test(nav) ? 'ja' : 'en';
  }
  let L = I18N.en;
  // t('key', {slot: value}) -> text in the chosen language.
  function t(key, params) {
    return fill(key in L ? L[key] : I18N.en[key], params);
  }
  function fill(v, params) {
    if (typeof v === 'function') return v(params || {});
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (params && k in params ? String(params[k]) : m));
  }
  function fillStrict(v, params) {
    if (typeof v === 'function') return v(params || {});
    return String(v).replace(/\{(\w+)\}/g, (_, k) => {
      if (!params || params[k] === undefined || params[k] === null || params[k] === '') throw new Error();
      return String(params[k]);
    });
  }

  const state = {
    config: null,
    user: null,
    token: localStorage.getItem(TOKEN_KEY) || null,
    view: 'loading', // loading | signin | home | error
    status: null,    // GET /clock
    week: null,      // GET /week
    weekStart: null, // Monday shown
    offset: 0,       // server clock minus this device's clock, in seconds
    exportFrom: '',
    exportTo: '',
    busy: false,
    authErr: '',
    loadErr: '',
    googleReady: null,
    lang: pickLang(),
    authMode: null,  // username forms on the sign-in screen: null | login | signup | forgot
    newCode: null,   // { code, replaced } shown once after sign-up or a reset
    zones: null,     // GET /timezones, loaded when the Account sheet first opens
  };
  L = I18N[state.lang];

  const appRoot = document.getElementById('app');
  const sheetRoot = document.getElementById('sheet-root');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  let ticker = null;
  let sheetReturnFocus = null;

  // ── DOM helpers (no innerHTML anywhere) ─────────────────────────────────────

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
    for (const ch of children.flat()) {
      if (ch === null || ch === undefined || ch === false) continue;
      node.append(ch instanceof Node ? ch : document.createTextNode(String(ch)));
    }
    return node;
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICONS = {
    clock: [['circle', { cx: 12, cy: 12, r: 8.5 }], ['path', { d: 'M12 7.5V12l3 2' }]],
    prev: [['path', { d: 'M15 6l-6 6 6 6' }]],
    next: [['path', { d: 'M9 6l6 6-6 6' }]],
    cup: [['path', { d: 'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2M11 3.5v2' }]],
    play: [['path', { d: 'M8 5.5v13l10-6.5z' }]],
    stop: [['rect', { x: 6.5, y: 6.5, width: 11, height: 11, rx: 1.5 }]],
    plus: [['path', { d: 'M12 5v14M5 12h14' }]],
    down: [['path', { d: 'M12 4v11M7 10.5l5 5 5-5M5 20h14' }]],
    x: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
  };
  function icon(name) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    for (const [tag, attrs] of ICONS[name]) {
      const s = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, String(v));
      svg.append(s);
    }
    return svg;
  }

  function clockFace() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 96 96');
    svg.setAttribute('class', 'face');
    svg.setAttribute('aria-hidden', 'true');
    const parts = [
      ['circle', { cx: 48, cy: 48, r: 44, fill: '#E1EEE7' }],
      ['circle', { cx: 48, cy: 48, r: 34, fill: '#fff', stroke: 'currentColor', 'stroke-width': 3 }],
      ['path', { id: 'hand-h', d: 'M48 48V33', stroke: 'currentColor', 'stroke-width': 4, 'stroke-linecap': 'round' }],
      ['path', { id: 'hand-m', d: 'M48 48V25', stroke: 'currentColor', 'stroke-width': 4, 'stroke-linecap': 'round' }],
      ['path', { id: 'hand-s', d: 'M48 48V21', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round' }],
      ['circle', { cx: 48, cy: 48, r: 3.5, fill: 'currentColor' }],
    ];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r1 = i % 3 === 0 ? 27 : 29;
      parts.push(['line', {
        x1: 48 + Math.sin(a) * r1, y1: 48 - Math.cos(a) * r1, x2: 48 + Math.sin(a) * 31, y2: 48 - Math.cos(a) * 31,
        stroke: '#8A958F', 'stroke-width': i % 3 === 0 ? 2.5 : 1.5, 'stroke-linecap': 'round',
      }]);
    }
    for (const [tag, attrs] of parts) {
      const s = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, String(v));
      svg.append(s);
    }
    return svg;
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4200);
  }

  // ── Time formatting ─────────────────────────────────────────────────────────

  const pad = (n) => String(n).padStart(2, '0');
  const serverNow = () => Math.floor(Date.now() / 1000 + state.offset);

  const hm = (sec) => L.hm(sec);
  function hms(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  }
  const spoken = (sec) => L.spoken(sec);
  function isoDate(iso) { return new Date(iso + 'T12:00:00Z'); }
  const dayName = (iso, style) => (style === 'long' ? L.dayLong(iso) : L.dayShort(iso));
  function addDays(iso, n) {
    const d = isoDate(iso);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  const timeOf = (local) => (local ? local.slice(11, 16) : '');
  const dateOf = (local) => (local ? local.slice(0, 10) : '');

  function livePaid(shift, t) {
    const stop = shift.end ?? Math.max(t, shift.start);
    let br = 0;
    for (const b of shift.breaks) {
      const be = b.end ?? stop;
      br += Math.max(0, Math.min(be, stop) - Math.max(b.start, shift.start));
    }
    return { paid: Math.max(0, stop - shift.start - br), brk: br, length: stop - shift.start };
  }

  // ── API ─────────────────────────────────────────────────────────────────────

  const SPECIFIC_429 = ['account_locked', 'too_many_tries', 'too_many_signups_today'];
  // The server sends a stable `code` (with `params`) and English `detail`; unknown codes or incomplete params fall back to `detail`.
  function friendlyError({ status, data, method, network }) {
    if (network) return t(method === 'GET' ? 'netLoad' : 'netSave');
    if (status === 429 && !SPECIFIC_429.includes(data && data.code)) return t('busy');
    const code = data && data.code;
    const words = typeof code === 'string' && [L.err, I18N.en.err].find((d) => Object.prototype.hasOwnProperty.call(d, code));
    if (words) { try { return fillStrict(words[code], data.params); } catch {} }
    if (status >= 500 && status !== 507) return t('serverError');
    const detail = data && data.detail;
    if (typeof detail === 'string' && detail) return detail;
    if (status === 507) return t('storageFull');
    if (status === 422) return t('invalid');
    return t(method === 'GET' ? 'loadError' : 'saveError');
  }
  // Error text in the current language, also for an error kept from before a language switch.
  const errText = (e) => (e && e.info ? friendlyError(e.info) : (e && e.message) || '');
  function apiError(info) {
    const err = new Error(friendlyError(info));
    err.info = info;
    err.status = info.status;
    return err;
  }

  async function request(method, path, body) {
    const headers = {};
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetch(API + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    } catch {
      const err = apiError({ network: true, method });
      err.network = true;
      throw err;
    }
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch {}
      if (res.status === 401 && !path.startsWith('/auth/')) {
        clearSession();
        render();
        toast(t('signedOutAgain'));
      }
      throw apiError({ status: res.status, data, method });
    }
    return res;
  }
  async function api(method, path, body) {
    const res = await request(method, path, body);
    try { return await res.json(); } catch { return null; }
  }

  function setSession(user, token) {
    state.user = { id: user.id, name: user.name, email: user.email, kind: user.kind, timezone: user.timezone || 'Asia/Singapore' };
    if (token) {
      state.token = token;
      localStorage.setItem(TOKEN_KEY, token);
    }
  }
  function clearSession() {
    stopTicker();
    closeSheet();
    state.user = null;
    state.token = null;
    state.status = null;
    state.week = null;
    state.weekStart = null;
    state.authMode = null;
    state.newCode = null;
    state.view = 'signin';
    localStorage.removeItem(TOKEN_KEY);
  }

  // ── Google sign-in ──────────────────────────────────────────────────────────

  async function ensureConfig() {
    if (!state.config) state.config = await api('GET', '/config');
    return state.config;
  }
  function loadGsi() {
    if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
    if (!state.googleReady) {
      state.googleReady = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => { state.googleReady = null; reject(new Error('gLoadFailed')); };
        document.head.appendChild(s);
      });
    }
    return state.googleReady;
  }
  async function signInWith(credential) {
    state.authErr = '';
    try {
      const me = await api('POST', '/auth/google', { credential, timezone: deviceZone() });
      setSession(me, me.token);
      await loadHome();
    } catch (e) {
      state.authErr = e.info ? e : 'signinFailed';
      render();
    }
  }
  async function mountGoogle(slot) {
    try {
      const cfg = await ensureConfig();
      if (!cfg.googleClientId) throw new Error('gNotSetUp');
      await loadGsi();
      if (!slot.isConnected) return;
      window.google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        callback: (r) => { if (r && r.credential) signInWith(r.credential); },
      });
      slot.replaceChildren();
      window.google.accounts.id.renderButton(slot, {
        theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', locale: state.lang,
        width: Math.min(320, Math.max(240, slot.clientWidth || 300)),
      });
    } catch (e) {
      if (slot.isConnected) slot.replaceChildren(el('p', { class: 'fine', text: e.info ? errText(e) : t(['gLoadFailed', 'gNotSetUp'].includes(e.message) ? e.message : 'gCouldntLoad') }));
    }
  }

  // ── Loading ─────────────────────────────────────────────────────────────────

  function takeStatus(st) {
    state.status = st;
    state.offset = st.now - Date.now() / 1000;
  }
  async function loadWeek(start) {
    const w = await api('GET', '/week' + (start ? `?start=${start}` : ''));
    const moved = w.start !== state.weekStart;
    state.week = w;
    state.weekStart = w.start;
    state.offset = w.now - Date.now() / 1000;
    if (moved || !state.exportFrom) { state.exportFrom = w.start; state.exportTo = w.end; }
  }
  async function loadHome() {
    if (!state.token) { state.view = 'signin'; render(); return; }
    try {
      if (!state.user) setSession(await api('GET', '/me'), null);
      const [st] = await Promise.all([api('GET', '/clock'), loadWeek(state.weekStart)]);
      takeStatus(st);
      state.view = 'home';
      state.loadErr = '';
    } catch (e) {
      if (e.status === 401) return;
      state.loadErr = e;
      state.view = 'error';
    }
    render();
  }

  // ── Clock actions ───────────────────────────────────────────────────────────

  async function act(path, done) {
    if (state.busy) return;
    state.busy = true;
    render();
    try {
      takeStatus(await api('POST', path));
      if (done) toast(t(done));
      await loadWeek(state.weekStart).catch(() => {});
    } catch (e) {
      if (e.status === 401) { state.busy = false; return; }
      toast(errText(e));
      if (e.status === 409) {
        try { takeStatus(await api('GET', '/clock')); } catch {}
      }
    }
    state.busy = false;
    render();
    const main = document.getElementById('main-action');
    if (main) main.focus({ preventScroll: true });
  }

  // ── Rendering ───────────────────────────────────────────────────────────────

  function render() {
    stopTicker();
    appRoot.replaceChildren(...(VIEWS[state.view] || VIEWS.loading)());
    if (state.view === 'home' && state.status && state.status.shift) startTicker();
    if (state.view === 'signin') tickFace();
  }

  const VIEWS = {
    loading: () => [el('div', { class: 'center' }, el('p', { class: 'fine', text: t('loading') }))],
    error: () => [
      topBar(),
      el('div', { class: 'center' },
        el('p', { text: errText(state.loadErr) || t('loadFailed') }),
        el('button', { class: 'btn work', type: 'button', text: t('tryAgain'), onclick: () => { state.view = 'loading'; render(); loadHome(); } })),
    ],
    signin: () => {
      const slot = el('div', { class: 'gbtn' }, el('p', { class: 'fine', text: t('gLoading') }));
      queueMicrotask(() => mountGoogle(slot));
      return [el('main', { class: 'signin' },
        el('div', { class: 'card' },
          clockFace(),
          el('h1', { text: 'Clock' }),
          el('p', { class: 'lede', text: t('lede') }),
          slot,
          state.authErr ? el('p', { class: 'err', role: 'alert', text: state.authErr.info ? errText(state.authErr) : t(state.authErr) }) : null,
          authSection(),
          el('p', { class: 'fine', text: t('private') }),
          langSwitch()))];
    },
    code: () => [el('main', { class: 'signin' },
      el('div', { class: 'card' },
        el('h1', { class: 'code-title', id: 'rc-title', text: t('codeTitle') }),
        el('div', { class: 'code-panel' }, ...codePanel(state.newCode.code, () => { state.newCode = null; state.view = 'loading'; render(); loadHome(); }, state.newCode.replaced))))],
    home: () => {
      const st = state.status;
      const first = !st.hasShifts && !st.shift;
      return [
        topBar(),
        el('main', { class: 'wrap' + (first ? ' first' : '') },
          punchCard(st, first),
          first ? null : el('div', { class: 'col' }, weekCard(), shiftsCard(), exportCard())),
      ];
    },
  };

  // Node.append writes null as text, so skip empty parts.
  function append(node, ...kids) { node.append(...kids.filter((k) => k !== null && k !== undefined && k !== false)); }

  function topBar() {
    return el('header', { class: 'top' },
      el('a', { class: 'brand', href: './', 'aria-label': t('homeLabel') },
        el('span', { class: 'mk' }, icon('clock')), el('b', { text: 'Clock' })),
      state.user ? el('button', {
        class: 'me', type: 'button', 'aria-label': t('yourAccount'),
        text: initials(state.user.name), onclick: (e) => openAccount(e.currentTarget),
      }) : null);
  }
  function initials(name) {
    const p = String(name || '?').trim().split(/\s+/);
    return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
  }

  function punchCard(st, first) {
    const card = el('section', { class: 'card punch-card', 'aria-label': t('clockCard') },
      el('p', { class: 'dayline', text: dayName(st.today, 'long') }));
    const shift = st.shift;
    if (!shift) {
      append(card,
        el('button', {
          class: 'punch', id: 'main-action', type: 'button', disabled: state.busy,
          onclick: () => act('/clock/in', 'clockedIn'),
        }, el('b', { text: t('clockIn') }), el('span', { text: t('clockInSub') })),
        first
          ? el('p', { class: 'first-line', text: t('firstLine') })
          : el('p', { class: 'today-total' }, t('paidToday'), el('b', { class: 'mono', text: hm(st.todayPaidSeconds) })),
        first ? el('button', { class: 'btn quiet small', type: 'button', text: t('addByHand'), onclick: (e) => openEditor(null, e.currentTarget) }) : null,
      );
      return card;
    }
    const live = livePaid(shift, serverNow());
    const openBreak = shift.breaks.find((b) => b.end === null);
    append(card,
      el('div', { class: 'timer', role: 'timer', 'aria-live': 'off' },
        el('span', { class: 'mono', id: 't-paid', text: hms(live.paid) }),
        el('span', { class: 'lbl', text: t(openBreak ? 'paidPaused' : 'paidShift') })),
      el('p', { class: 'started' }, L.started(el('b', { text: timeOf(shift.startLocal) }),
        shift.date !== st.today ? dayName(shift.date) : '')),
      openBreak ? el('p', { class: 'chip' }, el('span', { class: 'dot', 'aria-hidden': 'true' }),
        t('onBreak'), el('span', { class: 'mono', id: 't-break', text: hms(serverNow() - openBreak.start) })) : null,
      el('div', { class: 'long', id: 'long', hidden: live.length < st.longShiftSeconds },
        el('p', { id: 'long-text', text: longText(live.length) }),
        el('button', { class: 'btn small', type: 'button', text: t('fixTimes'), onclick: (e) => fixRunning(e.currentTarget) })),
      el('div', { class: 'actions' },
        openBreak
          ? el('button', { class: 'btn brk', type: 'button', disabled: state.busy, onclick: () => act('/clock/break/end', 'breakEnded') }, icon('play'), t('endBreak'))
          : el('button', { class: 'btn brk', type: 'button', disabled: state.busy, onclick: () => act('/clock/break/start', 'breakStarted') }, icon('cup'), t('startBreak')),
        el('button', {
          class: 'btn stop', id: 'main-action', type: 'button', disabled: state.busy,
          onclick: () => act('/clock/out', 'clockedOut'),
        }, icon('stop'), t('clockOut'))),
      el('p', { class: 'today-total' }, t('paidToday'), el('b', { class: 'mono', id: 't-today', text: hm(todayPaid(st)) })),
    );
    return card;
  }
  function todayPaid(st) {
    const s = st.shift;
    if (!s || s.date !== st.today) return st.todayPaidSeconds;
    // The running shift is in today's total; add the time since the status was loaded.
    return st.todayPaidSeconds - s.paidSeconds + livePaid(s, serverNow()).paid;
  }
  function longText(len) {
    return t('longText', { hours: Math.floor(len / 3600) });
  }
  function fixRunning(btn) {
    const s = state.status && state.status.shift;
    if (!s) return;
    openEditor(s, btn);
  }

  function startTicker() {
    const tick = () => {
      const st = state.status;
      if (!st || !st.shift || document.hidden) return;
      const t = serverNow();
      const live = livePaid(st.shift, t);
      const paid = document.getElementById('t-paid');
      if (paid) paid.textContent = hms(live.paid);
      const ob = st.shift.breaks.find((b) => b.end === null);
      const br = document.getElementById('t-break');
      if (br && ob) br.textContent = hms(t - ob.start);
      const today = document.getElementById('t-today');
      if (today) today.textContent = hm(todayPaid(st));
      const long = document.getElementById('long');
      if (long) {
        long.hidden = live.length < st.longShiftSeconds;
        document.getElementById('long-text').textContent = longText(live.length);
      }
    };
    ticker = setInterval(tick, 1000);
  }
  // The clock on the sign-in card: this device's time, one step a second and no animation between steps.
  // Reduced motion hides the second hand, so only the minute hand moves.
  function tickFace() {
    const now = new Date();
    const [h, m, s] = [now.getHours(), now.getMinutes(), now.getSeconds()];
    const turn = (id, deg) => document.getElementById(id).setAttribute('transform', `rotate(${deg} 48 48)`);
    turn('hand-h', (h % 12) * 30 + m / 2);
    turn('hand-m', m * 6);
    turn('hand-s', s * 6);
    document.getElementById('hand-s').toggleAttribute('hidden', window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (!document.hidden) ticker = setTimeout(tickFace, 1000 - now.getMilliseconds());
  }
  function stopTicker() { clearInterval(ticker); ticker = null; }

  function weekTitle(w) {
    if (w.start === w.thisWeekStart) return t('thisWeek');
    if (w.start === addDays(w.thisWeekStart, -7)) return t('lastWeek');
    return t('weekOf', { day: L.shortDay(w.start) });
  }
  const weekRange = (w) => L.weekRange(w.start, w.end);
  async function moveWeek(days) {
    if (state.busy || !state.week) return;
    const target = addDays(state.week.start, days);
    try {
      await loadWeek(target);
      render();
      const btn = document.getElementById(days < 0 ? 'wk-prev' : 'wk-next');
      if (btn && !btn.disabled) btn.focus({ preventScroll: true });
    } catch (e) {
      if (e.status !== 401) toast(errText(e));
    }
  }

  function weekCard() {
    const w = state.week;
    const most = Math.max(8 * 3600, ...w.days.map((d) => d.paidSeconds));
    return el('section', { class: 'card', 'aria-labelledby': 'wk-title' },
      el('div', { class: 'week-head' },
        el('button', { class: 'arrow', id: 'wk-prev', type: 'button', 'aria-label': t('prevWeek'), onclick: () => moveWeek(-7) }, icon('prev')),
        el('h2', { class: 'title', id: 'wk-title' }, weekTitle(w), el('small', { text: weekRange(w) })),
        el('button', {
          class: 'arrow', id: 'wk-next', type: 'button', 'aria-label': t('nextWeek'),
          disabled: w.start >= w.thisWeekStart, onclick: () => moveWeek(7),
        }, icon('next'))),
      el('ol', { class: 'days' }, w.days.map((d) => el('li', {
        class: 'day' + (d.date === w.today ? ' today' : '') + (d.paidSeconds ? '' : ' none'),
        'aria-label': t(d.paidSeconds ? 'dayPaid' : 'dayNone', { day: dayName(d.date, 'long'), time: spoken(d.paidSeconds) }),
      },
      el('span', { class: 'nm', 'aria-hidden': 'true', text: L.dayInWeek(d.date) }),
      el('span', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: { width: `${Math.min(100, (d.paidSeconds / most) * 100)}%` } })),
      el('span', { class: 'hrs', 'aria-hidden': 'true', text: d.paidSeconds ? hm(d.paidSeconds) : '–' })))),
      el('p', { class: 'total' }, el('span', { text: t('weekTotal') }), el('span', { class: 'mono', text: hm(w.totalSeconds) })));
  }

  function shiftsCard() {
    const w = state.week;
    return el('section', { class: 'card', 'aria-labelledby': 'sh-title' },
      el('div', { class: 'sec-head' },
        el('h2', { id: 'sh-title', text: t('shifts') }),
        el('button', { class: 'btn small', type: 'button', onclick: (e) => openEditor(null, e.currentTarget) }, icon('plus'), t('addMissed'))),
      w.shifts.length
        ? el('ul', { class: 'shifts' }, w.shifts.map((s) => el('li', null, shiftRow(s))))
        : el('p', { class: 'empty', text: t(w.start === w.thisWeekStart ? 'noShiftsYet' : 'noShifts') }));
  }
  function shiftRow(s) {
    const overnight = s.endLocal && dateOf(s.endLocal) !== s.date;
    const breaks = t('breakSummary', { n: s.breaks.length, time: hm(s.breakSeconds) });
    const end = s.running ? t('now') : timeOf(s.endLocal);
    return el('button', {
      class: 'shift', type: 'button',
      'aria-label': t('shiftLabel', { day: dayName(s.date, 'long'), start: timeOf(s.startLocal), end, paid: spoken(s.paidSeconds), edited: s.edited }),
      onclick: (e) => (s.running ? fixRunning(e.currentTarget) : openEditor(s, e.currentTarget)),
    },
    el('span', { class: 'l1' },
      dayName(s.date),
      s.running ? el('span', { class: 'tag run', text: t('running') }) : null,
      s.edited ? el('span', { class: 'tag', text: t('edited') }) : null,
      el('span', { class: 'paid', text: hm(s.paidSeconds) })),
    el('span', { class: 'l2' }, L.span(timeOf(s.startLocal), end),
      overnight ? ' ' : null, overnight ? el('span', { class: 'tag next', text: t('nextDay') }) : null),
    el('span', { class: 'l3', text: breaks }),
    s.note ? el('span', { class: 'note', text: s.note }) : null);
  }

  function exportCard() {
    const from = el('input', { type: 'date', id: 'ex-from', value: state.exportFrom, required: true, onchange: (e) => { state.exportFrom = e.target.value; } });
    const to = el('input', { type: 'date', id: 'ex-to', value: state.exportTo, required: true, onchange: (e) => { state.exportTo = e.target.value; } });
    const go = el('button', { class: 'btn work', type: 'submit' }, icon('down'), t('downloadCsv'));
    return el('section', { class: 'card', 'aria-labelledby': 'ex-title' },
      el('form', {
        class: 'export', onsubmit: (e) => { e.preventDefault(); download(from.value, to.value, go); },
      },
      el('h2', { id: 'ex-title', text: t('downloadTitle') }),
      el('div', { class: 'range' },
        el('label', { class: 'field', for: 'ex-from' }, el('span', { text: t('from') }), from),
        el('label', { class: 'field', for: 'ex-to' }, el('span', { text: t('to') }), to)),
      go,
      el('p', { class: 'fine', text: t('csvHint') })));
  }
  async function download(from, to, btn) {
    if (!from || !to) { toast(t('pickBoth')); return; }
    btn.disabled = true;
    try {
      const res = await request('GET', `/export.csv?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&lang=${state.lang}`);
      const url = URL.createObjectURL(await res.blob());
      const a = el('a', { href: url, download: `clock-hours-${from}-to-${to}.csv`, hidden: true });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      toast(t('downloading'));
    } catch (e) {
      if (e.status !== 401) toast(errText(e));
    }
    btn.disabled = false;
  }

  // ── Sheets ──────────────────────────────────────────────────────────────────

  function openSheet(labelId, build, returnFocus) {
    sheetReturnFocus = returnFocus || document.activeElement;
    const sheet = el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': labelId });
    const scrim = el('div', { class: 'scrim', onclick: (e) => { if (e.target === scrim && !codeInSheet()) closeSheet(); } }, sheet);
    sheetRoot.replaceChildren(scrim);
    document.body.style.overflow = 'hidden';
    build(sheet);
    const first = sheet.querySelector('input, textarea, button');
    if (first) first.focus();
  }
  function closeSheet() {
    if (!sheetRoot.firstChild) return;
    sheetRoot.replaceChildren();
    document.body.style.overflow = '';
    if (sheetReturnFocus && sheetReturnFocus.isConnected) sheetReturnFocus.focus({ preventScroll: true });
    sheetReturnFocus = null;
  }
  // A new recovery code is shown only once: while it's on screen, only "I've saved it" moves on.
  const codeInSheet = () => !!sheetRoot.querySelector('#rc-code');
  window.addEventListener('beforeunload', (e) => {
    if (state.view === 'code' || codeInSheet()) { e.preventDefault(); e.returnValue = ''; }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheetRoot.firstChild && !codeInSheet()) closeSheet();
    if (e.key === 'Tab' && sheetRoot.firstChild) {   // keep focus inside the open sheet
      const items = [...sheetRoot.querySelectorAll('button, input, textarea')].filter((n) => !n.disabled);
      if (!items.length) return;
      const [a, z] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // Shift editor: a shift's times are typed as a day + time; breaks as times on the shift's day
  // (a break time earlier than the start is on the next day, for shifts past midnight).
  function openEditor(shift, returnFocus) {
    const running = !!(shift && shift.running);
    const today = state.status ? state.status.today : '';
    openSheet('ed-title', (sheet) => {
      const f = {
        sDate: el('input', { type: 'date', id: 'ed-sdate', required: true, max: today, value: shift ? dateOf(shift.startLocal) : (state.week && state.week.start !== state.week.thisWeekStart ? state.week.start : today) }),
        sTime: el('input', { type: 'time', id: 'ed-stime', required: true, value: shift ? timeOf(shift.startLocal) : '' }),
        eDate: el('input', { type: 'date', id: 'ed-edate', max: today, value: shift && shift.endLocal ? dateOf(shift.endLocal) : '' }),
        eTime: el('input', { type: 'time', id: 'ed-etime', value: shift && shift.endLocal ? timeOf(shift.endLocal) : '' }),
        note: el('textarea', { id: 'ed-note', required: true, maxlength: 500, placeholder: t('notePlaceholder'), value: shift ? shift.note : '' }),
      };
      if (!shift) f.sDate.addEventListener('change', () => { if (!f.eDate.value || f.eDate.value < f.sDate.value) f.eDate.value = f.sDate.value; });
      if (!shift) f.eDate.value = f.sDate.value;
      if (running && !f.eDate.value) f.eDate.value = f.sDate.value;
      const breakList = el('div', { class: 'stack' });
      const addBreakRow = (from = '', to = '') => {
        const n = breakList.children.length + 1;
        const a = el('input', { type: 'time', value: from, 'aria-label': t('breakStart', { n }), required: true });
        const b = el('input', { type: 'time', value: to, 'aria-label': t('breakEnd', { n }), required: true });
        const row = el('div', { class: 'brk-row' }, a, el('span', { class: 'to', 'aria-hidden': 'true', text: '–' }), b,
          el('button', { class: 'x', type: 'button', 'aria-label': t('removeBreak', { n }), onclick: () => row.remove() }, icon('x')));
        row._get = () => [a.value, b.value];
        breakList.append(row);
        return a;
      };
      if (shift) for (const b of shift.breaks) addBreakRow(timeOf(b.startLocal), timeOf(b.endLocal));
      const err = el('p', { class: 'err', role: 'alert', hidden: true });
      const save = el('button', { class: 'btn work', type: 'submit', text: t(shift ? 'saveChanges' : 'addShift') });
      // Typed times are in the account's zone: say so when this device is somewhere else.
      const zoneNote = deviceZone() && !sameZone(deviceZone(), state.user.timezone)
        ? el('p', { class: 'fine', id: 'ed-zone', text: t('tzTimesIn', { zone: zoneLabel(state.user.timezone) }) }) : null;

      const form = el('form', { class: 'stack', novalidate: true, oninput: () => { err.hidden = true; }, onsubmit: async (e) => {
        e.preventDefault();
        err.hidden = true;
        const body = buildShift(f, breakList, running);
        if (typeof body === 'string') { err.textContent = t(body); err.hidden = false; return; }
        save.disabled = true;
        try {
          if (shift) await api('PATCH', `/shifts/${shift.id}`, body);
          else await api('POST', '/shifts', body);
          closeSheet();
          toast(t(shift ? 'shiftUpdated' : 'shiftAdded'));
          const st = await api('GET', '/clock').catch(() => null);
          if (st) takeStatus(st);
          if (!shift) await loadWeek(mondayOf(body.start.slice(0, 10))).catch(() => {});
          else await loadWeek(state.weekStart).catch(() => {});
          render();
        } catch (ex) {
          if (ex.status === 401) return;
          err.textContent = errText(ex);
          err.hidden = false;
          save.disabled = false;
        }
      } },
      el('div', { class: 'field' }, el('span', { class: 'lbl-row', text: t('startedLbl') }),
        el('div', { class: 'pair' },
          el('label', null, el('span', { class: 'sr-only', text: t('startDay') }), f.sDate),
          el('label', null, el('span', { class: 'sr-only', text: t('startTime') }), f.sTime))),
      el('div', { class: 'field' }, el('span', { class: 'lbl-row', text: t('finishedLbl') }),
        el('div', { class: 'pair' },
          el('label', null, el('span', { class: 'sr-only', text: t('endDay') }), f.eDate),
          el('label', null, el('span', { class: 'sr-only', text: t('endTime') }), f.eTime)),
        running ? el('p', { class: 'hint', text: t('leaveEmpty') }) : null),
      el('div', { class: 'field' }, el('span', { class: 'lbl-row', text: t('breaksLbl') }),
        shift && shift.onBreak ? el('p', { class: 'hint', text: t('wasOnBreak') }) : null,
        breakList,
        el('button', { class: 'btn small', type: 'button', onclick: () => addBreakRow().focus() }, icon('plus'), t('addBreak'))),
      el('label', { class: 'field', for: 'ed-note' }, el('span', { text: t('whatHappened') }), f.note,
        el('span', { class: 'hint', text: t('noteHint') })),
      err,
      el('div', { class: 'row-end' }, el('button', { class: 'btn', type: 'button', text: t('cancel'), onclick: closeSheet }), save),
      shift ? el('button', { class: 'btn quiet red', type: 'button', text: t('deleteThisShift'), onclick: () => confirmDelete(sheet, shift) }) : null);

      sheet.replaceChildren(
        el('div', null,
          el('h2', { id: 'ed-title', text: t(shift ? (running ? 'fixShift' : 'changeShift') : 'addMissed') }),
          el('p', { class: 'sub', text: shift ? dayName(shift.date, 'long') : t('addShiftSub') }), zoneNote),
        form);
    }, returnFocus);
  }
  function mondayOf(iso) {
    const d = isoDate(iso);
    return addDays(iso, -((d.getUTCDay() + 6) % 7));
  }
  function buildShift(f, breakList, running) {
    if (!f.sDate.value || !f.sTime.value) return 'needStart';
    const start = `${f.sDate.value}T${f.sTime.value}`;
    let end = null;
    if (f.eTime.value) {
      end = `${f.eDate.value || f.sDate.value}T${f.eTime.value}`;
    } else if (!running) {
      return 'needEnd';
    }
    const breaks = [];
    for (const row of breakList.children) {
      const [a, b] = row._get();
      if (!a && !b) continue;
      if (!a || !b) return 'needBreakTimes';
      let bDay = f.sDate.value;
      if (a < f.sTime.value) bDay = addDays(bDay, 1);         // after midnight
      const bEndDay = b < a ? addDays(bDay, 1) : bDay;
      breaks.push({ start: `${bDay}T${a}`, end: `${bEndDay}T${b}` });
    }
    const note = f.note.value.trim();
    if (!note) return 'needNote';
    return { start, end, breaks, note };
  }
  function confirmDelete(sheet, shift) {
    sheet.replaceChildren(
      el('div', null,
        el('h2', { id: 'ed-title', text: t('deleteShiftQ') }),
        el('p', { class: 'sub', text: t('deleteShiftSub', {
          day: dayName(shift.date, 'long'), span: L.span(timeOf(shift.startLocal), shift.running ? t('now') : timeOf(shift.endLocal)),
        }) })),
      el('div', { class: 'row-end' },
        el('button', { class: 'btn', type: 'button', text: t('keepIt'), onclick: closeSheet }),
        el('button', { class: 'btn danger', type: 'button', text: t('deleteShift'), onclick: async (e) => {
          const btn = e.currentTarget;
          btn.disabled = true;
          try {
            await api('DELETE', `/shifts/${shift.id}`);
            closeSheet();
            toast(t('shiftDeleted'));
            const st = await api('GET', '/clock').catch(() => null);
            if (st) takeStatus(st);
            await loadWeek(state.weekStart).catch(() => {});
            render();
          } catch (ex) {
            if (ex.status !== 401) { toast(errText(ex)); btn.disabled = false; }
          }
        } })));
    sheet.querySelector('button').focus();
  }

  function openAccount(returnFocus) {
    openSheet('acc-title', (sheet) => {
      const pwAccount = state.user.kind === 'password';
      const show = () => sheet.replaceChildren(...[
        el('h2', { id: 'acc-title', text: t('yourAccount') }),
        el('div', { class: 'who' }, el('b', { text: state.user.name }), el('span', { text: pwAccount ? t('usernameAccount') : state.user.email })),
        el('p', { class: 'fine', text: t('private') }),
        el('div', { class: 'field' }, el('span', { id: 'acc-lang', text: t('language') }), langSwitch('acc-lang')),
        el('label', { class: 'field' }, el('span', { text: t('timeZone') }), zonePicker(), el('span', { class: 'hint', text: t('timeZoneHint') })),
        pwAccount && el('button', { class: 'btn', type: 'button', text: t('changePassword'), onclick: changePassword }),
        pwAccount && el('button', { class: 'btn', type: 'button', text: t('newCodeBtn'), onclick: newCode }),
        el('button', { class: 'btn', type: 'button', text: t('signOut'), onclick: signOut }),
        el('button', { class: 'btn quiet red', type: 'button', text: t('deleteAccount'), onclick: confirm }),
        el('button', { class: 'btn quiet', type: 'button', text: t('close'), onclick: closeSheet })].filter(Boolean));
      const changePassword = () => {
        const cur = pwInput('current-password', 'cp-cur'), n1 = pwInput('new-password', 'cp-new'), n2 = pwInput('new-password', 'cp-new2');
        sheet.replaceChildren(authForm({
          titleId: 'acc-title', title: t('changePassword'), lede: t('changePasswordSub'), submitText: t('savePassword'),
          fields: [hiddenUsername(), field(t('currentPassword'), cur), field(t('newPassword'), n1, t('passwordHint')), field(t('newPasswordAgain'), n2)],
          onSubmit: async () => {
            if (!cur.value) return t('needPassword');
            const problem = newPasswordProblem(state.user.name, n1.value, n2.value);
            if (problem) return problem;
            await api('POST', '/me/password', { currentPassword: cur.value, newPassword: n1.value });
            toast(t('passwordChanged'));
            show();
          },
          extra: [el('button', { class: 'btn quiet', type: 'button', text: t('cancel'), onclick: show })],
        }));
        cur.focus();
      };
      const newCode = () => {
        const cur = pwInput('current-password', 'nc-cur');
        sheet.replaceChildren(authForm({
          titleId: 'acc-title', title: t('newCodeBtn'), lede: t('newCodeSub'), submitText: t('makeCode'),
          fields: [hiddenUsername(), field(t('currentPassword'), cur)],
          onSubmit: async () => {
            if (!cur.value) return t('needPassword');
            const r = await api('POST', '/me/recovery-code', { password: cur.value });
            sheet.replaceChildren(el('h2', { id: 'acc-title', text: t('codeTitle') }), ...codePanel(r.recoveryCode, show, true));
            sheet.querySelector('#rc-copy').focus();
          },
          extra: [el('button', { class: 'btn quiet', type: 'button', text: t('cancel'), onclick: show })],
        }));
        cur.focus();
      };
      const confirmWithPassword = () => {
        const pass = pwInput('current-password', 'del-pass');
        const err = el('p', { class: 'err', role: 'alert', hidden: true });
        const go = el('button', { class: 'btn danger', type: 'submit', text: t('deleteEverything') });
        sheet.replaceChildren(
          el('h2', { id: 'acc-title', text: t('deleteAccountQ') }),
          el('p', { text: t('deleteAccountBody') }),
          el('form', { class: 'stack', novalidate: true, oninput: () => { err.hidden = true; }, onsubmit: async (e) => {
            e.preventDefault();
            if (!pass.value) { err.textContent = t('needPassword'); err.hidden = false; return; }
            go.disabled = true;
            try {
              await api('DELETE', '/me', { password: pass.value });
              clearSession();
              render();
              toast(t('accountDeleted'));
            } catch (ex) {
              if (ex.status === 401) return;
              err.textContent = errText(ex);
              err.hidden = false;
              go.disabled = false;
            }
          } },
          hiddenUsername(), field(t('password'), pass, t('deletePasswordHint')), err,
          el('div', { class: 'row-end' }, el('button', { class: 'btn', type: 'button', text: t('keepAccount'), onclick: show }), go)));
        pass.focus();
      };
      const confirm = () => {
        if (pwAccount) { confirmWithPassword(); return; }
        sheet.replaceChildren(
          el('h2', { id: 'acc-title', text: t('deleteAccountQ') }),
          el('p', { text: t('deleteAccountBody') }),
          el('div', { class: 'row-end' },
            el('button', { class: 'btn', type: 'button', text: t('keepAccount'), onclick: show }),
            el('button', { class: 'btn danger', type: 'button', text: t('deleteEverything'), onclick: async (e) => {
              const btn = e.currentTarget;
              btn.disabled = true;
              try {
                await api('DELETE', '/me');
                clearSession();
                render();
                toast(t('accountDeleted'));
              } catch (ex) {
                if (ex.status !== 401) { toast(errText(ex)); btn.disabled = false; }
              }
            } })));
        sheet.querySelector('button').focus();
      };
      show();
    }, returnFocus);
  }
  // ── Username and password ───────────────────────────────────────────────────

  // The server's rules, checked here first so most mistakes get a message before anything is sent.
  const USERNAME_RE = /^[A-Za-z0-9._-]{3,30}$/;
  const PASSWORD_MIN = 10;
  const cleanName = (v) => v.normalize('NFKC').trim();
  const errWords = (code, params) => fill(L.err[code], params);
  function newPasswordProblem(name, pw, pw2) {
    const u = cleanName(name), p = pw.normalize('NFKC');
    if (!USERNAME_RE.test(u)) return errWords('username_invalid', { min: 3, max: 30 });
    if (p.length < PASSWORD_MIN) return errWords('password_too_short', { min: PASSWORD_MIN });
    if (p !== pw2.normalize('NFKC')) return t('passwordsDiffer');
    if (p.toLowerCase().includes(u.toLowerCase())) return errWords('password_has_username');
    return '';
  }
  function field(label, input, hint) {
    return el('label', { class: 'field' }, el('span', { text: label }), input, hint ? el('span', { class: 'hint', text: hint }) : null);
  }
  const nameInput = (id) => el('input', {
    type: 'text', id, name: 'username', autocomplete: 'username', autocapitalize: 'none', autocorrect: 'off',
    spellcheck: 'false', required: true, maxlength: 60,
  });
  const pwInput = (autocomplete, id) => el('input', { type: 'password', id, name: autocomplete, autocomplete, required: true, maxlength: 256 });
  // Password managers file a new password under the username next to it, also when the field is hidden.
  const hiddenUsername = () => el('input', { type: 'text', name: 'username', autocomplete: 'username', value: state.user.name, hidden: true, readonly: true });

  // A small form with an error line. onSubmit returns a message to show, or throws an API error.
  function authForm({ titleId, title, lede, fields, submitText, onSubmit, extra = [] }) {
    const err = el('p', { class: 'err', role: 'alert', hidden: true });
    const go = el('button', { class: 'btn work', type: 'submit', text: submitText });
    return el('form', { class: 'auth-form', novalidate: true, oninput: () => { err.hidden = true; }, onsubmit: async (e) => {
      e.preventDefault();
      err.hidden = true;
      go.disabled = true;
      try {
        const problem = await onSubmit();
        if (problem) { err.textContent = problem; err.hidden = false; }
      } catch (ex) {
        if (ex.status !== 401 || !ex.info.data || ['bad_login', 'bad_recovery'].includes(ex.info.data.code)) {
          err.textContent = errText(ex);
          err.hidden = false;
        }
      }
      go.disabled = false;
    } }, el('h2', { class: 'auth-title', id: titleId, text: title }), lede ? el('p', { class: 'fine', text: lede }) : null, ...fields, err, go, ...extra);
  }

  // The sign-in screen's username part: two choices, or one of the forms.
  function authSection() {
    const mode = state.authMode;
    const setMode = (m) => {
      state.authErr = '';
      state.authMode = m;
      render();
      const first = appRoot.querySelector(m ? '.auth-form input:not([hidden])' : `.auth-choices button[data-mode="${mode}"]`);
      if (first) first.focus();
    };
    const back = el('button', { class: 'btn quiet', type: 'button', text: t('back'), onclick: () => setMode(null) });
    if (!mode) {
      return el('div', { class: 'auth' },
        el('p', { class: 'or', text: t('orUsername') }),
        el('div', { class: 'auth-choices' },
          el('button', { class: 'btn', type: 'button', 'data-mode': 'login', text: t('signIn'), onclick: () => setMode('login') }),
          el('button', { class: 'btn', type: 'button', 'data-mode': 'signup', text: t('createAccount'), onclick: () => setMode('signup') })));
    }
    if (mode === 'login') {
      const u = nameInput('pw-user'), p = pwInput('current-password', 'pw-pass');
      return el('div', { class: 'auth' }, authForm({
        title: t('signInTitle'), submitText: t('signIn'),
        fields: [field(t('username'), u), field(t('password'), p)],
        onSubmit: async () => {
          if (!cleanName(u.value)) return t('needUsername');
          if (!p.value) return t('needPassword');
          const me = await api('POST', '/auth/login', { username: cleanName(u.value), password: p.value });
          state.authMode = null;
          setSession(me, me.token);
          await loadHome();
        },
        extra: [el('button', { class: 'btn quiet', type: 'button', text: t('forgotPassword'), onclick: () => setMode('forgot') }), back],
      }));
    }
    if (mode === 'signup') {
      const u = nameInput('su-user'), p1 = pwInput('new-password', 'su-pass'), p2 = pwInput('new-password', 'su-pass2');
      return el('div', { class: 'auth' }, authForm({
        title: t('createAccount'), lede: t('signUpLede'), submitText: t('createBtn'),
        fields: [field(t('username'), u, t('usernameHint')), field(t('password'), p1, t('passwordHint')), field(t('passwordAgain'), p2)],
        onSubmit: async () => {
          const problem = newPasswordProblem(u.value, p1.value, p2.value);
          if (problem) return problem;
          const me = await api('POST', '/auth/signup', { username: cleanName(u.value), password: p1.value, timezone: deviceZone() });
          state.authMode = null;
          setSession(me, me.token);
          showCode(me.recoveryCode, false);
        },
        extra: [back],
      }));
    }
    const u = nameInput('rc-user'), p1 = pwInput('new-password', 'rc-pass'), p2 = pwInput('new-password', 'rc-pass2');
    const code = el('input', { type: 'text', id: 'rc-input', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off', spellcheck: 'false', maxlength: 40 });
    return el('div', { class: 'auth' }, authForm({
      title: t('forgotTitle'), lede: t('forgotLede'), submitText: t('resetBtn'),
      fields: [field(t('username'), u), field(t('recoveryCode'), code), field(t('newPassword'), p1, t('passwordHint')), field(t('newPasswordAgain'), p2)],
      onSubmit: async () => {
        if (!cleanName(u.value)) return t('needUsername');
        if (!code.value.trim()) return t('needCode');
        const problem = newPasswordProblem(u.value, p1.value, p2.value);
        if (problem) return problem;
        const me = await api('POST', '/auth/recover', { username: cleanName(u.value), recoveryCode: code.value, newPassword: p1.value });
        state.authMode = null;
        setSession(me, me.token);
        toast(t('passwordReset'));
        showCode(me.recoveryCode, true);
      },
      extra: [back],
    }));
  }
  function showCode(code, replaced) {
    state.newCode = { code, replaced };
    state.view = 'code';
    render();
    const copy = document.getElementById('rc-copy');
    if (copy) copy.focus();
  }
  // The one-time recovery code, with Copy and "I've saved it".
  function codePanel(code, onDone, replaced) {
    const box = el('p', { class: 'code', id: 'rc-code', text: code });
    return [
      el('p', { class: 'code-note', text: t('codeNote') }),
      box,
      el('button', { class: 'btn', type: 'button', id: 'rc-copy', text: t('copy'), onclick: async () => {
        try {
          await navigator.clipboard.writeText(code);
          toast(t('copied'));
        } catch {
          const range = document.createRange();
          range.selectNodeContents(box);
          getSelection().removeAllRanges();
          getSelection().addRange(range);
          toast(t('copyFailed'));
        }
      } }),
      el('p', { class: 'fine', text: t(replaced ? 'codeReplaced' : 'codeOnce') }),
      el('button', { class: 'btn work', type: 'button', id: 'rc-done', text: t('savedIt'), onclick: onDone }),
    ];
  }

  async function signOut() {
    try { await api('POST', '/auth/logout'); } catch {}
    if (window.google && window.google.accounts && window.google.accounts.id) window.google.accounts.id.disableAutoSelect();
    clearSession();
    render();
    toast(t('signedOut'));
  }

  // ── Time zone ───────────────────────────────────────────────────────────────

  function deviceZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; }
  }
  // Old and new names of one zone (Asia/Calcutta and Asia/Kolkata, Europe/Kiev and Europe/Kyiv) are the
  // same place: the browser gives both the same canonical name.
  const canonZone = new Map();
  function canon(z) {
    if (!canonZone.has(z)) {
      let c = z;
      try { c = new Intl.DateTimeFormat('en', { timeZone: z }).resolvedOptions().timeZone; } catch {}
      canonZone.set(z, c);
    }
    return canonZone.get(z);
  }
  const sameZone = (a, b) => !!a && !!b && (a === b || canon(a) === canon(b));
  // Minutes ahead of UTC right now, and a name in the page's language: "Japan Time · Tokyo (UTC+9)".
  const zoneInfo = new Map();
  function zoneFacts(z) {
    const key = state.lang + ' ' + z;
    if (zoneInfo.has(key)) return zoneInfo.get(key);
    const part = (opt) => {
      try {
        const fmt = new Intl.DateTimeFormat(state.lang === 'ja' ? 'ja-JP' : 'en-GB', { timeZone: z, timeZoneName: opt });
        return (fmt.formatToParts(new Date()).find((p) => p.type === 'timeZoneName') || {}).value || '';
      } catch { return ''; }
    };
    const off = part('shortOffset').replace(/^GMT/, '');                      // "+9", "+5:30", "" for UTC
    const m = /^([+-−])(\d{1,2})(?::(\d{2}))?$/.exec(off);
    const minutes = m ? (m[1] === '+' ? 1 : -1) * (Number(m[2]) * 60 + Number(m[3] || 0)) : 0;
    const city = z === 'UTC' ? 'UTC' : z.slice(z.lastIndexOf('/') + 1).replace(/_/g, ' ');
    const generic = part('longGeneric');
    const named = generic && !/^(GMT|UTC)/.test(generic);
    const name = !named ? city : generic.includes(city) ? generic : `${generic} · ${city}`;   // no "Singapore Time · Singapore"
    const facts = { minutes, label: `${name} (UTC${off})` };
    zoneInfo.set(key, facts);
    return facts;
  }
  const zoneLabel = (z) => zoneFacts(z).label;
  async function ensureZones() {
    if (!state.zones) state.zones = (await api('GET', '/timezones')).zones;
    return state.zones;
  }
  // A native list (easy on phones): this device's zone, Singapore and Tokyo first, then every zone by UTC offset.
  function zonePicker() {
    const sel = el('select', { id: 'acc-tz', name: 'timezone' });
    const fill = (zones) => {
      const mine = state.user.timezone, device = deviceZone();
      const known = new Set(zones);
      // This device's zone as the server lists it, which may be its newer name.
      const here = known.has(device) ? device : zones.find((z) => sameZone(z, device)) || device;
      const top = [...new Set([here, 'Asia/Singapore', 'Asia/Tokyo', mine])].filter((z) => z && (known.has(z) || z === mine));
      const opt = (z) => el('option', { value: z, text: z === here ? t('tzThisDevice', { zone: zoneLabel(z) }) : zoneLabel(z) });
      const rest = zones.filter((z) => !top.includes(z))
        .sort((a, b) => zoneFacts(a).minutes - zoneFacts(b).minutes || zoneLabel(a).localeCompare(zoneLabel(b)));
      sel.replaceChildren(
        el('optgroup', { label: t('tzSuggested') }, ...top.map(opt)),
        el('optgroup', { label: t('tzAll') }, ...rest.map(opt)));
      sel.value = mine;
    };
    fill([state.user.timezone]);
    ensureZones().then(fill).catch(() => {});   // without the list, the current zone stays the only choice
    sel.addEventListener('change', async () => {
      const before = state.user.timezone;
      sel.disabled = true;
      try {
        const me = await api('PATCH', '/me', { timezone: sel.value });
        state.user.timezone = me.timezone;
        // Shifts are filed again under their days in the new zone, so this week may have moved.
        if (state.week && state.weekStart === state.week.thisWeekStart) state.weekStart = null;
        await loadHome();
        toast(t('tzSaved'));
      } catch (ex) {
        sel.value = before;
        if (ex.status !== 401) toast(errText(ex));
      }
      sel.disabled = false;
      if (sel.isConnected) sel.focus({ preventScroll: true });
    });
    return sel;
  }

  // ── Language ────────────────────────────────────────────────────────────────

  function applyLang() {
    document.documentElement.lang = state.lang;
    document.title = t('title');
  }
  // "English / 日本語", each name in its own language. `labelledBy` is the id of a visible label.
  function langSwitch(labelledBy) {
    return el('div', { class: 'lang', role: 'group', 'aria-labelledby': labelledBy, 'aria-label': labelledBy ? null : t('language') },
      [['en', 'English'], ['ja', '日本語']].map(([code, name]) => el('button', {
        class: 'lang-btn', type: 'button', lang: code, 'data-lang': code,
        'aria-pressed': String(state.lang === code), text: name, onclick: () => setLang(code),
      })));
  }
  function setLang(code) {
    if (!I18N[code] || code === state.lang) return;
    state.lang = code;
    L = I18N[code];
    try { localStorage.setItem(LANG_KEY, code); } catch {}
    applyLang();
    const inAccount = !!document.getElementById('acc-title');
    if (inAccount) closeSheet();
    // What was typed in a sign-in form survives the redraw (kept in this variable only).
    const typed = [...appRoot.querySelectorAll('.auth-form input[id]')].map((n) => [n.id, n.value]);
    render();
    for (const [id, value] of typed) { const n = document.getElementById(id); if (n) n.value = value; }
    if (inAccount) openAccount(document.querySelector('.me'));
    const pressed = document.querySelector(`.lang-btn[data-lang="${code}"]`);
    if (pressed) pressed.focus({ preventScroll: true });
  }

  // Coming back to the tab (or another device clocking out) refreshes the clock.
  document.addEventListener('visibilitychange', () => {
    if (state.view === 'signin') { stopTicker(); tickFace(); }
    if (!document.hidden && state.view === 'home' && !state.busy && !sheetRoot.firstChild) loadHome();
  });

  applyLang();
  if (state.token) loadHome(); else { state.view = 'signin'; render(); }
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
