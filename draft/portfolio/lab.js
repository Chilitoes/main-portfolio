/*
 * The open homelab: a server that opens up while you scroll, each part beside the skill it stands for.
 * Shapes and light come from Blender (scripts/server-3d); nothing is lit or shadowed live, and a frame is drawn
 * only when the scroll position changed. No WebGL 2, reduced motion or a missing file: the same text as a plain
 * card with a picture.
 */
(() => {
  const V = '1', lab = document.getElementById('lab'); if (!lab) return;
  const pin = lab.querySelector('.lab-pin'), steps = [...lab.querySelectorAll('.lab-step')], N = steps.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !window.WebGL2RenderingContext || typeof DecompressionStream === 'undefined' || !('IntersectionObserver' in window)) return;
  lab.classList.add('on'); lab.style.setProperty('--n', N - 1);
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), part = (t, a, b) => clamp((t - a) / (b - a)), soft = (x) => x * x * x * (x * (x * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  // Where the camera is at each step: looks at x, y, z (cm), from which side, how high, how far.
  const VIEW = [[0, 20, 0, -34, 10, 122], [-1, 20.5, 0, -62, 9, 112], [-13, 29, -1, -50, 13, 80], [-15, 23.5, 0, -58, 7, 82], [-13, 26.5, 1, -60, 9, 74], [-5, 22.5, 4, -54, 9, 82], [0, 20, 0, -30, 13, 124]];
  const OUT = [[], ['panel'], ['panel', 'cooler'], ['panel', 'gpu'], ['panel', 'ram', 'ssd'], ['panel', 'hdd'], []], MOVERS = ['cooler', 'gpu', 'ram', 'ssd', 'hdd'];
  let T, S = null, at = null, raf = 0, last = 0, seen = false, box = { w: 0, h: 0 }, rest = false;

  const want = () => { const r = lab.getBoundingClientRect(), room = r.height - pin.offsetHeight; return clamp((pin.offsetTop) / Math.max(1, room)) * (N - 1); };

  // ---------- loading ----------
  const url = (f) => new URL(`lab/${f}?v=${V}`, document.baseURI).href;
  const picture = async (f) => { const i = new Image(); i.src = url(f); await i.decode(); return i; };
  const library = () => new Promise((ok, no) => { if (window.THREE) return ok(); const s = document.createElement('script'); s.src = '/lib/three.min.js?v=159'; s.onload = ok; s.onerror = no; document.head.append(s); });

  const VERT = `
    in vec2 uvw, uvl; in float m; out vec2 vW, vL; out vec3 vN, vP, vQ; flat out int vM;
    void main() { vW = uvw; vL = uvl; vM = int(m + .5); vQ = position; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`;
  // The materials of scripts/server-3d/server.py, in the same order: colour, roughness, metal.
  const SPEC = [[.60, .595, .58, .50, 0], [.020, .020, .022, .38, 0], [.020, .024, .030, .34, 0], [.78, .78, .77, .28, 1], [.90, .80, .72, .16, 1], [.74, .74, .74, .34, 1], [1, .77, .38, .24, 1], [.075, .078, .085, .36, 1], [.74, .74, .72, .45, 0], [.60, .595, .58, .50, 0], [.9, .95, 1, .3, 0], [.022, .022, .024, .46, 0], [.50, .50, .50, .46, 1], [.060, .062, .066, .32, 0], [.52, .525, .535, .34, 1], [.72, .715, .70, .42, 0]];
  const FRAG = `
    precision highp float; precision highp int;
    in vec2 vW, vL; in vec3 vN, vP, vQ; flat in int vM; out vec4 o;
    uniform sampler2D tA, tB, tS, tP, tT; uniform vec4 uOut[5]; uniform vec3 uCam, uC[16]; uniform vec2 uR[16]; uniform float uMix, uAlpha, uOn;   // tA light in the case, tB light in the open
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
      vec3 f0 = mix(vec3(.04), a, metal), x = a * (1. - metal) * (l + .012);
      vec3 r = reflect(-v, n); float nv = max(dot(n, v), 0.);
      vec4 e = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float g = min(e.x * e.x, exp2(-9.28 * nv)) * e.x + e.y; vec2 ab = vec2(-1.04, 1.04) * g + e.zw;
      x += (studio(r, rough) + .022) * (f0 * ab.x + ab.y) * open;
      if (vM == 10) x = vec3(.75, .88, 1.) * 1.5 * uOn;
      x *= 1.12; float t = max(x.r, max(x.g, x.b)), u = t < .55 ? t : .55 + .45 * (1. - exp(-(t - .55) * 1.5)); x = mix(x * u / max(t, 1e-4), min(x, vec3(1.)), .15);
      o = vec4(toS(x) * uAlpha, uAlpha);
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
    const all = { tS: { value: tex(studio, false, flat) }, tP: { value: tex(traces(), false, { anisotropy: 8, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }) }, tT: { value: tex(labels(), true) }, uCam: { value: new T.Vector3() }, uOn: { value: 1 }, uOut: { value: MOVERS.map((n) => new T.Vector4(...head.pivot[n], 0)) }, uC: { value: SPEC.map((s) => new T.Vector3(...s)) }, uR: { value: SPEC.map((s) => new T.Vector2(s[3], s[4])) } };
    const C = [tex(c0), tex(c1)], M = [tex(m0), tex(m1)], scene = new T.Scene(), node = {};
    for (const name of Object.keys(geo)) {
      const mover = MOVERS.includes(name), [a, b] = mover ? M : C, m = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...all, tA: { value: a }, tB: { value: b }, uMix: { value: mover ? 0 : name === 'panel' ? 0 : -1 }, uAlpha: { value: 1 } } });
      if (name === 'panel') { m.transparent = true; m.premultipliedAlpha = true; }
      const mesh = node[name] = new T.Mesh(geo[name], m); mesh.frustumCulled = false; mesh.rotation.order = 'YXZ'; const p = head.pivot[name]; if (name !== 'case') { geo[name].translate(-p[0], -p[1], -p[2]); mesh.position.set(...p); } if (name === 'panel') mesh.renderOrder = 5; scene.add(mesh);
    }
    const ground = new T.Mesh(new T.PlaneGeometry(180, 180), new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { t: { value: tex(floor) } }, vertexShader: 'varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 q; void main() { vec3 l = texture2D(t, q).rgb; l *= l * 2.; float d = length(q - .5) * 2., a = smoothstep(.86, .22, d); vec3 c = pow(l * .034, vec3(1. / 2.2)); gl_FragColor = vec4(c * a, a); }' }));
    ground.rotation.x = -Math.PI / 2; ground.renderOrder = -1; scene.add(ground);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); plain(); });
    const cam = new T.PerspectiveCamera(); cam.matrixAutoUpdate = cam.matrixWorldAutoUpdate = false;
    pin.prepend(canvas); S = { r, scene, cam, canvas, node, all, head }; measure();
    if (r.compileAsync) await r.compileAsync(scene, cam); at = null; wake(); requestAnimationFrame(() => lab.classList.add('ready'));
  }
  function plain() { S = null; cancelAnimationFrame(raf); raf = 0; lab.classList.remove('on', 'ready'); const c = pin.querySelector('canvas'); if (c) c.remove(); steps.forEach((s) => { s.style.cssText = ''; s.inert = false; }); }

  // ---------- drawing ----------
  function measure() { box = { w: pin.clientWidth, h: pin.clientHeight, side: pin.clientWidth > 860 || pin.clientWidth > pin.clientHeight * 1.4 }; if (S) { S.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); S.r.setSize(box.w, box.h, false); } }
  function words(u) { steps.forEach((el, i) => { const d = u - i, o = soft(clamp(1 - (Math.abs(d) - 0.24) / 0.2)); if (el.o === o && el.d === d) return; el.o = o; el.d = d; el.style.opacity = o; el.style.visibility = o ? 'visible' : 'hidden'; el.style.transform = `translate3d(0,${(-clamp(d, -0.5, 0.5) * 60).toFixed(1)}px,0)`; }); }
  function draw(u) {
    const i = Math.min(N - 2, Math.floor(u)), f = u - i, g = soft(part(f, 0.14, 0.86)), A = VIEW[i], B = VIEW[i + 1], q = A.map((a, k) => mix(a, B[k], g)), { node, head, cam, all } = S;
    const leave = 1 - soft(part(f, 0.12, 0.6)), come = soft(part(f, 0.4, 0.9)), p = (n) => { const a = OUT[i].includes(n), b = OUT[i + 1].includes(n); return a && b ? 1 : a ? leave : b ? come : 0; };
    MOVERS.forEach((n, k) => { const t = p(n), [mv, r] = head.go[n], o = head.pivot[n], x = part(t, 0, 0.8), y = part(t, 0.28, 1), m = node[n]; m.position.set(o[0] + mv[0] * x, o[1] + mv[1] * y, o[2] + mv[2] * y); m.rotation.set(...r.map((d) => d * y * Math.PI / 180), 'YXZ'); m.material.uniforms.uMix.value = t; all.uOut.value[k].w = t; });
    const t = i === 0 ? soft(part(f, 0.06, 0.8)) : i === N - 2 ? 1 - soft(part(f, 0.3, 0.95)) : 1, o = head.pivot.panel; node.panel.position.set(o[0] - 5 * part(t, 0, 0.22), o[1], o[2] - 64 * part(t, 0.1, 1)); node.panel.material.uniforms.uAlpha.value = 1 - part(t, 0.5, 0.9); node.panel.visible = t < 0.9;
    // The camera; the picture is set to the right of the text, or above it on a phone.
    const az = q[3] * Math.PI / 180, el = q[4] * Math.PI / 180, D = q[5], ce = Math.cos(el), { w, h, side } = box, aw = side ? w * 0.6 : w, ah = side ? h : h * 0.54, F = Math.min(aw, ah * (side ? 1 : 1.04)) / 0.5, cx = side ? w - aw / 2 - w * 0.015 : w / 2, cy = side ? h * 0.51 : ah * 0.53;
    const eye = all.uCam.value.set(q[0] + Math.sin(az) * ce * D, q[1] + Math.sin(el) * D, q[2] + Math.cos(az) * ce * D); cam.matrixWorld.lookAt(eye, new T.Vector3(q[0], q[1], q[2]), new T.Vector3(0, 1, 0)).setPosition(eye); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    const n = 10, far = 420; cam.projectionMatrix.set(2 * F / w, 0, 1 - 2 * cx / w, 0, 0, 2 * F / h, 2 * cy / h - 1, 0, 0, 0, -(far + n) / (far - n), -2 * far * n / (far - n), 0, 0, -1, 0); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    S.r.render(S.scene, cam);
  }
  function frame(now) {
    raf = 0; const to = want(), dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now; if (at == null) at = to; else at += (to - at) * (1 - Math.exp(-dt * 8.5)); if (Math.abs(to - at) < 0.0006) at = to;
    words(at); if (S) draw(at); if (at !== to && seen) raf = requestAnimationFrame(frame); else last = 0;
  }
  const wake = () => { if (!raf && seen && !rest) raf = requestAnimationFrame(frame); };

  addEventListener('scroll', wake, { passive: true });
  let size = ''; addEventListener('resize', () => { const k = `${pin.clientWidth}x${pin.clientHeight}`; if (k === size) return; size = k; measure(); at = null; wake(); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { at = null; wake(); } }).observe(lab);
  const near = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; near.disconnect(); load().catch((err) => { console.warn('server scene:', err.message); plain(); }); }, { rootMargin: '900px 0px' }); near.observe(lab);
  calm.addEventListener('change', () => { if (calm.matches) plain(); });
  measure(); words(0);
  window.__lab = { at(u) { rest = u != null; if (!rest) return wake(); cancelAnimationFrame(raf); raf = 0; at = u; words(u); if (S) draw(u); }, get ready() { return !!S && lab.classList.contains('ready'); }, get pos() { return at; }, info: () => S && S.r.info.render };   // for tests and pictures
})();
