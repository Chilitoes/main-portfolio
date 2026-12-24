/*
 * The open homelab: a server that comes apart while you scroll. Eight chapters; in most of them one part leaves the
 * case, opens, and its small elements are explained one after the other (dots on the part, a list beside it).
 * Shapes and light come from Blender (scripts/server-3d); nothing is lit or shadowed live. A frame is drawn when the
 * scroll position changed, and while packets travel (they rest ten seconds after the last scroll). No WebGL 2,
 * reduced motion or a missing file: the same text as a plain card with a picture.
 */
(() => {
  const V = '2', lab = document.getElementById('lab'); if (!lab) return;
  const pin = lab.querySelector('.lab-pin'), steps = [...lab.querySelectorAll('.lab-step')], N = steps.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !window.WebGL2RenderingContext || typeof DecompressionStream === 'undefined' || !('IntersectionObserver' in window)) return;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), part = (t, a, b) => clamp((t - a) / (b - a)), soft = (x) => x * x * x * (x * (x * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;

  // ---------- the story ----------
  // view: the camera looks at x, y, z (cm), from which side, how high, how far. at: [part, x, y, z] of a small element, in the closed server. r: how wide its light is.
  const STORY = [
    { view: [0, 20, 0, -34, 10, 122] },
    { view: [-15, 21, 1, -60, 10, 154], tags: [['cooler', -7.6, 38, -8, 'Processor', 3], ['gpu', -6.4, 24, -11, 'Graphics card', 4], ['ram', 2.6, 38, -.3, 'Memory', 5], ['ssd', 6.4, 21.9, -14, 'Live storage', 5, 1], ['hlid', 3.9, 17, 14, 'Bulk storage', 6, 1], [null, 5.5, 37, -20.5, 'Network', 2]] },
    { items: [{ at: [null, 5.5, 35.6, -64], view: [3, 28.5, -56, -139, 12, 88], r: 9 }, { at: [null, 5.5, 35.6, -51], view: [3, 28.5, -47, -141, 12, 80], r: 9 }, { at: [null, 5.5, 35.6, -38], view: [3, 28.5, -37, -139, 13, 74], r: 9 }, { at: [null, -9, 22.5, -52], view: [1, 25, -44, -128, 17, 94], r: 9 }] },
    { items: [{ at: ['box', 0, 0, 0, 31], view: [-13, 31, 5, -52, 11, 82], r: 40 }, { at: ['box', 0, 0, 0, 27], view: [-18, 32.5, 11, -46, 8, 56], r: 40 }, { at: ['box', 0, 0, 0, 33], view: [-19, 32.4, 13, -41, 7, 38], r: 40 }] },
    { items: [{ at: ['gboard', 0, 23.7, -7.2], view: [-22, 24.5, 3, -52, 10, 86], r: 6 }, { at: ['gboard', -3.75, 23.7, -8.8], view: [-31, 27, 0, -56, 6, 50], r: 7 }, { at: ['gboard', -.05, 23.1, -20], view: [-33, 25, -8, -62, 9, 60], r: 8 }] },
    { items: [{ at: ['ram', 4.6, 34.4, .7], view: [-18, 28, 6, -56, 10, 70], r: 8 }, { at: ['ssd', 6.4, 21.9, -9.6], view: [-24.5, 25, 5, -58, 8, 31], r: 5 }, { at: ['ssd', 6.4, 21.9, -12.9], view: [-24.5, 25, 2.6, -63, 10, 27], r: 4 }] },
    { items: [{ at: ['plat', 4.6, 27.4, 13.2], view: [-14, 24, 14, -54, 9, 66], r: 9 }, { at: ['arm', 4.4, 23.4, 11.6], view: [-19, 24.4, 16, -56, 7, 47], r: 6 }, { at: ['hlid', 3.9, 29.7, 11], view: [-21, 24, 12, -62, 8, 58], r: 11 }, { at: ['hdd', 5.5, 18.6, 7.4], view: [-19, 22, 15, -52, 7, 46], r: 6 }] },
    { items: [{ at: [null, -31, .4, 20], view: [-4, 14.5, 9, -31, 14, 136] }, { at: [null, -19, .4, 32], view: [-5, 13.5, 10, -29, 14, 130] }, { at: [null, -5, .4, 38], view: [-3, 13.5, 10, -26, 14, 128] }, { at: [null, 10, .4, 37], view: [-1, 14, 10, -23, 14, 130] }] },
  ];
  // How each part travels: move and turn around its middle; SUB: its layers then come apart, in their own directions.
  const OWN = { cooler: 'cooler', lid: 'lid', gpu: 'gpu', gfin: 'gpu', gboard: 'gpu', gback: 'gpu', ram: 'ram', rcover: 'ram', ssd: 'ssd', sspread: 'ssd', hdd: 'hdd', hlid: 'hdd', plat: 'hdd', arm: 'hdd' };
  const GO = { cooler: { c: 3, mv: [-19, 19, -6], r: [0, -24, 0] }, lid: { c: 3, mv: [-13, 5, -4], r: [0, -28, 0] }, gpu: { c: 4, mv: [-29, 1, 8], r: [0, -14, -66] }, ram: { c: 5, mv: [-22, 3, 9], r: [0, -34, 0] }, ssd: { c: 5, mv: [-30, 3, 15], r: [0, -26, 0] }, hdd: { c: 6, mv: [-23, 2, 8], r: [0, -26, 0] } };
  const BURST = { cooler: { mv: [-30, 13, -13], r: [0, -10, 0] }, lid: { mv: [-14, 9, -8], r: [0, -10, 0] }, gpu: { mv: [-33, -5, 0], r: [0, -8, -16] }, ram: { mv: [-26, 11, 13], r: [0, -14, 0] }, ssd: { mv: [-26, -14, 14], r: [0, -14, 0] }, hdd: { mv: [-26, -3, 21], r: [0, -14, 0] } };
  const SUB = { gpu: [8, -10, 0], gfin: [2, -4, 0], gboard: [-6, 2, 0], gback: [-10, 6, 0], rcover: [0, 0, 5], sspread: [-4, 2.5, 0], hlid: [-9, 0, -6] };
  const LIT = ['cooler', 'gpu', 'ram', 'ssd', 'hdd'];                                   // parts that leave a darker place behind
  const COOL = [.55, .76, 1], RED = [1, .26, .16], GATES = [-64, -51, -38], TUNNEL = [[-30, 10, -100], [-20, 14, -78], [-9, 22, -52], [0, 26, -32], [5.6, 26.6, -21]], ROUTE = [[-42, .4, 2], [-31, .4, 20], [-19, .4, 32], [-5, .4, 38], [10, .4, 37], [9, .4, 27], [4, 1, 21.6]];
  // Packets of light: along which way, how many, how fast, how large.
  const FLOW = [
    { c: 2, way: [[null, 5.55, 29.5, -98], [null, 5.55, 29.5, -21]], n: 7, v: .13, s: 1.5, col: COOL },
    { c: 2, way: [[null, 5.55, 29.5, -98], [null, 5.55, 29.5, -64.4]], n: 2, v: .21, s: 1.7, col: RED, stop: 1 },
    { c: 2, way: TUNNEL.map((p) => [null, ...p]), n: 5, v: .15, s: 1.3, col: [.62, .95, .9] },
    ...[[-1.1, -11.1], [1.1, -11.1], [-1.1, -3.3], [1.1, -3.3], [-3.75, -8.8], [-3.75, -6.6], [-3.75, -4.4], [3.7, -8.8], [3.7, -6.6], [3.7, -4.4]].map(([x, z], k) => ({ c: 4, way: [['gboard', x, 23.72, z], ['gboard', x * .32, 23.72, -7.2 + (z + 7.2) * .3]], n: 1, v: .55, s: .34, off: k * .37, col: COOL })),
    { c: 5, way: [['ssd', 6.2, 21.9, -9.6], ['ssd', 5, 24.6, -5], ['ram', 3, 26.6, 2], ['ram', 4.5, 29.6, .7]], n: 5, v: .22, s: .5, col: COOL },
    { c: 6, way: [[null, 4, 22, -10], [null, -6, 30, -2], ['plat', -4, 31, 11], ['plat', 4.6, 28, 11]], n: 5, v: .17, s: .55, col: COOL },
    { c: 7, way: ROUTE.map((p) => [null, ...p]), n: 3, v: .10, s: 2, col: COOL },
  ];
  const API = [2, 9, 16, 20, 27, 35, 41, 48, 56], MODEL = 33, BOXES = 60, WALL = [-21, 33.2, 15];

  // One frame per chapter, or one per small element in it.
  const FR = []; STORY.forEach((s, c) => { s.first = FR.length; (s.items || [s]).forEach((it, i) => FR.push({ c, i, it, view: it.view })); });
  const LEN = FR.slice(1).map((f, k) => (f.c === FR[k].c ? 36 : 74)), CUM = [0]; LEN.forEach((l) => CUM.push(CUM.at(-1) + l)); const RUN = CUM.at(-1), K = FR.length;
  lab.classList.add('on'); lab.style.setProperty('--run', RUN);
  let T, S = null, at = null, raf = 0, last = 0, seen = false, box = { w: 0, h: 0 }, rest = false, moved = 0, clock = 0, pace = 0, now_ = -1;
  const want = () => { const x = clamp(pin.offsetTop / Math.max(1, lab.offsetHeight - pin.offsetHeight)) * RUN; let i = 0; while (i < K - 2 && x > CUM[i + 1]) i++; return i + clamp((x - CUM[i]) / LEN[i]); };

  // ---------- loading ----------
  const url = (f) => new URL(`lab/${f}?v=${V}`, document.baseURI).href;
  const picture = async (f) => { const i = new Image(); i.src = url(f); await i.decode(); return i; };
  const library = () => new Promise((ok, no) => { if (window.THREE) return ok(); const s = document.createElement('script'); s.src = '/lib/three.min.js?v=159'; s.onload = ok; s.onerror = no; document.head.append(s); });

  const VERT = `
    in vec2 uvw, uvl; in float m; out vec2 vW, vL; out vec3 vN, vP, vQ; out vec4 vI; flat out int vM;
    #ifdef USE_INSTANCING
    in vec4 tint;
    #endif
    void main() { vW = uvw; vL = uvl; vM = int(m + .5); vQ = position; vec4 p = vec4(position, 1.); vI = vec4(0.);
    #ifdef USE_INSTANCING
      p = instanceMatrix * p; vI = tint;
    #else
      if (vM == 16) vI.xyz = mat3(modelMatrix) * vec3(0., -position.z, position.y - 2.);
    #endif
      p = modelMatrix * p; vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`;
  // The materials of scripts/server-3d/server.py, in the same order: colour, roughness, metal.
  const SPEC = [[.60, .595, .58, .50, 0], [.020, .020, .022, .38, 0], [.020, .024, .030, .34, 0], [.78, .78, .77, .28, 1], [.90, .80, .72, .16, 1], [.74, .74, .74, .34, 1], [1, .77, .38, .24, 1], [.075, .078, .085, .36, 1], [.74, .74, .72, .45, 0], [.60, .595, .58, .50, 0], [.9, .95, 1, .3, 0], [.022, .022, .024, .46, 0], [.50, .50, .50, .46, 1], [.060, .062, .066, .32, 0], [.52, .525, .535, .34, 1], [.72, .715, .70, .42, 0], [.74, .75, .78, .10, 1], [.16, .18, .24, .16, 1], [.62, .62, .62, .42, 0]];
  const FRAG = `
    precision highp float; precision highp int;
    in vec2 vW, vL; in vec3 vN, vP, vQ; in vec4 vI; flat in int vM; out vec4 o;
    uniform sampler2D tA, tB, tS, tP, tT; uniform vec4 uOut[5]; uniform vec3 uCam, uC[19]; uniform vec2 uR[19]; uniform float uMix, uAlpha, uOn, uDim, uFade; uniform vec4 uHot;   // tA light in the case, tB light in the open
    vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
    vec3 level(vec2 q, float k) { vec3 c = texture(tS, vec2(q.x, (clamp(q.y, .004, .996) + k) / 4.)).rgb; return c * c * 24.; }
    vec3 studio(vec3 r, float rough) { vec2 q = vec2(.5 + atan(r.x, -r.z) / 6.2831853, acos(clamp(r.y, -1., 1.)) / 3.1415927); float k = clamp(rough * 5.2, 0., 3.), a = min(floor(k), 2.); return mix(level(q, a), level(q, a + 1.), k - a); }
    void main() {
      vec3 n = normalize(vN), v = normalize(uCam - vP); if (dot(n, v) < 0.) n = normalize(n - v * dot(n, v) * 1.02);
      float w = uMix; if (w < 0.) { w = 0.; for (int i = 0; i < 5; i++) { vec3 d = vQ - uOut[i].xyz; w = max(w, uOut[i].w * exp(-dot(d, d) / 210.)); } }
      vec3 la = texture(tA, vL).rgb, lb = texture(tB, vL).rgb, l = mix(la * la, lb * lb, w) * 2.;
      vec3 a = uC[vM]; float rough = uR[vM].x, metal = uR[vM].y;
      float open = clamp(dot(l, vec3(.5)) * 1.5 + .05, 0., 1.);
      if (vM == 9) { // the perforated front
        vec2 p = vW * 10. / .34; p.x += .5 * mod(floor(p.y), 2.); vec2 c = fract(p) - .5; float f = max(fwidth(p.x), fwidth(p.y)), d = smoothstep(.31 + f * .7, .31 - f * .7, length(c)); d = mix(d, .30, smoothstep(.35, 1.1, f)); a *= 1. - d * .965; open *= 1. - d;
      } else if (vM == 2) { float t = texture(tP, vW).r; a = mix(a, vec3(.075, .088, .10), t); }
      else if (vM == 8) { a = texture(tT, vW).rgb; }
      else if (vM == 18) a = vI.rgb;
      else if (vM == 17) { // a bare chip: blocks of circuits that shimmer
        vec2 q = vW * vec2(7., 6.), c = floor(q); c.x = floor(c.x / (1. + mod(c.y, 3.))); float h = fract(sin(dot(c, vec2(12.99, 78.23))) * 43758.5), fine = .5 + .5 * sin(q.x * 40.) * sin(q.y * 44.), e = max(fwidth(q.x), fwidth(q.y));
        a = mix(vec3(.10, .15, .30), vec3(.42, .30, .46), h) * mix(.75 + .5 * fine, 1., clamp(e * 9., 0., 1.)) + .22 * vec3(.35, .6, 1.) * pow(1. - max(dot(n, v), 0.), 2.); vec2 l = abs(fract(q) - .5); a *= 1. - .6 * smoothstep(.46 - e, .5, max(l.x, l.y)); }
      vec3 f0 = mix(vec3(.04), a, metal), x = a * (1. - metal) * (l + .012);
      vec3 r = reflect(-v, n); float nv = max(dot(n, v), 0.);
      vec4 e = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float g = min(e.x * e.x, exp2(-9.28 * nv)) * e.x + e.y; vec2 ab = vec2(-1.04, 1.04) * g + e.zw;
      x += (studio(r, rough) + .022) * (f0 * ab.x + ab.y) * open;
      if (vM == 10) x = vec3(.75, .88, 1.) * 1.5 * uOn;
      if (vM == 16) { // a turned disk: the light draws a fan on it
        vec3 t = normalize(vI.xyz); float s = 0.; for (int i = 0; i < 3; i++) { vec3 L = normalize(i == 0 ? vec3(-95., 95., 45.) : i == 1 ? vec3(60., 85., -90.) : vec3(-20., 30., 120.)), h = normalize(L + v); float d = dot(t, h); s += pow(max(1. - d * d, 0.), 140.) * (i == 0 ? 1. : .6); } x += vec3(.92, .96, 1.) * s * .75 * open + .02; x *= .94 + .06 * sin(length(vI.xyz) * 60.); }
      vec3 hd = vP - uHot.xyz; x *= uDim * mix(1., .52 + .62 * exp(-dot(hd, hd) / 90.), uHot.w); x += vI.a * vec3(.55, .76, 1.) * (vM == 18 ? .26 : 0.);
      x *= 1.12; float t = max(x.r, max(x.g, x.b)), u = t < .55 ? t : .55 + .45 * (1. - exp(-(t - .55) * 1.5)); x = mix(x * u / max(t, 1e-4), min(x, vec3(1.)), .15);
      float al = uAlpha * mix(1., smoothstep(-96., -58., vP.z), uFade); o = vec4(toS(x) * al, al);
    }`;

  function read(buf) {
    const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), geo = {}; let o = 4 + n;
    for (const [name, { v, i, w }] of Object.entries(head.parts)) {
      const s16 = (k) => { const a = new Int16Array(buf, o, v * k); o += v * k * 2; return a; }, weave = (a, k, d) => { const f = new Float32Array(v * k); for (let q = 0; q < v; q++) for (let c = 0; c < k; c++) f[q * k + c] = a[c * v + q] / d; return f; };
      const pos = weave(s16(3), 3, 250), tex = weave(s16(2), 2, 6000), light = weave(s16(2), 2, 32767); o += -o & 3; const ix = w ? new Uint32Array(buf, o, i) : new Uint16Array(buf, o, i); o += i * (w ? 4 : 2);
      const nor = weave(new Int8Array(buf, o, v * 3), 3, 120); o += v * 3; const m = Float32Array.from(new Uint8Array(buf, o, v)); o += v; o += -o & 3;
      const g = geo[name] = new T.BufferGeometry(); for (const [k, a, c] of [['position', pos, 3], ['normal', nor, 3], ['uvw', tex, 2], ['uvl', light, 2], ['m', m, 1]]) g.setAttribute(k, new T.BufferAttribute(a, c)); g.setIndex(new T.BufferAttribute(ix, 1));
    }
    return { geo, head };
  }
  // Copper lines on the boards.
  function traces() {
    const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.lineWidth = 1.6; g.lineJoin = 'round';
    for (let k = 0; k < 70; k++) { let x = rnd() * 1024, y = rnd() * 1024, d = Math.floor(rnd() * 4) * 2; const n = 2 + Math.floor(rnd() * 9), path = [[x, y]]; for (let j = 0; j < 4; j++) { const q = 30 + rnd() * 170, a = d * Math.PI / 4; x += Math.cos(a) * q; y += Math.sin(a) * q; path.push([x, y]); d += rnd() < .5 ? 1 : -1; }
      g.strokeStyle = `rgba(255,255,255,${.22 + rnd() * .3})`; for (let j = 0; j < n; j++) { g.beginPath(); path.forEach(([a, b], i) => (i ? g.lineTo(a + j * 5, b + j * 5) : g.moveTo(a + j * 5, b + j * 5))); g.stroke(); } }
    g.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 0; k < 420; k++) { g.beginPath(); g.arc(rnd() * 1024, rnd() * 1024, 2.2, 0, 7); g.fill(); } return c;
  }
  // The labels say what is kept there.
  function labels() {
    const c = document.createElement('canvas'), W = c.width = 1024, H = c.height = 784, g = c.getContext('2d'); g.fillStyle = '#e9e8e4'; g.fillRect(0, 0, W, H); g.textBaseline = 'top';
    const type = (t, x, y, px, w = 600, col = '#141416') => { g.fillStyle = col; g.font = `${w} ${px}px Geist, "Helvetica Neue", Arial, sans-serif`; g.fillText(t, x, y); }, bars = (x, y, w, h) => { let s = 5, q = 0; g.fillStyle = '#141416'; while (q < w) { s = (s * 16807) % 2147483647; const b = 2 + (s % 4); g.fillRect(x + q, y, b, h); q += b + 2 + ((s >> 5) % 5); } };
    // small drive: u 0..0.5, v 0..0.16
    g.save(); g.translate(0, H * .84); g.scale(1.21, 1); g.fillStyle = '#17181b'; g.fillRect(0, 0, 430, 130); type('SSD', 18, 14, 46, 700, '#f4f4f2'); type('Live databases', 18, 74, 30, 500, '#c9cacd'); g.fillStyle = '#f4f4f2'; g.fillRect(300, 22, 100, 84); bars(308, 30, 82, 68); g.restore();
    // large drive: u 0.5..1, v 0..0.75
    g.save(); g.translate(512, H * .25); g.fillStyle = '#17181b'; g.fillRect(0, 0, 512, 128); type('Hard disk', 34, 34, 60, 700, '#f4f4f2'); type('Bulk files', 34, 172, 46, 600); type('Caches', 34, 234, 46, 600); type('Encrypted backups', 34, 296, 46, 600); bars(34, 402, 300, 118); type('01', 400, 440, 72, 700); g.restore(); return c;
  }

  async function load() {
    const small = Math.max(innerWidth, innerHeight) < 1000 ? '-s' : '', get = (f) => fetch(url(f)).then((r) => { if (!r.ok) throw new Error(f); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); });
    const [, buf, c0, c1, m0, m1, floor, studio] = await Promise.all([library(), get('server.bin.gz'), ...['c0', 'c1', 'm0', 'm1'].map((n) => picture(`${n}${small}.webp`)), picture('floor.webp'), picture('studio.webp'), document.fonts ? document.fonts.load('600 40px Geist').catch(() => 0) : 0]);
    T = window.THREE; const { geo, head } = read(buf), canvas = document.createElement('canvas'); canvas.className = 'lab-canvas'; canvas.setAttribute('aria-hidden', 'true');
    const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: true, powerPreference: 'low-power' }); r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
    const tex = (img, srgb, o = {}) => Object.assign(new T.Texture(img), { colorSpace: srgb ? T.SRGBColorSpace : T.NoColorSpace, anisotropy: srgb ? 8 : 2, needsUpdate: true }, o), flat = { flipY: false, generateMipmaps: false, minFilter: T.LinearFilter, wrapS: T.RepeatWrapping };
    const all = { tS: { value: tex(studio, false, flat) }, tP: { value: tex(traces(), false, { anisotropy: 8, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }) }, tT: { value: tex(labels(), true) }, uCam: { value: new T.Vector3() }, uOn: { value: 1 }, uOut: { value: LIT.map((n) => new T.Vector4(...head.pivot[n], 0)) }, uC: { value: SPEC.map((s) => new T.Vector3(...s)) }, uR: { value: SPEC.map((s) => new T.Vector2(s[3], s[4])) } };
    const C = [tex(c0), tex(c1)], M = [tex(m0), tex(m1)], scene = new T.Scene(), node = {}, own = {};
    for (const n of Object.keys(GO)) own[n] = { p: new T.Vector3(...head.pivot[n]), m: new T.Matrix4(), t: 0 };
    for (const name of Object.keys(geo)) {
      const o = OWN[name], [a, b] = o || name === 'box' ? M : C, m = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...all, tA: { value: a }, tB: { value: b }, uMix: { value: o ? 0 : name === 'panel' ? 0 : name === 'case' ? -1 : 1 }, uAlpha: { value: 1 }, uDim: { value: 1 }, uFade: { value: name === 'cable' ? 1 : 0 }, uHot: { value: new T.Vector4() } } });
      if (name === 'panel' || name === 'cable') { m.transparent = true; m.premultipliedAlpha = true; }
      const mesh = node[name] = name === 'box' ? new T.InstancedMesh(geo.box, m, BOXES) : new T.Mesh(geo[name], m); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; if (o) { const p = own[o].p; geo[name].translate(-p.x, -p.y, -p.z); } if (name === 'panel') mesh.renderOrder = 5; scene.add(mesh);
    }
    { // sixty containers in the colours of a harbour; the public APIs and the arrival model can light up
      const paint = [[.60, .595, .58], [.10, .11, .125], [.12, .19, .29], [.60, .595, .58], [.33, .125, .075], [.27, .28, .30], [.10, .11, .125]], tint = new Float32Array(BOXES * 4); let s = 11; for (let i = 0; i < BOXES; i++) { s = (s * 16807) % 2147483647; tint.set(paint[s % 7], i * 4); }
      geo.box.setAttribute('tint', new T.InstancedBufferAttribute(tint, 4)); node.box.visible = false;
    }
    const ground = new T.Mesh(new T.PlaneGeometry(180, 180), new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { t: { value: tex(floor) } }, vertexShader: 'varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 q; void main() { vec3 l = texture2D(t, q).rgb; l *= l * 2.; float d = length(q - .5) * 2., a = smoothstep(.86, .22, d); vec3 c = pow(l * .034, vec3(1. / 2.2)); gl_FragColor = vec4(c * a, a); }' }));
    ground.rotation.x = -Math.PI / 2; ground.renderOrder = -1; scene.add(ground);
    // Things made of light: the gates, the private tunnel, the way of a deployment, and the packets.
    const glow = (geom, col, extra = 'v = 1.;') => { const m = new T.Mesh(geom, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: { c: { value: new T.Vector3(...col) }, k: { value: 0 } }, vertexShader: 'varying vec2 q; varying vec3 w; void main() { q = uv; w = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }', fragmentShader: `uniform vec3 c; uniform float k; varying vec2 q; varying vec3 w; void main() { float v; ${extra} vec3 o = c * k * v; gl_FragColor = vec4(o, max(o.r, max(o.g, o.b))); }` })); m.renderOrder = 6; m.frustumCulled = false; m.visible = false; scene.add(m); return m; };
    const curve = (pts, closed) => new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), !!closed, 'catmullrom', .5), ring = []; for (let k = 0; k < 64; k++) { const a = k / 64 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = 5.6 / Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(s), 5), 1 / 5); ring.push([c * r, s * r, 0]); }
    const gates = GATES.map((z) => { const f = glow(new T.TubeGeometry(curve(ring, true), 128, .13, 8, true), [.8, .88, 1]), shape = new T.Shape(ring.map((p) => new T.Vector2(p[0], p[1]))), pane = glow(new T.ShapeGeometry(shape), COOL, 'float e = max(abs(w.x), abs(w.y)) / 5.6; v = .25 + .75 * e * e * e;'); f.position.set(5.55, 29.5, z); pane.position.copy(f.position); return { f, pane, hit: 0 }; });
    const tunnel = glow(new T.TubeGeometry(curve(TUNNEL), 160, .42, 16), [.42, .82, .78], 'v = (.55 + .45 * smoothstep(.2, .5, abs(fract(q.x * 60. - .5) - .5) * 2.)) * smoothstep(0., .3, q.x);'), route = glow(new T.TubeGeometry(curve(ROUTE), 160, .09, 6), COOL, 'v = smoothstep(0., .12, q.x);');
    const nodes = ROUTE.slice(1, 5).map((p) => { const m = glow(new T.RingGeometry(.95, 1.25, 48), [.8, .88, 1]), d = glow(new T.CircleGeometry(.95, 40), COOL); for (const x of [m, d]) { x.rotation.x = -Math.PI / 2; x.position.set(p[0], .3, p[2]); } return { m, d, hit: 0 }; });
    const most = FLOW.reduce((s, f) => s + f.n, 0), pg = new T.BufferGeometry(); for (const [k, c] of [['position', 3], ['col', 3], ['size', 1]]) pg.setAttribute(k, new T.BufferAttribute(new Float32Array(most * c), c).setUsage(T.DynamicDrawUsage));
    const packets = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: { f: { value: 1 } }, vertexShader: 'attribute vec3 col; attribute float size; uniform float f; varying vec3 c; void main() { c = col; vec4 e = viewMatrix * vec4(position, 1.); e.xyz *= 1. - 1. / length(e.xyz); gl_Position = projectionMatrix * e; gl_PointSize = size * f / gl_Position.w; }', fragmentShader: 'varying vec3 c; void main() { float d = length(gl_PointCoord - .5) * 2.; if (d > 1.) discard; float h = pow(1. - d, 2.6), k = smoothstep(.24, .15, d); vec3 o = c * h * .55 + mix(c, vec3(1.), .72) * k; gl_FragColor = vec4(o, max(o.r, max(o.g, o.b))); }' })); packets.frustumCulled = false; packets.renderOrder = 7; packets.visible = false; scene.add(packets);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); plain(); });
    const cam = new T.PerspectiveCamera(); cam.matrixAutoUpdate = cam.matrixWorldAutoUpdate = false;
    pin.prepend(canvas); S = { r, scene, cam, canvas, node, own, all, head, gates, tunnel, route, nodes, packets }; node.box.visible = true; for (const g of [...gates.flatMap((q) => [q.f, q.pane]), tunnel, route, packets]) g.visible = true; measure();
    if (r.compileAsync) await r.compileAsync(scene, cam); at = null; wake(); requestAnimationFrame(() => lab.classList.add('ready'));
  }
  function plain() { S = null; cancelAnimationFrame(raf); raf = 0; lab.classList.remove('on', 'ready'); for (const q of pin.querySelectorAll('canvas, .lab-tags, .lab-bar')) q.remove(); steps.forEach((s) => { s.style.cssText = ''; }); }

  // ---------- the words, the dots and the bar ----------
  const make = (tag, cls, html = '') => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
  const tags = pin.appendChild(make('div', 'lab-tags')), bar = pin.appendChild(make('div', 'lab-bar')); tags.setAttribute('aria-hidden', 'true'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Chapters');
  const TAGS = []; let current = -1;
  STORY.forEach((s, c) => {
    const rows = [...steps[c].querySelectorAll('.lab-items > li')], title = steps[c].querySelector('.kicker').textContent, b = make('button', 'lab-seg', '<i></i>'); b.type = 'button'; b.title = title; b.setAttribute('aria-label', title); b.addEventListener('click', () => go(s.first)); bar.append(b); s.seg = b; s.rows = rows;
    const add = (at, name, to, down) => { const el = make('button', 'lab-tag', '<i></i><span></span>'); el.type = 'button'; el.tabIndex = -1; el.lastChild.textContent = name; if (down) el.classList.add('down'); el.addEventListener('click', () => go(to)); tags.append(el); TAGS.push({ c, k: to, at, el, all: !s.items, down, half: 0, x: null, o: -1 }); };
    if (s.tags) s.tags.forEach(([p, x, y, z, name, c2, down]) => add([p, x, y, z], name, STORY[c2].first, down));
    rows.forEach((r, i) => { const h = r.querySelector('button'); add(s.items[i].at, h.querySelector('b').textContent, s.first + i, c === 2 && i === 3); h.addEventListener('click', () => go(s.first + i)); });
  });
  const yOf = (k) => lab.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(pin).top || 0) + CUM[k] / RUN * (lab.offsetHeight - pin.offsetHeight) + 1;
  function go(k) { // near: scroll there; far: a short cut instead of racing through every chapter
    moved = performance.now(); if (at == null || Math.abs(FR[k].c - FR[Math.round(at)].c) < 2) return scrollTo({ top: yOf(k), behavior: 'smooth' });
    lab.classList.add('cut'); setTimeout(() => { scrollTo({ top: yOf(k), behavior: 'instant' }); at = null; wake(); setTimeout(() => lab.classList.remove('cut'), 60); }, 240);
  }
  function words(u) {
    const i = Math.min(K - 2, Math.floor(u)), f = u - i, a = FR[i].c, b = FR[i + 1].c, k = Math.round(u);
    steps.forEach((el, c) => { let d = 9; if (c === a && c === b) d = 0; else if (c === a) d = f; else if (c === b) d = f - 1; const o = soft(clamp(1 - (Math.abs(d) - 0.31) / 0.18)); if (el.o === o && el.d === d) return; el.o = o; el.d = d; el.style.opacity = o; el.style.visibility = o ? 'visible' : 'hidden'; el.style.transform = `translate3d(0,${(-clamp(d, -0.5, 0.5) * 56).toFixed(1)}px,0)`; });
    if (k === current) return; current = k; const { c, i: n } = FR[k];
    STORY.forEach((s, q) => { s.seg.classList.toggle('on', q === c); s.seg.classList.toggle('past', q < c); if (q === c) s.seg.setAttribute('aria-current', 'step'); else s.seg.removeAttribute('aria-current'); s.rows.forEach((r, j) => { const on = q === c ? j === n : q < c ? j === s.rows.length - 1 : j === 0; r.classList.toggle('on', on); r.firstElementChild.setAttribute('aria-expanded', String(on)); }); });
    for (const t of TAGS) t.el.classList.toggle('on', t.all || t.k === k);
  }

  // ---------- drawing ----------
  function measure() { box = { w: pin.clientWidth, h: pin.clientHeight, side: pin.clientWidth > 860 || pin.clientWidth > pin.clientHeight * 1.4 }; for (const t of TAGS) t.half = t.el.lastChild.offsetWidth / 2; if (S) { S.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); S.r.setSize(box.w, box.h, false); } }
  const place = (at, out) => { // where a point of a part is now
    const [p, x, y, z, n] = at; out.set(x, y, z); if (p === 'box') return out.set(0, .55, .6).applyMatrix4(S.boxAt(n)); if (p && OWN[p]) return out.sub(S.own[OWN[p]].p).applyMatrix4(S.node[p].matrix); return out;
  };
  function cargo(t, api, one) { // the containers leave the chip and stack up
    const m = S.node.box, key = `${t.toFixed(4)},${api.toFixed(3)},${one.toFixed(3)}`; if (m.key === key) return; m.key = key; m.visible = t > 0; const M = S.mats || (S.mats = Array.from({ length: BOXES }, () => new T.Matrix4())), tint = m.geometry.attributes.tint;
    const a = -0.62, ca = Math.cos(a), sa = Math.sin(a), chip = [6, 32.6, -8];
    for (let i = 0; i < BOXES; i++) {
      const c = i % 6, r = Math.floor(i / 6), q = soft(part(t, r * .035 + c * .018, r * .035 + c * .018 + .56)), front = Math.max(API.includes(i) ? api * 1.5 : 0, i === MODEL ? one * 3.4 : 0), lx = (c - 2.5) * 2.72, ly = (r - 4.5) * 1.2, end = [WALL[0] + lx * ca + front * sa, WALL[1] + ly, WALL[2] - lx * sa + front * ca], s = mix(.16, 1, part(q, 0, .7));
      M[i].makeRotationY(a * q).scale(new T.Vector3(s, s, s)); const lift = Math.sin(q * Math.PI) * 3.2; M[i].setPosition(chip[0] + (end[0] - chip[0]) * q, mix(chip[1] + ((r - 4.5) * .14), end[1], q) + lift - .5 * s, chip[2] + ((c - 2.5) * .3) * (1 - q) + (end[2] - chip[2]) * q); m.setMatrixAt(i, M[i]); tint.array[i * 4 + 3] = Math.max(API.includes(i) ? api : 0, i === MODEL ? one : 0);
    }
    m.instanceMatrix.needsUpdate = tint.needsUpdate = true;
  }
  function draw(u) {
    const i = Math.min(K - 2, Math.floor(u)), f = u - i, A = FR[i], B = FR[i + 1], same = A.c === B.c, g = soft(part(f, same ? .1 : .1, same ? .9 : .92)), { node, own, head, cam, all } = S, q = A.view.map((a, k) => mix(a, B.view[k], g)); if (!same) { const o = Math.sin(g * Math.PI); q[5] += o * 14; [0, 22, 0].forEach((v, k) => { q[k] = mix(q[k], v, o * .6); }); }
    const leave = 1 - soft(part(f, 0.12, 0.56)), come = soft(part(f, 0.42, 0.9)), shut = 1 - soft(part(f, 0, 0.32)), open = soft(part(f, 0.62, 1));
    const w = (c, l, k) => (same ? (A.c === c ? 1 : 0) : A.c === c ? l : B.c === c ? k : 0), out = (c) => w(c, leave, come), wide = (c) => w(c, shut, open), item = (c, n) => (A.c === c && A.i === n ? 1 - (same ? g : 1 - shut) : 0) + (B.c === c && B.i === n ? (same ? g : open) : 0), rad = Math.PI / 180;
    S.boxAt = (n) => S.mats[n];
    // The parts: burst apart in chapter 1, then one after the other in their own chapters.
    const x1 = out(1), e = new T.Euler(0, 0, 0, 'YXZ'), sub = new T.Matrix4(); let focus = 0;
    for (const [n, o] of Object.entries(own)) {
      const G = GO[n], X = BURST[n], t = out(G.c), a = part(t, 0, 0.8), b = part(t, 0.28, 1), a1 = part(x1, 0, 0.8), b1 = part(x1, 0.2, 1); o.t = Math.max(t, x1); if (G.c === 3) o.t = Math.max(t, x1);
      o.m.makeRotationFromEuler(e.set(...G.r.map((d, k) => (d * b + X.r[k] * b1) * rad), 'YXZ')).setPosition(o.p.x + G.mv[0] * a + X.mv[0] * a1, o.p.y + G.mv[1] * b + X.mv[1] * b1, o.p.z + G.mv[2] * b + X.mv[2] * b1);
    }
    for (const c of [3, 4, 5, 6]) focus = Math.max(focus, out(c));
    for (const [n, name] of Object.entries(OWN)) {
      const o = own[name], c = GO[name].c, s = wide(c) + x1 * 0.42, m = node[n], v = SUB[n]; m.matrix.copy(o.m); if (v) m.matrix.multiply(sub.makeTranslation(v[0] * s, v[1] * s, v[2] * s));
      if (n === 'arm') { const p = head.pivot.arm, d = [p[0] - o.p.x, p[1] - o.p.y, p[2] - o.p.z], th = (item(6, 1) * 9 - item(6, 2) * 12 - item(6, 3) * 20 + (1 - wide(6)) * -24) * rad; m.matrix.multiply(sub.makeTranslation(...d)).multiply(new T.Matrix4().makeRotationX(th)).multiply(new T.Matrix4().makeTranslation(-d[0], -d[1], -d[2])); }
      m.matrixWorldNeedsUpdate = true; const U = m.material.uniforms; U.uMix.value = o.t; U.uDim.value = mix(1, .30, focus * (1 - out(c)));
    }
    LIT.forEach((n, k) => { all.uOut.value[k].w = own[n].t; });
    const t = A.c === 0 ? soft(part(f, 0.04, 0.6)) : B.c === 7 && !same ? 1 - soft(part(f, 0.4, 0.95)) : A.c === 7 ? 0 : 1; node.panel.matrix.makeTranslation(-5 * part(t, 0, 0.22), 0, -64 * part(t, 0.1, 1)); node.panel.matrixWorldNeedsUpdate = true; node.panel.material.uniforms.uAlpha.value = 1 - part(t, 0.5, 0.9); node.panel.visible = t < 0.9;
    node.case.material.uniforms.uDim.value = mix(1, .30, focus); const net = out(2); node.cable.visible = net > 0; node.cable.matrix.makeTranslation(0, 0, -34 * (1 - net)); node.cable.matrixWorldNeedsUpdate = true; node.cable.material.uniforms.uAlpha.value = part(net, 0, .5);
    cargo(A.c === 3 && same ? 1 : A.c === 3 ? 1 - part(f, 0, .42) : B.c === 3 ? part(f, .56, 1) : 0, item(3, 1), item(3, 2));
    // A soft light on the element that is being explained.
    const p1 = place(A.it.at || [null, 0, 0, 0], new T.Vector3()), p2 = place(B.it.at || [null, 0, 0, 0], new T.Vector3()), near = A.it.at && B.it.at && same ? p1.lerp(p2, g) : open > 0 ? p2 : p1, hot = [4, 5, 6].reduce((s, c) => Math.max(s, wide(c)), 0); for (const [n, name] of Object.entries(OWN)) node[n].material.uniforms.uHot.value.set(near.x, near.y, near.z, hot * out(GO[name].c) * .9);
    // The gates and the ways of light.
    S.gates.forEach((q, k) => { const on = item(2, k), z = GATES[k] - (1 - net) * 10; q.f.position.z = q.pane.position.z = z; q.hit *= Math.exp(-S.dt * 3.2); const h = q.hit; q.f.material.uniforms.k.value = net * (.26 + .74 * on); q.pane.material.uniforms.k.value = net * (.035 + .10 * on + h * .34); q.f.material.uniforms.c.value.set(mix(.8, 1, h), mix(.88, .35, h), mix(1, .25, h)); q.pane.material.uniforms.c.value.set(mix(COOL[0], 1, h), mix(COOL[1], .26, h), mix(COOL[2], .16, h)); q.f.visible = q.pane.visible = net > 0; });
    S.tunnel.material.uniforms.k.value = wide(2) * (.10 + .34 * item(2, 3)); S.tunnel.visible = wide(2) > 0; const ops = wide(7); S.route.material.uniforms.k.value = ops * .5; S.route.visible = ops > 0;
    S.nodes.forEach((q, k) => { q.hit *= Math.exp(-S.dt * 1.8); const on = item(7, k); q.m.material.uniforms.k.value = ops * (.4 + .6 * on); q.d.material.uniforms.k.value = ops * (.08 + .5 * Math.max(on * .6, q.hit)); q.m.visible = q.d.visible = ops > 0; }); all.uOn.value = 1 + ops * .6;
    // The camera; the picture is set to the right of the text, or above it on a phone.
    const az = q[3] * rad, el = q[4] * rad, D = q[5], ce = Math.cos(el), { w: W, h: H, side } = box, aw = side ? W * 0.6 : W, ah = side ? H : H * 0.54, F = Math.min(aw, ah * (side ? 1 : 1.04)) / 0.5, cx = side ? W - aw / 2 - W * 0.015 : W / 2, cy = side ? H * 0.51 : ah * 0.53;
    const eye = all.uCam.value.set(q[0] + Math.sin(az) * ce * D, q[1] + Math.sin(el) * D, q[2] + Math.cos(az) * ce * D); cam.matrixWorld.lookAt(eye, new T.Vector3(q[0], q[1], q[2]), new T.Vector3(0, 1, 0)).setPosition(eye); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    const n = 8, far = 420; cam.projectionMatrix.set(2 * F / W, 0, 1 - 2 * cx / W, 0, 0, 2 * F / H, 2 * cy / H - 1, 0, 0, 0, -(far + n) / (far - n), -2 * far * n / (far - n), 0, 0, -1, 0); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    // The packets.
    const P = S.packets, pos = P.geometry.attributes.position, col = P.geometry.attributes.col, size = P.geometry.attributes.size; let k = 0, any = 0; P.material.uniforms.f.value = F * S.r.getPixelRatio();
    for (const w of FLOW) {
      const o = wide(w.c); if (!o) { for (let j = 0; j < w.n; j++) size.array[k++] = 0; continue; } any = 1; const way = w.way.map((p) => place(p, new T.Vector3())), line = way.length > 2 ? new T.CatmullRomCurve3(way, false, 'catmullrom', .5) : null;
      for (let j = 0; j < w.n; j++, k++) {
        const raw = clock * w.v + j / w.n + (w.off || 0), s = raw % 1, old = w[`s${j}`], v = line ? line.getPoint(s) : way[0].clone().lerp(way[1], s); w[`s${j}`] = s; if (w.stop && old > s + .5) S.gates[0].hit = 1; if (w.c === 7) S.nodes.forEach((q, a) => { const m = (a + 1) / 6; if (old < m && s >= m) q.hit = 1; });
        pos.setXYZ(k, v.x, v.y, v.z); col.setXYZ(k, ...w.col.map((x) => x * o)); size.array[k] = w.s * 2.6 * Math.min(1, s * 8) * (w.stop ? 1 : Math.min(1, (1 - s) * 9));
      }
    }
    P.visible = !!any; if (any) pos.needsUpdate = col.needsUpdate = size.needsUpdate = true; S.flows = !!any;
    S.r.render(S.scene, cam);
    // The dots on the parts.
    const v = new T.Vector3(); for (const q of TAGS) {
      const o = q.c === A.c && same ? 1 : q.c === A.c ? 1 - soft(part(f, 0, .16)) : q.c === B.c ? soft(part(f, .84, 1)) : 0; if (!o) { if (q.o !== 0) { q.o = 0; q.el.style.visibility = 'hidden'; } continue; }
      place(q.at, v).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, edge = side ? W * .39 : 0, shift = clamp(x, edge + q.half + 10, W - q.half - 10) - x; if (q.o !== o) { q.el.style.visibility = 'visible'; q.el.style.opacity = o; q.o = o; }
      const under = y < 52 || !!q.down; if (q.under !== under) { q.under = under; q.el.classList.toggle('down', under); }
      q.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; if (q.s !== Math.round(shift)) { q.s = Math.round(shift); q.el.style.setProperty('--sx', `${q.s}px`); }
    }
  }
  function frame(now) {
    raf = 0; const to = want(), dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now; if (at == null) at = to; else at += (to - at) * (1 - Math.exp(-dt * 7.5)); if (Math.abs(to - at) < 0.0006) at = to; if (at !== to) moved = now;
    pace += ((now - moved < 10000 ? 1 : 0) - pace) * (1 - Math.exp(-dt * 3)); if (pace < .01 && now - moved > 10000) pace = 0; clock += dt * pace;
    words(at); if (S) { S.dt = dt; draw(at); } if (seen && (at !== to || S && S.flows && pace > 0)) raf = requestAnimationFrame(frame); else last = 0;
  }
  const wake = () => { if (!raf && seen && !rest) raf = requestAnimationFrame(frame); };

  addEventListener('scroll', () => { moved = performance.now(); wake(); }, { passive: true }); pin.addEventListener('pointermove', () => { moved = performance.now(); wake(); }, { passive: true });
  let size = ''; addEventListener('resize', () => { const k = `${pin.clientWidth}x${pin.clientHeight}`; if (k === size) return; size = k; measure(); at = null; wake(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { at = null; wake(); } }).observe(lab);
  const near = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; near.disconnect(); load().catch((err) => { console.warn('server scene:', err.message); plain(); }); }, { rootMargin: '900px 0px' }); near.observe(lab);
  calm.addEventListener('change', () => { if (calm.matches) plain(); });
  measure(); words(0); if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  window.__lab = { frames: FR.map((f) => [f.c, f.i]), y: yOf, at(u, time = 3.3) { rest = u != null; if (!rest) return wake(); cancelAnimationFrame(raf); raf = 0; at = u; clock = time; words(u); if (S) { S.dt = 1; draw(u); } }, get ready() { return !!S && lab.classList.contains('ready'); }, get pos() { return at; }, get busy() { return !!raf; }, info: () => S && S.r.info.render };   // for tests and pictures
})();
