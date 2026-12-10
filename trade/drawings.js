/*
 * Drawing tools layered on top of a Lightweight Charts instance.
 * Points are stored as { t: bar time (unix seconds), p: price }, so a drawing keeps its date
 * and price when the timeframe changes. Times are turned into bar positions for the bars on screen.
 * Item: { type: 'trend'|'hline'|'rect', color, style: 'solid'|'dotted'|'dashed', a, b | p }
 */
const DRAW_COLOR = '#2962ff';
const DEFAULT_STYLE = 'solid';
const DASHES = { solid: [], dotted: [2, 3], dashed: [6, 4] };
const HANDLE_RADIUS = 9; // px: how close a tap must be to grab an end point
const EDGE_TOLERANCE = 6; // px: how close a tap must be to grab a line or border

// Black drawings would vanish on the dark chart, so they are drawn white in dark mode.
// The stored colour stays black, so the drawing shows black again in light mode.
function displayColor(c) {
  const dark = typeof document === 'undefined' || document.documentElement.dataset.theme !== 'light';
  return dark && c.toLowerCase() === '#000000' ? '#ffffff' : c;
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

class DrawingLayer {
  constructor({ wrap, canvas, chart, getSeries, getBars, getDigits, onToolDone, onSelectionChange }) {
    this.wrap = wrap;
    this.canvas = canvas;
    this.chart = chart;
    this.getSeries = getSeries;
    this.getBars = getBars;
    this.getDigits = getDigits || (() => 2);
    this.onToolDone = onToolDone;
    this.onSelectionChange = onSelectionChange || (() => {});
    this.ctx = canvas.getContext('2d');
    this.tool = 'cursor';
    this.items = [];
    this.draft = null;
    this.drag = null;
    this.selected = null;
    this.key = null;
    this.locked = false; // locked: drawings can't be selected, moved, edited, deleted or added

    // Drawing with a tool: the canvas itself receives the pointer (pointer events cover mouse, touch and pen).
    canvas.addEventListener('pointerdown', (e) => this.onDraftDown(e));
    // Selecting and moving: intercept presses on existing drawings before the chart pans.
    wrap.addEventListener('pointerdown', (e) => this.onWrapDown(e), true);
    wrap.addEventListener('pointermove', (e) => this.onHover(e));
    window.addEventListener('pointermove', (e) => this.onMove(e));
    window.addEventListener('pointerup', (e) => this.onUp(e));
    window.addEventListener('pointercancel', (e) => this.onUp(e));
    chart.timeScale().subscribeVisibleLogicalRangeChange(() => this.render());
    chart.subscribeCrosshairMove(() => this.render());
    // Dragging or wheeling the price axis rescales the chart without an event we can subscribe to,
    // so redraw after any pointer or wheel input on the chart (and when a drag ends outside it).
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'wheel']) {
      wrap.addEventListener(type, () => this.scheduleRender(), { capture: true, passive: true });
    }
    window.addEventListener('pointerup', () => this.scheduleRender());
  }

  // One redraw per frame, after the chart has applied the input.
  scheduleRender() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = null;
      this.render();
    });
  }

  // Returns false when the drawings are locked and a drawing tool was asked for.
  setTool(tool) {
    if (this.locked && tool !== 'cursor') return false;
    this.tool = tool;
    this.draft = null;
    const active = tool !== 'cursor';
    if (active) this.select(null);
    this.canvas.style.pointerEvents = active ? 'auto' : 'none';
    this.canvas.style.touchAction = active ? 'none' : 'auto';
    this.canvas.style.cursor = active ? 'crosshair' : 'default';
    // While drawing, stop the chart from panning/zooming under the cursor.
    this.chart.applyOptions({ handleScroll: !active, handleScale: !active });
    this.render();
    return true;
  }

  // Locking drops the selection, any drag in progress and the drawing tool; the chart pans again.
  setLocked(on) {
    this.locked = !!on;
    if (!this.locked) return;
    this.drag = null;
    this.setTool('cursor');
    this.select(null);
    this.wrap.style.cursor = '';
  }

  select(item) {
    if (item && this.locked) return;
    if (this.selected === item) return;
    this.selected = item;
    this.render();
    this.onSelectionChange(item);
  }

  // Loads the drawings for a symbol. legacyKey is the old list for the timeframe on screen
  // (drawings saved before this change were kept per timeframe); those move into the symbol's list.
  setKey(key, legacyKey) {
    this.key = key;
    this.items = key ? this.readItems(key) : [];
    if (key && legacyKey) this.adoptLegacy(legacyKey);
    this.selected = null;
    this.render();
    this.onSelectionChange(null);
  }

  readItems(storageKey) {
    try {
      // Fibonacci drawings were removed; drop any saved ones.
      return JSON.parse(localStorage.getItem('chartdesk:drawings:' + storageKey) || '[]').filter((d) => d.type !== 'fib');
    } catch (e) {
      return [];
    }
  }

  // Old items stored bar positions ("l"). Convert them to times with the bars on screen, which are
  // the bars they were drawn on, then remove the old list so they move over only once.
  adoptLegacy(legacyKey) {
    if (!this.getBars().length) return;
    const old = this.readItems(legacyKey);
    try {
      localStorage.removeItem('chartdesk:drawings:' + legacyKey);
    } catch (e) { /* storage disabled */ }
    if (!old.length) return;
    this.items = this.items.concat(old.map((d) => this.toTimeItem(d)));
    this.persist();
  }

  toTimeItem(d) {
    if (d.type === 'hline') return d;
    const fix = (pt) => (pt.t !== undefined ? pt : { t: this.toTime(pt.l), p: pt.p });
    return { ...d, a: fix(d.a), b: fix(d.b) };
  }

  persist() {
    if (!this.key) return;
    try {
      localStorage.setItem('chartdesk:drawings:' + this.key, JSON.stringify(this.items));
    } catch (e) { /* storage full or disabled */ }
    if (typeof Account !== 'undefined') Account.touched('drawings');
  }

  undo() {
    if (this.locked || !this.items.length) return;
    this.items.pop();
    this.persist();
    if (!this.items.includes(this.selected)) this.select(null);
    this.render();
  }

  clear() {
    if (this.locked) return;
    this.items = [];
    this.persist();
    this.select(null);
    this.render();
  }

  // Changes the selected drawing with a function, then saves and redraws.
  updateSelected(mutate) {
    if (this.locked || !this.selected) return;
    mutate(this.selected);
    this.persist();
    this.render();
    this.onSelectionChange(this.selected);
  }

  deleteSelected() {
    if (this.locked || !this.selected) return;
    this.items = this.items.filter((d) => d !== this.selected);
    this.selected = null;
    this.persist();
    this.render();
    this.onSelectionChange(null);
  }

  // ---------- bar time <-> bar position ----------
  // Bars are sorted by time. Between bars, and beyond either end, positions are interpolated
  // with the average bar spacing, so each time maps to one position and back again.
  spacing(bars) {
    return bars.length > 1 ? (bars[bars.length - 1].time - bars[0].time) / (bars.length - 1) : 86400;
  }

  toLogical(t) {
    const bars = this.getBars();
    const n = bars.length;
    if (!n || !Number.isFinite(t)) return null;
    const step = this.spacing(bars);
    if (t <= bars[0].time) return (t - bars[0].time) / step;
    if (t >= bars[n - 1].time) return n - 1 + (t - bars[n - 1].time) / step;
    let lo = 0;
    let hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (bars[mid].time <= t) lo = mid;
      else hi = mid;
    }
    const span = bars[hi].time - bars[lo].time;
    return lo + (span > 0 ? (t - bars[lo].time) / span : 0);
  }

  toTime(l) {
    const bars = this.getBars();
    const n = bars.length;
    if (!n || !Number.isFinite(l)) return null;
    const step = this.spacing(bars);
    if (l <= 0) return bars[0].time + l * step;
    if (l >= n - 1) return bars[n - 1].time + (l - (n - 1)) * step;
    const i = Math.floor(l);
    return bars[i].time + (l - i) * (bars[i + 1].time - bars[i].time);
  }

  // Distance between the two end points, in bars on the timeframe on screen.
  lengthOf(item) {
    const a = this.toLogical(item.a.t);
    const b = this.toLogical(item.b.t);
    return a == null || b == null ? 0 : Math.round(b - a);
  }

  // Moves the second end point so the drawing is n bars long, keeping the first end point.
  setLength(item, n) {
    const a = this.toLogical(item.a.t);
    const t = a == null ? null : this.toTime(a + n);
    if (t != null) item.b = { ...item.b, t };
  }

  // A point moved by some bars and some price.
  shifted(pt, dl, dp) {
    const l = this.toLogical(pt.t);
    if (l == null) return pt;
    return { t: this.toTime(l + dl), p: pt.p + dp };
  }

  // ---------- coordinates ----------
  pixel(e) {
    const r = this.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // Bar position and price under the pointer.
  rawPoint(e) {
    const { x, y } = this.pixel(e);
    const series = this.getSeries();
    if (!series) return null;
    const l = this.chart.timeScale().coordinateToLogical(x);
    const p = series.coordinateToPrice(y);
    if (l == null || p == null) return null;
    return { l, p };
  }

  // Time and price under the pointer. This is what a drawing stores.
  point(e) {
    const raw = this.rawPoint(e);
    if (!raw) return null;
    const t = this.toTime(raw.l);
    return t == null ? null : { t, p: raw.p };
  }

  // Pixel x of a bar time, or null when there are no bars.
  xOf(t) {
    const l = this.toLogical(t);
    return l == null ? null : this.xOfLogical(l);
  }

  // LightweightCharts returns 0 for fractional positions past the last bar, so a point between two
  // whole bars is placed by interpolating between the whole-bar positions on either side.
  xOfLogical(l) {
    const ts = this.chart.timeScale();
    const lo = Math.floor(l);
    const f = l - lo;
    const xa = ts.logicalToCoordinate(lo);
    if (f === 0 || xa == null) return xa;
    const xb = ts.logicalToCoordinate(lo + 1);
    return xb == null ? null : xa + f * (xb - xa);
  }

  yOf(p) {
    const series = this.getSeries();
    return series ? series.priceToCoordinate(p) : null;
  }

  // Pixel positions of a drawing's points, or null if they are off the chart.
  geometry(d) {
    if (!this.getSeries()) return null;
    if (d.type === 'hline') {
      const y = this.yOf(d.p);
      return y == null ? null : { y };
    }
    const x1 = this.xOf(d.a.t);
    const y1 = this.yOf(d.a.p);
    const x2 = this.xOf(d.b.t);
    const y2 = this.yOf(d.b.p);
    if ([x1, y1, x2, y2].some((v) => v == null)) return null;
    return { x1, y1, x2, y2 };
  }

  // Finds the drawing under a pixel and which part of it was hit: 'a', 'b' (end points) or 'body'.
  hitTest(px, py) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const d = this.items[i];
      const g = this.geometry(d);
      if (!g) continue;
      if (d.type === 'hline') {
        if (Math.abs(py - g.y) <= EDGE_TOLERANCE) return { item: d, part: 'body' };
        continue;
      }
      if (Math.hypot(px - g.x1, py - g.y1) <= HANDLE_RADIUS) return { item: d, part: 'a' };
      if (Math.hypot(px - g.x2, py - g.y2) <= HANDLE_RADIUS) return { item: d, part: 'b' };
      if (distToSegment(px, py, g.x1, g.y1, g.x2, g.y2) <= EDGE_TOLERANCE) return { item: d, part: 'body' };
      if (d.type === 'rect') {
        const x = Math.min(g.x1, g.x2), y = Math.min(g.y1, g.y2);
        const w = Math.abs(g.x2 - g.x1), h = Math.abs(g.y2 - g.y1);
        const inside =
          px >= x - EDGE_TOLERANCE && px <= x + w + EDGE_TOLERANCE && py >= y - EDGE_TOLERANCE && py <= y + h + EDGE_TOLERANCE;
        if (inside) return { item: d, part: 'body' };
      }
    }
    return null;
  }

  // ---------- pointer handling ----------
  // Drawing mode: pressing the canvas starts a new drawing.
  onDraftDown(e) {
    if (this.tool === 'cursor' || e.button !== 0) return;
    const pt = this.point(e);
    if (!pt) return;
    e.preventDefault();
    if (this.tool === 'hline') {
      const item = { type: 'hline', p: pt.p, color: DRAW_COLOR, style: DEFAULT_STYLE };
      this.items.push(item);
      this.persist();
      this.finish(item);
      return;
    }
    this.draft = { type: this.tool, a: pt, b: pt };
    this.render();
  }

  // Select mode: pressing a drawing selects it and starts moving it. Runs before the chart sees the press.
  // Locked: the press goes straight to the chart (pan, zoom, crosshair).
  onWrapDown(e) {
    if (this.locked || this.tool !== 'cursor' || e.button !== 0) return;
    if (e.target.closest && e.target.closest('#drawProps, #eventLayer, #eventTip')) return;
    const { x, y } = this.pixel(e);
    const hit = this.hitTest(x, y);
    if (!hit) {
      this.select(null);
      return;
    }
    e.stopPropagation();
    e.preventDefault();
    this.select(hit.item);
    const raw = this.rawPoint(e);
    if (!raw) return;
    this.drag = {
      item: hit.item,
      part: hit.part,
      startL: raw.l,
      startP: raw.p,
      orig: JSON.parse(JSON.stringify(hit.item)),
    };
    // The chart would pan sideways with the drag (time axis); hold it still while moving the drawing.
    this.setChartPan(false);
  }

  setChartPan(on) {
    this.chart.applyOptions({ handleScroll: on, handleScale: on });
  }

  onHover(e) {
    if (this.locked || this.tool !== 'cursor' || this.drag) return;
    if (e.target.closest && e.target.closest('#drawProps')) return;
    const { x, y } = this.pixel(e);
    const hit = this.hitTest(x, y);
    this.wrap.style.cursor = hit ? (hit.part === 'body' ? 'move' : 'pointer') : '';
  }

  onMove(e) {
    if (this.drag) {
      const raw = this.rawPoint(e);
      if (!raw) return;
      const d = this.drag.item;
      const o = this.drag.orig;
      if (this.drag.part === 'a' || this.drag.part === 'b') {
        const t = this.toTime(raw.l);
        if (t != null) d[this.drag.part] = { t, p: raw.p };
      } else {
        const dl = raw.l - this.drag.startL;
        const dp = raw.p - this.drag.startP;
        if (d.type === 'hline') {
          d.p = o.p + dp;
        } else {
          // Moves by bars and price, so the drawing keeps its shape.
          d.a = this.shifted(o.a, dl, dp);
          d.b = this.shifted(o.b, dl, dp);
        }
      }
      this.render();
      return;
    }
    if (!this.draft) return;
    const pt = this.point(e);
    if (!pt) return;
    this.draft.b = pt;
    this.render();
  }

  onUp() {
    if (this.drag) {
      this.drag = null;
      this.setChartPan(true);
      this.persist();
      this.onSelectionChange(this.selected);
      return;
    }
    if (!this.draft) return;
    const d = this.draft;
    this.draft = null;
    if (d.a.t !== d.b.t || d.a.p !== d.b.p) {
      const item = { type: d.type, a: d.a, b: d.b, color: DRAW_COLOR, style: DEFAULT_STYLE };
      this.items.push(item);
      this.persist();
      this.finish(item);
      return;
    }
    this.finish(null);
  }

  finish(newItem) {
    this.setTool('cursor');
    if (newItem) this.select(newItem);
    if (this.onToolDone) this.onToolDone();
  }

  // ---------- drawing ----------
  render() {
    const w = this.wrap.clientWidth;
    const h = this.wrap.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!this.getSeries()) return;

    // Keep drawings inside the plot: not over the price scale on the right or the dates underneath.
    let plotW = w, plotH = h;
    try {
      plotW = Math.max(0, w - this.chart.priceScale('right').width());
      plotH = Math.max(0, h - this.chart.timeScale().height());
    } catch (e) { /* chart not laid out yet: use the whole canvas */ }
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, plotW, plotH);
    ctx.clip();
    for (const d of this.items) this.drawItem(ctx, d, plotW, false);
    if (this.draft) this.drawItem(ctx, { ...this.draft, color: DRAW_COLOR, style: 'dashed' }, plotW, true);
    if (this.selected && this.items.includes(this.selected)) this.drawHandles(ctx, this.selected);
    ctx.restore();
  }

  drawItem(ctx, d, w, isDraft) {
    const color = displayColor(d.color || DRAW_COLOR);
    const dash = DASHES[d.style || DEFAULT_STYLE] || [];
    ctx.save();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.font = '11px -apple-system, Segoe UI, Roboto, sans-serif';
    ctx.setLineDash(isDraft ? DASHES.dashed : dash);

    if (d.type === 'hline') {
      const y = this.yOf(d.p);
      if (y != null) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
        ctx.fillText(d.p.toFixed(this.getDigits()), w - 70, y - 4);
      }
      ctx.restore();
      return;
    }

    const x1 = this.xOf(d.a.t), y1 = this.yOf(d.a.p), x2 = this.xOf(d.b.t), y2 = this.yOf(d.b.p);
    if ([x1, y1, x2, y2].some((v) => v == null)) {
      ctx.restore();
      return;
    }

    if (d.type === 'trend') {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else if (d.type === 'rect') {
      const x = Math.min(x1, x2), y = Math.min(y1, y2);
      const rw = Math.abs(x2 - x1), rh = Math.abs(y2 - y1);
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.fillRect(x, y, rw, rh);
      ctx.restore();
      ctx.strokeRect(x, y, rw, rh);
    }
    ctx.restore();
  }

  // White squares on the end points of the selected drawing, so the user can see what to drag.
  drawHandles(ctx, d) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = DRAW_COLOR;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([]);
    const square = (x, y) => {
      ctx.fillRect(x - 4, y - 4, 8, 8);
      ctx.strokeRect(x - 4, y - 4, 8, 8);
    };
    if (d.type === 'hline') {
      const y = this.yOf(d.p);
      if (y != null) square(12, y);
    } else {
      const x1 = this.xOf(d.a.t), y1 = this.yOf(d.a.p), x2 = this.xOf(d.b.t), y2 = this.yOf(d.b.p);
      if (x1 != null && y1 != null) square(x1, y1);
      if (x2 != null && y2 != null) square(x2, y2);
    }
    ctx.restore();
  }
}
