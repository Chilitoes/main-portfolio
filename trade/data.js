/*
 * Market data layer: stocks, forex (FX:EURUSD) and crypto (CRYPTO:BTCUSD).
 *  - Forex needs Polygon.io. Crypto works with either service. Alpaca serves stocks and crypto.
 *  - Sample provider: deterministic, offline OHLCV data. Used by default.
 *  - Polygon.io provider: real stock aggregates when an API key is saved.
 *  - Alpaca provider: real stock bars and snapshots (IEX feed) and crypto bars when a key ID and secret are saved.
 *  - Both can be saved together. Each request goes to every service that supports it, and the first to answer wins.
 * Every bar: { time (UNIX seconds), open, high, low, close, volume }
 */
const MarketData = (() => {
  const DAY = 86400;
  const INTRADAY_SEC = { '1m': 60, '5m': 300, '15m': 900, '1h': 3600 };

  // ---------- generic helpers ----------
  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussian(rnd) {
    let u = 0;
    while (u === 0) u = rnd();
    const v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  // Group bars by keyFn(time); open = first, close = last, high/low = extremes, volume = sum.
  function aggregate(bars, keyFn) {
    const map = new Map();
    for (const b of bars) {
      const k = keyFn(b.time);
      const a = map.get(k);
      if (!a) {
        map.set(k, { time: k, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume });
      } else {
        a.high = Math.max(a.high, b.high);
        a.low = Math.min(a.low, b.low);
        a.close = b.close;
        a.volume += b.volume;
      }
    }
    return [...map.values()];
  }

  const dayKey = (t) => Math.floor(t / DAY) * DAY;
  const weekKey = (t) => {
    const d = dayKey(t);
    const offset = (new Date(d * 1000).getUTCDay() + 6) % 7; // Monday start
    return d - offset * DAY;
  };
  const monthKey = (t) => {
    const dt = new Date(t * 1000);
    return Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), 1) / 1000;
  };

  function lastTradingDay() {
    const d = new Date();
    d.setUTCHours(0, 0, 0, 0);
    while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() - 1);
    return d;
  }

  function quoteFrom(bars) {
    const n = bars.length;
    const last = bars[n - 1].close;
    const prev = n > 1 ? bars[n - 2].close : last;
    return { last, prev };
  }

  // ---------- symbols: stocks, forex and crypto ----------
  // Forex and crypto are typed as FX:EURUSD and CRYPTO:BTCUSD. Exchange prefixes copied from TradingView
  // map to one of these; any other prefix (NASDAQ:AAPL) is dropped and the ticker kept.
  const FX_PREFIXES = new Set(['FX', 'FX_IDC', 'OANDA', 'FXCM']);
  const CRYPTO_PREFIXES = new Set(['CRYPTO', 'BINANCE', 'COINBASE', 'BITSTAMP', 'KRAKEN', 'BITFINEX', 'BYBIT', 'GEMINI']);

  // The symbol as ChartDesk stores it, or null if it is not valid.
  function canonical(raw) {
    const v = String(raw || '').trim().toUpperCase();
    const m = /^([A-Z_]+):([A-Z0-9.\-]{1,15})$/.exec(v);
    if (m) {
      if (FX_PREFIXES.has(m[1])) return 'FX:' + m[2];
      if (CRYPTO_PREFIXES.has(m[1])) return 'CRYPTO:' + m[2];
      return m[2];
    }
    return /^[A-Z][A-Z0-9.\-]{0,9}$/.test(v) ? v : null;
  }

  const assetOf = (sym) => (sym.startsWith('FX:') ? 'fx' : sym.startsWith('CRYPTO:') ? 'crypto' : 'stock');

  // Polygon's ticker: C:EURUSD for forex, X:BTCUSD for crypto, the plain ticker for stocks.
  function polyTicker(sym) {
    const a = assetOf(sym);
    if (a === 'stock') return sym;
    return (a === 'fx' ? 'C:' : 'X:') + sym.slice(sym.indexOf(':') + 1);
  }

  // Decimal places for prices. Stocks 2. Forex 5 (3 for yen-style quotes). Crypto depends on the price.
  function digitsFor(sym, price) {
    const a = assetOf(sym);
    if (a === 'stock' || !Number.isFinite(price)) return 2;
    if (a === 'fx') return price < 10 ? 5 : 3;
    if (price >= 1000) return 2;
    if (price >= 1) return 4;
    return 6;
  }

  // ---------- sample provider ----------
  // Sample price level and volatility by asset. Stocks keep the original numbers.
  function profileFor(sym) {
    const a = assetOf(sym);
    if (a === 'fx') return { lo: 0.6, hi: 1.7, vol: 0.004, drift: 0.00002, volume: 0 };
    if (a === 'crypto') return { lo: 500, hi: 90000, vol: 0.035, drift: 0.0005, volume: 1 };
    return { lo: 20, hi: 500, vol: 0.016, drift: 0.0003, volume: 1 };
  }

  function generateDaily(symbol, years = 5) {
    const rnd = mulberry32(hashString(symbol));
    const p = profileFor(symbol);
    const end = lastTradingDay();
    const start = new Date(end);
    start.setUTCFullYear(start.getUTCFullYear() - years);

    const bars = [];
    let price = 30 + rnd() * 470;
    const drift = p.drift;
    const vol = p.vol;
    for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
      const dow = d.getUTCDay();
      if (dow === 0 || dow === 6) continue;
      const open = price * (1 + gaussian(rnd) * 0.004);
      const close = open * (1 + drift + vol * gaussian(rnd));
      const high = Math.max(open, close) * (1 + Math.abs(gaussian(rnd)) * 0.006);
      const low = Math.min(open, close) * (1 - Math.abs(gaussian(rnd)) * 0.006);
      const volume = Math.round((1.5e6 + rnd() * 6e6) * (1 + Math.abs(close / open - 1) * 25) * p.volume);
      bars.push({ time: Math.floor(d.getTime() / 1000), open, high, low, close, volume });
      price = close;
    }
    // Rescale so each symbol ends at a plausible price for its asset type.
    const target = p.lo + rnd() * (p.hi - p.lo);
    const scale = target / bars[bars.length - 1].close;
    for (const b of bars) {
      b.open *= scale;
      b.high *= scale;
      b.low *= scale;
      b.close *= scale;
    }
    return bars;
  }

  // 1-minute bars for the last few sessions, scaled so the final close matches the daily close.
  function generateMinutes(symbol, daily, sessions = 5) {
    const rnd = mulberry32(hashString(symbol + ':1m'));
    const p = profileFor(symbol);
    const volMul = p.vol / 0.016; // 1 for stocks, so their minute bars are unchanged
    const sessionDays = daily.slice(-sessions).map((b) => b.time);
    let price = daily[daily.length - sessions - 1].close;
    const bars = [];
    for (const dayT of sessionDays) {
      const open0 = dayT + 13.5 * 3600; // 09:30 New York (approximate, UTC-based)
      for (let m = 0; m < 390; m++) {
        const o = price;
        const c = o * (1 + 0.0009 * volMul * gaussian(rnd));
        const h = Math.max(o, c) * (1 + Math.abs(gaussian(rnd)) * 0.0005);
        const l = Math.min(o, c) * (1 - Math.abs(gaussian(rnd)) * 0.0005);
        const v = Math.round((5000 + rnd() * 40000) * p.volume);
        bars.push({ time: open0 + m * 60, open: o, high: h, low: l, close: c, volume: v });
        price = c;
      }
    }
    const scale = daily[daily.length - 1].close / bars[bars.length - 1].close;
    for (const b of bars) {
      b.open *= scale;
      b.high *= scale;
      b.low *= scale;
      b.close *= scale;
    }
    return bars;
  }

  // 2D bars: each bar covers two consecutive trading days. Pairs are counted back
  // from the latest day, so the newest bar always has two days in it.
  function pairDaily(daily) {
    const out = [];
    let end = daily.length;
    while (end > 0) {
      const start = Math.max(0, end - 2);
      const chunk = daily.slice(start, end);
      out.unshift({
        time: chunk[0].time,
        open: chunk[0].open,
        high: Math.max(...chunk.map((b) => b.high)),
        low: Math.min(...chunk.map((b) => b.low)),
        close: chunk[chunk.length - 1].close,
        volume: chunk.reduce((s, b) => s + b.volume, 0),
      });
      end = start;
    }
    return out;
  }

  const sampleCache = new Map();
  function sampleSeries(symbol) {
    if (!sampleCache.has(symbol)) {
      const daily = generateDaily(symbol);
      sampleCache.set(symbol, { daily, minutes: generateMinutes(symbol, daily) });
    }
    return sampleCache.get(symbol);
  }

  function sampleBars(symbol, tf) {
    const { daily, minutes } = sampleSeries(symbol);
    if (INTRADAY_SEC[tf]) {
      const sec = INTRADAY_SEC[tf];
      return sec === 60 ? minutes : aggregate(minutes, (t) => Math.floor(t / sec) * sec);
    }
    if (tf === '1D') return daily;
    if (tf === '2D') return pairDaily(daily);
    if (tf === '1W') return aggregate(daily, weekKey);
    if (tf === '1M') return aggregate(daily, monthKey);
    throw new Error('Unknown timeframe ' + tf);
  }

  // ---------- Polygon.io provider ----------
  const POLY_TF = {
    '1m': { mult: 1, span: 'minute', days: 30 },
    '5m': { mult: 5, span: 'minute', days: 60 },
    '15m': { mult: 15, span: 'minute', days: 120 },
    '1h': { mult: 1, span: 'hour', days: 365 },
    '1D': { mult: 1, span: 'day', days: 365 * 5 },
    '2D': { mult: 2, span: 'day', days: 365 * 5 },
    '1W': { mult: 1, span: 'week', days: 365 * 10 },
    '1M': { mult: 1, span: 'month', days: 365 * 15 },
  };

  let polyKey = '';
  let alpacaKeyId = '';
  let alpacaSecret = '';
  // The ChartDesk server holds the owner's keys: { base, polygon, alpaca }. A key saved in
  // Data settings still wins for that service, so anyone can use their own plan instead.
  let server = null;
  const ownPoly = () => !!polyKey;
  const ownAlpaca = () => !!(alpacaKeyId && alpacaSecret);
  const viaServer = (svc) => !!(server && server[svc]);
  let freeTierLimit = true; // free plan: Polygon 5 requests per minute, Alpaca 200 per minute
  // Each service has its own request queue, so a slow queue on one never holds up the other.
  const polyLane = { waiting: [], last: 0, busy: false, gapMs: () => (ownPoly() ? 13000 : 0) };
  const alpacaLane = { waiting: [], last: 0, busy: false, gapMs: () => (ownAlpaca() ? 350 : 0) };

  // Requests queue here so each service's free-tier spacing holds. Chart requests (high) go ahead of quotes.
  function gate(lane, high) {
    return new Promise((release) => {
      lane.waiting.push({ high, release });
      pump(lane);
    });
  }
  async function pump(lane) {
    if (lane.busy) return;
    lane.busy = true;
    try {
      while (lane.waiting.length) {
        let i = lane.waiting.findIndex((w) => w.high);
        if (i < 0) i = 0;
        const [job] = lane.waiting.splice(i, 1);
        if (freeTierLimit) {
          const wait = lane.last + lane.gapMs() - Date.now();
          if (wait > 0) await new Promise((r) => setTimeout(r, wait));
          lane.last = Date.now();
        }
        job.release();
      }
    } finally {
      lane.busy = false;
    }
  }

  const isoDate = (ms) => new Date(ms).toISOString().slice(0, 10);

  // Polygon.io URL for a path such as 'v2/aggs/...?...': direct with your key, or through the server.
  function polyUrl(pathAndQuery) {
    if (ownPoly()) {
      const sep = pathAndQuery.includes('?') ? '&' : '?';
      return `https://api.polygon.io/${pathAndQuery}${sep}apiKey=${encodeURIComponent(polyKey)}`;
    }
    return `${server.base}/polygon/${pathAndQuery}`;
  }

  async function polyAggregates(symbol, mult, span, fromMs, toMs, high = false) {
    if (!hasPoly()) throw new Error('No Polygon API key saved');
    await gate(polyLane, high);
    const url = polyUrl(
      `v2/aggs/ticker/${encodeURIComponent(symbol)}/range/${mult}/${span}` +
        `/${isoDate(fromMs)}/${isoDate(toMs)}?adjusted=true&sort=asc&limit=50000`
    );
    let res;
    try {
      res = await fetch(url);
    } catch (e) {
      throw new Error('Network error contacting Polygon.io');
    }
    let json = {};
    try {
      json = await res.json();
    } catch (e) { /* non-JSON error body */ }
    if (res.status === 403 && symbol.includes(':')) {
      throw new Error('Your Polygon.io plan does not include forex or crypto data');
    }
    if (!res.ok) {
      throw new Error(json.error || json.message || `Polygon.io returned HTTP ${res.status}`);
    }
    if (!json.results || json.results.length === 0) {
      throw new Error(`No data returned for ${symbol}`);
    }
    return json.results;
  }

  async function polyBars(symbol, tf) {
    const cfg = POLY_TF[tf];
    if (!cfg) throw new Error('Unknown timeframe ' + tf);
    const to = Date.now();
    const results = await polyAggregates(polyTicker(symbol), cfg.mult, cfg.span, to - cfg.days * 86400000, to, true);
    const intraday = !!INTRADAY_SEC[tf];
    return results.map((r) => ({
      time: intraday ? Math.floor(r.t / 1000) : dayKey(Math.floor(r.t / 1000)),
      open: r.o,
      high: r.h,
      low: r.l,
      close: r.c,
      volume: r.v,
    }));
  }

  // ---------- grouped daily prices (every stock in one call) ----------
  // One call returns each US stock's close for a trading day. The watchlist needs only two
  // of these (the latest and the previous trading day), instead of one call per stock.
  const GROUPED_PREFIX = 'chartdesk:grouped:';
  const GROUPED_KEEP = 4; // days kept on the device
  let groupedBlocked = false; // true when the plan does not include the endpoint
  const groupedMem = new Map(); // date -> Promise<{ SYMBOL: close } | null>
  let latestPromise = null; // Promise<[latest, previous]>

  function readGroupedCache(date) {
    try {
      const v = localStorage.getItem(GROUPED_PREFIX + date);
      return v === null ? undefined : JSON.parse(v);
    } catch (e) {
      return undefined;
    }
  }
  function writeGroupedCache(date, map) {
    try {
      localStorage.setItem(GROUPED_PREFIX + date, JSON.stringify(map));
      const dates = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(GROUPED_PREFIX)) dates.push(k.slice(GROUPED_PREFIX.length));
      }
      dates.sort().reverse().slice(GROUPED_KEEP).forEach((d) => localStorage.removeItem(GROUPED_PREFIX + d));
    } catch (e) { /* storage disabled or full */ }
  }

  // Fetches one Polygon.io URL through the request queue and returns the parsed JSON.
  async function polyJSON(url, high) {
    await gate(polyLane, high);
    let res;
    try {
      res = await fetch(url);
    } catch (e) {
      throw new Error('Network error contacting Polygon.io');
    }
    let json = {};
    try {
      json = await res.json();
    } catch (e) { /* non-JSON error body */ }
    if (res.status === 403) {
      const err = new Error(json.message || 'Your Polygon.io plan does not include this data');
      err.notEntitled = true;
      throw err;
    }
    if (!res.ok) {
      throw new Error(json.error || json.message || `Polygon.io returned HTTP ${res.status}`);
    }
    return json;
  }

  // Closing prices for every stock on one trading day, or null when the market was closed.
  function groupedDay(date) {
    if (!groupedMem.has(date)) {
      const p = (async () => {
        const cached = readGroupedCache(date);
        if (cached !== undefined) return cached;
        const json = await polyJSON(
          polyUrl(`v2/aggs/grouped/locale/us/market/stocks/${date}?adjusted=true`),
          false
        );
        if (!json.results || json.results.length === 0) return null;
        const map = {};
        for (const r of json.results) map[r.T] = r.c;
        writeGroupedCache(date, map);
        return map;
      })();
      groupedMem.set(date, p);
      p.catch(() => groupedMem.delete(date));
    }
    return groupedMem.get(date);
  }

  // The two most recent trading days, latest first. Starts at yesterday and skips weekends and holidays.
  async function latestTwoDays() {
    const found = [];
    const d = new Date();
    d.setUTCHours(0, 0, 0, 0);
    d.setUTCDate(d.getUTCDate() - 1);
    for (let tries = 0; found.length < 2 && tries < 12; tries++) {
      const dow = d.getUTCDay();
      if (dow !== 0 && dow !== 6) {
        const map = await groupedDay(isoDate(d.getTime()));
        if (map) found.push(map);
      }
      d.setUTCDate(d.getUTCDate() - 1);
    }
    if (found.length < 2) throw new Error('No recent market data found on Polygon.io');
    return found;
  }

  async function polyQuote(symbol) {
    // The grouped endpoint covers US stocks only; forex and crypto are priced one at a time.
    if (!groupedBlocked && assetOf(symbol) === 'stock') {
      try {
        latestPromise = latestPromise || latestTwoDays();
        const [today, previous] = await latestPromise;
        const last = today[symbol];
        if (last == null) throw new Error(`No data returned for ${symbol}`);
        const prev = previous[symbol];
        return { last, prev: prev == null ? last : prev };
      } catch (e) {
        latestPromise = null;
        if (!e.notEntitled) throw e;
        groupedBlocked = true; // plan lacks the grouped endpoint: use one request per stock
      }
    }
    const to = Date.now();
    const results = await polyAggregates(polyTicker(symbol), 1, 'day', to - 20 * 86400000, to);
    return quoteFrom(results.map((r) => ({ close: r.c })));
  }

  // Latest prices for a list of stocks from Polygon.io: one grouped request when the plan allows it.
  async function polyStockQuotes(list) {
    const out = {};
    if (!groupedBlocked) {
      try {
        latestPromise = latestPromise || latestTwoDays();
        const [today, previous] = await latestPromise;
        for (const s of list) {
          const last = today[s];
          if (last != null) out[s] = { last, prev: previous[s] == null ? last : previous[s] };
        }
        if (!Object.keys(out).length) throw new Error('No Polygon.io data for these stocks');
        return out;
      } catch (e) {
        latestPromise = null;
        if (!e.notEntitled) throw e;
        groupedBlocked = true; // plan lacks the grouped endpoint: use one request per stock
      }
    }
    for (const s of list) {
      try {
        out[s] = await polyQuote(s);
      } catch (e) { /* left out */ }
    }
    if (!Object.keys(out).length) throw new Error('No Polygon.io data for these stocks');
    return out;
  }

  // ---------- Alpaca provider ----------
  // Bars come from the bars endpoint; watchlist prices come from the snapshots endpoint,
  // so a whole watchlist costs one request. The free IEX feed is one exchange, so
  // volumes are smaller than consolidated volume and some minutes may have no bar.
  const alpacaRoot = () => (ownAlpaca() ? 'https://data.alpaca.markets' : `${server.base}/alpaca`);
  const alpacaBase = () => `${alpacaRoot()}/v2`;
  // Free Alpaca plans get live prices only from IEX (one exchange, 8am-5pm ET) but every exchange's
  // trades, pre-market and after hours included, once they are 15 minutes old ('sip').
  // Charts use 'sip' up to 15 minutes ago; during market hours IEX fills in the last 15 minutes.
  // Prices are live from IEX while the market is open and 15 minutes delayed ('delayed_sip') otherwise.
  const SIP_DELAY_MS = 16 * 60000;

  // US stock session right now: 'pre' 4-9:30am, 'regular', 'post' 4-8pm ET, else 'closed'. Holidays aren't known.
  const etParts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
  function marketSession(ms = Date.now()) {
    const p = Object.fromEntries(etParts.formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
    if (p.weekday === 'Sat' || p.weekday === 'Sun') return 'closed';
    const m = Number(p.hour) * 60 + Number(p.minute);
    if (m >= 240 && m < 570) return 'pre';
    if (m >= 570 && m < 960) return 'regular';
    if (m >= 960 && m < 1200) return 'post';
    return 'closed';
  }
  const quoteFeed = () => (marketSession() === 'regular' ? 'iex' : 'delayed_sip');
  const ALPACA_SNAP_CHUNK = 100; // symbols per snapshots request
  const ALPACA_TF = {
    '1m': { tf: '1Min', days: 30 },
    '5m': { tf: '5Min', days: 60 },
    '15m': { tf: '15Min', days: 120 },
    '1h': { tf: '1Hour', days: 365 },
    '1D': { tf: '1Day', days: 365 * 5 },
    '2D': { tf: '1Day', days: 365 * 5 },
    '1W': { tf: '1Week', days: 365 * 10 },
    '1M': { tf: '1Month', days: 365 * 15 },
  };
  const DAY_MS = 86400000;
  const floorTo = (ms, step) => Math.floor(ms / step) * step;
  // Intraday history costs one Alpaca page per ~10,000 minutes of trading (about 12 trading days of 1h
  // bars), and pages come one after another, so a year of 1h bars took ~20 round trips. The chart opens
  // on about 30,000 minutes (3 pages) and the older bars load behind it. Crypto trades around the clock.
  const RECENT_DAYS = { stock: 45, crypto: 20 };
  const HISTORY_MAX = 24;
  const history = new Map(); // 'symbol|tf' -> { splitMs, rows } once loaded, or { pending }
  let bgFetch = null; // { key, ctrl } — only one background history fetch runs at a time

  function abortBg(keepKey) {
    if (bgFetch && bgFetch.key !== keepKey) {
      bgFetch.ctrl.abort();
      bgFetch = null;
    }
  }

  // Rows for [fromMs, toMs]: the recent part now, the older part in the background (kept for this
  // session, so live refreshes fetch only the recent part). opts: { onProgress, onHistoryPending, onMore }.
  async function windowedRows(symbol, tf, fromMs, toMs, fetchRows, opts) {
    const { onProgress, onHistoryPending, onMore } = opts || {};
    const recentMs = RECENT_DAYS[assetOf(symbol)] * DAY_MS;
    if (!INTRADAY_SEC[tf] || toMs - fromMs <= recentMs) return fetchRows(fromMs, toMs, true, { onProgress });
    const key = `${symbol}|${tf}`;
    let h = history.get(key);
    if (h && h.rows) return h.rows.concat(await fetchRows(h.splitMs, toMs, true, { onProgress }));
    const splitMs = floorTo(toMs - recentMs, DAY_MS);
    const recent = await fetchRows(splitMs, toMs, true, { onProgress });
    h = history.get(key);
    // The older part landed meanwhile, split a little earlier: fetch from its split so no bar falls between.
    if (h && h.rows) return h.rows.concat(await fetchRows(h.splitMs, toMs, true));
    if (!h) {
      const ctrl = new AbortController();
      abortBg(key);
      bgFetch = { key, ctrl };
      const entry = {};
      entry.pending = fetchRows(fromMs, splitMs, false, { signal: ctrl.signal }).then(
        (rows) => {
          if (bgFetch && bgFetch.ctrl === ctrl) bgFetch = null;
          if (ctrl.signal.aborted) {
            if (history.get(key) === entry) history.delete(key);
            return false;
          }
          history.set(key, { splitMs, rows: rows.filter((r) => Date.parse(r.t) < splitMs) });
          if (history.size > HISTORY_MAX) history.delete(history.keys().next().value);
          return true;
        },
        () => {
          if (bgFetch && bgFetch.ctrl === ctrl) bgFetch = null;
          if (history.get(key) === entry) history.delete(key);
          return false;
        }
      );
      h = entry;
      history.set(key, h);
    }
    if (!recent.length) {
      const ok = await h.pending;
      const loaded = history.get(key);
      return ok && loaded && loaded.rows ? loaded.rows : recent;
    }
    if (onHistoryPending) onHistoryPending();
    if (onMore) h.pending.then((ok) => onMore(ok));
    return recent;
  }

  // One Alpaca request. Keys travel in headers, never in the URL.
  async function alpacaJSON(url, high, signal) {
    if (signal && signal.aborted) throw new Error('Request cancelled');
    await gate(alpacaLane, high);
    if (signal && signal.aborted) throw new Error('Request cancelled');
    const init = ownAlpaca()
      ? { headers: { 'APCA-API-KEY-ID': alpacaKeyId, 'APCA-API-SECRET-KEY': alpacaSecret } }
      : {};
    if (signal) init.signal = signal;
    let res;
    try {
      res = await fetch(url, init);
    } catch (e) {
      if (signal && signal.aborted) throw new Error('Request cancelled');
      throw new Error('Network error contacting Alpaca');
    }
    let json = {};
    try {
      json = await res.json();
    } catch (e) { /* non-JSON error body */ }
    if (res.status === 401) throw new Error('Alpaca rejected the API key ID or secret');
    if (res.status === 403) {
      const err = new Error(json.message || 'Your Alpaca plan does not include this data');
      err.notEntitled = true;
      throw err;
    }
    if (!res.ok) throw new Error(json.message || `Alpaca returned HTTP ${res.status}`);
    return json;
  }

  // Follows an Alpaca endpoint's pages until none are left. pick(json) returns that page's bars.
  async function alpacaPaged(url, baseParams, pick, high, opts) {
    const { onProgress, signal } = opts || {};
    const rows = [];
    let pageToken = '';
    for (let page = 0; page < 50; page++) {
      if (signal && signal.aborted) throw new Error('Request cancelled');
      const params = new URLSearchParams(baseParams);
      if (pageToken) params.set('page_token', pageToken);
      const json = await alpacaJSON(`${url}?${params}`, high, signal);
      rows.push(...pick(json));
      pageToken = json.next_page_token || '';
      if (!pageToken) break;
      if (onProgress) onProgress(rows.length);
    }
    return rows;
  }

  const isoOf = (ms) => new Date(ms).toISOString();

  // Raw bars for one stock over the window. Split-adjusted only (like TradingView's default and Polygon's
  // adjusted=true), so past prices match the closes people quote; 'all' also shaved dividends off them.
  function alpacaStockRows(symbol, timeframe, fromMs, toMs, high, feed = 'sip', opts) {
    return alpacaPaged(
      `${alpacaBase()}/stocks/${encodeURIComponent(symbol)}/bars`,
      { timeframe, start: isoOf(fromMs), end: isoOf(toMs), adjustment: 'split', feed, limit: '10000', sort: 'asc' },
      (json) => (Array.isArray(json.bars) ? json.bars : []),
      high,
      opts
    );
  }

  // Alpaca's crypto endpoint: CRYPTO:BTCUSD is asked for as BTC/USD. Crypto needs no feed setting.
  const alpacaCryptoBase = () => `${alpacaRoot()}/v1beta3`;
  const ALPACA_QUOTE_CCY = ['USDT', 'USDC', 'USD', 'EUR', 'GBP', 'BTC', 'ETH'];
  function alpacaPair(symbol) {
    const raw = symbol.slice(symbol.indexOf(':') + 1);
    for (const q of ALPACA_QUOTE_CCY) {
      if (raw.length > q.length && raw.endsWith(q)) return raw.slice(0, -q.length) + '/' + q;
    }
    return raw;
  }
  function alpacaCryptoRows(symbol, timeframe, fromMs, toMs, high, opts) {
    const pair = alpacaPair(symbol);
    return alpacaPaged(
      `${alpacaCryptoBase()}/crypto/us/bars`,
      { symbols: pair, timeframe, start: isoOf(fromMs), end: isoOf(toMs), limit: '10000', sort: 'asc' },
      (json) => (json.bars && Array.isArray(json.bars[pair]) ? json.bars[pair] : []),
      high,
      opts
    );
  }

  // Turns Alpaca bars into chart bars for the timeframe.
  function barsFromAlpaca(rows, tf) {
    const intraday = !!INTRADAY_SEC[tf];
    let bars = rows.map((r) => {
      const sec = Math.floor(Date.parse(r.t) / 1000);
      return { time: intraday ? sec : dayKey(sec), open: r.o, high: r.h, low: r.l, close: r.c, volume: r.v };
    });
    // Alpaca has no 2-day bars, so pair daily bars. Weekly and monthly bars come from Alpaca as they are;
    // aggregate() leaves them unchanged and folds a live daily bar from patchToday into its week or month.
    if (tf === '2D') bars = pairDaily(bars);
    else if (tf === '1W') bars = aggregate(bars, weekKey);
    else if (tf === '1M') bars = aggregate(bars, monthKey);
    return bars;
  }

  async function alpacaBars(symbol, tf, opts) {
    const cfg = ALPACA_TF[tf];
    if (!cfg) throw new Error('Unknown timeframe ' + tf);
    const to = Date.now();
    const intraday = !!INTRADAY_SEC[tf];
    // Align start/end to cache-friendly boundaries (matching the proxy TTLs) so repeat loads hit cache.
    const cutoff = floorTo(to - SIP_DELAY_MS, intraday ? 60000 : 300000);
    const fromMs = floorTo(to - cfg.days * DAY_MS, DAY_MS);
    let rows = await windowedRows(symbol, tf, fromMs, cutoff,
      (a, b, high, fOpts) => alpacaStockRows(symbol, cfg.tf, a, b, high, 'sip', fOpts), opts);
    if (marketSession(to) === 'regular') {
      try {
        rows = intraday
          ? mergeLive(rows, await alpacaStockRows(symbol, cfg.tf, cutoff, to, true, 'iex'))
          : patchToday(rows, (await alpacaSnapshots([symbol], true, 'iex'))[symbol], tf);
      } catch (e) { /* keep the 15-minute-old chart */ }
    }
    if (rows.length === 0) throw new Error(`No data returned for ${symbol}`);
    return barsFromAlpaca(rows, tf);
  }

  // Live IEX bars on top of complete SIP bars. In a bar both cover, SIP keeps its open and volume
  // and IEX brings the latest price.
  function mergeLive(rows, live) {
    const byT = new Map(rows.map((r) => [r.t, r]));
    for (const l of live) {
      const r = byT.get(l.t);
      if (r) byT.set(l.t, { ...r, h: Math.max(r.h, l.h), l: Math.min(r.l, l.l), c: l.c });
      else byT.set(l.t, l);
    }
    return [...byT.values()].sort((a, b) => Date.parse(a.t) - Date.parse(b.t));
  }

  // Today's daily (or this week's / month's) bar brought up to the live IEX price.
  function patchToday(rows, snap, tf) {
    const p = snap && snap.latestTrade && snap.latestTrade.p;
    const day = snap && snap.dailyBar && snap.dailyBar.t;
    if (!p || !day) return rows;
    const last = rows[rows.length - 1];
    const period = tf === '1W' ? weekKey : tf === '1M' ? monthKey : dayKey;
    const periodOf = (t) => period(Math.floor(Date.parse(t) / 1000));
    const dh = Number.isFinite(snap.dailyBar.h) ? snap.dailyBar.h : p;
    const dl = Number.isFinite(snap.dailyBar.l) ? snap.dailyBar.l : p;
    if (last && periodOf(last.t) === periodOf(day)) {
      return rows.slice(0, -1).concat({ ...last, h: Math.max(last.h, dh, p), l: Math.min(last.l, dl, p), c: p });
    }
    return rows.concat({ ...snap.dailyBar, c: p, h: Math.max(dh, p), l: Math.min(dl, p) });
  }

  async function alpacaCryptoBars(symbol, tf, opts) {
    const cfg = ALPACA_TF[tf];
    if (!cfg) throw new Error('Unknown timeframe ' + tf);
    const to = Date.now();
    const endMs = floorTo(to, 60000);
    const fromMs = floorTo(to - cfg.days * DAY_MS, DAY_MS);
    const rows = await windowedRows(symbol, tf, fromMs, endMs,
      (a, b, high, fOpts) => alpacaCryptoRows(symbol, cfg.tf, a, b, high, fOpts), opts);
    if (rows.length === 0) throw new Error(`No data returned for ${symbol}`);
    return barsFromAlpaca(rows, tf);
  }

  // Latest crypto price from the last 20 daily bars.
  async function alpacaCryptoQuote(symbol) {
    const to = Date.now();
    const rows = await alpacaCryptoRows(symbol, '1Day', to - 20 * 86400000, to, true);
    if (rows.length === 0) throw new Error(`No data returned for ${symbol}`);
    return quoteFrom(rows.map((r) => ({ close: r.c })));
  }

  // Snapshots (latest trade, previous daily bar, latest daily bar) keyed by symbol.
  async function alpacaSnapshots(symbols, high, feed = quoteFeed()) {
    const out = {};
    for (let i = 0; i < symbols.length; i += ALPACA_SNAP_CHUNK) {
      const chunk = symbols.slice(i, i + ALPACA_SNAP_CHUNK);
      const params = new URLSearchParams({ symbols: chunk.join(','), feed });
      const json = await alpacaJSON(`${alpacaBase()}/stocks/snapshots?${params}`, high);
      Object.assign(out, json.snapshots || json);
    }
    return out;
  }

  function alpacaQuoteFrom(snap) {
    if (!snap) return null;
    // Outside the regular session the delayed-SIP latest trade is an extended-hours print, while prevDailyBar
    // is a regular close. Use the daily bar's close then, the same close the daily chart and header end on.
    const live = marketSession() === 'regular' ? snap.latestTrade?.p : null;
    const last = live ?? snap.dailyBar?.c ?? snap.latestTrade?.p ?? null;
    if (last == null) return null;
    const prev = snap.prevDailyBar?.c ?? null;
    return { last, prev: prev == null ? last : prev };
  }

  // ---------- public API ----------
  // Every configured service is used. For each request, the first one to return data wins.
  const quoteCache = new Map();
  const hasPoly = () => ownPoly() || viaServer('polygon');
  const hasAlpaca = () => ownAlpaca() || viaServer('alpaca');
  const isLive = () => hasPoly() || hasAlpaca();
  // Polygon keeps its existing id, so saved drawings and views still match. Alpaca-only users get 'alpaca'.
  const providerId = () => (hasPoly() ? 'polygon' : hasAlpaca() ? 'alpaca' : 'sample');
  const providerLabel = () => {
    const names = [];
    if (!ownPoly() && !ownAlpaca() && (hasPoly() || hasAlpaca())) return 'Live data';
    if (hasPoly()) names.push('Polygon.io');
    if (hasAlpaca()) names.push('Alpaca (IEX)');
    return names.length ? names.join(' + ') : 'Demo prices (offline)';
  };

  // Each service that can serve this symbol, as a function that starts its request.
  function barSources(symbol, tf, opts) {
    const asset = assetOf(symbol);
    const fns = [];
    if (hasPoly()) fns.push(() => polyBars(symbol, tf));
    if (hasAlpaca() && asset === 'stock') fns.push(() => alpacaBars(symbol, tf, opts));
    if (hasAlpaca() && asset === 'crypto') fns.push(() => alpacaCryptoBars(symbol, tf, opts));
    return fns;
  }
  function pairQuoteSources(symbol) {
    const fns = [];
    if (hasPoly()) fns.push(() => polyQuote(symbol));
    if (hasAlpaca() && assetOf(symbol) === 'crypto') fns.push(() => alpacaCryptoQuote(symbol));
    return fns;
  }

  // Runs every source at once and resolves with the first to succeed. If all fail, throws the first error.
  async function firstOf(fns, noneMessage) {
    if (!fns.length) throw new Error(noneMessage);
    try {
      return await Promise.any(fns.map((f) => f()));
    } catch (e) {
      throw (e.errors && e.errors[0]) || e;
    }
  }

  // Stock prices from whichever service answers first. Alpaca covers a whole list in one request.
  function stockQuotes(list, high) {
    const fns = [];
    if (hasAlpaca()) {
      fns.push(async () => {
        const snaps = await alpacaSnapshots(list, high);
        const out = {};
        for (const s of list) {
          const q = alpacaQuoteFrom(snaps[s]);
          if (q) out[s] = q;
        }
        if (!Object.keys(out).length) throw new Error('No Alpaca data for these stocks');
        return out;
      });
    }
    if (hasPoly()) fns.push(() => polyStockQuotes(list));
    return firstOf(fns, 'No data source for these stocks');
  }

  // Quotes for several symbols. Stocks go together through stockQuotes; forex and crypto go one at a time.
  // Symbols with no data are left out.
  async function getQuotes(symbols, high = false) {
    const list = [...new Set(symbols)];
    const out = {};
    if (!isLive()) {
      for (const s of list) out[s] = quoteFrom(sampleBars(s, '1D'));
      return out;
    }
    const stocks = list.filter((s) => assetOf(s) === 'stock');
    if (stocks.length) {
      try {
        Object.assign(out, await stockQuotes(stocks, high));
      } catch (e) { /* left out: the caller marks it failed */ }
    }
    for (const s of list) {
      if (assetOf(s) === 'stock') continue;
      try {
        out[s] = await getQuote(s);
      } catch (e) { /* left out */ }
    }
    return out;
  }

  function getQuote(symbol) {
    const key = 'live:' + symbol;
    if (!quoteCache.has(key)) {
      let p;
      if (!isLive()) {
        p = Promise.resolve(quoteFrom(sampleBars(symbol, '1D')));
      } else if (assetOf(symbol) === 'stock') {
        p = stockQuotes([symbol], true).then((q) => {
          if (!q[symbol]) throw new Error(`No data returned for ${symbol}`);
          return q[symbol];
        });
      } else {
        p = firstOf(pairQuoteSources(symbol), 'Forex needs a Polygon.io key');
      }
      quoteCache.set(key, p);
      p.catch(() => quoteCache.delete(key));
    }
    return quoteCache.get(key);
  }

  return {
    configure({ apiKey = '', keyId = '', secret = '', freeTier = true } = {}) {
      polyKey = String(apiKey).trim();
      alpacaKeyId = String(keyId).trim();
      alpacaSecret = String(secret).trim();
      freeTierLimit = freeTier !== false;
      abortBg(null);
      history.clear();
      quoteCache.clear();
      groupedMem.clear();
      latestPromise = null;
      groupedBlocked = false;
    },
    // cfg from the server's /config, or null when it can't be reached (own keys or sample data then).
    setServer(base, cfg) {
      server = cfg && (cfg.alpaca || cfg.polygon) ? { base, polygon: !!cfg.polygon, alpaca: !!cfg.alpaca } : null;
      abortBg(null);
      history.clear();
      quoteCache.clear();
      groupedMem.clear();
      latestPromise = null;
      groupedBlocked = false;
    },
    getSettings: () => ({
      apiKey: polyKey,
      keyId: alpacaKeyId,
      secret: alpacaSecret,
      freeTier: freeTierLimit,
    }),
    isLive,
    isFreeTier: () => freeTierLimit,
    providerId,
    providerLabel,
    // How many symbols one watchlist refresh request covers. Alpaca takes 100 stocks per request.
    // Shown next to the price for stocks on Alpaca data, e.g. 'After hours · 15 min delay'. Empty when live.
    sessionNote(symbol) {
      if (assetOf(symbol) !== 'stock' || !hasAlpaca() || hasPoly()) return '';
      const s = marketSession();
      if (s === 'pre') return 'Pre-market · 15 min delay';
      if (s === 'post') return 'After hours · 15 min delay';
      if (s === 'closed') return 'Market closed';
      return '';
    },
    quoteBatchSize: () => (hasAlpaca() ? ALPACA_SNAP_CHUNK : 1),
    // True when no new bars can come for this stock: market closed, and closed 30 minutes ago too
    // (the extra half hour lets the 15-minute-delayed after-hours bars arrive). Holidays aren't known.
    isQuiet: (symbol) => assetOf(symbol) === 'stock' && marketSession() === 'closed' && marketSession(Date.now() - 30 * 60000) === 'closed',
    getQuotes,
    // opts (optional, on user-initiated loads): { onProgress, onHistoryPending, onMore }.
    async getBars(symbol, tf, opts) {
      if (opts) abortBg(`${symbol}|${tf}`);
      if (!isLive()) return sampleBars(symbol, tf);
      const noSource = assetOf(symbol) === 'fx' ? 'Forex needs a Polygon.io key' : `No data source for ${symbol}`;
      return firstOf(barSources(symbol, tf, opts), noSource);
    },
    getQuote,
    canonical,
    assetOf,
    digitsFor,
  };
})();
