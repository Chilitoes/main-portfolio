/*
 * Dig3D: a real wooden crate and turntable around the records. Shapes and light come from Blender
 * (scripts/crate-3d). Covers and records stay normal page images, placed with the same camera as the 3D
 * drawing, between two canvases: the room and the back of the crate behind them, the front of the crate and
 * the tonearm before them. While you flip, only the covers move; the 3D is drawn again only when a record
 * travels to the turntable. Anything missing (WebGL 2, files): Dig stays as it was.
 */
const Dig3D = (() => {
  const V = '3';
  const SLEEVE = 31.5, DISC = 30;            // cm
  const PLATTER = [107, 10.36, 0.5], PIVOT = [127.5, 13.2, -10.5], ARM = 24.6; // from scripts/crate-3d/model.py
  const REACH = Math.hypot(PLATTER[0] - PIVOT[0], PLATTER[2] - PIVOT[2]);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const part = (t, a, b) => clamp((t - a) / (b - a));
  const soft = (x) => x * x * x * (x * (x * 6 - 15) + 10);         // slow start, slow end
  const out = (x) => 1 - (1 - x) ** 3;
  let T, load = null, S = null, hour = null;
  // The room by the clock on this device: h -> how much evening (lamps on) and the colour of the daylight.
  const DAY = [0.965, 1, 1.075], LAMPS = [1.62, 1.50, 1.40], CLOCK = [[0, 1, LAMPS], [6.2, 1, LAMPS], [7.2, 0, [1.02, 0.95, 0.93]], [9.5, 0, DAY], [16.3, 0, DAY], [17.8, 0, [1.12, 0.98, 0.84]], [18.6, 0, [1.06, 0.84, 0.66]], [19.4, 1, LAMPS], [24, 1, LAMPS]];
  const mood = (h) => { let i = 1; while (h > CLOCK[i][0]) i++; const [a, x, p] = CLOCK[i - 1], [b, y, q] = CLOCK[i], t = (h - a) / (b - a || 1); return { eve: x + (y - x) * t, tint: p.map((v, k) => v + (q[k] - v) * t) }; };
  const nowMood = () => { const d = new Date(); return mood(hour == null ? d.getHours() + d.getMinutes() / 60 : hour); };

  const url = (f) => new URL(`crate3d/${f}?v=${V}`, document.baseURI).href;
  const script = (src) => new Promise((ok, no) => { if (window.THREE) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const picture = async (f) => { const i = new Image(); i.src = url(f); await i.decode(); return i; };

  // ---------- shapes and materials ----------
  const VERT = `
    in vec2 uvw; in vec2 uvl; in float m, tone; out vec2 vW, vL; out vec3 vN, vP; out float vT; flat out int vM;
    void main() { vW = uvw; vL = uvl; vM = int(m + .5); vT = tone; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`;
  // Materials: 0 oak, 1 walnut, 2 wall, 3 top of the turntable, 4 rubber, 5 aluminium, 6 black, 7 accent, 8 dark metal, 9 end grain, 10 print, 11 platter
  const FRAG = `
    precision highp float; precision highp int;
    in vec2 vW, vL; in vec3 vN, vP; in float vT; flat in int vM; out vec4 o;
    uniform sampler2D tL, tO, tW, tR, tLe, tRe; uniform vec3 uWall, uTint, uCam; uniform float uLive, uEve;   // tLe, tRe, uEve: the same room in the evening
    vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
    // The room as the turntable sees it, from sharp (0) to very soft (3).
    vec3 level(vec2 q, float k) { vec2 u = vec2(q.x, (clamp(q.y, .004, .996) + k) / 4.); vec3 c = texture(tR, u).rgb, e = texture(tRe, u).rgb; return mix(c * c * 14., e * e * 8., uEve); }
    vec3 room(vec3 r, float rough) {
      vec2 q = vec2(.5 + atan(r.x, -r.z) / 6.2831853, acos(clamp(r.y, -1., 1.)) / 3.1415927); float k = clamp(rough * 5., 0., 3.), a = min(floor(k), 2.);
      return mix(level(q, a), level(q, a + 1.), k - a);
    }
    void main() {
      vec3 n = normalize(vN), v = normalize(uCam - vP); if (dot(n, v) < 0.) n = normalize(n - v * dot(n, v) * 1.02);
      vec3 l = texture(tL, vL).rgb, le = texture(tLe, vL).rgb; l = mix(l * l * 2.6, le * le * 1.5, uEve);
      if (uLive > .5) l = vec3(.36 + .26 * n.y) + vec3(1., .93, .84) * max(dot(n, normalize(vec3(-.62, .58, .5))), 0.) * .85;
      if (uLive > .5) l = mix(l, vec3(.20, .135, .085) * (1. + .5 * n.y) + vec3(.80, .52, .30) * max(dot(n, normalize(vec3(-.74, .66, -.05))), 0.) + vec3(.22, .16, .10) * max(dot(n, normalize(vec3(-.3, .6, .75))), 0.), uEve);
      vec3 a; vec3 f0 = vec3(.04); float rough = .45, spec = 1.;
      if (vM == 0 || vM == 9) { a = texture(tO, vW).rgb * vT; spec = .55 + .6 * a.r; rough = vM == 9 ? .6 : .42; }
      else if (vM == 1) { a = texture(tW, vW).rgb * vT * vec3(1.10, .97, .88); spec = .6 + 2. * a.r; rough = .34; }
      else if (vM == 2) { a = uWall; spec = 0.; }
      else if (vM == 3) { a = vec3(.024, .024, .026); rough = .40; spec = .42; }
      else if (vM == 4) { a = vec3(.017); rough = .6; spec = .7; }
      else if (vM == 5) { a = vec3(.03); f0 = vec3(.80, .80, .79); rough = .22; }
      else if (vM == 6) { a = vec3(.014); rough = .22; }
      else if (vM == 7) { a = vec3(.85, .10, .02); rough = .35; }
      else if (vM == 8) { a = vec3(.02); f0 = vec3(.13, .13, .14); rough = .30; }
      else if (vM == 10) { a = vec3(.60, .59, .56); spec = 0.; l = mix(vec3(1.), vec3(.62, .46, .32), uEve); }
      else { a = vec3(.03); f0 = vec3(.82, .82, .81); rough = .16; }
      vec3 x = a * l;
      if (spec > 0.) {
        vec3 r = reflect(-v, n); float nv = max(dot(n, v), 0.);
        vec4 e = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float g = min(e.x * e.x, exp2(-9.28 * nv)) * e.x + e.y; vec2 ab = vec2(-1.04, 1.04) * g + e.zw; // how much a surface of this roughness mirrors
        x += room(r, rough) * (f0 * ab.x + ab.y) * spec * clamp(dot(l, vec3(.42)) + (f0.x > .1 ? .25 : 0.), 0., 1.15);
      }
      x *= uTint * .80; float t = max(x.r, max(x.g, x.b)), u = t < .5 ? t : .5 + .5 * (1. - exp(-(t - .5) * 1.55)); x = mix(x * u / max(t, 1e-4), min(x, vec3(1.)), .12);
      x = mix(x, vec3(.011, .005, .003), smoothstep(-60., -235., vP.y)); // the foot of the sideboard is in the dark
      o = vec4(toS(x), 1.);
    }`;

  function read(buf) {
    const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); let at = 4 + n; const geo = {};
    for (const [name, { v, i }] of Object.entries(head.parts)) {
      const s16 = (k) => { const a = new Int16Array(buf, at, v * k); at += v * k * 2; return a; };
      const mix = (a, k, d) => { const f = new Float32Array(v * k); for (let q = 0; q < v; q++) for (let c = 0; c < k; c++) f[q * k + c] = a[c * v + q] / d; return f; };
      const pos = mix(s16(3), 3, 100), w = mix(s16(2), 2, 6000), l = mix(s16(2), 2, 32767), ix = new Uint16Array(buf, at, i); at += i * 2;
      const nor = mix(new Int8Array(buf, at, v * 3), 3, 120); at += v * 3; const m = Float32Array.from(new Uint8Array(buf, at, v)); at += v; const tone = Float32Array.from(new Uint8Array(buf, at, v), (q) => q / 200); at += v; at += -at & 3;
      const g = geo[name] = new T.BufferGeometry(); const set = (k, a, c) => g.setAttribute(k, new T.BufferAttribute(a, c));
      set('position', pos, 3); set('normal', nor, 3); set('uvw', w, 2); set('uvl', l, 2); set('m', m, 1); set('tone', tone, 1); g.setIndex(new T.BufferAttribute(ix, 1));
    }
    return geo;
  }

  const evening = () => Promise.all([picture('light-eve.webp'), picture('room-eve.webp')]);

  async function start() {
    if (!window.WebGL2RenderingContext || typeof DecompressionStream === 'undefined') throw new Error('old browser');
    const [, buf, light, oak, walnut, room, late] = await Promise.all([
      script('/lib/three.min.js?v=159'),
      fetch(url('scene.bin.gz')).then((r) => { if (!r.ok) throw new Error('file'); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }),
      picture('light.webp'), picture('oak.webp'), picture('walnut.webp'), picture('room.webp'),
      nowMood().eve > 0 || matchMedia('(prefers-color-scheme: dark)').matches ? evening() : null,
    ]);
    T = window.THREE;
    const geo = read(buf);
    const layer = (cls, alpha) => {
      const c = document.createElement('canvas'); c.className = `d3-canvas ${cls}`; c.setAttribute('aria-hidden', 'true');
      const r = new T.WebGLRenderer({ canvas: c, antialias: true, alpha, stencil: alpha, premultipliedAlpha: true, failIfMajorPerformanceCaveat: true });
      if (!r.capabilities.isWebGL2) throw new Error('webgl');
      r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(new T.Color().setRGB(.10, .066, .045), alpha ? 0 : 1);
      c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); failed(); });
      return { c, r, scene: new T.Scene() };
    };
    const back = layer('d3-back', false), front = layer('d3-front', true), cam = new T.PerspectiveCamera();
    cam.matrixAutoUpdate = false; cam.matrixWorldAutoUpdate = false;
    // A picture belongs to one renderer, so the front canvas gets its own copies.
    const blank = document.createElement('canvas'); blank.width = blank.height = 1;
    const uniforms = (r) => {
      const tex = (img, srgb, aniso) => { const t = new T.Texture(img); t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; if (srgb) t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.anisotropy = aniso ? Math.min(8, r.capabilities.getMaxAnisotropy()) : 1; t.needsUpdate = true; return t; };
      return { tL: { value: tex(light, false) }, tO: { value: tex(oak, true, 1) }, tW: { value: r === back.r ? tex(walnut, true, 1) : null }, tR: { value: Object.assign(tex(room, false), { flipY: false, generateMipmaps: false, minFilter: T.LinearFilter, wrapS: T.RepeatWrapping }) }, uWall: { value: new T.Color() }, uTint: { value: new T.Color() }, uCam: { value: new T.Vector3() }, uLive: { value: 0 }, uEve: { value: 0 }, tLe: { value: tex(blank, false) }, tRe: { value: tex(blank, false) }, tex: { value: null, make: tex } };
    };
    const ub = uniforms(back.r), uf = uniforms(front.r);
    const mat = (u) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: u });
    back.scene.add(new T.Mesh(geo.back, mat(ub))); front.scene.add(new T.Mesh(geo.front, mat(uf)));
    const live = { ...uf, uLive: { value: 1 } }, arm = new T.Mesh(geo.arm, mat(live)); arm.rotation.order = 'YXZ'; arm.position.set(...PIVOT); arm.renderOrder = 3; front.scene.add(arm);
    // The arm's shadow on the record: the same shape pressed flat along the light.
    const dark = new T.Mesh(geo.arm, new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { a: { value: 0.3 } }, vertexShader: 'varying float z; void main() { z = position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float a; varying float z; void main() { if (z < 3.) discard; gl_FragColor = vec4(0., 0., 0., a); }' }));
    Object.assign(dark.material, { stencilWrite: true, stencilFunc: T.EqualStencilFunc, stencilRef: 0, stencilZPass: T.IncrementStencilOp }); dark.matrixAutoUpdate = false; dark.renderOrder = 2; dark.frustumCulled = false; front.scene.add(dark);
    // Soft shadows of things that move.
    const shade = (w, h, round) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { a: { value: 0 }, s: { value: new T.Vector2(w, h) }, b: { value: 4 }, k: { value: round ? 1 : 0 } }, vertexShader: 'varying vec2 p; uniform vec2 s; uniform float b; void main() { p = position.xy * (s + b * 2.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * (s + b * 2.), 0., 1.); }', fragmentShader: 'varying vec2 p; uniform vec2 s; uniform float a, b, k; void main() { float d = k > .5 ? length(p) - s.x * .5 : length(max(abs(p) - s * .5 + b, 0.)) - b; float f = smoothstep(b, -b, d); gl_FragColor = vec4(0., 0., 0., a * f * f); }' })); m.visible = false; back.scene.add(m); return m; };
    const wallShade = shade(30, 30), tableShade = shade(32, 5), discShade = shade(29, 29, true);
    wallShade.position.set(110.5, 14, -34.9); tableShade.rotation.x = -Math.PI / 2; tableShade.position.set(108.5, 0.03, -25.5); discShade.rotation.x = -Math.PI / 2; discShade.position.set(PLATTER[0], 10.2, PLATTER[2]);
    // The name, burnt into the front of the crate.
    const nameC = document.createElement('canvas'); nameC.width = 1024; nameC.height = 160;
    const name = new T.Mesh(new T.PlaneGeometry(19.2, 3), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: Object.assign(new T.CanvasTexture(nameC), { colorSpace: T.NoColorSpace, anisotropy: 4 }) }));
    name.position.set(0, 3.95, 18.45); name.renderOrder = 1; front.scene.add(name);
    const burn = () => { const g = nameC.getContext('2d'); g.clearRect(0, 0, 1024, 160); g.font = '800 120px Archivo, "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '36px'; } catch (e) {} g.fillStyle = 'rgba(70,36,14,.78)'; g.fillText('CRATE', 530, 84); name.material.map.needsUpdate = true; };
    burn(); if (document.fonts && document.fonts.load) document.fonts.load('800 120px Archivo').then(() => { burn(); draw(); }).catch(() => {});
    S = { back, front, cam, ub, uf, arm, dark, wallShade, tableShade, discShade, name };
    const night = matchMedia('(prefers-color-scheme: dark)');
    // Evening pictures are fetched the first time they are needed.
    let eveOk = null; const useEve = ([l, r]) => { for (const u of [ub, uf]) { const mk = u.tex.make; u.tLe.value = mk(l, false); u.tRe.value = Object.assign(mk(r, false), { flipY: false, generateMipmaps: false, minFilter: T.LinearFilter, wrapS: T.RepeatWrapping }); } eveOk = true; };
    if (late) useEve(late);
    let was = '';
    const theme = () => {
      const d = night.matches, m = d ? { eve: 1, tint: [1.16, 1.06, 0.98] } : nowMood();
      if (m.eve > 0 && !eveOk) { if (eveOk === null) { eveOk = false; evening().then((p) => { useEve(p); was = ''; theme(); }).catch(() => { eveOk = null; }); } m.eve = 0; if (d) m.tint = [0.62, 0.50, 0.40]; }
      const key = JSON.stringify([d, m.eve.toFixed(2), m.tint.map((x) => x.toFixed(2))]); if (key === was) return; was = key;
      for (const u of [ub, uf]) { u.uWall.value.set(d ? '#8d8178' : '#e6e5e2'); u.uTint.value.setRGB(...m.tint); u.uEve.value = m.eve; }
      S.night = d || m.eve > 0.5; S.dim = d ? 0.2 : m.eve * 0.12; document.documentElement.classList.toggle('d3-lamps', m.eve > 0.5); draw();
    };
    night.addEventListener('change', theme); theme(); S.theme = theme;
    setInterval(() => { if (!document.hidden && S && active) theme(); }, 120000); document.addEventListener('visibilitychange', () => { if (!document.hidden && S) theme(); });
    return S;
  }
  let active = null;
  function failed() { S = null; load = Promise.reject(new Error('lost')); load.catch(() => {}); if (active) active.lost(); active = null; }
  const draw = () => { if (active) active.draw(); };

  // ---------- one crate on the page ----------
  // Returns null when this device can't do it.
  async function attach({ frame, scroller, stage, sleeves, peeks, shades, records, look, panelFor, onLost, at }) {
    if (/[?&]flat=1/.test(location.search)) return null;
    try { await (load = load || start()); } catch (e) { console.warn('3D crate off:', e.message); return null; }
    if (!stage.isConnected || !S) return null;
    if (active) active.close(true);
    const m4 = () => new T.Matrix4(), v3 = (a) => new T.Vector3(...a), rot = (x, y = 0, z = 0) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, 'YXZ'));
    let w = 0, h = 0, px = 260, run = null, raf = 0;
    const lens = { F: 1000, cx: 0, cy: 0, view: m4(), cam: v3([0, 0, 0]), D: 150 };
    stage.prepend(S.back.c); stage.append(S.front.c); scroller.classList.add('is-3d'); frame.classList.add('is-3d');

    // Where to look from. f: the part of the window to fill. Values are blended when a record travels.
    const crateView = (f) => { const s = Math.min(f.h / 54, f.w * (f.w / f.h < 1.15 ? 0.74 : 0.6) / SLEEVE); return { s, D: 150, cx: f.x + f.w / 2, cy: f.y + f.h / 2, x: 0, y: 20.2, z: 8, pitch: 0.15 }; };
