/*
 * ChartDesk server connection and accounts.
 *  - Asks the server which data services it provides (it holds the API keys, not the phone).
 *  - Sign in with a username and password, or with Google.
 *  - While signed in, watchlists are saved to the account and follow you to other devices.
 *  - Drawings, chart settings and ticker notes sync the same way. Each is a set of localStorage
 *    entries, sent as { key: raw value } so the modules that own them need no sync code.
 * The session token lives in localStorage under 'chartdesk:session'.
 * Depends on: MarketData (data.js), Watchlists (watchlists.js).
 */
const Account = (() => {
  const API_BASE = 'https://alston-b550mh.tail8c7cb3.ts.net/trade-api';
  const SESSION_KEY = 'chartdesk:session';
  const SAVE_DELAY_MS = 800;
  const REFRESH_AFTER_MS = 30000; // re-read the account when the app comes back after this long

  // What syncs besides watchlists. The API keys in 'chartdesk:settings' never leave this device.
  const SYNCED = {
    drawings: { prefix: 'chartdesk:drawings:' },
    settings: { keys: ['chartdesk:tf', 'chartdesk:indicators', 'chartdesk:theme', 'chartdesk:watchlistOpen', 'chartdesk:lengthMode'] },
    notes: { keys: ['chartdesk:notes'] },
  };

  let session = null; // { token, username, displayName }
  let googleClientId = null;
  let pushKey = null;
  const stateTimers = {};
  let googleReady = null;
  let saveTimer = null;
  let applyingRemote = false;
  let lastSync = 0;
  let hooks = null;
  let mode = 'login'; // or 'register'
  const els = {};

  function loadSession() {
    try {
      const v = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      return v && v.token ? v : null;
    } catch (e) {
      return null;
    }
  }
  function storeSession(s) {
    const changed = !!s !== !!session;
    session = s;
    try {
      if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) { /* storage disabled */ }
    renderButton();
    if (changed && hooks.onSessionChange) hooks.onSessionChange(!!s);
  }

  async function api(method, path, body, timeoutMs = 15000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (session) headers.Authorization = 'Bearer ' + session.token;
    let res;
    try {
      res = await fetch(API_BASE + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: ctrl.signal,
      });
    } catch (e) {
      throw new Error('Could not reach the ChartDesk server. Check your connection.');
    } finally {
      clearTimeout(timer);
    }
    let json = {};
    try {
      json = await res.json();
    } catch (e) { /* empty body */ }
    if (!res.ok) {
      const err = new Error(typeof json.detail === 'string' ? json.detail : `Server error (HTTP ${res.status})`);
      err.status = res.status;
      throw err;
    }
    return json;
  }

  // ---------- watchlist sync ----------
  // The account is the source of truth: its lists replace this device's. A new account starts with this device's lists.
  function applyAccount(acc) {
    lastSync = Date.now();
    applyingRemote = true;
    try {
      if (acc.watchlists) Watchlists.replaceData(acc.watchlists);
      for (const kind of Object.keys(SYNCED)) {
        const remote = acc.state && acc.state[kind];
        if (remote && JSON.stringify(remote) !== JSON.stringify(collect(kind))) {
          applyState(kind, remote);
          hooks.onRemoteState(kind);
        }
      }
    } finally {
      applyingRemote = false;
    }
    if (!acc.watchlists) pushWatchlists();
    for (const kind of Object.keys(SYNCED)) {
      if (!(acc.state && acc.state[kind])) pushState(kind);
    }
  }

  function owns(kind, key) {
    const spec = SYNCED[kind];
    return spec.prefix ? key.startsWith(spec.prefix) : spec.keys.includes(key);
  }

  function collect(kind) {
    const out = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (owns(kind, k)) out[k] = localStorage.getItem(k);
      }
    } catch (e) { /* storage disabled */ }
    return out;
  }

  // The account's copy replaces this device's. Keys outside the kind's own set are ignored.
  function applyState(kind, remote) {
    try {
      for (const k of Object.keys(collect(kind))) {
        if (!(k in remote)) localStorage.removeItem(k);
      }
      for (const [k, v] of Object.entries(remote)) {
        if (owns(kind, k) && typeof v === 'string') localStorage.setItem(k, v);
      }
    } catch (e) { /* storage full or disabled */ }
  }

  // Modules call this after saving something that syncs.
  function touched(kind) {
    if (!session || applyingRemote || !lastSync || !SYNCED[kind]) return;
    clearTimeout(stateTimers[kind]);
    stateTimers[kind] = setTimeout(() => pushState(kind), SAVE_DELAY_MS);
  }

  async function pushState(kind) {
    if (!session) return;
    try {
      await api('PUT', '/me/state/' + kind, { data: collect(kind) });
      lastSync = Date.now();
    } catch (e) {
      if (e.status === 401) signedOutByServer();
      else setSyncNote(`Couldn't save ${kind}: ${e.message}`, true);
    }
  }

  function onWatchlistsSaved() {
    // Until this device has read the account once, its lists may be stale: don't let them overwrite it.
    if (!session || applyingRemote || !lastSync) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(pushWatchlists, SAVE_DELAY_MS);
  }

  async function pushWatchlists() {
    if (!session) return;
    try {
      await api('PUT', '/me/watchlists', { data: Watchlists.getData() });
      lastSync = Date.now();
      setSyncNote('Saved to your account');
    } catch (e) {
      if (e.status === 401) return signedOutByServer();
      setSyncNote('Not saved yet: ' + e.message, true);
    }
  }

  async function refreshFromServer() {
    if (!session) return;
    try {
      applyAccount(await api('GET', '/me'));
    } catch (e) {
      if (e.status === 401) signedOutByServer();
    }
  }

  function signedOutByServer() {
    storeSession(null);
    renderModal();
  }

  // ---------- signing in and out ----------
  async function finishSignIn(acc) {
    storeSession({ token: acc.token, username: acc.username, displayName: acc.displayName });
    applyAccount(acc);
    renderModal();
  }

  async function withBusy(fn) {
    setError('');
    els.modal.classList.add('busy');
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      els.modal.classList.remove('busy');
    }
  }

  function credentials() {
    return { username: els.user.value.trim(), password: els.pass.value };
  }

  function setMode(next) {
    mode = next;
    els.tabs.forEach((t) => {
      const on = t.dataset.mode === mode;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    els.submit.textContent = mode === 'login' ? 'Sign in' : 'Create account';
    els.title.textContent = mode === 'login' ? 'Sign in' : 'Create account';
    els.rules.classList.toggle('hidden', mode === 'login');
    els.pass.autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    setError('');
  }

  function signIn() {
    return withBusy(async () => finishSignIn(await api('POST', '/auth/login', credentials())));
  }
  function register() {
    return withBusy(async () => finishSignIn(await api('POST', '/auth/register', credentials())));
  }
  function signOut() {
    const token = session && session.token;
    clearTimeout(saveTimer);
    if (token) api('POST', '/auth/logout').catch(() => {});
    storeSession(null);
    renderModal();
  }
  function saveProfile() {
    return withBusy(async () => {
      const acc = await api('PATCH', '/me', {
        displayName: els.profileName.value,
        username: els.profileUser.value.trim(),
      });
      storeSession({ ...session, username: acc.username, displayName: acc.displayName });
      renderModal();
      setSyncNote('Saved your name.');
    });
  }

  function deleteAccount() {
    if (!window.confirm('Delete your ChartDesk account and the watchlists saved to it? The lists on this device stay.')) return;
    return withBusy(async () => {
      await api('DELETE', '/me');
      storeSession(null);
      renderModal();
    });
  }

  // Google Identity Services draws its own button; its script loads only when someone opens this window.
  function loadGoogle() {
    if (!googleClientId) return Promise.reject(new Error('Google sign-in is not available'));
    if (!googleReady) {
      googleReady = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.onload = () => {
          window.google.accounts.id.initialize({
            client_id: googleClientId,
            callback: (resp) => withBusy(async () => finishSignIn(await api('POST', '/auth/google', { credential: resp.credential }))),
          });
          resolve();
        };
        s.onerror = () => {
          googleReady = null;
          reject(new Error('Could not load Google sign-in'));
        };
        document.head.appendChild(s);
      });
    }
    return googleReady;
  }

  function renderGoogleButton() {
    if (!googleClientId) {
      els.googleWrap.classList.add('hidden');
      return;
    }
    els.googleWrap.classList.remove('hidden');
    loadGoogle()
      .then(() => {
        els.googleBtn.innerHTML = '';
        window.google.accounts.id.renderButton(els.googleBtn, {
          theme: document.documentElement.dataset.theme === 'light' ? 'outline' : 'filled_black',
          size: 'large',
          text: 'continue_with',
          shape: 'pill',
          width: Math.min(320, els.googleBtn.clientWidth || 280),
        });
      })
      .catch(() => els.googleWrap.classList.add('hidden'));
  }

  // ---------- window ----------
  function setError(msg) {
    els.error.textContent = msg;
    els.error.classList.toggle('hidden', !msg);
  }
  function setSyncNote(msg, isError = false) {
    els.syncNote.textContent = msg;
    els.syncNote.classList.toggle('error-text', isError);
  }

  function renderButton() {
    els.btn.textContent = session ? session.displayName || session.username : 'Sign in';
    els.btn.title = session ? 'Your account' : 'Sign in to save your watchlists';
  }

  function renderModal() {
    const signedIn = !!session;
    els.signedOut.classList.toggle('hidden', signedIn);
    els.signedIn.classList.toggle('hidden', !signedIn);
    if (signedIn) els.title.textContent = 'Your account';
    else setMode(mode);
    setError('');
    if (signedIn) {
      const name = session.displayName || session.username;
      els.who.textContent = name;
      els.handle.textContent = '@' + session.username;
      els.avatar.textContent = name.trim().charAt(0).toUpperCase();
      els.profileName.value = name;
      els.profileUser.value = session.username;
      setSyncNote(lastSync ? 'Your watchlists, drawings, notes and settings are saved to your account.' : 'Syncing…');
    } else {
      els.pass.value = '';
      renderGoogleButton();
    }
  }

  function open() {
    els.modal.classList.remove('hidden'); // visible first, so Google's button can size to the window
    renderModal();
    if (session) refreshFromServer();
  }
  function close() {
    els.modal.classList.add('hidden');
  }

  function bind() {
    els.btn.addEventListener('click', open);
    els.close.forEach((b) => b.addEventListener('click', close));
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) close();
    });
    els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (mode === 'login') signIn();
      else register();
    });
    els.tabs.forEach((t) => t.addEventListener('click', () => setMode(t.dataset.mode)));
    els.profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveProfile();
    });
    els.signOutBtn.addEventListener('click', signOut);
    els.deleteBtn.addEventListener('click', deleteAccount);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) close();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && session && Date.now() - lastSync > REFRESH_AFTER_MS) refreshFromServer();
    });
  }

  // Call before Watchlists.init so onWatchlistsSaved is ready; then start() once watchlists exist.
  function init(options) {
    hooks = options;
    const $ = (s) => document.querySelector(s);
    els.btn = $('#accountBtn');
    els.modal = $('#accountModal');
    els.title = $('#accountTitle');
    els.signedOut = $('#accountSignedOut');
    els.signedIn = $('#accountSignedIn');
    els.googleWrap = $('#googleWrap');
    els.googleBtn = $('#googleBtn');
    els.form = $('#accountForm');
    els.user = $('#accountUser');
    els.pass = $('#accountPass');
    els.submit = $('#accountSubmit');
    els.rules = $('#accountRules');
    els.tabs = [...document.querySelectorAll('#accountSignedOut .seg button')];
    els.error = $('#accountError');
    els.who = $('#accountWho');
    els.handle = $('#accountHandle');
    els.avatar = $('#accountAvatar');
    els.profileForm = $('#profileForm');
    els.profileName = $('#profileName');
    els.profileUser = $('#profileUser');
    els.syncNote = $('#accountSync');
    els.signOutBtn = $('#accountSignOut');
    els.deleteBtn = $('#accountDelete');
    els.close = [...document.querySelectorAll('[data-close="account"]')];
    session = loadSession();
    renderButton();
    bind();
  }

  async function start() {
    try {
      const cfg = await api('GET', '/config', undefined, 6000);
      googleClientId = cfg.googleClientId || null;
      pushKey = cfg.pushKey || null;
      MarketData.setServer(API_BASE, cfg);
    } catch (e) {
      MarketData.setServer(API_BASE, null);
    }
    hooks.onServerReady();
    refreshFromServer();
  }

  return {
    init,
    start,
    onWatchlistsSaved,
    touched,
    api,
    open,
    isSignedIn: () => !!session,
    pushKey: () => pushKey,
  };
})();
