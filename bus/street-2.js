/* Kerbside: street level.
   Loaded the first time someone taps "Street level" while following a bus.
   The camera comes down behind the bus and rides along at the height of the
   road; the stops of the route stand ahead at the kerb. live-buses.js draws the
   bus and asks here (LB.street) for the camera and for the bus's place in its
   lane.

   Everything the camera does is worked out from one number, how far along the
   route the bus is, on a line that was smoothed beforehand. So it moves exactly
   as smoothly as the bus, and corners turn softly without the camera swinging
   after them. */
(() => {
  const LB = LiveBuses._state, { toXY, stopLL, ridePath, rideAt, followPadding, followPose } = LiveBuses._geo;
  const D2R = Math.PI / 180, STEP = 2, PAD = 160, BASE_FOV = 36.87, GROUND = 78271.51696;   // GROUND: metres per pixel at zoom 0 on the equator (512 px tiles)
  const AHEAD = 700, EYE_Z = 2.9, PITCH = 87.4, LOOK_D = 22;
  const HALF = { motorway: 7.2, trunk: 6.6, primary: 6.2, secondary: 5.4, tertiary: 4.8, minor: 3.4, service: 2.3, busway: 3.6 };   // as the 3D city draws them
  const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), soft = (x, m) => m * Math.tanh(x / m);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // ── The line ──
  // The route in steps of 2 m, corners rounded, with some road before its start
  // and after its end.
  function blur(a, w, times = 3) {
    const n = a.length, r = w >> 1;
    for (let q = 0; q < times; q++) { const o = new Float64Array(n); let s = 0; for (let i = -r; i <= r; i++) s += a[clamp(i, 0, n - 1)]; for (let i = 0; i < n; i++) { o[i] = s / (2 * r + 1); s += a[Math.min(n - 1, i + r + 1)] - a[Math.max(0, i - r)]; } a = o; }
    return a;
  }
  function lineOf(P) {
    const n = Math.ceil((P.len + 2 * PAD) / STEP) + 1, x = new Float64Array(n), y = new Float64Array(n), a = rideAt(P, 0), z = rideAt(P, P.len);
    for (let i = 0; i < n; i++) {
      const s = i * STEP - PAD, p = s < 0 ? a : s > P.len ? z : rideAt(P, s), over = s < 0 ? s : Math.max(0, s - P.len);
      x[i] = p.x + Math.sin(p.heading) * over; y[i] = p.y + Math.cos(p.heading) * over;
    }
    const L = { n, len: P.len, x: blur(x, 5), y: blur(y, 5), head: new Float64Array(n), lat: new Float64Array(n), kerb: new Float64Array(n), up: new Float64Array(n) };
    // Direction of travel, never undefined and never spinning, also where a route turns back on itself.
    const dir = (back, on, least) => { let h = a.heading; const o = new Float64Array(n); for (let i = 0; i < n; i++) { const p = Math.max(0, i - back), q = Math.min(n - 1, i + on), dx = L.x[q] - L.x[p], dy = L.y[q] - L.y[p]; if (Math.hypot(dx, dy) > least) h += wrap(Math.atan2(dx, dy) - h); o[i] = h; } return o; };
    // Some routes turn round on the spot. There the turn is spread over more road.
    const steady = (raw, w) => { const f = blur(raw, w), g = blur(raw, 25), k = new Float64Array(n); for (let i = 1; i < n; i++) if (Math.abs(f[i] - f[i - 1]) > 8 * D2R * STEP) for (let j = Math.max(0, i - 34); j < Math.min(n, i + 34); j++) k[j] = 1; const m = blur(k, 15); return f.map((v, i) => mix(v, g[i], m[i])); };
    L.head = dir(2, 2, 2); const turn = new Float64Array(n);
    for (let i = 0; i < n; i++) turn[i] = Math.abs(L.head[Math.min(n - 1, i + 7)] - L.head[Math.max(0, i - 7)]);
    L.head = steady(L.head, 5); L.turn = blur(turn, 7);
    L.view = steady(dir(9, 0, 8), 9);   // from the camera to the bus
    L.latT = new Float64Array(n).fill(1.6); L.kerbT = new Float64Array(n).fill(3.4); L.upT = new Float64Array(n); L.lat.fill(1.6); L.kerb.fill(3.4);
    return L;
  }
  // Value of a list at s metres along the route (a curve through the points, so nothing has corners).
  function at(a, s) {
    const u = (s + PAD) / STEP, n = a.length, i = clamp(Math.floor(u), 1, n - 3), t = clamp(u - i, 0, 1), p = a[i - 1], q = a[i], r = a[i + 1], w = a[i + 2];
    return q + .5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - w + t * (3 * (q - r) + w - p)));
  }
  const spot = (L, s, side = 0) => { const h = at(L.head, s), l = at(L.lat, s) + side; return { x: at(L.x, s) - Math.cos(h) * l, y: at(L.y, s) + Math.sin(h) * l, h }; };

  // ── What stands around the road ──
  // Walls of the 3D city, read back once per piece from the graphics card.
  const pieces = new Map(), CELL = 24;
  function wallsNear(x, y, far) {
    const C = City3D.state(gl), out = []; if (!C?.gl) return out;
    for (const t of C.tiles.values()) {
      if (t.state !== "on") continue;
      const c = maplibregl.MercatorCoordinate, a = local(new c(t.x / 16384, t.y / 16384));
      if (x < a.x - far || x > a.x + t.S + far || y > a.y + far || y < a.y - t.S - far) continue;
      let p = pieces.get(t);
      if (!p) {
        const g = C.gl, raw = new ArrayBuffer(t.nw * 28), u = new Uint16Array(raw); g.bindVertexArray(null); g.bindBuffer(g.ARRAY_BUFFER, t.b.walls); g.getBufferSubData(g.ARRAY_BUFFER, 0, new Uint8Array(raw)); g.bindBuffer(g.ARRAY_BUFFER, null);
        const w = new Float32Array(t.nw * 7), grid = new Map(); let m = 0;
        for (let i = 0; i < t.nw; i++) {
          const o = i * 14, q = (v) => v / 20 - 400, top = u[o + 5] * .02; if (new Uint8Array(raw, i * 28 + 26, 1)[0]) continue;   // block numbers painted on a wall
          const x0 = a.x + q(u[o]), y0 = a.y - q(u[o + 1]), x1 = a.x + q(u[o + 2]), y1 = a.y - q(u[o + 3]); w.set([x0, y0, x1, y1, u[o + 4] * .02, top, u[o + 6] * 65536 + u[o + 7]], m * 7);
          for (let gy = Math.floor(Math.min(y0, y1) / CELL); gy <= Math.floor(Math.max(y0, y1) / CELL); gy++) { let r = grid.get(gy); if (!r) grid.set(gy, r = []); r.push(m); }
          m++;
        }
        pieces.set(t, p = { w, grid });
      }
      out.push(p);
    }
    return out;
  }
  // Is there a building over this spot at height z? A wall of it has to stand on either side (shared walls are left out of the 3D city).
  function under(ps, x, y, z) {
    for (const { w, grid } of ps) {
      const row = grid.get(Math.floor(y / CELL)); if (!row) continue; const L = new Set(), R = new Set();
      for (const i of row) { const o = i * 7, y0 = w[o + 1], y1 = w[o + 3]; if (w[o + 4] > z || w[o + 5] < z || (y0 > y) === (y1 > y)) continue; const cx = w[o] + (w[o + 2] - w[o]) * (y - y0) / (y1 - y0); if (Math.abs(cx - x) > 260) continue; const k = w[o + 6], q = cx > x ? R : L; q.has(k) ? q.delete(k) : q.add(k); }
      for (const k of L) if (R.has(k)) return true;
    }
    return false;
  }
  // Is a wall closer than r at height z?
  function wallBy(ps, x, y, z, r) {
    for (const { w, grid } of ps) for (let gy = Math.floor((y - r) / CELL); gy <= Math.floor((y + r) / CELL); gy++) for (const i of grid.get(gy) || []) {
      const o = i * 7; if (w[o + 4] > z || w[o + 5] < z) continue; const dx = w[o + 2] - w[o], dy = w[o + 3] - w[o + 1], t = clamp(((x - w[o]) * dx + (y - w[o + 1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
      if (Math.hypot(x - w[o] - dx * t, y - w[o + 1] - dy * t) < r) return true;
    }
    return false;
  }
  // Which lane, where is the kerb, and where would a building be in the way? For the next stretch of road.
  function look(L, S) {
    const i0 = clamp(Math.floor((S - 80 + PAD) / STEP), 0, L.n - 1), i1 = clamp(Math.ceil((S + AHEAD + PAD) / STEP), 0, L.n - 1), grid = new Map(), G = 30;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; for (let i = i0; i <= i1; i += 5) { x0 = Math.min(x0, L.x[i]); x1 = Math.max(x1, L.x[i]); y0 = Math.min(y0, L.y[i]); y1 = Math.max(y1, L.y[i]); }
    for (const f of gl.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" })) {
      const half = HALF[f.properties.class]; if (!half || f.properties.brunnel === "tunnel") continue; const g = f.geometry, ls = g.type === "LineString" ? [g.coordinates] : g.type === "MultiLineString" ? g.coordinates : [];
      for (const l of ls) for (let k = 1, a = toXY(l[0][1], l[0][0], LB.ref); k < l.length; k++) {
        const b = toXY(l[k][1], l[k][0], LB.ref), sg = [a[0], a[1], b[0], b[1], half, +f.properties.oneway || 0]; a = b;
        if (Math.max(sg[0], sg[2]) < x0 - 20 || Math.min(sg[0], sg[2]) > x1 + 20 || Math.max(sg[1], sg[3]) < y0 - 20 || Math.min(sg[1], sg[3]) > y1 + 20) continue;
        for (let gx = Math.floor((Math.min(sg[0], sg[2]) - 12) / G); gx <= Math.floor((Math.max(sg[0], sg[2]) + 12) / G); gx++) for (let gy = Math.floor((Math.min(sg[1], sg[3]) - 12) / G); gy <= Math.floor((Math.max(sg[1], sg[3]) + 12) / G); gy++) { const k2 = gx + ":" + gy; if (!grid.has(k2)) grid.set(k2, []); grid.get(k2).push(sg); }
      }
    }
    const kerb = new Float64Array(i1 - i0 + 1); let last = null;
    for (let i = i0; i <= i1; i++) {
      const x = L.x[i], y = L.y[i], h = L.head[i], hx = Math.sin(h), hy = Math.cos(h); let best = null;
      for (const s of grid.get(Math.floor(x / G) + ":" + Math.floor(y / G)) || []) {
        const dx = s[2] - s[0], dy = s[3] - s[1], l = Math.hypot(dx, dy) || 1, dir = (dx * hx + dy * hy) / l; if (Math.abs(dir) < .9 || (s[5] && dir * s[5] < 0)) continue;
        const t = clamp(((x - s[0]) * dx + (y - s[1]) * dy) / (l * l), 0, 1), px = s[0] + dx * t - x, py = s[1] + dy * t - y, d = Math.hypot(px, py); if (d > 9 || (best && d >= best.d)) continue;
        best = { d, c: -px * hy + py * hx, half: s[4] };   // c: middle of the road, metres to the left
      }
      if (best) last = Math.max(2.6, best.c + best.half);
      kerb[i - i0] = last ?? 3.4;
    }
    const k = blur(kerb, 9); for (let i = i0; i <= i1; i++) { L.kerbT[i] = k[i - i0]; L.latT[i] = (k[i - i0] - 1.9) * (1 - .75 * ss(.5, 1.4, L.turn[i])); }
    // Buildings over or right beside the way of the camera.
    const mid = spot(L, S + AHEAD / 2), ps = wallsNear(mid.x, mid.y, AHEAD), raw = new Float64Array(i1 - i0 + 1); let any = 0;
    if (ps.length) for (let i = i0; i <= i1; i += 2) {
      const h = L.head[i], B = { x: L.x[i] - Math.cos(h) * L.latT[i], y: L.y[i] + Math.sin(h) * L.latT[i] }, E = eye(L, B, i * STEP - PAD, V.back || 18.5); let hit = 0;
      for (const t of [0, .5, 1]) { const x = mix(E.x, B.x, t), y = mix(E.y, B.y, t); if (under(ps, x, y, EYE_Z) || wallBy(ps, x, y, EYE_Z, t ? .8 : 1.6)) { hit = 1; break; } }
      if (hit) { any++; for (let j = Math.max(0, i - i0 - 6); j <= Math.min(i1 - i0, i - i0 + 6); j++) raw[j] = 1; }
    }
    const u = any ? blur(raw, 23) : raw; for (let i = i0; i <= i1; i++) L.upT[i] = u[i - i0];
  }

  // ── Camera ──
  let gl = null, V = null;   // the map; everything about the visit that is on (null = off)
  const local = (m) => { const o = maplibregl.MercatorCoordinate.fromLngLat([LB.ref.lng, LB.ref.lat], 0), u = o.meterInMercatorCoordinateUnits(); return { x: (m.x - o.x) / u, y: (o.y - m.y) / u }; };
  const lngLat = (x, y) => { const o = maplibregl.MercatorCoordinate.fromLngLat([LB.ref.lng, LB.ref.lat], 0), u = o.meterInMercatorCoordinateUnits(); return new maplibregl.MercatorCoordinate(o.x + x * u, o.y - y * u).toLngLat(); };
  const pxOf = (fov) => .5 * V.h / Math.tan(fov * D2R / 2);          // distance camera to centre in pixels
  const perM = (zoom, lat) => 2 ** zoom / (GROUND * Math.cos(lat * D2R));                      // pixels per metre
  // A view is a spot looked at (x, y, z), how far away the camera is, its pitch and bearing (degrees) and its angle of view.
  const read = () => { const c = gl.getCenter(), p = local(maplibregl.MercatorCoordinate.fromLngLat(c)), fov = gl.getVerticalFieldOfView(); return { x: p.x, y: p.y, z: gl.getCenterElevation?.() || 0, d: pxOf(fov) / perM(gl.getZoom(), c.lat), pitch: gl.getPitch(), bear: gl.getBearing(), fov }; };
  function show(v, zoom) {
    const p = v.pitch * D2R, b = v.bear * D2R, D = pxOf(v.fov) / perM(zoom, LB.ref.lat), k = D - v.d, dx = Math.sin(p) * Math.sin(b), dy = Math.sin(p) * Math.cos(b), dz = -Math.cos(p);   // the same camera, looking at a spot further along
    if (gl.getVerticalFieldOfView() !== v.fov) gl.transform.setFov(v.fov);   // without the map's own events: jumpTo sends them
    V.own = true; gl.jumpTo({ center: lngLat(v.x + dx * k, v.y + dy * k), elevation: v.z + dz * k, zoom, pitch: v.pitch, bearing: v.bear, padding: V.pad }); V.own = false;
    V.eye = { x: v.x - dx * v.d, y: v.y - dy * v.d, z: v.z - dz * v.d };
  }
  // From above (0) to the road (1). Turned behind the bus first, then down.
  function between(a, b, e) {
    const turn = ss(0, .6, e), down = ss(.12, 1, e), near = mix(e, ss(0, 1, e), .5);
    return { x: mix(a.x, b.x, ss(0, .8, e)), y: mix(a.y, b.y, ss(0, .8, e)), z: mix(a.z, b.z, e), d: Math.exp(mix(Math.log(a.d), Math.log(b.d), near)), pitch: mix(a.pitch, b.pitch, down), bear: a.bear + turn * (((b.bear - a.bear) % 360 + 540) % 360 - 180), fov: mix(a.fov, b.fov, ss(.2, 1, e)) };
  }
  const eye = (L, B, S, back) => { const h = at(L.view, S + 5), side = 1.7; return { x: B.x - Math.sin(h) * back - Math.cos(h) * side, y: B.y - Math.cos(h) * back + Math.sin(h) * side }; };
  // At the height of the road, behind the bus and on the kerb side of it.
  function road(S) {
    const L = V.L, wide = V.wide, back = V.back, B = spot(L, S), { x: ex, y: ey } = eye(L, B, S, back), F = spot(L, S + 34), a = Math.atan2(B.x - ex, B.y - ey), on = wrap(Math.atan2(F.x - ex, F.y - ey) - a), dir = a + soft(on * .8, (wide ? 13 : 5) * D2R) * (1 - ss(1.4, 3, Math.abs(on))) - (wide ? 3 : 2) * D2R, p = PITCH * D2R;
    return { x: ex + Math.sin(dir) * Math.sin(p) * LOOK_D, y: ey + Math.cos(dir) * Math.sin(p) * LOOK_D, z: EYE_Z - Math.cos(p) * LOOK_D, d: LOOK_D, pitch: PITCH, bear: dir / D2R, fov: V.fov };
  }

  // Movement between the two views: starts and stops softly, and can be turned round on the way.
  function go(to, T) { const m = V.m, c = sample(m, V.clk - m.t0); V.m = { from: c[0], v: c[1], a: c[2], to, t0: V.clk, T: Math.max(.001, T) }; }
  function sample(m, t) {   // smoothest curve from where it is, with the speed it has, to standing still at `to`
    const T = m.T, u = clamp(t / T, 0, 1), d = m.to - m.from, v = m.v * T, a = m.a * T * T, A = 10 * d - 6 * v - 1.5 * a, B = -15 * d + 8 * v + 1.5 * a, C = 6 * d - 3 * v - .5 * a;
    return [m.from + u * (v + u * (.5 * a + u * (A + u * (B + u * C)))), (v + u * (a + u * (3 * A + u * (4 * B + u * 5 * C)))) / T, (a + u * (6 * A + u * (12 * B + u * 20 * C))) / T / T];
  }

  const follow = () => { const b = (LB.ride ? [LB.ride.bus, ...LB.buses] : LB.buses).find((x) => x.id === LB.follow); return b && b.pos ? b : null; };
  const wayOf = (b) => b.isRide ? LB.ride.sVis : (V.P.stops.find((x) => x.code === b.stop) || V.P.stops[V.P.from]).s - b.sVis;

  const NONE = { top: 0, bottom: 0, left: 0, right: 0 };
  async function open(b) {
    if (V) { if (V.leaving && !V.other && LB.follow) { V.leaving = false; go(1, calm.matches ? 0 : 1.8); } return; }
    const P = b.isRide ? LB.ride.path : await ridePath(b.svc, b.stop || LB.stop).catch(() => null);
    if (V || LB.follow !== b.id || S.view !== "arrivals" || !_arrMap?._gl?.getContainer().getBoundingClientRect().height) return;   // gone to another tab meanwhile
    if (!P?.road) { toast("The road for this bus is still being worked out. Try again in a moment"); return; }
    gl = _arrMap._gl; const L = lineOf(P);
    V = { P, L, m: { from: 0, to: 0, v: 0, a: 0, t0: 0, T: .001 }, clk: 0, id: b.id, off: 0, stops: new Map(), maxPitch: gl.getMaxPitch(), pad: gl.getPadding(), zoom: clamp(gl.getZoom(), 18.4, 18.97), baseV: { x: 0, y: 0 }, v: 0, at: 0 };
    V.S = V.S0 = V.scanAt = wayOf(b); look(L, V.S); L.lat.set(L.latT); L.kerb.set(L.kerbT); L.up.set(L.upT);
    size(); V.fov = V.fovT; V.base = view0(b); rest(read(), V.base, 2.2, gl.getZoom() - V.zoom);
    gl.setMaxPitch(89); gl.setCenterClampedToGround(false); _arrMap._el.classList.add("sg-street");
    for (const n of ["easeTo", "flyTo", "jumpTo"]) { const was = gl[n]; gl[n] = (o, e) => asked(o, e) ? gl : was.call(gl, o, e); }
    LB.street = api; V.leaves = _arrMap._leaves = leaves(); labels(true); sky(true); addEventListener("sgcity", fresh); addEventListener("resize", size); gl.on("resize", size); gl.on("style.load", restyle);
    go(1, calm.matches ? 0 : 2.6);
  }
  function size() { const r = gl.getContainer().getBoundingClientRect(); if (!r.height) return; /* another tab is open */ V.h = r.height; V.wide = r.width > r.height; V.fovT = V.wide ? 44 : 62; V.padAt = 0; }
  const fresh = (e) => { if (V && e.detail === gl) V.scanAt = -1e9; };
  // The view it starts from is not where it should be: make up for that over T seconds.
  function rest(from, to, T, zoom = 0) { V.rest = { x: from.x - to.x, y: from.y - to.y, d: Math.log(from.d / to.d), pitch: from.pitch - to.pitch, bear: ((from.bear - to.bear) % 360 + 540) % 360 - 180, zoom, t0: V.clk, T: calm.matches ? .001 : T }; }
  // The app moves the map somewhere else (another stop, your location, 2D): go up and to that place in one movement.
  function asked(o, e) {
    if (!V || V.own || o?.noMoveStart || e?.originalEvent) return false;
    const c = o.center && maplibregl.LngLat.convert(o.center), p = c && local(maplibregl.MercatorCoordinate.fromLngLat(c)), zoom = o.zoom ?? V.zoom, was = V.now0 || V.base;
    V.dest = { x: p ? p.x : was.x, y: p ? p.y : was.y, z: 0, d: pxOf(BASE_FOV) / perM(zoom, LB.ref.lat), pitch: o.pitch == null || o.pitch > 70 ? SG_PITCH : o.pitch, bear: o.bearing ?? was.bear, fov: BASE_FOV }; V.destZ = zoom; V.destPad = { ...NONE, ...o.padding }; V.destAt = V.clk;
    LiveBuses.stopFollow(); leave(); return true;
  }
  // Following starts again (the same bus, or another one) while the camera is still on its way.
  function again(b) { if (!V) return; const n = view0(b); V.dest = null; rest(V.now0 || V.base, n, .9); V.base = n; if (b.id !== V.id) { V.other = true; leave(); } }

  // Today's follow camera, as a view.
  function view0(b) { const q = followPose(b), p = q.at; return { x: p.x, y: p.y, z: 0, d: pxOf(BASE_FOV) / perM(q.zoom, LB.ref.lat), pitch: q.pitch, bear: q.bear, fov: BASE_FOV }; }

  // Every frame while it is open. (V.clk: the clock of the flight; a slow frame holds it up instead of making it jump.)
  function frame(now) {
    const t = performance.now(), dt = clamp((now - (V.now || now)) / 1000, 0, .1), long = V.t && t - V.t > 1200; V.now = now; V.clk += Math.min(dt, .05); V.t = t;
    let b = follow(); if (b && b.leaving && !b.isRide) LiveBuses.startRide(b);   // it has picked you up
    if (!City3D.active(gl)) leave();
    if (b) {
      if (b.id !== V.id && !V.other) { V.id = b.id; if (b.isRide && Math.abs(LB.ride.path.len - V.L.len) > .5) { V.P = LB.ride.path; V.L = lineOf(V.P); V.scanAt = -1e9; V.near = null; } }
      V.base = view0(b); if (!V.other) V.type = b.type;
    }
    if (b && !V.other) {
      // The place on the route. If it jumps (another path, a position far off), the drawn bus makes up for it.
      const S = wayOf(b), step = S - V.S0, was = V.S; V.S0 = S; if (long) V.off = V.offV = 0; else if (Math.abs(step) > Math.max(4, 40 * dt)) V.off -= step;
      if (V.off) { const w = 1.5, a = -w * w * V.off - 2 * w * (V.offV || 0); V.offV = (V.offV || 0) + a * dt; V.off += V.offV * dt; if (Math.abs(V.off) < .01) V.off = 0; }
      V.S = S + V.off; if (dt && !long) V.v = mix(V.v, (V.S - was) / dt, .2); V.baseV = { x: Math.sin(b.pos.heading) * V.v, y: Math.cos(b.pos.heading) * V.v }; V.freeT = 0;
    } else { V.freeT = (V.freeT || 0) + dt; V.S += V.v * Math.exp(-V.freeT / .5) * dt; if (!b && !V.leaving && !LB.rideStarting && V.freeT > 3) LiveBuses.stopFollow(); }   // let go of: roll out softly; the bus is gone for good: back up
    if (Math.abs(V.S - V.scanAt) > 180) { V.scanAt = V.S; look(V.L, V.S); }
    ease(dt);
    const e = V.e = clamp(sample(V.m, V.clk - V.m.t0)[0], 0, 1), R = V.rest, k = R ? 1 - ss(0, R.T, V.clk - R.t0) : 0; if (R && !k) V.rest = null;
    if (V.leaving && !k && V.clk > V.m.t0 + V.m.T && (!V.dest || V.clk > V.destAt + 1)) { done(); return; }
    let a = V.base; const g = b ? 0 : .5 * (1 - Math.exp(-V.freeT / .5)); a = { ...a, x: a.x + V.baseV.x * g, y: a.y + V.baseV.y * g }; let z = V.zoom;
    if (k) { a.x += R.x * k; a.y += R.y * k; a.d *= Math.exp(R.d * k); a.pitch += R.pitch * k; a.bear += R.bear * k; z += R.zoom * k; }
    if (V.dest) { const q = ss(0, 1, V.clk - V.destAt), D = V.dest; a = { x: mix(a.x, D.x, q), y: mix(a.y, D.y, q), z: 0, d: Math.exp(mix(Math.log(a.d), Math.log(D.d), q)), pitch: mix(a.pitch, D.pitch, q), bear: a.bear + (((D.bear - a.bear) % 360 + 540) % 360 - 180) * q, fov: BASE_FOV }; z = mix(z, V.destZ, q); }
    V.now0 = a; V.lift = at(V.L.up, V.S) * .56; V.at = e * (1 - V.lift);
    show(between(a, road(V.S), V.at), mix(z, V.zoom, e));
    const L = V.leaves; L.k = ss(.35, .8, V.at); L.eye = V.eye; L.high = ss(4.5, 9, V.eye.z) * ss(0, .15, V.at);
    stops();
  }
  function ease(dt) {
    const L = V.L, i0 = clamp(Math.floor((V.S - 60 + PAD) / STEP), 0, L.n - 1), i1 = clamp(Math.floor((V.S + 220 + PAD) / STEP), 0, L.n - 1), k = 1 - Math.exp(-dt / .7);
    for (let i = i0; i <= i1; i++) { L.lat[i] += (L.latT[i] - L.lat[i]) * k; L.kerb[i] += (L.kerbT[i] - L.kerb[i]) * k; L.up[i] += (L.upT[i] - L.up[i]) * k; }
    if (V.t - V.padAt > 500 || !LB.follow) { V.padT = V.destPad && V.dest ? V.destPad : LB.follow ? followPadding() : NONE; V.padAt = V.t; }
    const p = {}; for (const s of ["top", "bottom", "left", "right"]) { const w = V.padT[s] || 0, h = V.pad[s] || 0; p[s] = Math.abs(w - h) < .5 ? w : mix(h, w, 1 - Math.exp(-dt / .25)); } V.pad = p;
    V.fov = Math.abs(V.fovT - V.fov) < .02 ? V.fovT : mix(V.fov, V.fovT, 1 - Math.exp(-dt / .3));
    const back = V.type === "BD" ? 24 : 18.5; V.back = V.back ? mix(V.back, back, 1 - Math.exp(-dt / .7)) : back;
  }

  // Back up, and when it is there everything as it was.
  function leave() { if (!V || V.leaving) return; V.leaving = true; go(0, calm.matches ? 0 : 1.7); }
  function done() {
    const v = V, a = v.dest || v.now0; V.pad = v.padT; show({ ...a, fov: BASE_FOV }, v.dest ? v.destZ : v.zoom);
    for (const n of ["easeTo", "flyTo", "jumpTo"]) delete gl[n];
    removeEventListener("sgcity", fresh); removeEventListener("resize", size); gl.off("resize", size); gl.off("style.load", restyle);
    labels(false); sky(false); for (const o of v.stops.values()) drop(o); v.mats?.forEach((m) => m.dispose()); pieces.clear(); _arrMap._leaves = null;
    gl.setMaxPitch(v.maxPitch); gl.setCenterClampedToGround(true); _arrMap._el.classList.remove("sg-street"); LB.street = V = null; LB.followBear = gl.getBearing(); LB.followAt = null;
  }

  // ── The map around it ──
  // Names on the map belong to the view from above: off. (Not faded: placing them would cost half the frames of the flight, and most of every frame down here.)
  function labels(on) {
    if (on) { V.names = gl.getStyle().layers.filter((l) => l.type === "symbol" && l.layout?.visibility !== "none").map((l) => l.id); for (const id of V.names) gl.setLayoutProperty(id, "visibility", "none"); }
    else for (const id of V.names || []) if (gl.getLayer(id)) gl.setLayoutProperty(id, "visibility", "visible");
  }
  function restyle() { setTimeout(() => { if (V && gl.getLayer("sg-city")) { labels(true); sky(true); } }); }   // the theme changed: a new map style
  // Above the horizon the map draws nothing: the sky of this hour, from sky.js. Its lowest edge is the haze the 3D city fades into.
  const SKY_V = `#version 300 es
  layout(location=0) in vec2 p; layout(location=1) in vec3 r; out vec3 vR; void main() { vR = r; gl_Position = vec4(p, 0., 1.); }`;
  const SKY_F = `#version 300 es
  precision highp float; in vec3 vR; uniform vec3 uFog, uH, uZ, uGlow; uniform vec2 uAz; uniform float uN; out vec4 o;
  float hash(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
  void main() { vec3 r = normalize(vR); float a = smoothstep(-.006, -.0005, r.z); if (a <= 0.) discard; float h = max(r.z, 0.), w = max(dot(r.xy, uAz) / max(length(r.xy), .0001), 0.); w *= w;
    vec3 c = mix(mix(uH, uZ, pow(min(1., h * 1.25), .6)), mix(vec3(.15, .17, .25), vec3(.05, .07, .13), min(1., h * 1.6)), uN); c = mix(uFog, c, smoothstep(0., .13, h)) + uGlow * w * (1. - h * .8);
    c += (hash(gl_FragCoord.xy) - .5) / 255.; o = vec4(c, 1.) * a; }`;
  function sky(on) {
    if (gl.getLayer("sg-street-sky")) gl.removeLayer("sg-street-sky"); if (!on) return; let P = null, vb = null, va = null, u = null; const T = LB.three.THREE, M = new T.Matrix4(), q = new T.Vector4(), d = new Float32Array(20);
    gl.addLayer({ id: "sg-street-sky", type: "custom", renderingMode: "2d",
      onAdd(_, g) { P = g.createProgram(); for (const [k, t] of [[g.VERTEX_SHADER, SKY_V], [g.FRAGMENT_SHADER, SKY_F]]) { const h = g.createShader(k); g.shaderSource(h, t); g.compileShader(h); g.attachShader(P, h); } g.linkProgram(P); u = {}; for (const n of ["uFog", "uH", "uZ", "uGlow", "uAz", "uN"]) u[n] = g.getUniformLocation(P, n);
        vb = g.createBuffer(); g.bindVertexArray(va = g.createVertexArray()); g.bindBuffer(g.ARRAY_BUFFER, vb); g.bufferData(g.ARRAY_BUFFER, 80, g.DYNAMIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 20, 0); g.enableVertexAttribArray(1); g.vertexAttribPointer(1, 3, g.FLOAT, false, 20, 8); g.bindVertexArray(null); },
      onRemove(_, g) { g.deleteProgram(P); g.deleteBuffer(vb); g.deleteVertexArray(va); },
      render(g, args) {
        if (!V?.eye || V.at < .3) return; const o = maplibregl.MercatorCoordinate.fromLngLat([LB.ref.lng, LB.ref.lat], 0), k = o.meterInMercatorCoordinateUnits(), e = V.eye, S = SgSky.view();
        M.fromArray(args?.defaultProjectionData?.mainMatrix || args).multiply(new T.Matrix4().makeTranslation(o.x + e.x * k, o.y - e.y * k, e.z * k)).multiply(new T.Matrix4().makeScale(k, -k, k)).invert();   // seen from the camera, in metres
        for (let i = 0; i < 4; i++) { const x = i & 1 ? 1 : -1, y = i & 2 ? 1 : -1; q.set(x, y, .5, 1).applyMatrix4(M); d.set([x, y, q.x / q.w, q.y / q.w, q.z / q.w], i * 5); }
        g.useProgram(P); g.uniform3fv(u.uFog, S.fog); g.uniform3fv(u.uH, S.h); g.uniform3fv(u.uZ, S.z); g.uniform3fv(u.uGlow, S.glow); g.uniform2f(u.uAz, S.az[0], S.az[1]); g.uniform1f(u.uN, S.night);
        g.bindVertexArray(va); g.bindBuffer(g.ARRAY_BUFFER, vb); g.bufferSubData(g.ARRAY_BUFFER, 0, d); g.disable(g.DEPTH_TEST); g.depthMask(false); g.disable(g.STENCIL_TEST); g.disable(g.CULL_FACE); g.enable(g.BLEND); g.blendEquation(g.FUNC_ADD); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.bindVertexArray(null);
      } }, "sg-city");
  }

  // ── Leaves ──
  // From above a tree is a simple shape. Down here the ones nearby get twigs of
  // leaves all over that shape; trees.js puts them on (glm._leaves).
  const rng = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let leafSet = null;
  function leaves() {
    const { THREE, K } = LB.three; if (leafSet) return leafSet; const rnd = rng(7);
    // four twigs in one picture
    const N = 512, cv = document.createElement("canvas"); cv.width = cv.height = N; const x = cv.getContext("2d");
    for (let c = 0; c < 4; c++) { const ox = (c & 1) * 256 + 128, oy = (c >> 1) * 256 + 128; for (let i = 0; i < 190; i++) { const q = i / 190, a = rnd() * 6.283, d = 104 * Math.sqrt(rnd()) * (1.04 - .35 * q), l = 13 + 9 * rnd(), g = Math.round(110 + 120 * q * (.6 + .4 * rnd())); x.save(); x.translate(ox + Math.cos(a) * d, oy + Math.sin(a) * d * .82); x.rotate(a + (rnd() - .5) * 1.9); x.fillStyle = `rgb(${g + 8},${g + 12},${g - 14})`; x.beginPath(); x.ellipse(0, 0, l, l * .40, 0, 0, 6.283); x.fill(); x.restore(); } }
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
    const geo = [230, 190, 170].map((n, t) => {
      const g = K.geo["tree" + t], P = g.attributes.position.array, kind = g.attributes.aKind.array, I = g.index.array, tri = []; let sum = 0; const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), mid = new THREE.Vector3(); let m = 0;
      for (let i = 0; i < I.length; i += 3) { if (kind[I[i] * 4] < .5) continue; A.fromArray(P, I[i] * 3); B.fromArray(P, I[i + 1] * 3); C.fromArray(P, I[i + 2] * 3); mid.add(A).add(B).add(C); m += 3; sum += B.sub(A).cross(C.sub(A)).length(); tri.push([sum, I[i], I[i + 1], I[i + 2]]); }
      mid.divideScalar(m); let z0 = 99, z1 = 0; for (const q of tri) for (const v of q.slice(1)) { z0 = Math.min(z0, P[v * 3 + 2]); z1 = Math.max(z1, P[v * 3 + 2]); }
      const pos = [], cen = [], nrm = [], uv = [], idx = [], o = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), p = new THREE.Vector3();
      for (let i = 0; i < n; i++) {
        const at = (i + rnd()) / n * sum, q = tri.find((v) => v[0] >= at) || tri[0]; let a = rnd(), b = rnd(); if (a + b > 1) { a = 1 - a; b = 1 - b; } for (const [j, k] of [[A, 1], [B, 2], [C, 3]]) j.fromArray(P, q[k] * 3); p.copy(A).addScaledVector(B.sub(A), a).addScaledVector(C.sub(A), b);
        o.copy(p).sub(mid); o.z *= 1.5; o.normalize(); const size = (t === 0 ? 1.05 : .85) * (.75 + .5 * rnd()); p.addScaledVector(o, .12);
        // facing outwards, tilted at random
        w.set(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(1.5).add(o).normalize(); u.set(rnd() - .5, rnd() - .5, rnd() - .5).cross(w).normalize(); const v = w.clone().cross(u), c = Math.floor(rnd() * 4), k = pos.length / 3, low = (p.z - z0) / (z1 - z0);
        for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(u.x * e * size + v.x * f * size, u.y * e * size + v.y * f * size, u.z * e * size + v.z * f * size); cen.push(p.x, p.y, p.z, .45 + .55 * low); nrm.push(o.x, o.y, o.z); uv.push(((c & 1) + (e + 1) / 2) / 2, ((c >> 1) + (f + 1) / 2) / 2); }
        idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
      }
      const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute("aCen", new THREE.Float32BufferAttribute(cen, 4)); q.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); return q;
    });
    const make = (u) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...u, uTex: { value: tex } },
      vertexShader: `attribute vec4 aCen; uniform vec4 uCam; uniform float uLeaf, uOnly; varying vec3 vC, vN; varying vec2 vU; varying float vA;
        void main() { vN = normalize(mat3(instanceMatrix) * normal); vC = instanceColor; vA = aCen.w; vU = uv; vec4 w = modelMatrix * instanceMatrix * vec4((aCen.xyz + position * uLeaf) * mix(1., 1. - smoothstep(39.1, 46., distance((modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xy, uCam.xy)), uOnly), 1.);   // further away the city's own trees stand there
          vec3 t = (modelMatrix * instanceMatrix * vec4(0., 0., 6., 1.)).xyz; w.z *= mix(1., smoothstep(9., 24., distance(t, uCam.xyz)), uCam.w); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `precision highp float; uniform sampler2D uTex; uniform float uNight; uniform vec3 uSun, uAmb, uSunC; varying vec3 vC, vN; varying vec2 vU; varying float vA;
        void main() { vec4 t = texture2D(uTex, vU); vec2 q = fwidth(vU) * 512.; if (t.a * (1. + .22 * log2(max(1., max(q.x, q.y)))) < .5) discard; vec3 n = normalize(vN), c = vC * (t.rgb / max(t.a, .01)) * 1.75; float d = clamp(dot(n, uSun) * .62 + .38, 0., 1.), h = n.z * .5 + .5;
          vec3 day = mix(vec3(.46, .50, .55), vec3(.80, .84, .86), h) * vA * uAmb + vec3(.62, .58, .42) * uSunC * d * d * smoothstep(.35, .8, vA), nt = mix(vec3(.42, .42, .46), vec3(.74, .80, .92), h) * vA, dim = mix(vec3(dot(c, vec3(.35, .5, .15))), c, .68) * .66;
          gl_FragColor = vec4(mix(c * day, dim * nt, uNight), 1.); }` });
    return leafSet = { geo, make, k: 0, high: 0, eye: { x: 0, y: 0, z: 0 } };
  }

  // ── Bus stops ahead ──
  // A pole with our own sign, larger than a real one so the name can be read
  // in time, and the shelter behind it where there is room.
  let post = null;
  function postGeo(THREE) {
    if (post) return post; const pos = [], nrm = [], col = [], kind = [];
    const add = (g, c, k) => { const q = g.index ? g.toNonIndexed() : g, a = q.attributes.position.array, n = q.attributes.normal.array; for (let i = 0; i < a.length; i += 3) { pos.push(a[i], a[i + 1], a[i + 2]); nrm.push(n[i], n[i + 1], n[i + 2]); const low = a[i + 2] < .1 ? .7 : 1; col.push(c >> 16, c >> 8 & 255, c & 255, 255 * low); kind.push(k, 0, 0, 0); } };
    const pole = new THREE.CylinderGeometry(.055, .055, 3.95, 14); pole.rotateX(Math.PI / 2); pole.translate(0, 0, 1.975); add(pole, 0x5c656d, 8);
    const foot = new THREE.CylinderGeometry(.13, .16, .12, 18); foot.rotateX(Math.PI / 2); foot.translate(0, 0, .06); add(foot, 0x4b5359, 8);
    const box = (x, y, z, w, l, h, c, k) => { const b = new THREE.BoxGeometry(w, l, h); b.translate(x, y, z); add(b, c, k); };
    box(-.075, 0, 3.5, .05, .94, .94, 0x174f2a, 1); box(0, 1.24, 2.2, .06, 2.24, 1.2, 0x3a4248, 1); for (const z of [1.86, 2.54]) box(0, .1, z, .05, .2, .05, 0x5c656d, 8);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute("aCol", new THREE.BufferAttribute(new Uint8Array(col), 4, true)); g.setAttribute("aKind", new THREE.BufferAttribute(new Uint8Array(kind), 4, false));
    return post = g;
  }
  function paint(st) {
    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 1024; const x = cv.getContext("2d"), F = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", box = (a, b, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
    // name board: 1024 x 549, below it the square plate for the top of the pole
    box(0, 0, 1024, 549, 34, "#fbfbf8"); box(0, 0, 1024, 150, [34, 34, 0, 0], "#1f6f3a"); x.textBaseline = "alphabetic"; x.fillStyle = "#fff"; x.font = `800 112px ${F}`; x.fillText(st.code, 44, 115);
    x.fillStyle = "#15191c"; const max = 1024 - 88; let size = 168, lines; const words = st.name.split(/\s+/);
    for (; ; size -= 6) { x.font = `800 ${size}px ${F}`; lines = [""]; for (const w of words) { const t = lines[lines.length - 1]; if (t && x.measureText(t + " " + w).width > max) lines.push(w); else lines[lines.length - 1] = t ? t + " " + w : w; } if (size <= 84 || (lines.length <= 2 && lines.every((t) => x.measureText(t).width <= max))) break; }
    lines = lines.slice(0, 2); const step = size * 1.06, top = 150 + (399 - step * lines.length) / 2; lines.forEach((t, i) => x.fillText(t, 44, top + step * i + size * .86, max));
    // a bus from the front, drawn for this app
    const o = 600, c = 212; box(0, o, 424, 424, 60, "#1f6f3a"); box(14, o + 14, 396, 396, 48, "#fff"); box(26, o + 26, 372, 372, 38, "#1f6f3a");
    box(c - 104, o + 86, 208, 236, 34, "#fff"); box(c - 84, o + 132, 168, 88, 12, "#1f6f3a"); box(c - 56, o + 102, 112, 16, 8, "#1f6f3a"); box(c - 84, o + 254, 36, 26, 13, "#1f6f3a"); box(c + 48, o + 254, 36, 26, 13, "#1f6f3a"); box(c - 88, o + 312, 38, 34, 9, "#fff"); box(c + 50, o + 312, 38, 34, 9, "#fff"); box(c - 130, o + 148, 16, 58, 8, "#fff"); box(c + 114, o + 148, 16, 58, 8, "#fff");
    return cv;
  }
  function make(st) {
    const { THREE, K, scene } = LB.three; V.mats ||= K.solid(THREE); const g = new THREE.Group(), m = new THREE.Mesh(postGeo(THREE), V.mats[0]), tex = new THREE.CanvasTexture(paint(st)), face = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }); tex.anisotropy = 8;
    const plate = (w, h, y, z, u0, v0, u1, v1, px) => { const p = new THREE.PlaneGeometry(w, h), uv = p.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, mix(u0, u1, uv.getX(i)), mix(v1, v0, uv.getY(i))); p.rotateX(Math.PI / 2); p.rotateZ(-Math.PI / 2); const q = new THREE.Mesh(p, face); q.position.set(px, y, z); q.frustumCulled = false; g.add(q); };
    plate(2.3, 2.3 * 549 / 1024, 1.24, 2.2, 0, 1, 1, 1 - 549 / 1024, -.034); plate(1, 1, 0, 3.5, 0, 1 - 600 / 1024, 424 / 1024, 0, -.104);   // in front of the pole
    m.frustumCulled = false; g.add(m); g.visible = false; scene.add(g); const o = { st, g, face, tex, hut: null };
    if (st.code !== LB.stopFor) { const h = o.hut = new THREE.Mesh(K.geo.stop, V.mats); h.frustumCulled = false; scene.add(h); }
    return o;
  }
  function drop(o) { const s = LB.three.scene; s.remove(o.g); if (o.hut) s.remove(o.hut); o.tex.dispose(); o.face.dispose(); o.g.children.forEach((c) => { if (c.geometry.type === "PlaneGeometry") c.geometry.dispose(); }); }
  // The place of a thing beside the road, `off` metres from the kerb.
  function beside(s, off) { const L = V.L, h = at(L.head, s), l = at(L.kerbT, s) + off; return { x: at(L.x, s) - Math.cos(h) * l, y: at(L.y, s) + Math.sin(h) * l, r: Math.PI / 2 - h }; }
  function stops() {
    const vis = ss(.12, .55, V.e), S = V.S, night = SgSky.view().night;
    if (!V.near || Math.abs(V.nearAt - S) > 10 || V.nearFor !== LB.stopFor) { V.nearAt = S; V.nearFor = LB.stopFor; V.near = V.P.stops.filter((x) => x.s > S - 40 && x.s < S + AHEAD); }
    for (const [k, o] of V.stops) if (!V.near.includes(k) || !o.hut !== (k.code === LB.stopFor)) { drop(o); V.stops.delete(k); }
    if (V.at < .02) return;
    for (const st of V.near) { if (!V.stops.has(st)) { V.stops.set(st, make(st)); break; } }   // one a frame
    for (const [st, o] of V.stops) {
      const p = beside(st.s - 3, .5), q = beside(st.s + 5.2, .25); o.g.position.set(p.x, p.y, 0); o.g.rotation.z = p.r; o.g.visible = vis > 0; o.face.opacity = vis; o.face.color.setScalar(mix(1, .84, night)); o.q = q;
      if (o.hut) { o.hut.position.set(q.x, q.y, 0); o.hut.rotation.z = q.r; o.hut.visible = vis > 0; }
    }
    if (V.mats) { V.mats[0].uniforms.uAlpha.value = vis; V.mats[0].transparent = vis < 1; }
  }
  // The shelter at the stop you opened is there already: it shrinks to its real size and moves to the kerb.
  function shelter(g) { if (!V) return; for (const [st, o] of V.stops) if (st.code === LB.stopFor && o.q) { const e = ss(.05, .75, V.at); g.position.set(mix(g.position.x, o.q.x, e), mix(g.position.y, o.q.y, e), 0); g.rotation.z += wrap(o.q.r - g.rotation.z) * e; g.scale.setScalar(mix(g.scale.x, 1, e)); } }

  // ── For live-buses.js ──
  // Where the bus stands: in its lane, turned the way the road goes.
  function stance(b, own, bend) {
    if (b.id !== V.id) { const e = ss(.05, .75, V.at) * 2.8; return { ...own, x: own.x - Math.cos(own.heading) * e, y: own.y + Math.sin(own.heading) * e }; }   // other buses: on their side of the road
    const e = ss(.05, .75, V.at), L = V.L, p = spot(L, V.S), h = p.h, o = { x: mix(own.x, p.x, e), y: mix(own.y, p.y, e), heading: own.heading + wrap(h - own.heading) * e, steer: mix(own.steer || 0, clamp((h - at(L.head, V.S + 5)) * 1.2, -.6, .6), e) };
    if (bend) { o.bend = mix(own.bend || 0, clamp(h - at(L.head, V.S - 9), -.75, .75), e); }
    return o;
  }
  // Another bus that would stand in the camera or in this one is not drawn there.
  function fade(b) { if (!V?.eye || b.id === V.id || !b.pos) return 1; const e = ss(.3, .8, V.at), d = Math.hypot(b.pos.x - V.eye.x, b.pos.y - V.eye.y), o = follow(), q = o ? Math.hypot(b.pos.x - o.pos.x, b.pos.y - o.pos.y) : 99; return mix(1, ss(9, 16, d) * ss(11, 17, q), e); }
  const api = window.StreetLevel = { open, leave, again, frame, stance, shelter, fade, focus: () => V.at < .6, get on() { return !!V && !V.leaving; }, get e() { return V ? V.at : 0; }, scale: (k) => V ? Math.exp(mix(Math.log(k), 0, ss(.05, .8, V.at))) : k, get _v() { return V; }, _road: road };
})();
