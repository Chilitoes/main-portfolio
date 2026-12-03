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
    const n = v >= 100 ? Math.round(v).toLocaleString('en-SG') : v.toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (cur ? 'S$' : '') + n;
  };
  const pct = (now, then) => (now != null && then ? ((now - then) / then) * 100 : null);
  const pctHtml = (p) => (p == null || !isFinite(p) ? '' : `<span class="${p >= 0 ? 'up' : 'down'}">${p >= 0 ? '▲' : '▼'} ${Math.abs(p).toFixed(1)}%</span>`);
  const art = (url, alt = '') => (url ? `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer">` : '<div class="noart">♪</div>');
  const initial = (name) => esc((name || '?').trim().charAt(0).toUpperCase());
  const ago = (sec) => {
    const d = Math.floor(Date.now() / 1000) - sec;
    if (d < 3600) return Math.max(1, Math.floor(d / 60)) + 'm ago';
    if (d < 86400) return Math.floor(d / 3600) + 'h ago';
    return Math.floor(d / 86400) + 'd ago';
  };
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.add('hidden'), 2600);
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

  function setSession(s) {
    state.session = s;
    state.mine = null;
    save(SESSION_KEY, s);
  }

  // ---------- sheet ----------
  const sheet = $('#sheet');
  function openSheet(html, mount) {
    $('#sheetBody').innerHTML = html;
    sheet.classList.remove('hidden');
    if (mount) mount($('#sheetBody'));
  }
  function closeSheet() {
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
    state.mine = {
      collection: res.records.filter((r) => r.list === 'collection'),
      wishlist: res.records.filter((r) => r.list === 'wishlist'),
    };
    return state.mine;
  }
  const ownsRelease = (releaseId, list) => !!state.mine && state.mine[list].some((r) => r.releaseId === releaseId);

  // ---------- router ----------
  const routes = {
    crate: renderCrate,
    wishlist: renderWishlist,
    add: renderAdd,
    feed: renderFeed,
    me: renderMe,
    u: renderUser,
  };
  function route() {
    const [, name = 'crate', arg] = (location.hash || '#/crate').split('/');
    const fn = routes[name] || renderCrate;
    document.querySelectorAll('.nav-item').forEach((a) => a.classList.toggle('active', a.dataset.tab === (name === 'u' ? '' : name)));
    closeSheet();
    view.innerHTML = '<div class="spinner"></div>';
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
  function landing(title = 'Your records, <em>valued.</em>') {
    view.innerHTML = `
      <section class="landing">
        <div class="disc-mark"></div>
        <h1>${title}</h1>
        <p>Crate keeps track of your vinyl, what each record is worth today, and what your friends are adding.</p>
        <ul class="feature-list">
          <li><b>Add in seconds.</b> Search Discogs or scan the barcode on the sleeve.</li>
          <li><b>Know what it's worth.</b> Live Discogs market prices in SGD, plus what you paid.</li>
          <li><b>Share with friends.</b> Follow each other and see what's new in their crates.</li>
          <li><b>Wishlist and stats.</b> Value over time, genres, decades and coloured pressings.</li>
        </ul>
        <button class="btn primary" id="startBtn">Get started, it's free</button>
      </section>`;
    $('#startBtn').onclick = () => openSignIn();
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
        <div class="sleeve">${art(r.thumb || r.cover, r.title)}</div>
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
    const tab = isWish ? 'records' : state.prefs.tab;

    view.innerHTML = `
      <header class="page-head ${tab === 'dig' ? 'compact' : ''}">
        <div class="eyebrow">${esc(title)}</div>
        <hr class="rule">
        <div class="big-value"><span class="cur">S$</span>${money(total, false)}</div>
        <p class="sub">${isWish ? 'to buy everything at today\'s lowest prices' : `${records.length} record${records.length === 1 ? '' : 's'}`}${unpriced ? ` · ${unpriced} with no listings, not counted` : ''}</p>
        ${owner && !isWish ? `<div class="chip-row"><span class="chip solid">${paidOnes.length
          ? `Paid ${money(paidTotal)} · ${pctHtml(pct(paidValue, paidTotal))}`
          : 'Add what you paid to see your returns'}</span></div>` : ''}
        ${!isWish ? `<div class="chip-row"><div class="seg" role="tablist">
          <button data-tab="records" class="${tab === 'records' ? 'on' : ''}">List</button>
          <button data-tab="dig" class="${tab === 'dig' ? 'on' : ''}">Dig</button>
          <button data-tab="stats" class="${tab === 'stats' ? 'on' : ''}">Stats</button></div></div>` : ''}
      </header>
      <div id="tabBody"></div>`;

    view.querySelectorAll('.seg button').forEach((b) => (b.onclick = () => {
      state.prefs.tab = b.dataset.tab;
      save(PREFS_KEY, state.prefs);
      if (rerender) rerender();
      else collectionPage(records, { owner, username, list, title });
    }));

    const body = $('#tabBody');
    if (tab === 'stats') return statsView(body, records, { owner, username });
    if (tab === 'dig') {
      return Dig.mount(body, filtered(records), {
        art, esc, money, pctHtml, pct,
        onDetails: (r) => openRecord(r, { owner, onChange: rerender || route }),
      });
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
      </div>`;
    body.querySelectorAll('.mini li[data-id]').forEach((li) => (li.onclick = () => openRecord(records.find((r) => r.id === Number(li.dataset.id)), { owner, onChange: () => route() })));
    try {
      const h = await api('GET', `/users/${encodeURIComponent(username)}/history`);
      $('#histChart').innerHTML = lineChart(h.history);
    } catch (e) {
      $('#histChart').innerHTML = `<p class="error">${esc(e.message)}</p>`;
    }
  }

  // ---------- record details ----------
  async function openRecord(r, { owner, onChange }) {
    if (!r) return;
    const change = pct(r.value, r.value30);
    const facts = [[r.label, r.catno].filter(Boolean).join(' · '), [r.country, r.year].filter(Boolean).join(' · '), r.format, r.genres.concat(r.styles).slice(0, 4).join(', ')].filter(Boolean);
    const gain = owner && r.paid != null && r.value != null ? pct(r.value, r.paid) : null;
    openSheet(`
      <div class="detail-top">${art(r.cover || r.thumb, r.title)}
        <div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
        <div class="facts">${facts.map(esc).join('<br>')}</div></div></div>
      <div class="money">
        <div><span>Worth now</span><b>${money(r.value)}</b></div>
        <div><span>30 days</span><b>${pctHtml(change) || '—'}</b></div>
        ${owner && r.list === 'collection' ? `<div><span>Your return</span><b>${pctHtml(gain) || '—'}</b></div>` : `<div><span>For sale</span><b>${r.forSale ?? '—'}</b></div>`}
      </div>
      <p class="muted" style="font-size:12px;margin:-4px 0 14px">Worth = lowest price on the Discogs marketplace right now, in SGD.${r.priceAt ? ' Updated ' + ago(r.priceAt) + '.' : ''}</p>
      <div id="relChart" style="margin-bottom:14px"></div>
      ${owner ? `
        <div class="stack">
          ${r.list === 'collection' ? `<label class="field">What you paid (S$)<input class="input" id="paid" type="text" inputmode="decimal" value="${r.paid ?? ''}" placeholder="e.g. 45"></label>` : ''}
          <label class="field">Notes<textarea class="input" id="notes" maxlength="500" placeholder="Condition, where you got it…">${esc(r.notes)}</textarea></label>
          <button class="btn primary wide" id="saveRec">Save</button>
          <div class="row2">
            ${r.list === 'wishlist' ? '<button class="btn" id="moveRec">I got it · move to crate</button>' : '<button class="btn" id="moveRec">Move to wishlist</button>'}
            <button class="btn danger" id="delRec">Remove</button>
          </div>
        </div>` : `
        <div class="row2">
          <button class="btn primary" id="addMine" ${ownsRelease(r.releaseId, 'collection') ? 'disabled' : ''}>${ownsRelease(r.releaseId, 'collection') ? 'In your crate' : 'I have this too'}</button>
          <button class="btn" id="wantMine" ${ownsRelease(r.releaseId, 'wishlist') ? 'disabled' : ''}>${ownsRelease(r.releaseId, 'wishlist') ? 'On your wishlist' : 'Add to wishlist'}</button>
        </div>`}
      <p style="margin:16px 0 0;font-size:13px"><a href="https://www.discogs.com/release/${r.releaseId}" target="_blank" rel="noopener" style="color:var(--accent)">View on Discogs ↗</a></p>
      <p id="recErr" class="error"></p>`, (root) => {
      const err = (e) => ($('#recErr', root).textContent = e.message);
      api('GET', '/releases/' + r.releaseId).then((rel) => {
        if (rel.history.length > 1) $('#relChart', root).innerHTML = `<div class="card"><h4>Price history</h4>${lineChart(rel.history)}</div>`;
      }).catch(() => {});
      if (owner) {
        $('#saveRec', root).onclick = async () => {
          try {
            const body = { notes: $('#notes', root).value };
            if ($('#paid', root)) {
              const raw = $('#paid', root).value.replace(/[^\d.]/g, '');
              if (raw) body.paid = parseFloat(raw); else body.clearPaid = true;
            }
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
          try {
            await api('POST', '/me/records', { releaseId: r.releaseId, list });
            state.mine = null;
            toast(list === 'collection' ? 'Added to your crate' : 'Added to your wishlist');
            closeSheet();
          } catch (e) { err(e); }
        };
        $('#addMine', root).onclick = () => add('collection');
        $('#wantMine', root).onclick = () => add('wishlist');
      }
    });
  }

  // ---------- pages ----------
  async function renderCrate() {
    if (!state.session) return landing();
    const mine = await loadMine(true);
    await collectionPage(mine.collection, { owner: true, username: state.session.username, list: 'collection', title: 'My crate' });
  }

  async function renderWishlist() {
    if (!state.session) return landing('Want it? <em>Track it.</em>');
    const mine = await loadMine(true);
    await collectionPage(mine.wishlist, { owner: true, username: state.session.username, list: 'wishlist', title: 'Wishlist' });
  }

  function renderAdd() {
    if (!state.session) return landing('Start your <em>crate.</em>');
    view.innerHTML = `
      <header class="page-head"><div class="eyebrow">Add a record</div><hr class="rule"></header>
      <form class="searchbar" id="searchForm" autocomplete="off">
        <span class="muted">⌕</span>
        <input id="searchQ" type="search" placeholder="Album, artist or catalogue number" enterkeyhint="search">
        <button type="button" class="btn" id="scanBtn" title="Scan a barcode">▥ Scan</button>
      </form>
      <p class="sub center">Pick the exact pressing. Coloured and limited editions are listed separately.</p>
      <ul class="results" id="results"></ul>`;
    const q = $('#searchQ');
    q.focus();
    $('#searchForm').onsubmit = (e) => {
      e.preventDefault();
      runSearch({ q: q.value.trim() });
    };
    $('#scanBtn').onclick = startScan;
  }

  async function runSearch(params) {
    const list = $('#results');
    if (!list || (!params.q && !params.barcode)) return;
    list.innerHTML = '<div class="spinner"></div>';
    try {
      const qs = new URLSearchParams(params).toString();
      const res = await api('GET', '/search?' + qs);
      if (!res.results.length) {
        list.innerHTML = `<li class="empty">${params.barcode ? `No vinyl found for barcode ${esc(params.barcode)}. Try searching by name.` : 'No vinyl found. Try fewer words or the catalogue number.'}</li>`;
        return;
      }
      list.innerHTML = res.results.map((r, i) => `
        <li class="result" data-i="${i}">${art(r.thumb, r.title)}
          <div style="min-width:0"><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
          <div class="m">${esc([r.year, r.country, r.label, r.catno].filter(Boolean).join(' · '))}</div>
          <div class="m">${r.colored ? '<span class="dot colored"></span> ' : ''}${esc(r.format)}</div></div>
          <span class="go">＋</span></li>`).join('');
      list.onclick = (e) => {
        const li = e.target.closest('.result');
        if (li) openAdd(res.results[Number(li.dataset.i)]);
      };
    } catch (e) {
      list.innerHTML = `<li class="empty">${esc(e.message)}</li>`;
    }
  }

  function openAdd(r) {
    const inCrate = ownsRelease(r.id, 'collection');
    openSheet(`
      <div class="detail-top">${art(r.thumb, r.title)}
        <div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
        <div class="facts">${esc([r.year, r.country].filter(Boolean).join(' · '))}<br>${esc([r.label, r.catno].filter(Boolean).join(' · '))}<br>${esc(r.format)}</div></div></div>
      <div class="stack">
        <label class="field">What you paid (S$, optional)<input class="input" id="addPaid" type="text" inputmode="decimal" placeholder="e.g. 45"></label>
        <button class="btn primary wide" id="addCrate" ${inCrate ? 'disabled' : ''}>${inCrate ? 'Already in your crate' : 'Add to my crate'}</button>
        <button class="btn wide" id="addWish">Add to wishlist</button>
        <p id="addErr" class="error"></p>
      </div>`, (root) => {
      const add = async (list, btn) => {
        btn.disabled = true;
        $('#addErr', root).textContent = '';
        try {
          const raw = $('#addPaid', root).value.replace(/[^\d.]/g, '');
          const added = await api('POST', '/me/records', { releaseId: r.id, list, paid: list === 'collection' && raw ? parseFloat(raw) : null });
          state.mine = null;
          closeSheet();
          toast(`${list === 'collection' ? 'Added to your crate' : 'Added to your wishlist'}${added.value != null ? ' · worth ' + money(added.value) : ''}`);
        } catch (e) {
          $('#addErr', root).textContent = e.message;
          btn.disabled = false;
        }
      };
      $('#addCrate', root).onclick = (e) => add('collection', e.currentTarget);
      $('#addWish', root).onclick = (e) => add('wishlist', e.currentTarget);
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
    if ('BarcodeDetector' in window) {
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
      zxingReader = new window.ZXing.BrowserMultiFormatReader(hints);
      zxingReader.decodeFromVideoElementContinuously(video, (result) => {
        if (result) found(result.getText());
      });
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

  // ---------- feed and friends ----------
  async function renderFeed() {
    if (!state.session) return landing('See what friends <em>are spinning.</em>');
    const [feed, following] = await Promise.all([api('GET', '/me/feed'), api('GET', `/users/${encodeURIComponent(state.session.username)}/follows?kind=following`)]);
    view.innerHTML = `
      <header class="page-head"><div class="eyebrow">Friends</div><hr class="rule"></header>
      <div class="searchbar"><span class="muted">⌕</span><input id="peopleQ" type="search" placeholder="Find friends by name or username"></div>
      <ul class="people" id="peopleResults"></ul>
      <div class="section-title">Latest from people you follow</div>
      ${feed.items.length ? `<ul class="feed">${feed.items.map((f) => `
        <li class="feed-item" data-user="${esc(f.username)}">${art(f.thumb, f.title)}
          <div><div class="who"><b>${esc(f.displayName)}</b> ${f.list === 'wishlist' ? 'wants' : 'added'} · ${ago(f.addedAt)}</div>
          <div class="t">${esc(f.title)}</div><div class="a">${esc(f.artist)}${f.year ? ' · ' + f.year : ''}</div>
          ${f.value != null ? `<div class="mono muted" style="font-size:12px;margin-top:2px">${money(f.value)}</div>` : ''}</div></li>`).join('')}</ul>`
        : `<div class="empty"><h3>${following.users.length ? 'Quiet for now' : 'Follow some friends'}</h3><p>${following.users.length ? "When people you follow add records, they'll show up here." : 'Search for friends above, or send them your profile link from the You tab.'}</p></div>`}
      ${following.users.length ? `<div class="section-title">Following</div><ul class="people">${following.users.map(personRow).join('')}</ul>` : ''}`;
    view.querySelectorAll('.feed-item').forEach((li) => (li.onclick = () => (location.hash = '#/u/' + encodeURIComponent(li.dataset.user))));
    bindPeople(view);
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
    return `<li class="person" data-user="${esc(u.username)}"><div class="avatar">${initial(u.displayName)}</div>
      <div style="min-width:0;cursor:pointer" data-open><div class="n">${esc(u.displayName)}</div><div class="s">@${esc(u.username)} · ${u.records} records · ${money(u.value)}</div></div>
      ${u.isMe ? '' : `<button class="btn" data-follow="${u.isFollowing ? 'unfollow' : 'follow'}">${u.isFollowing ? 'Following' : 'Follow'}</button>`}</li>`;
  }
  function bindPeople(root) {
    root.querySelectorAll('.person').forEach((li) => {
      const name = li.dataset.user;
      li.querySelector('[data-open]').onclick = () => (location.hash = '#/u/' + encodeURIComponent(name));
      const btn = li.querySelector('[data-follow]');
      if (btn) btn.onclick = async () => {
        const follow = btn.dataset.follow === 'follow';
        try {
          await api(follow ? 'POST' : 'DELETE', `/users/${encodeURIComponent(name)}/follow`);
          btn.dataset.follow = follow ? 'unfollow' : 'follow';
          btn.textContent = follow ? 'Following' : 'Follow';
        } catch (e) { toast(e.message); }
      };
    });
  }

  async function renderUser(username) {
    const profile = await api('GET', '/users/' + encodeURIComponent(username));
    if (profile.isMe) { location.hash = '#/me'; return; }
    const list = location.search.includes('wishlist') ? 'wishlist' : 'collection';
    const res = await api('GET', `/users/${encodeURIComponent(username)}/records?list=${list}`);
    if (state.session) loadMine().catch(() => {});
    const head = `
      <section class="profile-head">
        <div class="avatar">${initial(profile.displayName)}</div>
        <h2>${esc(profile.displayName)}</h2><div class="handle">@${esc(profile.username)}</div>
        ${profile.bio ? `<p class="bio">${esc(profile.bio)}</p>` : ''}
        <div class="counts"><div><b>${profile.records}</b><span>Records</span></div><div><b>${money(profile.value)}</b><span>Worth</span></div><div><b>${profile.followers}</b><span>Followers</span></div></div>
        <button class="btn ${profile.isFollowing ? '' : 'primary'}" id="followBtn">${profile.isFollowing ? 'Following' : 'Follow'}</button>
        <div class="chip-row"><div class="seg"><button data-list="collection" class="${list === 'collection' ? 'on' : ''}">Crate</button><button data-list="wishlist" class="${list === 'wishlist' ? 'on' : ''}">Wishlist · ${profile.wants}</button></div></div>
      </section>`;
    const wrap = document.createElement('div');
    await collectionPage(res.records, { owner: false, username, list, title: list === 'wishlist' ? `${profile.displayName}'s wishlist` : `${profile.displayName}'s crate`, rerender: route });
    wrap.innerHTML = head;
    view.prepend(...wrap.childNodes);
    $('#followBtn').onclick = async (e) => {
      if (!state.session) return openSignIn();
      const follow = !profile.isFollowing;
      try {
        await api(follow ? 'POST' : 'DELETE', `/users/${encodeURIComponent(username)}/follow`);
        profile.isFollowing = follow;
        e.currentTarget.textContent = follow ? 'Following' : 'Follow';
        e.currentTarget.classList.toggle('primary', !follow);
      } catch (err) { toast(err.message); }
    };
    view.querySelectorAll('.profile-head .seg button').forEach((b) => (b.onclick = () => {
      const url = new URL(location.href);
      if (b.dataset.list === 'wishlist') url.search = '?wishlist'; else url.search = '';
      history.replaceState(null, '', url.toString());
      route();
    }));
  }

  async function renderMe() {
    if (!state.session) {
      landing('Your records, <em>valued.</em>');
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
        <div class="counts"><div><b>${profile.records}</b><span>Records</span></div><div data-k="followers" style="cursor:pointer"><b>${profile.followers}</b><span>Followers</span></div><div data-k="following" style="cursor:pointer"><b>${profile.following}</b><span>Following</span></div></div>
        <div class="row2" style="max-width:420px;margin:0 auto"><button class="btn primary" id="shareBtn">Share my crate</button><button class="btn" id="editBtn">Edit profile</button></div>
      </section>
      <div class="cards">
        <div class="card"><h4>Import from Discogs</h4>
          <p class="muted" style="margin:0 0 10px;font-size:14px">Bring in your Discogs collection and wishlist. Your Discogs collection needs to be public.</p>
          <form id="importForm" class="row2"><input class="input" id="discogsUser" placeholder="Discogs username" autocapitalize="none" spellcheck="false"><button class="btn" style="flex:0 0 auto">Import</button></form>
          <p id="importMsg" class="muted" style="font-size:13px;margin:8px 0 0"></p></div>
        <div class="card"><h4>Use Crate like an app</h4>
          <p class="muted" style="margin:0;font-size:14px">On iPhone: open in Safari, tap Share, then <b>Add to Home Screen</b>. On Android: Chrome menu ⋮ → <b>Install app</b>.</p></div>
        <div class="card"><h4>Account</h4>
          <div class="row2"><button class="btn" id="signOut">Sign out</button><button class="btn danger" id="delAcc">Delete account</button></div></div>
      </div>
      <div id="followList"></div>`;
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
      if (!confirm('Delete your Crate account, your records and who you follow? This can’t be undone.')) return;
      try { await api('DELETE', '/me'); setSession(null); go('#/crate'); } catch (e) { toast(e.message); }
    };
    view.querySelectorAll('.counts [data-k]').forEach((d) => (d.onclick = async () => {
      const res = await api('GET', `/users/${encodeURIComponent(profile.username)}/follows?kind=${d.dataset.k}`);
      $('#followList').innerHTML = `<div class="section-title">${d.dataset.k === 'followers' ? 'Followers' : 'Following'}</div><ul class="people">${res.users.map(personRow).join('') || '<li class="empty" style="padding:16px">No one yet.</li>'}</ul>`;
      bindPeople($('#followList'));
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
      loadGoogle().then(() => {
        $('#gWrap', root).classList.remove('hidden');
        window.google.accounts.id.renderButton($('#gBtn', root), { theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', width: Math.min(340, $('#gBtn', root).clientWidth || 300) });
      }).catch(() => {});
    });
  }

  // ---------- start ----------
  api('GET', '/config').then((c) => { state.config = c; }).catch(() => {}).finally(route);
})();
