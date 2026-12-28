/*
 * Dig: flip through records standing in a wooden crate. Scrolling tips the front record toward you
 * and brings the next one up; tapping the front record lifts it out of the crate, slides the vinyl
 * out of its sleeve in its real colour (from the Discogs pressing notes) and shows its details.
 *
 * The scroller holds one invisible snap point per record (STEP px each). A sticky 3D stage sits on
 * top and positions every sleeve from the scroll position, so iPhone momentum and snapping are native.
 * After the last record, scrolling carries on down the page.
 */
const Dig = (() => {
  const STEP = 110; // matches .dig-snap height
  const STEP_X = 70; // sideways: matches .sideways .dig-snap width
  const VISIBLE_BEHIND = 9;
  const VISIBLE_FRONT = 3;

  // ---------- vinyl colours ----------
  // Base colours for words Discogs uses in pressing descriptions.
  const COLORS = {
    // reds
    red: '#d8342a', scarlet: '#e8341c', crimson: '#b5122e', cherry: '#c2102e', ruby: '#a3122a', blood: '#8e1020', wine: '#6b1430',
    oxblood: '#5c1220', maroon: '#6a1a24', burgundy: '#6a1a2c', brick: '#a0412d', rust: '#b04a1e',
    // pinks & purples
    pink: '#ff7eb6', 'hot pink': '#ff2e93', 'baby pink': '#ffc2da', rose: '#f29bb8', blush: '#f6c3c9', salmon: '#fa8f78', fuchsia: '#e0259f',
    magenta: '#d63ca6', raspberry: '#c2185b', purple: '#7d45c9', violet: '#8a4bd6', lavender: '#b9a0e8', lilac: '#c8a2e0', mauve: '#b07aa1',
    plum: '#7a3b69', grape: '#6e3fa3', indigo: '#3f3fa8', orchid: '#d070d0',
    // blues
    blue: '#2f6bff', 'crystal blue': '#1d5ee8', 'sky blue': '#9fd6ff', sky: '#9fd6ff', 'light blue': '#8ccaff', 'baby blue': '#b5dcff',
    'royal blue': '#2747d6', 'electric blue': '#1a8cff', 'ocean blue': '#1a6fa8', 'sea blue': '#1f7fb8', navy: '#1f2f6b', cobalt: '#1f4fd1',
    sapphire: '#1b3fa8', cyan: '#3fd0e8', aqua: '#4fd1d9', turquoise: '#2ec4c4', teal: '#1f9e9a', ice: '#cfeefe', denim: '#4a6fa5',
    // greens
    green: '#2fa86a', 'forest green': '#1f6b3a', 'dark green': '#1d5a35', 'light green': '#90e0a0', emerald: '#169a5a', jade: '#2e9e7a',
    mint: '#8fe3c0', seafoam: '#93e0c8', 'sea glass': '#a8d8c8', 'coke bottle': '#9fcfb6', 'cola bottle': '#9fcfb6', sage: '#a3b899',
    olive: '#7d8a3a', lime: '#9bdc3c', 'neon green': '#57ff3c', glow: '#c8ff9e', khaki: '#b8a76a',
    // yellows & oranges
    yellow: '#f6cd2b', lemon: '#fff15a', canary: '#ffe032', mustard: '#d3a52a', gold: '#c99a2e', amber: '#e89c1c', honey: '#e5a83a',
    orange: '#ff7a1f', tangerine: '#ff8c2a', 'burnt orange': '#c9541c', peach: '#ffb48a', apricot: '#ffbc7a', coral: '#ff7a6a', copper: '#b8733f',
    // browns & neutrals
    brown: '#7a4a2a', chocolate: '#4e2a17', coffee: '#5b3a24', tan: '#c49a6c', bronze: '#9c6b30', beige: '#d9c7a4', sand: '#d8c39a',
    cream: '#efe2c4', ivory: '#f3ecd8', bone: '#e6dcc6', white: '#f1eee8', silver: '#bfc4ca', grey: '#8d9196', gray: '#8d9196',
    charcoal: '#3c3f44', slate: '#5f6b7a', smoke: '#6c6f74', black: '#141414', clear: '#dfe8ec', crystal: '#d8eef7',
  };
  // Words that shift a colour's shade ("light pink", "dark blue", "neon green").
  const MODS = { light: 1.35, pale: 1.45, pastel: 1.5, baby: 1.45, soft: 1.25, dark: 0.6, deep: 0.62, midnight: 0.45, dusty: 0.85, neon: 1.15, bright: 1.12 };
  const NAMES = Object.keys(COLORS).sort((a, b) => b.length - a.length); // "light blue" before "blue"
  const SEE_THROUGH = /\b(clear|crystal|transparent|translucent|see[- ]through|glass|ice|smoke|coke bottle|cola bottle|sea glass)\b/i;

  const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgba = (h, a) => `rgba(${hexToRgb(h).join(',')},${a})`;
  // >1 mixes toward white, <1 toward black. Returns #rrggbb so it works everywhere a hex is expected.
  function tint(h, f) {
    const c = hexToRgb(h).map((v) => (f >= 1 ? v + (255 - v) * Math.min(0.85, (f - 1) * 1.4) : v * f));
    return '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  }
  const shade = (h, f) => `rgb(${hexToRgb(h).map((v) => Math.round(v * f)).join(',')})`;

  // Colours named in a description, in the order they appear ("Red & Black Splatter" -> red, black).
  function colorsIn(text) {
    // "Blue [Sky Blue Translucent]": the bracketed part is the exact shade, so read that first.
    const inner = (text || '').match(/\[([^\]]+)\]/);
    if (inner) {
      const exact = colorsIn(inner[1]);
      if (exact.length) return exact;
    }
    const t = ` ${(text || '').toLowerCase()} `;
    const found = [];
    let rest = t;
    for (const n of NAMES) {
      const re = new RegExp(`[^a-z]${n}[^a-z]`);
      if (re.test(rest)) {
        found.push({ name: n, at: t.search(re) });
        rest = rest.replace(re, ' ');
      }
    }
    // A colour word that only qualifies another ("crystal blue", "clear red") is a finish, not a colour.
    const real = found.filter((f) => !(['clear', 'crystal'].includes(f.name) && found.length > 1))
      // "crystal blue" / "sky blue" are their own shade, not also plain blue.
      .filter((f, _, all) => !(f.name === 'blue' && all.some((g) => g.name === 'crystal blue' || g.name === 'sky blue' || g.name === 'light blue' || g.name === 'baby blue')));
    return real.sort((a, b) => a.at - b.at).map((f) => {
      // A modifier just before the colour ("light pink", "dark green") lightens or darkens it.
      const before = t.slice(Math.max(0, f.at - 9), f.at + 1);
      const mod = Object.keys(MODS).find((m) => new RegExp(`\\b${m}\\s*$`).test(before));
      return mod ? tint(COLORS[f.name], MODS[mod]) : COLORS[f.name];
    });
  }

  // Swatch colour for a Discogs colour description ("Light Blue Translucent" -> light blue), or null.
  const colorFor = (text) => colorsIn(text)[0] || null;

  /* CSS background for a disc: grooves over the pressing's colour. Handles translucent ("Crystal Blue"),
     splatter, marble/swirl, half-and-half and picture discs. `text` is the Discogs colour description. */
  function vinylLook(text, coverUrl) {
    const t = (text || '').toLowerCase();
    const grooves = 'repeating-radial-gradient(circle at 50% 50%, rgba(0,0,0,.22) 0 .35%, rgba(255,255,255,.03) .45% .9%, transparent 1% 1.6%)';
    if (/picture disc/.test(t) && coverUrl) {
      return { background: `${grooves}, url("${coverUrl}") center / cover`, translucent: false };
    }
    const cols = colorsIn(t);
    if (!cols.length || (cols.length === 1 && cols[0] === COLORS.black)) {
      return { background: `${grooves}, radial-gradient(circle, #1c1c1c 0 60%, #0f0f0f 100%)`, translucent: false, black: true };
    }
    const a = cols[0];
    const b = cols[1] || (a === COLORS.white || a === COLORS.cream ? COLORS.black : COLORS.white);
    const clear = SEE_THROUGH.test(t);
    const onlyClear = clear && (a === COLORS.clear || a === COLORS.crystal);
    const fill = clear ? rgba(a, onlyClear ? 0.3 : 0.6) : a;
    const edge = clear ? rgba(a, onlyClear ? 0.45 : 0.78) : shade(a, 0.78);
    let base = `radial-gradient(circle, ${fill} 0 56%, ${edge} 100%)`;
    if (/splatter|splatt|speckle/.test(t)) {
      const dots = [[22, 30, 6], [68, 24, 4], [74, 62, 7], [35, 72, 5], [52, 44, 3], [18, 58, 4], [60, 82, 3], [84, 42, 3], [40, 18, 3], [28, 46, 2], [64, 50, 2]]
        .map(([x, y, r]) => `radial-gradient(circle at ${x}% ${y}%, ${b} 0 ${r}%, transparent ${r + 0.7}%)`).join(', ');
      base = `${dots}, ${base}`;
    } else if (/marble|swirl|galaxy|tie[- ]dye|haze|smoke/.test(t)) {
      const c = cols.length > 1 ? cols : [a, shade(a, 0.55)];
      const ring = [...c, ...c, c[0]];
      base = `conic-gradient(from 30deg, ${ring.map((x, i) => `${x.startsWith('#') && clear ? rgba(x, 0.65) : x} ${(i / (ring.length - 1)) * 100}%`).join(', ')})`;
    } else if (cols.length > 1 && (/half|split|a\/b|side/.test(t) || /[a-z]\s*(\/|&|\+|\band\b)\s*[a-z]/.test(t))) {
      // Two colours named together ("Pink/Blue", "Red & Black") is a half-and-half disc.
      base = `linear-gradient(90deg, ${fill} 0 50%, ${clear ? rgba(b, 0.6) : b} 50% 100%)`;
    }
    return { background: `${grooves}, ${base}`, translucent: clear };
  }

  // ---------- the crate ----------
  // Apple artwork comes at 1200px; a sleeve in the crate is at most ~290pt, so 800px is plenty on a 3x
  // screen and a third of the memory per record. The pulled-out record still uses the full size.
  const sleeveArt = (url) => (url ? String(url).replace(/\/\d{3,4}x\d{3,4}bb\.(jpg|png|webp)$/, '/800x800bb.$1') : url);

  // Small covers for the spines on the shelf.
  const spineArt = (r) => { const u = r.hdCover || ''; return /\/\d{3,4}x\d{3,4}bb\./.test(u) ? u.replace(/\/\d{3,4}x\d{3,4}bb\.(jpg|png|webp)$/, '/200x200bb.$1') : r.thumb || r.cover || u; };

  function mount(root, records, { art, esc, money, pctHtml, pct, onDetails, tracks, maxHeight }) {
    if (!records.length) {
      root.innerHTML = '<div class="empty"><h3>Nothing to dig through</h3><p>Add some records first.</p></div>';
      return;
    }
    const isMouse = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    root.innerHTML = `
      <div class="dig">
        <div class="dig-info" aria-live="polite"><span class="mini-disc"></span><div style="min-width:0;flex:1"><div class="t"></div><div class="a"></div></div><div class="v"></div></div>
        <div class="dig-frame">
        <span class="dig-hint">Scroll to flip · ${isMouse ? 'click' : 'tap'} to pull out</span>
        <div class="dig-nav">
          <button type="button" class="dig-step dig-prev" aria-label="Previous record">‹</button>
          <span class="dig-count"></span>
          <button type="button" class="dig-step dig-next" aria-label="Next record">›</button>
        </div>
        <button type="button" class="dig-wall" hidden><svg viewBox="0 0 20 16" width="18" height="15" aria-hidden="true"><path d="M1 15h18M2.5 13V2.5h2.2V13zM6 13V1.5h2.2V13zM9.5 13V3h2.2V13zM13.2 12.9l1.6-10.2 2.2.4-1.6 10.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>All on the shelf</button>
        <div class="dig-scroller" tabindex="0" aria-label="Crate: scroll to flip through records, press Enter to pull one out">
          <div class="dig-stage">
            ${records.map((r, i) => `<div class="dig-sleeve" data-i="${i}"><div class="peek"><div class="peek-label"></div><div class="peek-sheen"></div></div><div class="face">${art(sleeveArt(r.hdCover) || r.cover || r.thumb, r.title)}</div><div class="spine-flat"><span>${esc(r.title)} · ${esc(r.artist)}</span></div><div class="shade"></div></div>`).join('')}
            <div class="dig-crate"></div>
          </div>
          ${records.map(() => '<div class="dig-snap"></div>').join('')}
          <div class="dig-tail"></div>
        </div>
        </div>
      </div>`;
    const scroller = root.querySelector('.dig-scroller');
    const sleeves = [...root.querySelectorAll('.dig-sleeve')];
    // Each sleeve's record, in its real colour, with the cover art on its label.
    const looks = records.map((r) => vinylLook(r.colored ? r.color || r.format : '', r.cover).background);
    const peeks = sleeves.map((el, i) => {
      const r = records[i];
      const peek = el.querySelector('.peek');
      peek.style.background = looks[i];
      const url = sleeveArt(r.hdCover) || r.cover || r.thumb;
      // No picture is asked for until ready() says so: twelve covers at once would hold up the first one.
      const img = el.querySelector('.face img');
      if (img) { img.dataset.src = img.getAttribute('src'); img.removeAttribute('src'); }
      if (url) el.dress = () => {
        const css = `url("${String(url).replace(/"/g, '%22')}")`;
        // The centre shows the record's real label photo (from Discogs) when there is one.
        peek.querySelector('.peek-label').style.backgroundImage = r.labelImg ? `url("${String(r.labelImg).replace(/"/g, '%22')}")` : css;
        // Spines take their colour from the cover (stretched and darkened in CSS).
        el.querySelector('.spine-flat').style.backgroundImage = css;
      };
      return peek;
    });
    // Covers a few records ahead are fetched and unpacked before they come into view, so none is unpacked mid-swipe.
    // On opening, only the front ones: then the 3D crate, then the rest.
    const asked = new Set();
    let reach = 2;
    const ready = (i, around = reach) => {
      for (let k = Math.max(0, i - around); k <= Math.min(records.length - 1, i + around); k++) {
        if (asked.has(k)) continue;
        asked.add(k);
        if (sleeves[k].dress) sleeves[k].dress();
        const img = sleeves[k].querySelector('.face img');
        if (img) {
          img.loading = 'eager'; img.decoding = 'async'; if (k === i) img.fetchPriority = 'high';
          img.src = img.dataset.src; if (img.decode) img.decode().catch(() => {});
        }
      }
    };
    const readyAll = () => { if (reach < 14) { reach = 14; ready(Math.max(0, current)); } };
    // Looked up once: layout() runs every frame while scrolling, so it only writes styles.
    const shades = sleeves.map((el) => el.querySelector('.shade'));
    const shown = sleeves.map(() => true);
    const risen = sleeves.map(() => true);
    let sw = 260; // sleeve width, read from CSS on resize (reading it per frame forces a style recalc)
    const info = {
      t: root.querySelector('.dig-info .t'), a: root.querySelector('.dig-info .a'), v: root.querySelector('.dig-info .v'),
      n: root.querySelector('.dig-count'), disc: root.querySelector('.mini-disc'),
      prev: root.querySelector('.dig-prev'), next: root.querySelector('.dig-next'),
    };
    let current = -1;
    let scene = null; // the 3D crate and turntable (dig3d.js), once loaded
    let frame = null;
    // Sideways when the crate is clearly wider than tall (Duo landscape, desktop): records stand side by
    // side, edge-on, and the one in the middle turns to face you. Otherwise front-to-back.
    let sideways = false;
    let tall = false; // portrait phone layout, set in sizeTail
    const step = () => (sideways ? STEP_X : STEP);
    const axis = () => (sideways ? 'scrollLeft' : 'scrollTop');
    // How the crate moves. Its place (`at`, in records) and speed are kept here and drawn once a frame; the page's own
    // scrolling is not used while it moves, because that goes in whole pixels and one pixel moves the front cover by
    // several. One `drive` at a time says where to go next: a finger or trackpad (hand), a glide, or the shuffle. Each
    // starts from the place and speed the last one left, so nothing jumps when one takes over from another.
    let at = null, speed = 0, seen = 0, moved = 0;
    let drive = null, hold = null, goal = null; // hold.to: where the hand is; goal: the record a glide ends on
    let own = NaN; // the scroll position written here, so its scroll event is not taken for somebody scrolling
    const last = records.length - 1;
    const inside = (x) => Math.max(0, Math.min(last, x));
    const target = () => scroller[axis()] / step();
    const pos = () => (at == null ? target() : at);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wake = () => { if (!frame) { seen = performance.now() - 16; frame = requestAnimationFrame(layout); } };
    // Follow a place with a speed of its own: even steps from uneven input, without falling behind (critically damped).
    function chase(to, dt, slack) {
      at += speed * dt;
      const off = to - at, a = 1 - Math.exp(-dt / slack), b = 2 - a - 2 * Math.sqrt(1 - a);
      at += a * off; speed += (b * off) / dt;
    }
    const sync = () => { own = Math.round(at * step()); scroller[axis()] = own; };
    function move(now) { // true while there is more to come
      const dt = Math.min(0.05, Math.max(0.004, (now - seen) / 1000));
      let more, d = drive;
      if (d) {
        while ((more = d(now, dt)), drive && drive !== d) d = drive; // a hand that lets go hands over to a glide in the same frame
        if (!more) { drive = goal = null; sync(); }
      } else { // somebody scrolled it: the keyboard, a screen reader
        const to = target();
        if (at == null || still.matches || Math.abs(to - at) > 3) { at = to; speed = 0; more = false; } else {
          chase(to, dt, 0.045);
          more = now - moved < 60 || Math.abs(to - at) > 0.002 || Math.abs(speed) > 0.05;
          if (!more) { at = to; speed = 0; }
        }
      }
      seen = now;
      return more;
    }
    // Safari (iPhone, iPad, Mac) draws a page 60 times a second at most, but can run a prepared animation at the screen's
    // full rate: there the 3D crate gets each glide whole (ride() in dig3d.js). This drive still says where the crate is.
    const handOver = !!scroller.animate && CSS.supports('font', '-apple-system-body');
    let ridden = null;
    // One slowing-down movement that ends exactly on a record. It starts at the present speed; `quick` is how briskly it settles.
    function glideTo(i, quick = 10) {
      const T = inside(i), x0 = pos(), D = T - x0;
      hold = null;
      if (still.matches) { at = T; speed = 0; drive = goal = null; sync(); return wake(); }
      // Twice speed over distance: it leaves the finger without speeding up or slowing down first.
      const W = Math.min(14, Math.max(quick, speed * D > 0 ? (2 * speed) / D : 0));
      const most = W * Math.abs(D) + 9; // at the ends of the crate: past the last record by a little at most
      const v0 = Math.max(-most, Math.min(most, speed)), B = W * D - v0;
      at = x0; goal = T;
      if (!frame) wake();
      const t0 = seen;
      const place = (t) => T - (D + B * t) * Math.exp(-W * t), pace = (t) => (v0 + W * B * t) * Math.exp(-W * t); // t in seconds
      const going = (t) => Math.abs(T - place(t)) > 0.003 || Math.abs(pace(t)) > 0.04;
      drive = (now) => {
        const t = Math.max(0, now - t0) / 1000;
        if (going(t)) { at = place(t); speed = pace(t); return true; }
        at = T; speed = 0; return false;
      };
      if (scene && handOver) {
        let end = 0; while (end < 5 && (going(end) || going(end + 0.05))) end += 1 / 60;
        ridden = scene.ride((ms) => (ms >= end * 1000 ? T : place(ms / 1000)), end * 1000, t0) ? drive : null;
      }
    }
    function goTo(i, smooth = true) {
      if (smooth) return glideTo(i, Math.abs(i - pos()) > 1.6 ? 7.5 : 10);
      drive = hold = goal = null; at = inside(i); speed = 0; sync(); wake();
    }
    const base = () => (goal != null ? goal : current < 0 ? 0 : current); // several taps in a row add up
    if (info.prev) info.prev.addEventListener('click', (e) => { e.stopPropagation(); goTo(base() - 1); });
    if (info.next) info.next.addEventListener('click', (e) => { e.stopPropagation(); goTo(base() + 1); });

    function placeUpright(el, i, d, f) {
      let rot, z, y, shadeA, opacity = 1;
      if (d >= 0) {
        // Standing in the crate, leaning back a little, further ones deeper and darker.
        rot = 6;
        z = -d * 46;
        y = -d * 9;
        shadeA = Math.min(0.55, d * 0.07);
      } else {
        // Flipped forward toward you.
        const t = Math.min(1, -d);
        const extra = Math.max(0, -d - 1);
        rot = 6 - t * 84 - extra * 3;
        z = t * 26 + extra * 10;
        y = t * 6;
        shadeA = 0.1 + t * 0.15;
        opacity = Math.max(0, 1 - t * 1.15); // fades as it tips toward you (nothing in front hides it now)
      }
      const near = Math.max(0, 1 - Math.abs(d) * 1.5);
      const rise = near * near * (3 - 2 * near);
      const lift = d >= 0 ? rise * 0.025 : 0;
      el.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${rot}deg) scale(${1 + lift})`;
      el.style.zIndex = String(d >= 0 ? 1000 - Math.round(d * 10) : 1000 + Math.round(-d * 10));
      return { shadeA, opacity, rise };
    }

    function placeSideways(el, i, d, w) {
      // 3D row: the middle record faces you; the ones beside it turn towards the middle and recede, so you
      // see part of the previous and next covers, then a stack of further ones behind them.
      const ad = Math.abs(d), sgn = Math.sign(d) || 1;
      let x, rot, z;
      if (ad < 1) {
        // (No stop at the front, and the row's own speed beside it: see stand() in dig3d.js.)
        const e = ad * ad * (3 - 2 * ad), on = ad * (1 - ad) * (1 - ad);
        x = sgn * w * (0.66 * e + 0.35 * on + 0.2 * ad * ad * (ad - 1));
        rot = -sgn * (e + 0.4 * on) * 52;
        z = -e * 140;
      } else {
        x = sgn * (w * 0.66 + (ad - 1) * w * 0.2);
        rot = -sgn * 52;
        z = -140 - (ad - 1) * 30;
      }
      // perspective() on the element itself: Safari ignores the stage's shared perspective here.
      el.style.transform = `translateX(${x}px) perspective(900px) translateZ(${z}px) rotateY(${rot}deg)`;
      el.style.zIndex = String(1000 - Math.round(ad * 10));
      const near = Math.max(0, 1 - ad * 1.6);
      return { shadeA: Math.min(0.55, ad * 0.16), opacity: tall ? (ad > 3.5 ? Math.max(0, 4.5 - ad) : 1) : ad > 6 ? Math.max(0, 7 - ad) : 1, rise: near * near * (3 - 2 * near) };
    }

    function layout(now) {
      frame = null;
      if (now == null) { drive = hold = goal = at = null; speed = 0; } // drawn at once: the first time, or without 3D again
      else if (move(now) && !frame) frame = requestAnimationFrame(layout);
      const f = pos();
      if (scene) scene.flip(f, !!drive && drive === ridden);
      else sleeves.forEach((el, i) => {
        const d = i - f;
        const hidden = sideways ? Math.abs(d) > (tall ? 4.5 : 7.5) : d > VISIBLE_BEHIND || d < -VISIBLE_FRONT; // phones show ~4 each side
        if (hidden === shown[i]) { el.style.display = hidden ? 'none' : ''; shown[i] = !hidden; }
        if (hidden) return;
        const { shadeA, opacity, rise } = sideways ? placeSideways(el, i, d, sw) : placeUpright(el, i, d, f);
        // The front record rises out of its sleeve, turning with the scroll; it tucks back in as it passes.
        // Sideways the sleeve has thickness, so the record sits halfway into it. A record fully inside its
        // sleeve can't be seen, so it isn't touched.
        if (rise > 0 || risen[i]) peeks[i].style.transform = `translateY(${-rise * (tall ? 24 : sideways ? 34 : 44)}%) rotate(${(f * 70 + i * 47) % 360}deg)`;
        risen[i] = rise > 0;
        el.style.opacity = opacity;
        shades[i].style.opacity = shadeA;
      });
      const idx = Math.max(0, Math.min(records.length - 1, Math.round(f)));
      if (idx !== current) {
        current = idx;
        const r = records[idx];
        info.t.textContent = r.title;
        info.a.textContent = [r.artist, r.year, r.colored ? r.color || 'Coloured' : ''].filter(Boolean).join(' · ');
        info.v.innerHTML = r.value != null ? money(r.value) : 'No listings';
        info.n.textContent = `${idx + 1} / ${records.length}`;
        if (info.prev) info.prev.disabled = idx <= 0;
        if (info.next) info.next.disabled = idx >= records.length - 1;
        info.disc.style.background = looks[idx];
        ready(idx);
        // Little pop on the mini disc. Web Animations, not a class toggle: restarting a CSS animation needs a
        // forced layout of the whole page, every time a record passes the front.
        if (info.disc.animate) info.disc.animate([{ transform: 'scale(.7) rotate(-120deg)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.22,1.28,.36,1)' });
      }
    }
    // Room after the last snap point so the last record can reach the front, whatever the crate's size.
    const tail = root.querySelector('.dig-tail');
    const stage = root.querySelector('.dig-stage');
    // The crate fills exactly the rest of the screen (above the phone's bottom bar) when there's room.
    // It only takes sideways swipes, so swiping up or down over it still scrolls the page.
    const fit = () => {
      const nav = document.querySelector('.nav').getBoundingClientRect();
      // The visible height (an iPhone Home Screen app can report innerHeight taller than what's on screen).
      const screenH = Math.min(window.innerHeight, window.visualViewport ? window.visualViewport.height : Infinity);
      const bottomGap = nav.top > screenH / 2 && nav.top < screenH ? screenH - nav.top + 12 : 16;
      const top = scroller.getBoundingClientRect().top + window.scrollY;
      // Fill the rest of the screen when there's room; on pages with more above the crate (a friend's
      // profile on a phone), make it a screen-high crate instead, so it's never cut off by the nav.
      const rest = Math.round(screenH - top - bottomGap);
      // (Under the slim bar that slides in at the top once the header has scrolled away.)
      const bar = document.querySelector('.crate-bar');
      const barH = bar && getComputedStyle(bar).display !== 'none' ? bar.offsetHeight : 0;
      let h = rest >= 340 ? rest : Math.max(300, Math.round(screenH - bottomGap - barH - 16));
      if (maxHeight) h = Math.min(h, maxHeight); // a crate embedded in a page (the signed-out sample)
      if (scroller.style.height !== h + 'px') { scroller.style.height = h + 'px'; stage.style.height = h + 'px'; }
      stage.style.marginBottom = sideways ? '0' : -h + 'px';
    };
    const sizeTail = () => {
      const keep = current < 0 ? 0 : current;
      fit();
      const wasSideways = sideways;
      sideways = true; // the 3D side-by-side row everywhere, portrait phones included
      scroller.classList.toggle('sideways', sideways);
      stage.style.marginBottom = sideways ? '0' : -scroller.clientHeight + 'px';
      tail.style.height = sideways ? '' : Math.max(0, scroller.clientHeight - STEP) + 'px';
      tail.style.width = sideways ? Math.max(0, scroller.clientWidth - STEP_X) + 'px' : '';
      // Sleeve size from the crate's size: sleeves stand 15% up from the bottom and the record can rise 44%
      // of a sleeve out of the top, so keep 1.5 sleeves (plus a margin) under the top edge. Sideways, leave
      // room for the neighbours fanned out on each side.
      const h = stage.clientHeight, w = stage.clientWidth;
      // Portrait phones get a bigger front record (70% of the width); wider screens keep room for the neighbours.
      // Portrait phones: records sit lower and the vinyl rises a bit less, so the front record can be bigger.
      tall = w / h < 1.15; // the crate on a portrait phone is about square
      scroller.classList.toggle('tall', tall);
      const size = Math.max(150, Math.min(w / h > 1.25 ? w * 0.4 : tall ? w * 0.72 : w * 0.6, tall ? (h - 80) / 1.24 : (h * 0.9 - 40) / (sideways ? 1.36 : 1.5), 540));
      if (Math.round(size) !== sw || !stage.style.getPropertyValue('--sw')) { sw = Math.round(size); stage.style.setProperty('--sw', sw + 'px'); }
      // Portrait phones: centre the record (sleeve plus the vinyl rising out of it) in the crate.
      if (tall) stage.style.setProperty('--tall-bottom', Math.max(10, Math.round((h - size * 1.24) / 2)) + 'px');
      stage.style.setProperty('--th', Math.max(12, Math.round(size * 0.075)) + 'px'); // sleeve thickness (sideways)
      if (wasSideways !== sideways) goTo(keep, false);
      if (scene) scene.size();
    };
    sizeTail();
    // Rotating (the Duo) fires resize before the bottom bar has moved: measure again once it has settled.
    // Only when the screen really changed size: iOS fires these while its toolbars slide during scrolling,
    // and re-sizing the crate then redraws every record (that was the lag).
    let settle = null, lastSize = '', resized = -1e4;
    const screenKey = () => `${window.innerWidth}x${Math.round(window.visualViewport ? window.visualViewport.height : window.innerHeight)}`;
    const refit = () => {
      const key = screenKey();
      if (key === lastSize) return;
      lastSize = key;
      // The browser moves the scroll position when the width changes: the crate stays at its record, and puts it back.
      const place = () => { sizeTail(); if (!drive) { at = Math.max(0, current); speed = 0; sync(); } wake(); };
      resized = performance.now(); place();
      clearTimeout(settle);
      settle = setTimeout(place, 350);
    };
    lastSize = screenKey();
    window.addEventListener('resize', refit);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    scroller.addEventListener('scroll', () => {
      if (drive || Math.abs(scroller[axis()] - own) < 1.5 || performance.now() - resized < 340) return;
      own = NaN; moved = performance.now(); wake();
    }, { passive: true });

    // ---------- a finger, the mouse, the wheel ----------
    const REACH = 60; // pixels of finger for one record
    const hand = (now, dt) => {
      if (hold.wheel && now - lastWheel > 90) { letGo(); return true; } // the trackpad has gone quiet
      if (still.matches) { at = hold.to; speed = 0; } else chase(hold.to, dt, 0.028 + 0.055 / (1 + ((hold.to - at) / 0.07) ** 2)); // steadier for small steps (a slow finger moves by one pixel or none), quick for a flick
      return true;
    };
    const take = (wheel) => { at = pos(); goal = null; hold = { to: at, wheel }; drive = hand; wake(); };
    // Past either end the crate gives a little and comes back.
    const give = (x) => (x < 0 ? -0.35 * (1 - Math.exp(x)) : x > last ? last + 0.35 * (1 - Math.exp(last - x)) : x);
    // Let go: on with the speed it had, to the record that speed reaches (as far as an iPhone page would run on), and at
    // least the next one after a clear push.
    function letGo(push = 0) {
      const x = pos(), v = Math.max(-60, Math.min(60, speed)), way = v > 0.9 || push > 0.25 ? 1 : v < -0.9 || push < -0.25 ? -1 : 0;
      let to = Math.round(x + v * 0.5);
      if (hold && hold.wheel) to = Math.round(hold.to); // a trackpad has already slowed down by itself
      else if (way > 0) to = Math.max(to, Math.ceil(x - 0.02)); else if (way < 0) to = Math.min(to, Math.floor(x + 0.02));
      speed = v; glideTo(to, 4 + 5 / (1 + v * v / 9));
    }
    let drag = null, noTap = 0;
    const press = (x, y, slack) => {
      const caught = !!drive && Math.abs(speed) > 0.8; // a finger on a moving crate stops it, and isn't a tap on a record
      const carry = caught && !shuffling() ? speed : 0;
      if (caught || shuffling()) { take(); hold.to = inside(at + speed * 0.06); } // braked, over a short distance
      drag = { x, y, from: 0, began: 0, moved: false, caught, carry, since: performance.now(), slack, trail: [] };
    };
    const grab = (x, when) => { // from here on, so it doesn't jump by the distance it waited for
      drag.moved = true; drag.x = x; take(); drag.from = drag.began = hold.to; drag.trail = [[when, x]];
      scroller.classList.add('dragging');
    };
    const pullTo = (x, when) => {
      if (!hold) return;
      hold.to = give(drag.from - (x - drag.x) / REACH);
      drag.trail.push([when, x]); if (drag.trail.length > 16) drag.trail.shift();
    };
    const lift = (when = performance.now()) => {
      const d = drag; drag = null;
      if (!d) return;
      scroller.classList.remove('dragging');
      if (d.moved || d.caught) noTap = performance.now() + 350;
      if (!hold || hold.wheel) return;
      if (d.moved) {
        // The finger's own speed over its last moments: what the crate is drawn with runs a little behind in a short flick.
        const q = d.trail.filter(([t]) => when - t < 110), a = q[0], z = q[q.length - 1];
        if (!q.length || when - z[0] > 80) speed = 0; // it had stopped before it let go
        else if (z[0] - a[0] > 20) speed = -(z[1] - a[1]) / REACH / ((z[0] - a[0]) / 1000);
        // Flick after flick in one direction adds up, so a long way through the crate is one movement.
        if (speed * d.carry > 0 && performance.now() - d.since < 500) speed += d.carry * 0.6;
      }
      letGo(d.moved ? hold.to - d.began : 0);
    };
    // Fingers. A thumb draws an arc, so a swipe counts as sideways up to about 60 degrees.
    // From then on it is kept from the page (preventDefault): otherwise the page takes over halfway and the swipe is lost.
    let finger = null;
    const tallPage = () => document.documentElement.scrollHeight > window.innerHeight + 4;
    const mine = (e) => [...e.changedTouches].find((t) => t.identifier === finger);
    scroller.addEventListener('touchstart', (e) => {
      if (scene && scene.open) return;
      if (e.touches.length > 1) { finger = null; lift(); return; } // two fingers: zoom
      const t = e.changedTouches[0]; finger = t.identifier; press(t.clientX, t.clientY, 5);
    }, { passive: true });
    scroller.addEventListener('touchmove', (e) => {
      const t = finger != null && drag && mine(e); if (!t) return;
      if (!drag.moved) {
        const dx = Math.abs(t.clientX - drag.x), dy = Math.abs(t.clientY - drag.y);
        if (!e.cancelable) { finger = null; lift(); return; } // the page is scrolling already
        if (Math.max(dx, dy) < drag.slack || (dx < dy * 0.6 && tallPage())) return; // still a tap, or up and down so far
        grab(t.clientX, e.timeStamp);
      } else pullTo(t.clientX, e.timeStamp);
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    const off = (e) => { if (finger != null && mine(e)) { finger = null; lift(e.timeStamp); } };
    scroller.addEventListener('touchend', off); scroller.addEventListener('touchcancel', off);
    // The mouse (and a pen that isn't a finger).
    let mouse = null;
    scroller.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || !e.isPrimary || e.button !== 0 || finger != null || (scene && scene.open)) return;
      mouse = e.pointerId; press(e.clientX, e.clientY, 5);
    });
    scroller.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== mouse) return;
      if (drag.moved) return pullTo(e.clientX, e.timeStamp);
      if (Math.abs(e.clientX - drag.x) < drag.slack) return; // still a click
      grab(e.clientX, e.timeStamp);
      try { scroller.setPointerCapture(e.pointerId); } catch (_) { /* already let go */ }
    });
    const endDrag = (e) => { if (e.pointerId === mouse) { mouse = null; lift(e.timeStamp); } };
    scroller.addEventListener('pointerup', endDrag);
    scroller.addEventListener('pointercancel', endDrag);
    scroller.addEventListener('click', (e) => { if (performance.now() < noTap) { noTap = 0; e.stopPropagation(); e.preventDefault(); } }, true);
    scroller.addEventListener('dragstart', (e) => e.preventDefault()); // covers are images: no ghost-image drag
    // A wheel notch moves on by about three records, more if you keep rolling; a trackpad (a stream of small steps,
    // already smoothed by the computer) moves the crate directly.
    let lastWheel = 0, stream = false;
    scroller.addEventListener('wheel', (e) => {
      let d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!d || e.ctrlKey) return; // pinch-zoom on a trackpad comes through as ctrl+wheel
      if (e.deltaMode === 1) d *= 40; else if (e.deltaMode === 2) d *= scroller.clientWidth;
      const from = goal != null ? goal : hold ? hold.to : pos();
      if ((d < 0 && from <= 0.01) || (d > 0 && from >= last - 0.01)) return; // past either end, the page scrolls on
      e.preventDefault();
      const now = performance.now();
      stream = Math.abs(d) < 40 || (stream && now - lastWheel < 60);
      lastWheel = now;
      if (stream) {
        if (!hold || !hold.wheel) take(true);
        hold.to = inside(hold.to + d / step());
      } else glideTo(Math.round(from + Math.sign(d) * Math.max(1, Math.min(8, Math.abs(d) * 0.026))), 6);
    }, { passive: false });
    layout();

    const parts = { art, esc, money, pctHtml, pct, onDetails, tracks };
    const open = (i) => {
      if (!scene) return pullOut(records[i], sleeves[i], parts);
      if (scene.open) return;
      const audio = quietStart();
      scene.play(i, pos(), audio);
    };
    const wallBtn = root.querySelector('.dig-wall'); wallBtn.addEventListener('click', () => { if (scene && !scene.open) { goTo(Math.round(pos()), false); scene.wall(wallBtn); } });
    // The front cover first: the 3D files would share the connection with it.
    const front = sleeves[Math.max(0, current)].querySelector('.face img');
    const shownFirst = Promise.race([front && front.decode ? front.decode().catch(() => {}) : null, new Promise((r) => setTimeout(r, 2500))]);
    setTimeout(readyAll, 16000);
    if (typeof Dig3D === 'undefined') shownFirst.then(readyAll);
    else {
      shownFirst.then(() => Dig3D.attach({
        frame: root.querySelector('.dig-frame'), scroller, stage, sleeves, peeks, shades, records, at: pos,
        look: (r) => vinylLook(r.colored ? r.color || r.format : '', r.cover),
        panelFor: (r, overlay, deck, close) => deckPanel(r, overlay, deck, close, parts),
        art: (r) => art(sleeveArt(r.hdCover) || r.cover || r.thumb, r.title), spineArt, esc, startAudio: quietStart,
        // A record taken off the shelf can be far from the front: ask for its cover now, with the small one in its place until it is there.
        want: (i) => {
          const url = !asked.has(i) && spineArt(records[i]), face = sleeves[i].querySelector('.face');
          if (url) face.style.background = `url("${String(url).replace(/"/g, '%22')}") center / cover`;
          ready(i, 1);
        },
        showAt: (i) => goTo(i, false),
        caption: (r) => `<div class="t">${esc(r.title)}</div><div class="a">${esc([r.artist, r.year].filter(Boolean).join(' · '))}</div><div class="v">${r.value != null ? money(r.value) : 'No listings'}</div>`,
        onLost: () => { wallBtn.hidden = true; scene = null; sleeves.forEach((el, i) => { el.style.transform = ''; el.style.display = ''; shown[i] = true; risen[i] = true; }); sizeTail(); layout(); },
      })).then((s) => {
        readyAll();
        if (!s || !root.contains(scroller)) return;
        scene = s; wallBtn.hidden = !s.wall;
        sleeves.forEach((el, i) => { el.style.display = ''; shown[i] = true; });
        sizeTail();
        if (!reduced() && stage.animate) stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
      });
    }
    sleeves.forEach((el) => el.addEventListener('click', () => {
      if (scene && scene.open) return;
      const i = Number(el.dataset.i);
      if (i === current) open(i);
      else goTo(i);
    }));
    scroller.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); goTo(base() + 1); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); goTo(base() - 1); }
      if (e.key === 'Enter') open(current);
    });
    // Shuffle: riffle through the crate to a record picked at random, slowing down like a wheel coming
    // to rest, then pull it out. With a big enough crate the pick is at least a few records away.
    let riffle = null;
    const shuffling = () => riffle && drive === riffle;
    function shuffle() {
      if (!records.length) return;
      const from = Math.max(0, current);
      const far = records.map((_, k) => k).filter((k) => k !== from && (records.length < 7 || Math.abs(k - from) >= 3));
      const i = far.length ? far[Math.floor(Math.random() * far.length)] : from;
      const start = pos();
      // Out to the far end of the crate and back to the pick, so plenty of records fly past.
      const turn = Math.abs(last - start) + Math.abs(last - i) >= Math.abs(start) + Math.abs(i) ? last : 0;
      const leg1 = Math.abs(turn - start), total = leg1 + Math.abs(turn - i) || 1;
      const at_ = (d) => (d <= leg1 ? start + Math.sign(turn - start) * d : turn + Math.sign(i - turn) * (d - leg1));
      const dur = fast() ? 1 : 2800;
      // Speeds up over the first quarter, then a long glide in; the two halves meet at the same speed.
      const ease = (t) => (t < 0.25 ? (16 / 3) * t * t : 1 - (1 / (0.5625 * 1.125)) * Math.pow(1 - t, 3));
      const t0 = performance.now();
      hold = goal = null; speed = 0;
      drive = riffle = (now) => {
        const t = Math.min(1, Math.max(0, now - t0) / dur);
        at = at_(total * ease(t));
        if (t < 1) return true;
        riffle = null; at = i;
        setTimeout(() => { if (!drive) open(i); }, fast() ? 0 : 180);
        return false;
      };
      wake();
    }
    const fast = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return { records, sleeves, goTo, current: () => current, open, shuffle };
  }

  // ---------- pull it out ----------
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPRING = 'cubic-bezier(.22,1.28,.36,1)'; // a little overshoot, like something light settling
  const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';

  // iPhones only let a song start later if the player was started by the tap itself.
  let quiet = null;
  function quietStart() {
    const audio = new Audio();
    if (!quiet) {
      const n = 400, b = new DataView(new ArrayBuffer(44 + n)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
      w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true);
      for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
      quiet = URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' }));
    }
    audio.src = quiet;
    audio.play().catch(() => {});
    return audio;
  }

  // Everything written on the card of a pulled-out record.
  function cardHtml(r, look, { esc, money, pctHtml, pct }) {
    const change = pctHtml(pct(r.value, r.value30));
    return `
        <div class="t">${esc(r.title)}</div>
        <div class="a">${esc([r.artist, r.year].filter(Boolean).join(' · '))}</div>
        ${r.colored ? `<div class="pull-color"><span class="swatch-disc" style="background:${look.background}"></span>${esc(r.color || 'Coloured vinyl')}</div>` : ''}
        <div class="pull-price"><b>${money(r.value)}</b>${change ? `<span>${change} in 30 days</span>` : ''}</div>
        <div class="pull-tracks"><div class="pull-tracks-h">Tracklist<button type="button" class="side-flip" hidden><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a8 4.5 0 0 1 14.5-1.5M20 15a8 4.5 0 0 1-14.5 1.5"/><path d="M19 3.5v4.3h-4.3M5 20.5v-4.3h4.3"/></svg><span></span></button></div><ol class="tracks"><li class="muted" style="padding:6px 0">Loading…</li></ol></div>
        <div class="row2"><button class="btn primary" data-act="details">Full details</button><button class="btn" data-act="back">Put it back</button></div>`;
  }

  // Tracklist with 30-second previews. With a turntable (deck), the song starts when the needle is down.
  function songs(panel, r, { tracks, esc }, deck) {
    const list = panel.querySelector('.pull-tracks .tracks');
    const audio = deck ? deck.audio : new Audio();
    let on = null, gone = false;
    const mark = (li) => { list.querySelectorAll('.trk.playing').forEach((x) => { x.classList.remove('playing'); x.querySelector('.play').setAttribute('aria-label', 'Play preview'); }); if (li) { li.classList.add('playing'); li.querySelector('.play').setAttribute('aria-label', 'Stop preview'); } };
    const stop = () => { audio.pause(); on = null; mark(null); if (deck) deck.want(false); };
    audio.onended = () => { if (on) stop(); };
    if (tracks) tracks(r).then(({ tracklist, songAt, videoAt, asVideo }) => {
      if (gone) return;
      const items = tracklist.filter((t) => !t.heading);
      if (!items.length) { list.innerHTML = '<li class="muted" style="padding:6px 0">No tracklist on Discogs.</li>'; return; }
      list.innerHTML = tracklist.map((t, i) => t.heading ? `<li class="trk-head">${esc(t.title)}</li>`
        : `<li class="trk" data-i="${i}"><button class="play" aria-label="Play preview" disabled>▶</button><span class="pos">${esc(t.pos)}</span><span class="tt">${esc(t.title)}</span><span class="dur">${esc(t.dur)}</span></li>`).join('');
      let first = null; const firsts = {};
      // Which side of the record a song is on, from its position on the sleeve ("A1", "B3").
      const letters = [...new Set(items.map((t) => (/^([A-Z])\d{0,2}[a-z]?$/.exec(t.pos || '') || [])[1]))], sided = deck && deck.side && letters.length > 1 && letters.every(Boolean), sideOf = (t) => sided ? letters.indexOf(t.pos[0]) : 0;
      const flip = panel.querySelector('.side-flip');
      const face = () => { if (!sided) return; const up = deck.up, next = (up + 1) % letters.length; flip.hidden = false; flip.lastElementChild.textContent = `Side ${letters[next]}`; flip.setAttribute('aria-label', `Turn the record to side ${letters[next]}`); list.querySelectorAll('.trk').forEach((li) => li.classList.toggle('off', sideOf(tracklist[Number(li.dataset.i)]) !== up)); };
      if (sided) {
        deck.sides(letters.map((l) => `Side ${l}`)); face();
        flip.onclick = () => {
          if (deck.turning) return;
          const n = (deck.up + 1) % letters.length; stop();
          const li = list.querySelectorAll('.trk')[items.findIndex((t) => sideOf(t) === n)]; const box = list.parentElement; if (li) box.scrollTo({ top: li.offsetTop - list.offsetTop + 2, behavior: reduced() ? 'auto' : 'smooth' });
          if (firsts[n]) firsts[n](); else { deck.side(n); face(); }
        };
      }
      list.querySelectorAll('.trk').forEach((li) => {
        const i = Number(li.dataset.i), t = tracklist[i], url = songAt(i);
        if (!url) { if (videoAt(i)) { asVideo(li.querySelector('.play'), videoAt(i), t.title); li.querySelector('.play').addEventListener('click', stop); } return; }
        const btn = li.querySelector('.play');
        btn.disabled = false;
        const start = () => {
          if (on === li) return stop();
          const side = sideOf(t), mates = items.filter((x) => sideOf(x) === side);
          if (sided && side !== deck.up && deck.turning) return;   // one turn at a time
          audio.pause(); on = li; mark(li); audio.src = url;
          const go = () => { if (on === li) audio.play().catch((e) => { if (on === li && e.name !== 'AbortError') stop(); }); };
          if (deck) { if (sided) { deck.side(side); face(); } deck.want(true, mates.indexOf(t), mates.length); deck.whenDown(go); } else go();
        };
        btn.onclick = start;
        first = first || start; firsts[sideOf(t)] = firsts[sideOf(t)] || start;
      });
      if (deck && first) first();
    }).catch(() => { if (!gone) list.innerHTML = '<li class="muted" style="padding:6px 0">Tracklist unavailable right now.</li>'; });
    return () => { gone = true; audio.pause(); on = null; };
  }

  // Card beside (or under) the turntable.
  function deckPanel(r, overlay, deck, close, parts) {
    const side = window.innerWidth > window.innerHeight * 1.15 && window.innerWidth >= 700;
    const panel = document.createElement('div');
    panel.className = `pull-panel${side ? ' side' : ''}`;
    if (side) panel.style.width = Math.round(Math.min(440, window.innerWidth * 0.38)) + 'px';
    panel.innerHTML = cardHtml(r, vinylLook(r.colored ? r.color || r.format : '', r.cover), parts);
    overlay.appendChild(panel);
    const from = side ? { opacity: 0, transform: 'translateX(40px)' } : { opacity: 0, transform: 'translate(-50%, 28px)' };
    const to = side ? { opacity: 1, transform: 'translateX(0)' } : { opacity: 1, transform: 'translate(-50%, 0)' };
    const fast = reduced();
    panel.animate([from, to], { duration: fast ? 1 : 480, delay: fast ? 0 : 900, easing: EASE_OUT, fill: 'both' });
    const stop = songs(panel, r, parts, deck);
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (act && act.dataset.act === 'details') close(() => parts.onDetails(r));
      else if ((act && act.dataset.act === 'back') || !e.target.closest('.pull-panel')) close();
    });
    panel.querySelector('[data-act="details"]').focus({ preventScroll: true });
    return { el: panel, close() { stop(); document.removeEventListener('keydown', onKey); panel.animate([to, from], { duration: fast ? 1 : 200, easing: 'ease-in', fill: 'forwards' }); } };
  }

  function pullOut(r, fromEl, { art, esc, money, pctHtml, pct, onDetails, tracks }) {
    const start = fromEl.getBoundingClientRect();
    // Lay out in the part of the screen that's actually visible (visualViewport if the page is zoomed),
    // above the details card: cover plus the record sliding out is about 1.46 covers wide.
    const vv = window.visualViewport;
    const vw = vv ? vv.width : window.innerWidth, vh = vv ? vv.height : window.innerHeight;
    const ox = vv ? vv.offsetLeft : 0, oy = vv ? vv.offsetTop : 0;
    // Landscape: record on the left, details and tracklist in a panel on the right.
    // Portrait: record on top, details (with a short scrolling tracklist) in a card underneath.
    const side = vw > vh * 1.15 && vw >= 700;
    const panelW = side ? Math.round(Math.min(440, vw * 0.4)) : 0;
    let S, cx, cy;
    if (side) {
      const areaW = vw - panelW - 72;
      S = Math.round(Math.max(160, Math.min(areaW / 1.5, vh - 96, 460)));
      cx = ox + 24 + areaW / 2;
      cy = oy + vh / 2;
    } else {
      const panelH = 330, top = 24 + oy;
      const room = vh - panelH - 48;
      S = Math.round(Math.max(140, Math.min((vw - 32) / 1.5, room * 0.92, 380)));
      cx = ox + vw / 2;
      cy = top + Math.max(S / 2, room / 2);
    }
    const box = { left: cx - S * 0.72, top: cy - S / 2 };
    const panelIn = side
      ? [{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'translateX(0)' }]
      : [{ opacity: 0, transform: 'translate(-50%, 28px) scale(.96)' }, { opacity: 1, transform: 'translate(-50%, 0) scale(1)' }];
    const panelOut = side
      ? [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(30px)' }]
      : [{ opacity: 1, transform: 'translate(-50%, 0)' }, { opacity: 0, transform: 'translate(-50%, 20px)' }];
    const look = vinylLook(r.colored ? r.color || r.format : '', r.cover);
    const OUT = S * 0.46;
    const fast = reduced();

    const overlay = document.createElement('div');
    overlay.className = 'pull';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', r.title);
    overlay.innerHTML = `
      <div class="pull-disc ${look.translucent ? 'see-through' : ''}" style="left:${box.left}px;top:${box.top}px;width:${S}px;height:${S}px">
        <div class="vinyl" style="background:${look.background}"><div class="label">${art(r.labelImg || r.hdCover || r.cover || r.thumb, '')}</div></div>
        <div class="sheen"></div>
      </div>
      <div class="pull-cover" style="left:${box.left}px;top:${box.top}px;width:${S}px;height:${S}px">${art(r.hdCover || r.cover || r.thumb, r.title)}<div class="gloss"></div></div>
      <div class="pull-panel ${side ? 'side' : ''}" ${side ? `style="width:${panelW}px"` : ''}>
        ${cardHtml(r, look, { esc, money, pctHtml, pct })}
      </div>`;
    document.body.appendChild(overlay);
    const cover = overlay.querySelector('.pull-cover');
    const disc = overlay.querySelector('.pull-disc');
    const vinyl = disc.querySelector('.vinyl');
    const panel = overlay.querySelector('.pull-panel');
    fromEl.style.visibility = 'hidden';

    // The sleeve starts exactly where it stands in the crate (tipped back), rises straight up out of it,
    // then glides to the middle and settles with a little spring.
    const dx = start.left - box.left, dy = start.top - box.top, k = start.width / S;
    const inCrate = `translate(${dx}px, ${dy}px) scale(${k}) perspective(900px) rotateX(10deg) rotateZ(0deg)`;
    const lifted = `translate(${dx}px, ${dy - start.height * 0.75}px) scale(${k * 1.05}) perspective(900px) rotateX(0deg) rotateZ(-2deg)`;
    const settled = 'translate(0px, 0px) scale(1) perspective(900px) rotateX(0deg) rotateZ(0deg)';
    const nudged = `translate(${-S * 0.04}px, 0px) scale(1) perspective(900px) rotateX(0deg) rotateZ(0deg)`;

    overlay.animate([{ backgroundColor: 'rgba(21,18,15,0)', backdropFilter: 'blur(0px)' }, { backgroundColor: 'rgba(21,18,15,0.6)', backdropFilter: 'blur(6px)' }],
      { duration: fast ? 1 : 420, fill: 'forwards', easing: 'ease-out' });
    disc.style.opacity = '0';
    cover.animate([{ transform: inCrate }, { transform: lifted }], { duration: fast ? 1 : 360, easing: EASE_OUT, fill: 'forwards' }).finished
      .then(() => {
        cover.querySelector('.gloss').animate([{ transform: 'translateX(-130%)' }, { transform: 'translateX(130%)' }], { duration: fast ? 1 : 900, delay: 150, easing: 'ease-in-out' });
        return cover.animate([{ transform: lifted }, { transform: settled }], { duration: fast ? 1 : 560, easing: SPRING, fill: 'forwards' }).finished;
      })
      .then(() => {
        // The record slides out of the sleeve, rolling as it goes and overshooting a touch, then spins.
        disc.style.opacity = '1';
        vinyl.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(240deg)' }], { duration: fast ? 1 : 760, easing: EASE_OUT, fill: 'forwards' });
        cover.animate([{ transform: settled }, { transform: nudged }], { duration: fast ? 1 : 720, easing: SPRING, fill: 'forwards' });
        panel.animate(panelIn, { duration: fast ? 1 : 520, delay: fast ? 0 : 160, easing: SPRING, fill: 'forwards' });
        return disc.animate([{ transform: 'translateX(0px)' }, { transform: `translateX(${OUT}px)` }], { duration: fast ? 1 : 720, easing: SPRING, fill: 'forwards' }).finished;
      })
      .then(() => {
        if (fast || closing) return;
        vinyl.getAnimations().forEach((a) => a.cancel());
        vinyl.style.setProperty('--from', '240deg');
        vinyl.classList.add('spin');
      });

    let closing = false;
    function close(then) {
      if (closing) return;
      closing = true;
      vinyl.classList.remove('spin');
      stopSongs();
      panel.animate(panelOut, { duration: 180, fill: 'forwards', easing: 'ease-in' });
      vinyl.animate([{ transform: 'rotate(240deg)' }, { transform: 'rotate(40deg)' }], { duration: fast ? 1 : 380, easing: 'ease-in', fill: 'forwards' });
      disc.animate([{ transform: `translateX(${OUT}px)` }, { transform: 'translateX(0px)' }], { duration: fast ? 1 : 380, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' })
        .finished.then(() => {
          disc.style.opacity = '0';
          const back = then
            ? cover.animate([{ opacity: 1, transform: nudged }, { opacity: 0, transform: 'translate(0px, 0px) scale(1.06) perspective(900px) rotateX(0deg) rotateZ(0deg)' }], { duration: 200, fill: 'forwards' })
            : cover.animate([{ transform: nudged }, { transform: lifted, offset: 0.55 }, { transform: inCrate }], { duration: fast ? 1 : 620, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' });
          overlay.animate([{ backgroundColor: 'rgba(21,18,15,0.6)', backdropFilter: 'blur(6px)' }, { backgroundColor: 'rgba(21,18,15,0)', backdropFilter: 'blur(0px)' }], { duration: 420, fill: 'forwards' });
          back.finished.then(() => {
            fromEl.style.visibility = '';
            overlay.remove();
            document.removeEventListener('keydown', onKey);
            if (then) then();
          });
        });
    }
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (act && act.dataset.act === 'details') close(() => onDetails(r));
      else if ((act && act.dataset.act === 'back') || e.target === overlay) close();
    });
    panel.querySelector('[data-act="details"]').focus({ preventScroll: true });

    // Tracklist with 30-second previews, loaded while the record slides out.
    const stopSongs = songs(panel, r, { tracks, esc });
  }

  return { mount, pullOut, colorFor, vinylLook };
})();
