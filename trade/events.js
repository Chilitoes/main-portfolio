/*
 * Event markers on the price chart: D = dividend, S = stock split (E = earnings, shown only if the
 * server ever sends earnings). Small badges sit along the bottom of the plot, on the bar that contains
 * the event date; hover, tap or focus one for its details. Data comes from the ChartDesk server
 * (/events/SYMBOL, Alpaca corporate actions), never estimated here. Loading never holds up the chart,
 * and a failed load just shows no markers.
 * Which types are shown is kept in 'chartdesk:events' and syncs with the chart settings.
 * Depends on: Account (account.js), MarketData (data.js).
 */
const ChartEvents = (() => {
  const PREF = 'chartdesk:events';
  const TYPES = { E: 'Earnings', D: 'Dividend', S: 'Split' };
  const ORDER = ['E', 'D', 'S'];
  const SIZE = 18; // badge size in px (CSS matches)
  const nyDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' });

  let o = null; // { wrap, chart, getBars, getSymbol, isIntraday, onData }
  let layer = null, tip = null;
  const store = new Map(); // symbol -> server answer, for this visit
  let shown = new Set(readShown());
  let badges = []; // { el, logical, stack, type, events }
  let layoutKey = '';
  let open = null; // { badge, pinned }

  function readShown() {
    try {
      const v = JSON.parse(localStorage.getItem(PREF));
      if (Array.isArray(v)) return v.filter((t) => TYPES[t]);
    } catch (e) { /* storage disabled */ }
    return ORDER.slice();
  }

  // ---------- data ----------
  function load(sym) {
    if (!sym || MarketData.assetOf(sym) !== 'stock' || MarketData.providerId() === 'sample' || store.has(sym)) {
      render();
      return;
    }
    store.set(sym, null); // one request per symbol per visit, even while it is on its way
    Account.api('GET', '/events/' + encodeURIComponent(sym), undefined, 15000)
      .then((d) => {
        if (store.size > 60) store.delete(store.keys().next().value);
        store.set(sym, d && d.symbol === sym ? d : null);
        if (o.getSymbol() === sym) {
          render();
          o.onData();
        }
      })
      .catch(() => store.delete(sym)); // try again next time the symbol opens
  }

  // Types the open symbol has data for (the Earnings toggle shows only when earnings exist).
  function available() {
    const d = store.get(o.getSymbol());
    return { E: !!(d && Array.isArray(d.earnings)), D: true, S: true };
  }

  function eventsOf(d) {
    const out = [];
    if (Array.isArray(d.earnings)) for (const e of d.earnings) if (e && e.date) out.push({ type: 'E', date: e.date, e });
    for (const e of d.dividends || []) out.push({ type: 'D', date: e.ex, e });
    for (const e of d.splits || []) out.push({ type: 'S', date: e.date, e });
    return out;
  }

  // ---------- date -> bar ----------
  const dayOf = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 1000 : null;
  };

  // Bar position (logical index) for an event date, or null when it is before the loaded history.
  // Daily and longer bars start at midnight UTC: the event goes on the last bar starting on or before
  // its date, or past the newest bar for an announced future date. Intraday: the first bar of that
  // trading day in New York.
  function logicalFor(iso, bars, intraday) {
    const n = bars.length;
    if (!n) return null;
    if (intraday) {
      let lo = 0, hi = n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (nyDate.format(bars[mid].time * 1000) < iso) lo = mid + 1;
        else hi = mid;
      }
      if (lo === n) return null;
      if (lo === 0 && nyDate.format(bars[0].time * 1000) > iso) return null;
      return lo;
    }
    const day = dayOf(iso);
    if (day == null || day < bars[0].time) return null;
    const step = n > 1 ? (bars[n - 1].time - bars[0].time) / (n - 1) : 86400;
    if (day >= bars[n - 1].time + step) return n - 1 + Math.floor((day - bars[n - 1].time) / step);
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (bars[mid].time <= day) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }

  // ---------- badges ----------
  function layout() {
    const sym = o.getSymbol();
    const d = store.get(sym);
    const bars = o.getBars();
    const intraday = o.isIntraday();
    const key = d && bars.length ? `${sym}|${intraday}|${bars.length}|${bars[0].time}|${bars[bars.length - 1].time}|${[...shown]}|${!!d.earnings}` : '';
    if (key === layoutKey) return;
    layoutKey = key;
    hideTip();
    layer.textContent = '';
    badges = [];
    if (!key) return;
    const avail = available();
    const groups = new Map(); // "logical|type" -> group
    for (const ev of eventsOf(d)) {
      if (!shown.has(ev.type) || !avail[ev.type]) continue;
      const logical = logicalFor(ev.date, bars, intraday);
      if (logical == null) continue;
      const k = logical + '|' + ev.type;
      if (!groups.has(k)) groups.set(k, { logical, type: ev.type, events: [] });
      groups.get(k).events.push(ev);
    }
    // Different types on one bar stack upwards in a fixed order (E, D, S from the top).
    const byBar = new Map();
    for (const g of [...groups.values()].sort((a, b) => ORDER.indexOf(b.type) - ORDER.indexOf(a.type))) {
      g.stack = byBar.get(g.logical) || 0;
      byBar.set(g.logical, g.stack + 1);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'ev-badge ev-' + g.type.toLowerCase();
      el.textContent = g.type;
      el.setAttribute('aria-label', g.events.map(describe).join('; '));
      el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !(open && open.pinned)) showTip(g, false); });
      el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && open && !open.pinned && open.badge === g) hideTip(); });
      el.addEventListener('focus', () => { if (!(open && open.pinned)) showTip(g, false); });
      el.addEventListener('blur', () => { if (open && !open.pinned && open.badge === g) hideTip(); });
      el.addEventListener('click', () => (open && open.pinned && open.badge === g ? hideTip() : showTip(g, true)));
      // Keep the press on the badge: no chart pan, no drawing grabbed underneath.
      el.addEventListener('pointerdown', (e) => e.stopPropagation());
      g.el = el;
      layer.appendChild(el);
      badges.push(g);
    }
    const priority = { S: 0, E: 1, D: 2 }; // which badge keeps its place when they would overlap
    badges.sort((a, b) => priority[a.type] - priority[b.type]);
  }

  function position() {
    if (!badges.length) return;
    const ts = o.chart.timeScale();
    const w = o.wrap.clientWidth, h = o.wrap.clientHeight;
    let plotW = w, axisH = 26;
    try {
      plotW = w - o.chart.priceScale('right').width();
      axisH = ts.height();
    } catch (e) { /* not laid out yet */ }
    const base = h - axisH - SIZE - 3;
    // Zoomed far out, badges in a row would pile up: one that overlaps a badge already placed waits until
    // you zoom in. Badges come in priority order (splits, earnings, dividends), so the rare ones stay.
    const placed = [];
    for (const g of badges) {
      const x = ts.logicalToCoordinate(g.logical);
      const left = x == null ? 0 : Math.round(x - SIZE / 2);
      const off = x == null || x < SIZE / 2 || x > plotW - SIZE / 2
        || placed.some((p) => p.stack === g.stack && Math.abs(p.x - left) < SIZE + 2);
      g.el.hidden = off;
      if (off) continue;
      g.x = left;
      g.y = Math.round(base - g.stack * (SIZE + 3));
      g.el.style.transform = `translate(${g.x}px, ${g.y}px)`;
      placed.push(g);
    }
    if (open) (open.badge.el.hidden ? hideTip() : placeTip());
  }

  function render() {
    if (!o) return;
    layout();
    position();
  }

  // ---------- details ----------
  const fmtDate = (iso) => {
    const t = dayOf(iso);
    return t == null ? iso : new Date(t * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  };
  const fmtNum = (v) => Number(v).toLocaleString(undefined, { maximumFractionDigits: 6 });
  const money = (v) => '$' + Number(v).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 });
  const ratio = (s) => `${fmtNum(s.to)}-for-${fmtNum(s.from)}`;
  const today = () => new Date().toISOString().slice(0, 10);

  function describe(ev) {
    const e = ev.e;
    if (ev.type === 'D') return `Dividend ${money(e.amount)} per share, ex-date ${fmtDate(e.ex)}`;
    if (ev.type === 'S') return `${ratio(e)} ${e.to < e.from ? 'reverse split' : 'split'} on ${fmtDate(e.date)}`;
    return `Earnings ${fmtDate(e.date)}`;
  }

  // Rows of [label, value] for one event, from what the server sent and nothing else.
  function rows(ev) {
    const e = ev.e;
    const d = store.get(o.getSymbol()) || {};
    if (ev.type === 'D') {
      const r = [['Amount', money(e.amount) + ' per share'], ['Ex-date', fmtDate(e.ex)]];
      if (e.pay) r.push(['Pay date', fmtDate(e.pay)]);
      // Dividends are listed as paid; the chart's prices are adjusted for splits.
      if ((d.splits || []).some((s) => s.date > e.ex)) r.push(['', 'Amount as paid, before later splits']);
      return r;
    }
    if (ev.type === 'S') return [['Ratio', ratio(e)], ['Date', fmtDate(e.date)]];
    const r = [['Date', fmtDate(e.date)]];
    if (Number.isFinite(e.epsActual)) r.push(['EPS actual', fmtNum(e.epsActual)]);
    if (Number.isFinite(e.epsEstimate)) r.push(['EPS estimate', fmtNum(e.epsEstimate)]);
    return r;
  }

  function title(ev) {
    const e = ev.e;
    let t = ev.type === 'S' && e.to < e.from ? 'Reverse split' : TYPES[ev.type];
    if (ev.type === 'D' && e.special) t += ' (special)';
    if (ev.date > today()) t += ' · upcoming';
    return t;
  }

  function showTip(g, pinned) {
    open = { badge: g, pinned };
    tip.textContent = '';
    for (const ev of g.events) {
      const sec = document.createElement('div');
      sec.className = 'ev-sec';
      const h = document.createElement('strong');
      h.textContent = title(ev);
      h.className = 'ev-title ev-t-' + ev.type.toLowerCase();
      sec.appendChild(h);
      for (const [k, v] of rows(ev)) {
        const row = document.createElement('div');
        row.className = k ? 'ev-row' : 'ev-note';
        if (k) {
          const a = document.createElement('span');
          a.textContent = k;
          const b = document.createElement('b');
          b.textContent = v;
          row.append(a, b);
        } else {
          row.textContent = v;
        }
        sec.appendChild(row);
      }
      tip.appendChild(sec);
    }
    const src = document.createElement('div');
    src.className = 'ev-src';
    src.textContent = 'Source: Alpaca';
    tip.appendChild(src);
    tip.classList.remove('hidden');
    placeTip();
  }

  // Above its badge, kept inside the chart.
  function placeTip() {
    const { x, y } = open.badge;
    const w = o.wrap.clientWidth;
    tip.style.left = Math.max(6, Math.min(w - tip.offsetWidth - 6, x + SIZE / 2 - tip.offsetWidth / 2)) + 'px';
    tip.style.top = Math.max(6, y - tip.offsetHeight - 6) + 'px';
  }

  function hideTip() {
    open = null;
    if (tip) tip.classList.add('hidden');
  }

  // ---------- settings ----------
  function toggle(type) {
    if (shown.has(type)) shown.delete(type);
    else shown.add(type);
    try {
      localStorage.setItem(PREF, JSON.stringify(ORDER.filter((t) => shown.has(t))));
    } catch (e) { /* storage disabled */ }
    if (typeof Account !== 'undefined') Account.touched('settings');
    render();
  }

  // Another device's settings arrived.
  function reload() {
    shown = new Set(readShown());
    render();
  }

  function init(options) {
    o = options;
    layer = document.getElementById('eventLayer');
    tip = document.getElementById('eventTip');
    o.chart.timeScale().subscribeVisibleLogicalRangeChange(position);
    document.addEventListener('pointerdown', (e) => {
      if (open && !tip.contains(e.target) && !open.badge.el.contains(e.target)) hideTip();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && open) hideTip();
    });
  }

  return { init, load, render, toggle, reload, isOn: (t) => shown.has(t), available: () => (o ? available() : { E: false, D: true, S: true }) };
})();
