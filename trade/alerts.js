/*
 * Price alerts. The server checks prices every minute and sends a phone notification (Web Push)
 * when a ticker reaches the alert price, even with the app closed.
 * You enter a price; whether it's "above" or "below" follows from where the price is now.
 * On iPhone, notifications need ChartDesk added to the Home Screen and opened from there (iOS 16.4+).
 * Depends on: Account (account.js) for the server and sign-in.
 */
const Alerts = (() => {
  let hooks = null;
  let alerts = [];
  const els = {};

  const fmt = (v) => hooks.formatPrice(v);
  const shortName = (sym) => sym.slice(sym.indexOf(':') + 1);

  function setError(msg) {
    els.error.textContent = msg || '';
    els.error.classList.toggle('hidden', !msg);
  }

  // ---------- notifications ----------
  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const isIos = () => /iP(hone|ad|od)/.test(navigator.userAgent);
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  function keyBytes(b64) {
    const pad = '='.repeat((4 - (b64.length % 4)) % 4);
    const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(raw, (c) => c.charCodeAt(0));
  }

  async function currentSubscription() {
    if (!pushSupported()) return null;
    const reg = await navigator.serviceWorker.getRegistration('./');
    return reg ? reg.pushManager.getSubscription() : null;
  }

  async function renderPush() {
    els.pushBtn.classList.add('hidden');
    els.testBtn.classList.add('hidden');
    els.howBtn.classList.add('hidden');
    els.push.classList.remove('todo');
    if (!Account.pushKey()) {
      els.pushNote.textContent = 'Notifications are not available on the server right now.';
      return;
    }
    if (!pushSupported()) {
      const needsInstall = isIos() && !isStandalone();
      els.pushNote.textContent = needsInstall
        ? 'On iPhone, notifications need ChartDesk on your Home Screen. Add it, open it from there, and turn them on.'
        : "This browser can't show notifications. Alerts still show here when they go off.";
      els.howBtn.classList.toggle('hidden', !needsInstall);
      els.push.classList.toggle('todo', needsInstall);
      return;
    }
    if (Notification.permission === 'denied') {
      els.pushNote.textContent = 'Notifications are blocked for ChartDesk. Allow them in your phone or browser settings.';
      return;
    }
    const sub = await currentSubscription();
    if (sub && Notification.permission === 'granted') {
      els.pushNote.textContent = 'Notifications are on for this device.';
      els.testBtn.classList.remove('hidden');
      // Links this device to whoever is signed in now.
      Account.api('POST', '/me/push', sub.toJSON()).catch(() => {});
    } else {
      els.pushNote.textContent = 'Notifications are off on this device. Turn them on, or alerts only show inside the app.';
      els.pushBtn.classList.remove('hidden');
      els.push.classList.add('todo');
    }
  }

  async function enablePush() {
    setError('');
    try {
      const reg = await navigator.serviceWorker.register('sw.js', { scope: './' });
      if ((await Notification.requestPermission()) !== 'granted') {
        throw new Error('Notifications were not allowed.');
      }
      const ready = await navigator.serviceWorker.ready;
      const sub = (await ready.pushManager.getSubscription()) ||
        (await ready.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(Account.pushKey()) }));
      await Account.api('POST', '/me/push', sub.toJSON());
      if (reg) await renderPush();
    } catch (e) {
      setError(e.message || 'Could not turn on notifications.');
      renderPush();
    }
  }

  async function sendTest() {
    setError('');
    try {
      await Account.api('POST', '/me/push/test');
      els.pushNote.textContent = 'Test sent. It should arrive in a few seconds.';
    } catch (e) {
      setError(e.message);
    }
  }

  // Signing out stops this device getting the old account's alerts.
  async function onSignedOut() {
    try {
      const sub = await currentSubscription();
      if (sub) await sub.unsubscribe();
    } catch (e) { /* nothing to undo */ }
  }

  // ---------- alert list ----------
  function renderList() {
    els.list.innerHTML = '';
    const sym = hooks.currentSymbol();
    // The open symbol's alerts first, then the rest; alerts that went off go last.
    const sorted = [...alerts].sort((a, b) =>
      (!!a.triggeredAt - !!b.triggeredAt) || ((b.symbol === sym) - (a.symbol === sym)) || (b.createdAt - a.createdAt)
    );
    for (const a of sorted) {
      const li = document.createElement('li');
      li.className = 'alert-row' + (a.triggeredAt ? ' fired' : '');
      const label = document.createElement('button');
      label.type = 'button';
      label.className = 'alert-label';
      label.title = 'Open ' + a.symbol;
      label.textContent = `${shortName(a.symbol)} ${a.op === 'above' ? '≥' : '≤'} ${fmt(a.price)}`;
      label.addEventListener('click', () => {
        hooks.openSymbol(a.symbol);
        close();
      });
      const state = document.createElement('span');
      state.className = 'alert-state';
      state.textContent = a.triggeredAt
        ? `Went off ${new Date(a.triggeredAt * 1000).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })} at ${fmt(a.triggeredPrice)}`
        : 'Waiting';
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'wl-remove';
      rm.title = 'Delete alert';
      rm.textContent = '×';
      rm.addEventListener('click', () => remove(a.id));
      li.append(label, state, rm);
      els.list.appendChild(li);
    }
    els.empty.classList.toggle('hidden', alerts.length > 0);
    const active = alerts.filter((a) => !a.triggeredAt && a.symbol === sym).length;
    els.btn.classList.toggle('has-alert', active > 0);
    if (els.count) { // missing on a page kept from before 29 December
      els.count.textContent = active;
      els.count.classList.toggle('hidden', !active);
    }
    els.btn.setAttribute('aria-label', active ? `Price alerts: ${active} waiting for ${shortName(sym)}` : 'Price alert');
  }

  async function loadList() {
    try {
      const res = await Account.api('GET', '/me/alerts');
      alerts = res.alerts;
      renderList();
    } catch (e) {
      setError(e.message);
    }
  }

  function updateHint() {
    const sym = hooks.currentSymbol();
    const now = hooks.currentPrice();
    const target = parseFloat(els.price.value);
    els.now.textContent = now ? `${shortName(sym)} is at ${fmt(now)}` : shortName(sym);
    if (!target || !now) {
      els.hint.textContent = 'Type a price, or tap how far from now.';
    } else if (target === now) {
      els.hint.textContent = 'That is the current price. Pick a price above or below it.';
    } else {
      els.hint.textContent = `You'll be notified when ${shortName(sym)} ${target > now ? 'rises' : 'falls'} to ${fmt(target)}.`;
    }
  }

  async function add() {
    setError('');
    const sym = hooks.currentSymbol();
    const now = hooks.currentPrice();
    const price = parseFloat(els.price.value);
    if (!(price > 0)) return setError('Enter a price above zero.');
    if (!now) return setError('Wait for the price to load, then try again.');
    if (price === now) return setError('Pick a price above or below the current price.');
    try {
      const a = await Account.api('POST', '/me/alerts', { symbol: sym, op: price > now ? 'above' : 'below', price });
      alerts.unshift(a);
      els.price.value = '';
      updateHint();
      renderList();
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    try {
      await Account.api('DELETE', '/me/alerts/' + id);
      alerts = alerts.filter((a) => a.id !== id);
      renderList();
    } catch (e) {
      setError(e.message);
    }
  }

  // ---------- window ----------
  function open() {
    setError('');
    const signedIn = Account.isSignedIn();
    els.signedOut.classList.toggle('hidden', signedIn);
    els.body.classList.toggle('hidden', !signedIn);
    els.modal.classList.remove('hidden');
    if (!signedIn) return;
    els.price.value = '';
    updateHint();
    renderList();
    loadList();
    renderPush();
  }
  function close() {
    els.modal.classList.add('hidden');
  }

  // Marks the bell when the open symbol has a waiting alert.
  function symbolChanged() {
    renderList();
  }

  function init(options) {
    hooks = options;
    const $ = (s) => document.querySelector(s);
    Object.assign(els, {
      btn: $('#alertBtn'),
      count: $('#alertCount'),
      quick: $('#alertQuick'),
      push: $('#alertPush'),
      modal: $('#alertModal'),
      signedOut: $('#alertSignedOut'),
      signInBtn: $('#alertSignIn'),
      body: $('#alertBody'),
      now: $('#alertNow'),
      form: $('#alertForm'),
      price: $('#alertPrice'),
      hint: $('#alertHint'),
      list: $('#alertList'),
      empty: $('#alertEmpty'),
      pushNote: $('#alertPushNote'),
      pushBtn: $('#alertPushBtn'),
      testBtn: $('#alertTestBtn'),
      howBtn: $('#alertHowBtn'),
      error: $('#alertError'),
    });
    els.btn.addEventListener('click', open);
    els.signInBtn.addEventListener('click', () => {
      close();
      Account.open();
    });
    els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      add();
    });
    els.price.addEventListener('input', updateHint);
    if (els.quick) els.quick.addEventListener('click', (e) => {
      const b = e.target.closest('button'), now = hooks.currentPrice();
      if (!b || !now) return;
      const p = now * (1 + b.dataset.pct / 100);
      els.price.value = p >= 1 ? p.toFixed(2) : String(Number(p.toPrecision(4)));
      updateHint();
    });
    els.pushBtn.addEventListener('click', enablePush);
    els.testBtn.addEventListener('click', sendTest);
    els.howBtn.addEventListener('click', () => {
      close();
      InstallGuide.open();
    });
    document.querySelectorAll('[data-close="alert"]').forEach((b) => b.addEventListener('click', close));
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) close();
    });
  }

  // Called once signed in (or on start when already signed in) so the bell mark is right.
  function refresh() {
    if (Account.isSignedIn()) loadList();
    else {
      alerts = [];
      renderList();
    }
  }

  return { init, refresh, symbolChanged, onSignedOut };
})();
