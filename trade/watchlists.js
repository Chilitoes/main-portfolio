/*
 * Watchlists: any number of named lists. Each ticker can carry a colour tag.
 * The controls are static markup in index.html; this module fills and wires them.
 * Data shape: { activeId, lists: [{ id, name, items: [{ sym, tag }] }] }
 * Stored in localStorage under 'chartdesk:watchlists'.
 */
const Watchlists = (() => {
  const TAGS = [
    { id: 'red', name: 'Red', hex: '#ef5350' },
    { id: 'orange', name: 'Orange', hex: '#ff9800' },
    { id: 'yellow', name: 'Yellow', hex: '#fdd835' },
    { id: 'green', name: 'Green', hex: '#4caf50' },
    { id: 'blue', name: 'Blue', hex: '#2962ff' },
    { id: 'purple', name: 'Purple', hex: '#ab47bc' },
    { id: 'grey', name: 'Grey', hex: '#787b86' },
  ];
  const TAG_HEX = Object.fromEntries(TAGS.map((t) => [t.id, t.hex]));
  const TAG_NAME = Object.fromEntries(TAGS.map((t) => [t.id, t.name]));
  const STORAGE_KEY = 'chartdesk:watchlists';
  const LEGACY_KEY = 'chartdesk:watchlist';
  // Your TradingView watchlist (https://www.tradingview.com/watchlists/118361312/), exchange prefixes removed.
  const TRADINGVIEW_SYMBOLS = [
    'ZTS', 'XLV', 'XLK', 'VEEV', 'PLTR', 'NVDA', 'NOW', 'MSFT', 'META', 'MA',
    'LULU', 'INTU', 'CPRT', 'BKNG', 'AVGO', 'AIPO', 'ADBE', 'DRAM', 'FICO', 'ICE',
    'APP', 'SPGI', 'GOOGL', 'AAPL', 'MCD', 'NFLX', 'RMD', 'AMZN', 'QQQ', 'JPM',
  ];

  let data = null;
  let filter = '';
  let hooks = null;
  let tagTarget = null;
  const els = {};

  const fmtPrice = (v, digits = 2) =>
    Number.isFinite(v) ? v.toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '—';
  const newId = () => 'wl' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function makeList(name, symbols) {
    return { id: newId(), name, items: (symbols || []).map((sym) => ({ sym, tag: null })) };
  }

  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (v && Array.isArray(v.lists) && v.lists.length) {
        if (!v.lists.some((l) => l.id === v.activeId)) v.activeId = v.lists[0].id;
        return v;
      }
    } catch (e) { /* fall through to defaults */ }
    // Migrate the single watchlist saved by the earlier version, if any.
    let legacy = null;
    try {
      legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null');
    } catch (e) { /* ignore */ }
    const first = makeList(Array.isArray(legacy) ? 'Main' : 'TradingView', Array.isArray(legacy) ? legacy : TRADINGVIEW_SYMBOLS);
    return { activeId: first.id, lists: [first] };
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* storage disabled */ }
    if (hooks && hooks.onSave) hooks.onSave(data);
  }

  // Swaps in lists from elsewhere (a signed-in account). Ignores anything malformed.
  function replaceData(next) {
    if (!next || !Array.isArray(next.lists) || !next.lists.length) return false;
    const lists = next.lists
      .filter((l) => l && typeof l.id === 'string' && Array.isArray(l.items))
      .map((l) => ({
        id: l.id,
        name: String(l.name || 'Watchlist').slice(0, 40),
        items: l.items.filter((i) => i && typeof i.sym === 'string').map((i) => ({ sym: i.sym, tag: i.tag || null })),
      }));
    if (!lists.length) return false;
    data = { activeId: lists.some((l) => l.id === next.activeId) ? next.activeId : lists[0].id, lists };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* storage disabled */ }
    renderSelect();
    render();
    hooks.onListChange();
    return true;
  }

  function active() {
    return data.lists.find((l) => l.id === data.activeId) || data.lists[0];
  }

  function symbols() {
    return active().items.map((i) => i.sym);
  }

  function commit() {
    save();
    renderSelect();
    render();
  }

  function addSymbol(sym) {
    if (!sym) return;
    const list = active();
    if (list.items.some((i) => i.sym === sym)) return;
    list.items.push({ sym, tag: null });
    commit();
    hooks.onItemsChanged();
  }

  // ---------- rendering ----------
  function renderSelect() {
    els.select.innerHTML = '';
    for (const l of data.lists) {
      const o = document.createElement('option');
      o.value = l.id;
      o.textContent = `${l.name} (${l.items.length})`;
      els.select.appendChild(o);
    }
    els.select.value = active().id;
  }

  function updateChips() {
    els.filters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.filter === filter));
  }

  function render() {
    const st = hooks.getState();
    const list = active();
    els.list.innerHTML = '';
    // Reordering a filtered view would be ambiguous, so the handles hide while a colour filter is on.
    els.list.classList.toggle('filtered', !!filter);
    for (const item of list.items) {
      if (filter && item.tag !== filter) continue;
      const q = st.quotes[item.sym];
      const li = document.createElement('li');
      li.dataset.sym = item.sym;
      if (item.sym === st.symbol) li.classList.add('active');

      const handle = document.createElement('span');
      handle.className = 'wl-handle';
      handle.title = 'Drag to reorder';
      handle.textContent = '⋮⋮';

      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = 'wl-tag' + (item.tag ? '' : ' empty');
      tag.title = item.tag ? 'Colour: ' + TAG_NAME[item.tag] : 'Set colour tag';
      if (item.tag) tag.style.background = TAG_HEX[item.tag];

      const sym = document.createElement('span');
      sym.className = 'wl-sym';
      sym.textContent = item.sym;
      const note = hooks.noteFor ? hooks.noteFor(item.sym) : '';
      if (note) {
        const mark = document.createElement('span');
        mark.className = 'wl-note';
        mark.textContent = '✎';
        mark.title = note;
        sym.appendChild(mark);
      }

      const price = document.createElement('span');
      price.className = 'wl-price';
      const chg = document.createElement('span');
      chg.className = 'wl-chg';
      if (q) {
        price.textContent = fmtPrice(q.last, hooks.digitsFor(item.sym, q.last));
        const diff = q.last - q.prev;
        const pct = q.prev ? (diff / q.prev) * 100 : 0;
        chg.textContent = `${diff >= 0 ? '+' : ''}${pct.toFixed(2)}%`;
        chg.className = 'wl-chg ' + (diff >= 0 ? 'up' : 'down');
      } else {
        price.textContent = st.failed.has(item.sym) ? 'n/a' : '…';
      }

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'wl-remove';
      rm.title = 'Remove from this watchlist';
      rm.textContent = '×';

      li.append(handle, tag, sym, price, chg, rm);
      els.list.appendChild(li);
    }
    if (!els.list.children.length) {
      const empty = document.createElement('li');
      empty.className = 'wl-empty';
      empty.textContent = filter ? 'No tickers with this colour.' : 'No tickers yet. Add one above.';
      els.list.appendChild(empty);
    }
    updateChips();
  }

  // ---------- colour filter chips and tag menu ----------
  function buildFilters() {
    els.filters.innerHTML = '';
    const all = document.createElement('button');
    all.type = 'button';
    all.className = 'chip';
    all.dataset.filter = '';
    all.textContent = 'All';
    els.filters.appendChild(all);
    for (const t of TAGS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.filter = t.id;
      b.title = 'Show ' + t.name.toLowerCase() + ' tags';
      b.style.background = t.hex;
      els.filters.appendChild(b);
    }
  }

  function buildTagMenu() {
    const menu = document.createElement('div');
    menu.className = 'tag-menu hidden';
    for (const t of TAGS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.dataset.tag = t.id;
      b.title = t.name;
      b.style.background = t.hex;
      menu.appendChild(b);
    }
    const none = document.createElement('button');
    none.type = 'button';
    none.className = 'swatch none';
    none.dataset.tag = '';
    none.title = 'No colour';
    none.textContent = '×';
    menu.appendChild(none);
    document.body.appendChild(menu);
    els.menu = menu;
  }

  function showMenu(anchor) {
    const r = anchor.getBoundingClientRect();
    els.menu.classList.remove('hidden');
    const mw = els.menu.offsetWidth;
    const mh = els.menu.offsetHeight;
    let top = r.bottom + 6;
    if (top + mh > window.innerHeight - 8) top = r.top - mh - 6;
    const left = Math.min(r.left, window.innerWidth - mw - 8);
    els.menu.style.top = Math.max(8, top) + 'px';
    els.menu.style.left = Math.max(8, left) + 'px';
  }

  function hideMenu() {
    els.menu.classList.add('hidden');
    tagTarget = null;
  }

  // ---------- import ----------
  // Accepts plain tickers or TradingView exports: "NASDAQ:AAPL,NYSE:JPM", one per line,
  // with optional "###Section" header lines. Exchange prefixes are dropped.
  function parseSymbols(text) {
    const seen = new Set();
    const out = [];
    for (const line of String(text).split(/\r?\n/)) {
      if (line.trim().startsWith('#')) continue;
      for (const token of line.split(/[\s,;]+/)) {
        const sym = normalizeToken(token);
        if (sym && !seen.has(sym)) {
          seen.add(sym);
          out.push(sym);
        }
      }
    }
    return out;
  }

  // Whole token, so FX:EURUSD and CRYPTO:BTCUSD keep their prefix. Other exchange prefixes are dropped by normalize.
  function normalizeToken(token) {
    return hooks.normalize(String(token).trim());
  }

  function openImport() {
    els.importName.value = '';
    els.importText.value = '';
    els.importFile.value = '';
    els.importModal.classList.remove('hidden');
    els.importText.focus();
  }

  function closeImport() {
    els.importModal.classList.add('hidden');
  }

  // Confirmation before a whole watchlist is deleted. Removing single tickers does not ask.
  function openDeleteList() {
    const list = active();
    els.deleteText.textContent =
      `"${list.name}" and its ${list.items.length} ticker(s) will be removed. This can't be undone.`;
    els.deleteModal.classList.remove('hidden');
    els.deleteCancel.focus();
  }

  function closeDeleteList() {
    els.deleteModal.classList.add('hidden');
  }

  function confirmDeleteList() {
    const list = active();
    data.lists = data.lists.filter((l) => l.id !== list.id);
    if (!data.lists.length) data.lists.push(makeList('Watchlist 1'));
    data.activeId = data.lists[0].id;
    commit();
    closeDeleteList();
    hooks.onListChange();
  }

  function confirmImport() {
    const symbols = parseSymbols(els.importText.value);
    if (!symbols.length) {
      alert('No valid tickers found. Paste symbols such as AAPL, MSFT or NASDAQ:AAPL.');
      return;
    }
    const name = els.importName.value.trim() || `Imported ${data.lists.length + 1}`;
    const list = makeList(name, symbols);
    data.lists.push(list);
    data.activeId = list.id;
    closeImport();
    commit();
    hooks.onListChange();
  }

  // ---------- events ----------
  function onListClick(e) {
    const li = e.target.closest('li[data-sym]');
    if (!li) return;
    const sym = li.dataset.sym;
    if (e.target.closest('.wl-tag')) {
      tagTarget = sym;
      showMenu(e.target.closest('.wl-tag'));
      return;
    }
    if (e.target.closest('.wl-remove')) {
      const list = active();
      list.items = list.items.filter((i) => i.sym !== sym);
      commit();
      return;
    }
    hooks.onSelect(sym);
  }

  function onMenuClick(e) {
    const b = e.target.closest('.swatch');
    if (!b || tagTarget === null) return;
    const item = active().items.find((i) => i.sym === tagTarget);
    if (item) {
      item.tag = b.dataset.tag || null;
      commit();
    }
    hideMenu();
  }

  // ---------- drag to reorder ----------
  // Press the ⋮⋮ handle and drag; the row follows the finger and a line shows where it will land.
  function bindDrag() {
    let drag = null;
    let scrollTimer = null;

    const rows = () => [...els.list.querySelectorAll('li[data-sym]')];
    function targetIndex(y) {
      let i = 0;
      for (const li of rows()) {
        if (li === drag.li) continue;
        const r = li.getBoundingClientRect();
        if (y > r.top + r.height / 2) i++;
      }
      return i;
    }
    function showMarker(y) {
      const others = rows().filter((li) => li !== drag.li);
      others.forEach((li) => li.classList.remove('drop-before', 'drop-after'));
      const i = targetIndex(y);
      if (others[i]) others[i].classList.add('drop-before');
      else if (others.length) others[others.length - 1].classList.add('drop-after');
    }
    function autoScroll() {
      clearInterval(scrollTimer);
      scrollTimer = setInterval(() => {
        if (!drag) return clearInterval(scrollTimer);
        const r = els.list.getBoundingClientRect();
        const step = drag.y < r.top + 36 ? -8 : drag.y > r.bottom - 36 ? 8 : 0;
        if (step) {
          els.list.scrollTop += step;
          drag.li.style.transform = `translateY(${drag.y - drag.startY + els.list.scrollTop - drag.startScroll}px)`;
          showMarker(drag.y);
        }
      }, 16);
    }

    els.list.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('.wl-handle');
      if (!handle || filter) return;
      e.preventDefault();
      hideMenu();
      const li = handle.closest('li');
      drag = { li, id: e.pointerId, startY: e.clientY, y: e.clientY, startScroll: els.list.scrollTop, from: rows().indexOf(li) };
      handle.setPointerCapture(e.pointerId);
      li.classList.add('dragging');
      autoScroll();
    });
    els.list.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.y = e.clientY;
      drag.li.style.transform = `translateY(${e.clientY - drag.startY + els.list.scrollTop - drag.startScroll}px)`;
      showMarker(e.clientY);
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      clearInterval(scrollTimer);
      const to = targetIndex(drag.y);
      const from = drag.from;
      drag.li.classList.remove('dragging');
      drag.li.style.transform = '';
      rows().forEach((li) => li.classList.remove('drop-before', 'drop-after'));
      drag = null;
      if (e.type === 'pointercancel' || to === from) return;
      const items = active().items;
      const [moved] = items.splice(from, 1);
      items.splice(to, 0, moved);
      commit();
    };
    els.list.addEventListener('pointerup', end);
    els.list.addEventListener('pointercancel', end);
  }

  // ---------- sharing ----------
  // Makes a link that copies the open watchlist into whoever opens it. Needs an account.
  async function share() {
    if (!Account.isSignedIn()) return Account.open();
    const list = active();
    if (!list.items.length) return alert('Add some tickers before sharing this watchlist.');
    try {
      const res = await Account.api('POST', '/shares', { name: list.name, items: list.items });
      const url = `${location.origin}${location.pathname}?list=${encodeURIComponent(res.id)}`;
      if (navigator.share) {
        await navigator.share({ title: `${list.name} watchlist on ChartDesk`, url }).catch(() => {});
      } else {
        try {
          await navigator.clipboard.writeText(url);
          alert('Link copied. Send it to a friend to share this watchlist.');
        } catch (e) {
          prompt('Copy this link to share the watchlist:', url);
        }
      }
    } catch (e) {
      alert(e.message);
    }
  }

  // Opened from a ?list= link: offer to add the shared list.
  async function offerShared(id) {
    let shared;
    try {
      shared = await Account.api('GET', '/shares/' + encodeURIComponent(id));
    } catch (e) {
      alert(e.message);
      return;
    }
    els.shareText.textContent =
      `${shared.from} shared “${shared.name}” (${shared.items.length} ticker${shared.items.length === 1 ? '' : 's'}). ` +
      'Add it to your watchlists?';
    els.shareModal.classList.remove('hidden');
    els.shareGo.onclick = () => {
      const list = makeList(shared.name);
      list.items = shared.items.filter((i) => i && typeof i.sym === 'string').map((i) => ({ sym: i.sym, tag: i.tag || null }));
      data.lists.push(list);
      data.activeId = list.id;
      commit();
      hooks.onListChange();
      els.shareModal.classList.add('hidden');
    };
  }

  function bind() {
    els.shareBtn.addEventListener('click', share);
    els.shareCancel.addEventListener('click', () => els.shareModal.classList.add('hidden'));
    els.shareModal.addEventListener('click', (e) => {
      if (e.target === els.shareModal) els.shareModal.classList.add('hidden');
    });
    els.select.addEventListener('change', () => {
      data.activeId = els.select.value;
      save();
      render();
      hooks.onListChange();
    });

    els.newBtn.addEventListener('click', () => {
      const name = prompt('Name for the new watchlist:', `Watchlist ${data.lists.length + 1}`);
      if (!name || !name.trim()) return;
      const list = makeList(name.trim());
      data.lists.push(list);
      data.activeId = list.id;
      commit();
      hooks.onListChange();
    });

    els.renameBtn.addEventListener('click', () => {
      const list = active();
      const name = prompt('Rename watchlist:', list.name);
      if (!name || !name.trim()) return;
      list.name = name.trim();
      commit();
    });

    els.deleteBtn.addEventListener('click', openDeleteList);
    els.deleteCancel.addEventListener('click', closeDeleteList);
    els.deleteGo.addEventListener('click', confirmDeleteList);
    els.deleteModal.addEventListener('click', (e) => {
      if (e.target === els.deleteModal) closeDeleteList();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.deleteModal.classList.contains('hidden')) closeDeleteList();
    });

    els.importBtn.addEventListener('click', openImport);
    els.importCancel.addEventListener('click', closeImport);
    els.importGo.addEventListener('click', confirmImport);
    els.importModal.addEventListener('click', (e) => {
      if (e.target === els.importModal) closeImport();
    });
    els.importFile.addEventListener('change', () => {
      const file = els.importFile.files && els.importFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        els.importText.value = String(reader.result || '');
        if (!els.importName.value) els.importName.value = file.name.replace(/\.[^.]+$/, '');
      };
      reader.readAsText(file);
    });

    els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sym = hooks.normalize(els.input.value);
      els.input.value = '';
      if (sym) addSymbol(sym);
    });

    els.addCurrent.addEventListener('click', () => addSymbol(hooks.currentSymbol()));

    els.filters.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      filter = b.dataset.filter;
      render();
    });

    els.list.addEventListener('click', onListClick);
    els.list.addEventListener('scroll', hideMenu);
    els.menu.addEventListener('click', onMenuClick);

    document.addEventListener('click', (e) => {
      if (!els.menu.contains(e.target) && !e.target.closest('.wl-tag')) hideMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hideMenu();
    });
    window.addEventListener('resize', hideMenu);
  }

  function init(options) {
    hooks = options;
    data = load();
    els.select = document.getElementById('wlSelect');
    els.newBtn = document.getElementById('wlNew');
    els.moreBtn = document.getElementById('wlMoreBtn');
    els.moreMenu = document.getElementById('wlMoreMenu');
    els.renameBtn = document.getElementById('wlRename');
    els.deleteBtn = document.getElementById('wlDelete');
    els.importBtn = document.getElementById('wlImport');
    els.shareBtn = document.getElementById('wlShare');
    els.shareModal = document.getElementById('shareModal');
    els.shareText = document.getElementById('shareText');
    els.shareGo = document.getElementById('shareGo');
    els.shareCancel = document.getElementById('shareCancel');
    els.importModal = document.getElementById('importModal');
    els.deleteModal = document.getElementById('deleteListModal');
    els.deleteText = document.getElementById('deleteListText');
    els.deleteCancel = document.getElementById('deleteListCancel');
    els.deleteGo = document.getElementById('deleteListGo');
    els.importName = document.getElementById('importName');
    els.importText = document.getElementById('importText');
    els.importFile = document.getElementById('importFile');
    els.importCancel = document.getElementById('importCancel');
    els.importGo = document.getElementById('importGo');
    els.form = document.getElementById('wlForm');
    els.input = document.getElementById('wlInput');
    els.addCurrent = document.getElementById('wlAddCurrent');
    els.filters = document.getElementById('wlFilters');
    els.list = document.getElementById('watchlist');

    buildFilters();
    buildTagMenu();
    bind();
    if (els.moreBtn && els.moreMenu) {
      const closeMore = () => {
        els.moreMenu.classList.add('hidden');
        els.moreBtn.setAttribute('aria-expanded', 'false');
      };
      els.moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = els.moreMenu.classList.toggle('hidden');
        els.moreBtn.setAttribute('aria-expanded', String(!open));
      });
      els.moreMenu.addEventListener('click', () => closeMore());
      document.addEventListener('click', (e) => {
        if (!els.moreMenu.classList.contains('hidden') && !e.target.closest('.wl-more-wrap')) closeMore();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !els.moreMenu.classList.contains('hidden')) {
          closeMore();
          els.moreBtn.focus();
        }
      });
    }
    bindDrag();
    save();
    renderSelect();
    render();
  }

  return { init, render, symbols, replaceData, offerShared, getData: () => data };
})();
