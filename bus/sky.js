/* Kerbside: the real sky.
   Works out where the sun stands over Singapore right now and turns that into
   light for the 3D map: colour of the sunshine and the shade, the sky that
   glass reflects, the haze far away, a glow towards the sunset, and how many
   rooms still have the lights on. city3d.js, kerbside-3d.js and trees.js read
   it with SgSky.view(). It is worked out twice a minute, never per frame. */
(() => {
  const RAD = Math.PI / 180, LAT = 1.3521 * RAD, LNG = 103.8198, KEY = "sgbus_sky";
  const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t, ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  // sun height (degrees) -> light. amb = shade, sun = sunshine, fog = far away, h / z = sky low / high, glow = towards the sun
  const DAY = { amb: [.655, .69, .745], sun: [.62, .555, .43], fog: [.86, .905, .935], h: [.90, .94, .96], z: [.42, .64, .88], glow: [0, 0, 0], night: 0 };
  const P = [
    [24, DAY],
    [12, { amb: [.64, .65, .71], sun: [.96, .70, .42], fog: [.93, .89, .84], h: [.96, .90, .82], z: [.42, .60, .84], glow: [.10, .05, 0], night: 0 }],
    [5, { amb: [.62, .58, .65], sun: [1.30, .68, .28], fog: [.95, .79, .67], h: [1, .80, .58], z: [.46, .54, .76], glow: [.22, .07, -.10], night: 0 }],
    [0, { amb: [.56, .48, .59], sun: [.85, .34, .12], fog: [.84, .60, .59], h: [1, .62, .44], z: [.40, .40, .64], glow: [.36, .10, -.12], night: .14 }],
    [-4, { amb: [.42, .38, .56], sun: [0, 0, 0], fog: [.50, .40, .54], h: [.84, .48, .46], z: [.20, .24, .46], glow: [.40, .12, -.02], night: .58 }],
    [-8, { amb: [.30, .33, .50], sun: [0, 0, 0], fog: [.30, .30, .44], h: [.45, .32, .42], z: [.12, .15, .32], glow: [.16, .06, .04], night: 1 }],
    [-14, { amb: [.30, .33, .50], sun: [0, 0, 0], fog: [.30, .30, .44], h: [.30, .26, .38], z: [.10, .13, .28], glow: [0, 0, 0], night: 1 }],
  ], NFOG = [.115, .135, .175], REST = unit([-.6, -.8, 1.4]);
  const LIT = [[0, .7], [1, .5], [2, .26], [5, .2], [5.8, .46], [6.8, .5], [7.6, .3], [17.5, .4], [19.2, .9], [20, 1], [22.6, 1], [24, .7]];   // share of the rooms with the lights on, by hour
  function unit(v) { const l = Math.hypot(...v); return v.map((x) => x / l); }
  const at = (T, x) => { for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return mix(T[i - 1][1], T[i][1], (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
  // where the sun is: [east, north, up], good to a small part of a degree
  function sunAt(ms) {
    const d = ms / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * RAD, q = 280.459 + .98564736 * d, l = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD;
    const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l)), H = ((18.697374558 + 24.06570982441908 * d) * 15 + LNG) * RAD - ra;
    return [-Math.cos(dec) * Math.sin(H), Math.sin(dec) * Math.cos(LAT) - Math.cos(dec) * Math.cos(H) * Math.sin(LAT), Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(H)];
  }
  let on = true, forced = null, dir = REST, no = 0, last = "", light = null, dark = null, plain = null, nightMap = false; const subs = new Set();
  try { on = localStorage.getItem(KEY) !== "0"; } catch {}

  function work() {
    const real = Date.now(), day0 = Math.floor((real + 288e5) / 864e5) * 864e5 - 288e5, ms = forced == null ? real : day0 + forced * 36e5, hour = (ms - day0) / 36e5, s = sunAt(ms), alt = Math.asin(s[2]) / RAD;
    let i = 1; while (i < P.length - 1 && alt < P[i][0]) i++;
    const a = P[i - 1], b = P[i], t = Math.max(0, Math.min(1, (a[0] - alt) / (a[0] - b[0]))), c = {}; for (const k in DAY) c[k] = mix(a[1][k], b[1][k], t);
    const flat = Math.hypot(s[0], s[1]) || 1, az = [s[0] / flat, s[1] / flat];
    // Light for the shadows: never quite flat (shadows would cover everything) nor straight above (they would vanish),
    // and always a little from the south, the side you look at.
    let want = REST;
    if (c.night < 1) { const up = Math.max(24, Math.min(60, alt)) * RAD, y = Math.min(az[1], -.2), l = Math.hypot(az[0], y); want = [az[0] / l * Math.cos(up), y / l * Math.cos(up), Math.sin(up)]; }
    if (dir[0] * want[0] + dir[1] * want[1] + dir[2] * want[2] < Math.cos(1.5 * RAD) || (want === REST && dir !== REST)) { dir = want; no++; }
    const fog = mix(c.fog, NFOG, c.night), full = { amb: c.amb, sunC: c.sun, fog, h: c.h, z: c.z, glow: c.glow, night: c.night, az, sun: dir, no, lit: at(LIT, hour), dusk: ss(20, 0, alt) };
    light = full;
    // Dark theme: the same daylight as everyone. Only once it is fully night does it keep its own, slightly softer night light.
    const k = ss(.7, 1, c.night); dark = { ...full, amb: mix(c.amb, DAY.amb, k), sunC: mix(c.sun, DAY.sun, k), glow: c.glow.map((v) => v * (1 - .4 * k)) };
    const flip = nightMap ? c.night > .38 : c.night > .46, key = [alt.toFixed(2), full.lit.toFixed(2)].join(), was = nightMap; nightMap = flip;
    if (key !== last || flip !== was) { last = key; tell(); }
  }
  // light theme over a dark map, or dark theme over a bright one: panels let less of it through (styles.css)
  const panels = () => { const r = document.documentElement, d = themeDark(); if (on && !d && light.night > .1) r.dataset.sky = "dusk"; else if (on && d && !nightMap) r.dataset.sky = "day"; else delete r.dataset.sky; };
  const tell = () => { panels(); for (const f of subs) try { f(); } catch (e) { console.warn("sky", e); } };
  const flat = (night) => ({ amb: DAY.amb, sunC: DAY.sun, fog: night ? NFOG : DAY.fog, h: DAY.h, z: DAY.z, glow: DAY.glow, night, az: [-1, 0], sun: REST, no: -1, lit: 1, dusk: 0 });
  const themeDark = () => { const t = document.documentElement.dataset.theme; return t === "dark" || (!t && matchMedia("(prefers-color-scheme: dark)").matches); };

  const S = window.SgSky = {
    get on() { return on; },
    view() { const d = themeDark(); if (on) return d ? dark : light; plain ||= [flat(0), flat(1)]; return plain[d ? 1 : 0]; },
    nightMap: () => on && nightMap,                 // should the map under the city use its night colours?
    sub(f) { subs.add(f); return () => subs.delete(f); },
    set(hour) { forced = hour; work(); },           // try another hour (0-24); null = now
    turn(v) { on = !!v; try { on ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, "0"); } catch {} work(); tell(); mark(); },
    sunAt, panels, refresh: () => tell(),            // refresh: the theme changed, so everything takes its light again
    // the strip of sky above the map: coloured like the haze, warmer towards the sunset
    back(el, bearing) {
      if (!on) { el.style.background = ""; return; }
      const V = S.view(), stop = [-36, -18, 0, 18, 36].map((d) => { const a = (bearing + d) * RAD, w = Math.max(0, Math.sin(a) * V.az[0] + Math.cos(a) * V.az[1]) ** 2; return `rgb(${V.fog.map((v, i) => Math.round(255 * Math.min(1, v * .75 + .25 * (V.night > .99 ? NFOG[i] : V.h[i]) + V.glow[i] * w)))})`; });
      el.style.background = `linear-gradient(90deg, ${stop.join()})`;
    },
  };
  work();
  setInterval(() => { if (!document.hidden && forced == null && on) work(); }, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && on) work(); });
  const mark = () => document.querySelectorAll("[data-sky-opt]").forEach((b) => { const a = (b.dataset.skyOpt === "on") === on; b.classList.toggle("active", a); b.setAttribute("aria-pressed", a); });
  const wire = () => { document.querySelectorAll("[data-sky-opt]").forEach((b) => b.addEventListener("click", () => S.turn(b.dataset.skyOpt === "on"))); mark(); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", wire) : wire();
})();
