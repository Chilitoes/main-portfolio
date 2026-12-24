// A kanji written with a brush. KanjiVG gives only the middle line of each stroke, so the brush is worked
// out from that line here: the slanted touch at the start, thin across and thick down, the press at a corner
// or a stop, the point of a hook or a sweep, and a little dry paper showing where the brush leaves fast.
(() => {
  'use strict';
  const J = window.J;
  const BOX = 109;            // KanjiVG's square
  const STEP = 0.9;           // distance between two samples
  const deg = (dx, dy) => (Math.atan2(dy, dx) * 180) / Math.PI;      // 0 right, 90 down, 180 left, -90 up
  const turn = (a, b) => ((b - a + 540) % 360) - 180;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const ease = (x) => { const v = clamp(x, 0, 1); return v * v * (3 - 2 * v); };
  const random = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // The tip is an oval lying from upper left to lower right, as the brush is held.
  const U = [Math.cos(0.87), Math.sin(0.87)], FLAT = 0.78;

  // One middle line -> samples {x, y, r (half width), t (when the brush is there, 0..1)} and its dry streaks.
  function strokeOf(path, W, rnd) {
    const L = path.getTotalLength(), n = Math.max(4, Math.round(L / STEP)), p = [];
    for (let i = 0; i <= n; i++) { const q = path.getPointAtLength((L * i) / n); p.push({ x: q.x, y: q.y, s: (L * i) / n }); }
    const at = (i) => p[clamp(i, 0, n)];
    p.forEach((q, i) => { const a = at(i - 1), b = at(i + 1); q.dir = deg(b.x - a.x, b.y - a.y); });
    p.forEach((q, i) => { q.bend = Math.abs(turn(at(i - 3).dir, at(i + 3).dir)); });
    // Corners: the sharpest sample of each sharp bend.
    const corners = [];
    p.forEach((q, i) => { if (q.bend > 48 && i > 2 && i < n - 1 && [-3, -2, -1, 1, 2, 3].every((k) => at(i + k).bend <= q.bend) && !(corners.length && q.s - corners.at(-1).s < 4)) corners.push(q); });
    const last = corners.at(-1), tail = last ? L - last.s : L, end = p[n].dir;
    const from = last || p[0], chord = deg(p[n].x - from.x, p[n].y - from.y);
    const kind = last && tail < 17 && tail < L * 0.45 && (chord < -25 || chord > 125) ? 'hook'
      : !last && L < 21 ? (chord > 105 || chord < -100 ? 'left' : chord < -15 ? 'rise' : chord > 14 ? 'dot' : 'stop')
        : (chord > 104 && end > 112) || (chord < -160) ? 'left'
          : !last && L > 26 && chord > 5 && chord < 72 && end > -25 && end < 66 ? 'right'
            : chord < -17 && chord > -80 ? 'rise' : end < -50 && end > -140 ? 'flick' : 'stop';

    const shake = [rnd() * 9, rnd() * 9];
    for (const q of p) {
      const s = q.s, k = s / L, flat = Math.cos((q.dir * Math.PI) / 180) ** 2;
      let w = 1 - 0.34 * flat;                                       // thin across, thick down
      w += 0.08 * (1 - ease(s / (W * 1.3)));                         // the first touch
      w *= 1 - 0.07 * Math.sin(Math.PI * clamp(k, 0, 1));            // lighter in the middle
      for (const c of corners) if (c !== last || kind !== 'hook' || s <= c.s) w += (0.98 - 0.8 * w + 0.1) * 0.55 * Math.exp(-(((s - c.s) / (W * 0.5)) ** 2));
      const left = L - s;
      if (kind === 'hook' && s > last.s) w *= 0.07 + 0.93 * (left / tail) ** 0.85;
      if (kind === 'left') { const z = Math.min(tail, L) * (L < 21 ? 0.95 : 0.62); w = Math.max(w, 0.8) * (left < z ? 0.05 + 0.95 * (left / z) ** 0.72 : 1); }
      if (kind === 'flick') w *= 0.07 + 0.93 * Math.min(1, left / Math.min(L * 0.3, W * 1.5)) ** 0.8;
      if (kind === 'rise') w = Math.max(w, 0.86) * (0.05 + 0.95 * Math.min(1, left / tail) ** 0.7);
      if (kind === 'right') { const z = Math.min(L * 0.2, W * 1.9); w = (0.42 + 0.9 * ease((s / (L - z)) ** 1.25)) * (left < z ? 0.04 + 0.96 * (left / z) ** 0.8 : 1); }
      if (kind === 'dot') w = 0.3 + 0.92 * ease(k * 1.25);
      if (kind === 'stop') w += 0.21 * flat * Math.exp(-((left / (W * 0.7)) ** 2)) + 0.05 * (1 - flat) * ease(1 - left / W);
      q.r = (W / 2) * w * (1 + 0.016 * Math.sin(s * 0.42 + shake[0]) + 0.006 * Math.sin(s * 1.7 + shake[1]));
      // Slow where the brush touches, turns and stops; fast where it leaves the paper.
      const slow = Math.exp(-s / (W * 0.6)) * 1.8 + corners.reduce((a, c) => a + 1.6 * Math.exp(-(((s - c.s) / (W * 0.7)) ** 2)), 0) + (kind === 'stop' || kind === 'dot' ? 1.5 * Math.exp(-left / (W * 0.5)) : kind === 'right' ? 0.7 * Math.exp(-(((left - W * 1.9) / W) ** 2)) : -0.35 * ease(1 - left / (L * 0.4)));
      q.cost = 1 + slow;
    }
    // The touch: the tip lands a little up and left of the line and slides onto it.
    const a = p[0], lead = [];
    const reach = kind === 'dot' ? 0.12 : 0.3;
    for (let i = 0; i < 4; i++) { const f = i / 4; lead.push({ x: a.x - W * reach * (1 - f), y: a.y - W * reach * 1.05 * (1 - f), r: a.r * (0.16 + 0.84 * f ** 0.8), cost: 1.4 }); }
    // The stop of a line across: a press down and right.
    const trail = [];
    if (kind === 'stop' && Math.abs(end) < 35) { const e = p[n]; for (let i = 1; i <= 3; i++) trail.push({ x: e.x + W * 0.035 * i, y: e.y + W * 0.04 * i, r: e.r, cost: 2 }); }
    const all = [...lead, ...p, ...trail];
    let sum = 0;
    for (const q of all) { sum += q.cost; q.t = sum; }
    for (const q of all) q.t /= sum;
    // Dry streaks: thin gaps along the line where a sweep leaves the paper.
    const dry = [];
    const streak = (s0, len, wide) => { const lane = (rnd() * 2 - 1) * 0.82; dry.push({ a: s0 + lead.length, b: s0 + lead.length + len, lane, wide }); };
    const fast = kind === 'left' || kind === 'rise' || kind === 'right';
    if (fast && L > 21) for (let i = 0; i < 9; i++) { const s0 = n * (kind === 'right' ? 0.62 : 0.5) + rnd() * n * 0.33; streak(s0, n * (0.07 + rnd() * 0.2), 0.12 + rnd() * 0.22); }
    return { pts: all, dry, time: 0.17 + L / 105 };
  }

  // The outline point of the tip that lies furthest towards (nx, ny).
  function rim(q, nx, ny) {
    const u = nx * U[0] + ny * U[1], v = -nx * U[1] + ny * U[0], b = FLAT, d = Math.hypot(u, v * b) || 1;
    return [q.x + (q.r * (u * U[0] - b * b * v * U[1])) / d, q.y + (q.r * (u * U[1] + b * b * v * U[0])) / d];
  }
  const ROUND = [...Array(16)].map((_, i) => [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)]);
  function add(ctx, pts) {
    let area = 0;
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; });
    if (area < 0) pts.reverse();       // all pieces turn the same way, so that together they fill as one shape
    pts.forEach((a, i) => (i ? ctx.lineTo(a[0], a[1]) : ctx.moveTo(a[0], a[1])));
    ctx.closePath();
  }
  // One stroke up to time t (0..1), on an empty layer.
  function ink(ctx, st, t, colour) {
    const pts = [];
    for (const q of st.pts) { if (q.t <= t) { pts.push(q); continue; }
      const a = pts.at(-1); if (a) { const f = (t - a.t) / (q.t - a.t); pts.push({ x: a.x + (q.x - a.x) * f, y: a.y + (q.y - a.y) * f, r: a.r + (q.r - a.r) * f }); } break; }
    if (!pts.length) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = colour;
    ctx.beginPath();
    pts.forEach((q, i) => {
      add(ctx, ROUND.map(([x, y]) => rim(q, x, y)));
      const a = pts[i - 1]; if (!a) return;
      const dx = q.x - a.x, dy = q.y - a.y, d = Math.hypot(dx, dy); if (d < 0.01) return;
      const nx = -dy / d, ny = dx / d;
      add(ctx, [rim(a, nx, ny), rim(q, nx, ny), rim(q, -nx, -ny), rim(a, -nx, -ny)]);
    });
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    for (const g of st.dry) {
      ctx.beginPath(); ctx.lineWidth = g.wide; ctx.strokeStyle = 'rgba(0,0,0,.55)';
      let on = false;
      for (let i = Math.max(1, Math.ceil(g.a)); i < Math.min(g.b, pts.length); i++) {
        const a = pts[i - 1], q = pts[i], d = Math.hypot(q.x - a.x, q.y - a.y) || 1;
        const x = q.x - ((q.y - a.y) / d) * q.r * g.lane, y = q.y + ((q.x - a.x) / d) * q.r * g.lane;
        if (on) ctx.lineTo(x, y); else ctx.moveTo(x, y); on = true;
      }
      ctx.stroke();
    }
  }

  // The sheet on screen follows the device when it turns light or dark.
  const dark = matchMedia('(prefers-color-scheme: dark)');
  let latest = null;
  dark.addEventListener('change', () => { if (latest && latest.canvas.isConnected) latest.show(); });

  // canvas: square; paths: the SVG path elements in writing order. -> { play(), show() }
  J.brush = (canvas, paths) => {
    const W = Math.max(4.1, 9.5 - 1.15 * Math.sqrt(paths.length));
    const rnd = random(paths.length * 7919 + 17);
    const strokes = paths.map((p) => strokeOf(p, W, rnd));
    const total = strokes.reduce((a, s) => a + s.time + 0.13, 0), speed = Math.max(1, total / 6.5);
    let clock = 0;
    for (const s of strokes) { s.from = clock; clock += s.time / speed; s.to = clock; clock += 0.13 / speed; }
    const px = Math.round(264 * clamp(window.devicePixelRatio || 1, 1, 3)), k = px / BOX;
    const sheet = () => { const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return g; };
    canvas.width = canvas.height = px;
    const view = canvas.getContext('2d'), done = sheet(), wet = sheet();
    const wipe = (g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, px, px); g.restore(); };
    const lay = (g, from) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.drawImage(from.canvas, 0, 0); g.restore(); };
    let colour, laid = 0, run = 0;
    // An empty sheet: a few pale fibres and the cross that helps to place the strokes.
    function clean() {
      const d = dark.matches, r = random(77);
      colour = d ? '#F4E3C4' : '#1B1715';
      wipe(done); laid = 0;
      done.lineCap = 'round';
      for (let i = 0; i < 46; i++) {
        const x = r() * BOX, y = r() * BOX, a = r() * 6.3, l = 3 + r() * 9, b = a + (r() - 0.5) * 1.6;
        done.strokeStyle = d ? `rgba(255,232,200,${0.025 + r() * 0.035})` : `rgba(120,84,40,${0.04 + r() * 0.06})`;
        done.lineWidth = 0.14 + r() * 0.26;
        done.beginPath(); done.moveTo(x, y); done.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a) * l + Math.cos(b) * l, y + Math.sin(a) * l + Math.sin(b) * l); done.stroke();
      }
      done.strokeStyle = d ? 'rgba(255,214,170,.2)' : 'rgba(154,52,18,.2)';
      done.lineWidth = 0.45; done.setLineDash([1.8, 2.2]);
      done.beginPath(); done.moveTo(BOX / 2, 4); done.lineTo(BOX / 2, BOX - 4); done.moveTo(4, BOX / 2); done.lineTo(BOX - 4, BOX / 2); done.stroke();
      done.setLineDash([]);
    }
    function draw(now) {
      while (laid < strokes.length && strokes[laid].to <= now) { wipe(wet); ink(wet, strokes[laid], 1, colour); lay(done, wet); laid++; }
      wipe(view); lay(view, done);
      const s = strokes[laid];
      if (s && s.from < now) { wipe(wet); ink(wet, s, (now - s.from) / (s.to - s.from), colour); lay(view, wet); }
    }
    const show = () => { run++; clean(); draw(Infinity); };
    latest = { canvas, show };
    return {
      show,
      play(wait = 0) {
        const me = ++run; let t0;
        clean(); draw(0);
        const frame = (t) => {
          if (me !== run || !canvas.isConnected) return;
          if (t0 === undefined) t0 = t + wait;
          draw((t - t0) / 1000);
          if (laid < strokes.length) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      },
    };
  };
})();
