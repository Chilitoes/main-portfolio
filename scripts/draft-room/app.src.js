import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import LIB from './photos.json';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ramp = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width: 760px)').matches;
const V = '?v=20261222a';   // raise with every publish: the host caches files for up to a year
const src = (f, w) => `/images/${f}-${w}.webp`;
const titleOf = (f) => { const p = LIB.find((x) => x.f === f); return p ? (p.t === p.c ? p.c : `${p.t}`) : ''; };
$$('[data-count]').forEach((e) => { e.textContent = LIB.filter((p) => p.c === e.dataset.count).length; });

/* ───────── photo and country viewers: both grow out of where they were clicked ───────── */
const view = $('#view'), big = $('#big'), country = $('#country'), grid = $('#grid');
let paused = false, back = null, lastFocus = null, rectOf = null;
const fitRect = (a) => { const W = innerWidth, H = innerHeight, m = phone ? 0 : 56, b = phone ? 120 : 76; let w = W - m * 2, h = w / a; if (h > H - b * 2) { h = H - b * 2; w = h * a; } return { x: (W - w) / 2, y: (H - h) / 2, w, h }; };
const place = (r, from) => `translate(${r.x}px,${r.y}px) scale(${r.w / from.w},${r.h / from.h})`;
function openPhoto(f, a, getRect) {
  const to = fitRect(a), r = getRect() || { x: to.x + to.w * .3, y: to.y + to.h * .3, w: to.w * .4, h: to.h * .4 };
  rectOf = getRect; lastFocus = document.activeElement; view.hidden = false; view._a = a; view._to = to;
  Object.assign(big.style, { width: to.w + 'px', height: to.h + 'px' });
  big.src = src(f, 960); big.alt = titleOf(f); $('#cap').textContent = titleOf(f);
  const hi = new Image(); hi.src = src(f, 1920); hi.decode().then(() => { if (!view.hidden && big.src.includes(encodeURI(f.split('/')[1]))) big.src = hi.src; }).catch(() => {});
  big.animate([{ transform: place(r, to) }, { transform: place(to, to) }], { duration: reduce ? 1 : 700, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
  requestAnimationFrame(() => view.classList.add('in')); document.body.classList.add('lock'); $('.x', view).focus({ preventScroll: true });
  history.pushState({ v: 1 }, '');
}
function closePhoto() {
  if (view.hidden) return; const to = view._to, r = (rectOf && rectOf()) || to; view.classList.remove('in');
  const an = big.animate([{ transform: place(to, to) }, { transform: place(r, to) }], { duration: reduce ? 1 : 520, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
  an.onfinish = () => { view.hidden = true; if (country.hidden) { document.body.classList.remove('lock'); } lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
}
function openCountry(c, r) {
  back = r; $('#ctitle').textContent = c;
  grid.replaceChildren(...LIB.filter((p) => p.c === c).map((p) => {
    const b = document.createElement('button'), i = new Image(p.w, p.h); b.type = 'button'; i.loading = 'lazy'; i.src = src(p.f, 480); i.alt = p.t; b.append(i); b.setAttribute('aria-label', `Open photo: ${p.t}`);
    b.onclick = () => openPhoto(p.f, p.w / p.h, () => { const q = b.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; }); return b;
  }));
  country.hidden = false; country.scrollTop = 0; const cl = (q) => `inset(${q.y}px ${innerWidth - q.x - q.w}px ${innerHeight - q.y - q.h}px ${q.x}px)`;
  country._cl = cl; country.style.clipPath = cl(r); country.getBoundingClientRect(); requestAnimationFrame(() => { country.style.clipPath = 'inset(0px 0px 0px 0px)'; });
  document.body.classList.add('lock'); setTimeout(() => { paused = !country.hidden; }, 800); $('.x', country).focus({ preventScroll: true }); history.pushState({ c: 1 }, '');
}
function closeCountry() { if (country.hidden) return; paused = false; country.style.clipPath = country._cl(back); setTimeout(() => { country.hidden = true; document.body.classList.remove('lock'); }, reduce ? 0 : 700); }
addEventListener('popstate', () => { if (!view.hidden) closePhoto(); else closeCountry(); });
$$('.x').forEach((b) => { b.onclick = () => history.back(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && (!view.hidden || !country.hidden)) history.back(); });

const plain = () => { document.body.classList.add('plain', 'ready'); $('#simple').hidden = true; $$('.open').forEach((b) => { b.onclick = () => { const q = b.getBoundingClientRect(); openCountry(b.dataset.country, { x: q.left, y: q.top, w: q.width, h: q.height }); }; }); };
let stop = false;
if (reduce || new URLSearchParams(location.search).has('simple')) plain(); else start().catch((e) => { console.error(e); stop = true; plain(); });

/* ───────── the camera room: Blender baked its light once per photograph, the page blends those bakes.
   Rules: the camera only moves straight back or straight in, never turns, and stands still while photos change. ───────── */
async function start() {
  const canvas = $('#gl'), R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.setClearColor('#050505');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(47, 1, .05, 40), ani = Math.min(8, R.capabilities.getMaxAnisotropy());
  const D = 11, PW = 5.625, PH = 3.75, PZ = 2.42, big_ = phone ? 960 : 1920;
  const WALL = ['Japan/IMG_5583', 'Japan/DSC_0516', 'Japan/IMG_0393', 'Japan/IMG_6090', 'China/IMG_6010', 'China/IMG_3228', 'China/IMG_8661', 'Taiwan/DSCF4224', 'Taiwan/DSCF3903', 'Taiwan/DSCF4191'], N = WALL.length;
  const PAGES = ['Japan/IMG_2564', 'Japan/IMG_0496'], names = ['floor', 'wall', 'desk', 'shelf'];

  // ── loading: the page opens with the first photo, the rest follow in order
  let done = 0, all = 0, moved = performance.now(); const tick = (p) => { all++; return p.then((v) => { done++; moved = performance.now(); $('#pct').textContent = Math.round(done / all * 100); return v; }); };
  const image = (u, o) => fetch(u, { signal: AbortSignal.timeout(20000) }).then((r) => { if (!r.ok) throw new Error('missing ' + u); return r.blob(); }).then((b) => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', ...o }));
  const tex = (i, o = {}) => { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.generateMipmaps = !o.data; t.minFilter = o.data ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; if (o.tile) t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.anisotropy = o.data ? 1 : ani; t.needsUpdate = true; return t; };
  const canv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return tex(c); };
  const light = (k) => image(`l${k}.webp${V}`, phone ? { resizeWidth: 1024, resizeHeight: 1024, resizeQuality: 'high' } : {}).then((i) => tex(i, { data: true }));
  // draw each new picture once off screen, so its first appearance does not cost a frame
  const wq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ toneMapped: false })), ws = new THREE.Scene(), wc = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1), wt = new THREE.WebGLRenderTarget(8, 8); ws.add(wq); const warm = (t) => { R.initTexture(t); wq.material.map = t; wq.material.needsUpdate = true; R.setRenderTarget(wt); R.render(ws, wc); R.setRenderTarget(null); };
  const L = [], photos = [], pads = []; let have = 0;
  const loadPhoto = (k) => Promise.all([light(k), image(src(WALL[k], 960))]).then(([l, i]) => { L[k] = l; photos[k] = tex(i); pads[k] = canv(512, 512, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.drawImage(i, 128, 128, 256, 256); }); [l, photos[k], pads[k]].forEach(warm); });
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); let watch; const stalled = new Promise((_, no) => { watch = setInterval(() => { if (performance.now() - moved > 20000) no(new Error('loading stalled')); }, 1000); });
  const [gltf, LP, texs, pages] = await Promise.race([stalled, Promise.all([tick(loader.loadAsync('room.glb' + V)), tick(light(N)), Promise.all(names.map((n) => tick(image(`tex/${n}.webp${V}`)))), Promise.all(PAGES.map((f) => tick(image(src(f, 480))))), tick(loadPhoto(0)), tick(loadPhoto(1))])]).finally(() => clearInterval(watch)); have = 1;
  const T_ = Object.fromEntries(names.map((n, i) => [n, tex(texs[i], { tile: i < 3 })]));
  const pageT = pages.map((i, k) => canv(512, 380, (x) => { x.fillStyle = '#f1ece2'; x.fillRect(0, 0, 512, 380); x.drawImage(i, 51, 53, 410, 273); const g = x.createLinearGradient(k ? 0 : 512, 0, k ? 75 : 437, 0); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 512, 380); }));

  // ── one shader for the whole room
  const v = (value) => ({ value }), U = { A: v(photos[0]), B: v(photos[1]), PA: v(pads[0]), PB: v(pads[1]), LA: v(L[0]), LB: v(L[1]), LP: v(LP), m: v(0), wl: v(.7), bA: v(0), bB: v(0) };
  const COMMON = `uniform sampler2D PA,PB,LA,LB,LP; uniform float m,wl; const vec3 PC=vec3(0.,${PZ},${-D + .02}); const vec2 PS=vec2(${PW},${PH});
    vec3 dec(vec3 v){ return v*v*v*8.; } vec3 pad(vec2 u,float l){ u=.5+(vec2(u.x,1.-u.y)-.5)*.5; return mix(textureLod(PA,u,l).rgb,textureLod(PB,u,l).rgb,m); }`;
  const room = (o) => new THREE.ShaderMaterial({
    uniforms: { ...U, map: v(o.map || null), tint: v(new THREE.Color(...(o.tint || [1, 1, 1]))), sc: v(new THREE.Vector2(...(o.sc || [1, 1]))) }, defines: { ...(o.map && { MAP: 1 }), ...(o.gloss && { GLOSS: o.gloss.toFixed(3), ROUGH: o.rough.toFixed(3) }) },
    vertexShader: 'attribute vec2 uv1; varying vec3 vP,vN; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `${COMMON} uniform sampler2D map; uniform vec3 tint; uniform vec2 sc; varying vec3 vP,vN; varying vec2 vU,vL;
    void main(){ vec3 al=tint;
      #ifdef MAP
      vec3 tx=texture2D(map,vU*sc).rgb; al*=tx;
      #endif
      vec3 c=al*(mix(dec(texture2D(LA,vL).rgb),dec(texture2D(LB,vL).rgb),m)+wl*dec(texture2D(LP,vL).rgb));
      #ifdef GLOSS
      { vec3 V=normalize(vP-cameraPosition),N=normalize(vN); float g=1.;
        #ifdef MAP
        g=.55+1.6*smoothstep(.02,.22,dot(tx,vec3(.33)));
        #endif
        vec3 Q=reflect(V,N); if(Q.z<-.03){ float t=(PC.z-vP.z)/Q.z; vec3 h=vP+Q*t; vec2 u=(h.xy-PC.xy)/PS+.5; float s=t*ROUGH, l=clamp(log2(s*115.),0.,7.); vec3 r=vec3(0.); for(int i=-3;i<=3;i++){ float k=float(i)/3.; r+=pad(u+vec2(0.,k*s*1.5),l)*(1.-.75*k*k); } r/=4.67;
          float f=.05+.95*pow(1.-clamp(-dot(V,N),0.,1.),5.); c+=r*f*g*GLOSS; } }
      #endif
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const MAT = {
    floor: room({ map: T_.floor, sc: [.42, .42], tint: [1.5, 1.45, 1.4], gloss: 6.5, rough: .017 }), wall: room({ map: T_.wall, sc: [.55, .55], tint: [1.6, 1.6, 1.6], gloss: .8, rough: .10 }), rib: room({ tint: [.05, .047, .045], gloss: 1.5, rough: .06 }),
    desk: room({ map: T_.desk, sc: [.6, .9], tint: [1.25, 1.2, 1.15], gloss: 1.1, rough: .05 }), dark: room({ tint: [.02, .02, .021], gloss: .8, rough: .08 }), shelf: room({ map: T_.shelf, tint: [1.5, 1.42, 1.35] }), paper: room({ tint: [.6, .57, .52] }),
    pagel: room({ map: pageT[0], tint: [1.1, 1.08, 1.04], gloss: .5, rough: .06 }), pager: room({ map: pageT[1], tint: [1.1, 1.08, 1.04], gloss: .5, rough: .06 }), leather: room({ tint: [.03, .022, .018], gloss: .6, rough: .1 }), cloth1: room({ tint: [.16, .19, .24] }), cloth2: room({ tint: [.24, .15, .09] }),
  };
  const parts = {}; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) { const n = o.material.name; o.material = MAT[n] || MAT.dark; parts[n] = o; } }); scene.add(gltf.scene);

  // ── the photograph on the wall, and its soft glow around the edge
  const photoM = new THREE.ShaderMaterial({ uniforms: U, toneMapped: false, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform sampler2D A,B; uniform float m,bA,bB; varying vec2 vU;
    vec3 foc(sampler2D t,vec2 u,float b){ if(b<.0008) return texture2D(t,u).rgb; vec3 s=vec3(0.); float l=max(0.,log2(b*float(textureSize(t,0).x)*.42)); for(int i=0;i<28;i++){ float r=sqrt((float(i)+.5)/28.),a=float(i)*2.39996; s+=textureLod(t,u+vec2(cos(a),sin(a)*1.5)*r*b,l).rgb; } return s/28.; }
    void main(){ gl_FragColor=vec4(mix(foc(A,vU,bA),foc(B,vU,bB),m),1.);\n#include <colorspace_fragment>\n}` });
  const wallP = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), photoM); wallP.position.set(0, PZ, -D + .02); scene.add(wallP);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(PW * 1.9, PH * 1.9), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: U, vertexShader: 'varying vec2 vU; void main(){ vU=.5+(uv-.5)*1.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `${COMMON} varying vec2 vU; void main(){ vec2 d=max(abs(vU-.5)-.5,0.); float o=step(1e-6,d.x+d.y); vec3 c=pad(vU,4.5)*.5+pad(vU,5.8)*.5; vec2 e=smoothstep(.95,.6,abs(vU-.5)); gl_FragColor=vec4(pow(c,vec3(.6))*.20*o*e.x*e.y,1.); }` })); halo.position.set(0, PZ, -D + .10); scene.add(halo);

  // ── the camera: [T, distance along the room, height, field of view]. No turning anywhere.
  let W, H, asp, ratio = 1, S = [], KEYS = [];
  const spline = (K) => (t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = u * u * u * (u * (u * 6 - 15) + 10); return a.map((x, c) => mix(x, b[c], e)); };
  const layout = () => {
    W = innerWidth; H = innerHeight; asp = W / H; R.setPixelRatio(ratio); R.setSize(W, H, false);
    const f = asp < 1 ? 58 : 47, th = Math.tan(f * Math.PI / 360), full = D - Math.min(PH / 1.1, PW / 1.1 / asp) / (2 * th), need = Math.max(6.9, PW * 1.05 / (2 * th * asp)), hold = Math.max(.35, D - need), hf = need > D - .37 ? 2 * Math.atan(PW * 1.05 / (2 * asp * (D - .37))) * 180 / Math.PI : f, hz = asp < 1 ? 1.75 : 2.15, rf = asp < 1 ? 66 : 54;
    KEYS = spline([[0, full, PZ, f], [.68, full, PZ, f], [1.14, .35, asp < 1 ? 1.75 : 2.1, rf], [1.5, .35, asp < 1 ? 1.75 : 2.1, rf], [1.92, hold, hz, hf], [5.14, hold, hz, hf], [5.64, full, PZ, f], [6, full, PZ, f]]);
    S = $$('main section').map((e) => { e.style.height = e.dataset.h + 'vh'; return { e, cap: $('.cap', e) }; }); S.forEach((s) => { s.y = s.e.offsetTop; s.h = s.e.offsetHeight; });
  };
  const RAT = [Math.min(devicePixelRatio || 1, phone ? 2 : 1.75), 1.4, 1.15, .95].filter((x, i, a) => !i || x < a[0]); let qi = 0, slow = 0; ratio = RAT[0]; layout();
  const quality = (dt) => { slow = clamp(slow + (dt > 21 ? dt / 16 : -1.2), 0, 200); if (slow > 90 && qi < RAT.length - 1) { ratio = RAT[++qi]; slow = 0; layout(); } };
  addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H) > 120) layout(); });
  const tOf = (y) => { const n = S.length - 1; for (let i = n; i >= 0; i--) if (y >= S[i].y) return i + clamp((y - S[i].y) / (i === n ? Math.max(1, S[i].h - H) : S[i].h)); return 0; };
  const yOf = (t) => { const i = Math.min(S.length - 1, Math.floor(t)); return S[i].y + (t - i) * (i === S.length - 1 ? S[i].h - H : S[i].h); };

  // photo changes: a plain cross-fade in place, each after the camera has stopped
  let T = 0; const FADE = .11, AT = [1.95, 2.34, 2.67, 3, 3.34, 3.67, 4, 4.34, 4.67, 5], BLUR = .045, phase = (T) => AT.reduce((s, c) => s + clamp((T - c) / FADE), 0), shown = () => { const k = Math.round(Math.min(phase(T), have === N - 1 ? N : have)); return k % N; };
  function setShot(T) {
    let p = phase(T); if (have < N - 1) p = p > N - 1 ? 0 : Math.min(p, have); const i = Math.min(N - 1, Math.floor(p)), j = (i + 1) % N, b = photos[j] ? j : i, f = p - i;
    U.A.value = photos[i]; U.B.value = photos[b]; U.PA.value = pads[i]; U.PB.value = pads[b]; U.LA.value = L[i]; U.LB.value = L[b]; U.m.value = f * f * (3 - 2 * f);
    U.bA.value = T < 1 ? BLUR * (1 - ramp(.14, .60, T)) : 0; U.bB.value = T > 5 ? BLUR * ramp(5.5, 5.86, T) : 0; if (T > 5 && have < N - 1) U.bA.value = U.bB.value;
    const k = KEYS(T); cam.position.set(0, k[2], -k[1]); cam.rotation.set(0, 0, 0); cam.fov = k[3]; cam.aspect = asp; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.render(scene, cam);
  }

  // ── what a click hits: the photo on the wall, or a photo in the open album
  const ray = new THREE.Raycaster(), v3 = new THREE.Vector3(), corners = () => { const a = v3.set(-PW / 2, PH / 2, 0).applyMatrix4(wallP.matrixWorld).project(cam).clone(), b = v3.set(PW / 2, -PH / 2, 0).applyMatrix4(wallP.matrixWorld).project(cam), x = (a.x + 1) / 2 * W, y = (1 - a.y) / 2 * H; return { x, y, w: (b.x + 1) / 2 * W - x, h: (1 - b.y) / 2 * H - y }; };
  const targets = [wallP, ...Object.values(parts)];
  function hit(x, y) {
    ray.setFromCamera(v3.set(x, y, 0), cam); const h = ray.intersectObjects(targets, false)[0]; if (!h) return null; const o = h.object; if (o === wallP) return { f: WALL[shown()], a: 1.5, rect: corners };
    for (const [n, i] of [['pagel', 0], ['pager', 1]]) if (o === parts[n]) { const c = h.point.clone().project(cam), X = (c.x + 1) / 2 * W, Y = (1 - c.y) / 2 * H; return { f: PAGES[i], a: 1.5, rect: () => ({ x: X - 90, y: Y - 60, w: 180, h: 120 }) }; } return null;
  }
  const mouse = new THREE.Vector2(); let hasMouse = false, down = null; addEventListener('pointermove', (e) => { mouse.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); hasMouse = e.pointerType === 'mouse'; }, { passive: true });
  addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  addEventListener('click', (e) => { if (e.target.closest('a,button,#view,#country') || stop || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const h = hit(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); if (h) { halt(); openPhoto(h.f, h.a, h.rect); } });
  $$('button.open').forEach((b) => { b.onclick = () => { halt(); const q = b.getBoundingClientRect(); openCountry(b.dataset.country, { x: q.left, y: q.top, w: q.width, h: q.height }); }; });

  // ── menu, and Play: the page scrolls itself until you touch it
  const STOP = { top: 0, japan: 2.2, china: 3.2, taiwan: 4.2, end: 6 }, links = $$('nav a'), play = $('#play'); let auto = false, ay = 0;
  const halt = () => { if (!auto) return; auto = false; play.textContent = 'Play'; };
  play.onclick = () => { if (auto) return halt(); auto = true; play.textContent = 'Pause'; ay = scrollY; if (tOf(ay) > 5.95) { scrollTo(0, 0); T = 0; ay = 0; } };
  for (const n of ['wheel', 'touchstart']) addEventListener(n, halt, { passive: true }); addEventListener('keydown', (e) => { if (/Arrow|Page|Home|End/.test(e.key)) halt(); });
  const jump = (t) => { halt(); $('#veil').classList.add('on'); setTimeout(() => { scrollTo(0, yOf(t)); T = t; $('#veil').classList.remove('on'); }, 260); };
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const k = a.hash.slice(1); if (document.body.classList.contains('plain') || !(k in STOP)) return; e.preventDefault(); if (a.classList.contains('loop')) { halt(); scrollTo(0, 0); T = 0; } else jump(STOP[k]); }));
  function captions(T) {
    S.forEach((s, i) => { const a = +(s.cap.dataset.in || 0), b = +(s.cap.dataset.out || 1), f = T - i, w = .06, o = Math.min(a <= 0 ? (f >= -.02 ? 1 : 0) : ramp(a, a + w, f), 1 - ramp(b - w, b, f)); if (s.o !== o) { s.o = o; s.cap.style.opacity = o; s.cap.classList.toggle('live', o > .02); } });
    const cur = T < 2 ? '' : T < 3 ? '#japan' : T < 4 ? '#china' : T < 5 ? '#taiwan' : T > 5.7 ? '#end' : ''; links.forEach((l) => l.classList.toggle('on', l.hash === cur));
  }

  [LP, ...pageT, ...Object.values(T_)].forEach((t) => R.initTexture(t)); T = tOf(scrollY); setShot(0); setShot(T);
  let prev = performance.now(), t0 = prev, hot = false, fr = 0;
  const dbg = window.__shot = { get T() { return T; }, yOf, go: (t) => { scrollTo(0, yOf(t)); T = t; }, info: () => ({ T, ratio, qi, ms: dbg.ms, calls: R.info.render.calls, tri: R.info.render.triangles, have }), hit, wall: corners, cam: () => [...cam.position.toArray(), cam.rotation.x, cam.rotation.y, cam.rotation.z, cam.fov], shown, ms: 0 };
  function frame(now) {
    if (stop) { R.dispose(); return; } requestAnimationFrame(frame); if (paused || document.hidden) { prev = now; return; }
    const dt = Math.min(120, now - prev); prev = now; dbg.ms = mix(dbg.ms, dt, .05); if (now - t0 > 4000) quality(dt);
    if (auto && view.hidden && country.hidden) { ay += dt / 1000 * H * .55; scrollTo(0, ay); if (tOf(ay) >= 6) halt(); }
    const want = tOf(scrollY); T += (want - T) * (1 - Math.exp(-dt / 110)); if (Math.abs(want - T) < .0002) T = want;
    if (hasMouse && view.hidden && country.hidden && ++fr % 5 === 0) { const h = !!hit(mouse.x, mouse.y); if (h !== hot) { hot = h; document.documentElement.style.cursor = h ? 'pointer' : ''; } }
    setShot(T); captions(T);
  }
  document.body.classList.add('ready'); t0 = prev = performance.now(); requestAnimationFrame(frame);
  // the other photos in page order, then the sharp versions
  const retry = (f) => f().catch(() => new Promise((r) => setTimeout(r, 1500)).then(f));
  for (let k = 2; k < N; k += 2) { await Promise.all([k, k + 1].filter((q) => q < N).map((q) => retry(() => loadPhoto(q)))); have = Math.min(N - 1, k + 1); }
  if (big_ > 960) for (let k = 0; k < N; k++) await image(src(WALL[k], big_)).then((i) => { const t = tex(i), o = photos[k]; warm(t); photos[k] = t; setTimeout(() => o.dispose(), 200); }).catch(() => {});
  dbg.loaded = true;
}
$('#simple').onclick = () => { stop = true; plain(); scrollTo(0, 0); };
