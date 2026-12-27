// The 3D map: real terrain, one loose piece per prefecture. Light is baked in Blender (scripts/japan-3d).
// Heights: Terrain Tiles on AWS (Mapzen/Tilezen and its sources); outlines: Natural Earth.
// The chosen prefecture is replaced by a close-up piece (map3d/d/): finer outline (OpenStreetMap), ground (ESA WorldCover 2021), names.
// Draws only while something moves. Anything missing (WebGL 2, files, speed): the flat map stays.
(() => {
  'use strict';
  const JP = window.JP;
  const MAP = window.JAPAN_MAP;
  const V = '2';
  const N = MAP.prefectures.length;
  const INDEX = Object.fromEntries(MAP.prefectures.map((p, i) => [p.code, i]));
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 640, H = 720, BASE = 2.2;
  const FLAT = 3.2 / 6;                         // the close-up pieces are less steep than the overview
  const REST = 0, UP = 1.5, PICK = 3.4;           // how high a piece stands: unvisited, visited, selected
  // Colours for the phone's light and dark setting: land, wanted, visited, lines, sea, pieces that step back (linear light), sky, words.
  const night = matchMedia('(prefers-color-scheme: dark)');
  const DAY = { cU: '#F4EFE3', cW: '#4F83B0', cV: '#C8392A', cInk: '#1B1C1E', cSea: '#DCE6EA', far: [.52, .57, .60], sky: '#E6ECEF', word: '#3d4247' };
  const NIGHT = { cU: '#66655F', cW: '#5C8DBB', cV: '#DB5546', cInk: '#8B8478', cSea: '#1B2935', far: [.018, .027, .038], sky: '#131C25', word: '#B8B2A6' };
  const KIND = { unvisited: 0, want: 1, visited: 2 };

  const VERT = `
    in vec3 aPos; in float aK; in float aKind;
    uniform vec4 uP[${N}]; uniform float uH;
    out vec2 vM; out float vY; out float vTop; out float vKm; out vec3 vW; flat out int vId;
    void main() {
      int k = int(aK + .5); vId = k;
      float land = max(aPos.z - ${BASE.toFixed(1)}, 0.) * uH * mix(1., ${FLAT.toFixed(4)}, uP[k].w);
      vKm = (aPos.z - ${BASE.toFixed(1)}) / 2.28; vTop = aKind < .5 ? 1. : 0.;
      float y = aKind > 1.5 ? min(uP[k].x - .4, 0.) + max(uP[k].x - 1.2, 0.) : ${BASE.toFixed(1)} * mix(.35, 1., uH) + land + uP[k].x;
      vY = aKind > 1.5 ? 0. : 1.;
      vM = aPos.xy; vW = vec3(aPos.x - 320., y, aPos.y - 360.);
      gl_Position = uP[k].z > .999 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(vW, 1.);
    }`;
  const COMMON = `
    precision highp float; precision highp int;
    uniform sampler2D tL; uniform sampler2D tI; uniform vec4 uP[${N}]; uniform float uH;
    uniform vec3 cU, cW, cV, cInk, cFar;
    uniform sampler2D tS; uniform vec4 uSB; uniform vec2 uDet; // the close-up piece: distances, their box, number and how far it is there
    out vec4 o;
    vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
    int idAt(vec2 m) { return int(texture(tI, m / vec2(${W}., ${H}.)).r * 255. + .5) - 1; }
    // Extra shadow of pieces that stand higher than this spot (the baked light knows only the flat map).
    vec2 near(vec2 m) { vec2 u = (m - uSB.xy) / uSB.zw; vec2 e = min(u, 1. - u); if (min(e.x, e.y) <= 0.) return vec2(-9., 99.); vec2 q = texture(tS, u).rg * 255.; return vec2((q.x - 128.) / 32., q.y / 24.); }
    float lifted(vec2 m, float own) {
      float s = 0.; int me = int(uDet.x + .5); float lift = uP[max(me, 0)].x;
      for (int i = 1; i <= 7; i++) {
        float t = float(i) * .8; int k = idAt(m + vec2(-.707, -.707) * t);
        if (k >= 0) s = max(s, clamp((uP[k].x - own - t * .72) * .9, 0., 1.) * (1. - t * .09) * (1. - uDet.y * (k == me ? 1. : .75)));
        if (uDet.y > 0.) s = max(s, uDet.y * smoothstep(-.12, .12, near(m + vec2(-.707, -.707) * t).x) * clamp((lift - own - t * .72) * .9, 0., 1.) * (1. - t * .09));
      }
      return s;
    }
    vec3 lit(vec3 a, float l) { // paper in light, a cool shade in shadow
      return a * mix(vec3(.60, .66, .80) * .55, vec3(1.02, 1.0, .97), smoothstep(.12, .98, l)) * mix(.72, 1.05, l);
    }`;
  const FRAG = `${COMMON}
    in vec2 vM; in float vY; in float vTop; in float vKm; in vec3 vW; flat in int vId;
    uniform vec4 uC[${N}]; uniform vec4 uS[${N}]; uniform float uDim; uniform vec2 uHover;
    vec3 col(float k) { return k < .5 ? cU : k < 1.5 ? cW : cV; }
    void main() {
      vec4 p = uP[vId], c = uC[vId], s = uS[vId];
      float r = distance(vM, c.xy), front = p.y * (c.z + 2.);
      float edge = sin(vM.x * 1.7 + vM.y * .9) * .5 + sin(vM.y * 2.3 - vM.x * .6) * .5; // ink creeps unevenly
      float ink = p.y >= 1. ? 1. : smoothstep(0., 1.1, front - r + edge * .8);
      vec3 a = mix(col(s.x), col(s.y), ink);
      float km = max(vKm, 0.);
      a = mix(a, vec3(.93, .92, .90), smoothstep(1.75, 2.75, km) * (max(s.x, s.y) > .5 ? .72 : .5) * uH); // snow on the high peaks
      vec3 x;
      if (vTop > .5) {
        float l = min(texture(tL, vM / vec2(${W}., ${H}.)).r * 1.06, 1.1);
        l = mix(.92, l, uH);
        l *= 1. - .5 * lifted(vM, p.x);
        x = lit(a, l) * (1. + s.w * .10);
      } else {
        vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));
        float d = clamp(dot(n, normalize(vec3(-.55, .3, -.2))) * .5 + .5, 0., 1.);
        x = lit(a * .80, mix(.30, .74, d) * mix(.62, 1., smoothstep(0., 1., vY)));
      }
      x = mix(x, x * .16 + vec3(dot(x, vec3(.3, .5, .2))) * .16 + cFar * .78, s.z * uDim);
      o = vec4(toS(x), 1.);
    }`;
  // The close-up piece. Colour and light come together in one picture; its state shows on the rim, the sides and as a light tint.
  const DET_VERT = `
    in vec3 aPos; in float aKind; uniform vec4 uP[${N}]; uniform float uH, uM; uniform int uK; uniform float uPre;
    out vec2 vM; out float vY; out float vTop; out vec3 vW;
    void main() {
      vTop = aKind < .5 ? 1. : 0.; float up = uP[uK].x, y = aKind > 1.5 ? min(up - .4, 0.) + max(up - 1.2, 0.) : ${BASE.toFixed(1)} * mix(.35, 1., uH) + aPos.z * uH * mix(${(1 / FLAT).toFixed(4)}, 1., uP[uK].w) + up;
      vY = aKind > 1.5 ? 0. : 1.; vM = aPos.xy; vW = vec3(aPos.x - 320., y, aPos.y - 360.);
      gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); gl_Position.z -= uPre * gl_Position.w; // while it fades in it lies over the plain piece
    }`;
  const DET = `${COMMON}
    in vec2 vM; in float vY; in float vTop; in vec3 vW; uniform sampler2D tC; uniform vec4 uT; uniform vec4 uC[${N}]; uniform vec4 uS[${N}]; uniform float uDim, uM; uniform int uK;
    vec3 col(float k) { return k < .5 ? cU : k < 1.5 ? cW : cV; }
    void main() {
      vec4 p = uP[uK], c = uC[uK], s = uS[uK]; float r = distance(vM, c.xy), front = p.y * (c.z + 2.);
      float edge = sin(vM.x * 1.7 + vM.y * .9) * .5 + sin(vM.y * 2.3 - vM.x * .6) * .5, ink = p.y >= 1. ? 1. : smoothstep(0., 1.1, front - r + edge * .8);
      vec3 a = mix(col(s.x), col(s.y), ink), x; float on = mix(step(.5, s.x), step(.5, s.y), ink);
      if (vTop > .5) {
        x = pow(texture(tC, (vM - uT.xy) / uT.zw).rgb, vec3(2.2)); x = mix(x, x * a * 1.9 + a * .06, on * .20);
        float px = length(fwidth(vM)) * .7, d = near(vM).x, w = clamp(px * 2.6, .05, .42), rim = 1. - smoothstep(w, w + px * 1.4, d);
        x = mix(x, mix(cInk * .7, a, on), rim * mix(.45, .92, on));
      } else { vec3 n = normalize(cross(dFdx(vW), dFdy(vW))); float d = clamp(dot(n, normalize(vec3(-.55, .3, -.2))) * .5 + .5, 0., 1.); x = lit(a * .80, mix(.30, .74, d) * mix(.62, 1., smoothstep(0., 1., vY))); }
      x = mix(x, x * .16 + vec3(dot(x, vec3(.3, .5, .2))) * .16 + cFar * .78, s.z * uDim);
      o = vec4(toS(x), uM);
    }`;
  const SEA_VERT = 'out vec2 vM; void main() { vM = position.xz + vec2(320., 360.); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }';
  const SEA = `${COMMON}
    in vec2 vM; uniform sampler2D tD; uniform vec3 cSea; uniform vec4 uBox;
    float line(float d, float at, float w) { float f = max(fwidth(d), 1e-4); return 1. - smoothstep(w, w + f * 1.2, abs(d - at)); }
    void main() {
      vec2 uv = vM / vec2(${W}., ${H}.); bool in0 = uv.x > 0. && uv.y > 0. && uv.x < 1. && uv.y < 1.;
      float d = in0 ? texture(tD, uv).r * 255. / 8. : 40.;
      int k = in0 ? idAt(vM) : -1;
      float l = in0 ? min(texture(tL, uv).r * 1.06 / .7587, 1.) : 1.;
      vec2 e = min(uv, 1. - uv); l = mix(1., l, smoothstep(0., .03, min(e.x, e.y)));
      l = mix(1., l, uH); l *= 1. - .42 * lifted(vM, 0.);
      vec3 a = mix(cSea, cSea * vec3(.86, .93, .98), exp(-d * .42) * .8);
      float under = k >= 0 && d < .02 ? 1. : 0.;
      if (uDet.y > 0.) { // near the close-up piece: exact coast and shadow
        vec2 q = near(vM), b = (vM - uSB.xy) / uSB.zw; b = min(b, 1. - b) * uSB.zw; float in1 = uDet.y * smoothstep(0., 2., min(b.x, b.y));
        d = mix(d, q.y, in1 * (1. - smoothstep(8.5, 10., q.y))); a = mix(a, mix(cSea, cSea * vec3(.86, .93, .98), exp(-d * .42) * .8), in1);
        under = mix(under, max(k == int(uDet.x + .5) ? 0. : under, smoothstep(-.04, .04, q.x)), in1);
      }
      l = mix(l, .62, under); a = mix(a, cSea * vec3(.62, .64, .66), under);      // under a raised piece
      vec3 x = a * mix(vec3(.62, .68, .80) * .72, vec3(1.), smoothstep(.2, 1., l)) * mix(.8, 1., l);
      // Water lines along the coast, as engravers draw them.
      float w = line(d, 2.2, .10) * .34 + line(d, 4.7, .08) * .24 + line(d, 7.9, .06) * .16 + line(d, 11.8, .05) * .10;
      x = mix(x, cInk * .8 + vec3(.05, .12, .2), w * smoothstep(0., .5, uH));
      // Frame of the Okinawa inset.
      vec2 q = abs(vM - uBox.xy - uBox.zw * .5) - uBox.zw * .5; float bd = max(q.x, q.y);
      x = mix(x, cInk, line(bd, 0., .55) * .9);
      o = vec4(toS(x), 1.);
    }`;

  const M3 = (JP.map3d = { ready: false, failed: false });
  let T, gl, ren, scene, cam, mesh, sea, label, stampObj, seal, host, canvas, tag, ids, onPick = () => {}, onHover = () => {}, load = null;
  const st = Array.from({ length: N }, () => ({ kind: null, lift: 0, vl: 0, to: 0, dim: 0, dimTo: 0, hov: 0, ink: 1, from: 0 }));
  const det = new Map(); let shownDet = null, names = null, namesAt = 0;
  const view = { x: 0, z: 0, d: 0, tilt: 0, vx: 0, vz: 0, vd: 0, to: null, relief: 0 };
  let sel = -1, hover = -1, region = 'all', stampT = null, last = 0, raf = 0, lastSize = '', free = null, intro = null, slow = 0, dprCap = innerWidth < 600 ? 3 : 2;

  const lin = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); };
  const url = (f) => new URL(`map3d/${f}?v=${V}`, document.baseURI).href;
  const script = (src) => new Promise((ok, no) => { if (window.THREE) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const picture = async (f) => { const i = new Image(); i.src = url(f); await i.decode(); return i; };

  async function files() {
    if (typeof DecompressionStream === 'undefined') throw new Error('old browser');
    const big = Math.min(devicePixelRatio || 1, 2) * Math.max(innerWidth, 600) > 1500 && (navigator.deviceMemory || 8) >= 4;
    // The shading comes last: the map opens with a small soft copy of it (light-xs) and takes the sharp one when it is there.
    const [, bin, light, dist, id] = await Promise.all([
      script('/lib/three.min.js?v=159'),
      fetch(url('relief.bin.gz')).then((r) => { if (!r.ok) throw new Error('file'); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }),
      picture('light-xs.webp'), picture('dist.webp'), picture('id.png'),
    ]);
    const sharp = picture(big ? 'light.webp' : 'light-s.webp'); sharp.catch(() => {});
    return { bin, light, dist, id, sharp };
  }

  function build({ bin, light, dist, id }) {
    T = window.THREE;
    canvas = document.createElement('canvas'); canvas.className = 'map3d-canvas'; canvas.setAttribute('aria-hidden', 'true');
    ren = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default', failIfMajorPerformanceCaveat: true });
    gl = ren.getContext();
    if (!ren.capabilities.isWebGL2) throw new Error('webgl');
    ren.outputColorSpace = T.LinearSRGBColorSpace;
    const head = new DataView(bin), nv = head.getUint32(4, true), ni = head.getUint32(8, true);
    let at = 16; const u16 = (n) => { const a = new Uint16Array(bin, at, n); at += n * 2; return a; };
    const X = u16(nv), Y = u16(nv), Z = u16(nv), K = new Uint8Array(bin, at, nv); at += nv; const KD = new Uint8Array(bin, at, nv); at += nv; at += -at & 3;
    const lo = u16(ni), hi = u16(ni), pos = new Float32Array(nv * 3), ix = new Uint32Array(ni);
    for (let i = 0; i < nv; i++) { pos[i * 3] = X[i] / 64; pos[i * 3 + 1] = Y[i] / 64; pos[i * 3 + 2] = Z[i] / 1000; }
    for (let i = 0, p = 0; i < ni; i++) { const z = lo[i] | hi[i] << 16; p += (z >>> 1) ^ -(z & 1); ix[i] = p; }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('aPos', geo.attributes.position);
    geo.setAttribute('aK', new T.BufferAttribute(K, 1)); geo.setAttribute('aKind', new T.BufferAttribute(KD, 1));
    geo.setIndex(new T.BufferAttribute(ix, 1));
    const tex = (img, o) => { const t = new T.Texture(img); t.flipY = false; t.colorSpace = T.NoColorSpace; Object.assign(t, o || {}); t.needsUpdate = true; return t; };
    const aniso = Math.min(8, ren.capabilities.getMaxAnisotropy());
    const U = {
      tL: { value: tex(light, { anisotropy: aniso }) },
      tI: { value: tex(id, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false }) },
      tD: { value: tex(dist, { generateMipmaps: false, minFilter: T.LinearFilter }) },
      tS: { value: null }, uSB: { value: new T.Vector4(0, 0, 1, 1) }, uDet: { value: new T.Vector2(-1, 0) }, uP: { value: st.map(() => new T.Vector4(0, 1, 0, 0)) }, uS: { value: st.map(() => new T.Vector4()) },
      uC: { value: MAP.prefectures.map(() => new T.Vector4()) }, uH: { value: 0 }, uDim: { value: 1 }, uHover: { value: new T.Vector2() },
      cU: { value: new T.Vector3() }, cW: { value: new T.Vector3() }, cV: { value: new T.Vector3() }, cInk: { value: new T.Vector3() }, cSea: { value: new T.Vector3() }, cFar: { value: new T.Vector3() },
      uBox: { value: new T.Vector4(MAP.insetBox.x, MAP.insetBox.y, MAP.insetBox.w, MAP.insetBox.h) },
    };
    M3.U = U; U.tS.value = U.tD.value; M3.tex = tex;
    // Middle and reach of every piece.
    const c = document.createElement('canvas'); c.width = id.naturalWidth; c.height = id.naturalHeight; const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(id, 0, 0); const px = g.getImageData(0, 0, c.width, c.height).data; ids = new Uint8Array(c.width * c.height); ids.w = c.width; ids.s = c.width / W;
    for (let i = 0; i < ids.length; i++) ids[i] = px[i * 4];
    for (let i = 0; i < ids.length; i++) if (ids[i]) { const b = (area[ids[i] - 1] = area[ids[i] - 1] || [1e9, 1e9, -1e9, -1e9]), x = i % ids.w / ids.s, y = Math.floor(i / ids.w) / ids.s; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
    MAP.prefectures.forEach((p, i) => {
      // The biggest island counts: the spot furthest inside it.
      const [cx, cy] = inside(i + 1); let r = 0;
      for (let v = 0; v < nv; v += 3) if (K[v] === i) r = Math.max(r, Math.hypot(pos[v * 3] - cx, pos[v * 3 + 1] - cy));
      U.uC.value[i].set(cx, cy, r, 0); mid[i] = U.uC.value[i].clone();
    });
    const mat = (v, f) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v, fragmentShader: f, uniforms: U, side: T.DoubleSide });
    scene = new T.Scene(); scene.background = new T.Color(); dress();
    mesh = new T.Mesh(geo, mat(VERT, FRAG)); mesh.frustumCulled = false; scene.add(mesh);
    sea = new T.Mesh(new T.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), mat(SEA_VERT, SEA)); scene.add(sea);
    cam = new T.PerspectiveCamera(24, 1, 20, 4000);
    makeStamp();
    tag = document.createElement('button'); tag.type = 'button'; tag.className = 'map3d-tag'; tag.hidden = true; tag.addEventListener('click', () => { if (sel >= 0) onPick(MAP.prefectures[sel].code, true); });
    host = document.createElement('div'); host.className = 'map3d'; names = document.createElement('div'); names.className = 'map3d-names'; names.setAttribute('aria-hidden', 'true'); host.append(canvas, names, tag);
    new ResizeObserver(() => size()).observe(host);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); M3.failed = true; M3.ready = false; JP.render(); });
    gestures();
    label = null; words();
    night.addEventListener('change', () => { if (!M3.ready) return; dress(); words(); wake(); });
  }
  function dress() {
    const c = night.matches ? NIGHT : DAY, U = M3.U;
    for (const k of ['cU', 'cW', 'cV', 'cInk', 'cSea']) U[k].value.set(...lin(c[k]));
    U.cFar.value.set(...c.far); scene.background.set(c.sky);
  }

  // The point of piece n that is furthest from its edge (coarse search over the picture of numbers).
  function inside(n) {
    const w = ids.w, h = ids.length / w; let best = null, rows = [];
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (ids[y * w + x] === n) rows.push([x, y]);
    if (!rows.length) return [320, 360];
    const step = Math.max(1, Math.floor(rows.length / 260)); let bd = -1;
    for (let i = 0; i < rows.length; i += step) {
      const [x, y] = rows[i]; let r = 2;
      for (; r < 90; r += 2) { let ok = true; for (let a = 0; a < 12; a++) { const xx = Math.round(x + Math.cos(a * Math.PI / 6) * r), yy = Math.round(y + Math.sin(a * Math.PI / 6) * r); if (ids[yy * w + xx] !== n) { ok = false; break; } } if (!ok) break; }
      if (r > bd) { bd = r; best = [x, y]; }
    }
    return [best[0] / ids.s, best[1] / ids.s];
  }

  // ── Stamp ───────────────────────────────────────────────────────────────────
  function makeStamp() {
    const shade = (pts, c0, c1) => {
      const g = new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), 40);
      return new T.Mesh(g, new T.ShaderMaterial({
        transparent: true, uniforms: { a: { value: 1 }, c0: { value: new T.Vector3(...lin(c0)) }, c1: { value: new T.Vector3(...lin(c1)) } },
        vertexShader: 'varying vec3 n; varying vec3 p; void main() { n = normalize(normal); p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `varying vec3 n; varying vec3 p; uniform vec3 c0, c1; uniform float a;
          void main() { vec3 m = normalize(n); float d = max(dot(m, normalize(vec3(-.6, .55, .55))), 0.), k = max(m.y, 0.);
            float ring = .5 + .5 * sin(p.y * 2.1 + sin(p.x * .7 + p.z * .9) * 1.4);
            vec3 c = mix(c0, c1, ring * .6) * (.34 + .72 * d + .18 * k) + pow(max(dot(m, normalize(vec3(-.35, .5, .8))), 0.), 40.) * .32;
            gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)), a); }`,
      }));
    };
    stampObj = new T.Group();
    stampObj.add(shade([[0, 1.1], [5.6, 1.1], [5.6, 2.4], [5.2, 3], [4.1, 5.6], [3.5, 9.5], [3.7, 14], [4.7, 18.6], [5, 20.6], [4.5, 22.6], [2.9, 23.9], [0, 24.3]], '#C9A36A', '#A97C45'));
    stampObj.add(shade([[0, 0], [5.4, 0], [5.6, .2], [5.6, 1.1], [0, 1.1]], '#A3241A', '#8D1D15'));
    stampObj.visible = false; scene.add(stampObj);
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 4;
    seal = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, opacity: 0 }));
    seal.renderOrder = 3; stampObj.renderOrder = 4; stampObj.children.forEach((m) => { m.renderOrder = 4; }); seal.visible = false; scene.add(seal);
  }
  function drawSeal(i) {
    const c = seal.material.map.image, g = c.getContext('2d'); g.clearRect(0, 0, 256, 256);
    const name = MAP.prefectures[i].ja.replace(/[都府県]$/, ''); g.strokeStyle = g.fillStyle = '#FBF6EA';
    g.lineWidth = 19; g.beginPath(); g.arc(128, 128, 115, 0, 7); g.stroke();
    const n = name.length, s = n === 1 ? 140 : n === 2 ? 96 : 66; g.font = `900 ${s}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = s * .05; g.lineJoin = 'round'; [...name].forEach((ch, k) => { const y = 128 + (k - (n - 1) / 2) * s * 1.02 + s * .04; g.fillText(ch, 128, y); g.strokeText(ch, 128, y); });
    seal.material.map.needsUpdate = true;
  }
  M3.stamp = (code) => {
    const i = INDEX[code]; if (!M3.ready || reduced()) return false;
    spot(i); drawSeal(i); stampT = { i, t: 0, hit: false }; st[i].ink = 0; wake(); return true;
  };
  function stampStep(dt) {
    const s = stampT, c = M3.U.uC.value[s.i], p = st[s.i]; s.t += dt;
    const size = Math.max(.42, Math.min(1.5, c.z / 30)) * Math.min(1.5, Math.max(.7, view.d / 700)), top = BASE + topAt(s.i) * (1 - (1 - FLAT) * lowNow()) + p.lift, wait = .25, down = .42, hold = .16, up = .5;
    const t = s.t - wait; stampObj.visible = t > 0 && t < down + hold + up; stampObj.scale.setScalar(size);
    let y = 60, a = 1;
    if (t < 0) y = 60; else if (t < down) { const e = t / down; y = 46 * (1 - e * e * e); a = Math.min(1, e * 4); } else if (t < down + hold) y = 0; else { const e = Math.min(1, (t - down - hold) / up); y = 40 * e * e; a = 1 - e * e; }
    stampObj.position.set(c.x - 320, top + y * size, c.y - 360); stampObj.children.forEach((m) => { m.material.uniforms.a.value = a; });
    if (t >= down && !s.hit) { s.hit = true; p.vl = -22; seal.visible = true; }
    if (s.hit) { p.ink = Math.min(1, p.ink + dt / .95); const f = Math.min(1, (t - down) / .12), out = Math.max(0, 1 - Math.max(0, t - 4.2) / .8); seal.material.opacity = f * out * .96; }
    seal.position.set(c.x - 320, top + .3, c.y - 360); seal.scale.setScalar(size * 14.5);
    if (t > 5.1) { stampT = null; seal.visible = false; stampObj.visible = false; }
  }
  const tops = {}, spots = {}, mid = [], area = [];
  // Where the stamp lands: flat ground, well inside the piece. The ink spreads from there.
  function spot(i) {
    if (spots[i]) return spots[i];
    const a = mesh.geometry.attributes.position.array, k = mesh.geometry.attributes.aK.array, kd = mesh.geometry.attributes.aKind.array, all = [];
    for (let v = 0; v < k.length; v++) if (k[v] === i && kd[v] === 0) all.push(v * 3);
    const m = mid[i]; let best = [m.x, m.y], bs = -1e9; const step = Math.max(1, Math.floor(all.length / 220));
    for (let q = 0; q < all.length; q += step) {
      const x = a[all[q]], y = a[all[q] + 1]; let r = .5;
      for (; r < 8; r += .5) { let ok = true; for (let e = 0; e < 10; e++) { const X = Math.round((x + Math.cos(e * .628) * r) * ids.s), Y = Math.round((y + Math.sin(e * .628) * r) * ids.s); if (ids[Y * ids.w + X] !== i + 1) { ok = false; break; } } if (!ok) break; }
      if (r < 2 && bs > 0) continue;
      let h = 0; for (let j = 0; j < all.length; j += 3) if (Math.abs(a[all[j]] - x) < 3 && Math.abs(a[all[j] + 1] - y) < 3) h = Math.max(h, a[all[j] + 2] - BASE);
      const sc = r - h * 1.3 - Math.hypot(x - m.x, y - m.y) * .04; if (sc > bs) { bs = sc; best = [x, y]; }
    }
    const c = M3.U.uC.value[i]; let far = 0; for (const v of all) far = Math.max(far, Math.hypot(a[v] - best[0], a[v + 1] - best[1]));
    c.set(best[0], best[1], far, 0); delete tops[i]; return (spots[i] = best);
  }
  function topAt(i) { // highest ground under the stamp
    if (tops[i] != null) return tops[i];
    const c = M3.U.uC.value[i], a = mesh.geometry.attributes.position.array, k = mesh.geometry.attributes.aK.array; let h = 0;
    for (let v = 0; v < k.length; v++) if (k[v] === i && Math.hypot(a[v * 3] - c.x, a[v * 3 + 1] - c.y) < 5) h = Math.max(h, a[v * 3 + 2] - BASE);
    return (tops[i] = h);
  }

  function words() {
    const key = JP.lang + night.matches; if (label && label.key === key) return;
    if (label) { scene.remove(label); label.material.map.dispose(); label.material.dispose(); label.geometry.dispose(); }
    const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d');
    g.fillStyle = (night.matches ? NIGHT : DAY).word; g.font = '700 58px system-ui,-apple-system,"Segoe UI","Hiragino Sans","Noto Sans JP",sans-serif'; g.textBaseline = 'middle'; g.fillText(JP.lang === 'ja' ? '沖縄県' : 'Okinawa', 4, 50);
    const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 8;
    label = new T.Mesh(new T.PlaneGeometry(154, 28.9).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    label.position.set(MAP.insetBox.x + 9 + 77 - 320, .06, MAP.insetBox.y + 21 - 360); label.key = key; scene.add(label);
  }

  // ── Camera ──────────────────────────────────────────────────────────────────
  const TILT = 0.66;
  // Place from which a box of the map just fills the window (seen at an angle, so the near side is bigger).
  function fit(bx, by, bw, bh, tilt = TILT, pad = .035) {
    const f = Math.tan(cam.fov * Math.PI / 360), c = Math.cos(tilt), s = Math.sin(tilt), x = bx + bw / 2 - 320, z0 = by - 360, z1 = z0 + bh, lim = 1 - pad * 2;
    const row = (z, d, v) => (v - z) * c / ((d - (z - v) * s) * f); // height on screen (-1..1) of map row z, looking at row v
    let lo = 12, hi = 6000, v = 0;
    for (let i = 0; i < 26; i++) {
      const d = (lo + hi) / 2; let a = z0, b = z1;
      for (let k = 0; k < 22; k++) { v = (a + b) / 2; if (row(z0, d, v) > -row(z1, d, v)) b = v; else a = v; }
      const ok = row(z0, d, v) < lim && row(z0, d, v) > 0 && bw / 2 / ((d - (z1 - v) * s) * f * cam.aspect) < lim;
      if (ok) hi = d; else lo = d;
    }
    return { x, z: v, d: hi };
  }
  // What the view frames: the biggest island and those near it. Tokyo is the city, not the open sea on the way to its islands.
  const bodies = {};
  function body(i) {
    if (bodies[i]) return bodies[i];
    const w = ids.w, k = ids.s, b = area[i], X0 = Math.round(b[0] * k), Y0 = Math.round(b[1] * k), X1 = Math.round(b[2] * k), Y1 = Math.round(b[3] * k), seen = new Uint8Array(ids.length), parts = [];
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
      const q0 = y * w + x; if (ids[q0] !== i + 1 || seen[q0]) continue;
      const q = [q0], o = [x, y, x, y, 0]; seen[q0] = 1;
      while (q.length) { const v = q.pop(), vx = v % w, vy = (v - vx) / w; o[4]++; if (vx < o[0]) o[0] = vx; if (vy < o[1]) o[1] = vy; if (vx > o[2]) o[2] = vx; if (vy > o[3]) o[3] = vy; for (const t of [v - 1, v + 1, v - w, v + w]) if (ids[t] === i + 1 && !seen[t]) { seen[t] = 1; q.push(t); } }
      parts.push(o);
    }
    parts.sort((p, q) => q[4] - p[4]); const o = parts[0].slice(0, 4), side = (p) => Math.max(p[2] - p[0], p[3] - p[1]);
    const near = parts.slice(1).map((p) => [Math.max(o[0] - p[0], o[1] - p[1], p[2] - o[2], p[3] - o[3]), p]).sort((p, q) => p[0] - q[0]), most = side(o) * 1.25;
    for (const [, p] of near) { const n = [Math.min(o[0], p[0]), Math.min(o[1], p[1]), Math.max(o[2], p[2]), Math.max(o[3], p[3])]; if (side(n) <= most) for (let j = 0; j < 4; j++) o[j] = n[j]; }
    return (bodies[i] = o.map((v) => v / k));
  }
  function aim() {
    if (free) return free;
    if (sel >= 0) {
      const b = body(sel), all = home('all'), w = b[2] - b[0], h = b[3] - b[1], m = Math.max(w, h) * .07 + 1.5, f = fit(b[0] - m, b[1] - m * 1.6, w + m * 2, h + m * 2.6);
      return { x: f.x, z: f.z, d: Math.min(all.d, Math.max(f.d, 70)) };
    }
    return home(region);
  }
  function home(id) {
    if (id === 'all') return fit(30, 26, 584, 662);
    const r = MAP.regions.find((q) => q.id === id); if (!r) return home('all');
    const [x, y, w, h] = r.viewBox; return fit(x + w * .06, y + h * .06, w * .88, h * .88);
  }
  function place() {
    const t = view.tilt, d = view.d, n = Math.max(1.5, Math.min(20, d * .1)); if (Math.abs(cam.near - n) > n * .02) { cam.near = n; cam.updateProjectionMatrix(); } cam.position.set(view.x, d * Math.cos(t), view.z + d * Math.sin(t)); cam.up.set(0, 0, -1).lerp(new T.Vector3(0, 1, 0), Math.min(1, t * 2)); cam.lookAt(view.x, 0, view.z); cam.updateMatrixWorld();
  }
  function size() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, dprCap), key = `${w}x${h}x${dpr}`; if (key === lastSize) return; const first = !lastSize; lastSize = key;
    ren.setPixelRatio(dpr); ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const a = aim(); if (!intro || first) { view.x = a.x; view.z = a.z; view.d = a.d; view.vx = view.vz = view.vd = 0; }
    draw();
  }

  // ── Movement ────────────────────────────────────────────────────────────────
  // Critically damped spring: soft start and stop, no overshoot.
  const spring = (o, k, v, to, w, dt) => { const x = o[k] - to, e = Math.exp(-w * dt), j = o[v] + w * x; o[k] = to + (x + j * dt) * e; o[v] = (o[v] - w * j * dt) * e; return Math.abs(o[k] - to) > 1e-3 * Math.max(1, Math.abs(to)) || Math.abs(o[v]) > .02; };
  function wake() { if (!raf && host && host.isConnected) { last = 0; raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0; const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60; const real = last ? now - last : 0; last = now;
    let busy = false;
    if (intro) { intro.t += dt; const q = Math.min(1, Math.max(0, (intro.t - .15) / 1.7)), e = q * q * q * (q * (q * 6 - 15) + 10); view.relief = e; view.tilt = TILT * e; const a = fit(30, 26, 584, 662, view.tilt); if (!free && sel < 0 && region === 'all') { view.x = a.x; view.z = a.z; view.d = a.d; } if (q >= 1) intro = null; busy = true; }
    else { view.relief = 1; view.tilt = TILT; const a = aim(), w = 5.2; busy = spring(view, 'x', 'vx', a.x, w, dt) | spring(view, 'z', 'vz', a.z, w, dt) | spring(view, 'd', 'vd', a.d, w, dt) ? true : busy; }
    st.forEach((p, i) => {
      const to = i === sel ? p.to * (1 - .55 * lowNow()) : p.to; if (stampT && stampT.i === i && !stampT.hit) { /* waits for the stamp */ } else if (Math.abs(p.lift - to) > .002 || Math.abs(p.vl) > .02) { spring(p, 'lift', 'vl', to, 9, dt); busy = true; } else p.lift = to;
      if (!(stampT && stampT.i === i) && p.ink < 1) { p.ink = Math.min(1, p.ink + dt / .8); busy = true; }
      const go = (k, to, w) => { if (Math.abs(p[k] - to) > .004) { p[k] += (to - p[k]) * (1 - Math.exp(-w * dt)); busy = true; } else p[k] = to; };
      go('dim', p.dimTo, 7); go('hov', i === hover ? 1 : 0, 14);
    });
    if (detStep(dt)) busy = true;
    if (stampT) { stampStep(dt); busy = true; }
    draw();
    // Slow device: fewer pixels first, then the flat map.
    if (real > 45) { if (++slow > 24) { slow = 0; if (dprCap > 1) { dprCap = dprCap > 2 ? 2 : dprCap > 1.5 ? 1.5 : 1; lastSize = ''; size(); } else if (real > 110) { M3.failed = true; M3.ready = false; try { sessionStorage.setItem('jp3d-off', '1'); } catch {} JP.render(); return; } } } else if (slow > 0) slow--;
    if (busy) raf = requestAnimationFrame(tick);
  }
  function draw() {
    const U = M3.U; U.uH.value = view.relief;
    const low = lowNow(); // the whole country gets lower together, so no neighbour hides the chosen piece
    st.forEach((p, i) => { U.uP.value[i].set(p.lift, p.ink, ease(p.mix || 0), low); U.uS.value[i].set(p.from, KIND[p.kind] || 0, p.dim, p.hov); });
    detDraw(); place(); ren.render(scene, cam); putTag(); putNames(); M3.frames = (M3.frames || 0) + 1;
  }
  const v3 = () => new T.Vector3();
  function putTag() {
    const i = sel >= 0 ? sel : hover; if (i < 0 || intro || (stampT && stampT.i === i && stampT.t < 1.5)) { tag.hidden = true; return; }
    const c = mid[i], p = v3().set(c.x - 320, BASE + 3 + st[i].lift + (stampT && stampT.i === i ? 0 : 2), c.y - 360 - Math.min(c.z * .55, 26)).project(cam), w = host.clientWidth, h = host.clientHeight;
    const name = JP.prefBoth(MAP.prefectures[i]); if (tag.textContent !== name) tag.textContent = name; tag.classList.toggle('on', i === sel); tag.hidden = false; tag.tabIndex = i === sel ? 0 : -1;
    // Close up, the name moves out of the way to the top of the map.
    const e = i === sel ? ease(st[i].mix || 0) : 0, tw = tag.offsetWidth / 2 + 6, X = Math.max(tw, Math.min(w - tw, (p.x * .5 + .5) * w)), Y = Math.max(tag.offsetHeight + 6, (-.5 * p.y + .5) * h - 8); tag.style.transform = `translate(-50%, -100%) translate(${(X + (w / 2 - X) * e).toFixed(1)}px, ${(Y + (tag.offsetHeight + 8 - Y) * e).toFixed(1)}px)`;
  }

  // ── Close-up pieces ─────────────────────────────────────────────────────────
  const ease = (x) => x * x * (3 - 2 * x);
  async function fetchDet(i) {
    const code = MAP.prefectures[i].code, get = (e) => fetch(url(`d/${code}${e}`)).then((r) => { if (!r.ok) throw new Error('file'); return r; }), pic = (e) => get(e).then((r) => r.blob()).then((b) => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
    const [bin, col, dist] = await Promise.all([get('.bin.gz').then((r) => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), pic('.webp'), pic('-d.webp')]);
    let at = new DataView(bin).getUint32(0, true); const h = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, at))); at += 4;
    const run = () => { const a = new Uint16Array(bin, at, h.n), o = new Float32Array(h.n); at += h.n * 2; let v = 0; for (let q = 0; q < h.n; q++) { v = (v + a[q]) & 65535; o[q] = v; } return o; }, X = run(), Y = run(), Z = run(), K = new Uint8Array(bin, at, h.n); at += h.n; at += -at & 3;
    const lo = new Uint16Array(bin, at, h.i), hi = new Uint16Array(bin, at + h.i * 2, h.i), ix = new Uint32Array(h.i), pos = new Float32Array(h.n * 3); for (let q = 0, v = 0; q < h.i; q++) { const z = lo[q] | hi[q] << 16; v += (z >>> 1) ^ -(z & 1); ix[q] = v; }
    for (let q = 0; q < h.n; q++) { pos[q * 3] = h.o[0] + X[q] / h.q; pos[q * 3 + 1] = h.o[1] + Y[q] / h.q; pos[q * 3 + 2] = Z[q] / 3000; }
    return { h, pos, K, ix, col, dist };
  }
  function wantDet(i) {
    if (i < 0 || det.has(i)) return; const e = { i, obj: null, wait: true }; det.set(i, e);
    fetchDet(i).then(async (f) => {
      // Uploading takes a moment: not while the map is moving fast.
      for (let n = 0; n < 40 && raf && Math.abs(view.vd) > 60; n++) await new Promise((r) => setTimeout(r, 40));
      if (det.get(i) !== e || !M3.ready) return; const U = M3.U, an = Math.min(8, ren.capabilities.getMaxAnisotropy()), g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(f.pos, 3)); g.setAttribute('aPos', g.attributes.position); g.setAttribute('aKind', new T.BufferAttribute(f.K, 1)); g.setIndex(new T.BufferAttribute(f.ix, 1));
      const tC = M3.tex(f.col, { anisotropy: an }), tS = M3.tex(f.dist, { generateMipmaps: false, minFilter: T.LinearFilter }); ren.initTexture(tC); ren.initTexture(tS);
      const own = { ...U, tC: { value: tC }, tS: { value: tS }, uSB: { value: new T.Vector4(...f.h.d) }, uT: { value: new T.Vector4(...f.h.o, ...f.h.tex) }, uK: { value: i }, uM: { value: 0 }, uPre: { value: 0 } };
      const mk = (o) => { const m = new T.Mesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: DET_VERT, fragmentShader: DET, uniforms: own, side: T.DoubleSide, ...o })); m.frustumCulled = false; m.visible = false; scene.add(m); return m; };
      const pre = mk({ colorWrite: false }), obj = mk({ transparent: true, depthWrite: false }); pre.renderOrder = 1; obj.renderOrder = 2;
      Object.assign(e, { obj, pre, own, g, tC, tS, h: f.h, wait: false }); if (f.col.close) requestAnimationFrame(() => { f.col.close(); f.dist.close(); }); wake();
    }).catch((err) => { console.warn('close-up off:', err.message); if (det.get(i) === e) e.wait = false, e.bad = true; });
  }
  function dropDet(e) { det.delete(e.i); st[e.i].mix = 0; if (e.obj) { scene.remove(e.obj, e.pre); e.obj.material.dispose(); e.pre.material.dispose(); e.g.dispose(); e.tC.dispose(); e.tS.dispose(); } if (shownDet === e) { shownDet = null; names.replaceChildren(); } }
  let lowV = 0; const lowNow = () => ease(lowV);
  function detStep(dt) {
    let busy = false, want = 0;
    for (const e of [...det.values()]) {
      if (!e.obj) { if (e.i !== sel) det.delete(e.i); else if (lowV > 0 && e.wait) want = 1; continue; }
      const p = st[e.i], here = e.i === sel && !intro && !(stampT && stampT.i === e.i && !stampT.hit && !p.mix), to = here && (p.mix > 0 || view.d < aim().d * 1.9) ? 1 : 0, m = p.mix || 0; if (to) want = 1;
      if (reduced()) p.mix = to; else if (m !== to) { p.mix = to > m ? Math.min(1, m + dt / .75) : Math.max(0, m - dt / .45); busy = true; }
      if (e.i !== sel && !p.mix) dropDet(e);
    }
    if (reduced()) lowV = want; else if (lowV !== want) { lowV = want ? Math.min(1, lowV + dt / .75) : Math.max(0, lowV - dt / .6); busy = true; }
    return busy;
  }
  function detDraw() {
    const U = M3.U; let top = null;
    for (const e of det.values()) if (e.obj) { const m = ease(st[e.i].mix || 0); e.own.uM.value = m; e.own.uPre.value = m < 1 ? .012 : 0; e.obj.visible = e.pre.visible = m > 0; if (m > 0 && (!top || m > top.m)) top = { e, m }; }
    if (top) { U.tS.value = top.e.tS; U.uSB.value.copy(top.e.own.uSB.value); U.uDet.value.set(top.e.i, top.m); for (const e of det.values()) if (e.own) e.own.uDet = U.uDet; } else U.uDet.value.set(-1, 0);
    const now = top && top.e.i === sel ? top.e : null; if (now !== shownDet || (now && now.lang !== JP.lang)) { shownDet = now; makeNames(now); }
  }
  // Names on the close-up piece: capital, mountains, water, sights, towns. The more you zoom, the more fit.
  function makeNames(e) {
    names.replaceChildren(); if (!e) return; e.lang = JP.lang; const rank = { k: 0, m: 1, w: 2, s: 2, t: 3, c: 3 };
    e.names = e.h.labels.map(([kind, en, ja, x, y, z], n) => { const b = document.createElement('span'); b.className = `n-${kind}`; b.append(document.createElement('i'), JP.lang === 'ja' ? ja : en); names.append(b); return { b, x, y, z, r: rank[kind] * 100 + n, on: false }; }).sort((a, b) => a.r - b.r);
    for (const q of e.names) { q.w = q.b.offsetWidth; q.hh = q.b.offsetHeight; } namesAt = 0;
  }
  function putNames() {
    const e = shownDet; if (!e || !e.names) return; const m = st[e.i].mix || 0, w = host.clientWidth, h = host.clientHeight, p = v3(), up = BASE + st[e.i].lift; names.style.opacity = ease(Math.max(0, m * 2 - 1)).toFixed(3); if (m < .5) return;
    for (const q of e.names) { p.set(q.x - 320, up + q.z + .05, q.y - 360).project(cam); q.X = (p.x * .5 + .5) * w; q.Y = (.5 - .5 * p.y) * h; q.b.style.transform = `translate(${q.X.toFixed(1)}px, ${q.Y.toFixed(1)}px)`; }
    const t = performance.now(), still = !raf || (Math.abs(view.vd) < 3 && Math.abs(view.vx) + Math.abs(view.vz) < 6); if (t - namesAt < (still ? 60 : 220)) { clearTimeout(e.later); e.later = setTimeout(() => { if (shownDet === e) sortNames(e, w, h); }, 90); return; } namesAt = t; sortNames(e, w, h);
  }
  function sortNames(e, w, h) { // a name shows when it does not touch a more important one
    const T_ = tag.hidden ? null : [w / 2 - tag.offsetWidth / 2 - 4, 0, w / 2 + tag.offsetWidth / 2 + 4, tag.offsetHeight + 14], box = T_ ? [T_, [w - 62, h - 150, w, h]] : [[w - 62, h - 150, w, h]];
    for (const q of [...e.names].sort((a, b) => a.r - (a.on ? 40 : 0) - b.r + (b.on ? 40 : 0))) {
      const left = q.X + q.w + 12 > w, c = [left ? q.X - q.w - 4 : q.X - 6, q.Y - q.hh / 2 - 2, left ? q.X + 6 : q.X + q.w + 6, q.Y + q.hh / 2 + 2], ok = c[0] > 2 && c[1] > 2 && c[2] < w - 2 && c[3] < h - 2 && !box.some((o) => c[0] < o[2] && c[2] > o[0] && c[1] < o[3] && c[3] > o[1]);
      if (ok) box.push(c); q.on = ok; q.b.classList.toggle('on', ok); q.b.classList.toggle('left', left);
    }
  }

  // ── Touch and mouse ─────────────────────────────────────────────────────────
  function ground(cx, cy, y = 0) {
    const r = canvas.getBoundingClientRect(), p = v3().set((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2, .5).unproject(cam).sub(cam.position).normalize(), t = (y - cam.position.y) / p.y;
    return [cam.position.x + p.x * t + 320, cam.position.z + p.z * t + 360];
  }
  function at(cx, cy) {
    const look = (x, y) => { x = Math.round(x * ids.s); y = Math.round(y * ids.s); return x < 0 || y < 0 || x >= ids.w || y * ids.w >= ids.length ? -1 : ids[y * ids.w + x] - 1; };
    // Mountains stand in front: try from high to low.
    for (const h of [9, 6.5, 4.5, 3]) { const [x, y] = ground(cx, cy, h), i = look(x, y); if (i >= 0 && BASE + st[i].lift + hgt(i, x, y) >= h - 1.6) return i; }
    const [x, y] = ground(cx, cy, 2.5), scale = view.d / 700 * 5; // near misses count for small pieces
    for (let r = 1; r <= 3; r++) for (let a = 0; a < 8; a++) { const i = look(x + Math.cos(a * Math.PI / 4) * r * scale, y + Math.sin(a * Math.PI / 4) * r * scale); if (i >= 0) return i; }
    return -1;
  }
  const hgt = (i, x, y) => { void x; void y; return Math.min(4, topAt(i)); };
  function limits(o) { const all = home('all'); o.d = Math.max(sel >= 0 ? 20 : 85, Math.min(all.d, o.d)); const k = 1 - o.d / all.d; o.x = Math.max(-300 * k - 8, Math.min(300 * k + 8, o.x)); o.z = Math.max(all.z - 340 * k, Math.min(all.z + 340 * k, o.z)); if (k < .02) { o.x = all.x; o.z = all.z; } return o; }
  const zoomed = () => view.d < home('all').d * .93;
  function gestures() {
    const pts = new Map(); let g = null;
    const mid = () => { const a = [...pts.values()]; return a.length > 1 ? [(a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2, Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y)] : [a[0].x, a[0].y, 0]; };
    const begin = () => { const [x, y, d] = mid(); g = { x, y, d, view: { x: view.x, z: view.z, d: view.d }, from: ground(x, y), moved: g ? g.moved : false, n: pts.size }; };
    canvas.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); begin(); if (e.pointerType !== 'mouse' && (pts.size > 1 || zoomed())) canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) { if (e.pointerType === 'mouse') { const i = at(e.clientX, e.clientY); canvas.style.cursor = i >= 0 ? 'pointer' : zoomed() ? 'grab' : ''; if (i !== hover) { hover = i; onHover(i < 0 ? null : MAP.prefectures[i].code); wake(); } } return; }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); const [x, y, d] = mid();
      if (!g.moved && Math.hypot(x - g.x, y - g.y) < 6 && Math.abs(d - g.d) < 6) return;
      if (e.pointerType !== 'mouse' && pts.size < 2 && !zoomed() && !(free && free.d < home('all').d * .9)) return; // one finger scrolls the page
      if (!g.moved) { g.moved = true; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; }
      const r = canvas.getBoundingClientRect(), s = 2 * Math.tan(cam.fov * Math.PI / 360) / r.height, o = { ...g.view };
      if (g.d) o.d = g.view.d * g.d / d;
      o.x -= (x - g.x) * o.d * s; o.z -= (y - g.y) * o.d * s / Math.cos(TILT);
      free = limits(o); Object.assign(view, { x: free.x, z: free.z, d: free.d, vx: 0, vz: 0, vd: 0 }); wake();
    });
    const end = (e) => {
      if (!pts.delete(e.pointerId)) return; const was = g; canvas.style.cursor = '';
      if (pts.size) { begin(); g.moved = true; return; }
      if (e.type === 'pointerup' && !was.moved) { const i = at(e.clientX, e.clientY); if (i >= 0) onPick(MAP.prefectures[i].code, false); else if (sel >= 0) onPick(null, false); }
      g = null; canvas.style.touchAction = zoomed() ? 'none' : 'pan-y';
    };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerleave', () => { if (hover >= 0) { hover = -1; onHover(null); wake(); } });
    canvas.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); M3.zoom(Math.exp(e.deltaY * .01), e.clientX, e.clientY); }, { passive: false });
  }
  M3.zoom = (k, cx, cy) => {
    const a = aim(), o = { x: a.x, z: a.z, d: a.d * k };
    // The + button closes in on the chosen prefecture, never on the sea beside it.
    if (cx == null && k < 1 && sel >= 0 && ids[Math.round((o.z + 360) * ids.s) * ids.w + Math.round((o.x + 320) * ids.s)] !== sel + 1) { o.x += (mid[sel].x - 320 - o.x) * .5; o.z += (mid[sel].y - 360 - o.z) * .5; }
    // The first step leans to the capital: that is where most places are.
    const cap = cx == null && k < 1 && !free && shownDet && shownDet.names && shownDet.names.find((q) => q.b.classList.contains('n-k')); if (cap) { o.x += (cap.x - 320 - o.x) * .8; o.z += (cap.y - 360 - o.z) * .8; }
    if (cx != null) { const [gx, gy] = ground(cx, cy), f = 1 - k; o.x += (gx - 320 - o.x) * f; o.z += (gy - 360 - o.z) * f; }
    free = limits(o); canvas.style.touchAction = free.d < home('all').d * .93 ? 'none' : 'pan-y'; wake();
  };

  // ── For the page ────────────────────────────────────────────────────────────
  M3.start = () => {
    if (load || M3.failed) return load;
    let off = false; try { off = sessionStorage.getItem('jp3d-off') === '1' || /[?&]flat=1/.test(location.search); } catch {}
    if (off || !window.WebGL2RenderingContext) { M3.failed = true; return null; }
    load = files().then((f) => { build(f); f.sharp.then((i) => { const u = M3.U.tL, old = u.value; u.value = M3.tex(i, { anisotropy: old.anisotropy }); old.dispose(); wake(); }).catch(() => {}); M3.ready = true; intro = reduced() ? null : { t: 0 }; if (!intro) { view.relief = 1; view.tilt = TILT; } JP.render(); })
      .catch((e) => { console.warn('3D map off:', e.message); M3.failed = true; });
    return load;
  };
  M3.mount = (cbs) => { onPick = cbs.onPick; onHover = cbs.onHover || (() => {}); return host; };
  M3.show = () => { const r = host.getBoundingClientRect(); if (r.top < 56 || r.top > innerHeight * .5) requestAnimationFrame(() => host.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' })); };
  M3.reset = () => { free = null; canvas.style.touchAction = 'pan-y'; wake(); };
  M3.sync = ({ selected, activeRegion }) => {
    const s = selected ? INDEX[selected] : -1; if (s !== sel || activeRegion !== region) free = null;
    sel = s; region = activeRegion; words(); wantDet(sel);
    MAP.prefectures.forEach((p, i) => {
      const q = st[i], k = JP.store.prefStatus(p.code);
      if (q.kind === null) { q.kind = k; q.from = KIND[k]; q.ink = 1; }
      else if (q.kind !== k) { q.from = KIND[q.kind]; q.kind = k; if (reduced()) q.ink = 1; else if (!(k === 'visited' && M3.stamp(p.code))) q.ink = 0; }
      q.to = (k === 'visited' ? UP : REST) + (i === sel ? PICK - UP : 0); q.dimTo = i === sel ? 0 : region !== 'all' && region !== p.region ? 1 : sel >= 0 && i !== sel ? .34 : 0;
      if (reduced()) { q.lift = q.to; q.dim = q.dimTo; }
    });
    if (canvas) canvas.style.touchAction = aim().d < home('all').d * .93 ? 'none' : 'pan-y';
    if (reduced() && host.clientWidth) { const a = aim(); view.x = a.x; view.z = a.z; view.d = a.d; }
    requestAnimationFrame(() => { size(); wake(); });
  };
  M3.debug = { view, st, at: (x, y) => { const i = at(x, y); return i < 0 ? null : MAP.prefectures[i].code; }, screen: (code) => { const c = M3.U.uC.value[INDEX[code]], p = v3().set(c.x - 320, 3, c.y - 360).project(cam), r = canvas.getBoundingClientRect(); return [r.left + (p.x * .5 + .5) * r.width, r.top + (.5 - .5 * p.y) * r.height]; }, idle: () => !raf, det: () => ({ n: det.size, mix: sel >= 0 ? st[sel].mix || 0 : 0, names: shownDet && shownDet.names ? shownDet.names.filter((q) => q.on).map((q) => q.b.textContent) : [] }), free: (o) => { free = limits(o); wake(); } };
})();
