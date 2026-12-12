(() => {
  'use strict';

  const IS_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const API = IS_LOCAL ? '/clock-api' : 'https://alston-b550mh.tail8c7cb3.ts.net/clock-api';
  const TOKEN_KEY = 'clock_session_token';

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
  };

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
      ['path', { d: 'M48 26v22l14 9', stroke: 'currentColor', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }],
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

  function hm(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const h = Math.floor(m / 60);
    const mm = m % 60;
    if (!h) return `${mm}m`;
    return mm ? `${h}h ${mm}m` : `${h}h`;
  }
  function hms(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  }
  function spoken(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const h = Math.floor(m / 60);
    const parts = [];
    if (h) parts.push(`${h} hour${h === 1 ? '' : 's'}`);
    parts.push(`${m % 60} minute${m % 60 === 1 ? '' : 's'}`);
    return parts.join(' ');
  }
  function isoDate(iso) { return new Date(iso + 'T12:00:00Z'); }
  function dayName(iso, style) {
    const opts = style === 'long'
      ? { weekday: 'long', day: 'numeric', month: 'long' }
      : { weekday: 'short', day: 'numeric', month: 'short' };
    return isoDate(iso).toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });
  }
  function shortDay(iso) { return isoDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); }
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

  function friendlyError(status, detail, method) {
    if (status === 429) return 'That was a lot at once. Wait a moment and try again.';
    if (status === 507) return typeof detail === 'string' && detail ? detail : 'Storage is full right now.';
    if (status >= 500) return 'Something went wrong on our side. Try again in a moment.';
    if (typeof detail === 'string' && detail) return detail;
    if (status === 422) return 'Something there didn’t look right. Check it and try again.';
    return method === 'GET' ? 'Couldn’t load that. Try again.' : 'Couldn’t save. Try again.';
  }

  async function request(method, path, body) {
    const headers = {};
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetch(API + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    } catch {
      const err = new Error(method === 'GET'
        ? 'Couldn’t reach Clock. Check your connection and try again.'
        : 'Couldn’t save. Check your connection and try again.');
      err.network = true;
      throw err;
    }
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch {}
      if (res.status === 401 && !path.startsWith('/auth/')) {
        clearSession();
        render();
        toast('You’ve been signed out. Sign in again to carry on.');
      }
      const err = new Error(friendlyError(res.status, data && data.detail, method));
      err.status = res.status;
      throw err;
    }
    return res;
  }
  async function api(method, path, body) {
    const res = await request(method, path, body);
    try { return await res.json(); } catch { return null; }
  }

  function setSession(user, token) {
    state.user = { id: user.id, name: user.name, email: user.email };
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
        s.onerror = () => { state.googleReady = null; reject(new Error('Couldn’t load Google sign-in.')); };
        document.head.appendChild(s);
      });
    }
    return state.googleReady;
  }
  async function signInWith(credential) {
    state.authErr = '';
    try {
      const me = await api('POST', '/auth/google', { credential });
      setSession(me, me.token);
      await loadHome();
    } catch (e) {
      state.authErr = e.message || 'Sign-in didn’t work. Try again.';
      render();
    }
  }
  async function mountGoogle(slot) {
    try {
      const cfg = await ensureConfig();
      if (!cfg.googleClientId) throw new Error('Google sign-in isn’t set up yet.');
      await loadGsi();
      if (!slot.isConnected) return;
      window.google.accounts.id.initialize({
        client_id: cfg.googleClientId,
        callback: (r) => { if (r && r.credential) signInWith(r.credential); },
      });
      slot.replaceChildren();
      window.google.accounts.id.renderButton(slot, {
        theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill',
        width: Math.min(320, Math.max(240, slot.clientWidth || 300)),
      });
    } catch (e) {
      if (slot.isConnected) slot.replaceChildren(el('p', { class: 'fine', text: e.message || 'Google sign-in couldn’t load.' }));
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
      state.loadErr = e.message;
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
      if (done) toast(done);
      await loadWeek(state.weekStart).catch(() => {});
    } catch (e) {
      if (e.status === 401) { state.busy = false; return; }
      toast(e.message);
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
  }

  const VIEWS = {
    loading: () => [el('div', { class: 'center' }, el('p', { class: 'fine', text: 'Loading…' }))],
    error: () => [
      topBar(),
      el('div', { class: 'center' },
        el('p', { text: state.loadErr || 'Couldn’t load Clock.' }),
        el('button', { class: 'btn work', type: 'button', text: 'Try again', onclick: () => { state.view = 'loading'; render(); loadHome(); } })),
    ],
    signin: () => {
      const slot = el('div', { class: 'gbtn' }, el('p', { class: 'fine', text: 'Loading Google sign-in…' }));
      queueMicrotask(() => mountGoogle(slot));
      return [el('main', { class: 'signin' },
        el('div', { class: 'card' },
          clockFace(),
          el('h1', { text: 'Clock' }),
          el('p', { class: 'lede', text: 'Clock in and out of work, and see your hours add up week by week.' }),
          slot,
          state.authErr ? el('p', { class: 'err', role: 'alert', text: state.authErr }) : null,
          el('p', { class: 'fine', text: 'Only you can see your hours.' })))];
    },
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
      el('a', { class: 'brand', href: './', 'aria-label': 'Clock home' },
        el('span', { class: 'mk' }, icon('clock')), el('b', { text: 'Clock' })),
      state.user ? el('button', {
        class: 'me', type: 'button', 'aria-label': 'Your account',
        text: initials(state.user.name), onclick: (e) => openAccount(e.currentTarget),
      }) : null);
  }
  function initials(name) {
    const p = String(name || '?').trim().split(/\s+/);
    return ((p[0] || '?')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
  }

  function punchCard(st, first) {
    const card = el('section', { class: 'card punch-card', 'aria-label': 'Clock' },
      el('p', { class: 'dayline', text: dayName(st.today, 'long') }));
    const shift = st.shift;
    if (!shift) {
      append(card,
        el('button', {
          class: 'punch', id: 'main-action', type: 'button', disabled: state.busy,
          onclick: () => act('/clock/in', 'Clocked in. Have a good shift.'),
        }, el('b', { text: 'Clock in' }), el('span', { text: 'Start your shift' })),
        first
          ? el('p', { class: 'first-line', text: 'Tap Clock in when you start work and Clock out when you finish. Your hours add up here, week by week.' })
          : el('p', { class: 'today-total' }, 'Paid today ', el('b', { class: 'mono', text: hm(st.todayPaidSeconds) })),
        first ? el('button', { class: 'btn quiet small', type: 'button', text: 'Forgot to clock in? Add a shift by hand', onclick: (e) => openEditor(null, e.currentTarget) }) : null,
      );
      return card;
    }
    const live = livePaid(shift, serverNow());
    const openBreak = shift.breaks.find((b) => b.end === null);
    append(card,
      el('div', { class: 'timer', role: 'timer', 'aria-live': 'off' },
        el('span', { class: 'mono', id: 't-paid', text: hms(live.paid) }),
        el('span', { class: 'lbl', text: openBreak ? 'Paid time · paused for your break' : 'Paid time this shift' })),
      el('p', { class: 'started' }, 'Started at ', el('b', { text: timeOf(shift.startLocal) }),
        shift.date !== st.today ? ` on ${dayName(shift.date)}` : ''),
      openBreak ? el('p', { class: 'chip' }, el('span', { class: 'dot', 'aria-hidden': 'true' }),
        'On a break · ', el('span', { class: 'mono', id: 't-break', text: hms(serverNow() - openBreak.start) })) : null,
      el('div', { class: 'long', id: 'long', hidden: live.length < st.longShiftSeconds },
        el('p', { id: 'long-text', text: longText(live.length) }),
        el('button', { class: 'btn small', type: 'button', text: 'Fix the times', onclick: (e) => fixRunning(e.currentTarget) })),
      el('div', { class: 'actions' },
        openBreak
          ? el('button', { class: 'btn brk', type: 'button', disabled: state.busy, onclick: () => act('/clock/break/end', 'Break over. Back to work.') }, icon('play'), 'End break')
          : el('button', { class: 'btn brk', type: 'button', disabled: state.busy, onclick: () => act('/clock/break/start', 'Enjoy your break.') }, icon('cup'), 'Start break'),
        el('button', {
          class: 'btn stop', id: 'main-action', type: 'button', disabled: state.busy,
          onclick: () => act('/clock/out', 'Clocked out. Nice work.'),
        }, icon('stop'), 'Clock out')),
      el('p', { class: 'today-total' }, 'Paid today ', el('b', { class: 'mono', id: 't-today', text: hm(todayPaid(st)) })),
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
    return `You’ve been clocked in for ${Math.floor(len / 3600)} hours. Still working? If you forgot to clock out, fix the end time.`;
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
  function stopTicker() { clearInterval(ticker); ticker = null; }

  function weekTitle(w) {
    if (w.start === w.thisWeekStart) return 'This week';
    if (w.start === addDays(w.thisWeekStart, -7)) return 'Last week';
    return `Week of ${shortDay(w.start)}`;
  }
  function weekRange(w) {
    const a = isoDate(w.start), b = isoDate(w.end);
    const sameMonth = a.getUTCMonth() === b.getUTCMonth();
    return sameMonth ? `${a.getUTCDate()} – ${shortDay(w.end)}` : `${shortDay(w.start)} – ${shortDay(w.end)}`;
  }
  async function moveWeek(days) {
    if (state.busy || !state.week) return;
    const target = addDays(state.week.start, days);
    try {
      await loadWeek(target);
      render();
      const btn = document.getElementById(days < 0 ? 'wk-prev' : 'wk-next');
      if (btn && !btn.disabled) btn.focus({ preventScroll: true });
    } catch (e) {
      if (e.status !== 401) toast(e.message);
    }
  }

  function weekCard() {
    const w = state.week;
    const most = Math.max(8 * 3600, ...w.days.map((d) => d.paidSeconds));
    return el('section', { class: 'card', 'aria-labelledby': 'wk-title' },
      el('div', { class: 'week-head' },
        el('button', { class: 'arrow', id: 'wk-prev', type: 'button', 'aria-label': 'Previous week', onclick: () => moveWeek(-7) }, icon('prev')),
        el('h2', { class: 'title', id: 'wk-title' }, weekTitle(w), el('small', { text: weekRange(w) })),
        el('button', {
          class: 'arrow', id: 'wk-next', type: 'button', 'aria-label': 'Next week',
          disabled: w.start >= w.thisWeekStart, onclick: () => moveWeek(7),
        }, icon('next'))),
      el('ol', { class: 'days' }, w.days.map((d) => el('li', {
        class: 'day' + (d.date === w.today ? ' today' : '') + (d.paidSeconds ? '' : ' none'),
        'aria-label': `${dayName(d.date, 'long')}: ${d.paidSeconds ? spoken(d.paidSeconds) + ' paid' : 'no hours'}`,
      },
      el('span', { class: 'nm', 'aria-hidden': 'true', text: dayName(d.date).replace(/ \w+$/, '') }),
      el('span', { class: 'bar', 'aria-hidden': 'true' }, el('i', { style: { width: `${Math.min(100, (d.paidSeconds / most) * 100)}%` } })),
      el('span', { class: 'hrs', 'aria-hidden': 'true', text: d.paidSeconds ? hm(d.paidSeconds) : '–' })))),
      el('p', { class: 'total' }, el('span', { text: 'Week total' }), el('span', { class: 'mono', text: hm(w.totalSeconds) })));
  }

  function shiftsCard() {
    const w = state.week;
    return el('section', { class: 'card', 'aria-labelledby': 'sh-title' },
      el('div', { class: 'sec-head' },
        el('h2', { id: 'sh-title', text: 'Shifts' }),
        el('button', { class: 'btn small', type: 'button', onclick: (e) => openEditor(null, e.currentTarget) }, icon('plus'), 'Add a missed shift')),
      w.shifts.length
        ? el('ul', { class: 'shifts' }, w.shifts.map((s) => el('li', null, shiftRow(s))))
        : el('p', { class: 'empty', text: w.start === w.thisWeekStart ? 'No shifts yet this week.' : 'No shifts this week.' }));
  }
  function shiftRow(s) {
    const overnight = s.endLocal && dateOf(s.endLocal) !== s.date;
    const breaks = s.breaks.length
      ? `${s.breaks.length === 1 ? 'Break' : `${s.breaks.length} breaks`} ${hm(s.breakSeconds)}`
      : 'No break';
    return el('button', {
      class: 'shift', type: 'button', 'aria-label': `${dayName(s.date, 'long')}, ${timeOf(s.startLocal)} to ${s.running ? 'now' : timeOf(s.endLocal)}, ${spoken(s.paidSeconds)} paid${s.edited ? ', edited' : ''}. Change or delete`,
      onclick: (e) => (s.running ? fixRunning(e.currentTarget) : openEditor(s, e.currentTarget)),
    },
    el('span', { class: 'l1' },
      dayName(s.date),
      s.running ? el('span', { class: 'tag run', text: 'Running' }) : null,
      s.edited ? el('span', { class: 'tag', text: 'Edited' }) : null,
      el('span', { class: 'paid', text: hm(s.paidSeconds) })),
    el('span', { class: 'l2' }, `${timeOf(s.startLocal)} – ${s.running ? 'now' : timeOf(s.endLocal)}`,
      overnight ? ' ' : null, overnight ? el('span', { class: 'tag next', text: 'next day' }) : null),
    el('span', { class: 'l3', text: breaks }),
    s.note ? el('span', { class: 'note', text: s.note }) : null);
  }

  function exportCard() {
    const from = el('input', { type: 'date', id: 'ex-from', value: state.exportFrom, required: true, onchange: (e) => { state.exportFrom = e.target.value; } });
    const to = el('input', { type: 'date', id: 'ex-to', value: state.exportTo, required: true, onchange: (e) => { state.exportTo = e.target.value; } });
    const go = el('button', { class: 'btn work', type: 'submit' }, icon('down'), 'Download CSV');
    return el('section', { class: 'card', 'aria-labelledby': 'ex-title' },
      el('form', {
        class: 'export', onsubmit: (e) => { e.preventDefault(); download(from.value, to.value, go); },
      },
      el('h2', { id: 'ex-title', text: 'Download your hours' }),
      el('div', { class: 'range' },
        el('label', { class: 'field', for: 'ex-from' }, el('span', { text: 'From' }), from),
        el('label', { class: 'field', for: 'ex-to' }, el('span', { text: 'To' }), to)),
      go,
      el('p', { class: 'fine', text: 'One row per finished shift, ready for Excel, Numbers or Google Sheets.' })));
  }
  async function download(from, to, btn) {
    if (!from || !to) { toast('Pick both days first.'); return; }
    btn.disabled = true;
    try {
      const res = await request('GET', `/export.csv?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
      const url = URL.createObjectURL(await res.blob());
      const a = el('a', { href: url, download: `clock-hours-${from}-to-${to}.csv`, hidden: true });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      toast('Your hours are downloading.');
    } catch (e) {
      if (e.status !== 401) toast(e.message);
    }
    btn.disabled = false;
  }

  // ── Sheets ──────────────────────────────────────────────────────────────────

  function openSheet(labelId, build, returnFocus) {
    sheetReturnFocus = returnFocus || document.activeElement;
    const sheet = el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': labelId });
    const scrim = el('div', { class: 'scrim', onclick: (e) => { if (e.target === scrim) closeSheet(); } }, sheet);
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
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheetRoot.firstChild) closeSheet();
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
        note: el('textarea', { id: 'ed-note', required: true, maxlength: 500, placeholder: 'For example: forgot to clock out', value: shift ? shift.note : '' }),
      };
      if (!shift) f.sDate.addEventListener('change', () => { if (!f.eDate.value || f.eDate.value < f.sDate.value) f.eDate.value = f.sDate.value; });
      if (!shift) f.eDate.value = f.sDate.value;
      if (running && !f.eDate.value) f.eDate.value = f.sDate.value;
      const breakList = el('div', { class: 'stack' });
      const addBreakRow = (from = '', to = '') => {
        const n = breakList.children.length + 1;
        const a = el('input', { type: 'time', value: from, 'aria-label': `Break ${n} start`, required: true });
        const b = el('input', { type: 'time', value: to, 'aria-label': `Break ${n} end`, required: true });
        const row = el('div', { class: 'brk-row' }, a, el('span', { class: 'to', 'aria-hidden': 'true', text: '–' }), b,
          el('button', { class: 'x', type: 'button', 'aria-label': `Remove break ${n}`, onclick: () => row.remove() }, icon('x')));
        row._get = () => [a.value, b.value];
        breakList.append(row);
        return a;
      };
      if (shift) for (const b of shift.breaks) addBreakRow(timeOf(b.startLocal), timeOf(b.endLocal));
      const err = el('p', { class: 'err', role: 'alert', hidden: true });
      const save = el('button', { class: 'btn work', type: 'submit', text: shift ? 'Save changes' : 'Add shift' });

      const form = el('form', { class: 'stack', novalidate: true, oninput: () => { err.hidden = true; }, onsubmit: async (e) => {
        e.preventDefault();
        err.hidden = true;
        const body = buildShift(f, breakList, running);
        if (typeof body === 'string') { err.textContent = body; err.hidden = false; return; }
        save.disabled = true;
        try {
          if (shift) await api('PATCH', `/shifts/${shift.id}`, body);
          else await api('POST', '/shifts', body);
          closeSheet();
          toast(shift ? 'Shift updated.' : 'Shift added.');
          const st = await api('GET', '/clock').catch(() => null);
          if (st) takeStatus(st);
          if (!shift) await loadWeek(mondayOf(body.start.slice(0, 10))).catch(() => {});
          else await loadWeek(state.weekStart).catch(() => {});
          render();
        } catch (ex) {
          if (ex.status === 401) return;
          err.textContent = ex.message;
          err.hidden = false;
          save.disabled = false;
        }
      } },
      el('div', { class: 'field' }, el('span', { class: 'lbl-row', text: 'Started' }),
        el('div', { class: 'pair' },
          el('label', null, el('span', { class: 'sr-only', text: 'Start day' }), f.sDate),
          el('label', null, el('span', { class: 'sr-only', text: 'Start time' }), f.sTime))),
      el('div', { class: 'field' }, el('span', { class: 'lbl-row', text: 'Finished' }),
        el('div', { class: 'pair' },
          el('label', null, el('span', { class: 'sr-only', text: 'End day' }), f.eDate),
          el('label', null, el('span', { class: 'sr-only', text: 'End time' }), f.eTime)),
        running ? el('p', { class: 'hint', text: 'Leave the end time empty if you’re still working.' }) : null),
      el('div', { class: 'field' }, el('span', { class: 'lbl-row', text: 'Breaks' }),
        shift && shift.onBreak ? el('p', { class: 'hint', text: 'You were on a break. Add the time it ended, or remove it.' }) : null,
        breakList,
        el('button', { class: 'btn small', type: 'button', onclick: () => addBreakRow().focus() }, icon('plus'), 'Add a break')),
      el('label', { class: 'field', for: 'ed-note' }, el('span', { text: 'What happened?' }), f.note,
        el('span', { class: 'hint', text: 'A short note is needed. The shift will show as Edited.' })),
      err,
      el('div', { class: 'row-end' }, el('button', { class: 'btn', type: 'button', text: 'Cancel', onclick: closeSheet }), save),
      shift ? el('button', { class: 'btn quiet red', type: 'button', text: 'Delete this shift', onclick: () => confirmDelete(sheet, shift) }) : null);

      sheet.replaceChildren(
        el('div', null,
          el('h2', { id: 'ed-title', text: shift ? (running ? 'Fix this shift' : 'Change this shift') : 'Add a missed shift' }),
          el('p', { class: 'sub', text: shift ? dayName(shift.date, 'long') : 'For a shift you forgot to clock.' })),
        form);
    }, returnFocus);
  }
  function mondayOf(iso) {
    const d = isoDate(iso);
    return addDays(iso, -((d.getUTCDay() + 6) % 7));
  }
  function buildShift(f, breakList, running) {
    if (!f.sDate.value || !f.sTime.value) return 'Add the day and time you started.';
    const start = `${f.sDate.value}T${f.sTime.value}`;
    let end = null;
    if (f.eTime.value) {
      end = `${f.eDate.value || f.sDate.value}T${f.eTime.value}`;
    } else if (!running) {
      return 'Add the time you finished.';
    }
    const breaks = [];
    for (const row of breakList.children) {
      const [a, b] = row._get();
      if (!a && !b) continue;
      if (!a || !b) return 'Add both times for each break, or remove it.';
      let bDay = f.sDate.value;
      if (a < f.sTime.value) bDay = addDays(bDay, 1);         // after midnight
      const bEndDay = b < a ? addDays(bDay, 1) : bDay;
      breaks.push({ start: `${bDay}T${a}`, end: `${bEndDay}T${b}` });
    }
    const note = f.note.value.trim();
    if (!note) return 'Add a short note to say what happened, like “Forgot to clock out”.';
    return { start, end, breaks, note };
  }
  function confirmDelete(sheet, shift) {
    sheet.replaceChildren(
      el('div', null,
        el('h2', { id: 'ed-title', text: 'Delete this shift?' }),
        el('p', { class: 'sub', text: `${dayName(shift.date, 'long')}, ${timeOf(shift.startLocal)} – ${shift.running ? 'now' : timeOf(shift.endLocal)}. This can’t be undone.` })),
      el('div', { class: 'row-end' },
        el('button', { class: 'btn', type: 'button', text: 'Keep it', onclick: closeSheet }),
        el('button', { class: 'btn danger', type: 'button', text: 'Delete shift', onclick: async (e) => {
          const btn = e.currentTarget;
          btn.disabled = true;
          try {
            await api('DELETE', `/shifts/${shift.id}`);
            closeSheet();
            toast('Shift deleted.');
            const st = await api('GET', '/clock').catch(() => null);
            if (st) takeStatus(st);
            await loadWeek(state.weekStart).catch(() => {});
            render();
          } catch (ex) {
            if (ex.status !== 401) { toast(ex.message); btn.disabled = false; }
          }
        } })));
    sheet.querySelector('button').focus();
  }

  function openAccount(returnFocus) {
    openSheet('acc-title', (sheet) => {
      const show = () => sheet.replaceChildren(
        el('h2', { id: 'acc-title', text: 'Your account' }),
        el('div', { class: 'who' }, el('b', { text: state.user.name }), el('span', { text: state.user.email })),
        el('p', { class: 'fine', text: 'Only you can see your hours.' }),
        el('button', { class: 'btn', type: 'button', text: 'Sign out', onclick: signOut }),
        el('button', { class: 'btn quiet red', type: 'button', text: 'Delete account', onclick: confirm }),
        el('button', { class: 'btn quiet', type: 'button', text: 'Close', onclick: closeSheet }));
      const confirm = () => {
        sheet.replaceChildren(
          el('h2', { id: 'acc-title', text: 'Delete your account?' }),
          el('p', { text: 'This deletes your account and every shift you’ve logged. It can’t be undone. Download your hours first if you need them.' }),
          el('div', { class: 'row-end' },
            el('button', { class: 'btn', type: 'button', text: 'Keep my account', onclick: show }),
            el('button', { class: 'btn danger', type: 'button', text: 'Delete everything', onclick: async (e) => {
              const btn = e.currentTarget;
              btn.disabled = true;
              try {
                await api('DELETE', '/me');
                clearSession();
                render();
                toast('Your account and hours are deleted.');
              } catch (ex) {
                if (ex.status !== 401) { toast(ex.message); btn.disabled = false; }
              }
            } })));
        sheet.querySelector('button').focus();
      };
      show();
    }, returnFocus);
  }
  async function signOut() {
    try { await api('POST', '/auth/logout'); } catch {}
    if (window.google && window.google.accounts && window.google.accounts.id) window.google.accounts.id.disableAutoSelect();
    clearSession();
    render();
    toast('Signed out.');
  }

  // Coming back to the tab (or another device clocking out) refreshes the clock.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.view === 'home' && !state.busy && !sheetRoot.firstChild) loadHome();
  });

  if (state.token) loadHome(); else { state.view = 'signin'; render(); }
})();
