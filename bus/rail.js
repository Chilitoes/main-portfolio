/*
 * Duo side column (below the menu on screens with a right status column).
 * Users can pick what lives here in Settings -> Appearance -> Side column:
 * Saved (default), Nearby stops, Checkpoints, or Nothing.
 */
(() => {
  const KEY = "sgbus_rail_mode";
  const VALID = ["saved", "nearby", "checkpoints", "off"];
  const root = document.documentElement;
  const rail = $("duo-rail");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  if (!rail) return;

  let mode = "saved";
  try {
    const saved = localStorage.getItem(KEY);
    if (VALID.includes(saved)) mode = saved;
  } catch {}
  root.dataset.rail = mode;

  let sig = "";
  let timer = 0;
  let tick = 0;
  let nearAt = 0;
  let nearBusy = false;
  let cpAt = 0;
  let cpBusy = false;
  const nearTimes = new Map(); // code -> { at, rows: [{ no, at: Date[] }] } | { error: true }

  const isOn = () => root.classList.contains("rail-right") && mode !== "off";
  const put = (el, html) => {
    if (el && el._html !== html) {
      el._html = html;
      el.innerHTML = html;
    }
  };

  function markOpts() {
    document.querySelectorAll("[data-rail-opt]").forEach((b) => {
      const a = b.dataset.railOpt === mode;
      b.classList.toggle("active", a);
      b.setAttribute("aria-pressed", a ? "true" : "false");
    });
  }

  function setMode(next) {
    if (!VALID.includes(next)) return;
    mode = next;
    root.dataset.rail = mode;
    try {
      if (mode === "saved") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, mode);
    } catch {}
    sig = "";
    markOpts();
    refresh(true);
  }

  function stopTimers() {
    clearInterval(timer);
    clearInterval(tick);
    timer = 0;
    tick = 0;
  }

  function startTimers() {
    stopTimers();
    if (!isOn()) return;
    if (mode === "saved") {
      timer = setInterval(() => {
        if (!document.hidden && S.view !== "saved") window.SavedMap?.loadTimes();
      }, REFRESH_MS);
      tick = setInterval(() => {
        if (!document.hidden && S.view !== "saved") renderSaved(false);
      }, 10000);
    } else if (mode === "nearby") {
      timer = setInterval(() => {
        if (!document.hidden) loadNearby();
      }, REFRESH_MS);
      tick = setInterval(() => {
        if (!document.hidden) renderNearby(false);
      }, 10000);
    } else if (mode === "checkpoints") {
      timer = setInterval(() => {
        if (!document.hidden) loadCp();
      }, 60_000);
    }
  }

  function fmtSoon(rows) {
    const best = (rows || [])
      .map((r) => ({ no: r.no, s: (r.at || []).map(secsUntil).filter((s) => s > -30)[0] }))
      .filter((x) => x.s != null)
      .sort((a, b) => a.s - b.s)[0];
    if (!best) return null;
    const m = best.s < DUE_SECS ? `<i class="go">Now</i>` : `${fmtMin(best.s)}m`;
    return `<b>${esc(best.no)}</b> ${m}`;
  }

  function fmtDist(m) {
    if (m == null) return "–";
    return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`;
  }

  function activeSavedKey() {
    if (S.view === "saved") return window.SavedMap?.activeKey?.() || null;
    if (S.view === "arrivals" && S.stop) return `s${S.stop}`;
    if (S.view === "mrt" && MRT.sel) return `m${MRT.sel}`;
    if (S.view === "carpark" && CP.sel) return `c${CP.sel}`;
    return null;
  }

  // ── Mode: Saved ──
  function renderSaved(allowScroll = false) {
    if (!isOn() || mode !== "saved") return;
    if (!S.token) {
      const nextSig = "saved:auth";
      if (sig !== nextSig) {
        sig = nextSig;
        rail.innerHTML = `<button type="button" class="duo-tile duo-hint" data-act="signin"><span>Saved</span><em><b>Sign in</b></em></button>`;
      }
      return;
    }
    const list = window.SavedMap?.places?.() || [];
    if (!list.length) {
      const nextSig = "saved:empty";
      if (sig !== nextSig) {
        sig = nextSig;
        rail.innerHTML = `<div class="duo-tile duo-hint"><span>Saved</span><em>None</em></div>`;
      }
      return;
    }
    const nextSig = "saved:" + list.map((p) => p.key).join(",");
    if (sig !== nextSig) {
      sig = nextSig;
      rail.innerHTML = list.map((p) => `<button type="button" class="duo-tile" data-kind="saved" data-key="${esc(p.key)}"><span>${esc(p.name)}</span><em></em></button>`).join("");
    }
    const cur = activeSavedKey();
    let curIdx = -1;
    list.forEach((p, idx) => {
      const btn = rail.querySelector(`[data-key="${CSS.escape(p.key)}"]`);
      if (!btn) return;
      put(btn.querySelector("em"), window.SavedMap.brief(p));
      const hit = p.key === cur;
      btn.classList.toggle("on", hit);
      if (hit) { btn.setAttribute("aria-current", "true"); curIdx = idx; }
      else btn.removeAttribute("aria-current");
    });
    if (allowScroll && S.view === "saved" && curIdx >= 0 && rail.scrollHeight > rail.clientHeight) {
      const t = rail.children[curIdx];
      if (t) rail.scrollTo({ top: Math.max(0, (curIdx - 1) * t.offsetHeight), behavior: calm.matches ? "auto" : "smooth" });
    }
  }

  // ── Mode: Nearby ──
  function nearbyStops() {
    if (_arrLastStops && _arrLastStops.length) return _arrLastStops.slice(0, 6);
    if (_arrUserLL && typeof localNearby === "function") return localNearby(_arrUserLL.lat, _arrUserLL.lng, 6) || [];
    return [];
  }

  async function loadNearby(force = false) {
    if (!isOn() || mode !== "nearby" || nearBusy) return;
    const stops = nearbyStops();
    if (!stops.length) return;
    if (!force && Date.now() - nearAt < REFRESH_MS - 500 && stops.every((s) => nearTimes.has(s.bus_stop_code))) return;
    nearBusy = true;
    nearAt = Date.now();
    try {
      const seen = new Set();
      const targets = stops.filter((s) => {
        const c = s.bus_stop_code;
        if (!c || seen.has(c)) return false;
        seen.add(c);
        return true;
      });
      await Promise.allSettled(targets.map(async (s) => {
        const c = s.bus_stop_code;
        try {
          const d = await api(`/api/arrivals/${c}`);
          const rows = (d.services || []).map((svc) => ({
            no: svc.service_no,
            at: (svc.buses || []).map((b) => parseUTC(b.api_arrival)).filter(Boolean),
          })).filter((r) => r.at.length);
          nearTimes.set(c, { at: Date.now(), rows });
        } catch {
          if (!nearTimes.get(c)?.rows) nearTimes.set(c, { error: true });
        }
        if (isOn() && mode === "nearby") renderNearby();
      }));
    } finally {
      nearBusy = false;
    }
  }

  function renderNearby() {
    if (!isOn() || mode !== "nearby") return;
    const stops = nearbyStops();
    if (!stops.length) {
      const nextSig = "nearby:empty";
      if (sig !== nextSig) {
        sig = nextSig;
        rail.innerHTML = `<button type="button" class="duo-tile duo-hint" data-act="locate"><span>Nearby</span><em>Locate</em></button>`;
      }
      return;
    }
    const nextSig = "nearby:" + stops.map((s) => s.bus_stop_code).join(",");
    if (sig !== nextSig) {
      sig = nextSig;
      rail.innerHTML = stops.map((s) => `<button type="button" class="duo-tile" data-kind="nearby" data-code="${esc(s.bus_stop_code)}"><span>${esc(s.description || s.bus_stop_code)}</span><em></em></button>`).join("");
    }
    stops.forEach((s) => {
      const code = s.bus_stop_code;
      const btn = rail.querySelector(`[data-code="${CSS.escape(code)}"]`);
      if (!btn) return;
      const t = nearTimes.get(code);
      let label = "…";
      if (t?.rows) label = fmtSoon(t.rows) || (s.distance_m != null ? fmtDist(s.distance_m) : "–");
      else if (t?.error) label = s.distance_m != null ? fmtDist(s.distance_m) : "–";
      else if (s.distance_m != null) label = fmtDist(s.distance_m);
      put(btn.querySelector("em"), label);
      const hit = S.view === "arrivals" && S.stop === code;
      btn.classList.toggle("on", hit);
      if (hit) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
  }

  // ── Mode: Checkpoints ──
  function cpLevelHtml(level) {
    if (level === "clear") return `<i class="go">Clear</i>`;
    if (level === "moderate") return `<i class="warn">Mod</i>`;
    if (level === "busy") return `<i class="bad">Busy</i>`;
    if (level === "jam") return `<i class="bad">Jam</i>`;
    return "–";
  }

  async function loadCp(force = false) {
    if (!isOn() || mode !== "checkpoints" || cpBusy) return;
    if (!force && _cpData && Date.now() - cpAt < 60_000) return;
    cpBusy = true;
    try {
      const d = await api("/api/checkpoint/traffic");
      _cpData = d;
      cpAt = Date.now();
      if (isOn() && mode === "checkpoints") renderCp();
    } catch {
      if (isOn() && mode === "checkpoints") renderCp();
    } finally {
      cpBusy = false;
    }
  }

  function renderCp() {
    if (!isOn() || mode !== "checkpoints") return;
    const d = _cpData;
    const hasCp = !!d?.carpark;
    const nextSig = "cp:" + (hasCp ? "5" : "4");
    const items = [
      { id: "wdl-out", cp: "woodlands", name: "Wdl → JB", val: cpLevelHtml(d?.woodlands?.levels?.out?.level) },
      { id: "wdl-in",  cp: "woodlands", name: "Wdl → SG", val: cpLevelHtml(d?.woodlands?.levels?.in?.level) },
      { id: "tuas-out", cp: "tuas",     name: "Tuas → JB", val: cpLevelHtml(d?.tuas?.levels?.out?.level) },
      { id: "tuas-in",  cp: "tuas",     name: "Tuas → SG", val: cpLevelHtml(d?.tuas?.levels?.in?.level) },
    ];
    if (hasCp) {
      const cp = d.carpark;
      const pct = cp.total > 0 ? Math.round((cp.available / cp.total) * 100) : 0;
      const cls = pct > 25 ? "go" : pct > 10 ? "warn" : "bad";
      items.push({ id: "mscp", cp: "woodlands", name: "29A MSCP", val: `<i class="${cls}">${cp.available}</i> lots` });
    }
    if (sig !== nextSig) {
      sig = nextSig;
      rail.innerHTML = items.map((it) => `<button type="button" class="duo-tile" data-kind="cp" data-cp="${esc(it.cp)}" data-id="${esc(it.id)}"><span>${esc(it.name)}</span><em></em></button>`).join("");
    }
    items.forEach((it) => {
      const btn = rail.querySelector(`[data-id="${CSS.escape(it.id)}"]`);
      if (!btn) return;
      put(btn.querySelector("em"), it.val);
      const hit = S.view === "checkpoint" && _cpTab === it.cp;
      btn.classList.toggle("on", hit);
      if (hit) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
  }

  // ── Shared refresh & clicks ──
  function render(allowScroll = false) {
    if (!isOn()) {
      if (sig) { sig = ""; rail.innerHTML = ""; }
      return;
    }
    if (mode === "saved") renderSaved(allowScroll);
    else if (mode === "nearby") renderNearby();
    else if (mode === "checkpoints") renderCp();
  }

  function refresh(forceFetch = false) {
    markOpts();
    if (!isOn()) {
      stopTimers();
      if (sig) { sig = ""; rail.innerHTML = ""; }
      return;
    }
    render(true);
    startTimers();
    if (mode === "saved" && S.token && S.view !== "saved") window.SavedMap?.loadTimes?.();
    else if (mode === "nearby") loadNearby(forceFetch);
    else if (mode === "checkpoints") loadCp(forceFetch);
  }

  rail.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]");
    if (act) {
      if (act.dataset.act === "signin") openSheet();
      else if (act.dataset.act === "locate") { switchView("arrivals"); _arrGeolocate(); }
      return;
    }
    const btn = e.target.closest(".duo-tile");
    if (!btn) return;
    const kind = btn.dataset.kind;
    if (kind === "saved") {
      const k = btn.dataset.key;
      if (S.view === "saved") { window.SavedMap?.go?.(k); return; }
      const p = (window.SavedMap?.places?.() || []).find((x) => x.key === k);
      if (!p) return;
      if (p.kind === "stop") loadStop(p.id);
      else if (p.kind === "mrt") _mrtOpenSaved(p.id);
      else _cpOpenSaved(p.id);
    } else if (kind === "nearby") {
      loadStop(btn.dataset.code);
    } else if (kind === "cp") {
      const cp = btn.dataset.cp;
      switchView("checkpoint");
      document.querySelector(`.cp-tab[data-cp="${cp}"]`)?.click();
    }
  });

  document.querySelectorAll("[data-rail-opt]").forEach((b) => {
    b.addEventListener("click", () => setMode(b.dataset.railOpt));
  });

  markOpts();
  window.DuoRail = {
    refresh,
    setMode,
    get mode() { return mode; },
    syncView() { render(true); },
    syncSaved() { if (isOn() && mode === "saved") renderSaved(true); },
    syncNearby() { if (isOn() && mode === "nearby") { renderNearby(); loadNearby(); } },
    syncCp() { if (isOn() && mode === "checkpoints") { if (_cpData) cpAt = Date.now(); renderCp(); } },
  };
  refresh(false);
})();
