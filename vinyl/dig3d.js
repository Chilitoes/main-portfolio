/*
 * Dig3D: a real wooden crate and turntable around the records. Shapes and light come from Blender
 * (scripts/crate-3d). Covers and records stay normal page images, placed with the same camera as the 3D
 * drawing, between two canvases: the room and the back of the crate behind them, the front of the crate and
 * the tonearm before them. While you flip, only the covers move; the 3D is drawn again only when a record
 * travels to the turntable. "All on the shelf" steps back to a wall shelf with every record on it (loaded
 * when first opened). Anything missing (WebGL 2, files): Dig stays as it was.
 */
const Dig3D = (() => {
  const V = '5';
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
    uniform sampler2D tL, tO, tW, tR, tLe, tRe; uniform vec3 uWall, uTint, uCam; uniform float uLive, uEve, uFade;   // tLe, tRe, uEve: the same room in the evening
    vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
    // The room as the turntable sees it, from sharp (0) to very soft (3).
    vec3 level(vec2 q, float k) { vec2 u = vec2(q.x, (clamp(q.y, .004, .996) + k) / 4.); vec3 c = texture(tR, u).rgb, e = texture(tRe, u).rgb; return mix(c * c * 14., e * e * 8., uEve); }
    vec3 room(vec3 r, float rough) {
      vec2 q = vec2(.5 + atan(r.x, -r.z) / 6.2831853, acos(clamp(r.y, -1., 1.)) / 3.1415927); float k = clamp(rough * 5., 0., 3.), a = min(floor(k), 2.);
      return mix(level(q, a), level(q, a + 1.), k - a);
    }
    void main() {
      vec3 n = normalize(vN), v = normalize(uCam - vP); if (dot(n, v) < 0.) n = normalize(n - v * dot(n, v) * 1.02);
      vec3 l = texture(tL, vL).rgb, le = texture(tLe, vL).rgb; if (vP.y > 167. && vM == 2) { l = le = vec3(0.); vec2 d = dFdx(vL) / max(length(dFdx(vP)), 1e-4) * 2.4; for (int i = -7; i < 8; i++) { l += texture(tL, vL + d * float(i)).rgb / 15.; le += texture(tLe, vL + d * float(i)).rgb / 15.; } } l = mix(l * l * 2.6, le * le * 1.5, uEve);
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
      o = vec4(toS(x), vM == 2 && uFade < 2. ? uFade * smoothstep(18., 34., vP.y) * smoothstep(168., 152., vP.y) * smoothstep(-119., -80., vP.x) * smoothstep(221., 182., vP.x) : 1.);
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

  // The wall shelf: its shape and its own light, day and evening.
  async function loadWall() {
    const get = (f) => fetch(url(f)).then((r) => { if (!r.ok) throw new Error(f); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); });
    const [buf, day, eve] = await Promise.all([get('wall.bin.gz'), picture('wall-light.webp'), picture('wall-light-eve.webp')]); if (!S) throw new Error('lost');
    const make = S.ub.tex.make, fade = { value: 0 }, m = S.mat({ ...S.ub, tL: { value: make(day, false) }, tLe: { value: make(eve, false) }, uFade: fade }); m.transparent = true;
    const mesh = new T.Mesh(read(buf).shelf, m); mesh.visible = false; mesh.renderOrder = -1; S.back.scene.add(mesh);
    const shades = [0, 1, 2, 3].map(() => { const a = S.shade(31, 31), b = S.shade(33, 5); b.rotation.x = -Math.PI / 2; a.material.uniforms.b.value = 4.5; a.material.uniforms.a.value = 0.42; b.material.uniforms.b.value = 1.8; b.material.uniforms.a.value = 0.6; return [a, b]; });
    { // the bare wall goes on above the shelf, for tall windows, with the light it has along its top edge
      const base = S.back.scene.children[0], A = base.geometry.attributes, ix = base.geometry.index.array, P = A.position, wall_ = []; let top = -1e9, lo = 1e9, hi = -1e9, z = 0;
      for (let i = 0; i < ix.length; i += 3) { const t = [ix[i], ix[i + 1], ix[i + 2]]; if (A.m.array[t[0]] !== 2 || A.normal.getZ(t[0]) < 0.9) continue; wall_.push(t); for (const k of t) { top = Math.max(top, P.getY(k)); lo = Math.min(lo, P.getX(k)); hi = Math.max(hi, P.getX(k)); } }
      const light = (x, y) => { for (const t of wall_) { const [ax, ay, bx, by, cx, cy] = t.flatMap((k) => [P.getX(k), P.getY(k)]), d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(d) < 1e-6) continue; const u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d, v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d, q = [u, v, 1 - u - v]; if (Math.min(...q) < -1e-4) continue; z = t.reduce((s, k, j) => s + P.getZ(k) * q[j], 0); return { at: [0, 1].map((c) => t.reduce((s, k, j) => s + A.uvl.array[k * 2 + c] * q[j], 0)), t: t[0] }; } return null; };
      const N = 48, pos = [], uvl = [], src = [], idx = []; for (let i = 0; i < N; i++) { const a = lo + (hi - lo) * i / N, b = lo + (hi - lo) * (i + 1) / N, p = light(a + 0.4, top - 3), q = light(b - 0.4, top - 3); if (!p || !q) continue; const o = src.length; for (const [x, y, l] of [[a, top - 0.5, p], [b, top - 0.5, q], [a, top + 260, p], [b, top + 260, q]]) { pos.push(x, y, z); uvl.push(...l.at); src.push(l.t); } idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
      const n = new T.BufferGeometry(); for (const [k, q] of Object.entries(A)) { const f = k === 'position' ? pos : k === 'uvl' ? uvl : src.flatMap((i) => Array.from(q.array.slice(i * q.itemSize, (i + 1) * q.itemSize))); n.setAttribute(k, new T.BufferAttribute(new Float32Array(f), q.itemSize)); } n.setIndex(idx); const more = new T.Mesh(n, base.material); more.frustumCulled = false; S.back.scene.add(more); if (window.__wallinfo) window.__wallinfo = [lo, hi, top, z, wall_.length, idx.length];
    }
    S.wall = { mesh, fade, shades };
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
      return { tL: { value: tex(light, false) }, tO: { value: tex(oak, true, 1) }, tW: { value: r === back.r ? tex(walnut, true, 1) : null }, tR: { value: Object.assign(tex(room, false), { flipY: false, generateMipmaps: false, minFilter: T.LinearFilter, wrapS: T.RepeatWrapping }) }, uWall: { value: new T.Color() }, uTint: { value: new T.Color() }, uCam: { value: new T.Vector3() }, uLive: { value: 0 }, uEve: { value: 0 }, uFade: { value: 2 }, tLe: { value: tex(blank, false) }, tRe: { value: tex(blank, false) }, tex: { value: null, make: tex } };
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
    S = { back, front, cam, ub, uf, arm, dark, wallShade, tableShade, discShade, name, shade, mat };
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
  async function attach({ frame, scroller, stage, sleeves, peeks, shades, records, look, panelFor, onLost, at, art, spineArt, esc, caption, startAudio, showAt, want }) {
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
    const model = m4(), tmp = m4(), one = v3([1, 1, 1]);
    // The page transform that puts a flat square of `size` cm (drawn `box` px wide) at a place in the scene.
    function placed(pos, q, size, box) {
      const k = size / box; model.compose(pos, q, one).multiply(tmp.makeScale(k, -k, 1)).multiply(tmp.makeTranslation(-box / 2, -box / 2, 0)); return css3(box / 2);
    }
    const place = (el, pos, q, size, box) => { el.style.transform = placed(pos, q, size, box); };
    const put = (el, mid) => { el.style.transform = css3(mid); };
    function css3(mid = 0) {
      const s = lens.F / lens.D;
      model.premultiply(lens.view).premultiply(tmp.makeScale(s, -s, s)).premultiply(tmp.makeTranslation(0, 0, lens.F));
      // Perspective and place in one matrix, divided so that the middle of the element needs no further division: some browsers leave that out.
      const e = model.elements, F = lens.F, out = new Array(16); for (let c = 0; c < 4; c++) { const o = c * 4; out[o] = e[o]; out[o + 1] = e[o + 1]; out[o + 2] = e[o + 2]; out[o + 3] = e[o + 3] - e[o + 2] / F; } const k = 1 / (out[15] + (out[3] + out[7]) * mid);
      return `translate(${lens.cx.toFixed(2)}px,${lens.cy.toFixed(2)}px) matrix3d(${out.map((n, q) => (n * k).toFixed(q % 4 === 3 ? 9 : 6)).join(',')})`;
    }
    const pos = v3([0, 0, 0]);
    function stand(d) { // where a record stands: d records away from the front one
      // e alone would stop every cover at the front and again beside it, then send it off at once. `on` keeps it moving
      // through the front, `off` brings it to the speed of the row as it gets there.
      const ad = Math.abs(d), g = Math.sign(d) || 1, t = Math.min(1, ad), e = t * t * (3 - 2 * t), on = t * (1 - t) * (1 - t), off = t * t * (t - 1), more = Math.max(0, ad - 1);
      const near = Math.max(0, 1 - ad * 1.6), rise = near * near * (3 - 2 * near);
      return { x: g * (e * 24 + on * 12 + (off + more) * 5.2), y: 2 + SLEEVE / 2 + rise * 1.6, z: 9.5 - e * 14.5 - more * 1.2, ry: -g * (e + on * 0.4) * 0.9, ad, rise };
    }
    const shown = sleeves.map(() => true), wrote = sleeves.map(() => ({}));
    const set = (i, k, el, name, v) => { const w = wrote[i]; if (w[k] !== v || el.style[name] !== v) { w[k] = v; el.style[name] = v; } };
    const ORDER = (i, front) => String(1000 - 2 * Math.abs(i - front)), SEEN = 5.7, PEEK = 2.4;
    const fade = (p) => String(+clamp((SEEN - p.ad) * 2).toFixed(3)), shade = (p) => String(+(Math.min(0.6, p.ad * 0.17) + S.dim).toFixed(4));
    const sleeveAt = (p) => placed(pos.set(p.x, p.y, p.z), rot(-0.03, p.ry), SLEEVE, px);
    // ---------- a movement known in advance, given to the browser whole ----------
    // Safari runs a page's own drawing 60 times a second at most, also on a 120 Hz screen; animations it can run by itself
    // may go at the screen's full rate. So a glide is worked out once, as keyframes, and flip() only keeps the order of the
    // records and which ones are there. Any full flip() ends it: what is on the page is then right again.
    let riding = null;
    const land = () => { if (riding) { const all = riding; riding = null; for (const a of all) a.cancel(); } };
    // path(t): the crate's place t ms after `start` (the page's clock), for `ms` long.
    function ride(path, ms, start) {
      land(); if (run || wall || !(ms > 60)) return false;
      const marks = []; for (let t = 0; t < ms - 4;) { const f = path(t); marks.push([t / ms, f]); t += Math.max(1000 / 120, Math.min(1000 / 30, 0.09 / (Math.abs(path(t + 1) - f) + 1e-6))); } // closer together where it goes fast
      marks.push([1, path(ms)]);
      const all = [], go = (el, keys) => { const a = el.animate(keys, { duration: ms, fill: 'both' }); a.startTime = start; all.push(a); };
      // Only the moments a record is near enough to be seen, and one more on each side; before and after, it holds still.
      const during = (i, far) => { const on = marks.map(([, f]) => Math.abs(i - f) < far), k = marks.filter(([, f], n) => { const d = Math.abs(i - f); return (on[n] || on[n - 1] || on[n + 1]) && (d < 1.4 || d > 5 || n % 3 === 0); }); // (in the row beside the front one it goes straight: a third will do)
        if (!k.length) return k; if (k[0][0] > 0) k.unshift([0, k[0][1]]); if (k[k.length - 1][0] < 1) k.push([1, k[k.length - 1][1]]); return k; };
      sleeves.forEach((el, i) => {
        const k = during(i, SEEN); if (!k.length) return; const at_ = k.map(([offset, f]) => [offset, stand(i - f)]);
        go(el, at_.map(([offset, p]) => ({ offset, transform: sleeveAt(p), opacity: fade(p) })));
        go(shades[i], at_.map(([offset, p]) => ({ offset, opacity: shade(p) })));
        const near = during(i, PEEK); if (near.length) go(peeks[i], near.map(([offset, f]) => ({ offset, transform: peekAt(stand(i - f), i, f) })));
      });
      riding = all; return true;
    }
    const peekAt = (p, i, f) => `translateY(${(-p.rise * 27).toFixed(3)}%) rotate(${(f * 70 + i * 47).toFixed(2)}deg)`;
    function flip(f, alone) { // alone: the glide draws the records itself
      if (!alone) land(); else alone = !!riding;
      const kept = run ? run.i : -1, front = Math.round(f);
      sleeves.forEach((el, i) => {
        if (i === kept || wall && wall.out.some((m) => m.i === i)) return;
        const p = stand(i - f), hide = p.ad > SEEN;
        if (hide === shown[i]) { el.style.display = hide ? 'none' : ''; shown[i] = !hide; }
        if (hide) return;
        // The order only changes when another record comes to the front; written every frame, it made the browser sort all layers again.
        set(i, 'z', el, 'zIndex', ORDER(i, front)); if (alone) return;
        el.style.transform = sleeveAt(p); set(i, 'o', el, 'opacity', fade(p));
        if (p.ad < PEEK) peeks[i].style.transform = peekAt(p, i, f); // further back the record is out of sight
        shades[i].style.opacity = shade(p);
      });
    }

    function size() {
      const full = !!run || !!wall, W = full ? innerWidth : stage.clientWidth, H = full ? innerHeight : stage.clientHeight; if (!W || !H) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (W !== w || H !== h || dpr !== size.d) { w = W; h = H; size.d = dpr; for (const l of [S.back, S.front]) { l.r.setPixelRatio(dpr); l.r.setSize(w, h, false); } }
      if (!full) { const a = crateView({ x: 0, y: 0, w, h }); look_(a); const p = Math.round(SLEEVE * a.s * 1.06); if (p !== px || stage.style.getPropertyValue('--sw') !== p + 'px') { px = p; stage.style.setProperty('--sw', px + 'px'); } }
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

    // ---------- the record wall: the whole collection on the shelf above ----------
    // Numbers from scripts/crate-3d/wall.py. Spines are page elements in one flat sheet per bay, placed with the camera.
    const SPINE_Z = -3.2, WALL_D = 200, BAYS = [[-27.8, 49.9, 100], [52.1, 129.8, 100], [-27.8, 49.9, 64], [52.1, 129.8, 64]], FACE = 36, MOST = 740;
    let wall = null, wraf = 0;
    const make = (cls, html = '') => { const el = document.createElement('div'); el.className = cls; el.innerHTML = html; return el; };
    const css = (u) => (u ? `url("${String(u).replace(/"/g, '%22')}")` : '');
    const room = () => { const low = h < 480; return { x: 0, y: low ? 6 : 58, w, h: h - (low ? 12 : 58 + 124) }; };
    const wallScale = (f) => Math.max(4.2, Math.min(f.h / 80, w > 1000 ? f.w / 170 : clamp(w / 51, 7.4, 10)));
    const farScale = (f) => Math.min(f.h / 146, f.w / 172);                         // the whole shelf, with the crate and the turntable under it
    const wallView = (W) => { const f = W.room; return { s: W.s, D: WALL_D, cx: f.x + f.w / 2, cy: f.y + f.h / 2, x: W.x, y: W.y, z: SPINE_Z, pitch: 0 }; };
    // How far away: z 1 the whole shelf, 0 close enough to read the spines. nx: where you stand when you are close.
    function range(W) {
      W.s = W.near * Math.pow(W.far / W.near, W.z); const k = (1 / W.s - 1 / W.near) / (1 / W.far - 1 / W.near || 1); W.y = 98.6 + (W.fy - 98.6) * k;
      if (W.z > 0) { const [lo, hi] = limits(W, W.near); W.x = clamp(W.nx, lo, hi) * (1 - k) + 51 * k; }
    }
    const limits = (W, s = W.s) => { const half = w / 2 / s, lo = -34 + half, hi = 136 - half; return lo > hi ? [51, 51] : [lo, hi]; };
    // Who stands where: spines from left to right, top row first; the most valuable ones show their cover when there is room.
    function arrange() {
      const all = records.map((r, i) => i).slice(0, MOST), n = all.length, space = BAYS.map(([a, b]) => b - a - 0.6), sum = space.reduce((a, b) => a + b);
      let F = Math.min(4, Math.floor(n / 3)); while (F && (sum - F * FACE) / (n - F) < 0.6) F--;
      const seen = new Set(), best = new Set([...all].sort((a, b) => (records[b].value || 0) - (records[a].value || 0)).filter((i) => { const k = spineArt(records[i]); return k && !seen.has(k) && seen.add(k); }).slice(0, F)); F = best.size; const t = clamp((sum - F * FACE - 2) / Math.max(1, n - F), 0.41, 0.95);
      const at_ = [], end = [], rest = all.filter((i) => !best.has(i)), faces = all.filter((i) => best.has(i)); let b = 0, x = 0;
      faces.forEach((i, k) => { const [, right, y] = BAYS[k]; space[k] -= FACE; at_[i] = { face: true, bay: k, x: right - FACE / 2 - 1, y: y + 15.62, z: -21.6 }; });
      for (const i of rest) { while (b < 3 && x + t > space[b]) { b++; x = 0; } at_[i] = { bay: b, x: BAYS[b][0] + 0.3 + x + t / 2, y: BAYS[b][2] + SLEEVE / 2, z: SPINE_Z - SLEEVE / 2, t }; x += t; end[b] = x; }
      for (const i of faces) { const a = at_[i], [left, right] = BAYS[a.bay]; a.x = Math.min(right - FACE / 2 - 1, left + (end[a.bay] || 1) + 4.5 + SLEEVE / 2); } // close to its neighbours when there is room to spare
      return { at: at_, t, order: all };
    }
    function build(W) {
      if (W.box) W.box.remove(); const u = W.u = W.s, box = W.box = make('wall-items'); W.runs = []; W.ends = []; W.faces = []; W.spine = [];
      box.setAttribute('aria-hidden', 'true');
      BAYS.forEach(([left, right, y], b) => {
        const mine = W.order.filter((i) => W.at[i].bay === b && !W.at[i].face); if (!mine.length) return;
        const el = make('wall-run'), t = W.t0; el.style.cssText = `width:${(mine.length * t * u).toFixed(2)}px;height:${(SLEEVE * u).toFixed(2)}px;--u:${u.toFixed(3)}px`;
        const label = t * u > 6.4;
        el.innerHTML = mine.map((i, k) => { const r = records[i]; return `<i data-i="${i}" style="left:${(k * t * u).toFixed(2)}px;width:${(t * u - 0.25).toFixed(2)}px;--v:${((i * 37) % 11) / 90}">${label ? `<b>${esc(r.artist)}&ensp;${esc(r.title)}</b>` : ''}</i>`; }).join('');
        [...el.children].forEach((s, k) => { s.style.backgroundImage = css(spineArt(records[mine[k]])); W.spine[mine[k]] = s; });
        box.append(el); W.runs.push({ el, x: left + 0.3, y: y + SLEEVE });
        const last = mine[mine.length - 1], end = make('wall-plate wall-end'); end.style.backgroundImage = css(spineArt(records[last])); box.append(end); W.ends.push({ el: end, i: last, bay: b, x: W.at[last].x + t / 2, y: y + SLEEVE / 2, stop: right });
      });
      W.order.filter((i) => W.at[i].face).forEach((i) => { const el = make('wall-plate wall-face', art(records[i])); box.append(el); W.faces.push({ el, i, a: W.at[i] }); });
      W.shadow = make('wall-plate wall-shadow'); box.append(W.shadow);
      stage.insertBefore(box, S.back.c.nextSibling);
    }
    // The page elements lie on top of the picture of the shelf, so what its front edges hide has to be cut off them.
    // Seen through the opening of bay b: how far you can look at depth z. The opening is 33.6 high, its edges stand at z -2.
    const EDGE_Z = -2, through = (b, z) => { const c = lens.cam, k = z < EDGE_Z ? (c.z - z) / (c.z - EDGE_Z) : 1, [l, q, y] = BAYS[b]; return { l: c.x + (l - c.x) * k, r: c.x + (q - c.x) * k, b: c.y + (y - c.y) * k, t: c.y + (y + 33.6 - c.y) * k }; };
    const pc = (x) => (clamp(x, 0, 1) * 100).toFixed(2) + '%';
    function behind(b, p) { // the visible part of a cover standing at p in bay b, leaning back
      const half = SLEEVE / 2, dz = half * Math.sin(0.13), dy = half * Math.cos(0.13); if (p.z - dz >= EDGE_Z) return '';
      const u = through(b, p.z - dz), d = through(b, p.z + dz), X = (x) => (x - p.x) / SLEEVE + 0.5, Y = (y) => 0.5 - (y - p.y) / (2 * dy);
      if (X(Math.max(u.l, d.l)) <= 0 && X(Math.min(u.r, d.r)) >= 1 && Y(u.t) <= 0 && Y(d.b) >= 0.9995) return '';
      return `polygon(${pc(X(u.l))} ${pc(Y(u.t))},${pc(X(u.r))} ${pc(Y(u.t))},${pc(X(d.r))} ${pc(Y(d.b))},${pc(X(d.l))} ${pc(Y(d.b))})`;
    }
    const sheet = (el, x, y, z, u) => { model.makeTranslation(x, y, z).multiply(tmp.makeScale(1 / u, -1 / u, 1)); put(el); };
    const LEAN = rot(-0.13), EDGE = rot(0, Math.PI / 2), plate = (el, p, q, size = SLEEVE) => place(el, p, q, size, px);
    function shelf(W) { // everything that stands on the wall, seen from where the camera is now
      for (const r of W.runs) sheet(r.el, r.x, r.y, SPINE_Z, W.u);
      const c = lens.cam, d = c.z - SPINE_Z;
      for (const e of W.ends) {
        const seen = c.x > e.x + 0.4 && !W.out.some((m) => m.i === e.i); e.el.style.visibility = seen ? '' : 'hidden'; if (!seen) continue;
        const deep = c.x > e.stop ? d * (c.x - e.x) / (c.x - e.stop) - d : 99; const v = clamp(deep / SLEEVE), n = through(e.bay, SPINE_Z), f = through(e.bay, SPINE_Z - SLEEVE * v), Y = (y) => pc(0.5 - (y - e.y) / SLEEVE);
        e.el.style.clipPath = `polygon(0 ${Y(n.t)},${pc(v)} ${Y(f.t)},${pc(v)} ${Y(f.b)},0 ${Y(n.b)})`;
        plate(e.el, pos.set(e.x + 0.01, e.y, SPINE_Z - SLEEVE / 2), EDGE);
      }
      for (const f of W.faces) { const away = W.out.some((m) => m.i === f.i); f.el.style.visibility = away ? 'hidden' : ''; if (!away) { plate(f.el, pos.set(f.a.x, f.a.y, f.a.z), LEAN); f.el.style.clipPath = behind(f.a.bay, f.a); } }
    }
    // In your hands: in front of the shelf, in the middle of the free part of the window.
    const hand = (W) => { const f = W.room, size = Math.max(W.s * SLEEVE * 1.15, Math.min(w * 0.76, f.h * 0.55, 470)), d = lens.F * SLEEVE / size; return v3([lens.cam.x, lens.cam.y - (f.y + f.h * 0.53 - lens.cy) * d / lens.F, lens.cam.z - d]); };
    function moved(W, m) { // one record between its place (p 0) and your hands (p 1)
      const a = W.at[m.i], el = sleeves[m.i], H = hand(W), P = v3([a.x, a.y, a.z]), q = a.face ? LEAN.clone() : EDGE.clone(), turn = soft(part(m.p, 0.36, 1)), slide = soft(part(m.p, 0, 0.44)) * (a.face ? 28 : 34); // straight out of the shelf first
      P.z += slide; const cut = a.face && !turn ? behind(a.bay, P) : ''; P.lerp(H, turn); q.slerp(rot(0), turn);
      if (!shown[m.i]) { el.style.display = ''; shown[m.i] = true; }
      el.style.zIndex = String(1200 + m.n); el.style.opacity = 1; shades[m.i].style.opacity = S.dim + (1 - turn) * 0.16;
      m.rise = soft(part(m.p, 0.8, 1)) * 0.62; peeks[m.i].style.transform = `translateY(${-m.rise * 27}%) rotate(${(m.i * 47) % 360}deg)`; peeks[m.i].style.visibility = m.p > 0.78 ? '' : 'hidden';
      plate(el, P, q); m.pos = P; m.q = q;
      const bare = a.face || slide > 33 ? 1 : clamp(slide / SLEEVE), t = W.t0, front = v3([0, 0, 1]).applyQuaternion(q).dot(lens.cam.clone().sub(P)) > 0;
      el.style.clipPath = bare < 1 ? `inset(0 ${((1 - bare) * 100).toFixed(1)}% 0 0)` : cut; m.back.style.clipPath = bare < 1 ? `inset(0 0 0 ${((1 - bare) * 100).toFixed(1)}%)` : '';
      const edge = v3([-1, 0, 0]).applyQuaternion(q), side = !a.face && edge.dot(lens.cam.clone().sub(P)) > SLEEVE / 2;
      m.spine.style.visibility = side ? '' : 'hidden'; m.back.style.visibility = front || a.face ? 'hidden' : '';
      m.spine.style.zIndex = m.back.style.zIndex = String(1200 + m.n);
      if (side) plate(m.spine, v3([-SLEEVE / 2, 0, -t / 2]).applyQuaternion(q).add(P), q.clone().multiply(rot(0, -Math.PI / 2)));
      if (!front) plate(m.back, v3([0, 0, -t]).applyQuaternion(q).add(P), q.clone().multiply(rot(0, Math.PI)));
      if (m.dir > 0 || W.out.length === 1) { W.shadow.style.opacity = turn * (S.night ? 0.8 : 0.55); plate(W.shadow, v3([P.x + 1.5, P.y - 2.5, SPINE_Z + 2]), rot(0), SLEEVE * 1.5); }
    }
    function clearCrate() { sleeves.forEach((el, i) => { if (shown[i] && !(wall && wall.out.some((m) => m.i === i)) && !(run && run.i === i)) { el.style.display = 'none'; shown[i] = false; } }); }
    function showWall() {
      const W = wall, f = W.from, open = soft(part(W.t, 0, 0.55));
      look_(mixView(crateView(f), wallView(W), soft(W.t)));
      if (W.clip !== open) { W.clip = open; stage.style.clipPath = open >= 1 ? 'none' : `inset(${(f.y * (1 - open)).toFixed(1)}px ${((innerWidth - f.x - f.w) * (1 - open)).toFixed(1)}px ${((innerHeight - f.y - f.h) * (1 - open)).toFixed(1)}px ${(f.x * (1 - open)).toFixed(1)}px round ${(20 * (1 - open)).toFixed(1)}px)`; }
      const low = W.t < 1 || W.z > 0.02; if (low) flip(W.f); else clearCrate(); // the crate below, as long as it can be seen
      S.front.c.style.visibility = low ? '' : 'hidden'; S.front.c.style.zIndex = '1100'; S.wall.fade.value = soft(part(W.t, 0.02, 0.34)); W.box.style.opacity = part(W.t, 0.02, 0.2);
      shelf(W); W.shadow.style.opacity = 0; for (const m of W.out) moved(W, m); render();
    }
    function wstep(now) {
      wraf = 0; const W = wall; if (!W || run) return; const dt = W.last ? Math.min(0.05, (now - W.last) / 1000) : 1 / 60; W.last = now; let busy = false;
      for (const m of [...W.out]) { const to = m.dir > 0 ? 1 : 0; if (m.p === to) continue; m.p = clamp(m.p + m.dir * dt / (m.dir > 0 ? 1.15 : W.closing ? 0.6 : 0.85)); busy = true; if (m.dir < 0 && m.p <= 0) drop(W, m); }
      if (W.cue) { const m = held(); if (!m || m.i !== W.cue.i) W.cue = null; else if (m.p >= 0.9) { spin(); if (run) return; } }
      if (W.closing) { if (!W.out.length) { W.t = Math.max(0, W.t - dt / 1.45); if (W.t <= 0) return endWall(); } busy = true; } else if (W.t < 1) { W.t = Math.min(1, W.t + dt / 1.7); busy = true; }
      if (W.z !== W.zTo && !W.pinch) { // nearer or further, without a jerk at either end
        const d = W.zTo - W.z; W.zv += (d * 46 - W.zv * 13.6) * dt; W.z += W.zv * dt; if (Math.abs(W.zTo - W.z) < 0.0008 && Math.abs(W.zv) < 0.01) { W.z = W.zTo; W.zv = 0; } range(W); if (W.z === W.zTo) redo(W); busy = true;
      }
      const [lo, hi] = limits(W);
      if (!W.drag && !W.pinch && W.z === W.zTo) {
        if (W.xTo != null) { const d = clamp(W.xTo, lo, hi) - W.x; W.x += d * (1 - Math.exp(-dt * 6)); if (Math.abs(d) < 0.02) W.xTo = null; else busy = true; }
        else if (W.x < lo || W.x > hi) { const e = W.x < lo ? lo : hi; W.v = 0; W.x += (e - W.x) * (1 - Math.exp(-dt * 11)); if (Math.abs(e - W.x) < 0.02) W.x = e; busy = true; }
        else if (Math.abs(W.v) > 0.6) { W.x += W.v * dt; W.v *= Math.exp(-dt * 3.4); busy = true; } else W.v = 0;
      }
      showWall(); if (busy) wraf = requestAnimationFrame(wstep); else W.last = 0;
    }
    // Sheets drawn for the distance you stand at, so they stay sharp.
    function redo(W) { if (Math.abs(W.u / W.s - 1) < 0.02) return; W.hot = null; build(W); for (const m of W.out) if (W.spine[m.i]) W.spine[m.i].style.visibility = 'hidden'; }
    function walk(z, x) { // step back (1) or closer (0), to a place on the shelf
      const W = wall; if (!W || W.closing || run || W.t < 1) return; if (x != null) W.nx = x; else if (z && W.z < 0.5) W.nx = W.x; W.v = 0; W.xTo = null; W.zTo = z; if (reduced()) { W.z = z; W.zv = 0; range(W); if (!z) { const [lo, hi] = limits(W); W.x = clamp(W.nx, lo, hi); } redo(W); } tell(); stir();
    }
    const stir = () => { if (wall && !run && !wraf) wraf = requestAnimationFrame(wstep); };
    function drop(W, m) { W.out.splice(W.out.indexOf(m), 1); m.spine.remove(); m.back.remove(); if (W.spine[m.i]) W.spine[m.i].style.visibility = ''; const el = sleeves[m.i]; el.style.clipPath = ''; peeks[m.i].style.visibility = ''; el.style.display = 'none'; shown[m.i] = false; }
    const held = () => wall && wall.out.find((m) => m.dir > 0) || null;
    function pull(i) { // take record i off the shelf; null puts the one in your hands back
      const W = wall; if (!W || W.closing || run || W.t < 1 && i != null) return; const was = held(); if (was && was.i === i) return;
      if (was) was.dir = -1; W.hot && W.hot.classList.remove('hot'); W.hot = null;
      if (i != null && W.at[i]) {
        want(i);
        let m = W.out.find((o) => o.i === i);
        if (!m) { m = { i, p: 0, spine: make('wall-plate wall-side', '<u></u>'), back: make('wall-plate wall-back') }; const u = m.spine.firstChild; u.style.width = `${(W.t0 / SLEEVE * 100).toFixed(2)}%`; u.style.backgroundImage = m.back.style.backgroundImage = css(spineArt(records[i])); W.box.after(m.spine, m.back); W.out.push(m); if (W.spine[i]) W.spine[i].style.visibility = 'hidden'; }
        m.dir = 1; m.n = W.n = (W.n || 0) + 3; W.kept = i; const x = W.at[i].x, half = w / 2 / W.s - 6; W.v = 0; if (W.zTo) W.nx = x; else if (Math.abs(x - W.x) > half) W.xTo = x;
      }
      if (reduced()) { for (const m of [...W.out]) { m.p = m.dir > 0 ? 1 : 0; if (!m.p) drop(W, m); } if (W.xTo != null) { const [lo, hi] = limits(W); W.x = clamp(W.xTo, lo, hi); W.xTo = null; } }
      tell(); stir();
    }
    function tell() { // the card under the shelf
      const W = wall, m = held(), card = W.ui.querySelector('.wall-card'), far = W.zTo > 0.5, zoom = W.ui.querySelector('.wall-zoom'); card.classList.toggle('has', !!m); zoom.lastChild.textContent = far ? 'Closer' : 'Whole shelf'; zoom.classList.toggle('far', far);
      card.innerHTML = m ? `<div class="wall-text">${caption(records[m.i])}</div><div class="wall-keys"><button type="button" class="dig-step" data-go="-1" aria-label="Previous record">‹</button><button type="button" class="btn primary" data-go="play">Play it</button><button type="button" class="dig-step" data-go="1" aria-label="Next record">›</button></div>`
        : `<div class="wall-text"><div class="t">${records.length > MOST ? `The first ${MOST} of ${records.length} records` : `${records.length} record${records.length === 1 ? '' : 's'}`}</div><div class="a">${matchMedia('(hover: hover) and (pointer: fine)').matches ? 'Click' : 'Tap'} ${far && tight(W) ? 'the shelf to move closer' : 'a spine to pull the record out'}</div></div>`;
    }
    const tight = (W) => W.t0 * W.s < 3.2;                                         // spines too narrow to pick one
    const next = (d) => { const W = wall, m = held(), k = m ? W.order.indexOf(m.i) + d : 0; if (W.order[k] != null) pull(W.order[k]); };
    const spin = () => { const m = held(), W = wall; if (!m || run || W.closing) return; const audio = W.cue && W.cue.i === m.i ? W.cue.audio : startAudio(); if (m.p < 0.9) { W.cue = { i: m.i, audio }; return; } W.cue = null; play(m.i, at(), audio, m); };   // still on its way out: it plays when it is there
    // What is under the pointer: the record in your hands, one on the shelf, or nothing.
    function under(X, Y) {
      const W = wall, m = held(), on = (p, half, extra = 0) => { const k = lens.F / (lens.cam.z - p.z); return Math.abs(X - lens.cx - (p.x - lens.cam.x) * k) < half * k + extra && Math.abs(Y - lens.cy + (p.y - lens.cam.y) * k) < SLEEVE / 2 * k + extra; };
      if (m && m.pos && on(m.pos, SLEEVE / 2)) return { hand: true, i: m.i };
      const f = W.faces.find((q) => on(q.a, SLEEVE / 2)); if (f) return { i: f.i };
      let best = null, far = 14; for (const i of W.order) { const a = W.at[i]; if (a.face || !on({ x: a.x, y: a.y, z: SPINE_Z }, W.t0 / 2, 12)) continue; const d = Math.abs((X - lens.cx) * (lens.cam.z - SPINE_Z) / lens.F + lens.cam.x - a.x) * W.s; if (d < far) { far = d; best = i; } }
      return best == null ? null : { i: best };
    }
    function hands(W) {
      const o = W.overlay, touch = new Map(); let down = null, pinch = null;
      const span = () => { const [a, b] = [...touch.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; }, spot = (X) => lens.cam.x + (X - lens.cx) * (lens.cam.z - SPINE_Z) / lens.F;
      const low = (e) => W.zTo > 0.5 && lens.cam.y - (e.clientY - lens.cy) * lens.cam.z / lens.F < 40 && spot(e.clientX) < 48; // on the crate: back to it
      // Two fingers: closer or further.
      o.addEventListener('pointerdown', (e) => { if (run || W.t < 1 || e.pointerType !== 'touch') return; touch.set(e.pointerId, [e.clientX, e.clientY]); if (touch.size === 2) { const [a, b] = [...touch.values()]; if (down) { down = null; W.drag = false; o.classList.remove('dragging'); } pinch = { d: span(), z: W.z }; W.pinch = true; W.v = 0; W.xTo = null; W.nx = W.z > 0.5 ? spot((a[0] + b[0]) / 2) : W.x; if (held()) pull(null); } });
      o.addEventListener('pointermove', (e) => { if (!touch.has(e.pointerId)) return; touch.set(e.pointerId, [e.clientX, e.clientY]); if (pinch && touch.size > 1) { W.z = clamp(pinch.z + Math.log(span() / pinch.d) / Math.log(W.far / W.near || 0.99)); range(W); stir(); } });
      const lift = (e) => { touch.delete(e.pointerId); if (pinch && touch.size < 2) { const z = W.z > (pinch.z > 0.5 ? 0.8 : 0.2) ? 1 : 0; pinch = null; W.pinch = false; W.zv = 0; walk(z, W.nx); if (W.z === W.zTo) redo(W); stir(); } };
      o.addEventListener('pointerup', lift); o.addEventListener('pointercancel', lift);
      o.addEventListener('pointerdown', (e) => { if (e.button || run || W.t < 1 || pinch || W.z !== W.zTo) return; down = { id: e.pointerId, X: e.clientX, Y: e.clientY, x: W.x, moved: false, trail: [[performance.now(), W.x]] }; W.v = 0; W.xTo = null; });
      o.addEventListener('pointermove', (e) => {
        if (down && e.pointerId === down.id) {
          const dx = e.clientX - down.X; if (!down.moved && Math.abs(dx) < 7) return;
          if (!down.moved) { down.moved = true; down.X = e.clientX; W.drag = true; o.setPointerCapture(e.pointerId); o.classList.add('dragging'); pull(null); return; }
          const [lo, hi] = limits(W); let x = down.x - dx / W.s; if (x < lo) x = lo + (x - lo) * 0.28; if (x > hi) x = hi + (x - hi) * 0.28; W.x = x; down.trail.push([performance.now(), x]); if (down.trail.length > 6) down.trail.shift(); stir();
        } else if (e.pointerType === 'mouse' && !down && !run) { const u = under(e.clientX, e.clientY), el = u && !u.hand && W.spine[u.i] || null; if (el !== W.hot) { if (W.hot) W.hot.classList.remove('hot'); W.hot = el; if (el) el.classList.add('hot'); } o.style.cursor = u ? 'pointer' : ''; o.title = u && !u.hand ? `${records[u.i].artist} · ${records[u.i].title}` : ''; }
      });
      const up = (e) => {
        if (!down || e.pointerId !== down.id) return; const d = down; down = null; W.drag = false; o.classList.remove('dragging');
        if (d.moved) { const now = performance.now(), q = d.trail.filter(([t]) => now - t < 110); if (q.length > 1 && e.type === 'pointerup') { const [a, b] = [q[0], q[q.length - 1]]; W.v = clamp((b[1] - a[1]) / Math.max(0.016, (b[0] - a[0]) / 1000), -260, 260); } return stir(); }
        if (e.type !== 'pointerup' || run) return; const u = under(e.clientX, e.clientY); if (u && u.hand) spin(); else if (!held() && low(e)) shut(); else if (W.zTo > 0.5 && tight(W) && !held()) walk(0, spot(e.clientX)); else pull(u ? u.i : null);
      };
      o.addEventListener('pointerup', up); o.addEventListener('pointercancel', up);
      o.addEventListener('wheel', (e) => { e.preventDefault(); if (run || W.t < 1) return; if (e.ctrlKey) { if (Math.abs(e.deltaY) > 1) { const z = e.deltaY > 0 ? 1 : 0; if (z !== W.zTo) walk(z, z ? null : spot(e.clientX)); } return; } const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 30 : 1), [lo, hi] = limits(W); if (hi - lo < 0.1) return; if (held() && Math.abs(d) > 6) pull(null); W.xTo = clamp((W.xTo == null ? W.x : W.xTo) + d / W.s, lo, hi); stir(); }, { passive: false });
      W.ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || run) return; const g = b.dataset.go; if (g === 'close') shut(); else if (g === 'zoom') { const m = held(); walk(W.zTo > 0.5 ? 0 : 1, W.zTo > 0.5 ? (m ? W.at[m.i].x : W.nx) : null); } else if (g === 'play') spin(); else next(Number(g)); });
      W.key = (e) => { if (run) return; const k = e.key; if (k === 'Escape') { if (held()) pull(null); else shut(); } else if (k === 'ArrowRight' || k === 'ArrowDown') next(1); else if (k === 'ArrowLeft' || k === 'ArrowUp') next(-1); else if (k === '+' || k === '=') walk(0, W.nx); else if (k === '-') walk(1); else if (k === 'Enter' && !(e.target.closest && e.target.closest('button'))) spin(); else return; e.preventDefault(); };
      document.addEventListener('keydown', W.key);
    }
    async function openWall(from) {
      if (wall || run || openWall.busy) return; openWall.busy = true; frame.classList.add('wall-wait');
      try {
        await (S.wallLoad = S.wallLoad || loadWall().catch((e) => { S && (S.wallLoad = null); throw e; }));
        const plan = arrange(); // the small covers first, so nothing pops in on the way (but never wait long)
        await Promise.race([Promise.all(plan.order.slice(0, 160).map((i) => { const im = new Image(), u = spineArt(records[i]); if (!u) return 0; im.src = u; return im.decode().catch(() => 0); })), new Promise((ok) => setTimeout(ok, 1200))]);
        if (!stage.isConnected || run || active !== me || !S) return;
        const b = stage.getBoundingClientRect(), overlay = make('pull d3-pull d3-wall'), ui = make('wall-ui', '<div class="wall-top"><button type="button" class="wall-close" data-go="close"><span aria-hidden="true">‹</span> Back to the crate</button><button type="button" class="wall-close wall-zoom" data-go="zoom"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M7 2.2a4.8 4.8 0 100 9.6 4.8 4.8 0 000-9.6zM10.6 10.6L14 14M4.9 7h4.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="plus" d="M7 4.9v4.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><b></b></button></div><div class="wall-card" aria-live="polite"></div>');
        overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-label', 'Record wall'); ui.style.opacity = 0;
        const hold = document.createComment('stage'); stage.replaceWith(hold); overlay.append(stage); document.body.append(overlay, ui); document.documentElement.classList.add('d3-open');
        const W = wall = { ...plan, t0: plan.t, t: 0, overlay, ui, hold, from: { x: b.left, y: b.top, w: b.width, h: b.height }, f: at(), out: [], v: 0, xTo: null, z: 1, zTo: 1, zv: 0, nx: -999, clip: -1, focus: from || document.activeElement };
        size(); fitWall(W); build(W); S.wall.mesh.visible = true; faceShades(W); hands(W); tell(); requestAnimationFrame(() => { ui.style.opacity = ''; });
        ui.querySelector('.wall-close').focus({ preventScroll: true }); if (reduced()) { W.t = 1; showWall(); } stir();
      } catch (e) { console.warn('record wall:', e.message); } finally { openWall.busy = false; frame.classList.remove('wall-wait'); }
    }
    const fitWall = (W) => { const f = W.room = room(); W.near = wallScale(f); W.far = Math.min(W.near, farScale(f)); W.fy = f.h / W.far > 200 ? 78 : Math.max(66, 138 - f.h * 0.5 / W.far); range(W); };
    const faceShades = (W) => S.wall.shades.forEach(([a, b], k) => { const f = W && W.faces[k]; a.visible = b.visible = !!f; if (f) { a.position.set(f.a.x + 1.6, f.a.y - 0.4, -34.85); b.position.set(f.a.x + 0.4, f.a.y - 15.55, -20.6); } });
    function shut(now) { // back to the crate, at the record you last had in your hands
      const W = wall; if (!W) return; if (!W.closing) { W.closing = true; W.v = 0; W.xTo = null; for (const m of W.out) m.dir = -1; W.ui.style.opacity = 0; if (W.kept != null) { showAt(W.kept); W.f = W.kept; } }
      if (now || reduced()) endWall(); else stir();
    }
    function endWall() {
      const W = wall; if (!W) return; cancelAnimationFrame(wraf); wraf = 0; for (const m of [...W.out]) drop(W, m); wall = null; document.removeEventListener('keydown', W.key);
      stage.style.clipPath = ''; W.box.remove(); W.ui.remove(); if (W.hold.parentNode) W.hold.replaceWith(stage); W.overlay.remove(); document.documentElement.classList.remove('d3-open');
      if (S) { S.wall.mesh.visible = false; faceShades(null); S.front.c.style.visibility = S.front.c.style.zIndex = ''; size(); flip(at()); render(); } if (W.focus && W.focus.focus) W.focus.focus({ preventScroll: true });
    }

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
      look_(mixView(r.src ? r.src.view : crateView(f), deckView(r.area), soft(part(t, 0.2, 1.6))));
      if (r.clip !== open) { r.clip = open; stage.style.clipPath = open >= 1 ? 'none' : `inset(${(f.y * (1 - open)).toFixed(1)}px ${((innerWidth - f.x - f.w) * (1 - open)).toFixed(1)}px ${((innerHeight - f.y - f.h) * (1 - open)).toFixed(1)}px ${(f.x * (1 - open)).toFixed(1)}px round ${(20 * (1 - open)).toFixed(1)}px)`; }
      if (r.src && open <= 0 && wall.z < 0.02) clearCrate(); else flip(r.f);
      if (r.src) { shelf(wall); wall.box.style.opacity = 1; wall.shadow.style.opacity = 0.55 * (1 - open); S.front.c.style.visibility = ''; }
      // The sleeve: up out of the crate, over to the turntable, then back against the wall.
      const p = stand(r.i - r.f); if (r.src) p.rise = r.src.rise; const P0 = r.src ? r.src.pos : v3([p.x, p.y, p.z]), P1 = r.src ? v3([P0.x, P0.y + 1.5, P0.z + 4]) : v3([p.x, p.y + 34, p.z + 3]), H = v3([103, 27, -4]), Z = v3([108, 0.1 + SLEEVE / 2 * Math.cos(0.29), -25.6 - SLEEVE / 2 * Math.sin(0.29) + 0.3]);
      const a = soft(part(t, 0, 0.62)), b = soft(part(t, 0.5, 1.5)), c = soft(part(t, 1.9, 2.75));
      const q0 = r.src ? rot(0) : rot(-0.03, p.ry), qh = rot(-0.55, 0.04, 0), qz = rot(-0.29, 0, 0);
      const sp = lerp(P0, P1, a).lerp(arc(P1, H, b, 6), b > 0 ? Math.min(1, b * 3) : 0), sq = q0.clone().slerp(qh, b);
      const away = soft(part(t, 1.3, 1.85)); H.x -= 7 * away; if (b >= 1) sp.copy(H);
      if (c > 0) { sp.copy(arc(H, Z, c, 4)); sq.copy(qh).slerp(qz, c); }
      place(r.el, sp, sq, SLEEVE, px); r.el.style.zIndex = '1200'; shades[r.i].style.opacity = S.dim + c * (S.night ? 0.1 : 0.05);
      peeks[r.i].style.transform = `translateY(${-p.rise * 27 * (1 - soft(part(t, 0, 0.5)))}%) rotate(${((r.src ? 0 : r.f * 70) + r.i * 47) % 360}deg)`; peeks[r.i].style.visibility = t > 1.3 ? 'hidden' : '';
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
      S.front.c.style.zIndex = r.src && t < 1.86 ? '1100' : t < 0.6 ? '1500' : t < 2.45 || r.fl > 0 ? '1050' : '1500';
      pose(r.k, r.r); render();
    }
    const area = (panel) => { // the part of the window the details card leaves free
      const b = panel.getBoundingClientRect(), side = panel.classList.contains('side');
      return side ? { x: 0, y: 0, w: panel.offsetLeft, h: innerHeight } : { x: 0, y: 8, w: innerWidth, h: Math.max(200, innerHeight - panel.offsetHeight - (innerHeight - panel.offsetTop - panel.offsetHeight) - 16) };
    };
    function play(i, f, audio, held_) { // held_: the record comes from the wall, out of your hands
      if (run || wall && !held_) return; const r = records[i], b = stage.getBoundingClientRect(), l = look(r);
      const overlay = document.createElement('div'); overlay.className = 'pull d3-pull'; overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-label', r.title);
      const hold = document.createComment('stage'); stage.replaceWith(hold);
      const disc = document.createElement('div'); disc.className = 'd3-disc' + (l.translucent ? ' see-through' : ''); disc.innerHTML = '<div class="vinyl"><div class="label"><span class="side-l"></span></div></div><div class="sheen"></div>';
      const rim = document.createElement('div'); rim.className = 'd3-rim'; rim.style.visibility = 'hidden';
      const vinyl = disc.firstChild; vinyl.style.background = l.background; vinyl.firstChild.style.backgroundImage = peeks[i].querySelector('.peek-label').style.backgroundImage;
      disc.style.visibility = 'hidden'; stage.append(disc, rim); overlay.append(stage); document.body.append(overlay); document.documentElement.classList.add('d3-open');
      const state = run = { i, f, el: sleeves[i], disc, rim, vinyl, side: 0, sideTo: 0, face: 0, fl: 0, names: [], overlay, hold, from: { x: b.left, y: b.top, w: b.width, h: b.height }, t: 0, k: 0, r: 14, rTo: 14, want: false, speed: 0, last: 0, closing: false, down: false, onDown: () => {}, focus: document.activeElement, src: held_ ? { view: wallView(wall), pos: held_.pos.clone(), rise: held_.rise } : null };
      if (wall) { cancelAnimationFrame(wraf); wraf = 0; wall.last = 0; wall.v = 0; wall.xTo = null; wall.ui.style.opacity = 0; wall.ui.inert = true; }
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
      stage.style.clipPath = ''; if (r.hold.isConnected || r.hold.parentNode) r.hold.replaceWith(stage); r.overlay.remove(); if (!wall) document.documentElement.classList.remove('d3-open');
      if (S) { S.wallShade.visible = S.tableShade.visible = S.discShade.visible = false; S.front.c.style.zIndex = ''; pose(0, 14); }
      if (wall && (r.then || !S)) endWall();
      if (wall) { wall.ui.style.opacity = ''; wall.ui.inert = false; if (wall.stale) { wall.stale = false; refitWall(); } showWall(); stir(); } else if (S) { size(); flip(at()); render(); } if (r.focus && r.focus.focus) r.focus.focus({ preventScroll: true }); if (r.then) r.then();
    }
    function refitWall() { const W = wall; size(); fitWall(W); const [lo, hi] = limits(W); if (!W.z) W.x = clamp(W.x, lo, hi); W.xTo = null; build(W); for (const m of W.out) if (W.spine[m.i]) W.spine[m.i].style.visibility = 'hidden'; W.clip = -1; }
    const onResize = () => { if (wall && !run) { refitWall(); showWall(); return stir(); } if (!run) return; run.area = run.areaTo = area(run.panel.el); if (run.src) { wall.stale = true; size(); fitWall(wall); run.src.view = wallView(wall); run.clip = -1; return show(run); } const b = run.hold.parentNode.getBoundingClientRect(); run.from = { x: b.left, y: b.top, w: b.width, h: b.height }; run.clip = -1; size(); show(run); };
    window.addEventListener('resize', onResize);
    const gone = () => { if (active !== me) return window.removeEventListener('hashchange', gone); if (wall) { if (run) { run.then = null; close(true); } shut(true); } }; window.addEventListener('hashchange', gone); // another page of the app
    const me = active = {
      flip(f, alone) { if (!run && !wall) flip(f, alone); }, ride, play, wall: openWall, close(now, then) { close(now, then); if (now) shut(true); }, get open() { return !!run || !!wall; },
      size() { if (run || wall) return void stage.style.setProperty('--sw', px + 'px'); size(); flip(at()); render(); },
      draw() { if (run) show(run); else if (wall) showWall(); else if (w) { flip(at()); render(); } },
      lost() { close(true); shut(true); scroller.classList.remove('is-3d'); frame.classList.remove('is-3d'); S = null; onLost(); },
      seek(t, k = 0) { if (!run) return; cancelAnimationFrame(raf); raf = 1; run.t = t; run.k = k; run.r = run.rTo; run.area = run.areaTo; show(run); }, // for tests
      turnTo(u) { if (!run) return; cancelAnimationFrame(raf); raf = 1; run.t = END; run.k = 0; run.fl = u; show(run); },
      get shelf() { return wall && { t: wall.t, x: wall.x, s: wall.s, z: wall.z, held: held() && held().i, p: wall.out.map((m) => +m.p.toFixed(2)), idle: !wraf, order: wall.order, at: wall.at, lens, closing: !!wall.closing }; }, pull, walk, step: (t, p) => { cancelAnimationFrame(wraf); wraf = 1; if (t != null) wall.t = t; if (p != null) wall.out.forEach((m) => { m.p = p; }); showWall(); },
      debug: () => run && { t: run.t, k: run.k, speed: run.speed, idle: !raf },
    };
    return me;
  }
  return { attach, get active() { return active; }, at(h) { hour = h; if (S) S.theme(); } };   // at(h): try another hour, null = now
})();
