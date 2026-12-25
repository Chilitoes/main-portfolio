/* Kerbside — live 3D buses on the Bus map.

   When a stop is open, every bus coming to it within ~30 min is drawn on the
   map: a 3D Singapore bus (single-decker, double-decker or bendy, as LTA
   reports the bus type) driving along its route towards the stop, with a
   chip showing the service and ETA. A timeline strip in the stop sheet lays
   the same buses out by arrival time; tap one to fly to it.

   Where a bus is
   --------------
   Each service's route is reduced to a path of its stops leading up to this
   one (straight lines stop to stop). A bus's place on that path, in metres
   before the stop, comes from its live LTA GPS position (projected onto the
   path) or, when LTA has none, from its ETA × a typical bus speed. Between
   the 30 s refreshes the bus keeps moving at the speed that gets it to the
   stop on time (dead reckoning), and fresh positions are blended in over a
   couple of seconds instead of jumping.

   Drawing
   -------
   The models are made in Blender (models3d.bin, read and shaded by
   kerbside-3d.js): wheels that roll and steer, doors that open at stops,
   indicators, brake lights, and a lit inside in dark mode. If that file can't
   be loaded, simple box models built here take over (also with ?old3d=1).
   Everything is drawn in a MapLibre custom layer so they sit in the same 3D scene as the
   buildings. They're shown larger than life, scaled with zoom, or they'd be a
   few pixels long. If the map fell back to flat Leaflet (no WebGL), buses are
   flat HTML markers instead. Depends on app.js globals (S, SGL, GLMap,
   _arrMap, _arrMapP, _routeData, _routeDirFor, _loadStopsCache, esc, …). */

