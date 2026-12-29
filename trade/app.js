/*
 * ChartDesk app shell: charts, toolbar, watchlist, settings.
 * Depends on: LightweightCharts (CDN), MarketData (data.js),
 * Indicators (indicators.js), DrawingLayer (drawings.js).
 */
(function () {
  'use strict';

  const LW = window.LightweightCharts;
  const PREF = {
    symbol: 'chartdesk:symbol',
    tf: 'chartdesk:tf',
    type: 'chartdesk:type',
    indicators: 'chartdesk:indicators',
    settings: 'chartdesk:settings',
    watchlistOpen: 'chartdesk:watchlistOpen',
    theme: 'chartdesk:theme',
    lengthMode: 'chartdesk:lengthMode',
    lockDrawings: 'chartdesk:lockDrawings',
  };
  const INTRADAY = new Set(['1m', '5m', '15m', '1h']);
  const DRAW_COLORS = ['#2962ff', '#ef5350', '#26a69a', '#ff9800', '#ab47bc', '#fdd835', '#000000', '#ffffff', '#9aa4b2'];
  const TYPE_NAMES = { trend: 'Trend line', hline: 'Horizontal line', rect: 'Rectangle' };
  const COLORS = { up: '#26a69a', down: '#ef5350', grid: '#1a2333', border: '#223049', text: '#8b97ab', bg: '#0b0f17' };
  const POLL_MS = 15000; // live (Polygon) chart refresh interval
  const YEAR_SEC = 365 * 86400;
  const RIGHT_MARGIN_BARS = 6; // matches rightOffset in baseOptions()

  // Overlay indicators drawn on the price chart. Each compute() returns one or more lines.
  const OVERLAYS = {
    sma50: { compute: (c) => [{ values: Indicators.smaArr(c, 50), color: '#2962ff' }] },
    sma100: { compute: (c) => [{ values: Indicators.smaArr(c, 100), color: '#fdd835' }] },
    sma150: { compute: (c) => [{ values: Indicators.smaArr(c, 150), color: '#4caf50' }] },
    sma200: { compute: (c) => [{ values: Indicators.smaArr(c, 200), color: '#ef5350' }] },
    ema20: { compute: (c) => [{ values: Indicators.emaArr(c, 20), color: '#ef5350', dotted: true }] },
    ema40: { compute: (c) => [{ values: Indicators.emaArr(c, 40), color: '#2962ff', dotted: true }] },
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const el = {
    symbolForm: $('#symbolForm'),
    symbolInput: $('#symbolInput'),
    symbolName: $('#symbolName'),
    lastPrice: $('#lastPrice'),
    priceChange: $('#priceChange'),
    sessionTag: $('#sessionTag'),
    sourceBadge: $('#sourceBadge'),
    settingsBtn: $('#settingsBtn'),
    themeBtn: $('#themeBtn'),
    chartArea: $('#chartArea'),
    main: $('.main'),
    splitter: $('#splitter'),
    wlToggle: $('#wlToggle'),
    chartWrap: $('#chartWrap'),
    mainEl: $('#mainChart'),
    canvas: $('#drawCanvas'),
    ohlc: $('#ohlc'),
    status: $('#status'),
    rsiPane: $('#rsiPane'),
    stochPane: $('#stochPane'),
    stochEl: $('#stochChart'),
    rsiEl: $('#rsiChart'),
    undoBtn: $('#undoBtn'),
    clearBtn: $('#clearBtn'),
    lockBtn: $('#lockBtn'),
    modal: $('#settingsModal'),
    keyInput: $('#apiKeyInput'),
    keyIdInput: $('#alpacaKeyIdInput'),
    secretInput: $('#alpacaSecretInput'),
    freeTier: $('#freeTierInput'),
    useSample: $('#useSampleBtn'),
    cancelSettings: $('#cancelSettingsBtn'),
    saveSettings: $('#saveSettingsBtn'),
  };

  const state = {
    symbol: 'AAPL',
    tf: '1D',
    type: 'candles',
    indicators: new Set(),
    bars: [],
    barsSymbol: null, // which symbol state.bars belongs to
    byTime: new Map(),
    mainSeries: null,
    quotes: {},
    failed: new Set(),
    digits: 2, // decimal places for prices of the open symbol
  };

  let mainChart = null;
  let volSeries = null;
  let rsiChart = null, rsiSeries = null;
  let stochChart = null, stochK = null, stochD = null;
  const overlaySeries = new Map();
  let drawings = null;
  let loadToken = 0;
  let syncing = false;
  let wlRunning = false;
  let pollBusy = false;
  let restoringView = false;
  let lastInputAt = -Infinity;
  let viewTimer = null;
  let hoverTime = null;

  // ---------- small helpers ----------
  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) {
      return fallback;
    }
  }
  // Chart choices that follow a signed-in account to other devices (API keys and the open symbol don't).
  const SYNCED_PREFS = new Set([PREF.tf, PREF.indicators, PREF.theme, PREF.watchlistOpen, PREF.lengthMode, PREF.lockDrawings]);
  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage disabled */ }
    if (SYNCED_PREFS.has(key)) Account.touched('settings');
  }
  // Prices use the decimal places of the open symbol (2 for stocks, more for forex and small crypto).
  const fmtPrice = (v, digits) => {
    const d = digits ?? state.digits;
    return v == null || !Number.isFinite(v) ? '—' : v.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  const fmtVol = (v, sym) => {
    if (v == null || !Number.isFinite(v)) return '—';
    const isCrypto = sym && MarketData.assetOf(sym) === 'crypto';
    let num;
    if (v >= 1e9) num = (v / 1e9).toFixed(2) + 'B';
    else if (v >= 1e6) num = (v / 1e6).toFixed(2) + 'M';
    else if (v >= 1e3) num = (v / 1e3).toFixed(1) + 'K';
    else if (isCrypto || (v > 0 && !Number.isInteger(v))) {
      const d = v >= 100 ? 1 : v >= 1 ? 2 : 4;
      num = Number(v.toFixed(d)).toString();
    } else {
      num = String(Math.round(v));
    }
    if (isCrypto) {
      const pair = sym.slice(sym.indexOf(':') + 1);
      const base = pair.replace(/(USDT|USDC|USD|EUR|GBP|BTC|ETH)$/, '') || pair;
      return `${num} ${base}`;
    }
    return num;
  };
  const fmtTime = (t) => {
    const iso = new Date(t * 1000).toISOString();
    return INTRADAY.has(state.tf) ? iso.slice(0, 16).replace('T', ' ') + ' UTC' : iso.slice(0, 10);
  };
  // Stocks (AAPL), forex (FX:EURUSD) or crypto (CRYPTO:BTCUSD). Null if invalid.
  function normalizeSymbol(raw) {
    return MarketData.canonical(raw);
  }
  // Keep only finite values, mapped to chart points.
  function seriesData(bars, values, map) {
    const out = [];
    for (let i = 0; i < bars.length; i++) {
      const v = values[i];
      if (Number.isFinite(v)) out.push(map ? map(bars[i], v) : { time: bars[i].time, value: v });
    }
    return out;
  }
  function setChange(node, diff, pct) {
    const sign = diff >= 0 ? '+' : '';
    node.textContent = `${sign}${fmtPrice(diff)} (${sign}${pct.toFixed(2)}%)`;
    node.className = 'price-change ' + (diff >= 0 ? 'up' : 'down');
  }
  let statusTimer = 0;
  // opts.sticky: an error that stays until the next status. opts.subtle: a quiet, non-blocking note.
  // opts.brief: a note that goes away by itself after a moment.
  function showStatus(msg, isError, opts = {}) {
    clearTimeout(statusTimer);
    statusTimer = 0;
    el.status.textContent = msg || '';
    el.status.className = 'status' + (isError ? ' error' : '') + (opts.subtle ? ' subtle' : '') + (msg ? '' : ' hidden');
    if (msg && ((isError && !opts.sticky) || opts.brief)) {
      statusTimer = setTimeout(() => showStatus(''), opts.brief ? 2500 : 5000);
    }
  }

  // ---------- chart setup ----------
  function baseOptions() {
    return {
      // attributionLogo off: the TradingView credit is a text link in Data settings instead.
      layout: { background: { type: 'solid', color: COLORS.bg }, textColor: COLORS.text, fontSize: 12, attributionLogo: false },
      grid: { vertLines: { color: COLORS.grid }, horzLines: { color: COLORS.grid } },
      crosshair: { mode: LW.CrosshairMode.Normal },
      rightPriceScale: { borderColor: COLORS.border, minimumWidth: 72 },
      timeScale: { borderColor: COLORS.border, timeVisible: true, secondsVisible: false, rightOffset: 6, tickMarkFormatter: dayTick },
    };
  }
  // When a month's first bar is too close to the previous month label, the chart skips it and labels a day a
  // few bars later with just its number ("Feb, 3, Apr"). A first-week day label says its month: "Mar 3".
  function dayTick(t, type, locale) {
    if (type !== LW.TickMarkType.DayOfMonth || typeof t !== 'number') return null;
    const d = new Date(t * 1000);
    if (d.getUTCDate() > 7) return null;
    return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()).toLocaleDateString(locale, { month: 'short', day: 'numeric' });
  }
  function subOptions() {
    const o = baseOptions();
    o.timeScale = { borderColor: COLORS.border, visible: false, rightOffset: 6 };
    return o;
  }
  function sizeOf(node) {
    return { width: node.clientWidth, height: node.clientHeight };
  }

  function linkRange(chart) {
    chart.timeScale().subscribeVisibleLogicalRangeChange((range) => {
      if (!range) return;
      if (chart === mainChart) onMainRangeChanged();
      if (syncing) return;
      syncing = true;
      try {
        for (const c of [mainChart, rsiChart, stochChart]) {
          if (c && c !== chart) c.timeScale().setVisibleLogicalRange(range);
        }
      } finally {
        syncing = false;
      }
    });
  }

  // For the panes under the chart: the bars before the indicator starts stay in as empty ones. The panes line up
  // with the main chart by bar number, so leaving them out moves the whole line to the left.
  function paneData(bars, values) {
    return bars.map((b, i) => (Number.isFinite(values[i]) ? { time: b.time, value: values[i] } : { time: b.time }));
  }

  function alignToMain(chart) {
    const r = mainChart.timeScale().getVisibleLogicalRange();
    if (r) chart.timeScale().setVisibleLogicalRange(r);
  }

  // ---------- view memory (zoom and scroll, per chart) ----------
  // Positions are stored relative to the newest bar, so a saved view still lines up
  // after new bars arrive or the start of the history moves.
  function viewKey() {
    return `chartdesk:view:${MarketData.providerId()}:${state.symbol}:${state.tf}`;
  }

  // Only user input (press, drag, release, wheel) counts as a view change worth saving.
  function markViewInput(e) {
    if (e.type === 'pointermove' && !e.buttons) return;
    lastInputAt = performance.now();
  }

  function onMainRangeChanged() {
    if (restoringView || performance.now() - lastInputAt > 1500) return;
    clearTimeout(viewTimer);
    const key = viewKey();
    viewTimer = setTimeout(() => saveView(key), 400);
  }

  function saveView(key) {
    if (key !== viewKey() || !state.bars.length) return; // symbol or timeframe changed meanwhile
    const r = mainChart.timeScale().getVisibleLogicalRange();
    if (!r) return;
    const last = state.bars.length - 1;
    saveJSON(key, { from: r.from - last, to: r.to - last });
  }

  // Shows the last year of bars, with the newest bar at the right edge.
  function defaultView() {
    const bars = state.bars;
    const last = bars.length - 1;
    const cutoff = bars[last].time - YEAR_SEC;
    let first = last;
    while (first > 0 && bars[first - 1].time >= cutoff) first--;
    mainChart.timeScale().setVisibleLogicalRange({ from: first, to: last + RIGHT_MARGIN_BARS });
  }

  // Reapplies the zoom and scroll saved for this symbol and timeframe, or the default view.
  function restoreView() {
    const last = state.bars.length - 1;
    const saved = loadJSON(viewKey(), null);
    restoringView = true;
    try {
      if (saved && Number.isFinite(saved.from) && Number.isFinite(saved.to) && saved.to > saved.from) {
        mainChart.timeScale().setVisibleLogicalRange({ from: last + saved.from, to: last + saved.to });
      } else {
        defaultView();
      }
    } finally {
      restoringView = false;
    }
  }

  function createMainSeries() {
    if (state.mainSeries) mainChart.removeSeries(state.mainSeries);
    state.mainSeries = mainChart.addCandlestickSeries({
      upColor: COLORS.up,
      downColor: COLORS.down,
      borderVisible: false,
      wickUpColor: COLORS.up,
      wickDownColor: COLORS.down,
    });
    priceMargins();
  }

  // The price scale keeps a band free at the bottom whenever volume is on, so tall volume bars never
  // reach into the candles. Applied to the series' own scale every time, since a new series resets it.
  function priceMargins() {
    if (!state.mainSeries) return;
    const vol = state.indicators.has('volume');
    state.mainSeries.priceScale().applyOptions({ scaleMargins: { top: 0.06, bottom: vol ? 0.24 : 0.06 } });
  }

  function setMainData() {
    const bars = state.bars;
    state.mainSeries.setData(bars.map((b) => ({ time: b.time, open: b.open, high: b.high, low: b.low, close: b.close })));
  }

  function initCharts() {
    if (!LW) {
      showStatus('Chart library failed to load. Check your internet connection and reload.', true, { sticky: true });
      return false;
    }
    mainChart = LW.createChart(el.mainEl, { ...baseOptions(), ...sizeOf(el.mainEl) });

    volSeries = mainChart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: 'vol',
      priceLineVisible: false,
      lastValueVisible: false,
    });
    // Volume lives in the bottom 18% only; the candles stop above it with a gap (see priceMargins).
    mainChart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.82, bottom: 0 }, visible: false });

    createMainSeries();
    linkRange(mainChart);
    mainChart.subscribeCrosshairMove(onCrosshair);
    // Capture phase: record the input before the chart reacts to it.
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'wheel']) {
      el.chartWrap.addEventListener(type, markViewInput, { capture: true, passive: true });
    }

    drawings = new DrawingLayer({
      wrap: el.chartWrap,
      canvas: el.canvas,
      chart: mainChart,
      getSeries: () => state.mainSeries,
      getBars: () => state.bars,
      getDigits: () => state.digits,
      onToolDone: syncToolbar,
      onSelectionChange: refreshDrawProps,
    });
    drawings.setLocked(loadJSON(PREF.lockDrawings, false) === true);
    ChartEvents.init({
      wrap: el.chartWrap,
      chart: mainChart,
      getBars: () => state.bars,
      getSymbol: () => state.barsSymbol,
      isIntraday: () => INTRADAY.has(state.tf),
      onData: () => syncToolbar(),
    });

    const ro = new ResizeObserver(resizeAll);
    ro.observe(el.chartWrap);
    ro.observe(el.rsiPane);
    ro.observe(el.stochPane);
    return true;
  }

  function resizeAll() {
    mainChart.applyOptions(sizeOf(el.mainEl));
    if (rsiChart) rsiChart.applyOptions(sizeOf(el.rsiEl));
    if (stochChart) stochChart.applyOptions(sizeOf(el.stochEl));
    if (drawings) drawings.render();
    ChartEvents.render();
    // Keep a moved properties panel on screen when the window or device rotates.
    if (dp.pos && !dp.root.classList.contains('hidden')) placeProps(dp.pos.left, dp.pos.top);
  }

  // ---------- sub-pane (RSI) ----------
  function createRsi() {
    el.rsiPane.classList.remove('hidden');
    rsiChart = LW.createChart(el.rsiEl, { ...subOptions(), ...sizeOf(el.rsiEl) });
    rsiSeries = rsiChart.addLineSeries({
      color: '#b39ddb',
      lineWidth: 1.5,
      priceLineVisible: false,
      autoscaleInfoProvider: () => ({ priceRange: { minValue: 0, maxValue: 100 } }),
    });
    // A fixed 0–100 scale; 70/30 are the only labels besides the current value (auto ticks like 120 or 40
    // overlapped the band labels).
    rsiChart.priceScale('right').applyOptions({ scaleMargins: { top: 0.1, bottom: 0.1 }, autoScale: true, ticksVisible: false, textColor: 'rgba(0,0,0,0)' });
    rsiSeries.applyOptions({ priceFormat: { type: 'custom', minMove: 1, formatter: (v) => Math.round(v).toString() } });
    rsiSeries.createPriceLine({ price: 70, color: '#5b6578', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: '' });
    rsiSeries.createPriceLine({ price: 30, color: '#5b6578', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: '' });
    linkRange(rsiChart);
    alignToMain(rsiChart);
    paintCharts();
  }
  function destroyRsi() {
    rsiChart.remove();
    rsiChart = null;
    rsiSeries = null;
    el.rsiPane.classList.add('hidden');
  }

  // ---------- sub-pane (Stochastic Full) ----------
  function createStoch() {
    el.stochPane.classList.remove('hidden');
    stochChart = LW.createChart(el.stochEl, { ...subOptions(), ...sizeOf(el.stochEl) });
    const range = { minValue: 0, maxValue: 100 };
    stochK = stochChart.addLineSeries({
      color: '#2962ff',
      lineWidth: 1.5,
      priceLineVisible: false,
      autoscaleInfoProvider: () => ({ priceRange: range }),
    });
    stochD = stochChart.addLineSeries({
      color: '#ff9800',
      lineWidth: 1.5,
      priceLineVisible: false,
      autoscaleInfoProvider: () => ({ priceRange: range }),
    });
    for (const p of [80, 20]) {
      stochK.createPriceLine({ price: p, color: '#5b6578', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: '' });
    }
    linkRange(stochChart);
    alignToMain(stochChart);
    paintCharts();
  }
  function destroyStoch() {
    stochChart.remove();
    stochChart = null;
    stochK = null;
    stochD = null;
    el.stochPane.classList.add('hidden');
  }

  function syncSubCharts() {
    // No data (a ticker that failed to load): no empty indicator panes either.
    const hasData = state.bars.length > 0;
    const wantRsi = hasData && state.indicators.has('rsi');
    if (wantRsi && !rsiChart) createRsi();
    else if (!wantRsi && rsiChart) destroyRsi();

    const wantStoch = hasData && state.indicators.has('stoch');
    if (wantStoch && !stochChart) createStoch();
    else if (!wantStoch && stochChart) destroyStoch();

    const bars = state.bars;
    if (rsiChart) {
      const closes = bars.map((b) => b.close);
      rsiSeries.setData(paneData(bars, Indicators.rsiArr(closes, 14)));
    }
    if (stochChart) {
      const s = Indicators.stochFullArr(bars); // 14, 3, 3
      stochK.setData(paneData(bars, s.k));
      stochD.setData(paneData(bars, s.d));
    }
  }

  // ---------- overlays on the price chart ----------
  function syncOverlays() {
    const closes = state.bars.map((b) => b.close);
    for (const key of Object.keys(OVERLAYS)) {
      const active = state.indicators.has(key);
      const existing = overlaySeries.get(key);
      if (!active) {
        if (existing) {
          existing.forEach((s) => mainChart.removeSeries(s));
          overlaySeries.delete(key);
        }
        continue;
      }
      const lines = OVERLAYS[key].compute(closes);
      let series = existing;
      if (!series || series.length !== lines.length) {
        if (existing) existing.forEach((s) => mainChart.removeSeries(s));
        series = lines.map((l) =>
          mainChart.addLineSeries({
            color: l.color,
            lineWidth: 1.5,
            lineStyle: l.dotted ? 1 : l.dashed ? 2 : 0,
            priceLineVisible: false,
            lastValueVisible: false,
            crosshairMarkerVisible: false,
          })
        );
        overlaySeries.set(key, series);
      }
      lines.forEach((l, i) => series[i].setData(seriesData(state.bars, l.values)));
    }
  }

  // ---------- data flow ----------
  function applyData(fit) {
    const bars = state.bars;
    state.digits = MarketData.digitsFor(state.symbol, bars.length ? bars[bars.length - 1].close : NaN);
    state.mainSeries.applyOptions({
      priceFormat: { type: 'price', precision: state.digits, minMove: 10 ** -state.digits },
    });
    setMainData();
    volSeries.applyOptions({ visible: state.indicators.has('volume') });
    priceMargins();
    volSeries.setData(
      bars.map((b) => ({
        time: b.time,
        value: b.volume,
        color: b.close >= b.open ? 'rgba(38, 166, 154, 0.45)' : 'rgba(239, 83, 80, 0.45)',
      }))
    );
    syncOverlays();
    syncSubCharts();
    if (fit && bars.length) {
      mainChart.priceScale('right').applyOptions({ autoScale: true });
      restoreView();
      // The chart may apply its own first fit after the data lands; set the view again once it has.
      requestAnimationFrame(restoreView);
    }
    // Keep the readout on the bar under the cursor when a live refresh lands.
    const hovered = hoverTime === null ? undefined : state.byTime.get(hoverTime);
    showOhlc(hovered !== undefined ? bars[hovered] : bars[bars.length - 1]);
    updateHeader();
    drawings.render();
    ChartEvents.render();
  }

  async function loadData(fit) {
    const token = ++loadToken;
    const sym = state.symbol;
    const tf = state.tf;
    const prevSymbol = state.barsSymbol;
    const hadChart = state.bars.length > 0;
    showStatus(`Loading ${sym} · ${tf}…`);
    updateHeader(); // the old symbol's price goes straight away, not when the new data lands
    try {
      let loadingMore = false;
      const bars = await MarketData.getBars(sym, tf, {
        onProgress: (count) => {
          if (token === loadToken) showStatus(`Loading ${sym} · ${tf} (${count} bars)…`);
        },
        onHistoryPending: () => {
          loadingMore = true;
        },
        onMore: (ok) => addHistory(token, sym, tf, ok),
      });
      if (token !== loadToken) return;
      state.bars = bars;
      state.barsSymbol = sym;
      state.byTime = new Map(bars.map((b, i) => [b.time, i]));
      showStatus(loadingMore ? 'Loading earlier history…' : '', false, { subtle: loadingMore });
      applyData(fit);
      // Drawings belong to the symbol; the timeframe key is only for moving old per-timeframe drawings over.
      drawings.setKey(`${MarketData.providerId()}:${sym}`, `${MarketData.providerId()}:${sym}:${tf}`);
      ChartEvents.load(sym); // after the bars: markers never hold up the chart
      syncToolbar();
      ensureQuote(sym);
    } catch (err) {
      if (token !== loadToken) return;
      // A symbol that doesn't load (a typo, a delisted ticker) never wipes the chart you had: go back to it.
      if (hadChart && prevSymbol && prevSymbol !== sym) {
        state.symbol = prevSymbol;
        saveJSON(PREF.symbol, prevSymbol);
        Notes.refresh();
        Alerts.symbolChanged();
        Watchlists.render();
        updateHeader();
        showStatus(`Couldn't load ${sym}${err && err.message ? ` (${err.message})` : ''}. Still showing ${prevSymbol}.`, true);
        return;
      }
      state.bars = [];
      state.barsSymbol = sym;
      state.byTime = new Map();
      drawings.setKey(null);
      applyData(false);
      showStatus(err.message || 'Could not load data', true);
    }
  }

  // Older intraday bars loaded behind the first chart: add them on the left and keep the view where it is.
  async function addHistory(token, sym, tf, ok) {
    if (token !== loadToken || sym !== state.symbol || tf !== state.tf) return;
    if (!ok) {
      showStatus('');
      return;
    }
    try {
      const bars = await MarketData.getBars(sym, tf);
      if (token !== loadToken || sym !== state.symbol || tf !== state.tf || !state.bars.length) return;
      const added = Math.max(0, bars.findIndex((b) => b.time === state.bars[0].time));
      const range = mainChart.timeScale().getVisibleLogicalRange();
      state.bars = bars;
      state.byTime = new Map(bars.map((b, i) => [b.time, i]));
      restoringView = true;
      try {
        applyData(false);
        if (range && added) mainChart.timeScale().setVisibleLogicalRange({ from: range.from + added, to: range.to + added });
      } finally {
        restoringView = false;
      }
    } catch (e) {
      // The recent bars stay on screen.
    } finally {
      if (token === loadToken && sym === state.symbol && tf === state.tf) showStatus('');
    }
  }

  // Live data only: re-fetch the open chart every 15 seconds. The view stays where it is.
  async function pollChart() {
    if (!MarketData.isLive() || pollBusy || document.hidden || !state.bars.length || MarketData.isQuiet(state.symbol)) return;
    pollBusy = true;
    const sym = state.symbol;
    const tf = state.tf;
    const token = loadToken;
    try {
      const bars = await MarketData.getBars(sym, tf);
      if (token !== loadToken || sym !== state.symbol || tf !== state.tf) return;
      state.bars = bars;
      state.byTime = new Map(bars.map((b, i) => [b.time, i]));
      applyData(false);
    } catch (e) {
      // Keep the data on screen; the next refresh tries again.
    } finally {
      pollBusy = false;
    }
  }

  function ensureQuote(sym) {
    if (state.quotes[sym]) {
      updateHeader();
      return;
    }
    MarketData.getQuote(sym)
      .then((q) => {
        state.quotes[sym] = q;
        state.failed.delete(sym);
        updateHeader();
        Watchlists.render();
      })
      .catch(() => {
        state.failed.add(sym);
        Watchlists.render();
      });
  }

  // Fetches quotes for the active watchlist in batches (one batch is one request on Alpaca,
  // one symbol on Polygon). The free-plan spacing lives in the request queue in data.js.
  // Re-reads the active list each step, so switching lists mid-way is safe.
  async function refreshWatchlist() {
    if (wlRunning) return;
    wlRunning = true;
    try {
      for (;;) {
        const missing = Watchlists.symbols().filter((s) => !state.quotes[s] && !state.failed.has(s));
        if (!missing.length) break;
        const batch = missing.slice(0, MarketData.quoteBatchSize());
        let got = {};
        try {
          got = await MarketData.getQuotes(batch);
        } catch (e) {
          // The whole request failed: every symbol in the batch is marked failed below.
        }
        for (const sym of batch) {
          if (got[sym]) state.quotes[sym] = got[sym];
          else state.failed.add(sym);
        }
        Watchlists.render();
      }
    } finally {
      wlRunning = false;
    }
  }

  function resetQuotes() {
    state.quotes = {};
    state.failed.clear();
    Watchlists.render();
    refreshWatchlist();
  }

  // ---------- ticker search: your watchlist and popular names at once, then the server's matches by symbol or company ----------
  const POPULAR = ['AAPL', 'MSFT', 'NVDA', 'AMZN', 'GOOGL', 'META', 'TSLA', 'AVGO', 'BRK.B', 'JPM', 'V', 'MA', 'LLY', 'UNH', 'XOM', 'COST', 'NFLX', 'AMD',
    'ORCL', 'CRM', 'ADBE', 'INTC', 'QCOM', 'PLTR', 'UBER', 'SHOP', 'PYPL', 'DIS', 'KO', 'PEP', 'WMT', 'BAC', 'NKE', 'SBUX', 'BA', 'SPY', 'QQQ', 'DIA', 'IWM',
    'VOO', 'VTI', 'TLT', 'GLD', 'COIN', 'MSTR', 'ARM', 'SMCI', 'TSM', 'ASML', 'BABA', 'CRYPTO:BTCUSD', 'CRYPTO:ETHUSD'];
  const SymbolSearch = (() => {
    const names = {}; // symbol -> company name, filled from server answers
    let items = [], active = -1, seq = 0, timer = 0, answered = ''; // answered: the query the server's matches are for
    const menu = () => document.getElementById('symbolMenu');
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const bare = (s) => s.replace(/^(FX|CRYPTO):/, '');

    function local(q) {
      const all = [...new Set([...Watchlists.symbols(), ...POPULAR])];
      if (!q) return all.slice(0, 8);
      const Q = q.toUpperCase();
      return all.filter((s) => bare(s).startsWith(Q) || s.startsWith(Q) || (names[s] || '').toUpperCase().includes(Q)).slice(0, 8);
    }
    function render(list) {
      const m = menu();
      items = list; active = -1;
      if (!m) return;
      m.innerHTML = list.map((s, i) => `<div class="sym-item" role="option" data-i="${i}"><b>${esc(s)}</b><span>${esc(names[s] || '')}</span></div>`).join('');
      m.classList.toggle('hidden', !list.length);
      el.symbolInput.setAttribute('aria-expanded', String(!!list.length));
    }
    function close() { seq++; clearTimeout(timer); render([]); }
    function highlight(i) {
      active = i;
      [...menu().children].forEach((c, j) => c.classList.toggle('on', j === i));
    }
    function pick(sym) {
      close();
      el.symbolInput.value = '';
      el.symbolInput.blur();
      setSymbol(sym);
    }
    function update() {
      const q = el.symbolInput.value.trim();
      render(local(q));
      clearTimeout(timer);
      if (!q) return;
      const mine = ++seq;
      timer = setTimeout(async () => {
        let res;
        try { res = await Account.api('GET', `/symbols?q=${encodeURIComponent(q)}&limit=8`, undefined, 6000); } catch (e) { return; }
        if (mine !== seq) return;
        answered = q;
        (res.results || []).forEach((r) => { names[r.symbol] = r.name; });
        // Your own symbols that match stay on top; the server's ranking fills the rest.
        const own = local(q).filter((s) => Watchlists.symbols().includes(s));
        render([...new Set([...own, ...(res.results || []).map((r) => r.symbol), ...local(q)])].slice(0, 8));
      }, 160);
    }
    function init() {
      const input = el.symbolInput, m = menu();
      if (!input || !m) return;
      input.addEventListener('focus', update);
      input.addEventListener('input', update);
      input.addEventListener('blur', () => setTimeout(close, 120));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { close(); return; }
        if (!items.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const n = items.length;
          highlight(e.key === 'ArrowDown' ? (active + 1) % n : active <= 0 ? n - 1 : active - 1);
        } else if (e.key === 'Enter' && active >= 0 && active < items.length) {
          e.preventDefault();
          pick(items[active]);
        }
      });
      // mousedown, not click: picking happens before the input loses focus and closes the list.
      m.addEventListener('mousedown', (e) => {
        const it = e.target.closest('.sym-item');
        if (!it) return;
        e.preventDefault();
        pick(items[+it.dataset.i]);
      });
    }
    // Enter: a listed exact ticker wins; otherwise "apple" opens the server's top match instead of failing as a ticker.
    function best(q) {
      const Q = q.trim().toUpperCase();
      return items.find((s) => s === Q || bare(s) === Q) || (Q && answered.toUpperCase() === Q && items[0]) || null;
    }
    return { init, close, best };
  })();

  // ---------- header, OHLC readout, watchlist ----------
  function updateHeader() {
    el.symbolName.textContent = state.symbol;
    // Bars still on screen from the previous symbol are never shown under the new one's name.
    const loading = state.barsSymbol !== state.symbol;
    const last = loading ? undefined : state.bars[state.bars.length - 1];
    el.lastPrice.textContent = last ? fmtPrice(last.close) : loading ? '…' : '—';
    el.lastPrice.classList.toggle('loading', loading);
    // One price everywhere: the watchlist row for the open symbol follows the chart's latest close.
    const q0 = state.quotes[state.symbol];
    if (last && q0 && q0.last !== last.close) { q0.last = last.close; Watchlists.render(); }
    el.sessionTag.textContent = MarketData.sessionNote(state.symbol);
    const q = state.quotes[state.symbol];
    if (last && q && q.prev) {
      const diff = last.close - q.prev;
      setChange(el.priceChange, diff, (diff / q.prev) * 100);
    } else {
      el.priceChange.textContent = '';
      el.priceChange.className = 'price-change';
    }
  }

  function showOhlc(bar) {
    if (!bar) {
      el.ohlc.innerHTML = '';
      return;
    }
    const cls = bar.close >= bar.open ? 'up' : 'down';
    el.ohlc.innerHTML =
      `<span><b class="ohlc-sym">${state.symbol}</b><span class="ohlc-when"> · ${state.tf} · </span><span class="ohlc-date">${fmtTime(bar.time)}</span></span>&nbsp;&nbsp;` +
      `O <b class="${cls}">${fmtPrice(bar.open)}</b> H <b class="${cls}">${fmtPrice(bar.high)}</b> ` +
      `L <b class="${cls}">${fmtPrice(bar.low)}</b> C <b class="${cls}">${fmtPrice(bar.close)}</b>&nbsp;&nbsp;` +
      `<span class="ohlc-vol">Vol <b>${fmtVol(bar.volume, state.symbol)}</b></span>`;
  }

  function onCrosshair(param) {
    hoverTime = param && param.time !== undefined ? param.time : null;
    const i = hoverTime === null ? undefined : state.byTime.get(hoverTime);
    showOhlc(i !== undefined ? state.bars[i] : state.bars[state.bars.length - 1]);
  }

  // ---------- user actions ----------
  function setSymbol(sym) {
    state.symbol = sym;
    saveJSON(PREF.symbol, sym);
    Notes.refresh();
    Alerts.symbolChanged();
    Watchlists.render();
    loadData(true);
    ensureQuote(sym);
  }

  function setTf(tf) {
    state.tf = tf;
    saveJSON(PREF.tf, tf);
    syncToolbar();
    loadData(true);
  }

  function setType(type) {
    state.type = type;
    saveJSON(PREF.type, type);
    createMainSeries();
    applyData(false);
    syncToolbar();
  }

  function toggleIndicator(key) {
    if (state.indicators.has(key)) state.indicators.delete(key);
    else state.indicators.add(key);
    saveJSON(PREF.indicators, [...state.indicators]);
    applyData(false);
    syncToolbar();
  }

  const LOCKED_HINT = 'Drawings are locked. Unlock them to draw or edit.';
  function setTool(tool) {
    if (!drawings.setTool(tool)) showStatus(LOCKED_HINT, false, { subtle: true, brief: true });
    syncToolbar();
  }

  function setLocked(on) {
    drawings.setLocked(on);
    saveJSON(PREF.lockDrawings, on);
    syncToolbar();
  }

  // Undo, clear and delete do nothing while locked; say why instead.
  function whenUnlocked(fn) {
    if (drawings.locked) showStatus(LOCKED_HINT, false, { subtle: true, brief: true });
    else fn();
  }

  function syncToolbar() {
    $$('#timeframes [data-tf]').forEach((b) => b.classList.toggle('active', b.dataset.tf === state.tf));
    $$('#chartTypes [data-type]').forEach((b) => b.classList.toggle('active', b.dataset.type === state.type));
    $$('#indicators [data-ind]').forEach((b) => b.classList.toggle('active', state.indicators.has(b.dataset.ind)));
    $('#barsTf').textContent = state.tf; $('#barsBtn').setAttribute('aria-label', `Timeframe ${state.tf} and indicators`);
    const n = state.indicators.size;
    $('#indCount').textContent = n ? ` (${n})` : '';
    $$('.drawbar [data-tool]').forEach((b) => b.classList.toggle('active', b.dataset.tool === drawings.tool));
    const locked = drawings.locked;
    $$('.drawbar [data-tool]:not([data-tool="cursor"]), #undoBtn, #clearBtn').forEach((b) => b.setAttribute('aria-disabled', String(locked)));
    el.lockBtn.classList.toggle('active', locked);
    el.lockBtn.setAttribute('aria-pressed', String(locked));
    const label = locked ? 'Unlock drawings' : 'Lock drawings';
    el.lockBtn.title = label;
    el.lockBtn.setAttribute('aria-label', label);
    const avail = ChartEvents.available();
    $$('#indicators [data-event]').forEach((b) => {
      const on = ChartEvents.isOn(b.dataset.event);
      b.hidden = !avail[b.dataset.event];
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  // ---------- indicators dropdown ----------
  // The list opens only when its button is clicked. It stays open while indicators are ticked,
  // and closes on a click outside it, on Escape, or when the window changes size.
  function setIndMenu(open) {
    const btn = $('#indBtn');
    const menu = $('#indicators');
    menu.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const r = btn.getBoundingClientRect();
    const left = Math.max(8, Math.min(r.left, window.innerWidth - menu.offsetWidth - 8));
    menu.style.left = left + 'px';
    menu.style.top = r.bottom + 6 + 'px';
  }

  function bindIndicatorMenu() {
    const btn = $('#indBtn');
    const menu = $('#indicators');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setIndMenu(menu.classList.contains('hidden'));
    });
    document.addEventListener('pointerdown', (e) => {
      if (menu.classList.contains('hidden')) return;
      if (menu.contains(e.target) || btn.contains(e.target)) return;
      setIndMenu(false);
    });
    window.addEventListener('resize', () => setIndMenu(false));
  }

  // ---------- phones: one row of buttons ----------
  // Under 721px the bars row, the drawing tools and the top-bar buttons are closed until their button is
  // tapped (styles.css, "one row on phones"). Wider windows ignore the 'open' class.
  function bindPhoneBar() {
    const panels = [[$('#barsBtn'), $('#toolbar')], [$('#moreBtn'), $('#topMenu')], [$('#drawBtn'), $('#drawbar')]];
    const set = (i, open) => {
      panels[i][0].setAttribute('aria-expanded', String(open));
      panels[i][1].classList.toggle('open', open);
    };
    panels.forEach(([btn, panel], i) => btn.addEventListener('click', () => {
      const open = !panel.classList.contains('open');
      if (i !== 0) set(0, false);
      if (i !== 1) set(1, false);
      if (i === 2 && !open) setTool('cursor');
      set(i, open);
    }));
    // The two lists close on a choice, a tap elsewhere or Escape. The drawing tools stay until their button is tapped again.
    $('#timeframes').addEventListener('click', (e) => { if (e.target.closest('button')) set(0, false); });
    $('#topMenu').addEventListener('click', (e) => { if (e.target.closest('button')) set(1, false); });
    document.addEventListener('pointerdown', (e) => {
      for (const i of [0, 1]) if (!panels[i].some((n) => n.contains(e.target))) set(i, false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || ![0, 1].some((i) => panels[i][1].classList.contains('open'))) return;
      e.stopImmediatePropagation(); // only the list closes: the drawing tool in use stays
      set(0, false); set(1, false);
    }, true);
    $('#listBtn').addEventListener('click', () => { set(0, false); set(1, false); setWatchlistOpen(isNarrow() || el.main.classList.contains('wl-collapsed')); });
  }

  let serverChecked = false; // until the server answers (or fails to), "demo" would be a guess
  function updateBadge() {
    const live = MarketData.isLive();
    el.sourceBadge.textContent = live || serverChecked ? MarketData.providerLabel() : 'Connecting…';
    el.sourceBadge.className = 'badge' + (live ? ' live' : '');
  }

  // ---------- settings modal ----------
  function openSettings() {
    const s = MarketData.getSettings();
    el.keyInput.value = s.apiKey;
    el.keyIdInput.value = s.keyId;
    el.secretInput.value = s.secret;
    el.freeTier.checked = s.freeTier;
    el.modal.classList.remove('hidden');
    el.keyInput.focus();
  }
  function closeSettings() {
    el.modal.classList.add('hidden');
  }
  function applySettings(next) {
    MarketData.configure(next);
    saveJSON(PREF.settings, next);
    closeSettings();
    updateBadge();
    resetQuotes();
    loadData(true);
  }

  // ---------- light and dark themes ----------
  const THEMES = {
    dark: { bg: '#0b0f17', text: '#8b97ab', grid: '#1a2333', border: '#223049' },
    light: { bg: '#ffffff', text: '#5d6a80', grid: '#e6ebf3', border: '#d5dbe5' },
  };
  const currentTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

  // Recolours the chart backgrounds, text and grid lines to match the page theme.
  function paintCharts() {
    const t = THEMES[currentTheme()];
    const opts = {
      layout: { background: { type: 'solid', color: t.bg }, textColor: t.text },
      grid: { vertLines: { color: t.grid }, horzLines: { color: t.grid } },
      rightPriceScale: { borderColor: t.border },
      timeScale: { borderColor: t.border },
    };
    for (const c of [mainChart, rsiChart, stochChart]) if (c) c.applyOptions(opts);
  }

  function syncThemeButton() {
    el.themeBtn.textContent = currentTheme() === 'dark' ? 'Light' : 'Dark';
  }

  function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    saveJSON(PREF.theme, next);
    syncThemeButton();
    paintCharts();
    if (drawings) drawings.render(); // black drawings change between black and white with the theme
  }

  function initTheme() {
    document.documentElement.dataset.theme = loadJSON(PREF.theme, 'dark') === 'light' ? 'light' : 'dark';
    el.themeBtn.addEventListener('click', toggleTheme);
    syncThemeButton();
    paintCharts();
  }

  // ---------- watchlist show / hide ----------
  // Under 768px the watchlist is a sheet over the chart, except on a tall opened foldable: there it sits below the chart.
  const NARROW = '(max-width: 599px), (max-width: 767px) and (max-height: 759px)';
  const isNarrow = () => window.matchMedia(NARROW).matches;
  function setWatchlistOpen(open, persist = true) {
    el.main.classList.toggle('wl-collapsed', !open);
    el.wlToggle.classList.toggle('active', open);
    el.wlToggle.setAttribute('aria-pressed', String(open));
    $('#listBtn').classList.toggle('on', open);
    if (persist && !isNarrow()) saveJSON(PREF.watchlistOpen, open);
  }

  // Swipe or drag the splitter: right hides the watchlist, left shows it again.
  // Drag the splitter to resize the watchlist; drag it almost closed to hide it, left again to show it.
  // The width is kept per device.
  const WL_MIN = 220;
  const WL_HIDE = 150;
  function setWatchlistWidth(w) {
    const max = Math.max(WL_MIN, Math.min(560, el.main.clientWidth - 320));
    const width = Math.round(Math.min(max, Math.max(WL_MIN, w)));
    el.main.style.setProperty('--wl-width', width + 'px'); // used only by the side-by-side layout
    return width;
  }
  function bindSplitter() {
    let start = null;
    const saved = loadJSON('chartdesk:wlWidth', null);
    if (saved) setWatchlistWidth(saved);
    el.splitter.addEventListener('pointerdown', (e) => {
      start = { x: e.clientX, width: $('.watchlist').getBoundingClientRect().width, open: !el.main.classList.contains('wl-collapsed') };
      el.splitter.setPointerCapture(e.pointerId);
      el.splitter.classList.add('dragging');
    });
    el.splitter.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!start.open) {
        if (dx < -40) {
          setWatchlistOpen(true);
          start = { x: e.clientX, width: setWatchlistWidth(WL_MIN), open: true };
        }
        return;
      }
      const w = start.width - dx;
      if (w < WL_HIDE) {
        setWatchlistOpen(false);
        start.open = false;
        start.x = e.clientX;
      } else {
        saveJSON('chartdesk:wlWidth', setWatchlistWidth(w));
      }
    });
    const end = () => {
      start = null;
      el.splitter.classList.remove('dragging');
    };
    el.splitter.addEventListener('pointerup', end);
    el.splitter.addEventListener('pointercancel', end);
  }

  // ---------- clear drawings confirmation ----------
  const clearModal = {
    root: $('#clearDrawingsModal'),
    text: $('#clearDrawingsText'),
    cancel: $('#clearDrawingsCancel'),
    go: $('#clearDrawingsGo'),
  };

  // Asks before removing every drawing on the symbol shown now (drawings are kept per symbol, across timeframes).
  function openClearDrawings() {
    const n = drawings.items.length;
    if (!n) return;
    clearModal.text.textContent =
      `This removes all ${n} drawing(s) on ${state.symbol}, on every timeframe. This can't be undone.`;
    clearModal.root.classList.remove('hidden');
    clearModal.cancel.focus();
  }

  function closeClearDrawings() {
    clearModal.root.classList.add('hidden');
  }

  // ---------- event wiring ----------
  function bindUI() {
    el.symbolForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const sym = SymbolSearch.best(el.symbolInput.value) || normalizeSymbol(el.symbolInput.value);
      SymbolSearch.close();
      if (!sym) {
        showStatus('Enter a valid ticker, e.g. AAPL', true);
        return;
      }
      el.symbolInput.value = '';
      setSymbol(sym);
    });

    $$('#timeframes [data-tf]').forEach((b) => b.addEventListener('click', () => setTf(b.dataset.tf)));
    $$('#chartTypes [data-type]').forEach((b) => b.addEventListener('click', () => setType(b.dataset.type)));
    $$('#indicators [data-ind]').forEach((b) => b.addEventListener('click', () => toggleIndicator(b.dataset.ind)));
    $$('#indicators [data-event]').forEach((b) => b.addEventListener('click', () => {
      ChartEvents.toggle(b.dataset.event);
      syncToolbar();
    }));
    $$('.drawbar [data-tool]').forEach((b) => b.addEventListener('click', () => setTool(b.dataset.tool)));

    el.undoBtn.addEventListener('click', () => whenUnlocked(() => drawings.undo()));
    el.clearBtn.addEventListener('click', () => whenUnlocked(openClearDrawings));
    el.lockBtn.addEventListener('click', () => setLocked(!drawings.locked));
    clearModal.cancel.addEventListener('click', closeClearDrawings);
    clearModal.go.addEventListener('click', () => {
      drawings.clear();
      closeClearDrawings();
    });
    clearModal.root.addEventListener('click', (e) => {
      if (e.target === clearModal.root) closeClearDrawings();
    });

    el.settingsBtn.addEventListener('click', openSettings);
    el.cancelSettings.addEventListener('click', closeSettings);
    el.modal.addEventListener('click', (e) => {
      if (e.target === el.modal) closeSettings();
    });
    el.useSample.addEventListener('click', () =>
      applySettings({ apiKey: '', keyId: '', secret: '', freeTier: true })
    );
    el.saveSettings.addEventListener('click', () =>
      applySettings({
        apiKey: el.keyInput.value.trim(),
        keyId: el.keyIdInput.value.trim(),
        secret: el.secretInput.value.trim(),
        freeTier: el.freeTier.checked,
      })
    );

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('#indicators').classList.contains('hidden')) setIndMenu(false);
        else if (!clearModal.root.classList.contains('hidden')) closeClearDrawings();
        else if (!el.modal.classList.contains('hidden')) closeSettings();
        else {
          setTool('cursor');
          drawings.select(null);
        }
        return;
      }
      if (e.target.matches('input, textarea, select')) return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && drawings.selected) {
        e.preventDefault();
        drawings.deleteSelected();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        whenUnlocked(() => drawings.undo());
      }
    });
  }

  // ---------- drawing properties panel ----------
  const dp = {
    root: $('#drawProps'),
    title: $('#dpTitle'),
    colors: $('#dpColors'),
    styles: $$('#drawProps [data-style]'),
    priceLabel: $('#dpPriceLabel'),
    priceA: $('#dpPriceA'),
    priceBRow: $('#dpPriceBRow'),
    priceB: $('#dpPriceB'),
    lengthRow: $('#dpLengthRow'),
    barsRow: $('#dpLengthBarsRow'),
    dateRow: $('#dpEndDateRow'),
    modeBtns: $$('#dpLenMode [data-mode]'),
    length: $('#dpLength'),
    endDate: $('#dpEndDate'),
    del: $('#dpDelete'),
    pos: null, // where the user dragged the panel, in chart-area pixels; null keeps the default place
  };

  // How the rectangle length is entered: 'bars' (count of bars) or 'date' (end date). Remembered.
  let lengthMode = loadJSON(PREF.lengthMode, 'bars') === 'date' ? 'date' : 'bars';

  function buildColorSwatches() {
    dp.colors.innerHTML = '';
    for (const hex of DRAW_COLORS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.color = hex;
      b.title = hex;
      b.style.background = hex;
      dp.colors.appendChild(b);
    }
  }

  // Shows the panel for the selected drawing and fills it in; hides it when nothing is selected.
  function refreshDrawProps(item) {
    if (!item) {
      dp.root.classList.add('hidden');
      return;
    }
    dp.root.classList.remove('hidden');
    if (dp.pos) placeProps(dp.pos.left, dp.pos.top);
    const isH = item.type === 'hline';
    dp.title.textContent = TYPE_NAMES[item.type] || 'Drawing';
    dp.priceLabel.textContent = isH ? 'Price' : 'Price (start)';
    dp.priceBRow.classList.toggle('hidden', isH);
    dp.lengthRow.classList.toggle('hidden', isH);
    dp.barsRow.classList.toggle('hidden', isH || lengthMode !== 'bars');
    dp.dateRow.classList.toggle('hidden', isH || lengthMode !== 'date');
    dp.modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === lengthMode));
    dp.priceA.value = (isH ? item.p : item.a.p).toFixed(state.digits);
    if (!isH) {
      dp.priceB.value = item.b.p.toFixed(state.digits);
      dp.length.value = drawings.lengthOf(item);
      dp.endDate.value = new Date(item.b.t * 1000).toISOString().slice(0, 10);
    }
    const color = (item.color || '#2962ff').toLowerCase();
    dp.colors.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.color.toLowerCase() === color));
    dp.styles.forEach((b) => b.classList.toggle('active', b.dataset.style === (item.style || 'solid')));
  }

  function bindDrawProps() {
    dp.priceA.addEventListener('change', () => {
      const v = parseFloat(dp.priceA.value);
      if (!Number.isFinite(v)) return;
      drawings.updateSelected((it) => {
        if (it.type === 'hline') it.p = v;
        else it.a = { ...it.a, p: v };
      });
    });
    dp.priceB.addEventListener('change', () => {
      const v = parseFloat(dp.priceB.value);
      if (!Number.isFinite(v)) return;
      drawings.updateSelected((it) => {
        it.b = { ...it.b, p: v };
      });
    });
    // Length is the distance in bars between the two end points; the end point moves.
    dp.length.addEventListener('change', () => {
      const v = Math.round(parseFloat(dp.length.value));
      if (!Number.isFinite(v) || v === 0) return;
      drawings.updateSelected((it) => drawings.setLength(it, v));
    });
    dp.modeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        lengthMode = b.dataset.mode === 'date' ? 'date' : 'bars';
        saveJSON(PREF.lengthMode, lengthMode);
        refreshDrawProps(drawings.selected);
      })
    );
    // Sets the end point to a calendar date. Daily and longer bars start at midnight UTC, so the end
    // lands on that day's bar; intraday timeframes keep the time of day the drawing already has.
    dp.endDate.addEventListener('change', () => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dp.endDate.value);
      if (!m) return;
      const day = Date.UTC(+m[1], +m[2] - 1, +m[3]) / 1000;
      if (!Number.isFinite(day)) return;
      drawings.updateSelected((it) => {
        const timeOfDay = INTRADAY.has(state.tf) ? ((it.b.t % 86400) + 86400) % 86400 : 0;
        it.b = { ...it.b, t: day + timeOfDay };
      });
    });
    dp.colors.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-color]');
      if (!b) return;
      drawings.updateSelected((it) => {
        it.color = b.dataset.color;
      });
    });
    dp.styles.forEach((b) =>
      b.addEventListener('click', () => {
        drawings.updateSelected((it) => {
          it.style = b.dataset.style;
        });
      })
    );
    dp.del.addEventListener('click', () => drawings.deleteSelected());
  }

  // Places the panel at (left, top) inside the chart, keeping it fully on screen.
  function placeProps(left, top) {
    const root = dp.root;
    // Fix its width once it leaves the default place, so a narrow phone layout keeps its size.
    if (!root.style.width) root.style.width = root.offsetWidth + 'px';
    const maxL = Math.max(0, el.chartWrap.clientWidth - root.offsetWidth);
    const maxT = Math.max(0, el.chartWrap.clientHeight - root.offsetHeight);
    dp.pos = {
      left: Math.min(Math.max(0, left), maxL),
      top: Math.min(Math.max(0, top), maxT),
    };
    root.style.left = dp.pos.left + 'px';
    root.style.top = dp.pos.top + 'px';
    root.style.right = 'auto';
    root.style.bottom = 'auto';
  }

  // Drag the panel by its header to move it off the drawing it edits.
  function bindPropsDrag() {
    const head = dp.root.querySelector('.dp-head');
    let grab = null;
    head.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('button')) return;
      const r = dp.root.getBoundingClientRect();
      grab = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      head.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    head.addEventListener('pointermove', (e) => {
      if (!grab) return;
      const wrapRect = el.chartWrap.getBoundingClientRect();
      placeProps(e.clientX - grab.dx - wrapRect.left, e.clientY - grab.dy - wrapRect.top);
    });
    const end = () => {
      grab = null;
    };
    head.addEventListener('pointerup', end);
    head.addEventListener('pointercancel', end);
  }

  // ---------- signed-in sync ----------
  const params = new URLSearchParams(location.search);
  const sharedListId = params.get('list');

  // Another device's drawings, settings or notes just replaced this device's copy.
  function applyRemoteState(kind) {
    if (kind === 'drawings') {
      if (drawings && drawings.key) drawings.setKey(drawings.key);
    } else if (kind === 'notes') {
      Notes.refresh();
    } else if (kind === 'settings') {
      document.documentElement.dataset.theme = loadJSON(PREF.theme, 'dark') === 'light' ? 'light' : 'dark';
      syncThemeButton();
      paintCharts();
      setWatchlistOpen(loadJSON(PREF.watchlistOpen, true) !== false);
      drawings.setLocked(loadJSON(PREF.lockDrawings, false) === true);
      ChartEvents.reload();
      state.indicators = new Set(loadJSON(PREF.indicators, ['volume', 'sma50']));
      const tf = loadJSON(PREF.tf, '1D');
      if (['1h', '1D', '2D', '1W', '1M'].includes(tf) && tf !== state.tf) {
        state.tf = tf;
        loadData(true);
      } else {
        applyData(false);
      }
      syncToolbar();
    }
  }

  // ---------- startup ----------
  function init() {
    const settings = loadJSON(PREF.settings, {});
    MarketData.configure({
      apiKey: settings.apiKey || '',
      keyId: settings.keyId || '',
      secret: settings.secret || '',
      freeTier: settings.freeTier !== false,
    });

    state.symbol = normalizeSymbol(params.get('symbol') || loadJSON(PREF.symbol, 'AAPL')) || 'AAPL';
    // Saved choices for removed timeframes or chart types fall back to the defaults.
    const savedTf = loadJSON(PREF.tf, '1D');
    state.tf = ['1h', '1D', '2D', '1W', '1M'].includes(savedTf) ? savedTf : '1D';
    const savedType = loadJSON(PREF.type, 'candles');
    state.type = 'candles'; // Hollow and Heikin-Ashi were removed; Candles is the only type now.
    state.indicators = new Set(loadJSON(PREF.indicators, ['volume', 'sma50']));

    if (!initCharts()) return;
    bindUI();
    initTheme();
    buildColorSwatches();
    bindDrawProps();
    bindPropsDrag();
    bindIndicatorMenu();
    bindPhoneBar();
    bindSplitter();
    el.wlToggle.addEventListener('click', () => setWatchlistOpen(el.main.classList.contains('wl-collapsed')));
    const wlBackdrop = $('#wlBackdrop');
    const wlClose = $('#wlClose');
    if (wlBackdrop) wlBackdrop.addEventListener('click', () => setWatchlistOpen(false, false));
    if (wlClose) wlClose.addEventListener('click', () => setWatchlistOpen(false, false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isNarrow() && !el.main.classList.contains('wl-collapsed')
          && !document.querySelector('.modal:not(.hidden)')) {
        setWatchlistOpen(false, false);
      }
    });
    // Follow breakpoint changes (iPad rotation, window resize across 768px).
    const wlMq = window.matchMedia(NARROW);
    const onWlMq = () => setWatchlistOpen(wlMq.matches ? false : loadJSON(PREF.watchlistOpen, true) !== false, false);
    if (wlMq.addEventListener) wlMq.addEventListener('change', onWlMq);
    setWatchlistOpen(isNarrow() ? false : loadJSON(PREF.watchlistOpen, true) !== false, false);
    Updates.init();
    SymbolSearch.init();
    InstallGuide.init();
    Account.init({
      onServerReady: () => {
        serverChecked = true;
        updateBadge();
        resetQuotes();
        loadData(true);
        refreshWatchlist();
        Alerts.refresh();
        if (sharedListId) Watchlists.offerShared(sharedListId);
      },
      onRemoteState: applyRemoteState,
      onSessionChange: (signedIn) => {
        Alerts.refresh();
        if (!signedIn) Alerts.onSignedOut();
      },
    });
    Notes.init({
      currentSymbol: () => state.symbol,
      onChange: () => Watchlists.render(),
    });
    Alerts.init({
      currentSymbol: () => state.symbol,
      currentPrice: () => {
        const q = state.quotes[state.symbol];
        if (q && Number.isFinite(q.last)) return q.last;
        const last = state.bars[state.bars.length - 1];
        return last ? last.close : null;
      },
      formatPrice: (v) => fmtPrice(v, MarketData.digitsFor(state.symbol, v)),
      openSymbol: (sym) => setSymbol(sym),
    });
    Watchlists.init({
      noteFor: (sym) => Notes.get(sym),
      onSave: (data) => Account.onWatchlistsSaved(data),
      getState: () => ({ quotes: state.quotes, failed: state.failed, symbol: state.symbol }),
      onSelect: (sym) => { setSymbol(sym); if (isNarrow()) setWatchlistOpen(false, false); },
      onItemsChanged: () => refreshWatchlist(),
      onListChange: () => refreshWatchlist(),
      normalize: normalizeSymbol,
      currentSymbol: () => state.symbol,
      digitsFor: (sym, price) => MarketData.digitsFor(sym, price),
    });
    Notes.refresh();
    updateBadge();
    syncToolbar();
    // A notification opens ./?symbol=X; an open window gets the symbol from the service worker instead.
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'open-symbol') setSymbol(normalizeSymbol(e.data.symbol) || state.symbol);
      });
    }
    if (params.has('symbol') || params.has('list')) history.replaceState(null, '', location.pathname);
    // The first chart load waits for the server to say which data it offers (at most a few seconds).
    Account.start();
    setInterval(pollChart, POLL_MS);
  }

  init();
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
