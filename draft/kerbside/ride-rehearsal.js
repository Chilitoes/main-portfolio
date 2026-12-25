/* Only for the draft page, never part of the live app: a made-up bus to try "Street level" at any hour.
   Adds a "Test ride" button. It drives a real route; nothing is sent, your own position is not used. */
(() => {
  const RIDES = [["74", "54279", "DD"], ["190", "08138", "SD"], ["851", "53159", "BD"]];   // service, a stop on it, kind of bus
  let n = 0;
  async function start(svc, stop, type, more) {
    if (LiveBuses._state.ride) LiveBuses.endRide();
    await _arrMapP; await _loadStopsCache?.(); await LiveBuses._layer();
    const g = navigator.geolocation, keep = g && g.watchPosition; if (g) try { g.watchPosition = () => 0; } catch {}
    const path = await LiveBuses._geo.ridePath(svc, stop), at = more?.s ?? (path.stops[path.from]?.s || 0) - 160, p = LiveBuses._geo.rideAt(path, Math.max(0, at));
    await LiveBuses.startRide({ svc, stop, type, load: "SDA", look: { design: 1 + n % 3, seed: .37 }, pos: p, ...more });
    if (g) try { g.watchPosition = keep; } catch {}
    const R = LiveBuses._state.ride; if (!R) return; clearInterval(R.lta);   // no live positions of the real bus
    _snapSheet("min"); const f = LiveBuses._geo.followPose(R.bus);
    _arrMap._gl.jumpTo({ center: [...Object.values(((q) => { const e = 111194.93; return { lng: LiveBuses._state.ref.lng + q.x / (e * Math.cos(LiveBuses._state.ref.lat * Math.PI / 180)), lat: LiveBuses._state.ref.lat + q.y / e }; })(f.at))], zoom: f.zoom, pitch: f.pitch, bearing: f.bear, padding: LiveBuses._geo.followPadding() });
    LiveBuses._state.follow = null; LiveBuses._follow(R.bus);
  }
  // a new position, m metres further on (or back)
  const shift = (m) => { const R = LiveBuses._state.ride; if (R) R.anchor = { s: R.sDisp + m, t: Date.now() }; };
  window.KerbsideRehearsal = { start, shift };
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: "Test ride" });
  b.style.cssText = "position:fixed;right:12px;top:calc(env(safe-area-inset-top) + 190px);z-index:60;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:#1f6f3a;color:#fff;font:700 16px/1 system-ui,sans-serif;box-shadow:0 3px 14px rgba(0,0,0,.28);cursor:pointer";
  b.addEventListener("click", () => { const [svc, stop, type] = RIDES[n++ % RIDES.length]; start(svc, stop, type).catch((e) => toast("Test ride: " + e.message)); });
  document.body.appendChild(b);
})();
