/*
 * Saved: one place at a time over the map. Swipe sideways to the next one and the map goes there; pull the panel up for
 * every bus, down for more map. The map is the one of the Map tab, borrowed: where it was is put back on the way out.
 * On screens with a status column (iPhone Duo) the empty part of that column lists all saved places with their next time.
 */
(() => {
  const root = document.documentElement, view = $("view-saved"), sheet = view.querySelector(".sv-sheet"), pager = $("sv-pager"), dots = $("sv-dots"), rail = $("sv-rail");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), side = matchMedia("(min-width: 720px) and (orientation: landscape)");
  let places = [], key = null, on = false, before = null, pins = [], timer = 0, clock = 0, loadedAt = 0, sig = "";
  const times = new Map();   // key → { at, rows: [...] } or { error }

  // ── What is saved, in one list ──
  const all = () => [
    ...S.favs.map((f) => ({ key: `s${f.code}`, kind: "stop", id: f.code, name: f.description || "Bus stop", ...where(f) })),
    ...MRT.saved.map((s) => ({ key: `m${s.name}`, kind: "mrt", id: s.name, name: s.name, lines: s.lines || [], ll: s.lat != null ? [s.lat, s.lng] : times.get(`m${s.name}`)?.ll })),
    ...CP.saved.map((c) => ({ key: `c${c.id}`, kind: "cp", id: c.id, name: _cpName(c.live ? c.name : c.saved_name || c.name || c.id), cp: c, ll: c.lat != null ? [c.lat, c.lng] : null })),
  ];
  function where(f) {
    const s = _loadStopsCache().find((x) => x.bus_stop_code === f.code), ll = s ? [s.latitude, s.longitude] : times.get(`s${f.code}`)?.ll;
    return { ll: ll || null };
  }
  const index = () => Math.max(0, places.findIndex((p) => p.key === key));

  // ── Times ──
  async function load() {
    loadedAt = Date.now();
    await Promise.allSettled(places.map(async (p) => {
      try {
        if (p.kind === "stop") {
          const d = await api(`/api/arrivals/${p.id}`);
          times.set(p.key, { ll: d.latitude != null ? [d.latitude, d.longitude] : null, rows: (d.services || []).map((s) => ({ no: s.service_no, at: (s.buses || []).map((b) => parseUTC(b.api_arrival)).filter(Boolean) })).filter((r) => r.at.length) });
        } else if (p.kind === "mrt") times.set(p.key, await train(p.id));
      } catch { if (!times.get(p.key)?.rows) times.set(p.key, { error: true }); }
      fill(p);
    }));
    if (!on) return; places = all(); if (pins.length < places.filter((p) => p.ll).length) { drawPins(); look(); }
  }
  async function train(name) {
    const d = await api(`/api/mrt/station/${encodeURIComponent(name)}`), rows = [];
    d.lines.forEach((l) => {
      if (!l.timetable) { rows.push({ to: l.name, every: `every ${l.frequency.min} to ${l.frequency.max} min` }); return; }
      l.directions.filter((x) => x.kind === "main").forEach((x) => { const t = _mrtTrains(l, x); rows.push({ to: x.to, at: t ? t.next.map((m) => new Date(Date.now() + (m - t.now) * 60000)) : [] }); });
    });
    return { ll: [d.lat, d.lng], rows };
  }
  const soon = (r) => (r.at || []).map(secsUntil).filter((s) => s > -30);
  const big = (s) => (s < DUE_SECS ? '<b class="sv-t go">Now</b>' : `<b class="sv-t">${fmtMin(s)}<small>min</small></b>`);
  const rest = (s) => (s.length > 1 ? `<span class="sv-then">then ${s.slice(1, 3).map((x) => Math.max(1, Math.floor(x / 60))).join(", ")}</span>` : "");
  function body(p) {
    if (p.kind === "cp") { const n = _cpCar(p.cp); return `<button type="button" class="sv-row" data-open><span class="sv-to">Car lots free</span><b class="sv-t">${n == null ? "–" : n}</b></button>`; }
    const t = times.get(p.key); if (!t) return '<p class="sv-note">Loading times…</p>'; if (t.error) return '<p class="sv-note">Couldn\'t load the times. Trying again soon.</p>';
    const rows = t.rows.map((r) => ({ r, s: soon(r) })).filter((x) => x.s.length || x.r.every || p.kind === "mrt");
    if (p.kind === "stop") rows.sort((a, b) => a.s[0] - b.s[0]);
    if (!rows.length) return '<p class="sv-note">No buses right now.</p>';
    return rows.map(({ r, s }) => `<button type="button" class="sv-row" data-open>${p.kind === "stop" ? `<span class="route-badge">${esc(r.no)}</span>` : `<span class="sv-to">${esc(r.to)}</span>`}${s.length ? big(s[0]) + rest(s) : `<span class="sv-then">${esc(r.every || "no more trains tonight")}</span>`}</button>`).join("");
  }
  // The next bus, train or free lots in a few letters, for the column on the right.
  function brief(p) {
    if (p.kind === "cp") { const n = _cpCar(p.cp); return n == null ? "–" : `<b>${n}</b> lots`; }
    const t = times.get(p.key), best = (t?.rows || []).map((r) => ({ r, s: soon(r)[0] })).filter((x) => x.s != null).sort((a, b) => a.s - b.s)[0];
    if (!best) return t ? "–" : "…"; const m = best.s < DUE_SECS ? '<i class="go">Now</i>' : `${fmtMin(best.s)}${p.kind === "stop" ? "m" : " min"}`;
    return p.kind === "stop" ? `<b>${esc(best.r.no)}</b> ${m}` : m;
  }

  // ── Drawing ──
  function render() {
    if (!on) return; places = all(); if (!places.some((p) => p.key === key)) key = places[0]?.key ?? null;
    const now = places.map((p) => p.key).join(); view.classList.toggle("sv-none", !places.length);
    $("saved-empty").classList.toggle("hidden", !S.token || !!places.length);
    if (now !== sig) {
      sig = now;
      pager.innerHTML = places.map((p) => `<article class="sv-card" data-key="${esc(p.key)}" aria-label="${esc(p.name)}">
        <header class="sv-head"><h2>${esc(p.name)}</h2>${p.kind === "stop" ? `<span class="sv-code">${esc(p.id)}</span>` : p.kind === "mrt" ? (p.lines || []).map((l) => `<span class="sv-line" style="background:${esc(l.color || "#555")}">${esc(l.code)}</span>`).join("") : '<span class="sv-code">Carpark</span>'}</header>
        <div class="sv-list"><div class="sv-rows"></div><div class="sv-more"><button type="button" data-open>${p.kind === "stop" ? "Open stop" : p.kind === "mrt" ? "Open station" : "Open carpark"}</button><button type="button" data-remove>Remove</button></div></div></article>`).join("");
      dots.innerHTML = places.length > 1 ? places.map((p) => `<button type="button" data-key="${esc(p.key)}" tabindex="-1"><i></i></button>`).join("") : ""; pager.classList.toggle("one", places.length < 2);
      rail.innerHTML = places.map((p) => `<button type="button" class="sv-tile" data-key="${esc(p.key)}"><span>${esc(p.name)}</span><em></em></button>`).join("");
      drawPins(); go(key, false); load();
    }
    places.forEach(fill); mark();
  }
  const card = (k) => pager.querySelector(`[data-key="${CSS.escape(k)}"]`);
  function put(el, html) { if (el && el._html !== html) { el._html = html; el.innerHTML = html; } }
  function fill(p) { put(card(p.key)?.querySelector(".sv-rows"), body(p)); put(rail.querySelector(`[data-key="${CSS.escape(p.key)}"] em`), brief(p)); fit(); }
  function mark() {
    const i = index(); [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    [...rail.children].forEach((t, k) => { t.classList.toggle("on", k === i); if (k === i) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
    const t = rail.children[i]; if (t && rail.scrollHeight > rail.clientHeight) rail.scrollTo({ top: t.offsetTop - rail.clientHeight / 2 + t.offsetHeight / 2, behavior: calm.matches ? "auto" : "smooth" });
    [...pager.children].forEach((c, k) => { c.inert = k !== i; }); pins.forEach((q) => q.el(q.key === key)); fit();
  }
  // Lists scroll only when the panel is all the way up; before that a finger moves the panel.
  function fit() { const up = _sheetSnapName === "max" || side.matches; sheet.classList.toggle("sv-up", up); }

  // ── The map behind ──
  function drawPins() {
    pins.forEach((q) => q.m.remove()); pins = []; if (!_arrMap || !on) return;
    places.filter((p) => p.ll).forEach((p) => {
      const icon = (sel) => SGL.divIcon({ className: `sv-pin${sel ? " sel" : ""}`, html: `<button class="stop-pin-btn" aria-label="${esc(p.name)}"></button>`, iconSize: [22, 22], iconAnchor: [11, 11] });
      const m = SGL.marker(p.ll, { icon: icon(p.key === key), title: p.name }).addTo(_arrMap); let was = p.key === key;
      m.on("click", () => go(p.key)); pins.push({ key: p.key, m, el: (sel) => { if (sel === was) return; was = sel; m.setIcon(icon(sel)); m.setZIndexOffset(sel ? 1000 : 0); } });
    });
  }
  const room = () => (side.matches ? 0 : Math.min(innerHeight - 170, _sheetSnaps()[_sheetSnapName]));
  function look(quick) {
    const p = places[index()], gl = _arrMap?._gl; if (!on || !p?.ll || !_arrMap) return;
    if (!gl) { _arrMap.setView(p.ll, 17); if (!side.matches) _arrMap.panBy([0, room() / 2], { animate: false }); return; }
    const to = { center: [p.ll[1], p.ll[0]], zoom: 15.7, padding: { top: 0, left: 0, right: 0, bottom: room() } };
    if (quick || calm.matches) { gl.jumpTo(to); return; }
    const a = gl.getCenter(), far = Math.hypot((a.lng - to.center[0]) * 111, (a.lat - to.center[1]) * 111);
    if (far < 0.05 && Math.abs(gl.getZoom() - to.zoom) < .05) gl.easeTo({ ...to, duration: 320 }); else gl.flyTo({ ...to, curve: 1.25, duration: Math.min(1700, 750 + far * 130) });
  }

  // ── Going from one to the next ──
  function go(k, smooth = true) {
    const c = card(k); if (!c) return; const left = c.offsetLeft - pager.children[0].offsetLeft, far = Math.abs(pager.scrollLeft - left) > pager.clientWidth * 1.6;
    if (k !== key) { key = k; mark(); look(); }
    pager.scrollTo({ left, behavior: smooth && !far && !calm.matches ? "smooth" : "instant" });
  }
  let still = 0; const nearest = () => { const x0 = pager.children[0]?.offsetLeft || 0; return [...pager.children].reduce((a, c) => (Math.abs(c.offsetLeft - x0 - pager.scrollLeft) < Math.abs(a.offsetLeft - x0 - pager.scrollLeft) ? c : a), pager.children[0]); };
  const settle = () => { clearTimeout(still); const c = nearest(); if (on && c && c.dataset.key !== key) { key = c.dataset.key; mark(); look(); } };
  pager.addEventListener("scroll", () => { clearTimeout(still); still = setTimeout(settle, 130); }, { passive: true }); pager.addEventListener("scrollend", settle);
  for (const list of [rail, dots]) list.addEventListener("click", (e) => { const t = e.target.closest("[data-key]"); if (t) go(t.dataset.key); });

  pager.addEventListener("click", (e) => {
    if (e.target === pager) { const now = card(key)?.getBoundingClientRect(), q = now && places[index() + (e.clientX > now.right ? 1 : e.clientX < now.left ? -1 : 0)]; if (q) go(q.key); return; }   // the edge of the next one
    const c = e.target.closest(".sv-card"), p = c && places.find((x) => x.key === c.dataset.key); if (!p) return; if (p.key !== key) { go(p.key); return; }
    if (e.target.closest("[data-remove]")) {
      if (p.kind === "mrt") _mrtToggleSave(p.id); else if (p.kind === "cp") _cpToggleSave(p.id);
      else showConfirm("Remove this saved stop?", "Remove", () => { removeFav(p.id); if (S.stop === p.id) syncSaveBtn(); toast("Removed"); });
    } else if (e.target.closest("[data-open]")) { if (p.kind === "stop") loadStop(p.id); else if (p.kind === "mrt") _mrtOpenSaved(p.id); else _cpOpenSaved(p.id); }
  });

  // ── Pulling the panel: anywhere on it, not only at the handle ──
  let d = null, frame = 0;
  sheet.addEventListener("pointerdown", (e) => {
    if (side.matches || d || (e.pointerType === "mouse" && e.button)) return; const list = e.target.closest(".sv-list");
    if (list && sheet.classList.contains("sv-up") && list.scrollHeight > list.clientHeight + 1) return;
    d = { id: e.pointerId, x: e.clientX, y: e.clientY, h: sheet.getBoundingClientRect().height, snaps: _sheetSnaps(), live: false, last: e.clientY, at: e.timeStamp, v: 0 };
  });
  sheet.addEventListener("pointermove", (e) => {
    if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.live) { if (Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy)) { d = null; return; } if (Math.abs(dy) < 7) return; d.live = true; d.y = e.clientY; sheet.classList.add("dragging"); sheet.setPointerCapture?.(e.pointerId); }
    const dt = Math.max(1, e.timeStamp - d.at); d.v = d.v * .6 + ((d.last - e.clientY) / dt) * .4; d.last = e.clientY; d.at = e.timeStamp;
    d.to = Math.max(d.snaps.min, Math.min(d.snaps.max, d.h + d.y - e.clientY)); if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (d?.live) _setSheetH(d.to); });
  });
  function drop(e) {
    if (!d || e.pointerId !== d.id) return; const { live, v, to, snaps: s, at } = d; d = null; if (!live) return; cancelAnimationFrame(frame); frame = 0; sheet.classList.remove("dragging");
    const names = ["min", "mid", "max"], from = names.indexOf(_sheetSnapName), h = to ?? s.mid, flick = e.timeStamp - at < 90 && Math.abs(v) > .45, near = names.reduce((a, b) => (Math.abs(s[b] - h) < Math.abs(s[a] - h) ? b : a));
    _snapSheet(flick ? names[Math.max(0, Math.min(2, from + (v > 0 ? 1 : -1)))] : near);   // a flick goes one step, a slow pull to the nearest
    if (_sheetSnapName !== "max") pager.querySelectorAll(".sv-list").forEach((l) => { l.scrollTop = 0; }); fit(); look();
    const eat = (c) => { c.stopPropagation(); c.preventDefault(); }; sheet.addEventListener("click", eat, { capture: true, once: true }); setTimeout(() => sheet.removeEventListener("click", eat, true), 60);
  }
  sheet.addEventListener("pointerup", drop); sheet.addEventListener("pointercancel", drop);
  sheet.querySelector(".arr-sheet-handle").addEventListener("click", () => { _snapSheet(_sheetSnapName === "max" ? "mid" : _sheetSnapName === "mid" ? "max" : "mid"); fit(); look(); });

  // ── In and out ──
  function enter() {
    if (on) return; on = true; sig = ""; root.classList.add("saved-map"); window.LiveBuses?.clear();
    before = { snap: _sheetSnapName, cam: null }; const cam = () => { const g = _arrMap?._gl; before.cam = g ? { center: g.getCenter(), zoom: g.getZoom(), padding: g.getPadding() } : _arrMap ? { ll: _arrMap.getCenter(), z: _arrMap.getZoom() } : null; };
    _snapSheet("mid"); cam(); render(); look(true); if (!_arrMap) _arrMapP?.then(() => { if (!on) return; cam(); drawPins(); look(true); });
    timer = setInterval(() => { if (!document.hidden && Date.now() - loadedAt > REFRESH_MS - 500) { load(); _cpLoadSaved(); } }, 5000); clock = setInterval(() => { if (!document.hidden) places.forEach(fill); }, 10000);
  }
  function leave() {
    if (!on) return; on = false; clearInterval(timer); clearInterval(clock); clearTimeout(still); pins.forEach((q) => q.m.remove()); pins = []; root.classList.remove("saved-map");
    const c = before?.cam, g = _arrMap?._gl; if (c && g) { g.stop(); g.jumpTo(c); } else if (c && _arrMap) _arrMap.setView(c.ll, c.z);
    _snapSheet(before?.snap || "mid"); if (S.stop) refreshStop(S.stop);
  }
  addEventListener("resize", () => { if (on) setTimeout(() => { fit(); go(key, false); look(true); }, 330); });
  window.SavedMap = { enter, leave, render, get on() { return on; }, home(lat, lng) { if (before?.cam?.center) Object.assign(before.cam, { center: [lng, lat], zoom: Math.max(before.cam.zoom, 15) }); else if (before?.cam) before.cam.ll = { lat, lng }; } };
  if (S.view === "saved") enter();
})();
