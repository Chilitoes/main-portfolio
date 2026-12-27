(() => {
  'use strict';

  const IS_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const API = IS_LOCAL ? '/board-api' : 'https://alston-b550mh.tail8c7cb3.ts.net/board-api';
  const TOKEN_KEY = 'board_session_token';
  const POLL_MS = 15000;
  const PALETTE = ['gold', 'rust', 'sky', 'sage', 'lilac', 'rose', 'sand', 'slate'];
  const ROLE_LABEL = { editor: 'Can edit', viewer: 'Can only view' };
  const JOIN_NOTE = 'They’ll see this board when they sign in with Google using this email.';
  // Starter layouts for "New board": list names only (the server has the same allow-list).
  const TEMPLATES = [
    { id: 'blank', name: 'Blank', lists: ['To do', 'Doing', 'Done'] },
    { id: 'trip', name: 'Trip', lists: ['Ideas', 'Booked', 'Packed'] },
    { id: 'move', name: 'Moving house', lists: ['To sort', 'Packing', 'Done'] },
    { id: 'event', name: 'Event', lists: ['Ideas', 'To do', 'Done'] },
    { id: 'chores', name: 'Weekly chores', lists: ['This week', 'Doing', 'Done'] },
  ];

  const state = {
    config: null,
    user: null,
    token: localStorage.getItem(TOKEN_KEY) || null,
    view: 'loading', // loading | signin | boards | board | error
    boards: { own: [], shared: [] },
    boardId: null,
    board: null,     // { id, name, rev, role, ownerId, ownerName, updatedAt }
    columns: [],
    cards: [],
    people: [],
    activeColIdx: 0,
    addingCardColId: null,
    addingCol: false,
    renamingColId: null,
    overlay: null,   // { type, ... }
    menu: null,      // { x, y, items }
    lastSync: 0,
    minRev: 0,       // rev of our newest write on this board: older poll answers are dropped
    loadErr: '',
    authErr: '',
    googleReady: null,
  };

  const appRoot = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  let mainEl = null;
  let overlayEl = null;
  let menuEl = null;
  let pollTimer = null;
  let toastTimer = null;
  let drag = null;
  let suppressClick = false;
  let pendingSync = false;
  let writesInFlight = 0;
  let writeSeq = 0;

  // ── DOM helpers (zero innerHTML anywhere) ───────────────────────────────────

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = String(v);
        else if (k === 'style' && typeof v === 'object') {
          for (const [sk, sv] of Object.entries(v)) {
            if (sk.startsWith('--')) node.style.setProperty(sk, String(sv));
            else node.style[sk] = sv;
          }
        }
        else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
        else if (k === 'dataset' && typeof v === 'object') {
          for (const [dk, dv] of Object.entries(v)) {
            if (dv !== null && dv !== undefined) node.dataset[dk] = String(dv);
          }
        } else if (v === true) node.setAttribute(k, '');
        else node.setAttribute(k, String(v));
      }
    }
    for (const ch of children.flat()) {
      if (ch === null || ch === undefined || ch === false) continue;
      node.append(ch instanceof Node ? ch : document.createTextNode(String(ch)));
    }
    return node;
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function initials(name) {
    const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function avatarColor(userId) {
    if (!userId) return 'av-pend';
    if (state.user && userId === state.user.id) return 'av-0';
    return 'av-' + (Math.abs(Number(userId)) % 6);
  }

  function avatarEl(person, extraTitle) {
    const name = person?.name || person?.email || '?';
    const cls = 'av ' + (person?.pending ? 'av-pend' : avatarColor(person?.userId ?? person?.id));
    const txt = person?.pending ? '?' : initials(name);
    return el('span', { class: cls, title: extraTitle || name, 'aria-hidden': 'true', text: txt });
  }

  function formatRelTime(unixSec) {
    if (!unixSec) return '';
    const diff = Math.max(0, Math.floor(Date.now() / 1000) - unixSec);
    if (diff < 60) return 'just now';
    if (diff < 3600) return Math.floor(diff / 60) + ' min ago';
    if (diff < 7200) return '1 hour ago';
    if (diff < 86400) return Math.floor(diff / 3600) + ' hours ago';
    if (diff < 172800) return 'yesterday';
    if (diff < 86400 * 30) return Math.floor(diff / 86400) + ' days ago';
    return new Date(unixSec * 1000).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function dueInfo(iso) {
    if (!iso) return null;
    const parts = iso.split('-').map(Number);
    if (parts.length !== 3) return { label: iso, cls: '' };
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((dt - today) / 86400000);
    // The browser's own date style (e.g. "Fri 12 Dec" or "Fri, Dec 12"), with the year only when it differs.
    const opts = { weekday: 'short', day: 'numeric', month: 'short' };
    if (dt.getFullYear() !== today.getFullYear()) opts.year = 'numeric';
    let label = dt.toLocaleDateString(undefined, opts);
    if (days === 0) label = 'Today';
    else if (days === 1) label = 'Tomorrow';
    else if (days === -1) label = 'Yesterday';
    if (days < 0) return { label, cls: 'late', title: 'Overdue: ' + label };
    if (days <= 1) return { label, cls: 'soon', title: 'Due ' + label.toLowerCase() };
    return { label, cls: '', title: 'Due ' + label };
  }

  function canEdit() {
    return Boolean(state.board && (state.board.role === 'owner' || state.board.role === 'editor'));
  }

  function isOwner() {
    return Boolean(state.board && state.board.role === 'owner');
  }

  function isPhoneViewport() {
    return window.innerWidth <= 700;
  }

  function shareUrl() {
    return IS_LOCAL ? location.origin + location.pathname : 'https://alstonshi.com/board';
  }

  // ── API client ──────────────────────────────────────────────────────────────

  async function api(method, path, body) {
    if (method === 'GET') return request(method, path, body);
    const boardId = state.board ? state.board.id : null;  // noteWrite ignores answers for a board no longer open
    writesInFlight += 1;
    writeSeq += 1;
    try {
      const data = await request(method, path, body);
      if (data && typeof data === 'object') Object.defineProperty(data, 'boardId', { value: boardId });
      return data;
    } finally {
      writesInFlight -= 1;
      if (!writesInFlight) setTimeout(flushSync, 0);
    }
  }

  async function request(method, path, body) {
    const headers = {};
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetch(API + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      const err = new Error(method === 'GET'
        ? 'Couldn’t reach Board. Check your connection and try again.'
        : 'Couldn’t save. Check your connection and try again.');
      err.network = true;
      throw err;
    }
    let data = null;
    try { data = await res.json(); } catch {}
    if (!res.ok) {
      if (res.status === 401 && !path.startsWith('/auth/')) {
        clearSession();
        renderAll();
        toast('You’ve been signed out. Sign in again to carry on.');
      }
      const err = new Error(friendlyError(res.status, data && data.detail, method));
      err.status = res.status;
      throw err;
    }
    return data;
  }

  // Server messages are already plain sentences; these cover the cases that aren't.
  function friendlyError(status, detail, method) {
    if (status === 507) return 'Board is full right now, so nothing new can be added. You can still edit and tidy up.';
    if (status === 429) return 'That’s a lot at once. Wait a moment and try again.';
    if (status === 413) return 'That’s too long to save.';
    if (status >= 500) return 'Something went wrong on our side. Try again in a moment.';
    if (typeof detail === 'string' && detail) return detail;
    if (status === 422) return 'Something there didn’t look right. Check it and try again.';
    return method === 'GET' ? 'Couldn’t load that. Try again.' : 'Couldn’t save. Try again.';
  }

  function setSession(user, token) {
    state.user = { id: user.id, name: user.name, email: user.email };
    if (token) {
      state.token = token;
      localStorage.setItem(TOKEN_KEY, token);
    }
  }

  function clearSession() {
    state.user = null;
    state.token = null;
    state.board = null;
    state.boardId = null;
    state.columns = [];
    state.cards = [];
    state.people = [];
    state.overlay = null;
    state.menu = null;
    state.view = 'signin';
    localStorage.removeItem(TOKEN_KEY);
    stopPolling();
  }

  // Every write answers with the board's new rev. If it is exactly one past ours, only our own
  // change happened and the local copy is current; otherwise someone else wrote too, so fetch.
  // Poll answers older than our newest write are dropped (see pollBoard).
  function noteWrite(res) {
    if (!res || typeof res !== 'object' || !('rev' in res)) return res;
    const { rev, ...rest } = res;
    if (state.board && res.boardId === state.board.id && Number.isFinite(rev)) {
      state.minRev = Math.max(state.minRev, rev);
      if (rev === state.board.rev + 1) state.board.rev = rev;
      else if (rev > state.board.rev) pendingSync = true;
    }
    return rest;
  }

  // Typing a new card, a new column or a column name: a re-render would wipe the draft.
  function drafting() {
    return state.addingCardColId !== null || state.addingCol || state.renamingColId !== null;
  }

  // Runs a poll that was held back (drag, draft or write in progress) once nothing blocks it.
  function flushSync() {
    if (!pendingSync || writesInFlight || drafting() || (drag && drag.started)) return;
    if (state.view !== 'board') { pendingSync = false; return; }
    pendingSync = false;
    pollBoard(true);
  }

  // Disables a form while its request runs, so Enter twice or a double tap posts once.
  async function busy(form, fn) {
    if (form.dataset.busy) return;
    form.dataset.busy = '1';
    const ctrls = [...form.querySelectorAll('button, input, select, textarea')].filter(c => !c.disabled && !c.readOnly);
    for (const c of ctrls) {
      if (c.tagName === 'BUTTON' || c.tagName === 'SELECT') c.disabled = true;
      else c.readOnly = true;
    }
    try {
      await fn();
    } finally {
      delete form.dataset.busy;
      for (const c of ctrls) { c.disabled = false; c.readOnly = false; }
    }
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
        s.onerror = () => {
          state.googleReady = null;
          reject(new Error('Couldn’t load Google sign-in. Check your connection and reload the page.'));
        };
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
      await routeFromHash();
    } catch (e) {
      state.authErr = e.message || 'Sign-in didn’t work. Try again.';
      renderMain();
    }
  }

  async function mountGoogleButton(slotEl) {
    try {
      const cfg = await ensureConfig();
      if (!cfg.googleClientId) {
        state.authErr = 'Google sign-in isn’t available right now. Try again later.';
        renderMain();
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
        theme: 'filled_black',
        size: 'large',
        text: 'signin_with',
        shape: 'rectangular',
        width: Math.min(300, Math.max(220, slotEl.clientWidth || 300)),
      });
    } catch (e) {
      if (!slotEl.isConnected) return;
      state.authErr = e.network
        ? 'Couldn’t reach Board. Check your connection and reload the page.'
        : (e.message || 'Google sign-in isn’t available right now.');
      const errNode = mainEl && mainEl.querySelector('.auth-err');
      if (errNode) errNode.textContent = state.authErr;
    }
  }

  // ── Routing & Data Loading ──────────────────────────────────────────────────

  function parseHash() {
    const m = location.hash.match(/^#\/board\/(\d+)$/);
    return m ? Number(m[1]) : null;
  }

  function navigateToBoards() {
    state.overlay = null;
    state.menu = null;
    if (location.hash && location.hash !== '#/') {
      history.pushState(null, '', '#/');
    }
    loadBoards();
  }

  function navigateToBoard(id) {
    state.overlay = null;
    state.menu = null;
    const target = '#/board/' + id;
    if (location.hash !== target) history.pushState(null, '', target);
    loadBoard(id);
  }

  async function routeFromHash() {
    const bid = parseHash();
    if (bid) await loadBoard(bid);
    else await loadBoards();
  }

  async function loadBoards() {
    stopPolling();
    state.board = null;
    state.boardId = null;
    state.minRev = 0;
    state.addingCardColId = null;
    state.addingCol = false;
    state.renamingColId = null;
    try {
      const data = await api('GET', '/boards');
      state.boards = data;
      state.view = 'boards';
      state.lastSync = Date.now();
      renderAll();
    } catch (e) {
      if (!state.token) return;
      if (state.view === 'loading' || state.view === 'error') { showLoadError(e); renderAll(); }
      else toast(e.message);
    }
  }

  function applyBoardPayload(data) {
    state.board = data.board;
    state.boardId = data.board.id;
    state.columns = data.columns;
    state.cards = data.cards;
    state.people = data.people;
    if (state.activeColIdx >= state.columns.length) {
      state.activeColIdx = Math.max(0, state.columns.length - 1);
    }
  }

  async function loadBoard(id) {
    state.addingCardColId = null;
    state.addingCol = false;
    state.renamingColId = null;
    try {
      const data = await api('GET', `/boards/${id}`);
      state.minRev = 0;
      applyBoardPayload(data);
      state.view = 'board';
      state.activeColIdx = 0;
      state.lastSync = Date.now();
      renderAll();
      startPolling();
    } catch (e) {
      if (e.status === 404) {
        toast('That board isn’t available. It may have been deleted, or you were taken off it.');
        history.replaceState(null, '', '#/');
        await loadBoards();
      } else if (state.token) {
        if (state.view === 'loading' || state.view === 'error') { showLoadError(e); renderAll(); }
        else toast(e.message);
      }
    }
  }

  async function pollBoard(force) {
    if (!state.token || document.visibilityState !== 'visible') return;
    if (state.view === 'board' && ((drag && drag.started) || drafting() || writesInFlight)) {
      pendingSync = true;
      return;
    }
    if (!force && Date.now() - state.lastSync < 3000) return;
    if (state.view === 'board' && state.board) {
      state.lastSync = Date.now();
      const boardId = state.board.id;
      const seq = writeSeq;
      try {
        const data = await api('GET', `/boards/${boardId}?since=${state.board.rev}`);
        if (!state.board || state.board.id !== boardId) return;
        // A write started while this poll was out, or the user started a drag or a draft:
        // the answer may predate it. Drop it and poll again once things settle.
        if (writeSeq !== seq || writesInFlight || drafting() || (drag && drag.started)) {
          pendingSync = true;
          flushSync();
          return;
        }
        if (data.unchanged) {
          if (data.role && data.role !== state.board.role) {
            state.board.role = data.role;
            renderMain();
          }
          return;
        }
        if (data.board.rev < Math.max(state.minRev, state.board.rev)) return;
        applyBoardPayload(data);
        renderMain();
        // Refresh open card detail only if user isn't actively typing in it
        if (state.overlay && state.overlay.type === 'card') {
          const active = document.activeElement;
          const typing = active && overlayEl.contains(active) &&
            (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');
          if (!typing) {
            if (!state.cards.some(c => c.id === state.overlay.cardId)) {
              closeOverlay();
              toast('Someone deleted that card.');
            } else {
              renderOverlay();
            }
          }
        }
      } catch (e) {
        if (e.status === 404) {
          closeOverlay();
          toast('You’re no longer on this board.');
          history.replaceState(null, '', '#/');
          loadBoards();
        }
      }
    } else if (state.view === 'boards' && force) {
      state.lastSync = Date.now();
      try {
        state.boards = await api('GET', '/boards');
        renderMain();
      } catch {}
    }
  }

  function startPolling() {
    stopPolling();
    pollTimer = setInterval(() => pollBoard(false), POLL_MS);
  }

  function stopPolling() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }

  // ── Popup Menu ──────────────────────────────────────────────────────────────

  function openMenu(anchorRect, items) {
    state.menu = { rect: anchorRect, items };
    renderMenu();
  }

  function closeMenu() {
    if (!state.menu) return;
    state.menu = null;
    if (menuEl) menuEl.replaceChildren();
  }

  function renderMenu() {
    if (!menuEl) return;
    menuEl.replaceChildren();
    if (!state.menu) return;
    const pop = el('div', { class: 'menu-pop', role: 'menu' });
    for (const it of state.menu.items) {
      if (it.sep) { pop.append(el('hr')); continue; }
      const btn = el('button', {
        type: 'button',
        role: 'menuitem',
        class: it.danger ? 'danger' : '',
        disabled: Boolean(it.disabled),
        text: it.label,
        onclick: (e) => {
          e.stopPropagation();
          closeMenu();
          it.action();
        },
      });
      pop.append(btn);
    }
    menuEl.append(pop);
    const r = state.menu.rect;
    const pr = pop.getBoundingClientRect();
    let left = Math.min(r.right - pr.width, window.innerWidth - pr.width - 10);
    left = Math.max(10, left);
    let top = r.bottom + 6;
    if (top + pr.height > window.innerHeight - 10) {
      top = Math.max(10, r.top - pr.height - 6);
    }
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    const first = pop.querySelector('button:not(:disabled)');
    if (first) first.focus();
  }

  // ── Overlays ────────────────────────────────────────────────────────────────

  function openOverlay(spec) {
    closeMenu();
    state.overlay = spec;
    renderOverlay();
  }

  function closeOverlay() {
    state.overlay = null;
    renderOverlay();
  }

  // ── Top Bar ─────────────────────────────────────────────────────────────────

  function renderTopBar() {
    const brandBtn = el('button', {
      type: 'button',
      class: 'brand',
      onclick: () => navigateToBoards(),
      'aria-label': 'Board home',
    },
      el('span', { class: 'mk', 'aria-hidden': 'true' }),
      el('b', { text: 'Board' }),
      el('small', { text: 'alstonshi.com' }),
    );

    const crumb = state.view === 'board' && state.board
      ? el('nav', { class: 'crumb', 'aria-label': 'Breadcrumb' },
          el('span', { text: '/' }),
          el('button', { type: 'button', text: 'My boards', onclick: () => navigateToBoards() }),
          el('span', { text: '/' }),
          el('span', { class: 'cur', text: state.board.name }),
        )
      : null;

    const meBtn = el('button', {
      type: 'button',
      class: 'me',
      'aria-label': 'Account menu',
      onclick: () => openOverlay({ type: 'account', confirmDelete: false }),
    },
      avatarEl(state.user, state.user.name),
      el('span', { class: 'me-name', text: state.user.name }),
    );

    return el('header', { class: 'top' }, brandBtn, crumb, el('div', { class: 'sp' }), meBtn);
  }

  // ── Sign-In View ────────────────────────────────────────────────────────────

  function renderSignIn() {
    const gSlot = el('div', { class: 'gslot', id: 'gBtnSlot' },
      el('span', { class: 'fine', text: 'Loading Google sign-in…' }),
    );
    const errEl = el('p', { class: 'auth-err', role: 'alert', text: state.authErr });

    const copy = el('section', { class: 'si-copy' },
      el('div', { class: 'brand' },
        el('span', { class: 'mk', 'aria-hidden': 'true' }),
        el('b', { text: 'Board' }),
        el('small', { text: 'alstonshi.com' }),
      ),
      el('h1', null, 'Plan anything, ', el('em', { text: 'together' }), '.'),
      el('p', {
        class: 'lede',
        text: 'Trips, moves, chores, projects. Put each thing to do on a card, sort the cards into lists, and share the board with the people helping you.',
      }),
      gSlot,
      errEl,
      el('p', {
        class: 'fine',
        text: 'Your boards are private. Only people you invite can see them.',
      }),
    );

    // Abstract geometric film-strip preview (no fake project/user data)
    const artCols = [
      { title: 'To do', frames: [['w1', 'w3'], ['w4', 'w5']] },
      { title: 'Doing', frames: [['w2', 'w1'], ['w5', 'w3']] },
      { title: 'Done', frames: [['w4', 'w2']] },
    ];
    const sheetGrid = el('div', { class: 'sheetgrid', 'aria-hidden': 'true' },
      artCols.map(c => el('div', { class: 'sg-col' },
        el('em', { text: c.title }),
        c.frames.map(([wa, wb]) => el('div', { class: 'fr' },
          el('i', { class: wa }),
          el('i', { class: wb }),
        )),
      )),
    );
    const art = el('aside', { class: 'si-art', 'aria-hidden': 'true' }, sheetGrid);

    queueMicrotask(() => mountGoogleButton(gSlot));
    return el('main', { class: 'signin' }, copy, art);
  }

  // ── My Boards View ──────────────────────────────────────────────────────────

  function renderBoardTile(b, idx, isOwn) {
    const mini = el('div', { class: 'tmini', 'aria-hidden': 'true' },
      (b.columnCounts || []).map((n, ci) => {
        const h = Math.min(34, Math.max(4, n * 6));
        const cls = ci === 1 ? 'alt' : ci === 2 ? 'done' : '';
        return el('i', { class: cls, style: { height: h + 'px' } });
      }),
    );

    const avs = el('div', { class: 'avs' },
      (b.people || []).slice(0, 4).map(p => avatarEl(p, `${p.name} (${p.role})`)),
    );

    const menuBtn = el('button', {
      type: 'button',
      class: 'icon',
      'aria-label': `Board options for ${b.name}`,
      text: '⋯',
      onclick: (e) => {
        e.stopPropagation();
        const rect = e.currentTarget.getBoundingClientRect();
        if (isOwn) {
          openMenu(rect, [
            { label: 'Rename board', action: () => openOverlay({ type: 'renameBoard', board: b }) },
            { sep: true },
            { label: 'Delete board', danger: true, action: () => openOverlay({ type: 'deleteBoard', board: b }) },
          ]);
        } else {
          openMenu(rect, [
            { label: 'Leave board', danger: true, action: () => openOverlay({ type: 'leaveBoard', board: b }) },
          ]);
        }
      },
    });

    const cardWord = b.cardCount === 1 ? '1 card' : `${b.cardCount} cards`;
    const meta = el('div', { class: 'tmeta' },
      el('span', { class: 'tcards', text: cardWord }),
      !isOwn ? el('span', { class: 'trole', text: `Shared by ${b.ownerName} · ${b.role === 'viewer' ? 'you can view' : 'you can edit'}` }) : null,
      el('span', { class: 'tupd', text: 'Changed ' + formatRelTime(b.updatedAt) }),
    );

    return el('article', { class: 'tile' },
      el('div', { class: 'tile-top' }, menuBtn),
      el('button', {
        type: 'button',
        class: 'tile-open',
        onclick: () => navigateToBoard(b.id),
      },
        el('h3', { class: 'tname', text: b.name }),
        mini,
        el('div', { class: 'tfoot' }, meta, avs),
      ),
    );
  }

  function renderBoardsView() {
    const own = state.boards.own || [];
    const shared = state.boards.shared || [];
    const header = el('div', { class: 'bh' },
      el('h1', { text: 'My boards' }),
      el('button', {
        type: 'button',
        class: 'primary',
        text: '+ New board',
        onclick: () => openOverlay({ type: 'createBoard' }),
      }),
    );

    const children = [header, renderHint()];

    if (!own.length && !shared.length) {
      children.push(
        el('section', { class: 'empty-box' },
          el('h2', { text: 'Start your first board' }),
          el('p', { text: 'Make one for a trip, a move, the weekly chores, or anything else you’re planning. Boards people share with you will show up here too.' }),
          el('button', {
            type: 'button',
            class: 'primary',
            text: '+ New board',
            onclick: () => openOverlay({ type: 'createBoard' }),
          }),
        ),
      );
    } else {
      children.push(
        el('h2', { class: 'sec' }, 'Your boards ', el('span', { text: String(own.length) })),
      );
      if (own.length) {
        children.push(el('div', { class: 'grid' }, own.map((b, i) => renderBoardTile(b, i, true))));
      } else {
        children.push(el('p', { class: 'sub-note', text: 'You haven’t created a board yet.' }));
      }

      children.push(
        el('h2', { class: 'sec' }, 'Shared with me ', el('span', { text: String(shared.length) })),
      );
      if (shared.length) {
        children.push(el('div', { class: 'grid' }, shared.map((b, i) => renderBoardTile(b, i, false))));
      } else {
        children.push(el('p', { class: 'sub-note', text: 'Boards people share with you will show up here.' }));
      }
    }

    return el('div', { style: { display: 'flex', flexDirection: 'column', flex: '1' } },
      renderTopBar(),
      el('main', { class: 'boards' }, children),
    );
  }

  // ── First-run hint ──────────────────────────────────────────────────────────
  // Three steps for someone who has never used a board like this. Dismissed once, it stays
  // dismissed on this device.

  const HINT_KEY = 'board_hint_dismissed';

  function renderHint() {
    let dismissed = false;
    try { dismissed = localStorage.getItem(HINT_KEY) === '1'; } catch {}
    if (dismissed) return null;
    const touch = isPhoneViewport() || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const steps = [
      ['Add a list', 'Lists are the stages, like To do, Doing and Done. Use + Add list to make your own.'],
      ['Add a card', 'A card is one thing to do. Tap + Add card under a list and type what needs doing.'],
      ['Move it along', touch
        ? 'When something moves on, hold the card and drag it to a list below.'
        : 'When something moves on, drag the card to another list.'],
    ];
    return el('section', { class: 'hint', 'aria-label': 'How Board works' },
      el('div', { class: 'hint-head' },
        el('h2', { text: 'How Board works' }),
        el('button', {
          type: 'button',
          class: 'ghost sm',
          text: 'Got it',
          onclick: (e) => {
            try { localStorage.setItem(HINT_KEY, '1'); } catch {}
            e.currentTarget.closest('.hint').remove();
          },
        }),
      ),
      el('ol', null, steps.map(([t, d], i) => el('li', null,
        el('span', { class: 'hint-n', 'aria-hidden': 'true', text: String(i + 1) }),
        el('div', null, el('b', { text: t }), el('p', { text: d })),
      ))),
    );
  }

  // ── Board View ──────────────────────────────────────────────────────────────

  function cardsInColumn(colId) {
    return state.cards.filter(c => c.columnId === colId);
  }

  function personById(uid) {
    return state.people.find(p => p.userId === uid) || null;
  }

  function renderCard(card) {
    const editable = canEdit();
    const assignee = card.assigneeId ? personById(card.assigneeId) : null;
    const due = dueInfo(card.due);
    const totalChk = card.checklist.length;
    const doneChk = card.checklist.filter(i => i.done).length;

    const menuBtn = editable
      ? el('button', {
          type: 'button',
          class: 'card-menu-btn',
          'aria-label': `Card menu for ${card.title}`,
          text: '⋯',
          onclick: (e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            openMenu(rect, [
              { label: 'Open card', action: () => openOverlay({ type: 'card', cardId: card.id }) },
              { label: 'Move to another list', action: () => openOverlay({ type: 'moveCard', cardId: card.id }) },
              { sep: true },
              { label: 'Delete card', danger: true, action: () => openOverlay({ type: 'deleteCard', card }) },
            ]);
          },
        })
      : null;

    const labelsEl = card.labels.length
      ? el('div', { class: 'lbls' },
          card.labels.map(lb => el('span', { class: 'lbl lbl-' + lb.color, text: lb.name })),
        )
      : null;

    const hasMeta = Boolean(due || totalChk || assignee);
    const metaEl = hasMeta
      ? el('div', { class: 'meta' },
          due ? el('span', { class: 'due ' + due.cls, title: due.title, text: due.label }) : null,
          totalChk
            ? el('span', { class: 'chk' + (doneChk === totalChk ? ' full' : ''), title: `${doneChk} of ${totalChk} done` },
                el('i', { style: { '--pct': Math.round((doneChk / totalChk) * 100) + '%' } }),
                el('span', { text: `${doneChk}/${totalChk}` }),
              )
            : null,
          assignee ? avatarEl(assignee, 'Assigned to ' + assignee.name) : null,
        )
      : null;

    const cardEl = el('article', {
      class: 'card' + (editable ? ' draggable' : ''),
      dataset: { cardId: card.id, colId: card.columnId },
    },
      menuBtn,
      el('button', {
        type: 'button',
        class: 'card-body',
        onclick: () => {
          if (suppressClick) { suppressClick = false; return; }
          openOverlay({ type: 'card', cardId: card.id });
        },
      },
        labelsEl,
        el('span', { class: 'title', text: card.title }),
        metaEl,
      ),
    );

    if (editable) {
      cardEl.addEventListener('pointerdown', (e) => onCardPointerDown(e, card, cardEl));
    }
    return cardEl;
  }

  function renderColumn(col, idx) {
    const editable = canEdit();
    const list = cardsInColumn(col.id);

    let titleNode;
    if (editable && state.renamingColId === col.id) {
      const inp = el('input', {
        type: 'text',
        class: 'col-rename-in',
        value: col.name,
        maxlength: 40,
        'aria-label': 'Rename list',
      });
      let committed = false;
      const commit = async () => {
        if (committed) return;
        committed = true;
        const val = inp.value.trim();
        state.renamingColId = null;
        if (!val || val === col.name) { renderMain(); return; }
        try {
          noteWrite(await api('PATCH', `/columns/${col.id}`, { name: val }));
          col.name = val;
          renderMain();
        } catch (e) {
          toast(e.message);
          renderMain();
        }
      };
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); commit(); }
        if (e.key === 'Escape') { committed = true; state.renamingColId = null; renderMain(); }
      });
      inp.addEventListener('blur', commit);
      queueMicrotask(() => { inp.focus(); inp.select(); });
      titleNode = inp;
    } else {
      titleNode = el('h3', {
        class: editable ? 'editable' : '',
        text: col.name,
        title: editable ? 'Click to rename this list' : col.name,
        onclick: editable ? () => { state.renamingColId = col.id; renderMain(); } : null,
      });
    }

    const colMenuBtn = editable
      ? el('button', {
          type: 'button',
          class: 'icon',
          'aria-label': `List options for ${col.name}`,
          text: '⋯',
          onclick: (e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            openMenu(rect, [
              { label: 'Rename list', action: () => { state.renamingColId = col.id; renderMain(); } },
              { label: 'Move list left', disabled: idx === 0, action: () => reorderColumn(col.id, idx - 1) },
              { label: 'Move list right', disabled: idx === state.columns.length - 1, action: () => reorderColumn(col.id, idx + 1) },
              { sep: true },
              { label: 'Delete list', danger: true, action: () => requestDeleteColumn(col) },
            ]);
          },
        })
      : null;

    const cardsBox = el('div', { class: 'cards', dataset: { colId: col.id } },
      list.length
        ? list.map(c => renderCard(c))
        : el('div', { class: 'col-empty', text: 'No cards yet' }),
    );

    let addSection = null;
    if (editable) {
      if (state.addingCardColId === col.id) {
        const inp = el('input', {
          type: 'text',
          placeholder: 'What needs doing?',
          maxlength: 200,
          'aria-label': 'New card title',
        });
        const submit = (ev) => {
          ev.preventDefault();
          const title = inp.value.trim();
          if (!title) return;
          return busy(ev.currentTarget, async () => {
            try {
              const card = noteWrite(await api('POST', `/boards/${state.board.id}/cards`, { columnId: col.id, title }));
              state.cards.push(card);
              state.addingCardColId = null;
              renderMain();
            } catch (e) { toast(e.message); }
          });
        };
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') { state.addingCardColId = null; renderMain(); }
        });
        queueMicrotask(() => inp.focus());
        addSection = el('form', { class: 'add-form', onsubmit: submit },
          inp,
          el('div', { class: 'row' },
            el('button', { type: 'submit', class: 'primary sm', text: 'Add card' }),
            el('button', { type: 'button', class: 'ghost sm', text: 'Cancel', onclick: () => { state.addingCardColId = null; renderMain(); } }),
          ),
        );
      } else {
        addSection = el('button', {
          type: 'button',
          class: 'add',
          text: '+ Add card',
          onclick: () => { state.addingCardColId = col.id; renderMain(); },
        });
      }
    }

    return el('section', { class: 'col', dataset: { colId: col.id, colIdx: idx } },
      el('header', null,
        titleNode,
        el('span', { class: 'count', text: String(list.length) }),
        el('div', { class: 'sp' }),
        colMenuBtn,
      ),
      cardsBox,
      addSection,
    );
  }

  function renderBoardView() {
    const b = state.board;
    const editable = canEdit();
    const owner = isOwner();

    const roleBadge = b.role !== 'owner'
      ? el('span', { class: 'roletag ' + b.role, text: b.role === 'viewer' ? 'You can view' : 'You can edit' })
      : null;

    const peopleAvs = el('div', { class: 'people' },
      state.people.slice(0, 6).map(p => avatarEl(p, `${p.name} (${p.role})`)),
    );

    const shareBtn = el('button', {
      type: 'button',
      class: 'ghost sharebtn',
      text: owner ? 'Invite people' : 'People',
      onclick: () => openShareModal(),
    });

    const boardMenuBtn = el('button', {
      type: 'button',
      class: 'icon',
      'aria-label': 'Board menu',
      text: '⋯',
      onclick: (e) => {
        e.stopPropagation();
        const rect = e.currentTarget.getBoundingClientRect();
        if (owner) {
          openMenu(rect, [
            { label: 'Rename board', action: () => openOverlay({ type: 'renameBoard', board: b }) },
            { label: 'Invite people', action: () => openShareModal() },
            { sep: true },
            { label: 'Delete board', danger: true, action: () => openOverlay({ type: 'deleteBoard', board: b }) },
          ]);
        } else {
          openMenu(rect, [
            { label: 'People on this board', action: () => openShareModal() },
            { sep: true },
            { label: 'Leave board', danger: true, action: () => openOverlay({ type: 'leaveBoard', board: b }) },
          ]);
        }
      },
    });

    const bhead = el('div', { class: 'bhead' },
      el('div', { class: 'bt' },
        el('h1', { text: b.name }),
        roleBadge,
      ),
      el('div', { class: 'bhead-acts' },
        peopleAvs,
        shareBtn,
        boardMenuBtn,
      ),
    );

    // Columns strip
    let addColWrap = null;
    if (editable) {
      if (state.addingCol) {
        const inp = el('input', {
          type: 'text',
          placeholder: 'List name, e.g. Waiting',
          maxlength: 40,
          'aria-label': 'New list name',
        });
        const submit = (ev) => {
          ev.preventDefault();
          const name = inp.value.trim();
          if (!name) return;
          return busy(ev.currentTarget, async () => {
            try {
              const col = noteWrite(await api('POST', `/boards/${b.id}/columns`, { name }));
              state.columns.push(col);
              state.addingCol = false;
              renderMain();
            } catch (e) { toast(e.message); }
          });
        };
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') { state.addingCol = false; renderMain(); }
        });
        queueMicrotask(() => inp.focus());
        addColWrap = el('div', { class: 'addcol-wrap' },
          el('form', { class: 'addcol-form', onsubmit: submit },
            inp,
            el('div', { class: 'row', style: { display: 'flex', gap: '8px' } },
              el('button', { type: 'submit', class: 'primary sm', text: 'Add' }),
              el('button', { type: 'button', class: 'ghost sm', text: 'Cancel', onclick: () => { state.addingCol = false; renderMain(); } }),
            ),
          ),
        );
      } else {
        addColWrap = el('div', { class: 'addcol-wrap' },
          el('button', {
            type: 'button',
            class: 'addcol',
            text: '+ Add list',
            onclick: () => { state.addingCol = true; renderMain(); },
          }),
        );
      }
    }

    const colsEl = el('div', { class: 'cols', id: 'colsStrip' },
      state.columns.map((col, idx) => renderColumn(col, idx)),
      addColWrap,
    );

    // Track active column on phone horizontal scroll
    let scrollRaf = null;
    colsEl.addEventListener('scroll', () => {
      if (!isPhoneViewport() || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const idx = detectVisibleColIdx(colsEl);
        if (idx !== state.activeColIdx) {
          state.activeColIdx = idx;
          syncColTabs();
        }
      });
    }, { passive: true });

    // Look B floating bottom column tab bar (visible on phone)
    const tabsEl = state.columns.length
      ? el('nav', { class: 'coltabs', id: 'colTabs', 'aria-label': 'Lists' },
          state.columns.map((col, idx) => el('button', {
            type: 'button',
            class: idx === state.activeColIdx ? 'on' : '',
            dataset: { colId: col.id, colIdx: idx },
            onclick: () => scrollToColumn(idx, true),
          },
            el('span', { text: col.name }),
            el('b', { text: String(cardsInColumn(col.id).length) }),
          )),
        )
      : null;

    const edgeL = el('div', { class: 'edge edge-l', id: 'edgeL', 'aria-hidden': 'true', text: 'Back' });
    const edgeR = el('div', { class: 'edge edge-r', id: 'edgeR', 'aria-hidden': 'true', text: 'Next' });
    const dropHint = el('div', { class: 'drophint', id: 'dropHint', 'aria-hidden': 'true', text: 'Drop it on a list below' });

    const wrap = el('div', { class: 'board' },
      renderTopBar(),
      bhead,
      editable ? renderHint() : null,
      colsEl,
      tabsEl,
      edgeL,
      edgeR,
      dropHint,
    );

    // Restore horizontal scroll position on phone after re-render
    if (isPhoneViewport() && state.activeColIdx > 0) {
      queueMicrotask(() => scrollToColumn(state.activeColIdx, false));
    }

    return wrap;
  }

  function detectVisibleColIdx(colsEl) {
    const colNodes = [...colsEl.querySelectorAll('.col')];
    if (!colNodes.length) return 0;
    const center = colsEl.scrollLeft + colsEl.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    colNodes.forEach((n, i) => {
      const c = n.offsetLeft + n.offsetWidth / 2;
      const d = Math.abs(c - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  }

  function scrollToColumn(idx, smooth) {
    const colsEl = document.getElementById('colsStrip');
    if (!colsEl) return;
    const colNodes = colsEl.querySelectorAll('.col');
    const target = colNodes[idx];
    if (!target) return;
    state.activeColIdx = idx;
    colsEl.scrollTo({
      left: Math.max(0, target.offsetLeft - 16),
      behavior: smooth ? 'smooth' : 'auto',
    });
    syncColTabs();
  }

  function syncColTabs() {
    const tabs = document.querySelectorAll('#colTabs button');
    tabs.forEach((btn, i) => btn.classList.toggle('on', i === state.activeColIdx));
    const elL = document.getElementById('edgeL');
    const elR = document.getElementById('edgeR');
    if (elL) elL.classList.toggle('avail', state.activeColIdx > 0);
    if (elR) elR.classList.toggle('avail', state.activeColIdx < state.columns.length - 1);
  }

  // ── Column Operations ───────────────────────────────────────────────────────

  async function reorderColumn(colId, newIdx) {
    const cols = [...state.columns];
    const oldIdx = cols.findIndex(c => c.id === colId);
    if (oldIdx < 0 || newIdx < 0 || newIdx >= cols.length || oldIdx === newIdx) return;
    const [moved] = cols.splice(oldIdx, 1);
    cols.splice(newIdx, 0, moved);
    const afterId = newIdx === 0 ? null : cols[newIdx - 1].id;
    state.columns = cols;
    renderMain();
    try {
      noteWrite(await api('PATCH', `/columns/${colId}`, { afterId }));
    } catch (e) {
      toast(e.message);
      loadBoard(state.board.id);
    }
  }

  function requestDeleteColumn(col) {
    const count = cardsInColumn(col.id).length;
    if (count > 0) {
      openOverlay({ type: 'deleteColumn', col, count });
    } else {
      confirmDeleteColumn(col.id, false);
    }
  }

  async function confirmDeleteColumn(colId, withCards) {
    try {
      noteWrite(await api('DELETE', `/columns/${colId}` + (withCards ? '?cards=delete' : '')));
      state.columns = state.columns.filter(c => c.id !== colId);
      state.cards = state.cards.filter(c => c.columnId !== colId);
      closeOverlay();
      renderMain();
      toast('List deleted.');
    } catch (e) {
      toast(e.message);
    }
  }

  // ── Card Move (API + optimistic) ────────────────────────────────────────────

  async function moveCard(cardId, targetColId, afterId) {
    const card = state.cards.find(c => c.id === cardId);
    if (!card) return;
    const col = state.columns.find(c => c.id === targetColId);
    if (!col) return;

    // Optimistic reorder in state.cards
    const rest = state.cards.filter(c => c.id !== cardId);
    card.columnId = targetColId;
    if (afterId === null) {
      const firstIdx = rest.findIndex(c => c.columnId === targetColId);
      if (firstIdx >= 0) rest.splice(firstIdx, 0, card);
      else rest.push(card);
    } else {
      const anchorIdx = rest.findIndex(c => c.id === afterId);
      if (anchorIdx >= 0) rest.splice(anchorIdx + 1, 0, card);
      else rest.push(card);
    }
    state.cards = rest;
    renderMain();

    try {
      noteWrite(await api('PATCH', `/cards/${cardId}`, { columnId: targetColId, afterId }));
      toast(`Moved "${card.title}" to ${col.name}`);
    } catch (e) {
      toast(e.message);
      loadBoard(state.board.id);
    }
  }

  // ── Drag & Drop (Desktop pointer drag + Phone Look B hold-and-drag) ─────────

  function onCardPointerDown(e, card, cardEl) {
    if (e.button && e.button !== 0) return;
    if (e.target.closest('.card-menu-btn')) return;
    if (!canEdit() || state.overlay || state.menu) return;

    const phone = isPhoneViewport() || e.pointerType === 'touch';
    drag = {
      card,
      cardEl,
      pointerId: e.pointerId,
      phone,
      x0: e.clientX,
      y0: e.clientY,
      x: e.clientX,
      y: e.clientY,
      started: false,
      ghost: null,
      ox: 0,
      oy: 0,
      holdTimer: null,
      edgeTimer: null,
      edgeDir: 0,
      dropLine: null,
      target: null,
    };

    if (phone) {
      drag.holdTimer = setTimeout(() => {
        if (drag && !drag.started) startDrag(drag.x, drag.y);
      }, 320);
    }
  }

  function startDrag(x, y) {
    if (!drag || drag.started) return;
    drag.started = true;
    const r = drag.cardEl.getBoundingClientRect();
    drag.ox = x - r.left;
    drag.oy = y - r.top;

    const g = drag.cardEl.cloneNode(true);
    g.classList.add('ghost-card');
    g.style.width = r.width + 'px';
    g.style.left = r.left + 'px';
    g.style.top = r.top + 'px';
    document.body.appendChild(g);
    drag.ghost = g;

    drag.cardEl.classList.add('placeholder');
    document.body.classList.add('dragging');
    if (drag.phone) {
      document.body.classList.add('phone-dragging');
      syncColTabs();
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(12); } catch {}
    }
    updateDragTarget(x, y);
  }

  function clearDropLine() {
    if (drag && drag.dropLine) {
      drag.dropLine.remove();
      drag.dropLine = null;
    }
  }

  function clearEdgeFlip() {
    if (!drag) return;
    if (drag.edgeTimer) { clearTimeout(drag.edgeTimer); drag.edgeTimer = null; }
    drag.edgeDir = 0;
    const elL = document.getElementById('edgeL');
    const elR = document.getElementById('edgeR');
    if (elL) elL.classList.remove('hot');
    if (elR) elR.classList.remove('hot');
  }

  function scheduleEdgeFlip(dir) {
    if (!drag) return;
    if (drag.edgeDir === dir && drag.edgeTimer) return;
    clearEdgeFlip();
    const nextIdx = state.activeColIdx + dir;
    if (nextIdx < 0 || nextIdx >= state.columns.length) return;
    drag.edgeDir = dir;
    const edgeEl = document.getElementById(dir < 0 ? 'edgeL' : 'edgeR');
    if (edgeEl) edgeEl.classList.add('hot');
    drag.edgeTimer = setTimeout(() => {
      if (!drag || !drag.started) return;
      const targetIdx = state.activeColIdx + dir;
      if (targetIdx >= 0 && targetIdx < state.columns.length) {
        scrollToColumn(targetIdx, true);
        if (navigator.vibrate) { try { navigator.vibrate(8); } catch {} }
        setTimeout(() => { if (drag && drag.started) updateDragTarget(drag.x, drag.y); }, 320);
      }
      drag.edgeTimer = null;
      drag.edgeDir = 0;
      if (edgeEl) edgeEl.classList.remove('hot');
    }, 480);
  }

  function computeInsertSlot(colEl, clientY) {
    const cardsBox = colEl.querySelector('.cards');
    const siblings = [...cardsBox.querySelectorAll('.card')].filter(n => n !== drag.cardEl);
    let idx = siblings.findIndex(n => {
      const r = n.getBoundingClientRect();
      return clientY < r.top + r.height / 2;
    });
    if (idx < 0) idx = siblings.length;
    const afterId = idx === 0 ? null : Number(siblings[idx - 1].dataset.cardId);
    return { cardsBox, siblings, idx, afterId };
  }

  function updateDragTarget(clientX, clientY) {
    if (!drag || !drag.started) return;
    drag.ghost.style.left = (clientX - drag.ox) + 'px';
    drag.ghost.style.top = (clientY - drag.oy) + 'px';

    document.querySelectorAll('.col.over').forEach(n => n.classList.remove('over'));
    document.querySelectorAll('#colTabs button.target').forEach(n => n.classList.remove('target'));
    clearDropLine();

    const under = document.elementFromPoint(clientX, clientY);
    const tabBtn = drag.phone && under ? under.closest('#colTabs button[data-col-id]') : null;

    if (tabBtn) {
      clearEdgeFlip();
      tabBtn.classList.add('target');
      drag.ghost.classList.add('over-pill');
      drag.target = { colId: Number(tabBtn.dataset.colId), afterId: null, viaTab: true };
      const hint = document.getElementById('dropHint');
      if (hint) {
        const c = state.columns.find(x => x.id === drag.target.colId);
        hint.textContent = c ? `Let go to move it to ${c.name}` : 'Let go to move it';
      }
      return;
    }

    drag.ghost.classList.remove('over-pill');
    if (drag.phone) {
      const hint = document.getElementById('dropHint');
      if (hint) hint.textContent = 'Drop it on a list below';
      if (clientX < 44 && state.activeColIdx > 0) scheduleEdgeFlip(-1);
      else if (clientX > window.innerWidth - 44 && state.activeColIdx < state.columns.length - 1) scheduleEdgeFlip(1);
      else clearEdgeFlip();
    }

    const colEl = under ? under.closest('.col') : null;
    if (colEl) {
      colEl.classList.add('over');
      const colId = Number(colEl.dataset.colId);
      const { cardsBox, siblings, idx, afterId } = computeInsertSlot(colEl, clientY);
      const line = el('div', { class: 'drop-line' });
      if (siblings[idx]) cardsBox.insertBefore(line, siblings[idx]);
      else cardsBox.append(line);
      drag.dropLine = line;
      drag.target = { colId, afterId, viaTab: false };
    } else {
      drag.target = null;
    }
  }

  function finishDrag(commit) {
    if (!drag) return;
    const d = drag;
    drag = null;
    clearTimeout(d.holdTimer);
    if (d.edgeTimer) clearTimeout(d.edgeTimer);
    if (d.dropLine) d.dropLine.remove();
    if (d.ghost) d.ghost.remove();
    d.cardEl.classList.remove('placeholder');
    document.body.classList.remove('dragging', 'phone-dragging');
    document.querySelectorAll('.col.over').forEach(n => n.classList.remove('over'));
    document.querySelectorAll('#colTabs button.target').forEach(n => n.classList.remove('target'));
    const elL = document.getElementById('edgeL');
    const elR = document.getElementById('edgeR');
    if (elL) elL.classList.remove('hot');
    if (elR) elR.classList.remove('hot');

    if (d.started) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 120);
      if (commit && d.target) {
        moveCard(d.card.id, d.target.colId, d.target.afterId);
      }
      flushSync();
    }
  }

  document.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    drag.x = e.clientX;
    drag.y = e.clientY;
    const dist = Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0);
    if (!drag.started) {
      if (drag.phone) {
        if (dist > 10) {
          clearTimeout(drag.holdTimer);
          drag = null;
        }
      } else if (dist >= 6) {
        startDrag(e.clientX, e.clientY);
      }
      return;
    }
    e.preventDefault();
    updateDragTarget(e.clientX, e.clientY);
  }, { passive: false });

  // Once a hold-and-drag has started, the moving finger must not scroll the page: a touch
  // scroll would make the browser send pointercancel and end the drag. Before the 320 ms hold,
  // nothing is prevented, so a normal swipe still scrolls. (preventDefault on pointermove
  // can't stop a touch scroll; only a non-passive touchmove listener can.)
  document.addEventListener('touchmove', (e) => {
    if (drag && drag.started) e.preventDefault();
  }, { passive: false });

  document.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    finishDrag(true);
  });

  document.addEventListener('pointercancel', (e) => {
    if (!drag || e.pointerId !== drag.pointerId) return;
    finishDrag(false);
  });

  // ── Overlays: Card Detail ───────────────────────────────────────────────────

  function renderCardDetail(cardId) {
    const card = state.cards.find(c => c.id === cardId);
    if (!card) { closeOverlay(); return null; }
    const col = state.columns.find(c => c.id === card.columnId);
    const editable = canEdit();

    const header = el('div', { class: 'shead' },
      el('button', { type: 'button', class: 'back', 'aria-label': 'Back to board', text: '←', onclick: closeOverlay }),
      el('div', { class: 'crumbs' }, 'In ', el('b', { text: col ? col.name : '' })),
      el('div', { class: 'sp' }),
      el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
    );

    const titleIn = el('input', {
      type: 'text',
      class: 'detail-title',
      value: card.title,
      maxlength: 200,
      readonly: !editable,
      'aria-label': 'Card title',
    });
    if (editable) {
      const saveTitle = async () => {
        const val = titleIn.value.trim();
        if (!val) { titleIn.value = card.title; return; }
        if (val === card.title) return;
        try {
          const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { title: val }));
          Object.assign(card, updated);
          renderMain();
        } catch (e) { toast(e.message); titleIn.value = card.title; }
      };
      titleIn.addEventListener('blur', saveTitle);
      titleIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') titleIn.blur(); });
    }

    // Description
    let descBlock;
    if (editable) {
      // Notes save themselves: a moment after typing stops, and when you leave the box.
      const saveHint = el('span', { class: 'save-hint', role: 'status', text: '' });
      const descIn = el('textarea', {
        class: 'desc-in',
        maxlength: 5000,
        placeholder: 'Add notes: addresses, times, links, anything useful.',
        'aria-label': 'Notes',
      });
      descIn.value = card.description || '';
      let saveTimer = null;
      let saving = Promise.resolve();
      const saveDesc = () => {
        clearTimeout(saveTimer);
        saving = saving.then(async () => {
          const val = descIn.value.replace(/\r\n/g, '\n').trim();
          if (val === (card.description || '')) return;
          saveHint.textContent = 'Saving…';
          try {
            const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { description: val }));
            Object.assign(card, updated);
            saveHint.textContent = 'Saved';
            renderMain();
          } catch (e) { saveHint.textContent = 'Not saved yet'; toast(e.message); }
        });
        return saving;
      };
      descIn.addEventListener('input', () => {
        saveHint.textContent = '';
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveDesc, 900);
      });
      descIn.addEventListener('blur', saveDesc);
      descBlock = el('div', null, descIn, el('div', { class: 'desc-acts' }, saveHint));
    } else {
      descBlock = el('p', {
        class: 'desc-ro' + (card.description ? '' : ' empty'),
        text: card.description || 'No notes.',
      });
    }

    // Checklist
    const doneCount = card.checklist.filter(i => i.done).length;
    const totalCount = card.checklist.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    const chkList = el('ul', { class: 'checklist' },
      card.checklist.map((item, idx) => {
        const cb = el('input', {
          type: 'checkbox',
          checked: item.done,
          disabled: !editable,
          'aria-label': `Done: ${item.text}`,
          onchange: async () => {
            const next = cb.checked;
            item.done = next;
            renderMain();
            renderOverlay();
            try {
              noteWrite(await api('PATCH', `/checklist/${item.id}`, { done: next }));
            } catch (e) { item.done = !next; toast(e.message); renderMain(); renderOverlay(); }
          },
        });
        let textNode;
        if (editable) {
          const tin = el('input', {
            type: 'text',
            class: 'chk-text',
            value: item.text,
            maxlength: 200,
            'aria-label': 'Checklist item text',
          });
          const saveItem = async () => {
            const v = tin.value.trim();
            if (!v) { tin.value = item.text; return; }
            if (v === item.text) return;
            try {
              noteWrite(await api('PATCH', `/checklist/${item.id}`, { text: v }));
              item.text = v;
            } catch (e) { toast(e.message); tin.value = item.text; }
          };
          tin.addEventListener('blur', saveItem);
          tin.addEventListener('keydown', (e) => { if (e.key === 'Enter') tin.blur(); });
          textNode = tin;
        } else {
          textNode = el('span', { class: 'chk-text', text: item.text });
        }

        const delBtn = editable
          ? el('button', {
              type: 'button',
              class: 'icon',
              'aria-label': `Remove "${item.text}" from the checklist`,
              text: '×',
              onclick: async () => {
                try {
                  noteWrite(await api('DELETE', `/checklist/${item.id}`));
                  card.checklist = card.checklist.filter(x => x.id !== item.id);
                  renderMain();
                  renderOverlay();
                } catch (e) { toast(e.message); }
              },
            })
          : null;

        return el('li', { class: item.done ? 'done' : '' }, el('label', { class: 'chk-hit' }, cb), textNode, delBtn);
      }),
    );

    let chkAddForm = null;
    if (editable) {
      const inp = el('input', { type: 'text', placeholder: 'Add a step…', maxlength: 200, 'aria-label': 'New checklist step' });
      chkAddForm = el('form', {
        class: 'chk-add',
        onsubmit: (e) => {
          e.preventDefault();
          const text = inp.value.trim();
          if (!text) return;
          return busy(e.currentTarget, async () => {
            try {
              const created = noteWrite(await api('POST', `/cards/${card.id}/checklist`, { text }));
              card.checklist.push(created);
              renderMain();
              renderOverlay();
            } catch (err) { toast(err.message); }
          });
        },
      }, inp, el('button', { type: 'submit', class: 'ghost sm', text: 'Add' }));
    }

    const dmain = el('div', { class: 'dmain' },
      el('h5', { text: 'Notes' }),
      descBlock,
      el('h5', null, 'Checklist ', totalCount ? el('span', { text: `${doneCount} of ${totalCount} done` }) : null),
      totalCount ? el('div', { class: 'prog' }, el('i', { style: { '--pct': pct + '%' } })) : null,
      chkList,
      chkAddForm,
    );

    // Sidebar: Assignee (owner & editors ONLY — never viewers), Due date, Labels, Actions
    const assignablePeople = state.people.filter(p => p.role === 'owner' || p.role === 'editor');
    let assigneeField;
    if (editable) {
      const sel = el('select', { class: 'field-in', 'aria-label': 'Who’s doing this' },
        el('option', { value: '', text: 'Nobody yet', selected: card.assigneeId === null }),
        assignablePeople.map(p => el('option', {
          value: String(p.userId),
          text: state.user && p.userId === state.user.id ? `${p.name} (you)` : p.name,
          selected: card.assigneeId === p.userId,
        })),
      );
      sel.addEventListener('change', async () => {
        const nextId = sel.value ? Number(sel.value) : null;
        try {
          const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { assigneeId: nextId }));
          Object.assign(card, updated);
          renderMain();
        } catch (e) { toast(e.message); renderOverlay(); }
      });
      assigneeField = sel;
    } else {
      const p = card.assigneeId ? personById(card.assigneeId) : null;
      assigneeField = el('div', { class: 'field-in', text: p ? p.name : 'Nobody yet' });
    }

    let dueField;
    if (editable) {
      const clearBtn = el('button', {
        type: 'button',
        class: 'ghost sm',
        text: 'Remove date',
        hidden: !card.due,
        onclick: async () => {
          try {
            const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { due: null }));
            Object.assign(card, updated);
            din.value = '';
            clearBtn.hidden = true;
            renderMain();
            renderOverlay();
          } catch (e) { toast(e.message); }
        },
      });
      const din = el('input', {
        type: 'date',
        class: 'field-in',
        value: card.due || '',
        'aria-label': 'Due date',
        onchange: async () => {
          const val = din.value || null;
          try {
            const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { due: val }));
            Object.assign(card, updated);
            clearBtn.hidden = !card.due;
            renderMain();
            renderOverlay();
          } catch (e) { toast(e.message); din.value = card.due || ''; }
        },
      });
      const due = dueInfo(card.due);
      dueField = el('div', null,
        due ? el('p', { class: 'due-big ' + due.cls, text: due.cls === 'late' ? `${due.label} (overdue)` : due.label }) : null,
        el('div', { class: 'field-row' }, din, clearBtn),
      );
    } else {
      const due = dueInfo(card.due);
      dueField = el('div', { class: 'field-in due-ro ' + (due ? due.cls : ''), text: due ? (due.cls === 'late' ? `${due.label} (overdue)` : due.label) : 'No date' });
    }

    // Labels
    const chips = el('div', { class: 'lbl-chips' },
      card.labels.length
        ? card.labels.map(lb => el('span', { class: 'lbl-chip lbl-' + lb.color },
            el('span', { text: lb.name }),
            editable
              ? el('button', {
                  type: 'button',
                  'aria-label': `Remove tag ${lb.name}`,
                  text: '×',
                  onclick: async () => {
                    const next = card.labels.filter(x => x.name.toLowerCase() !== lb.name.toLowerCase());
                    try {
                      const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { labels: next }));
                      Object.assign(card, updated);
                      renderMain();
                      renderOverlay();
                    } catch (e) { toast(e.message); }
                  },
                })
              : null,
          ))
        : el('span', { class: 'sub-note', style: { marginTop: '0' }, text: 'No tags yet' }),
    );

    let labelEditor = null;
    if (editable && card.labels.length < 8) {
      let pickedColor = state.overlay.pickedColor || 'gold';
      const lin = el('input', { type: 'text', placeholder: 'Tag, e.g. Urgent', maxlength: 24, 'aria-label': 'Tag name' });
      const swatches = el('div', { class: 'swatches' },
        PALETTE.map(c => el('button', {
          type: 'button',
          class: 'swatch lbl-' + c + (c === pickedColor ? ' on' : ''),
          'aria-label': `Colour ${c}`,
          title: c,
          onclick: (ev) => {
            pickedColor = c;
            state.overlay.pickedColor = c;
            swatches.querySelectorAll('.swatch').forEach(s => s.classList.remove('on'));
            ev.currentTarget.classList.add('on');
          },
        })),
      );
      labelEditor = el('form', {
        class: 'lbl-editor',
        onsubmit: (e) => {
          e.preventDefault();
          const name = lin.value.trim();
          if (!name) return;
          const next = [...card.labels, { name, color: pickedColor }];
          return busy(e.currentTarget, async () => {
            try {
              const updated = noteWrite(await api('PATCH', `/cards/${card.id}`, { labels: next }));
              Object.assign(card, updated);
              renderMain();
              renderOverlay();
            } catch (err) { toast(err.message); }
          });
        },
      }, lin, swatches, el('button', { type: 'submit', class: 'ghost sm', text: 'Add tag' }));
    }

    const actions = editable
      ? el('div', { class: 'dact' },
          el('button', {
            type: 'button',
            class: 'ghost sm',
            text: 'Move to another list',
            onclick: () => openOverlay({ type: 'moveCard', cardId: card.id }),
          }),
          el('button', {
            type: 'button',
            class: 'danger-btn sm',
            text: 'Delete card',
            onclick: () => openOverlay({ type: 'deleteCard', card }),
          }),
        )
      : null;

    const dside = el('aside', { class: 'dside' },
      el('dl', null,
        el('div', null, el('dt', { text: 'Who’s doing this' }), el('dd', null, assigneeField)),
        el('div', null, el('dt', { text: 'Due' }), el('dd', null, dueField)),
        el('div', null, el('dt', { text: 'Colour tags' }), el('dd', null, chips, labelEditor)),
      ),
      actions,
    );

    return el('div', { class: 'overlay ov-detail' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet detail', role: 'dialog', 'aria-modal': 'true', 'aria-label': card.title },
        header,
        titleIn,
        el('div', { class: 'dgrid' }, dmain, dside),
      ),
    );
  }

  // ── Overlays: Move Card (keyboard-accessible) ───────────────────────────────

  function renderMoveCard(cardId) {
    const card = state.cards.find(c => c.id === cardId);
    if (!card) { closeOverlay(); return null; }

    let selectedColId = state.overlay.colId ?? card.columnId;
    let selectedPos = state.overlay.pos || 'top';

    const colOpts = state.columns.map(c => {
      const checked = c.id === selectedColId;
      const radio = el('input', {
        type: 'radio',
        name: 'moveCol',
        value: String(c.id),
        checked,
        onchange: () => {
          state.overlay.colId = c.id;
          renderOverlay();
        },
      });
      return el('label', { class: 'opt' + (checked ? ' checked' : '') },
        radio,
        el('span', { text: c.name }),
        c.id === card.columnId ? el('small', { text: 'It’s here now' }) : null,
      );
    });

    const posSeg = el('fieldset', { class: 'seg' },
      el('legend', { text: 'Where in the list?' }),
      ['top', 'bottom'].map(p => {
        const checked = selectedPos === p;
        return el('label', { class: checked ? 'checked' : '' },
          el('input', {
            type: 'radio',
            name: 'movePos',
            value: p,
            checked,
            onchange: () => {
              state.overlay.pos = p;
              renderOverlay();
            },
          }),
          el('span', { text: p === 'top' ? 'At the top' : 'At the bottom' }),
        );
      }),
    );

    const targetCol = state.columns.find(c => c.id === selectedColId);

    const onSubmit = async (e) => {
      e.preventDefault();
      let afterId = null;
      if (selectedPos === 'bottom') {
        const list = cardsInColumn(selectedColId).filter(x => x.id !== card.id);
        afterId = list.length ? list[list.length - 1].id : null;
      }
      closeOverlay();
      await moveCard(card.id, selectedColId, afterId);
    };

    return el('div', { class: 'overlay' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet move compact', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Move card' },
        el('span', { class: 'grab', 'aria-hidden': 'true' }),
        el('div', { class: 'shead' },
          el('h2', { text: 'Move card' }),
          el('div', { class: 'sp' }),
          el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
        ),
        el('p', { class: 'what', text: card.title }),
        el('form', { onsubmit: onSubmit },
          el('fieldset', null, el('legend', { text: 'Which list?' }), colOpts),
          posSeg,
          el('div', { class: 'form-acts' },
            el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeOverlay }),
            el('button', { type: 'submit', class: 'primary', text: targetCol ? `Move to ${targetCol.name}` : 'Move' }),
          ),
        ),
      ),
    );
  }

  // ── Overlays: Share & Members ───────────────────────────────────────────────

  async function openShareModal() {
    openOverlay({ type: 'share', loading: true, members: [], inviteEmail: '', inviteRole: 'editor' });
    try {
      const res = await api('GET', `/boards/${state.board.id}/members`);
      if (state.overlay && state.overlay.type === 'share') {
        state.overlay.loading = false;
        state.overlay.members = res.members || [];
        const slot = overlayEl && overlayEl.querySelector('.members-slot');
        if (slot) slot.replaceChildren(buildMembersList());
        else renderOverlay();
      }
    } catch (e) {
      toast(e.message);
      closeOverlay();
    }
  }

  function buildMembersList() {
    const owner = isOwner();
    const members = (state.overlay && state.overlay.members) || [];
    if (state.overlay && state.overlay.loading) {
      return el('p', { class: 'sub-note', text: 'Loading…' });
    }
    return el('ul', { class: 'members' },
      members.map(m => {
        const who = el('div', { class: 'who' + (m.pending ? ' pending' : '') },
          el('b', { text: m.name || m.email }),
          m.email ? el('small', { text: m.pending ? `${m.email} · hasn’t joined yet` : m.email }) : null,
        );

        let right;
        if (m.role === 'owner') {
          right = el('span', { class: 'role-owner', text: 'Owner' });
        } else if (owner && m.id) {
          const sel = el('select', {
            class: 'role-sel',
            'aria-label': `What ${m.name || m.email} can do`,
            onchange: async () => {
              try {
                await api('PATCH', `/members/${m.id}`, { role: sel.value });
                m.role = sel.value;
                toast(`${m.name || m.email}: ${ROLE_LABEL[sel.value].toLowerCase()}.`);
                await pollBoard(true);
              } catch (e) { toast(e.message); renderOverlay(); }
            },
          },
            el('option', { value: 'editor', text: ROLE_LABEL.editor, selected: m.role === 'editor' }),
            el('option', { value: 'viewer', text: ROLE_LABEL.viewer, selected: m.role === 'viewer' }),
          );
          const rm = el('button', {
            type: 'button',
            class: 'link danger',
            text: m.pending ? 'Cancel invite' : 'Remove',
            onclick: async () => {
              try {
                await api('DELETE', `/members/${m.id}`);
                state.overlay.members = state.overlay.members.filter(x => x.id !== m.id);
                toast('Removed.');
                await pollBoard(true);
                const slot = overlayEl && overlayEl.querySelector('.members-slot');
                if (slot) slot.replaceChildren(buildMembersList());
              } catch (e) { toast(e.message); }
            },
          });
          right = el('div', { style: { display: 'flex', alignItems: 'center', gap: '10px' } }, sel, rm);
        } else {
          right = el('span', { class: 'role-ro', text: ROLE_LABEL[m.role] || m.role });
        }

        return el('li', null, avatarEl(m), who, right);
      }),
    );
  }

  function renderShareModal() {
    const owner = isOwner();
    const url = shareUrl();

    const copyRow = el('div', { class: 'copy-box', title: 'Link to Board' },
      el('code', { text: url }),
      el('button', {
        type: 'button',
        class: 'ghost sm',
        text: 'Copy link',
        onclick: async () => {
          try {
            await navigator.clipboard.writeText(url);
            toast('Link copied.');
          } catch {
            toast('Couldn’t copy. Select the link and copy it yourself.');
          }
        },
      }),
    );

    let inviteSection = null;
    if (owner) {
      const emailIn = el('input', {
        type: 'email',
        placeholder: 'Their Google email address',
        value: state.overlay.inviteEmail || '',
        required: true,
        maxlength: 254,
        'aria-label': 'Email address to invite',
        oninput: (e) => { state.overlay.inviteEmail = e.target.value; },
      });
      const roleSel = el('select', {
        'aria-label': 'What they can do',
        onchange: (e) => { state.overlay.inviteRole = e.target.value; },
      },
        el('option', { value: 'editor', text: ROLE_LABEL.editor, selected: (state.overlay.inviteRole || 'editor') === 'editor' }),
        el('option', { value: 'viewer', text: ROLE_LABEL.viewer, selected: state.overlay.inviteRole === 'viewer' }),
      );
      inviteSection = el('div', null,
        el('form', {
          class: 'invite',
          onsubmit: (e) => {
            e.preventDefault();
            const email = emailIn.value.trim();
            if (!email) return;
            return busy(e.currentTarget, async () => { try {
              await api('POST', `/boards/${state.board.id}/members`, { email, role: roleSel.value });
              state.overlay.inviteEmail = '';
              emailIn.value = '';
              toast('Invited. ' + JOIN_NOTE);
              const res = await api('GET', `/boards/${state.board.id}/members`);
              state.overlay.members = res.members || [];
              const slot = overlayEl && overlayEl.querySelector('.members-slot');
              if (slot) slot.replaceChildren(buildMembersList());
              await pollBoard(true);
            } catch (err) { toast(err.message); } });
          },
        },
          emailIn,
          roleSel,
          el('button', { type: 'submit', class: 'primary', text: 'Invite' }),
        ),
        el('p', { class: 'roles-hint join-note', text: JOIN_NOTE }),
        el('p', { class: 'roles-hint' },
          'We don’t send an email, so send them the link yourself. ',
          el('b', { text: 'Can edit:' }), ' add and change cards, and take on cards. ',
          el('b', { text: 'Can only view:' }), ' look, but not change anything.',
        ),
      );
    }

    const listSlot = el('div', { class: 'members-slot' }, buildMembersList());

    const footer = !owner
      ? el('div', { class: 'form-acts', style: { marginTop: '18px' } },
          el('button', {
            type: 'button',
            class: 'danger-btn',
            text: 'Leave board',
            onclick: () => openOverlay({ type: 'leaveBoard', board: state.board }),
          }),
        )
      : null;

    return el('div', { class: 'overlay' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet share', role: 'dialog', 'aria-modal': 'true', 'aria-label': owner ? 'Invite people' : 'People on this board' },
        el('span', { class: 'grab', 'aria-hidden': 'true' }),
        el('div', { class: 'shead' },
          el('h2', { text: owner ? 'Invite people' : 'People on this board' }),
          el('div', { class: 'sp' }),
          el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
        ),
        copyRow,
        inviteSection,
        listSlot,
        footer,
      ),
    );
  }

  // ── Overlays: Account, Board CRUD, Confirms ─────────────────────────────────

  function renderAccountModal() {
    const confirmDelete = Boolean(state.overlay.confirmDelete);
    const deleteBlock = confirmDelete
      ? el('div', { class: 'danger-zone' },
          el('h4', { text: 'Delete your account?' }),
          el('p', { text: 'This deletes your account and every board you made, with all their cards. You’ll also leave boards other people shared with you. This can’t be undone.' }),
          el('div', { class: 'form-acts' },
            el('button', {
              type: 'button',
              class: 'ghost',
              text: 'Cancel',
              onclick: () => { state.overlay.confirmDelete = false; renderOverlay(); },
            }),
            el('button', {
              type: 'button',
              class: 'danger-fill',
              text: 'Yes, delete my account',
              onclick: async () => {
                try {
                  await api('DELETE', '/me');
                  clearSession();
                  history.replaceState(null, '', '#/');
                  renderAll();
                  toast('Account deleted.');
                } catch (e) { toast(e.message); }
              },
            }),
          ),
        )
      : el('div', { class: 'danger-zone' },
          el('h4', { text: 'Delete account' }),
          el('p', { text: 'Removes your account and the boards you made.' }),
          el('div', null,
            el('button', {
              type: 'button',
              class: 'danger-btn',
              text: 'Delete my account',
              onclick: () => { state.overlay.confirmDelete = true; renderOverlay(); },
            }),
          ),
        );

    return el('div', { class: 'overlay' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet compact', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Account' },
        el('span', { class: 'grab', 'aria-hidden': 'true' }),
        el('div', { class: 'shead' },
          el('h2', { text: 'Account' }),
          el('div', { class: 'sp' }),
          el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
        ),
        el('div', { class: 'acct-card' },
          avatarEl(state.user),
          el('div', { class: 'who' },
            el('b', { text: state.user.name }),
            el('small', { text: state.user.email }),
          ),
        ),
        el('button', {
          type: 'button',
          class: 'ghost wide',
          text: 'Sign out',
          onclick: async () => {
            try { await api('POST', '/auth/logout'); } catch {}
            clearSession();
            history.replaceState(null, '', '#/');
            renderAll();
            toast('Signed out.');
          },
        }),
        deleteBlock,
      ),
    );
  }

  function renderNameDialog(title, label, initialValue, submitLabel, onSave) {
    const inp = el('input', { type: 'text', value: initialValue || '', maxlength: 80, required: true });
    queueMicrotask(() => { inp.focus(); inp.select(); });
    return el('div', { class: 'overlay' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet compact', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        el('span', { class: 'grab', 'aria-hidden': 'true' }),
        el('div', { class: 'shead' },
          el('h2', { text: title }),
          el('div', { class: 'sp' }),
          el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
        ),
        el('form', {
          class: 'form-stack',
          onsubmit: (e) => {
            e.preventDefault();
            const val = inp.value.trim();
            if (!val) return;
            return busy(e.currentTarget, () => onSave(val));
          },
        },
          el('label', null, label, inp),
          el('div', { class: 'form-acts' },
            el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeOverlay }),
            el('button', { type: 'submit', class: 'primary', text: submitLabel }),
          ),
        ),
      ),
    );
  }

  // New board: a name plus a starter layout. Layouts only name the lists; they add no cards.
  function renderCreateBoard(onSave) {
    const picked = state.overlay.template || 'blank';
    const inp = el('input', {
      type: 'text',
      value: state.overlay.name || '',
      maxlength: 80,
      placeholder: 'e.g. Summer holiday',
      oninput: (e) => { state.overlay.name = e.target.value; },
    });
    queueMicrotask(() => inp.focus());
    const opts = TEMPLATES.map(t => el('label', { class: 'tpl' + (t.id === picked ? ' checked' : '') },
      el('input', {
        type: 'radio',
        name: 'template',
        value: t.id,
        checked: t.id === picked,
        onchange: () => {
          state.overlay.template = t.id;
          inp.closest('form').querySelectorAll('.tpl').forEach(n => n.classList.toggle('checked', n.querySelector('input').checked));
        },
      }),
      el('span', { class: 'tpl-name', text: t.name }),
      el('span', { class: 'tpl-lists' }, t.lists.map(n => el('i', { text: n }))),
    ));
    return el('div', { class: 'overlay' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet compact newboard', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'New board' },
        el('span', { class: 'grab', 'aria-hidden': 'true' }),
        el('div', { class: 'shead' },
          el('h2', { text: 'New board' }),
          el('div', { class: 'sp' }),
          el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
        ),
        el('form', {
          class: 'form-stack',
          onsubmit: (e) => {
            e.preventDefault();
            const tpl = TEMPLATES.find(t => t.id === (state.overlay.template || 'blank'));
            const name = inp.value.trim() || (tpl.id === 'blank' ? 'My board' : tpl.name);
            return busy(e.currentTarget, () => onSave(name, tpl.id));
          },
        },
          el('label', null, 'What’s it for?', inp),
          el('fieldset', { class: 'tpls' }, el('legend', { text: 'Start with these lists' }), opts),
          el('p', { class: 'sub-note', text: 'You can rename, add or remove lists any time.' }),
          el('div', { class: 'form-acts' },
            el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeOverlay }),
            el('button', { type: 'submit', class: 'primary', text: 'Create board' }),
          ),
        ),
      ),
    );
  }

  function renderConfirmDialog(title, message, confirmLabel, onConfirm) {
    return el('div', { class: 'overlay' },
      el('div', { class: 'scrim', onclick: closeOverlay }),
      el('div', { class: 'sheet compact', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
        el('span', { class: 'grab', 'aria-hidden': 'true' }),
        el('div', { class: 'shead' },
          el('h2', { text: title }),
          el('div', { class: 'sp' }),
          el('button', { type: 'button', class: 'x', 'aria-label': 'Close', text: '×', onclick: closeOverlay }),
        ),
        el('p', { class: 'sub-note', style: { marginTop: '14px', color: 'var(--fg2)' }, text: message }),
        el('div', { class: 'form-acts', style: { marginTop: '20px' } },
          el('button', { type: 'button', class: 'ghost', text: 'Cancel', onclick: closeOverlay }),
          el('button', {
            type: 'button',
            class: 'danger-fill',
            text: confirmLabel,
            onclick: async (e) => {
              const btn = e.currentTarget;
              if (btn.disabled) return;
              btn.disabled = true;
              try { await onConfirm(); } finally { btn.disabled = false; }
            },
          }),
        ),
      ),
    );
  }

  // ── Render Orchestration ────────────────────────────────────────────────────

  function ensureShell() {
    if (!mainEl) {
      mainEl = el('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', minHeight: '100vh' } });
      overlayEl = el('div');
      menuEl = el('div');
      appRoot.replaceChildren(mainEl, overlayEl, menuEl);
    }
  }

  function renderMain() {
    ensureShell();
    const prevCols = document.getElementById('colsStrip');
    const prevScrollLeft = prevCols ? prevCols.scrollLeft : 0;
    let content;
    if (state.view === 'loading') {
      content = el('div', { class: 'center-msg', text: 'Loading…' });
    } else if (state.view === 'signin') {
      content = renderSignIn();
    } else if (state.view === 'boards') {
      content = renderBoardsView();
    } else if (state.view === 'board' && state.board) {
      content = renderBoardView();
    } else if (state.view === 'error') {
      content = el('div', { class: 'center-msg' },
        el('div', { class: 'load-err', role: 'alert' },
          el('p', { text: state.loadErr }),
          el('button', { type: 'button', class: 'primary', text: 'Try again', onclick: () => boot() }),
        ),
      );
    } else {
      content = el('div', { class: 'center-msg', text: 'Loading…' });
    }
    mainEl.replaceChildren(content);
    if (!isPhoneViewport() && prevScrollLeft > 0) {
      const nextCols = document.getElementById('colsStrip');
      if (nextCols) nextCols.scrollLeft = prevScrollLeft;
    }
    if (pendingSync) setTimeout(flushSync, 0);  // a draft just closed: catch up on held-back changes
  }

  function renderOverlay() {
    ensureShell();
    overlayEl.replaceChildren();
    const ov = state.overlay;
    if (!ov) return;

    let node = null;
    if (ov.type === 'card') {
      node = renderCardDetail(ov.cardId);
    } else if (ov.type === 'moveCard') {
      node = renderMoveCard(ov.cardId);
    } else if (ov.type === 'share') {
      node = renderShareModal();
    } else if (ov.type === 'account') {
      node = renderAccountModal();
    } else if (ov.type === 'createBoard') {
      node = renderCreateBoard(async (name, template) => {
        try {
          const data = await api('POST', '/boards', { name, template });
          closeOverlay();
          state.minRev = 0;
          applyBoardPayload(data);
          state.view = 'board';
          state.activeColIdx = 0;
          history.pushState(null, '', '#/board/' + data.board.id);
          renderAll();
          startPolling();
        } catch (e) { toast(e.message); }
      });
    } else if (ov.type === 'renameBoard') {
      node = renderNameDialog('Rename board', 'Board name', ov.board.name, 'Save', async (name) => {
        try {
          noteWrite(await api('PATCH', `/boards/${ov.board.id}`, { name }));
          closeOverlay();
          if (state.board && state.board.id === ov.board.id) {
            state.board.name = name;
            renderMain();
          } else {
            await loadBoards();
          }
          toast('Board renamed.');
        } catch (e) { toast(e.message); }
      });
    } else if (ov.type === 'deleteBoard') {
      node = renderConfirmDialog(
        'Delete board',
        `Delete "${ov.board.name}" and everything on it? This can’t be undone.`,
        'Delete board',
        async () => {
          try {
            await api('DELETE', `/boards/${ov.board.id}`);
            closeOverlay();
            toast('Board deleted.');
            if (state.view === 'board') navigateToBoards();
            else await loadBoards();
          } catch (e) { toast(e.message); }
        },
      );
    } else if (ov.type === 'leaveBoard') {
      node = renderConfirmDialog(
        'Leave board',
        `Leave "${ov.board.name}"? Cards you were doing will go back to nobody.`,
        'Leave board',
        async () => {
          try {
            await api('POST', `/boards/${ov.board.id}/leave`);
            closeOverlay();
            toast('Left board.');
            if (state.view === 'board') navigateToBoards();
            else await loadBoards();
          } catch (e) { toast(e.message); }
        },
      );
    } else if (ov.type === 'deleteColumn') {
      node = renderConfirmDialog(
        'Delete list',
        `"${ov.col.name}" has ${ov.count} ${ov.count === 1 ? 'card' : 'cards'}. Deleting the list deletes ${ov.count === 1 ? 'it' : 'them'} too.`,
        'Delete list and cards',
        () => confirmDeleteColumn(ov.col.id, true),
      );
    } else if (ov.type === 'deleteCard') {
      node = renderConfirmDialog(
        'Delete card',
        `Delete "${ov.card.title}"? This can’t be undone.`,
        'Delete card',
        async () => {
          try {
            noteWrite(await api('DELETE', `/cards/${ov.card.id}`));
            state.cards = state.cards.filter(c => c.id !== ov.card.id);
            closeOverlay();
            renderMain();
            toast('Card deleted.');
          } catch (e) { toast(e.message); }
        },
      );
    }

    if (node) overlayEl.append(node);
  }

  function renderAll() {
    renderMain();
    renderOverlay();
    renderMenu();
  }

  // ── Global Events ───────────────────────────────────────────────────────────

  document.addEventListener('click', (e) => {
    if (state.menu && !e.target.closest('.menu-pop')) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.menu) { closeMenu(); return; }
      if (state.overlay) { closeOverlay(); return; }
    }
  });

  window.addEventListener('hashchange', () => {
    if (state.user) routeFromHash();
  });

  window.addEventListener('focus', () => pollBoard(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') pollBoard(true);
  });

  // ── Boot ────────────────────────────────────────────────────────────────────

  async function boot() {
    ensureShell();
    if (!state.token) {
      state.view = 'signin';
      renderAll();
      return;
    }
    state.view = 'loading';
    state.loadErr = '';
    renderAll();
    try {
      const me = await api('GET', '/me');
      setSession(me, null);
      await routeFromHash();
    } catch (e) {
      // Only a rejected session signs you out; a network blip, restart or 429 offers a retry.
      if (e.status === 401) clearSession();
      else showLoadError(e);
      renderAll();
    }
  }

  function showLoadError(e) {
    state.view = 'error';
    state.loadErr = e.network
      ? 'Couldn’t reach Board. Check your connection and try again.'
      : (e.message || 'Something went wrong. Try again in a moment.');
  }

  boot();
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
