/*
 * What's new: the megaphone in the top bar, or under More. It opens by itself on a first visit and after each new update;
 * the dot shows until the newest update has been seen.
 * Add an entry to the top of RELEASES when shipping something worth telling people about.
 *
 * Add to Home Screen guide: iPhone and Android steps, opened from What's new (phones only, never
 * inside the installed app) and from the price-alerts window.
 */
const Updates = (() => {
  const RELEASES = [
    {
      id: '2026-12-29',
      date: '29 Dec 2026',
      title: 'Made for the iPhone Duo',
      items: [
        'Price alerts have their own Alert button, always on screen. Fill in a price with one tap, from −5% to +5%.',
        'On the Duo, the main buttons sit under the clock, and the chart gets more room.',
        'Opened upright, the watchlist stays in view below the chart.',
        'Every drawing tool shows its name.',
        'Fixed: the RSI and Stochastic lines were drawn too far left. They now line up with the candles.',
      ],
    },
    {
      id: '2026-12-10',
      date: '10 Dec 2026',
      title: 'Lock drawings and dividend markers',
      items: [
        'Lock your drawings with the padlock in the drawing tools. A tap or drag on a line then moves the chart instead.',
        'D and S markers along the bottom of the chart show dividends and stock splits. Tap or hover one for the details.',
        'Turn the markers on or off under Indicators.',
      ],
    },
    {
      id: '2026-12-04',
      date: '4 Dec 2026',
      title: 'Smoother on iPhone and foldables',
      items: [
        'No more zooming in when you type a drawing price or a ticker.',
        'Toolbar and top bar line up and stay clear of the status bar on wide phones and foldables.',
        'Your account shows just your display name to change; your username stays fixed.',
        "What's new opens by itself when there's something new; the Home Screen guide shows only on phones.",
      ],
    },
    {
      id: '2026-12-03b',
      date: '3 Dec 2026',
      title: 'Drag, rename and install',
      items: [
        'Drag ⋮⋮ to reorder tickers in your watchlist; drag the divider to make the watchlist wider.',
        'Change your display name in your account, including Google accounts.',
        'New guide for adding ChartDesk to your Home Screen.',
        'Uses the whole screen on wide phones and foldables.',
      ],
    },
    {
      id: '2026-12-03',
      date: '3 Dec 2026',
      title: 'Alerts, notes and sharing',
      items: [
        'Price alerts: get a phone notification when a ticker reaches your price.',
        'Notes per ticker (✎), shown in your watchlist.',
        'Share a watchlist with a link.',
        'Pre-market and after-hours prices, 15 minutes delayed.',
        'Sign in to sync watchlists, drawings, notes and settings across devices.',
      ],
    },
  ];
  const SEEN_KEY = 'chartdesk:updatesSeen';
  const els = {};

  function seen() {
    try {
      return localStorage.getItem(SEEN_KEY);
    } catch (e) {
      return null;
    }
  }

  function render() {
    els.list.innerHTML = '';
    for (const r of RELEASES) {
      const li = document.createElement('li');
      const head = document.createElement('div');
      head.className = 'upd-head';
      const title = document.createElement('strong');
      title.textContent = r.title;
      const date = document.createElement('span');
      date.textContent = r.date;
      head.append(title, date);
      const ul = document.createElement('ul');
      for (const item of r.items) {
        const p = document.createElement('li');
        p.textContent = item;
        ul.appendChild(p);
      }
      li.append(head, ul);
      els.list.appendChild(li);
    }
  }

  function markSeen() {
    try {
      localStorage.setItem(SEEN_KEY, RELEASES[0].id);
    } catch (e) { /* storage disabled */ }
    els.dot.classList.add('hidden');
  }

  function open() {
    render();
    els.installRow.classList.toggle('hidden', !InstallGuide.canInstall());
    els.modal.classList.remove('hidden');
    markSeen();
  }
  function close() {
    els.modal.classList.add('hidden');
  }

  function init() {
    const $ = (s) => document.querySelector(s);
    Object.assign(els, {
      btn: $('#updatesBtn'),
      dot: $('#updatesDot'),
      modal: $('#updatesModal'),
      list: $('#updatesList'),
      installRow: $('#updatesInstall'),
    });
    // A first visit has nothing "new" to show: note the latest release and only open for later ones.
    if (seen() === null) { try { localStorage.setItem(SEEN_KEY, RELEASES[0].id); } catch (e) { /* storage disabled */ } }
    const unseen = seen() !== null && seen() !== RELEASES[0].id;
    els.dot.classList.toggle('hidden', !unseen);
    // Opens by itself for anything new, unless the visit came from a shared-watchlist link.
    if (unseen && !new URLSearchParams(location.search).has('list')) {
      setTimeout(() => {
        if (!document.querySelector('.modal:not(.hidden)')) open();
      }, 1500);
    }
    els.btn.addEventListener('click', open);
    $('#updatesInstallBtn').addEventListener('click', () => {
      close();
      InstallGuide.open();
    });
    document.querySelectorAll('[data-close="updates"]').forEach((b) => b.addEventListener('click', close));
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) close();
    });
  }

  return { init };
})();

