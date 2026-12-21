// Accounts and sync: Google sign-in, or a username and password with a one-time recovery code
// (the same server rules as Clock). Signed out, everything stays on this device.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const TOKEN_KEY = 'jlpt_token';
  const USER_KEY = 'jlpt_user';

  const A = (J.account = {
    token: null, user: null, config: null, googleReady: null, syncing: false, syncErr: '', lastSync: 0,
  });
  try {
    A.token = localStorage.getItem(TOKEN_KEY);
    A.user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {}
  if (!A.token || !A.user) { A.token = null; A.user = null; }
  J.store.use(A.user && A.user.id);

  // ── API ─────────────────────────────────────────────────────────────────────

  const SPECIFIC_429 = ['account_locked', 'too_many_tries', 'too_many_signups_today'];
  function friendlyError({ status, data, method, network }) {
    if (network) return t(method === 'GET' ? 'netLoad' : 'netSave');
    if (status === 429 && !SPECIFIC_429.includes(data && data.code)) return t('busy');
    const code = data && data.code;
    const L = J.L();
    const words = typeof code === 'string' && [L.err, J.I18N.en.err].find((d) => Object.prototype.hasOwnProperty.call(d, code));
    if (words) { try { return J.fillStrict(words[code], data.params); } catch {} }
    if (status >= 500 && status !== 507) return t('serverError');
    const detail = data && data.detail;
    if (typeof detail === 'string' && detail) return detail;
    if (status === 422) return t('invalid');
    return t(method === 'GET' ? 'netLoad' : 'netSave');
  }
  J.errText = (e) => (e && e.info ? friendlyError(e.info) : (e && e.message) || '');
  function apiError(info) {
    const err = new Error(friendlyError(info));
    err.info = info;
    err.status = info.status;
    return err;
  }
  async function api(method, path, body) {
    const headers = {};
    if (A.token) headers.Authorization = 'Bearer ' + A.token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetch(J.API + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    } catch {
      const err = apiError({ network: true, method });
      err.network = true;
      throw err;
    }
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch {}
      if (res.status === 401 && !path.startsWith('/auth/')) {
        signedOutHere();
        J.toast(t('signedOutAgain'));
      }
      throw apiError({ status: res.status, data, method });
    }
    try { return await res.json(); } catch { return null; }
  }
  J.api = api;

  function setSession(me) {
    A.user = { id: me.id, name: me.name, email: me.email, kind: me.kind };
    if (me.token) A.token = me.token;
    localStorage.setItem(TOKEN_KEY, A.token);
    localStorage.setItem(USER_KEY, JSON.stringify(A.user));
    J.store.use(A.user.id);
  }
  // The session ended (signed out, expired or deleted): back to the guest's progress.
  // forgetId: also remove that account's progress from this device (switch first, so nothing
  // writes the slot back).
  function signedOutHere(forgetId) {
    // Another tab may have signed in since: that session, and its account's progress, are not ours to remove.
    let next = null;
    try { if (localStorage.getItem(TOKEN_KEY) !== A.token) next = JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch {}
    A.token = null;
    A.user = null;
    if (!next) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    J.store.use(null, { save: !forgetId });
    if (forgetId && !(next && next.id === forgetId)) J.store.forget(forgetId);
    J.route();
  }
  // Signing out or deleting the account also drops unfinished writing (course.js) from this tab. An
  // expired session keeps it, like the rest of the account's progress on this device: its key names the
  // account, so nobody else is shown it.
  function dropDrafts() {
    try { for (const k of Object.keys(sessionStorage)) if (k.startsWith('jlpt_write_')) sessionStorage.removeItem(k); } catch {}
  }
  // Another tab signed out or deleted the account, which removes its slot: the same here, drafts included.
  // A missing token alone doesn't count, because an expired session removes that too.
  window.addEventListener('storage', (e) => {
    if (e.storageArea !== localStorage || !A.user || e.newValue !== null || (e.key !== null && e.key !== J.store.key)) return;
    dropDrafts();
    signedOutHere(A.user.id);
  });

  // ── Sync ────────────────────────────────────────────────────────────────────

  let syncTimer = null;
  J.syncSoon = () => {
    if (!A.token) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => J.sync(), 2500);
  };
  // Sends this device's changes in batches and takes in everything changed elsewhere. A call while
  // a sync runs waits for that one. Resolves true when everything was sent and received (settings the
  // server didn't take may still be marked unsent, see MAX_PREF_SENDS).
  let inFlight = null;
  J.sync = () => {
    if (!A.token) return Promise.resolve(false);
    if (!inFlight) inFlight = syncOnce().finally(() => { inFlight = null; });
    return inFlight;
  };
  const dirtyRows = (d) => Object.keys(d.cards).length + Object.keys(d.stats).length + Object.keys(d.results).length
    + Object.keys(d.decks).length + Object.keys(d.dcards).length;
  J.unsynced = () => {
    const d = J.store.slot.dirty;
    return dirtyRows(d) + (d.prefs ? 1 : 0);
  };
  // Custom cards go in parts of at most 200 and about 120 KB of UTF-8 (the server takes 256 KB a
  // request; a kana is 3 bytes, so characters would undercount).
  const utf8 = new TextEncoder();
  function cardPart(map, ids) {
    const out = [];
    let size = 0;
    for (const id of ids) {
      const w = J.store.recWire(id, map[id]);
      size += utf8.encode(JSON.stringify(w)).length;
      if (out.length >= 200 || (out.length && size > 120000)) break;
      out.push(w);
    }
    return out;
  }
  const pathOf = (prefs) => Object.fromEntries(Object.entries(prefs).filter(([k]) => /^path/.test(k)));
  // Settings the server doesn't confirm are sent again, at most this often in one sync: they stay marked
  // unsent for the next one. Two devices saving at once settle on the second send.
  const MAX_PREF_SENDS = 3;
  async function syncOnce() {
    clearTimeout(syncTimer);
    A.syncing = true;
    const slot = J.store.slot;
    let prefSends = 0;
    try {
      for (let round = 0; round < 50; round++) {
        const cardIds = Object.keys(slot.dirty.cards).filter((id) => slot.cards[id]).slice(0, 300);
        const statKeys = Object.keys(slot.dirty.stats).filter((k) => slot.stats[k]).slice(0, 300);
        const resultIds = Object.keys(slot.dirty.results).filter((id) => slot.results[id]).slice(0, 10);
        // Deck changes wait until every unsent card change has gone: the server deletes a deck's cards
        // along with the deck, so a card moved out of it in the same request would go with it. All deck
        // rows wait, not only deletions, so a deletion and a new deck always go out together (at the
        // 50-deck cap the server counts the freed place only within one request).
        const cardsWaiting = Object.keys(slot.dirty.dcards).some((id) => slot.dcards[id]);
        const decks = Object.keys(slot.dirty.decks).filter((id) => slot.decks[id] && !cardsWaiting).slice(0, 50)
          .map((id) => J.store.recWire(id, slot.decks[id]));
        const dcards = cardPart(slot.dcards, Object.keys(slot.dirty.dcards).filter((id) => slot.dcards[id]));
        const sent = {
          cards: Object.fromEntries(cardIds.map((id) => [id, slot.cards[id].t])),
          stats: Object.fromEntries(statKeys.map((k) => [k, slot.stats[k][1]])),
        };
        const body = {
          device: slot.device, since: slot.seq,
          cards: cardIds.map((id) => J.store.cardWire(id)),
          stats: statKeys.map((k) => { const [d, l, q] = k.split('|'); return { d, l, q, r: slot.stats[k][0], n: slot.stats[k][1] }; }),
          results: resultIds.map((id) => ({ id, t: slot.results[id].t, l: slot.results[id].l, b: JSON.stringify(slot.results[id].b) })),
          decks, dcards,
        };
        // Settings: own language (which course), level per course, exam, furigana, daily goal and how far
        // along each level's path is (pathN5, pathE5...). Unsent settings go out only after one pull, so a
        // level path the server has further along is taken into them first (mergeFromServer) instead of
        // being overwritten by this newer copy.
        if (slot.dirty.prefs && round > 0 && prefSends++ < MAX_PREF_SENDS) body.prefs = { v: JSON.stringify({ main: slot.prefs.main, level: slot.prefs.level, levelE: slot.prefs.levelE, exam: slot.prefs.exam, furigana: slot.prefs.furigana, goal: slot.prefs.goal, ...pathOf(slot.prefs) }), t: slot.prefs.t };
        const out = await api('POST', '/sync', body);
        if (J.store.slot !== slot) return false;    // signed out meanwhile
        for (const id of cardIds) if (slot.cards[id] && slot.cards[id].t === sent.cards[id]) delete slot.dirty.cards[id];
        for (const k of statKeys) if (slot.stats[k] && slot.stats[k][1] === sent.stats[k]) delete slot.dirty.stats[k];
        for (const id of resultIds) delete slot.dirty.results[id];
        for (const [kind, list] of [['decks', decks], ['dcards', dcards]]) {
          for (const w of list) if (slot[kind][w.id] && slot[kind][w.id].t === w.t) delete slot.dirty[kind][w.id];
        }
        // Sent only if the server now has this very copy (it drops one that isn't newer than its own).
        if (body.prefs && slot.prefs.t === body.prefs.t && out.prefs && out.prefs.t === body.prefs.t && out.prefs.v === body.prefs.v) slot.dirty.prefs = false;
        J.store.mergeFromServer(out);
        J.store.saveNow();
        if (!out.more && !dirtyRows(slot.dirty) && (!slot.dirty.prefs || prefSends >= MAX_PREF_SENDS)) break;
      }
      A.syncErr = '';
      A.lastSync = Date.now();
      return true;
    } catch (e) {
      A.syncErr = e.status === 401 ? '' : J.errText(e);
      return false;
    } finally {
      A.syncing = false;
      document.dispatchEvent(new CustomEvent('jlpt-synced'));
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!A.token) return;
    if (document.hidden) J.sync();
    else if (Date.now() - A.lastSync > 60000) J.sync();
  });

  // A guest's progress moves into the account: uploaded under the guest's own device id (the
  // server adds it to the account's totals and never counts it twice), then the guest slot empties.
  // It goes to the account that was signed in at the tap: when that changes on the way (its session ended,
  // someone else signed in), the move stops, and what didn't arrive stays with the guest. One at a time.
  let moving = Promise.resolve();
  function moveGuest() {
    const slot = J.store.slot, token = A.token;
    const run = moving.then(() => moveInto(slot, token));
    moving = run.catch(() => {});
    return run;
  }
  async function moveInto(slot, token) {
    const still = () => { if (J.store.slot !== slot || A.token !== token) throw new Error(t('netSave')); };
    still();
    // Read the account first, so settings already saved on the server are never replaced by the guest's.
    if (!(await J.sync())) throw new Error(A.syncErr || t('netSave'));
    still();
    const g = J.store.guestHasProgress();
    if (!g) return;
    const moved = { decks: [], dcards: [], cards: [], stats: [], results: [] };
    try { await sendGuest(g, moved, still); } catch (e) { J.store.takeFromGuest(g, moved); throw e; }
    // Nothing waits from here on.
    for (const id of Object.keys(g.results).filter((x) => onDevice(g, x))) slot.results[id] = g.results[id];
    if (!slot.prefs.level && !slot.prefs.levelE && (g.prefs.level || g.prefs.levelE)) {
      const was = slot.prefs;
      slot.prefs = { ...g.prefs, t: Math.max(Date.now(), (was.t || 0) + 1) };
      J.store.keepPath(slot.prefs, was);
      slot.dirty.prefs = slot.prefs.t;
    } else if (g.prefs) {
      let prefsChanged = false;
      if (!slot.prefs.level && g.prefs.level) { slot.prefs.level = g.prefs.level; prefsChanged = true; }
      if (!slot.prefs.levelE && g.prefs.levelE) { slot.prefs.levelE = g.prefs.levelE; prefsChanged = true; }
      if (J.store.keepPath(slot.prefs, g.prefs)) prefsChanged = true;
      if (prefsChanged) {
        slot.prefs.t = Math.max(Date.now(), (slot.prefs.t || 0) + 1);
        slot.dirty.prefs = slot.prefs.t;
      }
    }
    // The mistake list never leaves the device: of two entries for a question, the newer stays.
    if (g.mistakes) {
      const all = { ...J.store.keepMistakes(g.mistakes) };
      for (const [id, m] of Object.entries(J.store.keepMistakes(slot.mistakes))) if (!all[id] || m.t >= all[id].t) all[id] = m;
      slot.mistakes = J.store.keepMistakes(all);
    }
    J.store.resetGuest();
    J.store.saveNow();
  }
  // Official-paper results never leave the device (papers.js): they are copied, not sent.
  const onDevice = (g, id) => !!(g.results[id].b && g.results[id].b.paper);
  // Sends a guest's progress in parts, noting the ids of each part the server has taken.
  async function sendGuest(g, moved, still) {
    const send = async (kind, ids, rows) => {
      await api('POST', '/sync', { device: g.device, since: 0, [kind]: rows });
      moved[kind].push(...ids);
      still();
    };
    const chunks = (list, n) => { const out = []; for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n)); return out; };
    // Custom decks first, then their cards (deleted ones stay behind with the guest).
    const liveIds = (map) => Object.keys(map || {}).filter((id) => !map[id].gone);
    for (const ids of chunks(liveIds(g.decks), 50)) await send('decks', ids, ids.map((id) => J.store.recWire(id, g.decks[id])));
    for (let ids = liveIds(g.dcards); ids.length;) {
      const part = cardPart(g.dcards, ids);
      await send('dcards', ids.slice(0, part.length), part);
      ids = ids.slice(part.length);
    }
    for (const ids of chunks(Object.keys(g.cards), 300)) {
      await send('cards', ids, ids.map((id) => ({ id, s: JSON.stringify({ state: g.cards[id].s, lv: g.cards[id].lv }), t: g.cards[id].t })));
    }
    for (const keys of chunks(Object.keys(g.stats), 300)) {
      await send('stats', keys, keys.map((k) => { const [d, l, q] = k.split('|'); return { d, l, q, r: g.stats[k][0], n: g.stats[k][1] }; }));
    }
    for (const ids of chunks(Object.keys(g.results).filter((id) => !onDevice(g, id)), 10)) {
      await send('results', ids, ids.map((id) => ({ id, t: g.results[id].t, l: g.results[id].l, b: JSON.stringify(g.results[id].b) })));
    }
  }

  // The account's course decides the menus' language on sign-in (a Japanese speaker's account gets
  // Japanese menus on a new device without switching course).
  function menusFollowCourse() {
    const main = J.store.slot.prefs.main;
    if (main && main !== J.lang) J.setLang(main);
  }
  // After any sign-in: offer to move the guest's progress, then sync.
  async function afterSignIn() {
    const g = J.store.guestHasProgress();
    if (!g) { await J.sync(); menusFollowCourse(); J.go('#/home'); return; }
    const n = Object.keys(g.cards).filter((id) => id[0] !== 'd').length;
    const answers = Object.values(g.stats).reduce((a, [, x]) => a + x, 0);
    const tests = Object.keys(g.results).length;
    const decks = Object.values(g.decks || {}).filter((d) => !d.gone).length;
    const dcards = Object.values(g.dcards || {}).filter((c) => !c.gone).length;
    const units = J.store.unitsStarted(g.prefs);
    J.openSheet('mv-title', (sheet) => {
      const err = el('p', { class: 'err', role: 'alert', hidden: true });
      J.append(sheet,
        el('h2', { id: 'mv-title', text: t('moveTitle') }),
        el('p', { id: 'mv-body', text: units && !(n + answers + tests) ? t('moveUnits', { n: units }) : t('moveBody', { cards: n, answers, tests }) }),
        decks ? el('p', { id: 'mv-decks', text: t('moveDecks', { n: decks, c: dcards }) }) : null,
        err,
        el('div', { class: 'stack' },
          el('button', { class: 'btn primary', type: 'button', id: 'mv-yes', text: t('moveYes'), onclick: async (e) => {
            const b = e.currentTarget;
            b.disabled = true;
            try {
              await moveGuest();
              J.closeSheet();
              J.toast(t('moved'));
              await J.sync();
              menusFollowCourse();
              J.go('#/home');
            } catch (ex) {
              err.textContent = J.errText(ex);
              err.hidden = false;
              b.disabled = false;
            }
          } }),
          el('button', { class: 'btn', type: 'button', id: 'mv-no', text: t('moveNo'), onclick: async () => {
            J.closeSheet();
            await J.sync();
            menusFollowCourse();
            J.go('#/home');
          } })),
        el('p', { class: 'fine', text: t('moveNoNote') }));
    }, { locked: () => true });
  }

  // ── Google ──────────────────────────────────────────────────────────────────

  async function ensureConfig() {
    if (!A.config) A.config = await api('GET', '/config');
    return A.config;
  }
  function loadGsi() {
    if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve();
    if (!A.googleReady) {
      A.googleReady = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => { A.googleReady = null; reject(new Error('gLoadFailed')); };
        document.head.appendChild(s);
      });
    }
    return A.googleReady;
  }
  async function signInWith(credential, errNode) {
    try {
      const me = await api('POST', '/auth/google', { credential });
      setSession(me);
      await afterSignIn();
    } catch (e) {
      if (errNode && errNode.isConnected) { errNode.textContent = J.errText(e) || t('signinFailed'); errNode.hidden = false; }
    }
  }
  // Local tests sign in with a fake credential the test server accepts (never on the live site).
  if (J.IS_LOCAL) J.testSignIn = (name) => signInWith('test-cred:' + name);
  // Google's initialize() runs once per page load: running it again on each visit to the sign-in page
  // made Google's script warn and throw. Each visit only draws the button into its new slot.
  let gsiFor = null;
  let gsiErr = null;
  async function mountGoogle(slot, errNode) {
    gsiErr = errNode;
    try {
      const cfg = await ensureConfig();
      if (!cfg.googleClientId) throw new Error('gNotSetUp');
      await loadGsi();
      if (!slot.isConnected || gsiErr !== errNode) return;
      if (gsiFor !== cfg.googleClientId) {
        gsiFor = cfg.googleClientId;
        window.google.accounts.id.initialize({
          client_id: cfg.googleClientId,
          callback: (r) => { if (r && r.credential) signInWith(r.credential, gsiErr); },
        });
      }
      J.replace(slot);
      window.google.accounts.id.renderButton(slot, {
        theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', locale: J.lang,
        width: Math.min(320, Math.max(240, slot.clientWidth || 300)),
      });
    } catch (e) {
      if (slot.isConnected) J.replace(slot, el('p', { class: 'fine', text: e.info ? J.errText(e) : t(['gLoadFailed', 'gNotSetUp'].includes(e.message) ? e.message : 'gCouldntLoad') }));
    }
  }

  // ── Username and password ───────────────────────────────────────────────────

  const USERNAME_RE = /^[A-Za-z0-9._-]{3,30}$/;
  const PASSWORD_MIN = 10;
  const cleanName = (v) => v.normalize('NFKC').trim();
  const errWords = (code, params) => J.fill(J.L().err[code], params);
  function newPasswordProblem(name, pw, pw2) {
    const u = cleanName(name), p = pw.normalize('NFKC');
    if (!USERNAME_RE.test(u)) return errWords('username_invalid', { min: 3, max: 30 });
    if (p.length < PASSWORD_MIN) return errWords('password_too_short', { min: PASSWORD_MIN });
    if (p !== pw2.normalize('NFKC')) return t('passwordsDiffer');
    if (p.toLowerCase().includes(u.toLowerCase())) return errWords('password_has_username');
    return '';
  }
  const field = (label, input, hint) => el('label', { class: 'field' }, el('span', { text: label }), input, hint ? el('span', { class: 'hint', text: hint }) : null);
  const nameInput = (id) => el('input', { type: 'text', id, name: 'username', autocomplete: 'username', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', maxlength: 60 });
  const pwInput = (autocomplete, id) => el('input', { type: 'password', id, name: autocomplete, autocomplete, maxlength: 256 });
  const hiddenUsername = () => el('input', { type: 'text', name: 'username', autocomplete: 'username', value: A.user ? A.user.name : '', hidden: true, readonly: true });

  function authForm({ title, lede, fields, submitText, onSubmit, extra = [] }) {
    const err = el('p', { class: 'err', role: 'alert', hidden: true });
    const go = el('button', { class: 'btn primary', type: 'submit', text: submitText });
    return el('form', { class: 'auth-form stack', novalidate: true, oninput: () => { err.hidden = true; }, onsubmit: async (e) => {
      e.preventDefault();
      err.hidden = true;
      go.disabled = true;
      try {
        const problem = await onSubmit();
        if (problem) { err.textContent = problem; err.hidden = false; }
      } catch (ex) {
        if (ex.status !== 401 || !ex.info.data || ['bad_login', 'bad_recovery'].includes(ex.info.data.code)) {
          err.textContent = J.errText(ex);
          err.hidden = false;
        }
      }
      go.disabled = false;
    } }, el('h2', { text: title }), lede ? el('p', { class: 'fine', text: lede }) : null, ...fields, err, go, ...extra);
  }

  // A new recovery code is shown once; only "I've saved it" moves on.
  function showCode(code, replaced, onDone) {
    J.openSheet('rc-title', (sheet) => {
      const box = el('p', { class: 'code', id: 'rc-code', text: code });
      J.append(sheet,
        el('h2', { id: 'rc-title', text: t('codeTitle') }),
        el('p', { text: t('codeNote') }), box,
        el('button', { class: 'btn', type: 'button', id: 'rc-copy', text: t('copy'), onclick: async () => {
          try { await navigator.clipboard.writeText(code); J.toast(t('copied')); } catch {
            const range = document.createRange();
            range.selectNodeContents(box);
            getSelection().removeAllRanges();
            getSelection().addRange(range);
            J.toast(t('copyFailed'));
          }
        } }),
        el('p', { class: 'fine', text: t(replaced ? 'codeReplaced' : 'codeOnce') }),
        el('button', { class: 'btn primary', type: 'button', id: 'rc-done', text: t('savedIt'), onclick: () => { J.closeSheet(); onDone(); } }));
    }, { locked: () => true });
  }
  window.addEventListener('beforeunload', (e) => {
    if (document.getElementById('rc-code')) { e.preventDefault(); e.returnValue = ''; }
  });

  // ── The account screen ──────────────────────────────────────────────────────

  J.views.account = (main, mode) => {
    if (A.user) return accountView(main);
    const back = el('a', { class: 'btn quiet', href: '#/account', text: t('back') });
    const wrap = el('div', { class: 'narrow stack' });
    J.append(main, wrap);
    if (!mode) {
      const gErr = el('p', { class: 'err', role: 'alert', hidden: true });
      const gSlot = el('div', { class: 'gslot' });
      J.append(wrap,
        el('h1', { text: t('signInTitle') }),
        el('p', { text: t('signInWhy') }),
        el('p', { class: 'fine', text: t('guestNote') }),
        el('div', { class: 'card stack' }, gSlot, gErr,
          el('p', { class: 'or', text: t('orUsername') }),
          el('div', { class: 'row2' },
            el('a', { class: 'btn', href: '#/account/login', id: 'go-login', text: t('signIn') }),
            el('a', { class: 'btn', href: '#/account/signup', id: 'go-signup', text: t('createAccount') }))));
      mountGoogle(gSlot, gErr);
      return;
    }
    if (mode === 'login') {
      const u = nameInput('pw-user'), p = pwInput('current-password', 'pw-pass');
      J.append(wrap, authForm({
        title: t('signInTitle'), submitText: t('signIn'),
        fields: [field(t('username'), u), field(t('password'), p)],
        onSubmit: async () => {
          if (!cleanName(u.value)) return t('needUsername');
          if (!p.value) return t('needPassword');
          const me = await api('POST', '/auth/login', { username: cleanName(u.value), password: p.value });
          setSession(me);
          await afterSignIn();
        },
        extra: [el('a', { class: 'btn quiet', href: '#/account/forgot', text: t('forgotPassword') }), back],
      }));
      return;
    }
    if (mode === 'signup') {
      const u = nameInput('su-user'), p1 = pwInput('new-password', 'su-pass'), p2 = pwInput('new-password', 'su-pass2');
      J.append(wrap, authForm({
        title: t('createAccount'), lede: t('signUpLede'), submitText: t('createBtn'),
        fields: [field(t('username'), u, t('usernameHint')), field(t('password'), p1, t('passwordHint')), field(t('passwordAgain'), p2)],
        onSubmit: async () => {
          const problem = newPasswordProblem(u.value, p1.value, p2.value);
          if (problem) return problem;
          const me = await api('POST', '/auth/signup', { username: cleanName(u.value), password: p1.value });
          setSession(me);
          showCode(me.recoveryCode, false, afterSignIn);
        },
        extra: [back],
      }));
      return;
    }
    const u = nameInput('rc-user'), p1 = pwInput('new-password', 'rc-pass'), p2 = pwInput('new-password', 'rc-pass2');
    const code = el('input', { type: 'text', id: 'rc-input', autocomplete: 'off', autocapitalize: 'characters', autocorrect: 'off', spellcheck: 'false', maxlength: 40 });
    J.append(wrap, authForm({
      title: t('forgotTitle'), lede: t('forgotLede'), submitText: t('resetBtn'),
      fields: [field(t('username'), u), field(t('recoveryCode'), code), field(t('newPassword'), p1, t('passwordHint')), field(t('newPasswordAgain'), p2)],
      onSubmit: async () => {
        if (!cleanName(u.value)) return t('needUsername');
        if (!code.value.trim()) return t('needCode');
        const problem = newPasswordProblem(u.value, p1.value, p2.value);
        if (problem) return problem;
        const me = await api('POST', '/auth/recover', { username: cleanName(u.value), recoveryCode: code.value, newPassword: p1.value });
        setSession(me);
        J.toast(t('passwordReset'));
        showCode(me.recoveryCode, true, afterSignIn);
      },
      extra: [back],
    }));
  };

  function accountView(main) {
    const pw = A.user.kind === 'password';
    const status = el('p', { class: 'fine', id: 'sync-status' });
    const showStatus = () => {
      status.textContent = A.syncing ? t('syncing') : A.syncErr ? t('syncFailed', { why: A.syncErr }) : A.lastSync ? t('synced') : '';
    };
    showStatus();
    const onSynced = () => {
      if (!main.isConnected) { document.removeEventListener('jlpt-synced', onSynced); return; }
      showStatus();
    };
    document.addEventListener('jlpt-synced', onSynced);
    const box = el('div', { class: 'narrow stack' });
    J.append(main, box);
    const show = () => J.replace(box,
      el('h1', { text: t('yourAccount') }),
      el('div', { class: 'card stack' },
        el('div', { class: 'who' }, el('b', { text: A.user.name }), el('span', { class: 'dim', text: pw ? t('usernameAccount') : A.user.email })),
        el('p', { class: 'fine', text: t('accountPrivate') }),
        status,
        el('button', { class: 'btn', type: 'button', id: 'sync-now', text: t('syncNow'), onclick: async (e) => {
          const b = e.currentTarget; b.disabled = true; showStatus(); await J.sync(); showStatus(); b.disabled = false;
        } })),
      el('div', { class: 'card stack' },
        pw && el('button', { class: 'btn', type: 'button', text: t('changePassword'), onclick: changePassword }),
        pw && el('button', { class: 'btn', type: 'button', text: t('newCodeBtn'), onclick: newCode }),
        el('button', { class: 'btn', type: 'button', id: 'sign-out', text: t('signOut'), onclick: signOut }),
        el('button', { class: 'btn quiet red', type: 'button', text: t('deleteAccount'), onclick: confirmDelete })));
    const changePassword = () => {
      const cur = pwInput('current-password', 'cp-cur'), n1 = pwInput('new-password', 'cp-new'), n2 = pwInput('new-password', 'cp-new2');
      J.replace(box, authForm({
        title: t('changePassword'), lede: t('changePasswordSub'), submitText: t('savePassword'),
        fields: [hiddenUsername(), field(t('currentPassword'), cur), field(t('newPassword'), n1, t('passwordHint')), field(t('newPasswordAgain'), n2)],
        onSubmit: async () => {
          if (!cur.value) return t('needPassword');
          const problem = newPasswordProblem(A.user.name, n1.value, n2.value);
          if (problem) return problem;
          await api('POST', '/me/password', { currentPassword: cur.value, newPassword: n1.value });
          J.toast(t('passwordChanged'));
          show();
        },
        extra: [el('button', { class: 'btn quiet', type: 'button', text: t('cancel'), onclick: show })],
      }));
      cur.focus();
    };
    const newCode = () => {
      const cur = pwInput('current-password', 'nc-cur');
      J.replace(box, authForm({
        title: t('newCodeBtn'), lede: t('newCodeSub'), submitText: t('makeCode'),
        fields: [hiddenUsername(), field(t('currentPassword'), cur)],
        onSubmit: async () => {
          if (!cur.value) return t('needPassword');
          const r = await api('POST', '/me/recovery-code', { password: cur.value });
          showCode(r.recoveryCode, true, show);
        },
        extra: [el('button', { class: 'btn quiet', type: 'button', text: t('cancel'), onclick: show })],
      }));
      cur.focus();
    };
    const confirmDelete = () => {
      const pass = pwInput('current-password', 'del-pass');
      const err = el('p', { class: 'err', role: 'alert', hidden: true });
      const go = el('button', { class: 'btn danger', type: 'submit', id: 'del-go', text: t('deleteEverything') });
      J.replace(box, el('form', { class: 'stack card', novalidate: true, onsubmit: async (e) => {
        e.preventDefault();
        if (pw && !pass.value) { err.textContent = t('needPassword'); err.hidden = false; return; }
        go.disabled = true;
        try {
          const id = A.user.id;
          await api('DELETE', '/me', pw ? { password: pass.value } : undefined);
          dropDrafts();
          signedOutHere(id);
          J.toast(t('accountDeleted'));
        } catch (ex) {
          if (ex.status === 401) return;
          err.textContent = J.errText(ex);
          err.hidden = false;
          go.disabled = false;
        }
      } },
      el('h2', { text: t('deleteAccountQ') }), el('p', { text: t('deleteAccountBody') }),
      pw && hiddenUsername(), pw && field(t('password'), pass, t('deletePasswordHint')), err,
      el('div', { class: 'row2' }, el('button', { class: 'btn', type: 'button', text: t('keepAccount'), onclick: show }), go)));
    };
    show();
  }

  async function signOut() {
    const ok = await J.sync();    // send what's left first
    if ((!ok || J.unsynced()) && !confirm(t('unsyncedSignOut', { why: A.syncErr || t('netSave') }))) return;
    try { await api('POST', '/auth/logout'); } catch {}
    if (window.google && window.google.accounts && window.google.accounts.id) window.google.accounts.id.disableAutoSelect();
    const id = A.user && A.user.id;
    dropDrafts();
    signedOutHere(id);
    J.toast(t('signedOut'));
  }
})();
