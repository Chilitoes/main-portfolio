/*
 * Crate: vinyl collection tracker (alstonshi.com/vinyl).
 * Talks to crate-api on the home server (Discogs lookups, prices, accounts, friends).
 * Routes (hash): #/crate, #/wishlist, #/add, #/feed, #/me, #/u/<username>.
 * The session token is kept in localStorage under 'crate:session'.
 */
(() => {
  const API = 'https://alston-b550mh.tail8c7cb3.ts.net/crate-api';
  const SESSION_KEY = 'crate:session';
  const PREFS_KEY = 'crate:prefs';
  const $ = (s, root = document) => root.querySelector(s);
  const view = $('#view');

  const state = {
    session: load(SESSION_KEY),
    config: null,
    mine: null, // { collection: [], wishlist: [] } for the signed-in user
    prefs: { sort: 'value', colored: false, genre: '', q: '', tab: 'records', ...(load(PREFS_KEY) || {}) },
  };

  // ---------- helpers ----------
  function load(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null');
    } catch (e) {
      return null;
    }
  }
  function save(key, value) {
    try {
      if (value == null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage disabled */ }
  }
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const money = (v, cur = true) => {
    if (v == null) return '—';
    // One format for every amount: always two decimals (S$212.00 next to S$18.67, not S$212).
    const n = v.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (cur ? 'S$' : '') + n;
  };
  const pct = (now, then) => (now != null && then ? ((now - then) / then) * 100 : null);
  const pctHtml = (p) => (p == null || !isFinite(p) ? '' : `<span class="${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '▲' : '▼'} ${Math.abs(p).toFixed(1)}%</span>`);
  const abs = (url) => (url && url.startsWith('photos/') ? API + '/' + url : url);
  // The server says which preview belongs to which track (i: its place in the track list), and which songs only have a video.
  const songAt = (pv, i) => { const s = (pv.tracks || []).find((t) => t.i === i); return s ? s.preview : null; };
  const videoAt = (pv, i) => { const v = (pv.videos || []).find((t) => t.i === i); return v && /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v.uri) ? v.uri : null; };
  const asVideo = (btn, uri, title) => {
    btn.disabled = false; btn.classList.add('video'); btn.textContent = '↗';
    btn.setAttribute('aria-label', `Listen to ${title} on YouTube`); btn.title = 'Listen on YouTube';
    btn.onclick = () => { stopPreview(); window.open(uri, '_blank', 'noopener'); };
  };
  const art = (url, alt = '') => (url = abs(url), url ? `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer">` : '<div class="noart">♪</div>');
  const initial = (name) => esc((name || '?').trim().charAt(0).toUpperCase());
  const ago = (sec) => {
    const d = Math.floor(Date.now() / 1000) - sec;
    if (d < 3600) return Math.max(1, Math.floor(d / 60)) + 'm ago';
    if (d < 86400) return Math.floor(d / 3600) + 'h ago';
    return Math.floor(d / 86400) + 'd ago';
  };
  function toast(msg, onTap, ms = 2600) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    t.classList.toggle('tappable', !!onTap);
    t.onclick = onTap ? () => { t.classList.add('hidden'); onTap(); } : null;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.add('hidden'), ms);
  }

  async function api(method, path, body) {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (state.session) headers.Authorization = 'Bearer ' + state.session.token;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    let res;
    try {
      res = await fetch(API + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: ctrl.signal });
    } catch (e) {
      throw new Error("Couldn't reach Crate. Check your connection.");
    } finally {
      clearTimeout(timer);
    }
    let json = {};
    try {
      json = await res.json();
    } catch (e) { /* empty */ }
    if (res.status === 401 && state.session && path !== '/auth/login') {
      setSession(null);
    }
    if (!res.ok) {
      const err = new Error(typeof json.detail === 'string' ? json.detail : `Something went wrong (HTTP ${res.status}).`);
      err.status = res.status;
      throw err;
    }
    return json;
  }

  function syncAuthNav() {
    document.body.classList.toggle('signed-out', !state.session);
  }
  function setSession(s) {
    state.session = s;
    state.mine = null;
    save(SESSION_KEY, s);
    syncAuthNav();
  }
  syncAuthNav();
  const navSignIn = $('#navSignIn');
  if (navSignIn) navSignIn.onclick = () => openSignIn();

  // ---------- sheet ----------
  const sheet = $('#sheet');
  function openSheet(html, mount) {
    $('#sheetBody').innerHTML = html;
    sheet.classList.remove('hidden');
    if (mount) mount($('#sheetBody'));
  }
  function closeSheet() {
    stopPreview();
    sheet.classList.add('hidden');
    $('#sheetBody').innerHTML = '';
  }
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('[data-close]')) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#scanner').classList.contains('hidden')) stopScan();
      else closeSheet();
    }
  });

  // ---------- data ----------
  async function loadMine(force) {
    if (!state.session) return null;
    if (state.mine && !force) return state.mine;
    const res = await api('GET', '/me/records');
    res.records.forEach(fixUrls);
    state.mine = {
      collection: res.records.filter((r) => r.list === 'collection'),
      wishlist: res.records.filter((r) => r.list === 'wishlist'),
    };
    return state.mine;
  }
 // Uploaded photos come back as server-relative paths; make them full URLs everywhere.
  function fixUrls(r) {
    for (const k of ['cover', 'thumb', 'hdCover', 'labelImg']) if (r[k]) r[k] = abs(r[k]);
    return r;
  }
  const ownsRelease = (releaseId, list) => !!state.mine && state.mine[list].some((r) => r.releaseId === releaseId);

  function unmarkWished(btn, label) {
    if (!btn) return;
    btn.classList.remove('wished');
    btn.textContent = label;
    btn.disabled = false;
  }
  // Tap -> the heart turns red and pops at once; markWished(btn, record) again records the saved row.
  async function addToWishlist(btn, releaseId, label) {
    markWished(btn);
    try {
      const added = await api('POST', '/me/records', { releaseId, list: 'wishlist' });
      markWished(null, added);
      toast('Added to your wishlist');
      return added;
    } catch (e) {
      unmarkWished(btn, label);
      throw e;
    }
  }
  // A wishlist add shows straight away: the heart turns red and pops, and the nav's Wishlist bumps.
  function markWished(btn, record) {
    if (record) {
      if (state.mine) state.mine.wishlist.push(record);
      else loadMine(true).catch(() => {}); // not loaded yet: fetch it, so the heart stays red when you come back
      return;
    }
    if (btn) {
      btn.classList.add('wished');
      btn.textContent = '♥ On your wishlist';
      btn.disabled = true;
      btn.classList.remove('heart-pop');
      void btn.offsetWidth;
      btn.classList.add('heart-pop');
    }
    const nav = document.querySelector('.nav-item[data-tab="wishlist"]');
    if (nav) {
      nav.classList.remove('bump');
      void nav.offsetWidth;
      nav.classList.add('bump');
      if (!nav.querySelector('.badge-dot')) nav.insertAdjacentHTML('beforeend', '<span class="badge-dot"></span>');
      setTimeout(() => nav.classList.remove('bump'), 700);
    }
  }


  // ---------- dropdown chips ----------
  // A <select> must be 16px on a phone or iOS zooms in when it's tapped, which made Genre and Sort bigger
  // than the other chips. Draw them as normal chips and lay the real <select>, invisible, over the top:
  // tapping still opens the native picker, with no zoom.
  function upgradeSelects(root) {
    root.querySelectorAll('select.chip').forEach((sel) => {
      const wrap = document.createElement('span');
      wrap.className = 'chip chip-select';
      const label = document.createElement('span');
      const show = () => { label.textContent = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : ''; };
      sel.classList.remove('chip');
      sel.classList.add('chip-native');
      sel.replaceWith(wrap);
      wrap.append(label, sel);
      sel.addEventListener('change', show);
      show();
    });
  }
  // At most once a frame, and only when a dropdown chip is actually waiting (the crate rewrites text constantly).
  let upgradePending = false;
  new MutationObserver(() => {
    if (upgradePending) return;
    upgradePending = true;
    requestAnimationFrame(() => { upgradePending = false; if (view.querySelector('select.chip')) upgradeSelects(view); });
  }).observe(view, { childList: true, subtree: true });

  // ---------- router ----------
  const routes = {
    crate: renderCrate,
    wishlist: renderWishlist,
    add: renderAdd,
    feed: renderFeed,
    me: renderMe,
    u: renderUser,
  };
  // Shown while a page loads (and baked into index.html for the very first paint) instead of a blank view.
  const SKELETON = '<div class="skel" aria-busy="true" aria-label="Loading"><div class="skel-bar w45"></div><div class="skel-bar w25"></div><div class="skel-chips"><i></i><i></i><i></i><i></i></div><div class="skel-sleeve"></div><div class="skel-bar w35 c"></div></div>';
  function route() {
    const [, name = 'crate', arg] = (location.hash || '#/crate').split('/');
    const fn = routes[name] || renderCrate;
    document.querySelectorAll('.nav-item').forEach((a) => a.classList.toggle('active', a.dataset.tab === (name === 'u' ? '' : name)));
    if (name === 'wishlist') document.querySelectorAll('.badge-dot').forEach((d) => d.remove());
    closeSheet();
    view.className = 'view';
    view.innerHTML = SKELETON;
    window.scrollTo(0, 0);
    Promise.resolve(fn(arg ? decodeURIComponent(arg) : undefined)).catch((e) => {
      view.innerHTML = `<div class="empty"><h3>Something went wrong</h3><p>${esc(e.message)}</p><button class="btn" id="retry">Try again</button></div>`;
      $('#retry').onclick = route;
    });
  }
  window.addEventListener('hashchange', route);
  // Goes to a page; when already there, hashchange won't fire, so render directly.
  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  // ---------- landing (signed out) ----------
  // Signed-out pages: each tab says what it does once you sign in.
  const LANDINGS = {
    crate: {
      title: 'Your records, <em>valued.</em>',
      text: 'Your crate is your whole collection, worth today in SGD.',
      points: [['Flip through it.', 'Scroll a 3D crate of your sleeves; tap one to pull the record out and play previews.'],
        ['Know what it\'s worth.', 'Live Discogs prices, 30-day changes, a value chart and what you paid.'],
        ['See every detail.', 'Real disc colours and centre labels, condition, notes and stats.']],
    },
    feed: {
      title: 'See what friends <em>are spinning.</em>',
      text: 'Add friends and keep up with their crates.',
      points: [['Friend requests.', 'Send a request; they accept or reject it, and you both get a notification.'],
        ['A feed of new records.', 'See what your friends add and what they want.'],
        ['Browse their crates.', 'Open a friend\'s crate and wishlist, and add anything to your own.']],
    },
    add: {
      title: 'Start your <em>crate.</em>',
      text: 'Add records in seconds, and preview them before you buy.',
      points: [['Search or scan.', 'Search Discogs by artist, album or catalogue number, or scan the barcode on the sleeve.'],
        ['Pick your exact pressing.', 'Every vinyl, CD and cassette version, with colours, years and countries.'],
        ['Listen while you shop.', 'Scan a record in a shop and play its tracks before you decide.']],
    },
    wishlist: {
      title: 'Want it? <em>Track it.</em>',
      text: 'Keep a list of records you\'re after.',
      points: [['Today\'s prices.', 'See the lowest price for everything you want, and the total.'],
        ['Got it?', 'Move a record from your wishlist into your crate with one tap.'],
        ['Friends can see it.', 'Handy for gift ideas.']],
    },
    me: {
      title: 'Your <em>profile.</em>',
      text: 'Your name, your link and your settings.',
      points: [['Share your crate.', 'Send friends a link to your collection.'],
        ['Import from Discogs.', 'Bring in a collection and wishlist you already keep there.'],
        ['Private where it matters.', 'What you paid is only ever visible to you.']],
    },
  };
  function landing(kind = 'crate') {
    const l = LANDINGS[kind] || LANDINGS.crate;
    const isMouse = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    view.innerHTML = `
      <section class="landing">
        <h1>${l.title}</h1>
        <p>${l.text}</p>
      </section>
      ${kind === 'crate' ? `<section class="demo"><h2 class="demo-head">Try it: ${isMouse ? 'click' : 'tap'} the front record to play it.</h2><div id="demoBox"></div></section>` : ''}
      <section class="landing landing-more">
        <ul class="feature-list">${l.points.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul>
        <button class="btn primary" id="startBtn">Sign in or create an account</button>
      </section>`;
    $('#startBtn').onclick = () => openSignIn();
    if (kind === 'crate') showDemo();
  }

  // A sample crate of well-known albums, so visitors can try the 3D crate before signing in.
  async function showDemo() {
    const box = $('#demoBox');
    if (!box) return;
    // The last sample crate is kept in this browser, so a repeat visit shows it at once; the fresh copy
    // (prices change daily) is saved for next time and only remounted if this visit had nothing to show.
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem('crate-demo') || 'null'); } catch (e) {}
    const mount = (records) => {
      records.forEach(fixUrls);
      box.innerHTML = '';
      Dig.mount(box, records, {
        art, esc, money, pctHtml, pct,
        maxHeight: window.innerWidth >= 900 ? 400 : 480,
        onDetails: () => { toast('Sign in to start your own crate'); openSignIn(); },
        tracks: async (r) => {
          const [rel, pv] = await Promise.all([api('GET', '/releases/' + r.releaseId), api('GET', `/releases/${r.releaseId}/previews`).catch(() => ({ tracks: [] }))]);
          return { tracklist: rel.tracklist || [], songAt: (i) => songAt(pv, i), videoAt: (i) => videoAt(pv, i), asVideo };
        },
      });
    };
    if (cached?.records?.length) mount(cached.records);
    else {
      // As tall as the crate will be (see fit() in dig.js), so the text below stays where it is.
      const max = window.innerWidth >= 900 ? 400 : 480, rest = window.innerHeight - box.getBoundingClientRect().top - window.scrollY - 64 - 16;
      box.style.minHeight = 64 + Math.min(max, rest >= 340 ? rest : Math.max(300, window.innerHeight - 32)) + 'px';
      box.innerHTML = '<div class="skel"><div class="skel-sleeve"></div><div class="skel-bar w35 c"></div></div>';
    }
    try {
      const { records } = await api('GET', '/demo');
      if (!records.length) { if (!cached) box.closest('.demo')?.remove(); return; }
      try { localStorage.setItem('crate-demo', JSON.stringify({ records })); } catch (e) {}
      if (!cached?.records?.length && $('#demoBox') === box) mount(records);
    } catch (e) { if (!cached) box.closest('.demo')?.remove(); }
  }

  // ---------- collection views ----------
  function filtered(records) {
    const p = state.prefs;
    const q = p.q.trim().toLowerCase();
    let out = records.filter((r) =>
      (!p.colored || r.colored) &&
      (!p.genre || r.genres.includes(p.genre)) &&
      (!q || `${r.title} ${r.artist} ${r.label || ''} ${r.year || ''}`.toLowerCase().includes(q))
    );
    const by = {
      value: (a, b) => (b.value ?? -1) - (a.value ?? -1),
      added: (a, b) => b.addedAt - a.addedAt,
      artist: (a, b) => a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title),
      year: (a, b) => (b.year || 0) - (a.year || 0),
      change: (a, b) => (pct(b.value, b.value30) ?? -999) - (pct(a.value, a.value30) ?? -999),
    }[p.sort] || ((a, b) => 0);
    return out.sort(by);
  }

  function recordRow(r) {
    const tags = [r.year, r.genres[0]].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join('') + (r.colored ? '<span class="c">Coloured</span>' : '');
    const change = pct(r.value, r.value30);
    return `
      <li class="rec" data-id="${r.id}">
        <div class="sleeve lp-sleeve"><span class="lp" style="background:${Dig.vinylLook(r.colored ? r.color || r.format : '', r.cover).background}"><span class="lp-label" style="background-image:url('${esc(r.labelImg || r.thumb || r.cover || '')}')"></span></span>${art(r.thumb || r.cover, r.title)}</div>
        <div style="min-width:0;padding-right:64px">
          <p class="rec-title">${esc(r.title)}</p>
          <p class="rec-artist">${esc(r.artist)}</p>
          <div class="rec-meta">${tags}</div>
        </div>
        <div class="rec-value ${r.value == null ? 'none' : ''}">
          ${r.value != null ? `<div class="v">${money(r.value)}</div>${change != null ? `<div class="c">${pctHtml(change)}</div>` : ''}`
            : `<div class="na">${r.priceAt ? 'No listings' : 'Pricing…'}</div>`}
        </div>
      </li>`;
  }

  // Renders a collection (or wishlist) with totals, filters and the records/stats tabs.
  async function collectionPage(records, { owner, username, list, title, rerender }) {
    const genres = [...new Set(records.flatMap((r) => r.genres))].sort();
    if (state.prefs.genre && !genres.includes(state.prefs.genre)) state.prefs.genre = '';
    const valued = records.filter((r) => r.value != null);
    const total = valued.reduce((s, r) => s + r.value, 0);
    const unpriced = records.length - valued.length;
    const paidOnes = owner ? records.filter((r) => r.paid != null && r.value != null) : [];
    const paidTotal = paidOnes.reduce((s, r) => s + r.paid, 0);
    const paidValue = paidOnes.reduce((s, r) => s + r.value, 0);
    const colored = records.filter((r) => r.colored).length;
    const isWish = list === 'wishlist';
    const tab = isWish ? 'records' : 'dig'; // the crate is always Dig, with stats further down

    view.innerHTML = `
      <header class="page-head ${tab === 'dig' ? 'compact' : ''}">
        <div class="eyebrow">${esc(title)}</div>
        <hr class="rule">
        <div class="big-value"><span class="cur">S$</span>${money(total, false)}</div>
        ${tab === 'dig' && records.length ? '<div class="seg crate-tabs" role="tablist"><button data-v="crate" class="on">Crate</button><button data-v="list">List</button><button data-v="stats">Stats</button></div>' : ''}
        <p class="sub">${isWish ? 'to buy everything at today\'s lowest prices' : `${records.length} record${records.length === 1 ? '' : 's'}`}${unpriced ? ` · ${unpriced} with no listings, not counted` : ''}</p>
        ${owner && !isWish ? `<div class="chip-row"><span class="chip solid">${paidOnes.length
          ? `Paid ${money(paidTotal)} · ${pctHtml(pct(paidValue, paidTotal))}`
          : 'Add what you paid to see your returns'}</span></div>` : ''}

      </header>
      ${tab === 'dig' && records.length ? `<div class="crate-bar"><span class="t">${esc(title)}</span><span class="v">S$${money(total, false)}</span>
        <div class="seg crate-tabs"><button data-v="crate" class="on">Crate</button><button data-v="list">List</button><button data-v="stats">Stats</button></div></div>` : ''}
      <div id="tabBody"></div>`;

    view.querySelectorAll('.seg button').forEach((b) => (b.onclick = () => {
      state.prefs.tab = b.dataset.tab;
      save(PREFS_KEY, state.prefs);
      if (rerender) rerender();
      else collectionPage(records, { owner, username, list, title });
    }));

    const body = $('#tabBody');
    if (tab === 'dig') {
      if (!records.length) {
        body.innerHTML = owner
          ? `<div class="empty"><h3>Your crate is empty</h3><p>Search for a record or scan its barcode to add it.</p><a class="btn primary" href="#/add">Add a record</a>
              <p style="margin-top:14px">Already on Discogs? <a href="#/me" style="color:var(--accent)">Import your collection</a>.</p></div>`
          : '<div class="empty"><h3>Nothing here yet</h3></div>';
        return;
      }
      body.innerHTML = `
        <div class="crate-layout" data-view="crate">
          <div class="crate-total"><div class="eyebrow">${esc(title)}</div><div class="big-value"><span class="cur">S$</span>${money(total, false)}</div>
            <p class="sub">${records.length} record${records.length === 1 ? '' : 's'}${unpriced ? ` · ${unpriced} with no listings` : ''}</p></div>
          <div class="chip-row dig-filters">
            ${records.length >= 2 ? '<button class="chip shuffle-chip" id="shuffleBtn" title="Let Crate pick a record to play">⤨ Shuffle</button>' : ''}
            <button class="chip ${state.prefs.colored ? 'on' : ''}" id="fColored"><span class="dot colored"></span>Coloured <span class="n">${colored}</span></button>
            ${genres.length > 1 ? `<select class="chip" id="fGenre"><option value="">All genres</option>${genres.map((g) => `<option ${g === state.prefs.genre ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>` : ''}
            <select class="chip" id="fSort">${[['value', 'Value'], ['added', 'Recently added'], ['change', '30-day change'], ['artist', 'Artist A–Z'], ['year', 'Newest']]
              .map(([v, l]) => `<option value="${v}" ${state.prefs.sort === v ? 'selected' : ''}>Sort: ${l}</option>`).join('')}</select>
          </div>
          <div id="digBox"></div>
          <div id="listBox" class="list-view">
            <section class="pf" id="pf"></section>
            <div class="searchbar"><span class="muted">⌕</span><input id="listQ" type="search" placeholder="Search this crate" value="${esc(state.prefs.q)}"></div>
            <ul class="records" id="recList"></ul>
          </div>
          <aside class="crate-side"><div class="section-title">Your crate in numbers</div><div id="statsBox"></div></aside>
        </div>`;
      // Phones: Crate and Stats are separate views, so scrolling the crate never scrolls the page.
      // Wide screens show both side by side (the tabs are hidden there).
      view.querySelectorAll('.crate-tabs button').forEach((b) => (b.onclick = () => {
        view.querySelectorAll('.crate-tabs button').forEach((x) => x.classList.toggle('on', x.dataset.v === b.dataset.v));
        $('.crate-layout').dataset.view = b.dataset.v;
        window.scrollTo(0, 0);
        if (b.dataset.v === 'crate') window.dispatchEvent(new Event('resize'));
        else if (b.dataset.v === 'list') { drawList(); drawPortfolio(); }
        else revealOnScroll($('#statsBox'));
      }));
      // Phones: once the header's Crate | List | Stats switch scrolls off the top, a slim bar with it slides in.
      const bar = view.querySelector('.crate-bar'), headTabs = view.querySelector('.page-head .crate-tabs');
      if (bar && headTabs && 'IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(headTabs);
      }
      // Portfolio card at the top of List: total, 30-day change, value-over-time chart with ranges.
      let pfHistory = null, pfRange = 30;
      const drawPortfolio = async () => {
        const box = $('#pf');
        if (!box) return;
        if (!pfHistory) {
          box.innerHTML = '<div class="spinner"></div>';
          try { pfHistory = (await api('GET', `/users/${encodeURIComponent(username)}/history`)).history; } catch (e) { pfHistory = []; }
        }
        const today = { day: new Date().toISOString().slice(0, 10), value: total };
        const all = [...pfHistory.filter((h) => h.day !== today.day), today];
        const cutoff = new Date(Date.now() - pfRange * 86400000).toISOString().slice(0, 10);
        const pts = pfRange ? all.filter((h) => h.day >= cutoff) : all;
        const series = pts.length > 1 ? pts : [{ ...pts[0], day: cutoff }, ...pts];
        const first = series[0].value, diff = total - first, pc = first ? (diff / first) * 100 : 0;
        const rangeName = { 7: '7 days', 30: '30 days', 90: '3 months', 180: '6 months', 0: 'all time' }[pfRange];
        const vals = series.map((p) => p.value);
        let lo = Math.min(...vals), hi = Math.max(...vals);
        if (hi - lo < hi * 0.02) { lo -= hi * 0.05 || 1; hi += hi * 0.05 || 1; } // flat line sits mid-chart
        const X = (i) => (series.length === 1 ? 100 : (i / (series.length - 1)) * 100);
        const Y = (v) => 92 - ((v - lo) / (hi - lo)) * 80;
        const line = series.map((p, i) => `${X(i).toFixed(2)},${Y(p.value).toFixed(2)}`).join(' ');
        const up = diff >= 0;
        box.innerHTML = `
          <div class="eyebrow">Portfolio value</div>
          <div class="pf-value">${money(total)}</div>
          <p class="pf-note">Lowest Discogs listings, an estimate, not an appraisal${unpriced ? ` · ${unpriced} with no listings, not counted` : ''}</p>
          <p class="pf-change ${up ? 'up' : 'down'}">${up ? '+' : '−'}${money(Math.abs(diff))} (${up ? '+' : '−'}${Math.abs(pc).toFixed(1)}%) <span class="muted">in the last ${rangeName}</span></p>
          <div class="pf-chart ${up ? 'up' : 'down'}">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Collection value over time">
              <defs><linearGradient id="pfFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
              <polygon points="0,100 ${line} 100,100" fill="url(#pfFill)"/>
              <polyline points="${line}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
            </svg>
            <span class="pf-dot" style="left:100%;top:${Y(total)}%"></span>
            <span class="pf-hi">${money(Math.max(...vals))}</span><span class="pf-lo">${money(Math.min(...vals))}</span>
          </div>
          <div class="pf-ranges">${[[7, '7D'], [30, '1M'], [90, '3M'], [180, '6M'], [0, 'All']].map(([d, l]) => `<button class="chip ${pfRange === d ? 'on' : ''}" data-r="${d}">${l}</button>`).join('')}</div>
          ${all.length < 3 ? '<p class="pf-note" style="text-align:center">The chart fills in day by day as Crate tracks prices.</p>' : ''}`;
        box.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { pfRange = Number(b.dataset.r); drawPortfolio(); }));
      };
      // List: every record, with search, the same filters and sort as the crate.
      const drawList = () => {
        const rows = filtered(records);
        $('#recList').innerHTML = rows.length ? rows.map(recordRow).join('') : '<li class="empty">No records match.</li>';
      };
      $('#listQ').oninput = (e) => { state.prefs.q = e.target.value; drawList(); };
      $('#recList').onclick = (e) => {
        const li = e.target.closest('.rec');
        if (li) openRecord(records.find((r) => r.id === Number(li.dataset.id)), { owner, onChange: rerender || route });
      };
      const mountDig = () => {
        drawList();
        // The crate ignores the List search box; filters and sort apply to both.
        const q = state.prefs.q;
        state.prefs.q = '';
        const rows = filtered(records);
        state.prefs.q = q;
        if (!rows.length) { dig = null; $('#digBox').innerHTML = '<div class="empty">No records match.</div>'; return; }
        dig = Dig.mount($('#digBox'), rows, {
          art, esc, money, pctHtml, pct,
          onDetails: (r) => openRecord(r, { owner, onChange: rerender || route }),
          tracks: async (r) => {
            const [rel, pv] = await Promise.all([api('GET', '/releases/' + r.releaseId), api('GET', `/releases/${r.releaseId}/previews`).catch(() => ({ tracks: [] }))]);
            return { tracklist: rel.tracklist || [], songAt: (i) => songAt(pv, i), videoAt: (i) => videoAt(pv, i), asVideo };
          },
        });
      };
      let dig = null;
      if ($('#shuffleBtn')) $('#shuffleBtn').onclick = () => {
        if (!dig) return;
        // From List view, go back to the crate first so you see it flip to the pick.
        const tabBtn = view.querySelector('.page-head .crate-tabs button[data-v="crate"]');
        if ($('.crate-layout').dataset.view !== 'crate' && tabBtn) tabBtn.click();
        requestAnimationFrame(() => dig.shuffle());
      };
      const savePrefs = () => save(PREFS_KEY, state.prefs);
      $('#fColored').onclick = (e) => { state.prefs.colored = !state.prefs.colored; e.currentTarget.classList.toggle('on', state.prefs.colored); savePrefs(); mountDig(); };
      if ($('#fGenre')) $('#fGenre').onchange = (e) => { state.prefs.genre = e.target.value; savePrefs(); mountDig(); };
      $('#fSort').onchange = (e) => { state.prefs.sort = e.target.value; savePrefs(); mountDig(); };
      view.classList.add('fit'); // the crate fills the screen, so no extra room below it
      mountDig();
      await statsView($('#statsBox'), records, { owner, username });
      revealOnScroll($('#statsBox'));
      return;
    }

    if (!records.length) {
      body.innerHTML = owner
        ? `<div class="empty"><h3>${isWish ? 'Nothing on your wishlist yet' : 'Your crate is empty'}</h3>
            <p>${isWish ? 'Add records you want and keep an eye on their prices.' : 'Search for a record or scan its barcode to add it.'}</p>
            <a class="btn primary" href="#/add">Add a record</a>
            ${isWish ? '' : '<p style="margin-top:14px">Already on Discogs? <a href="#/me" style="color:var(--accent)">Import your collection</a>.</p>'}</div>`
        : `<div class="empty"><h3>Nothing here yet</h3></div>`;
      return;
    }

    body.innerHTML = `
      <div class="searchbar"><span class="muted">⌕</span><input id="filterQ" type="search" placeholder="Search ${isWish ? 'the wishlist' : 'this crate'}" value="${esc(state.prefs.q)}"></div>
      <div class="chip-row">
        <button class="chip ${state.prefs.colored ? 'on' : ''}" id="fColored"><span class="dot colored"></span>Coloured <span class="n">${colored}</span></button>
        ${genres.length > 1 ? `<select class="chip" id="fGenre"><option value="">All genres</option>${genres.map((g) => `<option ${g === state.prefs.genre ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>` : ''}
        <select class="chip" id="fSort">
          ${[['value', 'Value'], ['added', 'Recently added'], ['change', '30-day change'], ['artist', 'Artist A–Z'], ['year', 'Newest']]
            .map(([v, l]) => `<option value="${v}" ${state.prefs.sort === v ? 'selected' : ''}>Sort: ${l}</option>`).join('')}
        </select>
      </div>
      <ul class="records" id="recList"></ul>`;

    const draw = () => {
      const rows = filtered(records);
      $('#recList').innerHTML = rows.length ? rows.map(recordRow).join('') : '<li class="empty">No records match.</li>';
    };
    const savePrefs = () => save(PREFS_KEY, state.prefs);
    $('#filterQ').oninput = (e) => { state.prefs.q = e.target.value; draw(); };
    $('#fColored').onclick = (e) => { state.prefs.colored = !state.prefs.colored; e.currentTarget.classList.toggle('on', state.prefs.colored); savePrefs(); draw(); };
    if ($('#fGenre')) $('#fGenre').onchange = (e) => { state.prefs.genre = e.target.value; savePrefs(); draw(); };
    $('#fSort').onchange = (e) => { state.prefs.sort = e.target.value; savePrefs(); draw(); };
    $('#recList').onclick = (e) => {
      const li = e.target.closest('.rec');
      if (li) openRecord(records.find((r) => r.id === Number(li.dataset.id)), { owner, onChange: () => route() });
    };
    draw();
  }

  // Cards fade up as they scroll into view.
  function revealOnScroll(root) {
    const items = root.querySelectorAll('.reveal, .card');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    items.forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', `${(i % 3) * 70}ms`); io.observe(el); });
  }

  // ---------- stats ----------
  function lineChart(points) {
    if (points.length < 2) return '<p class="muted" style="margin:0">The chart fills in day by day as Crate tracks prices.</p>';
    const vals = points.map((p) => p.value);
    const min = Math.min(...vals), max = Math.max(...vals);
    const span = max - min || 1;
    const xy = points.map((p, i) => [(i / (points.length - 1)) * 100, 95 - ((p.value - min) / span) * 85]);
    const line = xy.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
    return `<svg class="chart" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Collection value over time">
        <polygon class="area" points="0,100 ${line} 100,100"/><polyline class="line" points="${line}"/></svg>
      <div class="chart-axis"><span>${esc(points[0].day)}</span><span>${money(min)} – ${money(max)}</span><span>${esc(points[points.length - 1].day)}</span></div>`;
  }
  function bars(counts) {
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const top = entries.length ? entries[0][1] : 1;
    return `<div class="bars">${entries.map(([k, n]) => `<div class="bar"><span>${esc(k)}</span><div class="track"><div class="fill" style="width:${(n / top) * 100}%"></div></div><b>${n}</b></div>`).join('') || '<p class="muted" style="margin:0">Nothing yet.</p>'}</div>`;
  }
  function miniList(items, valueFn) {
    return `<ul class="mini">${items.map((r) => `<li data-id="${r.id}">${art(r.thumb || r.cover)}<div style="min-width:0"><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div></div><div class="v">${valueFn(r)}</div></li>`).join('') || '<li class="muted">Nothing yet.</li>'}</ul>`;
  }
  async function statsView(body, records, { owner, username }) {
    const count = (fn) => records.reduce((m, r) => { for (const k of [].concat(fn(r)).filter(Boolean)) m[k] = (m[k] || 0) + 1; return m; }, {});
    const valued = records.filter((r) => r.value != null);
    const top = [...valued].sort((a, b) => b.value - a.value).slice(0, 5);
    const gainers = owner
      ? records.filter((r) => r.paid && r.value != null).map((r) => ({ ...r, g: pct(r.value, r.paid) })).sort((a, b) => b.g - a.g).slice(0, 5)
      : valued.filter((r) => r.value30).map((r) => ({ ...r, g: pct(r.value, r.value30) })).sort((a, b) => b.g - a.g).slice(0, 5);
    body.innerHTML = `
      <div class="cards">
        <div class="card wide"><h4>Value over time</h4><div id="histChart"><div class="spinner"></div></div></div>
        <div class="card"><h4>Most valuable</h4>${miniList(top, (r) => money(r.value))}</div>
        <div class="card"><h4>${owner ? 'Best returns' : 'Rising this month'}</h4>${miniList(gainers, (r) => pctHtml(r.g))}</div>
        <div class="card"><h4>Genres</h4>${bars(count((r) => r.genres))}</div>
        <div class="card"><h4>Decades</h4>${bars(count((r) => (r.year ? Math.floor(r.year / 10) * 10 + 's' : 'Unknown')))}</div>
        <div class="card"><h4>Pressings</h4>${bars({ Coloured: records.filter((r) => r.colored).length, Black: records.filter((r) => !r.colored).length })}</div>
        <div class="card"><h4>Top artists</h4>${bars(count((r) => r.artist))}</div>
        ${owner ? `<div class="card"><h4>Insurance &amp; backup</h4><p class="muted" style="margin:0 0 10px;font-size:14px">A spreadsheet of every record with condition, what you paid and today's value.</p><button class="btn" id="csvBtn">Download CSV</button></div>` : ''}
      </div>`;
    if (owner) $('#csvBtn').onclick = () => exportCsv(records, username);
    body.querySelectorAll('.mini li[data-id]').forEach((li) => (li.onclick = () => openRecord(records.find((r) => r.id === Number(li.dataset.id)), { owner, onChange: () => route() })));
    try {
      const h = await api('GET', `/users/${encodeURIComponent(username)}/history`);
      $('#histChart').innerHTML = lineChart(h.history);
    } catch (e) {
      $('#histChart').innerHTML = `<p class="error">${esc(e.message)}</p>`;
    }
  }

  // ---------- record details ----------
  let previewAudio = null;
  function stopPreview() {
    if (previewAudio) { previewAudio.pause(); previewAudio = null; }
    document.querySelectorAll('.trk.playing').forEach((t) => t.classList.remove('playing'));
  }

  // Phone photos are shrunk to 1280px JPEG before upload, so they're small and quick.
  function shrinkPhoto(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error("That photo couldn't be opened."));
      img.src = URL.createObjectURL(file);
    });
  }

  // Centre-crops a photo to a square (covers and labels are square) and shrinks it to 1200px JPEG.
  function squarePhoto(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const side = Math.min(img.width, img.height), out = Math.min(1200, side);
        const c = document.createElement('canvas');
        c.width = c.height = out;
        c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, out, out);
        URL.revokeObjectURL(img.src);
        resolve(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error("That photo couldn't be opened."));
      img.src = URL.createObjectURL(file);
    });
  }


  async function openRecord(r, { owner, onChange }) {
    if (!r) return;
    const change = pct(r.value, r.value30);
    const facts = [[r.label, r.catno].filter(Boolean).join(' · '), [r.country, r.year].filter(Boolean).join(' · '), r.format, r.genres.concat(r.styles).slice(0, 4).join(', ')].filter(Boolean);
    const gain = owner && r.paid != null && r.value != null ? pct(r.value, r.paid) : null;
    const photoUrl = (p) => API + '/' + p.url;
    const photosHtml = (photos) => photos.map((p) => `<div class="photo"><a href="${esc(photoUrl(p))}" target="_blank" rel="noopener"><img src="${esc(photoUrl(p))}" alt="Condition photo" loading="lazy"></a>${owner ? `<button class="photo-x" data-photo="${p.id}" aria-label="Delete photo">×</button>` : ''}</div>`).join('');
    openSheet(`
      <div class="detail-top">${art(r.hdCover || r.cover || r.thumb, r.title)}
        <div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
        <div class="facts">${facts.map(esc).join('<br>')}</div></div></div>
      <div class="money">
        <div><span>Lowest listing</span><b>${money(r.value)}</b></div>
        <div><span>30 days</span><b>${pctHtml(change) || '—'}</b></div>
        ${owner && r.list === 'collection' ? `<div><span>Your return</span><b>${pctHtml(gain) || '—'}</b></div>` : `<div><span>For sale</span><b>${r.forSale ?? '—'}</b></div>`}
      </div>
      <p class="muted" style="font-size:12px;margin:-4px 0 12px">Lowest price someone is asking on Discogs right now, in SGD.${r.priceAt ? ' Updated ' + ago(r.priceAt) + '.' : ''}</p>
      <div id="aboutBox"></div>
      <div id="salesBox"></div>
      <div id="relChart" style="margin-bottom:12px"></div>

      <div class="card" style="margin-bottom:12px"><h4>Condition</h4>
        ${owner && r.list === 'collection'
          ? `<div class="row2">${gradeSelect('media', r.media, 'Vinyl')}${gradeSelect('sleeve', r.sleeve, 'Sleeve')}</div>`
          : `<p style="margin:0">${r.media || r.sleeve ? `Vinyl <b>${esc(gradeShort(r.media) || '—')}</b> · Sleeve <b>${esc(gradeShort(r.sleeve) || '—')}</b>` : '<span class="muted">Not graded</span>'}</p>`}
        <div class="photos" id="photos">${photosHtml(r.photos || [])}</div>
        ${owner ? `<div class="own-art">
          <span class="muted" style="font-size:13px">Wrong picture? Use your own photo:</span>
          <div class="row2">
            <label class="btn" style="cursor:pointer">${r.ownCover ? '↻ Replace cover' : '📷 Cover'}<input type="file" accept="image/*" data-art="cover" hidden></label>
            <label class="btn" style="cursor:pointer">${r.ownLabel ? '↻ Replace centre label' : '📷 Centre label'}<input type="file" accept="image/*" data-art="label" hidden></label>
          </div>
          ${r.ownCover || r.ownLabel ? `<button class="link-btn" id="artReset">Go back to the Discogs pictures</button>` : ''}
        </div>` : ''}
        ${owner && r.list === 'collection' ? `<label class="btn" style="margin-top:10px;cursor:pointer">📷 Add photo<input type="file" accept="image/*" id="photoIn" hidden></label>` : ''}
      </div>

      <div class="card" style="margin-bottom:12px"><h4>Tracklist</h4><div id="tracks"><div class="spinner" style="margin:10px auto"></div></div>
        <div class="row2" id="listenLinks" style="margin-top:10px"></div></div>

      ${owner ? `
        <div class="stack">
          ${r.list === 'collection' ? `<label class="field">What you paid (S$)<input class="input" id="paid" type="text" inputmode="decimal" value="${r.paid ?? ''}" placeholder="e.g. 45"></label>` : ''}
          <label class="field">Notes<textarea class="input" id="notes" maxlength="500" placeholder="Where you got it, signed copy…">${esc(r.notes)}</textarea></label>
          <button class="btn primary wide" id="saveRec">Save</button>
          ${r.list === 'wishlist' ? '<button class="btn wide" id="moveRec">I got it · move to crate</button>' : '<button class="btn wide" id="moveRec">Move to wishlist</button>'}
          <button class="quiet-link" id="delRec">Remove from ${r.list === 'wishlist' ? 'wishlist' : 'crate'}</button>
        </div>` : `
        <div class="row2">
          <button class="btn primary" id="addMine" ${ownsRelease(r.releaseId, 'collection') ? 'disabled' : ''}>${ownsRelease(r.releaseId, 'collection') ? 'In your crate' : 'I have this too'}</button>
          <button class="btn ${ownsRelease(r.releaseId, 'wishlist') ? 'wished' : ''}" id="wantMine" ${ownsRelease(r.releaseId, 'wishlist') ? 'disabled' : ''}>${ownsRelease(r.releaseId, 'wishlist') ? '♥ On your wishlist' : '♡ Add to wishlist'}</button>
        </div>`}
      ${owner && r.masterId ? '<button class="btn wide" id="changePressing" style="margin-top:12px">Change pressing</button>' : ''}
      <p style="margin:16px 0 0;font-size:13px"><a href="https://www.discogs.com/release/${r.releaseId}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:700">View on Discogs ↗</a></p>
      <p id="recErr" class="error"></p>`, (root) => {
      const err = (e) => ($('#recErr', root).textContent = e.message);
      const releaseP = api('GET', '/releases/' + r.releaseId);

      // Price history, have/want and tracklist come from the release.
      releaseP.then((rel) => {
        if (rel.history.length > 1) $('#relChart', root).innerHTML = `<div class="card"><h4>Price history</h4>${lineChart(rel.history)}</div>`;
        if (rel.notes) {
          // Discogs notes use BBCode-style links: [a=Artist], [l=Label], [url=...]text[/url], [b]bold[/b].
          const clean = rel.notes.replace(/\[(?:a|l|r|m)=([^\]]+)\]/g, '$1').replace(/\[url=[^\]]*\]([^[]*)\[\/url\]/g, '$1').replace(/\[\/?[a-z]+\]/g, '');
          $('#aboutBox', root).innerHTML = `<div class="card about" style="margin-bottom:12px"><h4>About this pressing</h4>
            <p class="about-text">${esc(clean).replace(/\n+/g, '<br>')}</p><p class="muted" style="font-size:12px;margin:8px 0 0">From the Discogs release notes</p></div>`;
          const t = $('.about-text', root);
          if (t.scrollHeight > t.clientHeight + 4) {
            t.insertAdjacentHTML('afterend', '<button class="link-btn" id="aboutMore">Read more</button>');
            $('#aboutMore', root).onclick = (e) => { t.classList.add('open'); e.currentTarget.remove(); };
          }
        }
        const tracks = rel.tracklist || [];
        $('#tracks', root).innerHTML = tracks.length
          ? `<ol class="tracks">${tracks.map((t, i) => t.heading ? `<li class="trk-head">${esc(t.title)}</li>`
              : `<li class="trk" data-i="${i}"><button class="play" aria-label="Play preview" disabled>▶</button><span class="pos">${esc(t.pos)}</span><span class="tt">${esc(t.title)}</span><span class="dur">${esc(t.dur)}</span></li>`).join('')}</ol>`
          : '<p class="muted" style="margin:0">Discogs has no tracklist for this pressing.</p>';
        const q = encodeURIComponent(`${r.artist} ${r.title}`);
        const yt = (rel.videos || [])[0];
        $('#listenLinks', root).innerHTML = `<a class="btn" href="https://open.spotify.com/search/${q}" target="_blank" rel="noopener">Spotify ↗</a>
          <a class="btn" id="appleLink" href="https://music.apple.com/search?term=${q}" target="_blank" rel="noopener">Apple Music ↗</a>
          ${yt ? `<a class="btn" href="${esc(yt.uri)}" target="_blank" rel="noopener">YouTube ↗</a>` : ''}`;
        const facts = $('.facts', root);
        if (rel.have != null) facts.insertAdjacentHTML('beforeend', `<br>${rel.have.toLocaleString()} own it · ${rel.want.toLocaleString()} want it on Discogs`);

        // 30-second previews (Apple, Deezer), matched to the tracks by the server.
        api('GET', `/releases/${r.releaseId}/previews`).then((pv) => {
          if (pv.appleUrl && $('#appleLink', root)) $('#appleLink', root).href = pv.appleUrl;
          root.querySelectorAll('.trk').forEach((li) => {
            const i = Number(li.dataset.i), url = songAt(pv, i), film = videoAt(pv, i), btn = li.querySelector('.play');
            if (!url) { if (film) asVideo(btn, film, tracks[i].title); return; }
            btn.disabled = false;
            btn.onclick = () => {
              const wasPlaying = li.classList.contains('playing');
              stopPreview();
              if (wasPlaying) return;
              previewAudio = new Audio(url);
              previewAudio.play().catch(() => toast("Couldn't play the preview."));
              previewAudio.onended = stopPreview;
              li.classList.add('playing');
            };
          });
        }).catch(() => {});
      }).catch(() => { $('#tracks', root).innerHTML = '<p class="muted" style="margin:0">Tracklist unavailable right now.</p>'; });

      // Recent sales by condition (Discogs price suggestions), when the server's Discogs account allows it.
      api('GET', `/releases/${r.releaseId}/sales`).then((sl) => {
        if (!sl.available || !Object.keys(sl.byGrade || {}).length) return;
        const mine = r.media && sl.byGrade[r.media];
        $('#salesBox', root).innerHTML = `<div class="card" style="margin-bottom:12px"><h4>Recent sales by condition</h4>
          ${mine ? `<p style="margin:0 0 8px">Your copy (${esc(gradeShort(r.media))}) sells for about <b>${money(mine)}</b>.</p>` : ''}
          <div class="grades">${GRADES.filter((g) => sl.byGrade[g]).map((g) => `<div class="${g === r.media ? 'on' : ''}"><span>${esc(gradeShort(g))}</span><b>${money(sl.byGrade[g])}</b></div>`).join('')}</div>
          <p class="muted" style="font-size:12px;margin:8px 0 0">Discogs' suggested prices, based on recent sales of this pressing.</p></div>`;
      }).catch(() => {});

      if (owner) {
        const bindPhotoX = () => root.querySelectorAll('.photo-x').forEach((b) => (b.onclick = async () => {
          if (!confirm('Delete this photo?')) return;
          try {
            const res = await api('DELETE', '/me/photos/' + b.dataset.photo);
            r.photos = res.photos;
            $('#photos', root).innerHTML = photosHtml(r.photos);
            bindPhotoX();
            state.mine = null;
          } catch (e) { err(e); }
        }));
        bindPhotoX();
        if ($('#photoIn', root)) $('#photoIn', root).onchange = async (e) => {
          const file = e.target.files[0];
          e.target.value = '';
          if (!file) return;
          try {
            toast('Uploading photo…');
            const res = await api('POST', `/me/records/${r.id}/photos`, { data: await shrinkPhoto(file) });
            r.photos = res.photos;
            $('#photos', root).innerHTML = photosHtml(r.photos);
            bindPhotoX();
            state.mine = null;
            toast('Photo added');
          } catch (e2) { err(e2); }
        };
        // Your own cover / centre label photo, squared up and shrunk on the phone first.
        root.querySelectorAll('[data-art]').forEach((inp) => (inp.onchange = async (e) => {
          const file = e.target.files[0];
          e.target.value = '';
          if (!file) return;
          try {
            toast('Uploading…');
            const data = await squarePhoto(file);
            await api('POST', `/me/records/${r.id}/art`, { kind: inp.dataset.art, data });
            state.mine = null;
            toast(inp.dataset.art === 'cover' ? 'Cover updated' : 'Centre label updated');
            closeSheet();
            onChange();
          } catch (e2) { err(e2); }
        }));
        if ($('#artReset', root)) $('#artReset', root).onclick = async () => {
          try {
            if (r.ownCover) await api('POST', `/me/records/${r.id}/art`, { kind: 'cover' });
            if (r.ownLabel) await api('POST', `/me/records/${r.id}/art`, { kind: 'label' });
            state.mine = null;
            closeSheet();
            onChange();
          } catch (e2) { err(e2); }
        };
        if ($('#changePressing', root)) $('#changePressing', root).onclick = () => {
          closeSheet();
          const fmt = /cassette/i.test(r.format) ? 'Cassette' : /\bCD\b/.test(r.format) ? 'CD' : 'Vinyl';
          openPicker({ id: r.masterId, title: r.title, artist: r.artist, thumb: r.thumb || r.cover }, fmt, r);
        };
        $('#saveRec', root).onclick = async () => {
          try {
            const body = { notes: $('#notes', root).value };
            if ($('#paid', root)) {
              const raw = $('#paid', root).value.replace(/[^\d.]/g, '');
              if (raw) body.paid = parseFloat(raw); else body.clearPaid = true;
            }
            if ($('#media', root)) { body.media = $('#media', root).value; body.sleeve = $('#sleeve', root).value; }
            await api('PATCH', '/me/records/' + r.id, body);
            state.mine = null;
            toast('Saved');
            closeSheet();
            onChange();
          } catch (e) { err(e); }
        };
        $('#moveRec', root).onclick = async () => {
          try {
            await api('PATCH', '/me/records/' + r.id, { list: r.list === 'wishlist' ? 'collection' : 'wishlist' });
            state.mine = null;
            toast(r.list === 'wishlist' ? 'Moved to your crate' : 'Moved to your wishlist');
            closeSheet();
            onChange();
          } catch (e) { err(e); }
        };
        $('#delRec', root).onclick = async () => {
          if (!confirm(`Remove “${r.title}”?`)) return;
          try {
            await api('DELETE', '/me/records/' + r.id);
            state.mine = null;
            toast('Removed');
            closeSheet();
            onChange();
          } catch (e) { err(e); }
        };
      } else {
        const add = async (list) => {
          if (!state.session) return openSignIn();
          if (list === 'wishlist') return addToWishlist($('#wantMine', root), r.releaseId, '♡ Add to wishlist').catch(err);
          try {
            await api('POST', '/me/records', { releaseId: r.releaseId, list });
            state.mine = null;
            toast('Added to your crate');
            closeSheet();
          } catch (e) { err(e); }
        };
        $('#addMine', root).onclick = () => add('collection');
        $('#wantMine', root).onclick = () => add('wishlist');
      }
    });
  }

  // Insurance / backup export: one row per record, opens in Excel or Numbers.
  function exportCsv(records, name) {
    const cols = ['Artist', 'Title', 'Label', 'Catalogue no.', 'Year', 'Country', 'Format', 'Vinyl condition', 'Sleeve condition', 'Paid (SGD)', 'Lowest listing (SGD)', 'Notes', 'Discogs link'];
    const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = records.map((r) => [r.artist, r.title, r.label, r.catno, r.year, r.country, r.format, r.media, r.sleeve, r.paid, r.value, r.notes, `https://www.discogs.com/release/${r.releaseId}`].map(cell).join(','));
    const blob = new Blob(['﻿' + [cols.map(cell).join(','), ...rows].join('\r\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${name}-crate-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // ---------- pages ----------
  async function renderCrate() {
    if (!state.session) return landing('crate');
    const mine = await loadMine(true);
    await collectionPage(mine.collection, { owner: true, username: state.session.username, list: 'collection', title: 'My crate' });
  }

  async function renderWishlist() {
    if (!state.session) return landing('wishlist');
    const mine = await loadMine(true);
    await collectionPage(mine.wishlist, { owner: true, username: state.session.username, list: 'wishlist', title: 'Wishlist' });
  }

  const addState = { format: '', last: null }; // last = { params, res } so Back returns without searching again

  function renderAdd() {
    if (!state.session) return landing('add');
    view.innerHTML = `
      <header class="page-head"><div class="eyebrow">Add a record</div></header>
      <form class="searchbar" id="searchForm" autocomplete="off">
        <span class="muted">⌕</span>
        <input id="searchQ" type="search" placeholder="Artist + album, or catalogue number" enterkeyhint="search">
        <button type="button" class="btn" id="scanBtn" title="Scan a barcode">▥ Scan</button>
      </form>
      <div class="chip-row" id="fmtChips">${[['', 'All'], ['Vinyl', 'Vinyl'], ['CD', 'CD'], ['Cassette', 'Cassette']]
        .map(([v, l]) => `<button class="chip ${addState.format === v ? 'on' : ''}" data-fmt="${v}">${l}</button>`).join('')}</div>
      <ul class="results" id="results"></ul>`;
    const q = $('#searchQ');
    $('#searchForm').onsubmit = (e) => {
      e.preventDefault();
      clearTimeout(typing);
      q.blur(); // Enter still searches at once, and puts the keyboard away
      runSearch({ q: q.value.trim() });
    };
    // Results appear while you type, once you pause for a moment.
    let typing = null;
    q.oninput = () => {
      clearTimeout(typing);
      const text = q.value.trim();
      if (text.length < 3) return;
      typing = setTimeout(() => runSearch({ q: text }), 450);
    };
    $('#fmtChips').onclick = (e) => {
      const b = e.target.closest('[data-fmt]');
      if (!b) return;
      addState.format = b.dataset.fmt;
      $('#fmtChips').querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === b));
      if (q.value.trim()) runSearch({ q: q.value.trim() });
    };
    $('#scanBtn').onclick = startScan;
    if (addState.last) {
      q.value = addState.last.params.q || addState.last.params.barcode || '';
      showResults(addState.last.params, addState.last.res);
    } else {
      q.focus();
      loadMine().catch(() => {});
    }
  }

  const GRADES = ['Mint (M)', 'Near Mint (NM or M-)', 'Very Good Plus (VG+)', 'Very Good (VG)', 'Good Plus (G+)', 'Good (G)', 'Fair (F)', 'Poor (P)'];
  const gradeShort = (g) => (g ? (g.match(/\(([^)]+)\)/) || [, g])[1] : '');
  const gradeSelect = (id, value, label) => `<label class="field">${label}<select class="input" id="${id}"><option value="">Not graded</option>${GRADES.map((g) => `<option ${g === value ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></label>`;
  const swatch = (r) => (r.colored ? `<span class="swatch" style="background:${Dig.colorFor(r.color || r.format) || 'conic-gradient(#ff5a1f,#ffd23f,#3fcf8e,#2f5bff,#c45bff,#ff5a1f)'}"></span>` : '');

  function resultRow(r, i, kind) {
    return `<li class="result" data-i="${i}" data-kind="${kind}">${art(r.thumb, r.title)}
      <div style="min-width:0"><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
      <div class="m">${esc([r.year, r.country, r.label, r.catno].filter(Boolean).join(' · '))}</div>
      ${r.colored ? `<div class="color-tag">${swatch(r)}${esc(r.color || 'Coloured')}</div>` : r.format ? `<div class="m">${esc(r.format)}</div>` : ''}</div>
      <span class="go">${kind === 'album' ? '›' : '＋'}</span></li>`;
  }

  // Search: records you already own first, then albums (pick one to choose your pressing), then loose releases.
  let searchRun = 0;
  async function runSearch(params) {
    const list = $('#results');
    if (!list || (!params.q && !params.barcode)) return;
    const run = ++searchRun;
    if (!list.children.length || list.querySelector('.empty')) list.innerHTML = '<div class="spinner"></div>';
    else list.classList.add('stale'); // while typing, keep the last results up (dimmed) instead of flashing a spinner
    try {
      const qs = new URLSearchParams({ ...params, ...(addState.format ? { format: addState.format } : {}) });
      const [res] = await Promise.all([api('GET', '/search?' + qs.toString()), loadMine().catch(() => null)]);
      if (run !== searchRun || !$('#results')) return; // a newer search (or another page) took over
      list.classList.remove('stale');
      addState.last = { params, res };
      showResults(params, res);
      // A scan that matches one pressing opens it straight away, tracklist and previews included.
      if (params.barcode && res.results.length === 1) openAdd(res.results[0]);
    } catch (e) {
      if (run !== searchRun) return;
      list.classList.remove('stale');
      list.innerHTML = `<li class="empty">${esc(e.message)}</li>`;
    }
  }

  function showResults(params, res) {
    const list = $('#results');
    const words = (params.q || '').toLowerCase().split(/\s+/).filter(Boolean);
    const owned = params.q && state.mine
      ? [...state.mine.collection, ...state.mine.wishlist].filter((r) => {
          const hay = `${r.title} ${r.artist} ${r.label || ''} ${r.catno || ''}`.toLowerCase();
          return words.every((w) => hay.includes(w));
        })
      : [];
    if (!res.albums.length && !res.results.length && !owned.length) {
      list.innerHTML = `<li class="empty">${params.barcode ? `Nothing found for barcode ${esc(params.barcode)}. Try searching by name.` : 'Nothing found. Try artist + album, or the catalogue number.'}</li>`;
      return;
    }
    list.innerHTML =
      (owned.length ? `<li class="section-title"><span class="dot own"></span>In your collection · ${owned.length}</li>` +
        owned.map((r, i) => `<li class="result owned" data-i="${i}" data-kind="owned">${art(r.thumb || r.cover, r.title)}
          <div style="min-width:0"><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
          <div class="m">${esc([r.year, r.list === 'wishlist' ? 'On your wishlist' : r.genres[0]].filter(Boolean).join(' · '))}</div></div>
          <span class="own-price">${r.value != null ? money(r.value) : ''}</span></li>`).join('') : '') +
      (res.artist ? `<li class="section-title artist-head">${res.artist.thumb ? `<img src="${esc(res.artist.thumb)}" alt="" referrerpolicy="no-referrer">` : ''}<span>${esc(res.artist.name)} <small>Artist · ${res.artistAlbums.length} releases</small></span></li>` +
        res.artistAlbums.map((r, i) => (r.single ? resultRow(r, i, 'artist-release') : albumRow(r, i, 'artist-album'))).join('') : '') +
      (params.barcode && res.results.length ? '<li class="section-title">Pressings with this barcode · tap one to listen</li>' : '') +
      (res.albums.length ? `<li class="section-title">${res.artist ? 'Other albums' : 'Albums'} · ${res.albums.length}</li>` + res.albums.map((r, i) => albumRow(r, i)).join('') : '') +
      (res.results.length && !params.barcode ? '<li class="section-title">Other releases</li>' : '') +
      res.results.map((r, i) => resultRow(r, i, 'release')).join('');
    list.onclick = (e) => {
      const li = e.target.closest('.result');
      if (!li) return;
      const i = Number(li.dataset.i);
      if (li.dataset.kind === 'album') openPicker(res.albums[i]);
      else if (li.dataset.kind === 'artist-album') openPicker(res.artistAlbums[i]);
      else if (li.dataset.kind === 'artist-release') openAdd(res.artistAlbums[i]);
      else if (li.dataset.kind === 'owned') openRecord(owned[i], { owner: true, onChange: () => { state.mine = null; runSearch(params); } });
      else openAdd(res.results[i]);
    };
  }

  function albumRow(r, i, kind = 'album') {
    return `<li class="result" data-i="${i}" data-kind="${kind}">${art(r.thumb, r.title)}
      <div style="min-width:0"><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
      <div class="m view-p">${r.vinyl === false ? 'No vinyl yet · ' : ''}View pressings ›</div></div><span class="go">›</span></li>`;
  }

  // Pick your pressing: every version of an album in one format, newest first, the most-owned marked
  // "Most likely". The + on a row adds that pressing straight to your crate; tapping the rest of the row
  // opens it (tracklist and previews, what you paid, wishlist).
  // replace: a record you own; picking a pressing switches that record to it (paid, notes, condition kept).
  async function openPicker(album, format = 'Vinyl', replace = null) {
    window.scrollTo(0, 0);
    const st = { all: [], page: 1, pages: 1, total: 0, counts: null, year: '', colored: false, q: '', selected: null, likely: null };
    view.innerHTML = `
      <section class="picker">
        <header class="picker-head"><button class="btn round" id="pBack" aria-label="Back to results">‹</button>
          ${art(album.thumb, album.title)}
          <div style="min-width:0"><div class="eyebrow small">${replace ? 'Change pressing' : 'Pick your pressing'}</div><div class="t">${esc(album.title)}</div><div class="a">${esc(album.artist)}</div></div></header>
        <div id="pBody"><div class="spinner"></div></div>
      </section>
      ${replace ? '<div class="picker-bar"><button class="btn primary" id="pUse" disabled>Use this pressing</button></div>' : ''}`;
    $('#pBack').onclick = () => route(); // redraws the page you came from (search results, or your crate)
    const body = $('#pBody');
    const colorLabel = (v) => (v.colored ? v.color || 'Coloured' : format === 'Vinyl' ? 'Standard black' : '');

    const draw = () => {
      const q = st.q.toLowerCase();
      const shown = st.all.filter((v) => (!st.year || String(v.year) === st.year) && (!st.colored || v.colored) &&
        (!q || `${v.color || ''} ${v.format} ${v.label || ''} ${v.catno || ''} ${v.country || ''}`.toLowerCase().includes(q)));
      // Most likely first, then newest first as Discogs returned them.
      if (st.likely != null) shown.sort((a, b) => (st.all.indexOf(b) === st.likely) - (st.all.indexOf(a) === st.likely));
      const years = [...new Set(st.all.map((v) => v.year).filter(Boolean))].sort((a, b) => b - a);
      const coloured = st.all.filter((v) => v.colored).length;
      body.innerHTML = `
        <div class="fmt-tabs">${['Vinyl', 'CD', 'Cassette'].map((f) => `<button class="fmt-tab ${f === format ? 'on' : ''}" data-f="${f}" ${st.counts && !st.counts[f] ? 'disabled' : ''}>
          <span class="fi">${f === 'Vinyl' ? '◉' : f === 'CD' ? '◎' : '▭'}</span>${f}<span class="n">${st.counts ? st.counts[f] : ''}</span></button>`).join('')}</div>
        <p class="sub" style="margin:12px 0 8px">${shown.length} of ${st.total} pressing${st.total === 1 ? '' : 's'}</p>
        <div class="chip-row" style="margin-top:0">
          ${years.length > 1 ? years.map((y) => `<button class="chip ${st.year === String(y) ? 'on' : ''}" data-year="${y}">${y}</button>`).join('') : ''}
          ${coloured ? `<button class="chip ${st.colored ? 'on' : ''}" id="pCol"><span class="dot colored"></span>Coloured <span class="n">${coloured}</span></button>` : ''}
        </div>
        ${st.all.length > 8 ? `<div class="searchbar" style="margin:12px 0 0"><span class="muted">⌕</span><input id="pQ" type="search" placeholder="Filter: colour, label, catalogue no., country" value="${esc(st.q)}"></div>` : ''}
        <ul class="pressings">${shown.map((v) => {
          const i = st.all.indexOf(v);
          const meta = [v.label, v.catno].filter(Boolean).join(' · ');
          const descr = v.format.replace(/^(Vinyl|CD|Cassette)\s*/, '').replace(new RegExp(`\\s*${(v.color || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`), '');
          const owned = !replace && ownsRelease(v.id, 'collection');
          return `<li class="pressing ${replace && st.selected === i ? 'on' : ''}" data-i="${i}" ${replace ? `role="radio" aria-checked="${st.selected === i}"` : 'role="button"'} tabindex="0">
            <div class="sleeve sm">${art(v.thumb, v.title)}</div>
            <div style="min-width:0">
              <div class="py"><b>${esc(v.year || 'Year unknown')}</b> ${esc(v.country || '')}${st.likely === i ? ' <span class="likely">Most likely</span>' : ''}</div>
              <div class="pm">${esc(meta)}</div>
              ${descr ? `<div class="pd">${esc(descr)}</div>` : ''}
              ${colorLabel(v) ? `<span class="color-tag ${v.colored ? '' : 'black'}">${v.colored ? swatch(v) : '<span class="swatch" style="background:#111"></span>'}${esc(colorLabel(v))}</span>` : ''}
              ${v.have ? `<div class="pm" style="margin-top:4px">${v.have.toLocaleString()} own this on Discogs</div>` : ''}
            </div>
            ${replace ? '<span class="radio" aria-hidden="true"></span>'
              : `<button class="quick-add ${owned ? 'done' : ''}" data-add aria-label="${owned ? 'Remove from your crate' : 'Add this pressing to your crate'}">${owned ? '−' : '＋'}</button>`}</li>`;
        }).join('') || '<li class="empty">No pressings match.</li>'}</ul>
        ${st.page < st.pages ? `<div class="center" style="margin:14px 0"><button class="btn" id="pMore">Show more (${st.all.length} of ${st.total})</button></div>` : ''}`;
      body.querySelectorAll('.fmt-tab').forEach((b) => (b.onclick = () => b.dataset.f !== format && openPicker(album, b.dataset.f, replace)));
      body.querySelectorAll('[data-year]').forEach((b) => (b.onclick = () => { st.year = st.year === b.dataset.year ? '' : b.dataset.year; draw(); }));
      if ($('#pCol')) $('#pCol').onclick = () => { st.colored = !st.colored; draw(); };
      if ($('#pQ')) $('#pQ').oninput = (e) => { st.q = e.target.value; const pos = e.target.selectionStart; draw(); const n = $('#pQ'); n.focus(); n.setSelectionRange(pos, pos); };
      if ($('#pMore')) $('#pMore').onclick = () => load(st.page + 1);
      body.querySelectorAll('.pressing').forEach((li) => {
        const i = Number(li.dataset.i);
        const pick = replace ? () => { st.selected = i; draw(); } : () => openAdd(pressing(i), { onAdded: draw });
        li.onclick = (e) => { if (!e.target.closest('[data-add]')) pick(); };
        li.onkeydown = (e) => { if (e.target === li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(); } };
        const plus = li.querySelector('[data-add]');
        if (plus) plus.onclick = () => quickAdd(plus, pressing(i));
      });
      if (replace) {
        const sel = st.all[st.selected];
        const same = sel && sel.id === replace.releaseId;
        $('#pUse').disabled = !sel || same;
        $('#pUse').textContent = same ? 'This is your current pressing' : 'Use this pressing';
      }
    };
    const pressing = (i = st.selected) => ({ ...st.all[i], artist: album.artist, title: st.all[i].title || album.title });
    // You know which one you have: + adds it at once, no sheet, and turns into − to take it back out.
    async function quickAdd(btn, r) {
      if (btn.disabled) return;
      const adding = !btn.classList.contains('done');
      const show = (inCrate) => {
        btn.classList.toggle('done', inCrate);
        btn.textContent = inCrate ? '−' : '＋';
        btn.setAttribute('aria-label', inCrate ? 'Remove from your crate' : 'Add this pressing to your crate');
      };
      btn.disabled = true;
      show(adding); // flips at once; put back if the server says no
      try {
        if (adding) {
          const added = await api('POST', '/me/records', { releaseId: r.id, list: 'collection' });
          toast(`Added ${r.title} to your crate${added.value != null ? ' · worth ' + money(added.value) : ''}`);
        } else {
          const mine = await loadMine();
          const rec = mine.collection.find((x) => x.releaseId === r.id);
          if (rec) await api('DELETE', '/me/records/' + rec.id);
          toast(`Removed ${r.title} from your crate`);
        }
        state.mine = null;
        await loadMine().catch(() => {});
      } catch (e) {
        show(!adding);
        toast(e.message);
      }
      btn.disabled = false;
    }
    if (replace) {
      $('#pUse').onclick = async () => {
        try {
          $('#pUse').disabled = true;
          await api('PATCH', '/me/records/' + replace.id, { releaseId: pressing().id });
          state.mine = null;
          toast('Pressing changed');
          go(replace.list === 'wishlist' ? '#/wishlist' : '#/crate');
        } catch (e) { toast(e.message); $('#pUse').disabled = false; }
      };
    }

    async function load(p) {
      try {
        const res = await api('GET', `/masters/${album.id}/versions?page=${p}&format=${format}`);
        st.all.push(...res.versions);
        st.page = p; st.pages = res.pages; st.total = res.total; st.counts = res.counts;
        if (st.likely == null && st.all.length) {
          let best = 0;
          st.all.forEach((v, i) => { if ((v.have || 0) > (st.all[best].have || 0)) best = i; });
          st.likely = st.all.length > 1 ? best : null;
          st.selected = best;
          if (replace) {
            const cur = st.all.findIndex((v) => v.id === replace.releaseId);
            if (cur >= 0) st.selected = cur;
          }
        }
        draw();
      } catch (e) {
        body.innerHTML = `<p class="empty">${esc(e.message)}</p>`;
      }
    }
    loadMine().catch(() => {});
    load(1);
  }

  // Tracklist with 30-second previews for any release (used before adding, e.g. straight after a scan).
  async function loadTracks(box, releaseId, priceBox) {
    try {
      const rel = await api('GET', '/releases/' + releaseId);
      if (priceBox && rel.value != null) priceBox.textContent = `Lowest listing ${money(rel.value)}`;
      const tracks = rel.tracklist || [];
      if (!tracks.length) { box.innerHTML = '<p class="muted" style="margin:0">Discogs has no tracklist for this pressing.</p>'; return; }
      box.innerHTML = `<ol class="tracks">${tracks.map((t, i) => t.heading ? `<li class="trk-head">${esc(t.title)}</li>`
        : `<li class="trk" data-i="${i}"><button class="play" aria-label="Play preview" disabled>▶</button><span class="pos">${esc(t.pos)}</span><span class="tt">${esc(t.title)}</span><span class="dur">${esc(t.dur)}</span></li>`).join('')}</ol>`;
      const pv = await api('GET', `/releases/${releaseId}/previews`).catch(() => ({ tracks: [] }));
      let any = false;
      box.querySelectorAll('.trk').forEach((li) => {
        const i = Number(li.dataset.i), url = songAt(pv, i), film = videoAt(pv, i), btn = li.querySelector('.play');
        if (!url && !film) return;
        any = true;
        if (!url) return asVideo(btn, film, tracks[i].title);
        btn.disabled = false;
        btn.onclick = () => {
          const was = li.classList.contains('playing');
          stopPreview();
          if (was) return;
          previewAudio = new Audio(url);
          previewAudio.play().catch(() => toast("Couldn't play the preview."));
          previewAudio.onended = stopPreview;
          li.classList.add('playing');
        };
      });
      if (!any) {
        const yt = (rel.videos || [])[0];
        box.insertAdjacentHTML('beforeend', yt
          ? `<p class="muted" style="font-size:12px;margin:8px 0 6px">No previews found for this one.</p><a class="btn wide" href="${esc(yt.uri)}" target="_blank" rel="noopener">▶ Listen on YouTube ↗</a>`
          : '<p class="muted" style="font-size:12px;margin:8px 0 0">No previews found for this one.</p>');
      }
    } catch (e) {
      box.innerHTML = '<p class="muted" style="margin:0">Tracklist unavailable right now.</p>';
    }
  }

  function openAdd(r, { collectionOnly = false, onAdded } = {}) {
    const inCrate = ownsRelease(r.id, 'collection');
    openSheet(`
      <div class="detail-top compact">${art(r.thumb, r.title)}
        <div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
        ${r.colored ? `<div class="color-tag">${swatch(r)}${esc(r.color || 'Coloured')}</div>` : ''}
        <div class="facts">${esc([r.year, r.country].filter(Boolean).join(' · '))}<br>${esc([r.label, r.catno].filter(Boolean).join(' · '))}<br>${esc(r.format)}</div>
        <div class="add-price" id="addPrice"></div></div></div>
      <div class="card add-tracks" style="margin-bottom:12px"><h4>Listen before you buy</h4><div id="addTracks"><div class="spinner" style="margin:10px auto"></div></div></div>
      <div class="stack">
        <label class="field">What you paid (S$, optional)<input class="input" id="addPaid" type="text" inputmode="decimal" placeholder="e.g. 45"></label>
        <div class="row2">${gradeSelect('addMedia', '', 'Vinyl condition')}${gradeSelect('addSleeve', '', 'Sleeve condition')}</div>
        <button class="btn primary wide" id="addCrate" ${inCrate ? 'disabled' : ''}>${inCrate ? 'Already in your crate' : 'Add to my crate'}</button>
        ${collectionOnly ? '' : `<button class="btn wide ${ownsRelease(r.id, 'wishlist') ? 'wished' : ''}" id="addWish" ${ownsRelease(r.id, 'wishlist') ? 'disabled' : ''}>${ownsRelease(r.id, 'wishlist') ? '♥ On your wishlist' : '♡ Add to wishlist'}</button>`}
        <p id="addErr" class="error"></p>
      </div>`, (root) => {
      const add = async (list, btn) => {
        btn.disabled = true;
        $('#addErr', root).textContent = '';
        if (list === 'wishlist') {
          try {
            await addToWishlist(btn, r.id, '♡ Add to wishlist');
            setTimeout(closeSheet, 700); // let the heart pop before the sheet goes
          } catch (e) { $('#addErr', root).textContent = e.message; }
          return;
        }
        try {
          const raw = $('#addPaid', root).value.replace(/[^\d.]/g, '');
          const body = { releaseId: r.id, list, paid: list === 'collection' && raw ? parseFloat(raw) : null };
          if (list === 'collection') { body.media = $('#addMedia', root).value || null; body.sleeve = $('#addSleeve', root).value || null; }
          const added = await api('POST', '/me/records', body);
          state.mine = null;
          closeSheet();
          // The pressing list behind the sheet then shows "Already in your crate".
          if (onAdded) loadMine().then(onAdded).catch(() => {});
          toast(`Added to your crate${added.value != null ? ' · worth ' + money(added.value) : ''}`);
        } catch (e) {
          $('#addErr', root).textContent = e.message;
          btn.disabled = false;
        }
      };
      $('#addCrate', root).onclick = (e) => add('collection', e.currentTarget);
      loadTracks($('#addTracks', root), r.id, $('#addPrice', root));
      if ($('#addWish', root)) $('#addWish', root).onclick = (e) => add('wishlist', e.currentTarget);
    });
    loadMine().catch(() => {});
  }

  // ---------- barcode scanner ----------
  let scanStream = null;
  let scanLoop = null;
  let zxingReader = null;

  function loadZxing() {
    if (window.ZXing) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
      s.integrity = 'sha384-BzBxP10ZE72aitqj5UMmUsbKFliP/DZqA8Wq+BNNhlIJDGoEd1tpkMYXOg9+n6sB';
      s.crossOrigin = 'anonymous';
      s.onload = resolve;
      s.onerror = () => reject(new Error("Couldn't load the scanner. Check your connection."));
      document.head.appendChild(s);
    });
  }

  async function startScan() {
    const video = $('#scanVideo');
    $('#scanHint').textContent = 'Point the camera at the barcode on the back of the sleeve.';
    $('#scanner').classList.remove('hidden');
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false });
    } catch (e) {
      stopScan();
      toast('Camera access was blocked. Allow it in your browser settings, or search by name.');
      return;
    }
    video.srcObject = scanStream;
    await video.play().catch(() => {});
    const found = (code) => {
      stopScan();
      if (navigator.vibrate) navigator.vibrate(60);
      const input = $('#searchQ');
      if (input) input.value = code;
      runSearch({ barcode: code });
    };
    // Built-in detector where the browser has one (Chrome on Android); ZXing everywhere else (iPhone).
    // Only when the browser really supports barcodes: some have BarcodeDetector but no formats.
    const native = 'BarcodeDetector' in window &&
      (await window.BarcodeDetector.getSupportedFormats().catch(() => [])).some((f) => ['ean_13', 'upc_a'].includes(f));
    if (native) {
      try {
        const detector = new window.BarcodeDetector({ formats: ['ean_13', 'upc_a', 'upc_e', 'ean_8'] });
        scanLoop = setInterval(async () => {
          try {
            const codes = await detector.detect(video);
            if (codes.length) found(codes[0].rawValue);
          } catch (e) { /* frame not ready */ }
        }, 250);
        return;
      } catch (e) { /* fall through to ZXing */ }
    }
    try {
      await loadZxing();
      const hints = new Map();
      hints.set(window.ZXing.DecodeHintType.POSSIBLE_FORMATS, [
        window.ZXing.BarcodeFormat.EAN_13, window.ZXing.BarcodeFormat.UPC_A, window.ZXing.BarcodeFormat.UPC_E, window.ZXing.BarcodeFormat.EAN_8,
      ]);
      // Our own frame loop: ZXing's video helper waits for a 'video ready' event that has usually already
      // fired by now, so it never starts. Grab a frame ~5 times a second and decode it.
      const reader = new window.ZXing.MultiFormatReader();
      hints.set(window.ZXing.DecodeHintType.TRY_HARDER, true);
      reader.setHints(hints);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      scanLoop = setInterval(() => {
        if (!video.videoWidth) return;
        const scale = Math.min(1, 1280 / video.videoWidth);
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        try {
          const source = new window.ZXing.HTMLCanvasElementLuminanceSource(canvas);
          const result = reader.decode(new window.ZXing.BinaryBitmap(new window.ZXing.HybridBinarizer(source)));
          if (result) found(result.getText());
        } catch (err) { /* no barcode in this frame */ }
      }, 200);
    } catch (e) {
      stopScan();
      toast(e.message);
    }
  }

  function stopScan() {
    clearInterval(scanLoop);
    scanLoop = null;
    if (zxingReader) {
      try { zxingReader.reset(); } catch (e) { /* already stopped */ }
      zxingReader = null;
    }
    if (scanStream) scanStream.getTracks().forEach((t) => t.stop());
    scanStream = null;
    $('#scanVideo').srcObject = null;
    $('#scanner').classList.add('hidden');
  }
  $('#scanClose').onclick = stopScan;

  // ---------- friends ----------
  // Friend button text and action for each relationship.
  const FRIEND = {
    none: { label: '＋ Add friend', cls: 'primary', method: 'POST' },
    requested: { label: 'Requested', cls: '', method: 'DELETE', confirm: 'Cancel your friend request?' },
    incoming: { label: 'Accept', cls: 'primary', method: 'POST' },
    friends: { label: '✓ Friends', cls: '', method: 'DELETE', confirm: 'Remove this friend?' },
  };
  async function friendAction(username, relation) {
    const f = FRIEND[relation];
    if (f.confirm && !confirm(f.confirm)) return null;
    const profile = await api(f.method, `/users/${encodeURIComponent(username)}/pal`);
    toast({ none: 'Friend request sent', incoming: "You're now friends", requested: 'Request cancelled', friends: 'Friend removed' }[relation]);
    refreshBadge();
    return profile;
  }

  async function renderFeed() {
    if (!state.session) return landing('feed');
    const me = encodeURIComponent(state.session.username);
    const [feed, friends, requests, notes] = await Promise.all([
      api('GET', '/me/latest'), api('GET', `/users/${me}/pals`), api('GET', '/me/pending'), api('GET', '/me/notifications'),
    ]);
    const recent = notes.items.filter((n) => n.kind === 'accepted').slice(0, 5);
    view.innerHTML = `
      ${friends.users.length ? '' : '<header class="page-head"><div class="eyebrow">Friends</div></header>'}
      ${friends.users.length ? `<nav class="friend-strip" aria-label="Your friends"><div class="fs-h">Friends · ${friends.users.length}</div><div class="fs-row">${friends.users.map((u) =>
        `<a class="fs" href="#/u/${encodeURIComponent(u.username)}"><span class="avatar">${initial(u.displayName)}</span><span>${esc(u.displayName.split(' ')[0])}</span></a>`).join('')}</div></nav>` : ''}
      ${requests.incoming.length ? `<div class="section-title">Friend requests · ${requests.incoming.length}</div>
        <ul class="people">${requests.incoming.map((u) => `<li class="person request" data-user="${esc(u.username)}"><div class="avatar">${initial(u.displayName)}</div>
          <div style="min-width:0;cursor:pointer" data-open><div class="n">${esc(u.displayName)}</div><div class="s">@${esc(u.username)} wants to be friends · ${u.records} records</div></div>
          <div class="req-btns"><button class="btn primary" data-accept>Accept</button><button class="btn" data-reject>Reject</button></div></li>`).join('')}</ul>` : ''}
      ${recent.length ? `<ul class="notes">${recent.map((n) => `<li class="${n.read ? '' : 'unread'}"><b>${esc(n.displayName)}</b> accepted your friend request · ${ago(n.at)}</li>`).join('')}</ul>` : ''}
      <div class="searchbar" style="margin-top:14px"><span class="muted">⌕</span><input id="peopleQ" type="search" placeholder="Find people by name or username"></div>
      <ul class="people" id="peopleResults"></ul>
      <div class="section-title">Latest from your friends</div>
      ${feed.items.length ? `<ul class="feed">${feed.items.map((f) => `
        <li class="feed-item" data-user="${esc(f.username)}">${art(f.thumb, f.title)}
          <div><div class="who"><b>${esc(f.displayName)}</b> ${f.list === 'wishlist' ? 'wants' : 'added'} · ${ago(f.addedAt)}</div>
          <div class="t">${esc(f.title)}</div><div class="a">${esc(f.artist)}${f.year ? ' · ' + f.year : ''}</div>
          ${f.value != null ? `<div class="muted" style="font-size:12px;margin-top:2px">${money(f.value)}</div>` : ''}</div></li>`).join('')}</ul>`
        : `<div class="empty"><h3>${friends.users.length ? 'Quiet for now' : 'Add some friends'}</h3><p>${friends.users.length ? "When your friends add records, they'll show up here." : 'Search for people above, or send them your profile link from the You tab.'}</p></div>`}
      ${requests.outgoing.length ? `<div class="section-title">Waiting for them to accept</div><ul class="people">${requests.outgoing.map(personRow).join('')}</ul>` : ''}`;
    const strip = view.querySelector('.friend-strip');
    if (strip && 'IntersectionObserver' in window) {
      const bar = strip.cloneNode(true);
      bar.classList.add('friend-bar');
      bar.removeAttribute('aria-label');
      bar.setAttribute('aria-hidden', 'true');
      view.appendChild(bar);
      new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(strip);
    }
    view.querySelectorAll('.feed-item').forEach((li) => (li.onclick = () => (location.hash = '#/u/' + encodeURIComponent(li.dataset.user))));
    view.querySelectorAll('.person.request').forEach((li) => {
      const name = li.dataset.user;
      li.querySelector('[data-open]').onclick = () => (location.hash = '#/u/' + encodeURIComponent(name));
      li.querySelector('[data-accept]').onclick = async () => { try { await friendAction(name, 'incoming'); route(); } catch (e) { toast(e.message); } };
      li.querySelector('[data-reject]').onclick = async () => {
        try { await api('DELETE', `/users/${encodeURIComponent(name)}/pal`); toast('Request rejected'); refreshBadge(); route(); } catch (e) { toast(e.message); }
      };
    });
    bindPeople(view);
    api('POST', '/me/notifications/read').then(refreshBadge).catch(() => {});
    let timer = null;
    $('#peopleQ').oninput = (e) => {
      clearTimeout(timer);
      const q = e.target.value.trim();
      timer = setTimeout(async () => {
        const box = $('#peopleResults');
        if (q.length < 2) { box.innerHTML = ''; return; }
        const res = await api('GET', '/users?q=' + encodeURIComponent(q)).catch(() => ({ users: [] }));
        box.innerHTML = res.users.filter((u) => !u.isMe).map(personRow).join('') || '<li class="empty" style="padding:16px">No one found.</li>';
        bindPeople(box);
      }, 300);
    };
  }

  function personRow(u) {
    const f = FRIEND[u.relation] || FRIEND.none;
    return `<li class="person" data-user="${esc(u.username)}" data-rel="${esc(u.relation || 'none')}"><div class="avatar">${initial(u.displayName)}</div>
      <div style="min-width:0;cursor:pointer" data-open><div class="n">${esc(u.displayName)}</div><div class="s">@${esc(u.username)}${u.locked ? '' : ` · ${u.records} records · ${money(u.value)}`}</div></div>
      ${u.isMe || u.relation === 'self' ? '' : `<button class="btn ${f.cls}" data-friend>${f.label}</button>`}</li>`;
  }
  function bindPeople(root) {
    root.querySelectorAll('.person:not(.request)').forEach((li) => {
      const name = li.dataset.user;
      li.querySelector('[data-open]').onclick = () => (location.hash = '#/u/' + encodeURIComponent(name));
      const btn = li.querySelector('[data-friend]');
      if (btn) btn.onclick = async () => {
        try {
          const p = await friendAction(name, li.dataset.rel);
          if (!p) return;
          li.dataset.rel = p.relation;
          const f = FRIEND[p.relation];
          btn.textContent = f.label;
          btn.className = `btn ${f.cls}`;
        } catch (e) { toast(e.message); }
      };
    });
  }

  // ---------- notifications: a dot on Feed, and a note when something new arrives ----------
  let lastUnread = null;
  async function refreshBadge() {
    if (!state.session) return;
    try {
      const n = await api('GET', '/me/notifications');
      const nav = document.querySelector('.nav-item[data-tab="feed"]');
      nav.querySelector('.note-count')?.remove();
      if (n.unread) nav.insertAdjacentHTML('beforeend', `<span class="note-count">${n.unread > 9 ? '9+' : n.unread}</span>`);
      // On opening the app, and whenever something new arrives: a notice you can tap to go to Friends.
      if ((lastUnread === null && n.unread) || (lastUnread !== null && n.unread > lastUnread)) {
        const top = n.items.find((i) => !i.read);
        if (top && location.hash !== '#/feed') {
          const more = n.unread > 1 ? ` (+${n.unread - 1} more)` : '';
          toast(`${top.kind === 'request' ? `${top.displayName} sent you a friend request` : `${top.displayName} accepted your friend request`}${more} · tap to see`, () => go('#/feed'), 6000);
        }
      }
      lastUnread = n.unread;
    } catch (e) { /* offline: try again later */ }
  }
  setInterval(refreshBadge, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshBadge(); });

  async function renderUser(username) {
    const profile = await api('GET', '/users/' + encodeURIComponent(username));
    if (profile.isMe) { location.hash = '#/me'; return; }
    if (profile.locked) return renderLocked(profile);
    const list = location.search.includes('wishlist') ? 'wishlist' : 'collection';
    const res = await api('GET', `/users/${encodeURIComponent(username)}/records?list=${list}`);
    res.records.forEach(fixUrls);
    if (state.session) loadMine().catch(() => {});
    // One compact header: who they are and their numbers on the left, the friend button on the right, then
    // one row with Crate | Wishlist and the Flip | List | Stats view switch. Their crate's own title and total
    // aren't repeated underneath.
    const head = `
      <section class="profile-head compact">
        <div class="avatar">${initial(profile.displayName)}</div>
        <div class="ph-id"><h2>${esc(profile.displayName)}</h2>
          <div class="handle">@${esc(profile.username)}</div>
          <div class="ph-stats"><b>${profile.records}</b> records · <b>${money(profile.value)}</b> · <b>${profile.friends}</b> friend${profile.friends === 1 ? '' : 's'}</div></div>
        <div class="ph-actions"><button class="btn ${(FRIEND[profile.relation] || FRIEND.none).cls}" id="friendBtn">${(FRIEND[profile.relation] || FRIEND.none).label}</button>
          ${profile.relation === 'incoming' ? '<button class="btn" id="rejectBtn">Reject</button>' : ''}</div>
        ${profile.bio ? `<p class="bio">${esc(profile.bio)}</p>` : ''}
        <div class="ph-tabs"><div class="seg ph-list"><button data-list="collection" class="${list === 'collection' ? 'on' : ''}">Crate</button><button data-list="wishlist" class="${list === 'wishlist' ? 'on' : ''}">Wishlist · ${profile.wants}</button></div></div>
      </section>`;
    const wrap = document.createElement('div');
    await collectionPage(res.records, { owner: false, username, list, title: list === 'wishlist' ? `${profile.displayName}'s wishlist` : `${profile.displayName}'s crate`, rerender: route });
    wrap.innerHTML = head;
    view.prepend(...wrap.childNodes);
    view.classList.add('profile');
    // The crate's Crate | List | Stats switch moves up next to Crate | Wishlist (its buttons keep their handlers).
    const viewTabs = view.querySelector('.page-head .crate-tabs');
    if (viewTabs) {
      viewTabs.querySelector('[data-v="crate"]').textContent = 'Flip';
      $('.ph-tabs').appendChild(viewTabs);
    }
    const bar = view.querySelector('.crate-bar .crate-tabs [data-v="crate"]');
    if (bar) bar.textContent = 'Flip';
    $('#friendBtn').onclick = async () => {
      if (!state.session) return openSignIn();
      try { if (await friendAction(username, profile.relation)) route(); } catch (err) { toast(err.message); }
    };
    if ($('#rejectBtn')) $('#rejectBtn').onclick = async () => {
      try { await api('DELETE', `/users/${encodeURIComponent(username)}/pal`); toast('Request rejected'); refreshBadge(); route(); } catch (err) { toast(err.message); }
    };
    view.querySelectorAll('.profile-head .ph-list button').forEach((b) => (b.onclick = () => {
      const url = new URL(location.href);
      if (b.dataset.list === 'wishlist') url.search = '?wishlist'; else url.search = '';
      history.replaceState(null, '', url.toString());
      route();
    }));
  }

  // Someone who isn't your friend yet: their name and the friend button, but not their crate.
  function renderLocked(profile) {
    const f = FRIEND[profile.relation] || FRIEND.none;
    const msg = {
      none: `Add ${esc(profile.displayName)} as a friend. Once they accept, you'll see their crate and wishlist.`,
      requested: `Friend request sent. You'll see ${esc(profile.displayName)}'s crate once they accept.`,
      incoming: `${esc(profile.displayName)} wants to be friends. Accept to see each other's crates.`,
    }[profile.relation] || '';
    view.innerHTML = `
      <section class="profile-head">
        <div class="avatar">${initial(profile.displayName)}</div>
        <h2>${esc(profile.displayName)}</h2><div class="handle">@${esc(profile.username)}</div>
        ${profile.bio ? `<p class="bio">${esc(profile.bio)}</p>` : ''}
        <div class="counts"><div><b>${profile.friends}</b><span>Friends</span></div></div>
        <button class="btn ${f.cls}" id="friendBtn">${state.session ? f.label : 'Sign in to add friend'}</button>
        ${profile.relation === 'incoming' ? '<button class="btn" id="rejectBtn" style="margin-left:8px">Reject</button>' : ''}
      </section>
      <div class="empty locked"><div class="lock" aria-hidden="true">🔒</div><h3>This crate is private</h3>
        <p>${state.session ? msg : `Sign in and add ${esc(profile.displayName)} as a friend. Once they accept, you'll see their crate.`}</p></div>`;
    $('#friendBtn').onclick = async () => {
      if (!state.session) return openSignIn();
      try { if (await friendAction(profile.username, profile.relation)) route(); } catch (err) { toast(err.message); }
    };
    if ($('#rejectBtn')) $('#rejectBtn').onclick = async () => {
      try { await api('DELETE', `/users/${encodeURIComponent(profile.username)}/pal`); toast('Request rejected'); refreshBadge(); route(); } catch (err) { toast(err.message); }
    };
  }

  async function renderMe() {
    if (!state.session) {
      landing('me');
      openSignIn();
      return;
    }
    const profile = await api('GET', '/users/' + encodeURIComponent(state.session.username));
    const link = `${location.origin}${location.pathname}#/u/${encodeURIComponent(profile.username)}`;
    view.innerHTML = `
      <section class="profile-head">
        <div class="avatar">${initial(profile.displayName)}</div>
        <h2>${esc(profile.displayName)}</h2><div class="handle">@${esc(profile.username)}</div>
        ${profile.bio ? `<p class="bio">${esc(profile.bio)}</p>` : ''}
        <div class="counts"><div><b>${profile.records}</b><span>Records</span></div><div data-k="friends" style="cursor:pointer"><b>${profile.friends}</b><span>Friends</span></div></div>
        <div class="row2" style="max-width:420px;margin:0 auto"><button class="btn primary" id="shareBtn">Share my profile</button><button class="btn" id="editBtn">Edit profile</button></div>
      </section>
      <div class="cards">
        <div class="card"><h4>Import from Discogs</h4>
          <p class="muted" style="margin:0 0 10px;font-size:14px">Bring in your Discogs collection and wishlist. Your Discogs collection needs to be public.</p>
          <form id="importForm" class="row2"><input class="input" id="discogsUser" placeholder="Discogs username" autocapitalize="none" spellcheck="false"><button class="btn" style="flex:0 0 auto">Import</button></form>
          <p id="importMsg" class="muted" style="font-size:13px;margin:8px 0 0"></p></div>
        <div class="card"><h4>Use Crate like an app</h4>
          <p class="muted" style="margin:0;font-size:14px">On iPhone: open in Safari, tap Share, then <b>Add to Home Screen</b>. On Android: Chrome menu ⋮ → <b>Install app</b>.</p>
          <a href="/apps/" class="more-apps">More apps by Alston →</a></div>
        <div class="card"><h4>Account</h4>
          <button class="btn wide" id="signOut">Sign out</button>
          <button class="quiet-link" id="delAcc">Delete account</button></div>
      </div>
      <div id="friendList"></div>`;
    $('#shareBtn').onclick = async () => {
      if (navigator.share) return navigator.share({ title: `${profile.displayName} on Crate`, url: link }).catch(() => {});
      try { await navigator.clipboard.writeText(link); toast('Link copied'); } catch (e) { prompt('Your profile link:', link); }
    };
    $('#editBtn').onclick = () => openSheet(`
      <h3>Edit profile</h3>
      <div class="stack" style="margin-top:12px">
        <label class="field">Display name<input class="input" id="pName" maxlength="40" value="${esc(profile.displayName)}"></label>
        <label class="field">Bio<textarea class="input" id="pBio" maxlength="160" placeholder="What you collect, favourite labels…">${esc(profile.bio)}</textarea></label>
        <button class="btn primary wide" id="pSave">Save</button><p id="pErr" class="error"></p>
      </div>`, (root) => {
      $('#pSave', root).onclick = async () => {
        try {
          const me = await api('PATCH', '/me', { displayName: $('#pName', root).value, bio: $('#pBio', root).value });
          setSession({ ...state.session, displayName: me.displayName });
          closeSheet();
          route();
        } catch (e) { $('#pErr', root).textContent = e.message; }
      };
    });
    $('#importForm').onsubmit = async (e) => {
      e.preventDefault();
      const msg = $('#importMsg');
      msg.textContent = 'Importing… this can take a minute for big collections.';
      try {
        const res = await api('POST', '/me/import', { discogsUser: $('#discogsUser').value });
        state.mine = null;
        msg.textContent = `Added ${res.collection} to your crate and ${res.wishlist} to your wishlist. Prices fill in over the next few minutes.`;
      } catch (err) { msg.textContent = err.message; }
    };
    $('#signOut').onclick = () => {
      api('POST', '/auth/logout').catch(() => {});
      setSession(null);
      go('#/crate');
    };
    $('#delAcc').onclick = async () => {
      if (!confirm('Delete your Crate account, your records and your friends list? This can’t be undone.')) return;
      try { await api('DELETE', '/me'); setSession(null); go('#/crate'); } catch (e) { toast(e.message); }
    };
    view.querySelectorAll('.counts [data-k]').forEach((d) => (d.onclick = async () => {
      const res = await api('GET', `/users/${encodeURIComponent(profile.username)}/pals`);
      $('#friendList').innerHTML = `<div class="section-title">Friends</div><ul class="people">${res.users.map(personRow).join('') || '<li class="empty" style="padding:16px">No friends yet.</li>'}</ul>`;
      bindPeople($('#friendList'));
    }));
  }

  // ---------- sign in ----------
  let googleReady = null;
  function loadGoogle() {
    if (!state.config || !state.config.googleClientId) return Promise.reject(new Error('Google sign-in unavailable'));
    if (!googleReady) {
      googleReady = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.onload = () => {
          window.google.accounts.id.initialize({ client_id: state.config.googleClientId, callback: (r) => finishSignIn(api('POST', '/auth/google', { credential: r.credential })) });
          resolve();
        };
        s.onerror = () => { googleReady = null; reject(new Error('Google sign-in unavailable')); };
        document.head.appendChild(s);
      });
    }
    return googleReady;
  }

  async function finishSignIn(promise) {
    const err = $('#authErr');
    try {
      const me = await promise;
      setSession({ token: me.token, username: me.username, displayName: me.displayName });
      closeSheet();
      toast('Welcome, ' + me.displayName);
      go(location.hash.startsWith('#/u/') || location.hash === '#/me' ? location.hash : '#/crate');
    } catch (e) {
      if (err) err.textContent = e.message;
    }
  }

  function openSignIn() {
    let mode = 'login';
    openSheet(`
      <h3 id="authTitle">Sign in to Crate</h3>
      <div class="stack" style="margin-top:12px">
        <div class="seg" style="display:grid;grid-template-columns:1fr 1fr"><button data-mode="login" class="on">Sign in</button><button data-mode="register">Create account</button></div>
        <div id="gWrap" class="hidden"><div class="google-btn" id="gBtn"></div><div class="or" style="margin-top:12px">or use a username</div></div>
        <form id="authForm" class="stack">
          <label class="field">Username<input class="input" id="aUser" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
          <label class="field">Password<input class="input" id="aPass" type="password" maxlength="200" autocomplete="current-password" required></label>
          <p id="aRules" class="muted hidden" style="font-size:12px;margin:0">Username: 3–20 letters, numbers or _ (it's your profile link). Password: 8+ characters.</p>
          <button class="btn primary wide" id="aSubmit">Sign in</button>
        </form>
        <p id="authErr" class="error"></p>
        <div class="privacy"><b>🔒 Private and secure</b><ul>
          <li><b>Google sign-in</b> only tells Crate your name and email. It never sees your Google password, Gmail, contacts, photos or files, and can't do anything as you.</li>
          <li>Passwords are stored hashed, never as plain text, and the connection is encrypted.</li>
          <li>Friends see your records and their values. <b>What you paid stays private</b>, only you see it.</li>
          <li>No ads, no tracking, nothing sold. Delete your account any time.</li></ul></div>
      </div>`, (root) => {
      const setMode = (m) => {
        mode = m;
        root.querySelectorAll('.seg button').forEach((b) => b.classList.toggle('on', b.dataset.mode === m));
        $('#aSubmit', root).textContent = m === 'login' ? 'Sign in' : 'Create account';
        $('#authTitle', root).textContent = m === 'login' ? 'Sign in to Crate' : 'Join Crate';
        $('#aRules', root).classList.toggle('hidden', m === 'login');
        $('#aPass', root).autocomplete = m === 'login' ? 'current-password' : 'new-password';
      };
      root.querySelectorAll('.seg button').forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
      $('#authForm', root).onsubmit = (e) => {
        e.preventDefault();
        $('#authErr', root).textContent = '';
        finishSignIn(api('POST', mode === 'login' ? '/auth/login' : '/auth/register', { username: $('#aUser', root).value.trim(), password: $('#aPass', root).value }));
      };
      const config = state.config ? Promise.resolve() : api('GET', '/config').then((c) => { state.config = c; });
      config.catch(() => {
        // Chrome/Edge on a computer that's on the same Tailscale network see the server as a "local network"
        // device and block it unless the site is allowed to use the local network.
        $('#authErr', root).innerHTML = "Can't reach Crate's server. If your browser asked about <b>local network access</b>, allow it for alstonshi.com (click the icon left of the address), then reload.";
      }).then(() => loadGoogle()).then(() => {
        $('#gWrap', root).classList.remove('hidden');
        window.google.accounts.id.renderButton($('#gBtn', root), { theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', width: Math.min(340, $('#gBtn', root).clientWidth || 300) });
      }).catch(() => {});
    });
  }

  // ---------- start ----------
  // Home Screen apps keep old copies: whenever the app comes back, check whether index.html points at a newer
  // app.js than the one running, and reload if so.
  const runningVersion = (document.querySelector('script[src^="app.js"]') || {}).getAttribute?.('src');
  // If the page ever ends up zoomed (an old copy, an accessibility gesture), put it back when a field loses focus.
  document.addEventListener('focusout', () => {
    if (window.visualViewport && window.visualViewport.scale > 1.01) {
      const m = document.querySelector('meta[name=viewport]');
      const c = m.content;
      m.content = c + ', maximum-scale=1.0';
      setTimeout(() => (m.content = c), 300);
    }
  });
  async function checkForUpdate() {
    try {
      const html = await (await fetch('index.html?check=' + Date.now(), { cache: 'no-store' })).text();
      const latest = (html.match(/app\.js\?v=\d+/) || [])[0];
      if (latest && runningVersion && latest !== runningVersion) location.reload();
    } catch (e) { /* offline */ }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(); });
  checkForUpdate();

  api('GET', '/config').then((c) => { state.config = c; }).catch(() => {}).finally(() => { route(); refreshBadge(); });
})();