(() => {
  const THREE_URL = "https://unpkg.com/three@0.149.0/build/three.min.js";
  const THREE_SRI = "sha384-RRHfJ6w1mTlKUBMYT/hvnRiOzEB/vyRV3DrQOseb6oYfvaZSfdd0byS4bHps0k2R";
  const MAX_ETA = 30 * 60;      // show buses due within 30 min
  const PER_SVC = 2;            // at most this many buses per service
  const EST_SPEED = 6;          // m/s, for buses with no GPS (≈ 22 km/h incl. stops)
  const FPS = 30;

  let threeP = null;
  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    threeP ||= new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = THREE_URL; s.integrity = THREE_SRI; s.crossOrigin = "anonymous";
      s.onload = () => res(window.THREE);
      s.onerror = () => { threeP = null; rej(new Error("three.js failed to load")); };
      document.head.appendChild(s);
    });
    return threeP;
  }

  // ── Local flat coordinates (metres east / north of the stop) ──
  const R = 6371000, RAD = Math.PI / 180;
  const toXY = (lat, lng, ref) => [(lng - ref.lng) * RAD * R * Math.cos(ref.lat * RAD), (lat - ref.lat) * RAD * R];
  const fromXY = (x, y, ref) => ({ lat: ref.lat + y / (RAD * R), lng: ref.lng + x / (RAD * R * Math.cos(ref.lat * RAD)) });

  let _llMap = null, _llSrc = null;
  function stopLL(code) {
    const arr = _loadStopsCache();
    if (arr !== _llSrc) { _llSrc = arr; _llMap = new Map(arr.map((s) => [s.bus_stop_code, s])); }
    const s = _llMap.get(code);
    return s && s.latitude != null ? { lat: s.latitude, lng: s.longitude } : null;
  }

  // Road shape of a service (server-side, from OSRM; see route_shapes.py).
  // null while the server is still preparing it — asked again after 25 s.
  const shapeCache = new Map();   // svc → { data, at }
  async function shapeFor(svc) {
    const c = shapeCache.get(svc);
    if (c && (c.data || Date.now() - c.at < 25000)) return c.data;
    let data = null;
    try { const r = await api(`/api/routes/${encodeURIComponent(svc)}/shape`); data = r.pending ? null : r; } catch { /* older backend */ }
    shapeCache.set(svc, { data, at: Date.now() });
    return data;
  }

  // Path leading to `stop` on service `svc`, from the stop backwards:
  // pts[0] = the stop, cum[k] = metres along the road to pts[k]. Follows the
  // roads when the server has the route's shape; until then, straight lines
  // between stops (`road: false`, rebuilt on a later refresh).
  const pathCache = new Map();
  function pathFor(svc, stop, ref) {
    const key = `${svc}|${stop}`;
    const hit = pathCache.get(key);
    if (hit && !(hit.road === false && Date.now() - hit.at > 25000)) return hit.p;
    const p = Promise.all([_routeData(svc), shapeFor(svc)]).then(([data, shape]) => {
      const { d, i } = _routeDirFor(data, stop);
      if (i < 1) return null;
      let lls = null, stopPts = null;   // stopPts: index in pts of each earlier stop
      const sh = shape?.directions?.find((x) => x.direction === d.direction);
      if (sh && sh.stop_index.length === d.stops.length && sh.stop_index[i] > 0) {
        lls = sh.coords.slice(0, sh.stop_index[i] + 1).reverse().map(([lat, lng]) => ({ lat, lng }));
        stopPts = sh.stop_index.slice(0, i).map((k) => sh.stop_index[i] - k);
      }
      const road = !!lls;
      if (!lls) {
        lls = d.stops.slice(0, i + 1).reverse().map((x) => stopLL(x.code)).filter(Boolean);
        stopPts = lls.map((_, k) => k).slice(1);
      }
      if (lls.length < 2) return null;
      const pts = lls.map((ll) => toXY(ll.lat, ll.lng, ref));
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      // Distances (m before our stop) of the stops the bus pauses at on the way.
      const stopsS = stopPts.filter((k) => k > 0 && k < cum.length).map((k) => cum[k]).sort((a, b) => a - b);
      const path = { pts, cum, len: cum[cum.length - 1], road, stopsS, startName: d.stops[0]?.name || "the interchange" };
      pathCache.set(key, { p: Promise.resolve(path), road, at: Date.now() });
      return path;
    }).catch(() => {
      // A failed download (network blip) mustn't hide this bus for good:
      // forget it so the next refresh tries again.
      pathCache.delete(key);
      return null;
    });
    pathCache.set(key, { p, road: null, at: Date.now() });
    return p;
  }

  // Position and heading (bearing, radians clockwise from north, direction of
  // travel = towards the stop) at `s` metres before the stop.
  function pointAt(p, s) {
    if (s < 0) {
      // Past our stop, but this path ends here: straight on (only ever a few
      // metres, for the front axle; see step() for buses that drive off).
      const a = p.pts[0], b = p.pts[1], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
      const ux = (a[0] - b[0]) / d, uy = (a[1] - b[1]) / d;
      return { x: a[0] - ux * s, y: a[1] - uy * s, heading: Math.atan2(ux, uy) };
    }
    s = Math.min(p.len, s);
    let k = 1;
    while (k < p.cum.length - 1 && p.cum[k] < s) k++;
    const a = p.pts[k - 1], b = p.pts[k], seg = p.cum[k] - p.cum[k - 1] || 1;
    const t = (s - p.cum[k - 1]) / seg;
    return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, heading: Math.atan2(a[0] - b[0], a[1] - b[1]) };
  }
  // Nearest point on the path to (x, y): returns { s, dist }. Many services
  // use the same road twice (out and back, or a loop): with `near` (metres
  // before the stop) the pass closest to it wins among those about as near.
  function project(p, x, y, near) {
    let best = { s: 0, dist: Infinity };
    if (near != null) {
      const all = [];
      for (let k = 1; k < p.pts.length; k++) {
        const a = p.pts[k - 1], b = p.pts[k], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L2));
        const dist = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t);
        if (dist < best.dist) best = { s: p.cum[k - 1] + (p.cum[k] - p.cum[k - 1]) * t, dist };
        if (dist < 400) all.push([p.cum[k - 1] + (p.cum[k] - p.cum[k - 1]) * t, dist]);
      }
      const lim = best.dist + 25;
      // The nearest point of each pass, not just any point within reach of it.
      let run = null; const passes = [];
      for (const [s, dist] of all) { if (dist > lim) { run = null; continue; } if (!run || s - run.last > 120) passes.push(run = { s, dist }); else if (dist < run.dist) { run.s = s; run.dist = dist; } run.last = s; }
      return passes.reduce((a, b) => (Math.abs(b.s - near) < Math.abs(a.s - near) ? b : a), passes[0] || best);
    }
    for (let k = 1; k < p.pts.length; k++) {
      const a = p.pts[k - 1], b = p.pts[k];
      const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L2));
      const px = a[0] + dx * t, py = a[1] + dy * t, dist = Math.hypot(x - px, y - py);
      if (dist < best.dist) best = { s: p.cum[k - 1] + (p.cum[k] - p.cum[k - 1]) * t, dist };
    }
    return best;
  }

  // ── State ──
  // One fixed origin for the whole app (central Singapore), so buses heading
  // to different stops share one coordinate frame and cached paths stay valid.
  const LB = { mode: null, stop: null, ref: { lat: 1.3521, lng: 103.8198 }, buses: [], layer: null, three: null,
               timer: null, sel: null, gen: 0, nearStops: [], nearTimer: null, gone: [] };
  let _uid = 0;

  // ── Motion ──
  // Each bus follows a little timetable: drive, stop DWELL s at every bus stop
  // between it and ours, drive on, arriving at our stop when LTA says. Its
  // driving speed is what fits the ETA once those stops are taken out.
  // What's drawn (b.sDisp) only ever moves forward: when a refresh puts the
  // bus behind where it's drawn, it waits at the next stop if one is close,
  // otherwise slows to a crawl (as if in traffic) until the timetable catches
  // up; when it puts it ahead, the bus speeds up a little to close the gap.
  // Buses without GPS are only placed once; later refreshes just re-time them.
  const DWELL = 5;              // seconds at each bus stop
  const PASSED_S = 20;          // arrival this long ago = it has left (LTA lists buses ~1 min after)
  const LEAVE_MS = 180000;      // after reaching the stop it drives on along its route this long (still tappable → "I'm on it")
  const LEAVE_FADE_MS = 8000;   // …fading out over the last few seconds
  const LEAVE_SPEED = 7;        // m/s past the stop (≈ ride pace incl. stops)
  const leaveFade = (b, now) => Math.max(0.05, Math.min(1, (leaveMs(b, now) - (now - b.leaving)) / LEAVE_FADE_MS));
  // Nothing left to drive (the last stop of the route): it is gone sooner.
  // The same when the way onwards isn't known. Once it is fading it goes for good.
  const leaveMs = (b, now) => {
    if (b.leaveFix) return b.leaveFix;
    const ms = !b.after ? 14000 : b.after.p.len - b.after.s0 < 30 ? 25000 : LEAVE_MS;
    if (now - b.leaving > ms - LEAVE_FADE_MS) b.leaveFix = ms;
    return ms;
  };
  const BACK_M = 450;           // drawn this much too far along: waiting for it to come true takes too long
  const AHEAD_FAR_M = 500;      // …and this far behind: catching up would look like flying
  const MOVE_MS = 450;          // fading out before, and in after, it is put somewhere else
  const START_M = 40;           // within this of the route's first stop = still at the interchange
  function plan(b) {
    const stops = (b.path.stopsS || []).filter((x) => x < b.s0 - 15).sort((x, y) => y - x);   // in the order it meets them
    // Still part-way through a stop when re-timed: finish that pause first.
    b.wait0 = b.dwellUntil > b.t0 ? (b.dwellUntil - b.t0) / 1000 : 0;
    // At the start of its route (still in the interchange / terminal, which
    // is where a bus that's many minutes away often is): it waits there and
    // leaves when a normal run gets it here on time, rather than crawling
    // out early to stretch the trip over the whole ETA.
    if (b.s0 >= b.path.len - START_M) {
      const run = b.s0 / EST_SPEED + DWELL * stops.length;
      b.wait0 = Math.max(b.wait0, b.eta - run);
    }
    const drive = Math.max(b.eta - b.wait0 - DWELL * stops.length, Math.min(b.eta * 0.5, b.eta - b.wait0), 10);
    b.v = Math.min(16, Math.max(1.5, b.s0 / drive));
    b.stopsAhead = stops;
  }
  // First guess for a bus with no GPS: how far out a bus driving at
  // EST_SPEED, stopping DWELL s at each stop, would be with `eta` s to go.
  function estimateS(p, eta) {
    let s = Math.min(p.len, Math.max(0, eta) * EST_SPEED);
    for (let k = 0; k < 3; k++) {
      const n = (p.stopsS || []).filter((x) => x < s).length;
      s = Math.min(p.len, Math.max(0, eta - DWELL * n) * EST_SPEED);
    }
    return s;
  }
  // Where the timetable has the bus `now` (metres before our stop).
  function sModel(b, now) {
    let t = (now - b.t0) / 1000 - (b.wait0 || 0), s = b.s0;
    if (t < 0) return s;
    for (const st of b.stopsAhead) {
      const dt = (s - st) / b.v;
      if (t <= dt) return s - b.v * t;
      t -= dt; s = st;
      if (t <= DWELL) return s;
      t -= DWELL;
    }
    return Math.max(0, s - b.v * t);
  }
  function step(b, now) {
    if (b.leaving) {
      // From wherever it is, on through the stop and along its route
      // (negative s = metres past our stop; see queue()).
      const dl = Math.min(0.25, Math.max(0, (now - (b.lastStep || now)) / 1000)); b.lastStep = now;
      // Its path ends at our stop. Until the rest of the route is in, it stays
      // at the stop: straight on would lead across the grass. (Asked for well
      // before it gets here, so normally there is nothing to wait for.)
      const least = b.after ? -(b.after.p.len - b.after.s0) : 0;
      b.sDisp = Math.max(least, (b.sDisp ?? 0) - Math.max(LEAVE_SPEED, Math.min(14, (b.sDisp ?? 0) / 2)) * dl);
      return;
    }
    const target = sModel(b, now);
    const dt = Math.min(0.25, (now - (b.lastStep || now)) / 1000);
    b.lastStep = now;
    if (b.sDisp == null) { b.sDisp = target; return; }
    const before = b.sDisp;
    // Far off (LTA's position was wrong, or it is another bus after all): no
    // drive can make that good. It fades out here and in again over there.
    if (b.moveTo == null && (target - b.sDisp > BACK_M || b.sDisp - target > AHEAD_FAR_M)) b.moveTo = now;
    if (target < b.sDisp) {
      // Ahead of what's drawn: drive towards it, a bit faster than cruise.
      // (more for a bigger gap, but never faster than a bus can go)
      b.sDisp = Math.max(target, b.sDisp - (LB.street ? 20 : Math.min(25, Math.max(1.6 * b.v, 10, (b.sDisp - target) / 3))) * dt);
    } else if (target > b.sDisp + 0.5) {
      // Behind what's drawn: never reverse. Roll up to a stop just ahead and
      // wait there; otherwise creep on at a quarter speed (like traffic) so
      // the gap closes gently instead of the bus freezing mid-road.
      const next = (b.path.stopsS || []).filter((x) => x < b.sDisp - 0.5).pop();
      if (next != null && b.sDisp - next < 40) b.sDisp = Math.max(next, b.sDisp - Math.max(0.6 * b.v, 3) * dt);
      else if (next == null || b.sDisp - next >= 40) b.sDisp = Math.max(next ?? 0, b.sDisp - 0.25 * b.v * dt);
    }
    // Just reached a stop: it's there for DWELL s (survives a re-time).
    if ((b.path.stopsS || []).some((x) => x <= before + 0.01 && x >= b.sDisp - 0.01 && x < before - 0.01 || (x === b.sDisp && before > x)))
      b.dwellUntil = now + DWELL * 1000;
  }

  // Buses due at `stop` (from its /api/arrivals response) as entries.
  function entriesFor(stop, data, now) {
    const out = [];
    for (const svc of data?.services || []) {
      (svc.buses || []).slice(0, PER_SVC).forEach((bus) => {
        // LTA time first, the same number the arrivals list shows big (the AI estimate is only a note there).
        const at = parseUTC(bus.api_arrival || bus.ai_arrival);
        const eta = at ? (at - now) / 1000 : null;
        if (eta == null || eta > MAX_ETA || eta < -90) return;
        out.push({ stop, svc: svc.service_no, bus, eta });
      });
    }
    return out;
  }

  // Stop mode: the buses coming to the open stop (+ the timeline strip).
  async function update(stop, data) {
    if (!stop || !data) return;
    if (LB.mode !== "stop" || stop !== LB.stop) clear(true);
    LB.mode = "stop"; LB.stop = stop;
    stopNearby();
    renderStrip(data);
    await ingest(entriesFor(stop, data, Date.now()), () => LB.mode === "stop" && LB.stop === stop);
    renderStrip(data);
  }

  // Nearby mode (no stop open): every bus heading to the stops nearest you,
  // refreshed every 30 s. A bus on its way to two of them is drawn once.
  const NEAR_N = 4, MAX_BUSES = 40;
  function nearby(codes) {
    if (S.stop) return;
    const list = (codes || []).filter(Boolean).slice(0, NEAR_N);
    if (!list.length) return;
    if (LB.mode !== "nearby") clear();
    LB.mode = "nearby"; LB.stop = null;
    LB.nearStops = list;
    clearInterval(LB.nearTimer);
    LB.nearTimer = setInterval(() => { if (!document.hidden && S.view === "arrivals" && !S.stop) refreshNearby(); }, 30000);
    refreshNearby();
  }
  async function refreshNearby() {
    if (LB.mode !== "nearby") return;
    const codes = LB.nearStops, now = Date.now();
    const res = await Promise.all(codes.map((c) => api(`/api/arrivals/${c}`).catch(() => null)));
    if (LB.mode !== "nearby" || S.stop) return;
    const entries = res.flatMap((d, i) => d ? entriesFor(codes[i], d, now) : []);
    await ingest(entries, () => LB.mode === "nearby" && !S.stop, { dedupe: true });
  }
  function stopNearby() { clearInterval(LB.nearTimer); LB.nearTimer = null; }

  // Place entries on their paths and match them to the buses already drawn.
  async function ingest(entries, stillWanted, { dedupe = false } = {}) {
    const gen = ++LB.gen, ref = LB.ref, now = Date.now();
    const paths = await Promise.all(entries.map((w) => pathFor(w.svc, w.stop, ref)));
    if (gen !== LB.gen || !stillWanted()) return;
    let cands = entries.map((w, n) => {
      const p = paths[n];
      if (!p) return null;
      let s0 = estimateS(p, w.eta), gps = false, passed = w.eta < -PASSED_S;
      if (w.bus.lat != null && w.bus.lng != null) {
        const [x, y] = toXY(w.bus.lat, w.bus.lng, ref);
        const pr = project(p, x, y, s0);
        if (pr.dist < 350) { s0 = pr.s; gps = true; }
        // GPS beyond the end of the path (= past our stop): it's left.
        if (pr.s < 8 && pr.dist > 40 && pr.dist < 600) passed = true;
      }
      return { ...w, p, s0, gps, passed, pt: pointAt(p, s0) };
    }).filter(Boolean);
    // Buses LTA still lists although they've passed the stop: let the one
    // we're drawing drive off; never start drawing a new one.
    if (LB.ride?.bus.pos) {
      const r = LB.ride.bus;
      cands = cands.filter((c) => !(c.svc === r.svc && Math.hypot(c.pt.x - r.pos.x, c.pt.y - r.pos.y) < 400));
    }
    const passedC = cands.filter((c) => c.passed);
    cands = cands.filter((c) => !c.passed);
    if (dedupe) {
      // The same bus shows up in the lists of every nearby stop it'll pass:
      // same service and (nearly) the same place = one bus, kept for the
      // stop it reaches first.
      cands.sort((a, b) => a.eta - b.eta);
      const kept = [];
      for (const c of cands) {
        if (!kept.some((k) => k.svc === c.svc && Math.hypot(k.pt.x - c.pt.x, k.pt.y - c.pt.y) < (c.gps && k.gps ? 120 : 300))) kept.push(c);
      }
      cands = kept.slice(0, MAX_BUSES);
    }
    const keep = new Set(), echoed = new Set(), same = whoIsWho(cands, now);
    for (const w of cands) {
      const p = w.p;
      let s0 = w.s0;
      let b = same.get(w);
      // It drove off a moment ago and LTA still lists it as arriving: not a new bus.
      // One entry for each that left, and only what could still be that bus.
      const echo = !b && [...LB.gone, ...LB.buses.filter((o) => o.leaving)].find((g) => {
        const t = now - (g.leaving || g.at);
        return g.svc === w.svc && g.stop === w.stop && !echoed.has(g) && (t < 40000 ? w.eta < 75 && w.s0 < 350 : t < 90000 && w.eta < 45 && w.s0 < 150);
      });
      if (echo) { echoed.add(echo); continue; }
      if (!b) { b = { id: ++_uid, svc: w.svc, born: now }; LB.buses.push(b); }
      if (!b.look) b.look = lookFor(w, b);
      b.look.at = now; b.look.lat = w.bus.lat ?? b.look.lat; b.look.lng = w.bus.lng ?? b.look.lng;
      // Another path under it (heading for another stop now, or the road shape
      // came in): it stays where it is on the map and drives on from there.
      if (b.path && b.path !== p) { ontoPath(b, p, now); b.path = p; }
      // Without GPS there's nothing new to learn about *where* a bus we're
      // already showing is — only when it'll arrive — so keep it where it's
      // drawn and re-time the rest of its trip (no correction, no jump).
      if (!w.gps && b.sDisp != null && b.path === p) s0 = b.sDisp;
      Object.assign(b, {
        stop: w.stop, path: p, s0, t0: now, eta: w.eta, gps: w.gps,
        type: busType(w.bus), load: w.bus.load || "",
      });
      plan(b);
      keep.add(b);
    }
    // Drawn buses that are gone from the feed (or listed as passed): if one
    // was at or near the stop, it drives on past it along its route for
    // LEAVE_MS (so you can still find it and tap "I'm on it" after boarding)
    // instead of vanishing — or being left stuck at the stop saying "Arr".
    for (const b of LB.buses) {
      if (keep.has(b)) continue;
      const wasPassed = passedC.some((c) => c.svc === b.svc && c.stop === b.stop);
      if (b.leaving || (!b.hidden && b.sDisp != null && b.sDisp < 60 && (wasPassed || b.eta - (now - b.t0) / 1000 < 30))) {
        b.leaving ||= now;
        keep.add(b);
      }
    }
    LB.buses.filter((b) => !keep.has(b)).forEach(dropBus);
    LB.buses = LB.buses.filter((b) => keep.has(b));
    await ensureDrawing();
  }

  // Which drawn bus is which in the new times: same service, about the same time
  // of arrival (counted down since the last refresh) and, with a GPS position,
  // about the same place. Best pairs first, so two of a service that are close
  // behind each other don't change places.
  function whoIsWho(cands, now) {
    const pairs = [], out = new Map(), used = new Set();
    for (const w of cands) for (const o of LB.buses) {
      if (o.svc !== w.svc || o.isRide || o.leaving || !o.path) continue;   // one that has left is never the next one
      const late = Math.abs(o.eta - (now - o.t0) / 1000 - w.eta), dist = o.pos ? Math.hypot(o.pos.x - w.pt.x, o.pos.y - w.pt.y) : 1e9;
      if (o.stop === w.stop ? late > 240 || (w.gps && o.gps && dist > 1500 && late > 90) : dist > (w.gps ? 400 : 250)) continue;
      // Where it is on its way counts double when it would have to go back.
      const ds = o.path === w.p && o.sDisp != null ? w.s0 - o.sDisp : dist;
      pairs.push([late / 60 + Math.abs(ds) / 400 * (w.gps ? 1 : 0.3) * (ds > 60 && o.path === w.p ? 2 : 1) + (o.stop === w.stop ? 0 : 1), w, o]);
    }
    pairs.sort((a, b) => a[0] - b[0]);
    for (const [, w, o] of pairs) if (!out.has(w) && !used.has(o)) { out.set(w, o); used.add(o); }
    return out;
  }
  // Move a drawn bus from its old path onto a new one, at the same place.
  function ontoPath(b, p, now) {
    if (b.sVis == null || !b.pos) { b.sDisp = null; b.sVis = null; return; }
    // The two paths end at different stops of the same road: the distance to go is a good hint for which pass it is on.
    const guess = b.leaving ? 0 : estimateS(p, b.eta - (now - b.t0) / 1000), pr = project(p, b.pos.x, b.pos.y, guess), q = pointAt(p, pr.s);
    const turn = Math.abs(Math.atan2(Math.sin(q.heading - b.pos.heading), Math.cos(q.heading - b.pos.heading)));
    if (pr.dist > 90 || (turn > 1.6 && b.path.road && p.road)) { b.sDisp = null; b.sVis = null; b.qOff = b.shift = b.leaving = b.leaveFix = null; b.moveTo = now - MOVE_MS; b.moved = true; b.again = LB.follow === b.id; return; }
    const gap = (b.sDisp ?? b.sVis) - b.sVis, mid = (b.sMid ?? b.sVis) - b.sVis;
    b.sVis = pr.s; b.sMid = Math.max(0, pr.s + Math.min(0, mid)); b.sDisp = Math.max(0, pr.s + Math.min(0, gap)); b.qOff = 0; b.leaving = null;
    b.shift = pr.dist > 0.3 ? { x: b.pos.x - q.x, y: b.pos.y - q.y, t: now } : null;
  }

  // Which of the three designs a bus gets, and which people are on it. LTA
  // doesn't say what model is coming, so it is a free choice, but a bus keeps
  // its look: also when you open another stop it is heading to.
  const LOOKS = [];
  const busType = (bus) => bus.type === "DD" ? "DD" : bus.type === "BD" ? "BD" : "SD";
  function lookFor(w, b) {
    const type = busType(w.bus), now = Date.now(), { lat, lng } = w.bus;
    for (let i = LOOKS.length - 1; i >= 0; i--) if (now - LOOKS[i].at > 6 * 60000) LOOKS.splice(i, 1);
    const used = new Set(LB.buses.filter((o) => o !== b).map((o) => o.look));
    const near = lat == null ? null : LOOKS.filter((l) => l.svc === w.svc && l.type === type && l.lat != null && !used.has(l)).map((l) => [Math.hypot((l.lat - lat) * 111000, (l.lng - lng) * 111000), l]).filter(([d]) => d < 900).sort((p, q) => p[0] - q[0])[0];
    if (near) return near[1];
    const n = [0, 0, 0]; for (const o of LB.buses) if (o !== b && o.look?.type === type) n[o.look.design - 1]++;
    const least = Math.min(...n), free = [1, 2, 3].filter((d) => n[d - 1] === least), look = { svc: w.svc, type, design: free[Math.floor(Math.random() * free.length)], seed: Math.random(), at: now, lat, lng };
    LOOKS.push(look); return look;
  }

  function dropBus(b) { b.chip?.remove(); b.chip = null; if (b.obj) { LB.three?.scene.remove(b.obj); LB.three?.K?.drop(b.obj); b.obj = null; } }

  function clear(keepStrip = false) {
    stopNearby();
    stopFollow();
    LB.buses.forEach(dropBus);
    LB.buses = []; LB.stop = null; LB.mode = null; LB.sel = null; LB.expanded = false;
    if (!LB.ride) { clearInterval(LB.timer); LB.timer = null; }
    if (!keepStrip) { const el = $("live-strip"); if (el) { el.innerHTML = ""; el.classList.add("hidden"); } }
  }

  // ── Drawing ──
  async function ensureDrawing() {
    if (!_arrMap) { await _arrMapP; }
    if (!_arrMap || !LB.buses.length) return;
    if (_arrMap instanceof GLMap) {
      try { await ensureLayer(); } catch { /* three.js unavailable: chips only */ }
    }
    LB.buses.forEach((b) => {
      if (!b.chip) {
        b.chip = SGL.marker([LB.ref.lat, LB.ref.lng], { icon: chipIcon(b), title: `Bus ${b.svc}`, zIndexOffset: 1 }).addTo(_arrMap);
        b.chip.on("click", () => focusBus(b.id, false));
      }
    });
    if (!LB.timer) LB.timer = setInterval(tick, 1000 / FPS);
    tick();
  }
  // Following a bus moves the whole map: then a frame for every refresh of the
  // screen, otherwise FPS a second is enough.
  // The time of the frame, not the moment the code gets to run: that differs a few ms from frame to frame and would show as tremble.
  let _lastRaf = 0, _clock = null;
  const frameNow = (t) => { const d = Date.now() - t; if (_clock == null || d < _clock || d > _clock + 1000) _clock = d; return t + _clock; };
  function smooth(t) { if (!LB.follow && !LB.street) { LB.raf = null; return; } LB.raf = requestAnimationFrame(smooth); if (t - _lastRaf < 12) return; _lastRaf = t; tick(true, frameNow(t)); }

  // Same rounding as the arrivals list (app.js fmtMin: whole minutes rounded down, "Arr" when due),
  // so a bus never says 5 min on the map and 4 in the list.
  function etaText(eta) {
    if (typeof fmtMin === "function") { const t = fmtMin(eta); return t === "Arr" || t === "–" ? t : `${t} min`; }
    return eta < 60 ? "Arr" : `${Math.max(1, Math.floor(eta / 60))} min`;
  }

  function chipIcon(b, eta = b.eta) {
    // No stop open: a bus could be heading to any of the stops around you, so
    // an ETA would be misleading — show just its number.
    const noTime = LB.mode === "nearby";
    if (noTime && eta !== -999) eta = 9e9;
    const when = eta === -999 ? "Left" : noTime ? "" : etaText(eta);
    const flat = !(_arrMap instanceof GLMap) || !LB.three;
    const ariaLabel = `Bus ${b.svc}${when ? `, ${when === "Arr" ? "arriving now" : when}` : ""}`;
    return SGL.divIcon({
      className: "lb-chip-wrap",
      html: `<button type="button" class="lb-chip${eta < 60 ? " arr" : ""}${LB.sel === b.id ? " sel" : ""}${flat ? " flat" : ""}" aria-label="${esc(ariaLabel)}">${flat ? '<span class="lb-ico" aria-hidden="true">🚌</span>' : ""}<b>${esc(b.svc)}</b>${when ? `<span>${when}</span>` : ""}</button>`,
      iconSize: [0, 0], iconAnchor: [0, 0],
    });
  }

  function tick(full, at) {
    if (LB.raf && full !== true) return;
    if (!_arrMap || (!LB.buses.length && !LB.ride && !LB.street) || document.hidden || S.view !== "arrivals") return;
    const now = full === true && at ? at : Date.now();
    rideStep(now);
    if (LB.mode === "nearby" && S.stop) { followFrame(now); if (LB.layer && _arrMap._gl) _arrMap._gl.triggerRepaint(); return; }
    for (const b of LB.buses.filter((x) => x.leaving && now - x.leaving > leaveMs(x, now))) { LB.gone = LB.gone.filter((g) => now - g.at < 120000); LB.gone.push({ svc: b.svc, stop: b.stop, at: b.leaving }); dropBus(b); }
    LB.buses = LB.buses.filter((x) => !(x.leaving && now - x.leaving > leaveMs(x, now)));
    LB.buses.forEach((b) => {
      // Overdue at the stop between refreshes: it's left.
      if (!b.leaving && !b.hidden && b.sDisp != null && b.sDisp < 60 && b.eta - (now - b.t0) / 1000 < -PASSED_S) b.leaving = now;
      step(b, now);
      // Not left the interchange yet: don't draw it (it'd only pile up with
      // the other waiting buses). It appears the moment it sets off.
      b.hidden = b.sDisp >= b.path.len - START_M && sModel(b, now) >= b.path.len - START_M;
      setChipVisible(b, !b.hidden);
    });
    queue(now);
    LB.buses.forEach((b) => {
      if (b.hidden) return;
      const pt = b.pos;
      const ll = fromXY(pt.x, pt.y, LB.ref);
      b.chip?.setLatLng([ll.lat, ll.lng]);
      // ETA counts down between refreshes
      const eta = b.eta - (now - b.t0) / 1000;
      const label = b.leaving ? "Left" : LB.mode === "nearby" ? "-" : etaText(eta);
      if (b._label !== label) { b._label = label; b.chip?.setIcon(chipIcon(b, b.leaving ? -999 : eta)); }
      const seen = (b.leaving ? leaveFade(b, now) : 1) * moveFade(b, now), el = b.chip?._el;
      if (el && b.seen !== seen) { b.seen = seen; el.style.opacity = seen === 1 ? "" : String(seen); }
      if (b.again) { b.again = false; startFollow(b); }   // the camera flies over to it
    });
    followFrame(now);
    if (LB.layer && _arrMap._gl) _arrMap._gl.triggerRepaint();
  }

  // ── Keep buses from driving into each other ──
  // Buses are drawn larger than life, so two at (or queuing for) the same
  // stop would overlap. Place them closest-first; one that would overlap a
  // bus already placed is drawn just behind it, as if queuing for the bay
  // (or giving way where two routes cross). Only the drawing moves — not the
  // bus's timetable — and the offset eases in so nothing snaps.
  const LEN = { SD: 12, DD: 11.3, BD: 18.3 };
  const QUEUE_M = 250;          // only queue up near our stop
  const DRAW_K = 1.8;           // buses are drawn this much larger than life up close: any more and they are wider than their half of the road
  const QUEUE_K = 1.8;          // spacing in bus lengths × this (= the up-close drawing scale)
  function queue(now) {
    // Spacing is a fixed distance on the ground (not tied to zoom), so zooming
    // never shuffles buses along the road.
    const k = QUEUE_K;
    const placed = [];
    // Past our stop the path ends, so follow the service's full route from
    // here on (fetched once per departing bus; straight ahead until it's in).
    for (const b of LB.buses) if (b.leaving || (!b.hidden && b.sDisp < 700)) onward(b, now);
    LB.buses.filter((b) => b.leaving).forEach((b) => {
      moveOver(b, now);
      glide(b, b.sDisp, now);
      b.pos = shifted(b, along(b, b.sVis), now);
    });
    // In the order they are on the map, so two that are close never swap places
    // back and forth. Only a bus going the same way is in the way: the other
    // side of the road is free.
    const turned = (p, q) => Math.abs(Math.atan2(Math.sin(p - q), Math.cos(p - q))) > 1;
    [...LB.buses].filter((b) => !b.hidden && !b.leaving).sort((a, b) => (a.sVis ?? a.sDisp) - (b.sVis ?? b.sDisp) || a.id - b.id).forEach((b) => {
      moveOver(b, now);
      let sq = b.sDisp, pt = pointAt(b.path, sq);
      for (let n = 0; n < 40 && b.sDisp < QUEUE_M; n++) {
        const hit = placed.find((q) => Math.hypot(pt.x - q.pt.x, pt.y - q.pt.y) < ((LEN[b.type] + LEN[q.type]) / 2 + 3) * k && !turned(pt.heading, q.pt.heading));
        if (!hit || sq >= b.path.len) break;
        sq = Math.min(b.path.len, sq + ((LEN[b.type] + LEN[hit.type]) / 6 + 1) * k);
        pt = pointAt(b.path, sq);
      }
      b.qOff = b.qOff == null ? sq - b.sDisp : b.qOff + (sq - b.sDisp - b.qOff) * 0.18;
      glide(b, b.sDisp + b.qOff, now);
      b.pos = shifted(b, pointAt(b.path, b.sVis), now);
      placed.push({ pt: b.pos, type: b.type });
    });
  }
  // The rest of the route after our stop, fetched while the bus is still on its way.
  function onward(b, now) {
    const stop = b.stop || LB.stop; if (b.afterFor === stop && (b.after || now - b.afterAt < 25000)) return;
    if (b.afterFor !== stop) b.after = null;
    b.afterFor = stop; b.afterAt = now;
    ridePath(b.svc, stop).then((p) => { if (p && p.road && p.pts.length > 1 && b.afterFor === stop) b.after = { p, s0: p.stops[p.from]?.s ?? 0 }; }).catch(() => {});
  }
  // Its line on the map changed under it (the road came in after the first
  // straight guess): it moves over to the new line instead of jumping.
  const SHIFT_MS = 1600;
  function shifted(b, pt, now) {
    const f = b.shift; if (!f) return pt;
    const t = (now - f.t) / SHIFT_MS; if (t >= 1) { b.shift = null; return pt; }
    const w = 1 - t * t * (3 - 2 * t); return { ...pt, x: pt.x + f.x * w, y: pt.y + f.y * w };
  }

  // ── How a bus moves on screen ──
  // The timetable above starts and stops a bus instantly. What's drawn
  // (b.sVis) follows it through two soft steps, so a bus pulls away gently and
  // rolls to a stop, and never overshoots. Its speed drives the wheels, brake
  // lights, doors and indicators.
  function glide(b, s, now) {
    const dt = Math.min(0.25, Math.max(0, (now - (b.visAt || now)) / 1000));
    b.visAt = now;
    if (b.sVis == null) { b.sVis = b.sMid = s; b.speed = 0; b.anim = null; }
    // A bus never drives backwards. Whatever pushes the place it should have
    // back (a refresh, a queue at the stop, two buses changing places), the
    // one on the map brakes and waits until it is its turn again.
    s = Math.min(s, b.sVis);
    const e = 1 - Math.exp(-dt / 0.55), was = b.sVis;
    b.sMid = Math.min(b.sMid + (s - b.sMid) * e, Math.max(b.sMid, was));
    b.sVis = Math.min(was, settle(b.sVis, Math.min(b.sMid, was), s, e, dt));
    animate(b, was - b.sVis, dt, now);
  }
  // The last half metre at walking pace, or it would creep for seconds.
  function settle(at, mid, goal, e, dt) {
    const d = mid - at, left = goal - at;
    if (Math.abs(left) > 0.7 || Math.abs(goal - mid) > 0.2) return at + d * e;
    return at + Math.sign(left) * Math.min(Math.abs(left), Math.max(Math.abs(d * e), 0.4 * dt));
  }
  // Put a bus somewhere else without driving there: out, across, in.
  function moveOver(b, now) {
    if (b.moveTo == null) return;
    if (!b.moved && now - b.moveTo >= MOVE_MS) { b.moved = true; b.sDisp = b.leaving ? b.sDisp : sModel(b, now); b.sVis = null; b.qOff = null; b.shift = null; b.again = LB.follow === b.id; }
    if (now - b.moveTo >= 2 * MOVE_MS) { b.moveTo = null; b.moved = false; }
  }
  const moveFade = (b, now) => { const t = b.moveTo == null ? 1 : Math.abs(now - b.moveTo - MOVE_MS) / MOVE_MS; return Math.max(0.001, Math.min(1, t)); };
  function animate(b, moved, dt, now) {
    const a = b.anim ||= { roll: 0, door: 0, brake: 0, steer: 0, v: 0, still: 0, off: 0 };
    a.moved = (a.moved || 0) + moved;
    if (!dt) return;
    const v = moved / dt, dv = (v - a.v) / dt;
    a.v += (v - a.v) * Math.min(1, dt * 6);
    a.still = Math.abs(a.v) < 0.25 ? a.still + dt : 0;
    // Doors: only at a bus stop (not in a queue or slow traffic), once it stands.
    const s = b.sDisp ?? 0, near = b.isRide ? b.atStop : s < 25 || (b.path?.stopsS || []).some((x) => Math.abs(x - s) < 6);
    const open = near && a.still > 0.25 && !b.leaving;
    a.door = Math.max(0, Math.min(1, a.door + (open ? dt : -dt * 1.15) / 1.1));
    if (a.door > 0.02) a.off = now;
    a.brake += (((dv < -0.35 && a.v < 14) || a.still > 0 ? 1 : 0) - a.brake) * Math.min(1, dt * 12);
    // Indicators: left while pulling in to the stop, right just after leaving one.
    const ahead = s > 0 ? Math.min(s, ...(b.path?.stopsS || []).filter((x) => x < s + 4).map((x) => Math.abs(s - x))) : 1e9;
    a.left = a.v > 0.4 && ahead < 45 && !(now - a.off < 5000);
    a.right = a.door < 0.02 && now - a.off < 4200 && a.off > 0 && a.v > 0.1;
  }
  // A point on the bus's way, `s` metres before the stop (negative: past it).
  const along = (b, s) => (b.isRide && LB.ride ? rideAt(LB.ride.path, -s) : b.after && s < 0 ? rideAt(b.after.p, b.after.s0 - s) : pointAt(b.path, s));
  // Where the bus stands: its two axles are on the road, so it turns through a
  // bend like a real one instead of snapping to each new piece of road.
  // d: half the distance between the axles, as drawn (metres on the ground).
  function stance(b, d, back) {
    d = Math.min(d, 8);   // zoomed out they are drawn larger than any bend allows: then their middle stays on the road
    const s = b.isRide && LB.ride ? -LB.ride.sVis : b.sVis, f = along(b, s - d), r = along(b, s + d), hdg = Math.atan2(f.x - r.x, f.y - r.y) || b.pos.heading;
    const wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x)), o = { x: (f.x + r.x) / 2, y: (f.y + r.y) / 2, heading: Math.hypot(f.x - r.x, f.y - r.y) < 0.5 ? b.pos.heading : hdg };
    if (b.shift) { const q = shifted(b, o, Date.now()); o.x = q.x; o.y = q.y; }
    const f2 = along(b, s - d * 1.6);
    o.steer = Math.max(-0.6, Math.min(0.6, wrap(o.heading - Math.atan2(f2.x - f.x, f2.y - f.y) || 0)));
    if (back) { const j = along(b, s + back[0]), t = along(b, s + back[1]); o.bend = Math.hypot(j.x - t.x, j.y - t.y) < 0.5 ? 0 : Math.max(-0.75, Math.min(0.75, wrap(o.heading - Math.atan2(j.x - t.x, j.y - t.y)))); }
    return o;
  }

  // ── three.js layer + procedural Singapore buses ──
  const C = {
    green: 0x5aae2e, greenDark: 0x3f8a22, white: 0xeef1ee, roof: 0xd9dedb, glass: 0x1b2730,
    door: 0x22313a, black: 0x141516, tyre: 0x1d1d1f, head: 0xfff6cf, tail: 0xd2262c, bellows: 0x3a3d42,
    pillar: 0x3b444b, hub: 0x9aa1a6, ddRoof: 0x3f8a22, pod: 0xb9c2c8, rib: 0x2a2c30,
  };

  // One merged, vertex-coloured geometry per bus type. Units: metres, x =
  // forward, y = left, z = up; origin at the middle of the bus on the ground.
  function buildBus(THREE, type) {
    const parts = [];
    const box = (L, W, H, x, y, z, color) => parts.push({ g: new THREE.BoxGeometry(L, W, H), x, y, z, color });
    const wheel = (x, y) => {
      parts.push({ g: new THREE.CylinderGeometry(0.5, 0.5, 0.32, 14), x, y, z: 0.5, color: C.tyre });
      parts.push({ g: new THREE.CylinderGeometry(0.22, 0.22, 0.34, 10), x, y, z: 0.5, color: C.hub });   // hub
    };
    // Window pillars, so the glass reads as separate panes.
    const pillars = (L, x0, zMid, h, doors) => {
      const hx = L / 2;
      for (let x = -hx + 0.9; x < hx - 1.1; x += 1.45) {
        if (doors.some((dx) => Math.abs(x - dx) < 0.8)) continue;
        box(0.09, 2.5 + 0.06, h, x0 + x, 0, zMid, C.pillar);
      }
    };
    const section = (L, x0, { dd = false, front = true, rear = true, doors = [] } = {}) => {
      const W = 2.5, hx = L / 2;
      box(L, W, 0.45, x0, 0, 0.3 + 0.225, C.greenDark);                 // skirt
      box(L, W, dd ? 0.75 : 0.9, x0, 0, dd ? 1.125 : 1.2, C.green);      // lower body
      if (dd) {
        // Double-decker: much taller, two clear window decks, green roof
        // (so it stands out from above too), wraparound upper-deck front.
        pillars(L, x0, 1.975, 0.95, doors);
        pillars(L, x0, 3.55, 1.25, []);
        box(L, W + 0.02, 0.95, x0, 0, 1.975, C.glass);                   // lower deck windows
        box(L, W, 0.6, x0, 0, 2.75, C.green);                            // between decks
        box(L, W + 0.02, 1.25, x0, 0, 3.675, C.glass);                   // upper deck windows
        box(L, W, 0.3, x0, 0, 4.45, C.green);                            // roof band
        box(L - 0.3, W - 0.2, 0.16, x0, 0, 4.68, C.ddRoof);              // roof
        if (front) box(0.06, W - 0.1, 1.2, x0 + hx + 0.03, 0, 3.675, C.glass);   // panoramic upper front
      } else {
        pillars(L, x0, 2.175, 1.05, doors);
        box(L, W + 0.02, 1.05, x0, 0, 2.175, C.glass);                   // window band
        box(L, W, 0.32, x0, 0, 2.86, C.white);                           // roof band
        box(L - 0.3, W - 0.2, 0.14, x0, 0, 3.09, C.roof);                // roof
        if (front) box(3.2, 1.8, 0.34, x0 + hx - 4.2, 0, 3.33, C.pod);   // aircon pod
      }
      if (front) {
        const top = dd ? 2.45 : 2.66;
        box(0.06, W - 0.16, top - 1.15, x0 + hx + 0.02, 0, (top + 1.15) / 2, C.glass);   // windscreen
        box(0.06, 0.34, 0.16, x0 + hx + 0.02, W / 2 - 0.36, 0.78, C.head);                // headlights
        box(0.06, 0.34, 0.16, x0 + hx + 0.02, -W / 2 + 0.36, 0.78, C.head);
        box(0.12, 0.08, 0.3, x0 + hx - 0.2, W / 2 + 0.12, 2.3, C.black);                  // mirrors
        box(0.12, 0.08, 0.3, x0 + hx - 0.2, -W / 2 - 0.12, 2.3, C.black);
      }
      if (rear) {
        if (!dd) box(0.06, W - 0.5, 0.75, x0 - hx - 0.02, 0, 2.15, C.glass);             // rear window
        else box(0.06, W - 0.4, 0.8, x0 - hx - 0.02, 0, 3.35, C.glass);                  // upper-deck rear window
        box(0.06, 0.22, 0.42, x0 - hx - 0.02, W / 2 - 0.3, 1.0, C.tail);                 // tail lights
        box(0.06, 0.22, 0.42, x0 - hx - 0.02, -W / 2 + 0.3, 1.0, C.tail);
        box(0.06, W - 0.6, 0.5, x0 - hx - 0.02, 0, 0.62, C.black);                       // bumper
      }
      // Doors on the left (kerb) side — Singapore drives on the left.
      doors.forEach((dx) => box(1.15, 0.05, 2.25, x0 + dx, W / 2 + 0.03, 1.5, C.door));
    };
    let len;
    if (type === "BD") {
      // Bendy, front half: 11.6 m section + a black ribbed accordion joint.
      // (The trailer is a separate model — "BDt" — so it can bend.)
      section(11.6, 0, { front: true, rear: false, doors: [5.0 - 3.1, 0.6 - 3.1] });
      for (let k = 0; k < 5; k++) box(0.14, 2.42, 2.9, -5.95 - k * 0.18, 0, 1.75, k % 2 ? C.rib : C.bellows);
      box(0.4, 2.2, 0.2, -6.3, 0, 3.25, C.rib);
      wheel(5.8 - 2.5, 1.12); wheel(5.8 - 2.5, -1.12);
      wheel(-5.8 + 2.6, 1.12); wheel(-5.8 + 2.6, -1.12);
      len = 12.5;
    } else if (type === "BDt") {
      section(5.8, 0, { front: false, rear: true, doors: [0.4] });
      box(0.3, 2.42, 2.9, 2.95, 0, 1.75, C.bellows);
      wheel(-1.4, 1.12); wheel(-1.4, -1.12);
      len = 5.8;
    } else {
      const L = type === "DD" ? 11.3 : 12.0;
      section(L, 0, { dd: type === "DD", doors: [L / 2 - 1.5, -0.4] });
      wheel(L / 2 - 2.5, 1.12); wheel(L / 2 - 2.5, -1.12);
      wheel(-L / 2 + 3.0, 1.12); wheel(-L / 2 + 3.0, -1.12);
      len = L;
    }
    // Merge into one non-indexed geometry with per-vertex colour.
    const pos = [], nrm = [], col = [], c = new THREE.Color();
    for (const p of parts) {
      // (Cylinders' axis is already y, i.e. across the bus, like an axle.)
      const g = p.g.index ? p.g.toNonIndexed() : p.g;
      g.translate(p.x, p.y, p.z);
      c.setHex(p.color);
      const a = g.attributes.position.array, n = g.attributes.normal.array;
      for (let k = 0; k < a.length; k++) { pos.push(a[k]); nrm.push(n[k]); }
      for (let k = 0; k < a.length / 3; k++) col.push(c.r, c.g, c.b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    return { geo, len, signZ: type === "DD" ? 2.75 : 2.81, front: type === "BD" ? 5.8 : (type === "DD" ? 11.3 : 12) / 2 };
  }

  // Amber LED destination sign showing the service number.
  const signTex = new Map();
  function signTexture(THREE, svc) {
    if (signTex.has(svc)) return signTex.get(svc);
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 64;
    const x = cv.getContext("2d");
    x.fillStyle = "#0b0c0d"; x.fillRect(0, 0, 256, 64);
    x.fillStyle = "#ffb11a"; x.font = "bold 48px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(svc, 128, 35);
    const t = new THREE.CanvasTexture(cv);
    signTex.set(svc, t);
    return t;
  }

  async function ensureLayer() {
    const map = _arrMap._gl;
    const THREE = LB.three?.THREE || await loadThree();
    if (!LB.three) {
      const scene = new THREE.Scene();
      scene.add(new THREE.AmbientLight(0xffffff, 0.62));
      const sun = new THREE.DirectionalLight(0xffffff, 0.75); sun.position.set(-0.6, -0.8, 1.4); scene.add(sun);
      const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
      const K = window.Kerb3D && !window.Kerb3D.old ? await window.Kerb3D.load(THREE).catch((e) => { console.warn("3D models unavailable, using simple ones:", e?.message); return null; }) : null;
      const models = K ? null : { SD: buildBus(THREE, "SD"), DD: buildBus(THREE, "DD"), BD: buildBus(THREE, "BD"), BDt: buildBus(THREE, "BDt") };
      LB.three ||= { THREE, scene, camera: new THREE.Camera(), mat, models, K, renderer: null };
    }
    if (!map.getLayer("sg-live-buses")) {
      LB.layer = makeLayer();
      map.addLayer(LB.layer);
      if (!LB._styleHook) {   // a theme swap replaces the style; put the layer back
        LB._styleHook = true;
        map.on("style.load", () => { if (LB.three && !map.getLayer("sg-live-buses")) map.addLayer(LB.layer = makeLayer()); });
      }
    }
  }

  // Soft shadow under each bus so it sits on the road.
  let _shadowTex = null;
  function shadowTexture(THREE) {
    if (_shadowTex) return _shadowTex;
    const cv = document.createElement("canvas"); cv.width = cv.height = 64;
    const x = cv.getContext("2d"), gr = x.createRadialGradient(32, 32, 4, 32, 32, 32);
    gr.addColorStop(0, "rgba(0,0,0,.42)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    return (_shadowTex = new THREE.CanvasTexture(cv));
  }

  function busObject(b) {
    const { THREE, scene, mat, models, K } = LB.three;
    if (K) { const g = K.bus(b.type, b.svc, false, b.look?.design, b.look?.seed); g.traverse((o) => { o.frustumCulled = false; }); scene.add(g); return g; }
    const m = models[b.type];
    const g = new THREE.Group();
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(m.len + 2.2, 4.4),
      new THREE.MeshBasicMaterial({ map: shadowTexture(THREE), transparent: true, depthWrite: false }));
    shadow.position.set(0, 0, 0.04);
    g.add(shadow);
    g.add(new THREE.Mesh(m.geo, mat));
    if (b.type === "BD") {
      const t = new THREE.Group();
      const ts = new THREE.Mesh(new THREE.PlaneGeometry(5.8 + 2, 4.4), shadow.material); ts.position.z = 0.04;
      t.add(ts); t.add(new THREE.Mesh(models.BDt.geo, mat));
      g.add(t);
      g.userData.trailer = t;
    }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.3), new THREE.MeshBasicMaterial({ map: signTexture(THREE, b.svc) }));
    sign.geometry.rotateZ(Math.PI / 2); sign.geometry.rotateY(Math.PI / 2);
    sign.position.set(m.front + 0.06, 0, m.signZ);
    g.add(sign);
    g.userData.type = b.type;
    scene.add(g);
    return g;
  }

  function makeLayer() {
    return {
      id: "sg-live-buses", type: "custom", renderingMode: "3d",
      onAdd(map, gl) {
        const { THREE } = LB.three;
        if (!LB.three.renderer) {
          LB.three.renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true });
          LB.three.renderer.autoClear = false;
        }
      },
      render(gl, args) {
        const T = LB.three; if (!T || !LB.ref) return;
        const { THREE } = T, map = _arrMap._gl;
        const mc = maplibregl.MercatorCoordinate.fromLngLat([LB.ref.lng, LB.ref.lat], 0);
        const u = mc.meterInMercatorCoordinateUnits();
        const matrix = args?.defaultProjectionData?.mainMatrix || args;
        T.camera.projectionMatrix = new THREE.Matrix4().fromArray(matrix)
          .multiply(new THREE.Matrix4().makeTranslation(mc.x, mc.y, mc.z))
          .multiply(new THREE.Matrix4().makeScale(u, -u, u));
        // Larger than life so a 12 m bus stays readable, but no wider than its half
        // of the road up close: ×1.8, growing as you zoom out (up to ×9).
        const k0 = Math.min(9, Math.max(DRAW_K, Math.pow(2, 17.2 - map.getZoom()))), k = LB.street ? LB.street.scale(k0) : k0;
        const K = T.K, zoom = map.getZoom(), now = Date.now(); let w0 = 1;
        if (K) {
          K.G.sky(SgSky.view());
          // Where the camera is, for reflections: the point the picture shrinks to.
          const e = new THREE.Vector4(0, 0, 1, 0).applyMatrix4(new THREE.Matrix4().copy(T.camera.projectionMatrix).invert());
          K.G.uEye.value.set(e.x / e.w, e.y / e.w, e.z / e.w);
          stopScene(k);
          const mid = map.getCenter(), [mx, my] = toXY(mid.lat, mid.lng, LB.ref);
          w0 = (T.v4 ||= new THREE.Vector4()).set(mx, my, 0, 1).applyMatrix4(T.camera.projectionMatrix).w;
        }
        for (const b of allBuses()) {
          if (!b.pos || b.hidden) { if (b.obj) b.obj.visible = false; continue; }
          if (!b.obj || b.obj.userData.type !== b.type || (K && b.look && b.obj.userData.design !== b.look.design)) { if (b.obj) { T.scene.remove(b.obj); K?.drop(b.obj); } b.obj = busObject(b); }
          b.obj.visible = true;
          if (K) {
            // Off the screen: nothing to draw. Small on the screen: the simple version of the model.
            const c4 = T.v4.set(b.pos.x, b.pos.y, 0, 1).applyMatrix4(T.camera.projectionMatrix), len = Math.pow(2, zoom) / 78271.5 * 12 * k * (w0 / c4.w), edge = 1 + 1.6 * len / Math.min(innerWidth, innerHeight), low = len < (b.obj.userData.lo.visible ? 74 : 62);
            if (c4.w <= 0 || Math.abs(c4.x / c4.w) > edge || Math.abs(c4.y / c4.w) > edge) { b.obj.visible = false; if (b.anim) b.anim.moved = 0; continue; }
            const a = b.anim || { roll: 0, door: 0, brake: 0, v: 0 }, big = 1 + 0.25 * (b.selK = (b.selK || 0) + ((LB.sel === b.id ? 1 : 0) - (b.selK || 0)) * 0.12) * (1 - (LB.street?.e || 0)), sc = k * big, ax = K.head[b.type].axles;
            let st = b.sVis == null && !b.isRide ? { ...b.pos, steer: 0 } : stance(b, 3.1 * sc, b.type === "BD" ? [6.4 * sc, 11 * sc] : null);
            st = LB.street?.stance(b, st, b.type === "BD") || st;
            a.roll = (a.roll + (a.moved || 0) / (0.5 * sc)) % (Math.PI * 2); a.moved = 0;
            const blink = Math.sin(now / 1000 * Math.PI * 2 * 1.4 + b.id) > -0.1 ? 1 : 0, mid = (ax[0] + ax[1]) / 2, h = Math.PI / 2 - st.heading;
            b.obj.position.set(st.x - Math.cos(h) * mid * sc, st.y - Math.sin(h) * mid * sc, 0);
            b.obj.rotation.z = h; b.obj.scale.setScalar(sc);
            { // the label floats just over the roof, seen from the camera
              const el = b.chip?._el || b.chip?.getElement?.(), c = el?.firstElementChild, px = Math.pow(2, zoom) / 78271.5 * sc, pt = map.getPitch() * Math.PI / 180, rel = (90 - map.getBearing()) * Math.PI / 180 - h + Math.PI / 2;
              const up = Math.round(px * ((b.type === "DD" ? 4.5 : 3.2) * Math.sin(pt) + 0.42 * K.head[b.type].len * Math.abs(Math.cos(rel - Math.PI / 2)) * Math.cos(pt) * 0.5) - 8);
              if (c && b.lift !== up) { b.lift = up; } if (c) c.style.marginTop = `${-Math.max(0, Math.min(up, 150))}px`;
            }
            K.pose(b.obj, { door: a.door, steer: st.steer, bend: st.bend, roll: a.roll, brake: a.brake, left: a.left ? blink : 0, right: a.right ? blink : 0, alpha: (b.leaving ? leaveFade(b, now) : 1) * moveFade(b, now) * (LB.street?.fade(b) ?? 1), low, load: b.load,
              crowd: !low && (LB.sel === b.id || LB.follow === b.id || (len > 95 && !window.City3D?.state(map)?.level)) });   // people: only where you can see them
            continue;
          }
          b.obj.position.set(b.pos.x, b.pos.y, 0);
          b.obj.rotation.z = Math.PI / 2 - b.pos.heading;
          const fade = b.leaving ? leaveFade(b, Date.now()) : 1;
          const sc = (LB.sel === b.id ? k * 1.25 : k) * fade;
          b.obj.scale.setScalar(sc);
          // Bendy: put the trailer on the road behind, so it bends on corners.
          const tr = b.obj.userData.trailer;
          if (tr) {
            const back = 9.6 * sc;   // centre-to-centre, scaled like the bus
            const p2 = b.isRide && LB.ride ? rideAt(LB.ride.path, LB.ride.sDisp - back)
              : b.leaving && b.after && b.sDisp < 0 ? rideAt(b.after.p, b.after.s0 - b.sDisp - back)
              : b.path ? pointAt(b.path, (b.sDisp ?? 0) + (b.qOff || 0) + back) : null;
            if (p2) {
              const rot = b.obj.rotation.z, dx = p2.x - b.pos.x, dy = p2.y - b.pos.y;
              const c = Math.cos(-rot), s2 = Math.sin(-rot);
              tr.position.set((dx * c - dy * s2) / sc, (dx * s2 + dy * c) / sc, 0);
              tr.rotation.z = (Math.PI / 2 - p2.heading) - rot;
            }
          }
        }
        // Close to the road the numbers must be exact: draw around the middle of the map, not around the centre of Singapore.
        { const mid = map.getCenter(), [mx, my] = toXY(mid.lat, mid.lng, LB.ref), ox = Math.round(mx / 200) * 200, oy = Math.round(my / 200) * 200; T.scene.position.set(-ox, -oy, 0); T.camera.projectionMatrix.multiply(new THREE.Matrix4().makeTranslation(ox, oy, 0)); if (K) { K.G.uEye.value.x -= ox; K.G.uEye.value.y -= oy; } }
        T.renderer.resetState();
        // Buses are drawn over the buildings (depth cleared first) so a bus
        // behind an HDB block is still findable; they still sort correctly
        // among themselves.
        // With the solid 3D city they are drawn properly behind it first; the
        // hidden part then shines through faintly (fully when zoomed out).
        const city = K && window.City3D?.active(map);
        if (city) {
          window.City3D.focus(map, LB.street && !LB.street.focus() ? null : focusSpot());
          T.renderer.render(T.scene, T.camera);
          const through = 1 - (LB.street?.e || 0) / .6;   // at street level nothing shines through a building
          if (through <= 0) return;
          K.G.uGhost.value = (1 - 0.62 * Math.max(0, Math.min(1, (zoom - 15.2) / 0.8))) * through;
          if (K.G.uGhost.value < 1) ghost(T, true);
        }
        T.renderer.clearDepth();
        if (T.ghosts) outline(T);
        T.renderer.render(T.scene, T.camera);
        if (city) { if (K.G.uGhost.value < 1) ghost(T, false); K.G.uGhost.value = 1; }
      },
    };
  }

  // The bus or stop that has to stay in sight: buildings in front of it sink.
  function focusSpot() {
    const f = LB.follow && allBuses().find((x) => x.id === LB.follow);
    const p = f?.pos ? f.pos : LB.stopObj?.visible && LB.stopAt; if (!p) return null;
    const c = fromXY(p.x, p.y, LB.ref); return [c.lng, c.lat];
  }
  // Before the see-through pass: only how far away the outside is, so that seats and people don't shine through the roof.
  function outline(T) {
    const back = [];
    T.scene.traverseVisible((o) => { if (!o.isMesh || !Array.isArray(o.material)) return; const [m, glass] = o.material; if (!m.colorWrite) return; m.colorWrite = false; back.push(() => { m.colorWrite = true; }); if (glass) { glass.visible = false; back.push(() => { glass.visible = true; }); } });
    T.renderer.render(T.scene, T.camera); for (const f of back) f();
  }
  // Second pass, for the part of a bus behind a building: see-through, no signs or shadows.
  function ghost(T, on) {
    if (on) { T.ghosts = []; T.scene.traverseVisible((o) => { if (!o.isMesh) return; const m = Array.isArray(o.material) ? o.material[0] : null; if (!m) { T.ghosts.push(() => { o.visible = true; }); } else if (!m.transparent) { m.transparent = true; T.ghosts.push(() => { m.transparent = false; }); } }); T.scene.traverseVisible((o) => { if (o.isMesh && !Array.isArray(o.material)) o.visible = false; }); }
    else { for (const f of T.ghosts) f(); T.ghosts = null; }
  }

  // ── The open bus stop ──
  // A shelter at the stop you opened, on the left of the road its buses come
  // along. It grows and shrinks with the buses and keeps clear of their lane.
  function stopScene(k) {
    const { THREE, K, scene } = LB.three;
    if (!LB.stopObj) {
      const g = LB.stopObj = new THREE.Group(), m = new THREE.Mesh(K.geo.stop, K.solid(THREE)); m.frustumCulled = false; g.add(m); g.visible = false; scene.add(g);
    }
    const g = LB.stopObj, code = LB.mode === "nearby" ? null : LB.stop, ll = code && stopLL(code);
    const b = ll && LB.buses.find((x) => x.stop === code && x.path);
    if (b && LB.stopFor !== code) {
      // Direction of the road just before the stop (last 25 m).
      const p0 = b.path.pts[0], q = pointAt(b.path, Math.min(25, b.path.len)), h = Math.atan2(p0[1] - q.y, p0[0] - q.x), [sx, sy] = toXY(ll.lat, ll.lng, LB.ref);
      LB.stopFor = code; LB.stopAt = { x: p0[0], y: p0[1], h, side: Math.max(0, -(sx - p0[0]) * Math.sin(h) + (sy - p0[1]) * Math.cos(h)) };
    }
    if (!code) LB.stopFor = null;
    const on = LB.stopFor === code && code; g.visible = !!on;
    if (!on) return;
    const a = LB.stopAt, d = Math.max(Math.min(a.side, 14), 2.1 * k), s = k * 0.86;
    g.position.set(a.x - Math.sin(a.h) * d, a.y + Math.cos(a.h) * d, 0); g.rotation.z = a.h; g.scale.setScalar(s); LB.street?.shelter(g);
  }

  // ── Timeline strip in the stop sheet ──
  // Buses laid out by arrival time on a square-root scale (so the next few
  // minutes get the most room); rows stop plates from overlapping.
  const SPAN = 20 * 60;
  const xAt = (eta) => Math.sqrt(Math.max(0, Math.min(eta, SPAN)) / SPAN);
  function renderStrip(data) {
    const el = $("live-strip");
    if (!el) return;
    if (data) LB.lastData = data; else data = LB.lastData;
    const now = Date.now();
    const items = [];
    for (const svc of data?.services || []) {
      // One plate per service (its next bus): the list below has the rest.
      // Its next bus that hasn't gone past yet.
      const nextBus = (svc.buses || []).find((x) => { const t = parseUTC(x.api_arrival); return !t || (t - now) / 1000 >= -PASSED_S; });
      [nextBus].filter(Boolean).forEach((bus, n) => {
        const at = parseUTC(bus.api_arrival || bus.ai_arrival);
        const eta = at ? (at - now) / 1000 : null;
        if (eta == null || eta > SPAN || eta < -PASSED_S) return;   // gone past: not "coming up"
        const live = LB.buses.find((b) => b.svc === svc.service_no && !b.leaving && Math.abs(b.eta - (now - b.t0) / 1000 - eta) < 150);
        items.push({ svc: svc.service_no, eta, id: live?.id, gps: live?.gps, type: bus.type });
      });
    }
    if (!items.length) { el.classList.add("hidden"); el.innerHTML = ""; return; }
    items.sort((a, b) => a.eta - b.eta);
    // One row, buses travelling right towards "Now" (at the right end): the
    // soonest sits nearest Now; later ones line up to its left. A plate that
    // would overlap its neighbour slides left; whatever doesn't fit becomes
    // "+N" at the far (left) end. Positions are re-applied every couple of
    // seconds, so plates glide right as their buses get closer.
    const trackPx = Math.max(200, (el.clientWidth || 330) - 40);
    const gap = 4 / trackPx, plusW = 34 / trackPx;
    let leftEdge = 2, shown = 0;
    const placed = [];
    for (const it of items) {
      const w = (18 + 9 * it.svc.length) / trackPx;
      const right = Math.min(1 - xAt(it.eta), leftEdge - gap);
      const room = shown < items.length - 1 ? plusW + gap : 0;
      if (right - w < room) break;
      leftEdge = right - w; shown++;
      placed.push({ it, x: right - w });
    }
    const more = items.length - shown;
    // Same plates as last time: just move them (CSS glides them).
    const track = el.querySelector(".lb-track");
    const keys = placed.map((q) => q.it.svc).join(",");
    if (track && track.dataset.keys === keys && !!el.querySelector(".lb-all") === !!LB.expanded && (track.dataset.more || "") === String(more)) {
      placed.forEach((q) => {
        const b = track.querySelector(`.lb-plate[data-lb-svc="${CSS.escape(q.it.svc)}"]`);
        if (!b) return;
        b.style.setProperty("--x", q.x);
        b.classList.toggle("arr", q.it.eta < 60);
        b.dataset.lbId = q.it.id ?? "";
      });
      return;
    }
    let html = placed.map(({ it, x }) => `<button type="button" class="lb-plate${it.eta < 60 ? " arr" : ""}${it.id && it.id === LB.sel ? " sel" : ""}" style="--x:${x}"
        data-lb-id="${it.id ?? ""}" data-lb-svc="${esc(it.svc)}" aria-label="Bus ${esc(it.svc)}, ${it.eta < 60 ? "arriving" : Math.round(it.eta / 60) + " min"}${it.gps ? ", live position" : ""}. Show on map">${esc(it.svc)}</button>`).join("");
    if (more > 0 || LB.expanded) {
      html += `<button type="button" class="lb-more${LB.expanded ? " on" : ""}" style="--x:0" data-lb-more
        aria-expanded="${!!LB.expanded}" aria-label="${LB.expanded ? "Show fewer buses" : `Show all ${items.length} buses`}">${LB.expanded ? "×" : `+${more}`}</button>`;
    }
    // Expanded: every bus due in the next 20 min, soonest first, as tappable
    // chips — so the ones squeezed into "+N" can be found on the map too.
    const all = LB.expanded ? `<div class="lb-all">${items.map((it) => `<button type="button" class="lb-chip2${it.eta < 60 ? " arr" : ""}${it.id && it.id === LB.sel ? " sel" : ""}"
        data-lb-id="${it.id ?? ""}" data-lb-svc="${esc(it.svc)}"><b>${esc(it.svc)}</b><span>${etaText(it.eta)}</span></button>`).join("")}</div>` : "";
    el.innerHTML = `
      <div class="lb-track" data-keys="${esc(keys)}" data-more="${more}"><span class="lb-now"></span>${html}</div>
      <div class="lb-ticks"><span style="--x:0">20 min</span><span style="--x:${1 - xAt(600)}">10</span><span style="--x:${1 - xAt(300)}">5</span><span style="--x:1">Now</span></div>${all}`;
    el.classList.remove("hidden");
  }

  function setChipVisible(b, vis) {
    const el = b.chip?._el || b.chip?.getElement?.();
    if (el) el.style.display = vis ? "" : "none";
  }

  function focusBus(id, fromStrip) {
    const b = LB.buses.find((x) => x.id === id);
    if (b?.hidden) {
      // Still at its first stop (interchange / terminal): say when it's due
      // to set off, so "hasn't left" next to "6 min" doesn't look wrong.
      const left = Math.round(((b.wait0 || 0) - (Date.now() - b.t0) / 1000) / 60);
      toast(left >= 1
        ? `Bus ${b.svc} is still at ${b.path.startName}. It leaves in about ${left} min, then shows on the map`
        : `Bus ${b.svc} is leaving ${b.path.startName} now. It'll show on the map in a moment`);
      return;
    }
    if (!b || !b.pos || !_arrMap) return;
    LB.sel = id; LB.focusAt = Date.now();
    const now = Date.now();
    LB.buses.forEach((x) => { x.chip?.setIcon(chipIcon(x, x.leaving ? -999 : x.eta - (now - x.t0) / 1000)); x.chip?.setZIndexOffset(x.id === id ? 1000 : 1); });
    document.querySelectorAll(".lb-plate").forEach((p) => p.classList.toggle("sel", +p.dataset.lbId === id));
    _snapSheet("min");
    setTimeout(() => startFollow(b), 300);
  }

  // ── Follow cam ──
  // Third-person view from behind the selected bus, a little to the side its
  // doors are on: tilted, turned with it, a little ahead of it, kept up every frame as it drives.
  // Any drag / pinch / rotate by the user, the chip's ×, Back, or the bus
  // leaving ends it. (Flat Leaflet fallback: just keeps it centred.)
  const FOLLOW_ZOOM = 18.6, FOLLOW_PITCH = 62, AHEAD_M = 9;
  const FOLLOW_SIDE = 34;      // degrees off straight behind, on the side of the doors
  function startFollow(b) {
    if (!_arrMap || !b?.pos) return;
    if (LB.street) { LB.follow = b.id; LB.street.again(b); renderFollowChip(b); return; }
    LB.follow = b.id; LB.followBear = null;
    const gl = _arrMap instanceof GLMap ? _arrMap._gl : null;
    if (gl) {
      if (!LB._gestureHook) {
        LB._gestureHook = true;
        // Any touch, click-drag or wheel on the map takes the camera back.
        // (Listened for on the canvas itself: the per-frame camera updates
        // can swallow the map's own dragstart.)
        const cv = gl.getCanvasContainer();
        const stopIfUser = () => { if (LB.follow && Date.now() > (LB.followAnimUntil || 0) - 600) stopFollow(); };
        ["pointerdown", "touchstart", "wheel"].forEach((ev) => cv.addEventListener(ev, stopIfUser, { passive: true }));
      }
      const c = followCentre(b);
      LB.followAnimUntil = Date.now() + 900;
      LB.followBear = b.pos.heading * 180 / Math.PI + FOLLOW_SIDE;
      gl.easeTo({ center: [c.lng, c.lat], zoom: Math.max(gl.getZoom(), FOLLOW_ZOOM), pitch: FOLLOW_PITCH, bearing: LB.followBear,
                  padding: followPadding(), duration: 850 });
    }
    // Up close, see-through buildings look like ghosts: make them solid
    // while following (restored afterwards).
    if (gl?.getLayer("building-3d") && !window.City3D?.active(gl)) {
      LB.bOpacity ??= gl.getPaintProperty("building-3d", "fill-extrusion-opacity");
      gl.setPaintProperty("building-3d", "fill-extrusion-opacity", 0.94);
      if (LB.three?.K && LB.bHeight === undefined) {
        LB.bHeight = gl.getPaintProperty("building-3d", "fill-extrusion-height") ?? null;
        if (LB.bHeight) gl.setPaintProperty("building-3d", "fill-extrusion-height", ["min", LB.bHeight, 16]);
      }
    }
    renderFollowChip(b);
    if (gl && !LB.raf) LB.raf = requestAnimationFrame(smooth);
  }
  function followPadding() {
    // Bus in the part of the map that's visible above the bottom sheet.
    const sheetH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sheet-h")) || 0;
    const side = document.querySelector("#view-arrivals .arr-sheet")?.getBoundingClientRect();
    const sideBySide = side && side.right <= (_arrMap.getContainer().getBoundingClientRect().left + 4);
    return { top: 80, bottom: sideBySide ? 0 : Math.min(innerHeight * 0.5, sheetH), left: 0, right: 0 };
  }
  function followCentre(b) {
    const h = b.pos.heading;
    return fromXY(b.pos.x + Math.sin(h) * AHEAD_M, b.pos.y + Math.cos(h) * AHEAD_M, LB.ref);
  }
  const followPose = (b) => ({ at: { x: b.pos.x + Math.sin(b.pos.heading) * AHEAD_M, y: b.pos.y + Math.cos(b.pos.heading) * AHEAD_M }, zoom: FOLLOW_ZOOM, pitch: FOLLOW_PITCH, bear: b.pos.heading * 180 / Math.PI + FOLLOW_SIDE });
  function followFrame(now) {
    if (LB.street) { LB.street.frame(now); streetButton(); return; }
    if (!LB.follow) return;
    const b = allBuses().find((x) => x.id === LB.follow);
    if (!b || b.hidden || !b.pos) { stopFollow(); return; }
    // The bus you're following has picked you up: carry on with it.
    if (b.leaving && !b.isRide) { startRide(b); return; }
    if (now < (LB.followAnimUntil || 0)) return;
    const c = followCentre(b);
    if (!(_arrMap instanceof GLMap)) {
      if (!LB._flatAt || now - LB._flatAt > 1000) { LB._flatAt = now; _arrMap.panTo([c.lat, c.lng], { duration: 0.8 }); }
      return;
    }
    // Turn smoothly (shortest way round) rather than snapping at corners.
    const want = b.pos.heading * 180 / Math.PI + FOLLOW_SIDE;
    let cur = LB.followBear ?? want;
    let d = ((want - cur + 540) % 360) - 180;
    const dt = Math.min(0.1, (now - (LB.followAt || now)) / 1000); LB.followAt = now;
    cur += d * (1 - Math.exp(-dt * 2.4));
    LB.followBear = cur;
    _arrMap._gl.jumpTo({ center: [c.lng, c.lat], bearing: cur });
    streetButton();
  }
  function stopFollow() {
    if (!LB.follow) return;
    LB.follow = null;
    if (!LB.ride) $("follow-chip")?.classList.add("hidden");
    streetButton();
    if (LB.street) { LB.street.leave(); return; }   // it flies back up and puts everything right
    if (_arrMap instanceof GLMap) {
      const gl = _arrMap._gl;
      gl.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
      if (LB.bOpacity != null && !window.City3D?.active(gl) && gl.getLayer("building-3d")) gl.setPaintProperty("building-3d", "fill-extrusion-opacity", LB.bOpacity);
      LB.bOpacity = null;
      if (LB.bHeight && gl.getLayer("building-3d")) gl.setPaintProperty("building-3d", "fill-extrusion-height", LB.bHeight);
      LB.bHeight = undefined;
    }
  }
  function renderFollowChip(b) {
    const wrap = $("view-arrivals").querySelector(".arr-search-wrap");
    let chip = $("follow-chip");
    if (!chip) {
      chip = document.createElement("div");
      chip.id = "follow-chip"; chip.className = "route-chip follow-chip";
      wrap.appendChild(chip);
      chip.addEventListener("click", (e) => {
        if (e.target.closest("[data-follow-stop]")) { if (LB.ride) endRide(); else stopFollow(); return; }
        if (e.target.closest("[data-ride-start]")) { const b = LB.buses.find((x) => x.id === LB.follow); if (b) startRide(b); return; }
        if (LB.ride && !LB.follow) startFollow(LB.ride.bus);   // tap the chip to get the camera back
      });
    }
    const ride = LB.ride && LB.ride.bus === b;
    chip.innerHTML = `<span class="route-chip-badge">${esc(b.svc)}</span>${ride
        ? `<span class="route-chip-txt" data-ride-next>On this bus${LB.ride.next ? ` · Next: ${esc(LB.ride.next)}` : ""}</span>`
        : `<span class="route-chip-txt">Following</span><button type="button" class="ride-on-btn" data-ride-start>I'm on it</button>`}
      <button type="button" class="route-chip-x" data-follow-stop aria-label="${ride ? "Stop riding" : "Stop following"}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`;
    chip.classList.remove("hidden");
    streetButton();
  }

  // ── Street level ──
  // The camera behind the bus, at the height of the road (street-2.js, loaded on
  // the first tap). Only with the 3D city; the flat map has no such view.
  let streetBtn = null, streetP = null;
  const streetOK = () => !!(LB.follow && S.view === "arrivals" && _arrMap instanceof GLMap && LB.three?.K && window.City3D?.active(_arrMap._gl));
  function streetButton() {
    const on = streetOK(), down = !!LB.street?.on; if (!on && !streetBtn) return;
    if (!streetBtn) {
      streetBtn = document.createElement("button"); streetBtn.type = "button"; streetBtn.className = "street-btn"; streetBtn.addEventListener("click", streetTap);
      $("follow-chip").after(streetBtn);
    }
    if (streetBtn.hidden === on) streetBtn.hidden = !on;
    if (streetBtn._down === down) return; streetBtn._down = down;
    streetBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${down ? '<path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3zM9 4v13M15 7v13"/>' : '<path d="M4 21L9 5M20 21L15 5M12 6v2M12 12v2.5M12 18.5V21"/>'}</svg>${down ? "Overview" : "Street level"}`;
  }
  async function streetTap() {
    if (LB.street?.on) { LB.street.leave(); streetButton(); return; }
    const b = allBuses().find((x) => x.id === LB.follow); if (!b) return;
    try {
      await (streetP ||= window.StreetLevel ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = `street-2.js?v=${APP_VERSION}`; s.onload = ok; s.onerror = () => { streetP = null; s.remove(); no(); }; document.head.appendChild(s); }));
    } catch { toast("Couldn't load the street view. Check your connection and try again"); return; }
    if (LB.follow !== b.id || !streetOK()) return;
    LB.followAnimUntil = 0; await StreetLevel.open(b); streetButton();
  }

  // ── Ride mode: you're on the bus ──
  // The bus carries on past your stop along its route, the camera keeps
  // following, and its label shows the next stop. Where it is comes from
  // the phone's GPS (you're on it), else LTA's live position for it at the
  // next stop (checked every 25 s), else a normal driving pace with a short
  // stop at each bus stop. It never jumps backwards. Ends with × or at the
  // last stop.
  const RIDE_SPEED = 9;        // m/s between position fixes (~32 km/h incl. lights)
  const RIDE_DWELL = 3;        // s at each stop (buses often skip empty stops)
  const allBuses = () => (LB.ride ? [...LB.buses, LB.ride.bus] : LB.buses);

  async function ridePath(svc, stop) {
    const [data, shape] = await Promise.all([_routeData(svc), shapeFor(svc)]);
    const { d, i } = _routeDirFor(data, stop);
    const sh = shape?.directions?.find((x) => x.direction === d.direction);
    let lls, idx, road;
    if (sh && sh.stop_index.length === d.stops.length) {
      lls = road = sh.coords.map(([lat, lng]) => ({ lat, lng })); idx = sh.stop_index;
    } else {
      lls = []; idx = [];
      d.stops.forEach((x) => { const ll = stopLL(x.code); idx.push(lls.length); if (ll) lls.push(ll); });
    }
    const pts = lls.map((ll) => toXY(ll.lat, ll.lng, LB.ref));
    const cum = [0];
    for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    const stops = d.stops.map((x, k) => ({ code: x.code, name: x.name || x.code, s: cum[Math.min(idx[k], cum.length - 1)] }));
    return { pts, cum, len: cum[cum.length - 1], stops, from: i, road: lls === road };
  }
  // Point and heading (direction of travel) at s metres from the route start.
  function rideAt(p, s) {
    s = Math.max(0, Math.min(p.len, s));
    let k = 1;
    while (k < p.cum.length - 1 && p.cum[k] < s) k++;
    const a = p.pts[k - 1], b = p.pts[k], seg = p.cum[k] - p.cum[k - 1] || 1, t = (s - p.cum[k - 1]) / seg;
    return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, heading: Math.atan2(b[0] - a[0], b[1] - a[1]) };
  }
  function rideProject(p, x, y) {
    let best = { s: 0, dist: Infinity };
    for (let k = 1; k < p.pts.length; k++) {
      const a = p.pts[k - 1], b = p.pts[k], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L2));
      const d = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t);
      if (d < best.dist) best = { s: p.cum[k - 1] + (p.cum[k] - p.cum[k - 1]) * t, dist: d };
    }
    return best;
  }

  async function startRide(b) {
    if (LB.ride || LB.rideStarting || !b) return;
    LB.rideStarting = true;
    let path;
    try { path = await ridePath(b.svc, b.stop || LB.stop); } catch { LB.rideStarting = false; toast("Couldn't load this bus's route"); return; }
    LB.rideStarting = false;
    if (!path || path.pts.length < 2) return;
    const at = b.pos ? rideProject(path, b.pos.x, b.pos.y).s : path.stops[path.from]?.s || 0;
    const bus = { id: ++_uid, svc: b.svc, type: b.type, look: b.look, load: b.load, isRide: true, obj: b.obj, pos: rideAt(path, at) };
    b.obj = null;
    dropBus(b);
    LB.buses = LB.buses.filter((x) => x !== b);
    bus.chip = SGL.marker([LB.ref.lat, LB.ref.lng], { icon: rideIcon(bus.svc, ""), zIndexOffset: 1000 }).addTo(_arrMap);
    bus.chip.on("click", () => startFollow(bus));
    // It keeps the speed it has (what is drawn runs 1.1 s behind, see glide).
    const v = Math.max(0, b.anim?.v || 0), lead = at + 1.1 * v; if (b.anim) bus.anim = b.anim;
    LB.ride = { bus, path, sDisp: lead, sMid: at + 0.55 * v, sVis: at, anchor: { s: lead, t: Date.now() }, gpsAt: 0, next: "" };
    if (!LB.timer) LB.timer = setInterval(tick, 1000 / FPS);
    // Your own position is the bus's position.
    if (navigator.geolocation) {
      LB.ride.watch = navigator.geolocation.watchPosition(({ coords }) => {
        const R = LB.ride; if (!R) return;
        const [x, y] = toXY(coords.latitude, coords.longitude, LB.ref);
        const pr = rideProject(R.path, x, y);
        if (pr.dist < 120 && pr.s > R.sDisp - 300 && pr.s < R.sDisp + 3000) { R.anchor = { s: pr.s, t: Date.now() }; R.gpsAt = Date.now(); }
      }, () => {}, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
    }
    LB.ride.lta = setInterval(rideCorrect, 25000);
    LB.follow = bus.id;
    renderFollowChip(bus);
    toast(`Riding bus ${b.svc} — the next stop shows above the bus`);
  }

  async function rideCorrect() {
    const R = LB.ride;
    if (!R || Date.now() - R.gpsAt < 30000 || document.hidden) return;
    const nx = R.path.stops.find((x) => x.s > R.sDisp + 8);
    if (!nx) return;
    try {
      const d = await api(`/api/arrivals/${nx.code}`);
      const svc = (d.services || []).find((x) => x.service_no === R.bus.svc);
      let best = null;
      for (const bb of svc?.buses || []) {
        if (bb.lat == null) continue;
        const [x, y] = toXY(bb.lat, bb.lng, LB.ref);
        const pr = rideProject(R.path, x, y);
        if (pr.dist < 120 && Math.abs(pr.s - R.sDisp) < 800 && (!best || Math.abs(pr.s - R.sDisp) < Math.abs(best - R.sDisp))) { best = pr.s; R.bus.load = bb.load || ""; }
      }
      if (best != null && LB.ride === R) R.anchor = { s: best, t: Date.now() };
    } catch { /* keep going on the estimate */ }
  }

  function rideStep(now) {
    const R = LB.ride;
    if (!R) return;
    // Where it should be: last known point plus a normal pace, with a short
    // pause at each stop passed since then.
    const dt = (now - R.anchor.t) / 1000;
    let target = R.anchor.s + RIDE_SPEED * dt;
    const passed = R.path.stops.filter((x) => x.s > R.anchor.s + 5 && x.s < target).length;
    target = Math.max(R.anchor.s, target - RIDE_SPEED * RIDE_DWELL * passed);
    const step = Math.min(0.25, (now - (R.last || now)) / 1000); R.last = now;
    // Catch up in ~2 s however far behind (GPS says where you really are); at street level no faster than a bus can drive.
    if (target > R.sDisp) R.sDisp = Math.min(target, R.sDisp + (LB.street ? 20 : Math.max(18, (target - R.sDisp) / 2)) * step);
    const bus = R.bus;
    if (R.sVis == null || Math.abs(R.sVis - R.sDisp) > 120) R.sVis = R.sMid = R.sDisp;
    { const e = 1 - Math.exp(-step / 0.55), was = R.sVis; R.sMid += (R.sDisp - R.sMid) * e; R.sVis = settle(R.sVis, R.sMid, R.sDisp, e, step); bus.atStop = R.path.stops.some((x) => Math.abs(x.s - R.sVis) < 9); animate(bus, R.sVis - was, step, now); }
    bus.pos = rideAt(R.path, R.sVis);
    const ll = fromXY(bus.pos.x, bus.pos.y, LB.ref);
    bus.chip?.setLatLng([ll.lat, ll.lng]);
    const nx = R.path.stops.find((x) => x.s > R.sDisp + 8);
    if (!nx) { toast(`Bus ${bus.svc} has reached the end of its route`); endRide(); return; }
    if (R.next !== nx.name) {
      R.next = nx.name;
      bus.chip?.setIcon(rideIcon(bus.svc, nx.name));
      const t = document.querySelector("[data-ride-next]");
      if (t) t.textContent = `On this bus · Next: ${nx.name}`;
    }
  }

  function rideIcon(svc, next) {
    return SGL.divIcon({
      className: "lb-chip-wrap",
      html: `<div class="lb-chip ride${!(_arrMap instanceof GLMap) || !LB.three ? " flat" : ""}"><b>${esc(svc)}</b>${next ? `<span>Next: ${esc(next)}</span>` : ""}</div>`,
      iconSize: [0, 0], iconAnchor: [0, 0],
    });
  }

  function endRide() {
    const R = LB.ride;
    if (!R) return;
    if (R.watch != null) navigator.geolocation?.clearWatch(R.watch);
    clearInterval(R.lta);
    LB.ride = null;
    if (LB.follow === R.bus.id) stopFollow();
    $("follow-chip")?.classList.add("hidden");
    dropBus(R.bus);
    if (!LB.buses.length) { clearInterval(LB.timer); LB.timer = null; }
    _arrMap?._gl?.triggerRepaint();
  }

  // Show where a given bus is — from the "Can I make it?" sheet. Picks the
  // live bus of `svc` whose arrival is closest to `iso` (the one selected there).
  function focusSvc(svc, iso) {
    const at = parseUTC(iso)?.getTime();
    const now = Date.now();
    const cands = LB.buses.filter((b) => b.svc === svc && b.pos && !b.leaving);
    if (!cands.length) return false;
    const etaOf = (b) => b.eta - (now - b.t0) / 1000;
    const b = at ? cands.sort((x, y) => Math.abs(now + etaOf(x) * 1000 - at) - Math.abs(now + etaOf(y) * 1000 - at))[0] : cands[0];
    focusBus(b.id, true);
    return true;
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-lb-more]")) { LB.expanded = !LB.expanded; renderStrip(); return; }
    const p = e.target.closest(".lb-plate, .lb-chip2");
    if (!p) return;
    if (p.dataset.lbId) focusBus(+p.dataset.lbId, true);
    else toast(`Bus ${p.dataset.lbSvc} isn't on the map yet`);
  });

  setInterval(() => {
    if (LB.mode === "stop" && LB.lastData && !document.hidden && S.view === "arrivals" && !$("live-strip")?.classList.contains("hidden")) renderStrip();
  }, 2000);

  window.SGLoadThree = loadThree;   // shared with trees.js
  window.LiveBuses = { update, nearby, clear, focusBus, focusSvc, stopFollow, startRide, endRide, _state: LB, _layer: ensureLayer, _follow: startFollow, _geo: { toXY, stopLL, ridePath, rideAt, followPadding, followPose }, _buildBus: buildBus, _signTexture: signTexture, _motion: { plan, sModel, step, estimateS } };

  // Bus times may have come in before this file was loaded: start with them now.
  if (S.stop && S.lastArrivals?.stop === S.stop) update(S.stop, S._rawArrivals || S.lastArrivals.data);
  else if (!S.stop) _liveNearby();
})();