const InstallGuide = (() => {
  const SEEN_KEY = 'chartdesk:installSeen';
  const STEPS = {
    ios: [
      ['Open this page in <b>Safari</b>.', 'Other iPhone browsers can do it too, but Safari is the most reliable.'],
      ['Tap the <b>Share</b> button <span class="ig-ico">⬆︎</span>.', 'It is at the bottom of the screen. On newer iPhones, tap <b>•••</b> first, then <b>Share</b>.'],
      ['Scroll down and tap <b>Add to Home Screen</b> <span class="ig-ico">⊞</span>.', ''],
      ['Tap <b>Add</b>, then open <b>ChartDesk</b> from your Home Screen.', 'Open it from the icon from now on. Price-alert notifications only work there.'],
    ],
    android: [
      ['Open this page in <b>Chrome</b>.', ''],
      ['Tap the menu <span class="ig-ico">⋮</span> at the top right.', ''],
      ['Tap <b>Add to Home screen</b> or <b>Install app</b>.', ''],
      ['Tap <b>Install</b>, then open <b>ChartDesk</b> from your Home Screen.', ''],
    ],
  };
  let deferredPrompt = null;
  let platform = 'ios';
  const els = {};

  const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  const isAndroid = () => /android/i.test(navigator.userAgent);
  // In-app browsers (Instagram, Facebook, LINE...) can't add to the Home Screen at all.
  const isInAppBrowser = () => /FBAN|FBAV|Instagram|Line\/|GSA\/|; wv\)/i.test(navigator.userAgent);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // offered as a button in the guide instead of Chrome's own banner
    deferredPrompt = e;
    if (els.installNow) els.installNow.classList.toggle('hidden', platform !== 'android');
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    markSeen();
    close();
  });

  function markSeen() {
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch (e) { /* storage disabled */ }
  }

  function render() {
    els.tabs.forEach((t) => {
      const on = t.dataset.platform === platform;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    els.steps.innerHTML = STEPS[platform]
      .map(([main, sub], i) => `<li><span class="ig-num">${i + 1}</span><div><div>${main}</div>${sub ? `<p>${sub}</p>` : ''}</div></li>`)
      .join('');
    els.installNow.classList.toggle('hidden', !(platform === 'android' && deferredPrompt));
    els.inApp.classList.toggle('hidden', !isInAppBrowser());
  }

  function open() {
    platform = isAndroid() ? 'android' : 'ios';
    render();
    els.modal.classList.remove('hidden');
  }
  function close() {
    els.modal.classList.add('hidden');
    markSeen();
  }

  function init() {
    const $ = (s) => document.querySelector(s);
    Object.assign(els, {
      modal: $('#installModal'),
      steps: $('#installSteps'),
      installNow: $('#installNow'),
      inApp: $('#installInApp'),
      tabs: [...document.querySelectorAll('#installModal .seg button')],
    });
    els.tabs.forEach((t) => t.addEventListener('click', () => {
      platform = t.dataset.platform;
      render();
    }));
    els.installNow.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => {});
      deferredPrompt = null;
      render();
    });
    document.querySelectorAll('[data-close="install"]').forEach((b) => b.addEventListener('click', close));
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) close();
    });

  }

  // Phones only (computers don't need it), and not once it's already installed.
  const canInstall = () => (isIos() || isAndroid()) && !isInstalled();

  return { init, open, isInstalled, canInstall };
})();