// The turntable with the sleeve behind it: the biggest view that shows both.
    const CORNERS = [[89, 0, 18], [135, 0, 18], [89, 8, 18], [135, 8, 18], [92.5, 31, -34.5], [124, 31, -34.5], [89, 8, -17], [135, 8, -17]];
    const deckView = (f) => {
      const a = { s: 1, D: 135, cx: 0, cy: 0, x: 111.5, y: 9.5, z: -8.5, pitch: 0.80 }, c = Math.cos(a.pitch), q = Math.sin(a.pitch); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const [x, y, z] of CORNERS) { const u = y - a.y, v = z - a.z, k = a.D / (a.D - u * q - v * c), X = (x - a.x) * k, Y = (v * q - u * c) * k; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
      a.s = Math.min(f.w / (x1 - x0), f.h / (y1 - y0)) * 0.95; a.cx = f.x + f.w / 2 - (x0 + x1) / 2 * a.s; a.cy = f.y + f.h / 2 - (y0 + y1) / 2 * a.s; return a;
    };
    function look_(a) {
      const c = Math.cos(a.pitch), q = Math.sin(a.pitch); lens.cam.set(a.x, a.y + q * a.D, a.z + c * a.D);
      const wm = m4().makeRotationFromQuaternion(rot(-a.pitch)).setPosition(lens.cam); lens.view.copy(wm).invert(); lens.F = a.s * a.D; lens.D = a.D; lens.cx = a.cx; lens.cy = a.cy; lens.world = wm;
    }
    const mixView = (a, b, e) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * e; o.s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * e); return o; };
    const model = m4(), tmp = m4(), one = v3([0.965, 1, 1.075]);
    // The page transform that puts a flat square of `size` cm (drawn `box` px wide) at a place in the scene.
    function place(el, pos, q, size, box) {
      const s = lens.F / lens.D, k = size / box;
      model.compose(pos, q, one).multiply(tmp.makeScale(k, -k, 1)).multiply(tmp.makeTranslation(-box / 2, -box / 2, 0));
      model.premultiply(lens.view).premultiply(tmp.makeScale(s, -s, s)).premultiply(tmp.makeTranslation(0, 0, lens.F));
      el.style.transform = `translate(${lens.cx.toFixed(2)}px,${lens.cy.toFixed(2)}px) perspective(${lens.F.toFixed(2)}px) matrix3d(${model.elements.map((n) => +n.toFixed(6)).join(',')})`;
    }
    const pos = v3([0, 0, 0]);
    function stand(d) { // where a record stands: d records away from the front one
      const ad = Math.abs(d), g = Math.sign(d) || 1, e = ad < 1 ? ad * ad * (3 - 2 * ad) : 1, more = Math.max(0, ad - 1);
      const near = Math.max(0, 1 - ad * 1.6), rise = near * near * (3 - 2 * near);
      return { x: g * (e * 24 + more * 5.2), y: 2 + SLEEVE / 2 + rise * 1.6, z: 9.5 - e * 14.5 - more * 1.2, ry: -g * e * 0.9, ad, rise };
    }
    const shown = sleeves.map(() => true);
    function flip(f) {
      const kept = run ? run.i : -1;
      sleeves.forEach((el, i) => {
        if (i === kept) return;
        const p = stand(i - f), hide = p.ad > 5.7;
        if (hide === shown[i]) { el.style.display = hide ? 'none' : ''; shown[i] = !hide; }
        if (hide) return;
        place(el, pos.set(p.x, p.y, p.z), rot(-0.03, p.ry), SLEEVE, px);
        el.style.zIndex = String(1000 - Math.round(p.ad * 10)); el.style.opacity = clamp((5.7 - p.ad) * 2);
        peeks[i].style.transform = `translateY(${-p.rise * 27}%) rotate(${(f * 70 + i * 47) % 360}deg)`;
        shades[i].style.opacity = Math.min(0.6, p.ad * 0.17) + S.dim;
      });
    }

    function size() {
      const full = !!run, W = full ? innerWidth : stage.clientWidth, H = full ? innerHeight : stage.clientHeight; if (!W || !H) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (W !== w || H !== h || dpr !== size.d) { w = W; h = H; size.d = dpr; for (const l of [S.back, S.front]) { l.r.setPixelRatio(dpr); l.r.setSize(w, h, false); } }
      if (!full) { const a = crateView({ x: 0, y: 0, w, h }); look_(a); const p = Math.round(SLEEVE * a.s * 1.06); if (p !== px || !size.set) { px = p; size.set = true; stage.style.setProperty('--sw', px + 'px'); } }
    }
    function render() {
      const { cam } = S, F = lens.F, n = 12, f = 700; size.drawn = true;
      cam.matrixWorld.copy(lens.world); cam.matrixWorldInverse.copy(lens.view);
      cam.projectionMatrix.set(2 * F / w, 0, 1 - 2 * lens.cx / w, 0, 0, 2 * F / h, 2 * lens.cy / h - 1, 0, 0, 0, -(f + n) / (f - n), -2 * f * n / (f - n), 0, 0, -1, 0); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      S.ub.uCam.value.copy(lens.cam); S.uf.uCam.value.copy(lens.cam);
      S.back.r.render(S.back.scene, cam); S.front.r.render(S.front.scene, cam);
    }
    // ---------- the tonearm: k 0 at rest .. 1 needle on the record, r how far from the middle ----------
    const swing = (r) => Math.atan2(PLATTER[0] - PIVOT[0], PLATTER[2] - PIVOT[2]) + Math.acos(clamp((REACH * REACH + ARM * ARM - r * r) / (2 * REACH * ARM), -1, 1));
    function pose(k, r) {
      const up = soft(part(k, 0, 0.22)) * (1 - soft(part(k, 0.78, 1))), go = soft(part(k, 0.16, 0.8));
      S.arm.rotation.set(-up * 0.075, swing(r) * go, 0); S.arm.updateMatrix(); S.arm.updateMatrixWorld();
      const y = PLATTER[1] + 0.02, L = [-0.42, 1, 0.38], q = m4().set(1, -L[0] / L[1], 0, L[0] / L[1] * y, 0, 0, 0, y, 0, -L[2] / L[1], 1, L[2] / L[1] * y, 0, 0, 0, 1);
      S.dark.matrix.copy(q).multiply(S.arm.matrixWorld); S.dark.matrixWorldNeedsUpdate = true; S.dark.material.uniforms.a.value = 0.34 * part(k, 0.35, 0.6);
    }
    pose(0, 14);

    // ---------- playing a record ----------
    const END = 2.85, TURN = 1.75;
    // Turning the record over: up off the platter, half a turn towards you, and down on its other side.
    const other = (r) => { if (r.face === r.sideTo) return; r.face = r.sideTo; const s = r.vinyl.querySelector('.side-l'); if (s) s.textContent = r.names[r.face] || ''; };
    function step(now) {
      raf = 0; const r = run; if (!r) return; const dt = r.last ? Math.min(0.05, (now - r.last) / 1000) : 1 / 60; r.last = now;
      const turn = r.sideTo !== r.side;
      if (turn && (r.t < END || reduced())) { other(r); r.side = r.sideTo; r.fl = 0; }
      else if (turn) { r.k = Math.max(0, r.k - dt / 0.75); if ((r.k <= 0 && r.speed <= 0.02) || r.fl > 0) { r.fl = Math.min(1, r.fl + dt / (r.closing ? 0.9 : TURN)); if (r.fl >= 1) { other(r); r.side = r.sideTo; r.fl = 0; } } }
      else if (r.closing) { r.k = Math.max(0, r.k - dt / 0.5); if (r.k <= 0.12) r.t = Math.max(0, r.t - dt * 2.1); } else { r.t = Math.min(END, r.t + dt); if (r.t >= END && r.want) r.k = Math.min(1, r.k + dt / 1.35); else if (!r.want && r.k > 0) r.k = Math.max(0, r.k - dt / 0.9); }
      if (Math.abs(r.r - r.rTo) > 0.01) r.r += (r.rTo - r.r) * (1 - Math.exp(-dt * 9));
      let moving = false; for (const k in r.area) { const d = r.areaTo[k] - r.area[k]; if (Math.abs(d) > 0.3) { r.area = { ...r.area, [k]: r.area[k] + d * (1 - Math.exp(-dt * 6)) }; moving = true; } }
      show(r);
      if (r.k >= 0.97 && !r.down && r.side === r.sideTo) { r.down = true; r.onDown(); } else if (r.k < 0.9) r.down = false;
      // The record turns up to speed as the needle comes over, and slows down after.
      const speed = r.want && !r.closing && !turn ? soft(part(r.k, 0.05, 0.5)) : 0; r.speed += clamp(speed - r.speed, -dt * (turn ? 2.4 : 1.6), dt * 2.2); if (r.spin) { r.spin.playbackRate = Math.max(0.0001, r.speed); if (r.speed <= 0 && r.spin.playState === 'running') r.spin.pause(); else if (r.speed > 0 && r.spin.playState !== 'running') r.spin.play(); }
      if (r.closing && r.t <= 0) return finish();
      const still = !moving && !r.closing && r.side === r.sideTo && r.t >= END && (r.want ? r.k >= 1 && r.speed >= 1 : r.k <= 0 && r.speed <= 0) && Math.abs(r.r - r.rTo) <= 0.01;
      if (!still) raf = requestAnimationFrame(step); else r.last = 0;
    }
    const wake = () => { if (run && !raf) { run.last = 0; raf = requestAnimationFrame(step); } };
    const lerp = (a, b, e) => a.clone().lerp(b, e), arc = (a, b, e, up) => { const p = lerp(a, b, e); p.y += Math.sin(Math.PI * e) * up; return p; };
    function show(r) {
      const t = r.t, open = soft(part(t, 0, 0.8)), f = r.from;
      look_(mixView(crateView(f), deckView(r.area), soft(part(t, 0.2, 1.6))));
      if (r.clip !== open) { r.clip = open; stage.style.clipPath = open >= 1 ? 'none' : `inset(${(f.y * (1 - open)).toFixed(1)}px ${((innerWidth - f.x - f.w) * (1 - open)).toFixed(1)}px ${((innerHeight - f.y - f.h) * (1 - open)).toFixed(1)}px ${(f.x * (1 - open)).toFixed(1)}px round ${(20 * (1 - open)).toFixed(1)}px)`; }
      flip(r.f);
      // The sleeve: up out of the crate, over to the turntable, then back against the wall.
      const p = stand(r.i - r.f), P0 = v3([p.x, p.y, p.z]), P1 = v3([p.x, p.y + 34, p.z + 3]), H = v3([103, 27, -4]), Z = v3([108, 0.1 + SLEEVE / 2 * Math.cos(0.29), -25.6 - SLEEVE / 2 * Math.sin(0.29) + 0.3]);
      const a = soft(part(t, 0, 0.62)), b = soft(part(t, 0.5, 1.5)), c = soft(part(t, 1.9, 2.75));
      const q0 = rot(-0.03, p.ry), qh = rot(-0.55, 0.04, 0), qz = rot(-0.29, 0, 0);
      const sp = lerp(P0, P1, a).lerp(arc(P1, H, b, 6), b > 0 ? Math.min(1, b * 3) : 0), sq = q0.clone().slerp(qh, b);
      const away = soft(part(t, 1.3, 1.85)); H.x -= 7 * away; if (b >= 1) sp.copy(H);
      if (c > 0) { sp.copy(arc(H, Z, c, 4)); sq.copy(qh).slerp(qz, c); }
      place(r.el, sp, sq, SLEEVE, px); r.el.style.zIndex = '1200'; shades[r.i].style.opacity = S.dim + c * (S.night ? 0.1 : 0.05);
      peeks[r.i].style.transform = `translateY(${-p.rise * 27 * (1 - soft(part(t, 0, 0.5)))}%) rotate(${(r.f * 70 + r.i * 47) % 360}deg)`; peeks[r.i].style.visibility = t > 1.3 ? 'hidden' : '';
      // The record: out of the sleeve, flat, down onto the platter.
      const live = t > 1.3; r.disc.style.visibility = live ? '' : 'hidden';
      if (live) {
        const slide = soft(part(t, 1.3, 1.9)), fly = soft(part(t, 1.72, 2.5)), land = out(part(t, 2.42, END)), hq = rot(-0.55, 0.04, 0);
        const side = v3([1, 0, 0]).applyQuaternion(hq).multiplyScalar(slide * SLEEVE * 0.98), A = H.clone().add(side), over = v3([PLATTER[0], PLATTER[1] + 5, PLATTER[2]]), dp = arc(A, over, fly, 3); dp.y -= 5 * land;
        const dq = hq.slerp(rot(-Math.PI / 2), fly);
        if (r.fl > 0) {
          const u = r.fl; dp.y += 17.5 * soft(part(u, 0, 0.42)) * (1 - soft(part(u, 0.58, 1))); dp.z += 2 * Math.sin(Math.PI * u);
          dq.premultiply(rot(Math.PI * soft(part(u, 0.13, 0.87))));
          const seen = v3([0, 0, 1]).applyQuaternion(dq).dot(lens.cam.clone().sub(dp).normalize());
          if (seen < 0) { dq.multiply(rot(Math.PI)); other(r); }
          // its rim, for the moment it is seen from the side
          const e = Math.abs(seen) < 0.16; r.rim.style.visibility = e ? '' : 'hidden'; if (e) { const c = lens.cam.clone().sub(dp); place(r.rim, dp, rot(-Math.atan2(c.y, c.z)), DISC, px); }
        } else r.rim.style.visibility = 'hidden';
        place(r.disc, dp, dq, DISC, px); r.disc.style.zIndex = t < 1.86 ? '1150' : '1250';
        const down = clamp(1 - (dp.y - PLATTER[1]) / 16) * fly; S.discShade.visible = down > 0; S.discShade.material.uniforms.a.value = 0.55 * down; S.discShade.material.uniforms.b.value = 1.2 + (1 - land) * 5; S.discShade.position.x = PLATTER[0] + 1.6 * (1 - land) + 0.4;
      } else S.discShade.visible = false;
      S.wallShade.visible = S.tableShade.visible = c > 0.3; S.wallShade.material.uniforms.a.value = 0.34 * part(c, 0.3, 1); S.tableShade.material.uniforms.a.value = 0.5 * part(c, 0.6, 1); S.wallShade.material.uniforms.b.value = 5;
      S.front.c.style.zIndex = t < 0.6 ? '1500' : t < 2.45 || r.fl > 0 ? '1050' : '1500';
      pose(r.k, r.r); render();
    }
    const area = (panel) => { // the part of the window the details card leaves free
      const b = panel.getBoundingClientRect(), side = panel.classList.contains('side');
      return side ? { x: 0, y: 0, w: panel.offsetLeft, h: innerHeight } : { x: 0, y: 8, w: innerWidth, h: Math.max(200, innerHeight - panel.offsetHeight - (innerHeight - panel.offsetTop - panel.offsetHeight) - 16) };
    };
    function play(i, f, audio) {
      if (run) return; const r = records[i], b = stage.getBoundingClientRect(), l = look(r);
      const overlay = document.createElement('div'); overlay.className = 'pull d3-pull'; overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-label', r.title);
      const hold = document.createComment('stage'); stage.replaceWith(hold);
      const disc = document.createElement('div'); disc.className = 'd3-disc' + (l.translucent ? ' see-through' : ''); disc.innerHTML = '<div class="vinyl"><div class="label"><span class="side-l"></span></div></div><div class="sheen"></div>';
      const rim = document.createElement('div'); rim.className = 'd3-rim'; rim.style.visibility = 'hidden';
      const vinyl = disc.firstChild; vinyl.style.background = l.background; vinyl.firstChild.style.backgroundImage = peeks[i].querySelector('.peek-label').style.backgroundImage;
      disc.style.visibility = 'hidden'; stage.append(disc, rim); overlay.append(stage); document.body.append(overlay); document.documentElement.classList.add('d3-open');
      const state = run = { i, f, el: sleeves[i], disc, rim, vinyl, side: 0, sideTo: 0, face: 0, fl: 0, names: [], overlay, hold, from: { x: b.left, y: b.top, w: b.width, h: b.height }, t: 0, k: 0, r: 14, rTo: 14, want: false, speed: 0, last: 0, closing: false, down: false, onDown: () => {}, focus: document.activeElement };
      // The panel (title, price, tracks) comes from Dig; it tells the turntable which song plays.
      const ctl = { audio, want(on, n, of) { state.want = on; if (on) state.rTo = 14.1 - (of > 1 ? n / (of - 1) : 0) * 6.6; if (reduced() && on) { state.k = 1; state.r = state.rTo; } wake(); },
        // which side of the record faces up; names: what is printed on the label
        sides(names) { state.names = names; vinyl.querySelector('.side-l').textContent = names[state.face] || ''; }, side(n) { if (n === state.sideTo || state.fl > 0) return n === state.sideTo; state.sideTo = n; state.down = false; wake(); return true; }, get up() { return state.sideTo; }, get turning() { return state.fl > 0; },
        whenDown(fn) { state.onDown = fn; if (state.down && state.side === state.sideTo) fn(); }, get down() { return state.down; } };
      state.panel = panelFor(r, overlay, ctl, (then) => close(false, then)); state.area = state.areaTo = area(state.panel.el);
      // The card grows when its songs arrive: the view then moves over gently.
      if (window.ResizeObserver) { state.watch = new ResizeObserver(() => { if (run === state) { state.areaTo = area(state.panel.el); wake(); } }); state.watch.observe(state.panel.el); }
      state.spin = reduced() || !vinyl.animate ? null : vinyl.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 1800, iterations: Infinity }); if (state.spin) state.spin.pause();
      size(); if (reduced()) { state.t = END; show(state); } wake();
    }
    function close(now, then) {
      const r = run; if (!r) return; if (then) r.then = then; if (r.closing && !now) return;
      if (!r.closing) { r.closing = true; r.want = false; if (!r.fl) r.sideTo = r.side; r.panel.close(); }
      if (now || reduced()) finish(); else wake();
    }
    function finish() {
      const r = run; if (!r) return; run = null; cancelAnimationFrame(raf); raf = 0; if (r.watch) r.watch.disconnect(); if (r.spin) r.spin.cancel(); r.disc.remove(); r.rim.remove(); peeks[r.i].style.visibility = '';
      stage.style.clipPath = ''; if (r.hold.isConnected || r.hold.parentNode) r.hold.replaceWith(stage); r.overlay.remove(); document.documentElement.classList.remove('d3-open');
      S.wallShade.visible = S.tableShade.visible = S.discShade.visible = false; S.front.c.style.zIndex = ''; pose(0, 14);
      if (r.scroll != null) scroller.scrollLeft = r.scroll; size(); flip(at()); render(); if (r.focus && r.focus.focus) r.focus.focus({ preventScroll: true }); if (r.then) r.then();
    }
    const onResize = () => { if (!run) return; run.area = run.areaTo = area(run.panel.el); const b = run.hold.parentNode.getBoundingClientRect(); run.from = { x: b.left, y: b.top, w: b.width, h: b.height }; run.clip = -1; size(); show(run); };
    window.addEventListener('resize', onResize);
    const me = active = {
      flip, play, close, get open() { return !!run; },
      size() { if (run) return; size(); flip(at()); render(); },
      draw() { if (run) show(run); else if (w) { flip(at()); render(); } },
      lost() { close(true); scroller.classList.remove('is-3d'); frame.classList.remove('is-3d'); S = null; onLost(); },
      seek(t, k = 0) { if (!run) return; cancelAnimationFrame(raf); raf = 1; run.t = t; run.k = k; run.r = run.rTo; run.area = run.areaTo; show(run); }, // for tests
      turnTo(u) { if (!run) return; cancelAnimationFrame(raf); raf = 1; run.t = END; run.k = 0; run.fl = u; show(run); },
      debug: () => run && { t: run.t, k: run.k, speed: run.speed, idle: !raf },
    };
    return me;
  }
  return { attach, get active() { return active; }, at(h) { hour = h; if (S) S.theme(); } };   // at(h): try another hour, null = now
})();
