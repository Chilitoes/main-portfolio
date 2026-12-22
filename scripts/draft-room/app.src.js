import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { makeCamera } from './cam.js';
import LIB from './photos.json';
import NOTES from './notes.json';   // what the photographs were taken with (from the original files), and where
import { makeCity } from './city.js';
import { makeBook } from './book.js';
import { makeGear, readGear } from './gear.js';
import { makeThings, SLIDES, LIGHTS } from './things.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ramp = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width: 760px)').matches;
const V = '?v=20261222m', RT = '/room/', PAGES_ = '/simple/';   // raise with every publish: the host caches files for up to a year
const src = (f, w) => `/images/${f}-${w}.webp`;
const titleOf = (f) => { const p = LIB.find((x) => x.f === f); return p ? (p.t === p.c ? p.c : `${p.t}`) : ''; };
/* ───────── the photo viewer grows out of where it was clicked ───────── */
const view = $('#view'), big = $('#big'), intro = window.__intro;
let lastFocus = null, rectOf = null;
const fitRect = (a) => { const W = innerWidth, H = innerHeight, m = phone ? 0 : 56, b = phone ? 120 : 76; let w = W - m * 2, h = w / a; if (h > H - b * 2) { h = H - b * 2; w = h * a; } return { x: (W - w) / 2, y: (H - h) / 2, w, h }; };
const place = (r, from) => `translate(${r.x}px,${r.y}px) scale(${r.w / from.w},${r.h / from.h})`;
function openPhoto(f, a, getRect) {
  const to = fitRect(a), r = getRect() || { x: to.x + to.w * .3, y: to.y + to.h * .3, w: to.w * .4, h: to.h * .4 };
  rectOf = getRect; lastFocus = document.activeElement; view.hidden = false; view._a = a; view._to = to;
  Object.assign(big.style, { width: to.w + 'px', height: to.h + 'px' });
  big.src = src(f, 960); const n = NOTES.find((x) => x.f === f); big.alt = n ? n.t : titleOf(f); $('#cap').textContent = n ? `${n.t}, ${n.d}. ${n.c}, ${n.s.join(', ')}` : titleOf(f);
  const hi = new Image(); hi.src = src(f, 1920); hi.decode().then(() => { if (!view.hidden && big.src.includes(encodeURI(f.split('/')[1]))) big.src = hi.src; }).catch(() => {});
  big.animate([{ transform: place(r, to) }, { transform: place(to, to) }], { duration: reduce ? 1 : 700, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
  requestAnimationFrame(() => view.classList.add('in')); document.body.classList.add('lock'); $('.x', view).focus({ preventScroll: true });
  history.pushState({ v: 1 }, '');
}
function closePhoto() {
  if (view.hidden) return; const to = view._to, r = (rectOf && rectOf()) || to; view.classList.remove('in');
  const an = big.animate([{ transform: place(to, to) }, { transform: place(r, to) }], { duration: reduce ? 1 : 520, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
  an.onfinish = () => { view.hidden = true; document.body.classList.remove('lock'); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
}
const rectIn = (b) => { const q = b.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; };
addEventListener('popstate', () => { if (!view.hidden) closePhoto(); });
$('.x').onclick = () => history.back();
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !view.hidden) history.back(); });

/* ───────── the other pages stay as they are: links leave through the closing lens, like on the site ───────── */
// the flight ends in SPOT; the album holds four more (BOOK: left, right, back of the page that turns, the page below it); then one photograph for each country on the wall (BAKED: its light file). BACK: the wall behind you, seen only when you look around
const SPOT = 'Japan/IMG_5583', BOOK = ['China/IMG_3228', 'China/IMG_8661', 'Japan/IMG_0393', 'Japan/IMG_6090'], WALL = ['Japan/DSC_0516', 'China/IMG_6010', 'Taiwan/DSCF4224'], BAKED = LIGHTS, BACK = ['Taiwan/DSCF4191', 'Japan/IMG_5583', 'Taiwan/DSCF3903'], note = (f) => NOTES.find((n) => n.f === f), ROOM = WALL.map(note);
const KEEP = 'room-at'; let place_ = () => 0; const leave = (href) => { try { sessionStorage[KEEP] = place_(); } catch {} location.assign(href); };
const own = (e) => e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
$$('a[data-page]').forEach((a) => a.addEventListener('click', (e) => { if (own(e)) return; e.preventDefault(); intro.close(() => leave(a.href)); }));
const exif = (e, n) => { e.replaceChildren(...[n.d, n.c, n.l].map((t) => { const p = document.createElement('p'); p.textContent = t; return p; }), (() => { const u = document.createElement('ul'); u.append(...n.s.map((t) => { const l = document.createElement('li'); l.textContent = t; return l; })); return u; })()); };
$$('.exif[data-of]').forEach((e) => exif(e, note(SPOT)));
const menu = $('#menu'), sheet = (on) => { document.body.classList.toggle('menu', on); menu.setAttribute('aria-expanded', on); menu.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); };
menu.onclick = () => sheet(!document.body.classList.contains('menu')); $$('#nav a').forEach((a) => a.addEventListener('click', () => sheet(false))); addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { sheet(false); menu.focus(); } });
const plain = () => { // a still page: the photographs of the wall with their details, then the three links
  document.body.classList.add('plain', 'ready'); intro.reset(); $('#label').remove();
  [note(SPOT), ...ROOM].forEach((n, i) => { const g = document.createElement('figure'), m = new Image(), c = document.createElement('figcaption'), h = document.createElement('h2'), p = document.createElement('p'), x = document.createElement('div'); m.src = src(n.f, 960); m.alt = n.t; m.width = 960; m.height = 640; m.loading = i ? 'lazy' : 'eager'; h.textContent = n.t; p.textContent = n.p; x.className = 'exif'; exif(x, n); c.append(h, p, x); g.append(m, c); $('#end').append(g); });
};
let stop = false;
if (reduce || new URLSearchParams(location.search).has('simple')) plain(); else start().catch((e) => { console.error(e); stop = true; plain(); });

/* ───────── one move, from Asia at night to the photographs: maps, Osaka (path traced from real map data), one photograph that
   comes into focus, the camera (live 3D), the room, and the pixels of the photograph, which are photographs themselves.
   The room:  Blender baked its light once per photograph, the page blends those bakes.
   Rules: the camera only moves straight back or straight in, never turns, and stands still while photos change. ───────── */
async function start() {
  const canvas = $('#gl'), R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.autoClear = false; canvas.addEventListener('webglcontextrestored', () => { try { const k = 'room-gl', n = Date.now(); if (n - (+sessionStorage[k] || 0) < 20000) return; sessionStorage[k] = n; } catch {} location.reload(); });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.setClearColor('#050505');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(47, 1, .05, 40), ani = Math.min(8, R.capabilities.getMaxAnisotropy());
  cam.rotation.order = 'YXZ'; const D = 15.5, RW = 5.4, YC = 8.2, PW = 5.625, PH = 3.75, PZ = 2.55, big_ = phone ? 960 : 1920;
  const N = WALL.length;
  const names = ['floor', 'wall', 'desk'];

  // ── loading: the page opens with the first photo, the rest follow in order
  let done = 0, all = 0, moved = performance.now(); const tick = (p) => { all++; return p.then((v) => { done++; moved = performance.now(); return v; }); };
  const image = (u, o) => fetch(u, { signal: AbortSignal.timeout(20000) }).then((r) => { if (!r.ok) throw new Error('missing ' + u); return r.blob(); }).then((b) => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', ...o }));
  const tex = (i, o = {}) => { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.generateMipmaps = !o.data; t.minFilter = o.data ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; if (o.tile) t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.anisotropy = o.data ? 1 : ani; t.needsUpdate = true; return t; };
  const canv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return tex(c); };
  const light = (k) => image(`${RT}l${k}.webp${V}`, phone ? { resizeWidth: 1024, resizeHeight: 1024, resizeQuality: 'high' } : {}).then((i) => tex(i, { data: true }));
  // draw each new picture once off screen, so its first appearance does not cost a frame
  const wq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ toneMapped: false })), ws = new THREE.Scene(), wc = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1), wt = new THREE.WebGLRenderTarget(8, 8); ws.add(wq); const warm = (t) => { R.initTexture(t); wq.material.map = t; wq.material.needsUpdate = true; R.setRenderTarget(wt); R.render(ws, wc); R.setRenderTarget(null); };
  const L = [], photos = [], pads = []; let have = 0;
  const loadPhoto = (k) => Promise.all([light(BAKED[k]), image(src(SLIDES[k], 960))]).then(([l, i]) => { L[k] = l; photos[k] = tex(i); pads[k] = canv(512, 512, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.drawImage(i, 128, 128, 256, 256); }); [l, photos[k], pads[k]].forEach(warm); });
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); let watch; const stalled = new Promise((_, no) => { watch = setInterval(() => { if (performance.now() - moved > 20000) no(new Error('loading stalled')); }, 1000); });
  // ── files that the opening waits for: their sizes (KB) drive the percentage
  const raw = (i, mip = true) => { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = mip ? ani : 1; t.needsUpdate = true; return t; };
  let tall = innerWidth < innerHeight; const got = [], want = []; const share = () => { const a = want.reduce((x, y) => x + y, 0); return got.reduce((x, y) => x + y, 0) / a; };
  const load = (u, kb) => { const i = want.push(kb) - 1; got[i] = 0; const go = async () => { const r = await fetch(u, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error('missing ' + u); if (!r.body) return r.blob(); const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; got[i] = Math.min(kb, n / 1024); moved = performance.now(); intro.load(share() * .86); } got[i] = kb; intro.load(share() * .86); return new Blob(parts, { type: r.headers.get('content-type') || '' }); }; return go().catch(() => new Promise((r) => setTimeout(r, 900)).then(go)); };
  const bits = (b, k = 1) => (phone && k !== 1 ? createImageBitmap(b).then((i) => { const w = Math.round(i.width * k), h = Math.round(i.height * k); i.close(); return createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }); }) : createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }));
  const HERO = 'Japan/IMG_2564', city = makeCity(R, { phone, ani }), turn = () => new Promise((r) => setTimeout(r, 0));
  const MAPS = { a: 215, b: 162, c: 377, d: 973, e: 1358, f: 1605, g: 947, h: 187 }, files = { hero: load(src(HERO, big_), 300), full: load(src(SPOT, big_), 300), ...Object.fromEntries(Object.entries(MAPS).map(([k, n]) => [k, load(`${RT}map/${k}.webp${V}`, n)])), city: load(`${RT}city/city.dat${V}`, 1206), light: load(`${RT}city/light.webp${V}`, 249), signs: load(`${RT}city/signs${phone ? '-s' : ''}.webp${V}`, phone ? 544 : 1229), rooms: load(`${RT}city/rooms.webp${V}`, 122), facade: load(`${RT}city/facade.webp${V}`, 381) };
  const FULL = files.full.then((b) => bits(b)).then((i) => raw(i)); let fullT, heroT, heroA = 1.5;
  await Promise.race([stalled, (async () => { const steps = 14; let n = 0; const step = (t) => { if (t) R.initTexture(t); moved = performance.now(); intro.load(.86 + .13 * Math.min(1, ++n / steps)); return turn(); };
    await Promise.all(Object.values(files)); fullT = await FULL; await step(fullT); { const i = await bits(await files.hero); heroA = i.width / i.height; heroT = raw(i); city.out.hero.value = heroT; await step(heroT); } city.set('pa', fullT);
    for (const k in MAPS) { const t = raw(await bits(await files[k], .5)); city.set('m' + k, t); await step(t); }
    for (const [k, f] of [['ts', 'signs'], ['tr', 'rooms'], ['tf', 'facade']]) { const t = raw(await bits(await files[f], f === 'signs' ? 1 : .5)); city.set(k, t); R.initTexture(t); } await step();
    city.lightGrid(await bits(await files.light)); await city.build(await city.unzip(await files.city)); await step(); })()]);
  // ── the opening: the photograph in the viewfinder, into it, then night falls and Japan lies below. One flight down from there
  const TOP = +$('#top').dataset.h, OSA = +$('#osaka').dataset.h, TA = 1.82, ZB = .60, camAt = (T) => clamp((T - 2.0) / 1.0);
  const flown = (T) => { const x = clamp((T < 1 ? (T - ZB) * TOP : (1 - ZB) * TOP + (T - 1) * OSA) / ((1 - ZB) * TOP + (TA - 1) * OSA)), a = .20, b = .46, A = 1 - a / 2 - b / 2; return (x < a ? x * x / (2 * a) : x < 1 - b ? x - a / 2 : A - (1 - x) * (1 - x) / (2 * b)) / A; };
  const LT = (T) => { const w = city.way, p = flown(T); return p >= 1 ? w.L1 : mix(w.L0, w.L1, p); }, cityAt = (T) => city.way.f(LT(T));
  let clock = -1;
  function opening(T, now = performance.now()) {
    const o = city.out, k = 1 - ramp(.46, .74, T), z = Math.exp(1.05 * ramp(0, .74, T * (1.6 - .6 * T / .74))), r = asp / heroA; o.hk.value = k; o.hd.value = ramp(.30, .58, T); o.fade.value = ramp(.44, .66, T);
    o.hs.value.set(Math.min(1, r) / z, Math.min(1, 1 / r) / z, 0, -.02 * (1 - 1 / z)); if (k < 1) city.draw(LT(T), asp, clock >= 0 ? clock : now / 1000 % 3600, fullT.image.width); else city.show();
  }
  const flat = (fragmentShader, uniforms, o = {}) => { const sc = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms, vertexShader: 'varying vec2 v;void main(){v=vec2(position.x*.5+.5,.5-position.y*.5);gl_Position=vec4(position.xy,0.,1.);}', fragmentShader, ...o })); m.frustumCulled = false; sc.add(m); return sc; };
  // ── one straight zoom into the photo on the page: its pixels are red, green and blue bars, and behind the bars is a photograph
  const PX = { N: 96, tx: 47, ty: 41, near: [[135, 62, 162, 50, 155], [69, 106, 63, 130, 136], [77, 76, 94, 153, 163], [41, 138, 75, 154, 152], [72, 134, 64, 43, 146]] }, N0 = PX.N, pxU = { p: { value: fullT }, m: { value: null }, at: { value: null }, nr: { value: null }, one: { value: null }, r: { value: new THREE.Vector4() }, c: { value: 1 }, g: { value: 0 }, th: { value: 0 }, tr: { value: 0 }, rgb: { value: 0 }, hv: { value: new THREE.Vector2(-9, -9) } }; let pxReady = false, pxMap = null, pxV = null;
  const pxS = flat(`varying vec2 v;uniform sampler2D p,m,at,nr,one;uniform vec4 r;uniform vec2 hv;uniform float c,g,th,tr,rgb;const float N=${N0}.;const vec2 TG=vec2(${PX.tx}.,${PX.ty}.);
    void main(){vec2 u=r.xy+v*r.zw,q=u*N,id=floor(q),f=q-id;vec3 k=pow(texture2D(p,u).rgb,vec3(2.2));
      if(g>0.){vec3 a=pow(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))),0).rgb,vec3(2.2));vec3 o=a;
        if(th>0.){int n=int(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))+vec2(N,0.)),0).r*255.+.5);vec3 av=pow(texelFetch(m,ivec2(n,int(N)),0).rgb,vec3(2.2));
          float l=max(0.,log2(240./c));vec2 e=vec2(.5)/vec2(240.,160.)*exp2(min(l,4.)),s=clamp(f,e,1.-e);vec3 t=textureLod(at,(vec2(mod(float(n),11.),floor(float(n)/11.))+s)/vec2(11.,${Math.ceil(LIB.length / 11)}.),min(l,4.)).rgb;
          vec2 b=id-TG;if(abs(b.x)<2.5&&abs(b.y)<2.5){vec2 du=vec2(1.)/(c*5.);vec3 h=textureLod(nr,(b+2.+clamp(f,.004,.996))/5.,max(0.,log2(480./c))).rgb;t=mix(t,h,smoothstep(150.,240.,c));if(abs(b.x)+abs(b.y)<.5)t=mix(t,textureLod(one,f,max(0.,log2(1920./c))).rgb,smoothstep(300.,460.,c));}
          t=pow(t,vec3(2.2));vec3 x=t*mix(a/(av+.004),vec3(1.),.25);x=mix(a,x,.5+.35*th);o=mix(a,mix(x,t,tr),th);if(distance(id,hv)<.5)o*=1.25;}
        if(rgb>0.){vec3 bx=vec3(f.x,f.x-1./3.,f.x-2./3.)*3.,aw=vec3(3./c),in_=smoothstep(.09-aw,.09+aw,bx)*smoothstep(.09-aw,.09+aw,1.-bx);float hy=smoothstep(.07-2./c,.07+2./c,min(f.y,1.-f.y));vec3 gl=exp(-pow(abs(bx-.5)*1.25,vec3(2.)))*.10;vec3 led=o*(in_*hy*(2.75-.7*pow(abs(bx-.5)*2.,vec3(2.)))+gl)+vec3(.0016);o=mix(o,led,rgb);}
        float w=clamp(c*.02,.6,7.);vec2 d=min(f,1.-f)*vec2(c,c/1.5);float edge=smoothstep(w*.5-.6,w*.5+.6,min(d.x,d.y));o*=mix(1.,edge,smoothstep(16.,40.,c));k=mix(k,o,g);}
      gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`, pxU, { glslVersion: null });
  const zoomPx = (z) => { // z: 0 the photo as the room leaves it, 1 the same view of one pixel
    const w0 = Math.min(1 / 1.1, 1 / 1.1 * asp / 1.5), h0 = w0 * 1.5 / asp, k = N0 ** -z, w = w0 * k, h = h0 * k, s = (k - 1 / N0) / (1 - 1 / N0), cx = mix((PX.tx + .5) / N0, .5, s), cy = mix((PX.ty + .5) / N0, .5, s), c = W * ratio / (w * N0), css = W / (w * N0);
    pxV = { x: cx - w / 2, y: cy - h / 2, w, h, css }; pxU.r.value.set(pxV.x, pxV.y, w, h); pxU.c.value = c; const c0 = W / (w0 * N0), k_ = css / c0; pxU.g.value = pxReady ? ramp(1.02, 1.35, k_) : 0; pxU.rgb.value = ramp(1.12, 1.6, k_) * (1 - ramp(2.7, 4.3, k_)); pxU.th.value = ramp(2.3, 3.5, k_); pxU.tr.value = ramp(2.9, 5.2, k_); R.render(pxS, cam);
  };
  // scroll lengths of the straight way in: from the open book to one pixel, at one steady speed
  const ZI = [3.84, +$('#room').dataset.h, +$('#pixels').dataset.h], zoomLen = (T) => (T < 4 ? (T - ZI[0]) * ZI[1] : (4 - ZI[0]) * ZI[1] + (T - 4) * ZI[2]), zoomAt = (T) => { const L = zoomLen(5), x0 = clamp(zoomLen(T) / L), x = x0 + .56 * Math.sin(2 * Math.PI * x0) / (2 * Math.PI), a = .32, b = .26, A = 1 - a / 2 - b / 2, up = (u) => u * u * u * (1 - u / 2), I = x < a ? a * up(x / a) : x < 1 - b ? x - a / 2 : A - b * up((1 - x) / b); return I / A * (ZR + Math.log(N0)); }; let ZR = 1;
  const PAN = ['archive', 'about', 'contact'], form = () => (innerWidth < innerHeight ? 't' : 'w'), panelPics = () => Promise.all(PAN.map((n) => image(`${RT}panels/${n}-${form()}.webp${V}`)));
  const roomSet = () => Promise.all([loader.loadAsync(RT + 'room.glb' + V), light(10), Promise.all(names.map((n) => image(`${RT}tex/${n}.webp${V}`))), loadPhoto(0), loadPhoto(1), light(`s${form()}`), panelPics()]), roomFiles = roomSet(); roomFiles.catch(() => {});
  // the camera comes right after the first pictures, the mosaic later
  let calmly = async () => {}, CAM = null, BK = null; const camFiles = () => Promise.all([loader.loadAsync(RT + 'cam3.glb' + V), image(`${RT}tex/grain.webp${V}`)]), camP = camFiles().catch(() => new Promise((r) => setTimeout(r, 1500)).then(camFiles)).then(async (r) => { await calmly(); return r; }).then(([g, n]) => { const t = raw(n); CAM = makeCamera(R, g, t, fullT); CAM.size(asp); return R.compileAsync ? (R.toneMapping = THREE.CustomToneMapping, CAM.pose(.5), R.compileAsync(CAM.sc, CAM.cam).then(() => { R.toneMapping = THREE.ACESFilmicToneMapping; return t; })) : t; });
  const bookP = Promise.all([camP, image(`${RT}tex/desk.webp${V}`), Promise.all(BOOK.map((f, i) => image(src(f, i % 2 ? big_ : 960)))), document.fonts ? Promise.all(['400 40px "Cormorant Garamond"', '400 20px Inter'].map((f) => document.fonts.load(f))).catch(() => {}) : 0]).then(async ([grain, desk, pics]) => { await calmly(); const ph = pics.map((i) => raw(i)); for (const t of ph) { R.initTexture(t); await turn(); }
    const b = makeBook(R, { desk: tex(desk), grain, photos: ph, notes: BOOK.map(note), ani, phone, env: CAM.sc.environment }); b.place(...CAM.copy()); b.size(asp); await turn(); const tm = R.toneMapping; R.toneMapping = THREE.CustomToneMapping; for (const q of [[0, 0, false], [1, 0, true], [1, .5, true], [.5, 1, true]]) { b.draw(...q); await turn(); } R.toneMapping = tm; pxU.p.value = ph[3]; BK = b; ZR = b.zr; });
  const pixels = async () => { const [m, a, one, near] = await Promise.all([image(`${RT}px/map.png${V}`), image(`${RT}px/atlas.webp${V}`), image(src(WALL[0], big_)), Promise.all(PX.near.flat().map((n) => image(src(LIB[n].f, 480))))]); const mt = raw(m, false); mt.minFilter = mt.magFilter = THREE.NearestFilter; const c = document.createElement('canvas'); c.width = 2400; c.height = 1600; const x = c.getContext('2d'); near.forEach((i, k) => { const s = Math.max(480 / i.width, 320 / i.height), w = i.width * s, h = i.height * s; x.save(); x.beginPath(); x.rect(k % 5 * 480, Math.floor(k / 5) * 320, 480, 320); x.clip(); x.drawImage(i, k % 5 * 480 + (480 - w) / 2, Math.floor(k / 5) * 320 + (320 - h) / 2, w, h); x.restore(); }); pxU.m.value = mt; pxU.at.value = raw(a); pxU.nr.value = raw(c); pxU.one.value = raw(one); [mt, pxU.at.value, pxU.nr.value, pxU.one.value].forEach((t) => R.initTexture(t)); const d = document.createElement('canvas'); d.width = m.width; d.height = m.height; const y = d.getContext('2d', { willReadFrequently: true }); y.drawImage(m, 0, 0); pxMap = y.getImageData(0, 0, d.width, d.height); pxReady = true; };
  clearInterval(watch); let ready = null; const make = (gltf, LP, texs, _a, _b, LS, pans) => { have = 1;
  const T_ = Object.fromEntries(names.map((n, i) => [n, tex(texs[i], { tile: true })]));

  // ── one shader for the whole room
  const v = (value) => ({ value }), U = { A: v(photos[0]), B: v(photos[1]), PA: v(pads[0]), PB: v(pads[1]), LA: v(L[0]), LB: v(L[1]), LP: v(LP), LS: v(LS), m: v(0), wl: v(.7), sl: v(0), LK: v(canv(1, 1, (x) => x.fillRect(0, 0, 1, 1))), kl: v(0), LM: v(canv(1, 1, (x) => x.fillRect(0, 0, 1, 1))), ml: v(0), PT: v(null), pg: v(new THREE.Vector4()) };
  const COMMON = `uniform sampler2D PA,PB,LA,LB,LP,LS,LK,LM,PT; uniform float m,wl,sl,kl,ml; uniform vec4 pg; const float PX_=${(RW - .4).toFixed(2)}; const vec3 PC=vec3(0.,${PZ},${-D + .02}); const vec2 PS=vec2(${PW},${PH});
    vec3 dec(vec3 v){ return v*v*v*8.; } vec3 pad(vec2 u,float l){ u=.5+(vec2(u.x,1.-u.y)-.5)*.5; return mix(textureLod(PA,u,l).rgb,textureLod(PB,u,l).rgb,m); }`;
  const room = (o) => new THREE.ShaderMaterial({
    uniforms: { ...U, map: v(o.map || null), tint: v(new THREE.Color(...(o.tint || [1, 1, 1]))), sc: v(new THREE.Vector2(...(o.sc || [1, 1]))), fl: v(0) }, defines: { ...(o.page && { PAGE: 1 }), ...(o.map && { MAP: 1 }), ...(o.gloss && { GLOSS: o.gloss.toFixed(3), ROUGH: o.rough.toFixed(3) }) },
    vertexShader: 'attribute vec2 uv1; varying vec3 vP,vN; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `${COMMON} uniform sampler2D map; uniform vec3 tint; uniform vec2 sc; uniform float fl; varying vec3 vP,vN; varying vec2 vU,vL;
    void main(){ vec3 al=tint;
      #ifdef MAP
      vec3 tx=texture2D(map,vec2(mix(vU.x,1.-vU.x,fl),vU.y)*sc).rgb; al*=tx;
      #endif
      vec3 c=al*(mix(dec(texture2D(LA,vL).rgb),dec(texture2D(LB,vL).rgb),m)+wl*dec(texture2D(LP,vL).rgb)+sl*dec(texture2D(LS,vL).rgb)+kl*dec(texture2D(LK,vL).rgb)+ml*dec(texture2D(LM,vL).rgb));
      #ifdef PAGE
      c*=.62+.38*abs(normalize(vN).y);
      #endif
      #ifdef GLOSS
      { vec3 V=normalize(vP-cameraPosition),N=normalize(vN); float g=1.;
        #ifdef MAP
        g=.55+1.6*smoothstep(.02,.22,dot(tx,vec3(.33)));
        #endif
        vec3 Q=reflect(V,N); if(Q.z<-.03){ float t=(PC.z-vP.z)/Q.z; vec3 h=vP+Q*t; vec2 u=(h.xy-PC.xy)/PS+.5; float s=t*ROUGH, l=clamp(log2(s*115.),0.,7.); vec3 r=vec3(0.); for(int i=-3;i<=3;i++){ float k=float(i)/3.; r+=pad(u+vec2(0.,k*s*1.5),l)*(1.-.75*k*k); } r/=4.67;
          float f=.05+.95*pow(1.-clamp(-dot(V,N),0.,1.),5.); c+=r*f*g*GLOSS; }
        if(sl>0.&&Q.x>.03){ float t=(PX_-vP.x)/Q.x; vec3 h=vP+Q*t; float s=t*ROUGH,l=clamp(log2(s*90.),0.,6.); vec3 r=vec3(0.); for(int i=-2;i<=2;i++){ float k=float(i)/2.; vec2 u=vec2((h.z-pg.x)/pg.y,(h.y+k*s*1.5-pg.z)/pg.w)+.5; r+=textureLod(PT,u,l).rgb*step(abs(u.x-.5),.5)*step(abs(u.y-.5),.5)*(1.-.6*k*k); } r/=3.5; r=pow(r,vec3(2.2)); float f=.05+.95*pow(1.-clamp(-dot(V,N),0.,1.),5.); c+=r*f*g*GLOSS*sl; } }
      #endif
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const MAT = {
    floor: room({ map: T_.floor, sc: [.42, .42], tint: [1.5, 1.45, 1.4], gloss: 6.5, rough: .017 }), wall: room({ map: T_.wall, sc: [.55, .55], tint: [1.6, 1.6, 1.6], gloss: .8, rough: .10 }), rib: room({ tint: [.05, .047, .045], gloss: 1.5, rough: .06 }),
    desk: room({ map: T_.desk, sc: [.6, .9], tint: [1.25, 1.2, 1.15], gloss: 1.1, rough: .05 }), dark: room({ tint: [.02, .02, .021], gloss: .8, rough: .08 }), paper: room({ tint: [.6, .57, .52] }), box: room({ map: T_.desk, sc: [.6, .9], tint: [1.1, 1.05, 1.0] }), seat: room({ tint: [.055, .052, .050], gloss: .9, rough: .10 }), steel: room({ tint: [.42, .41, .39], gloss: 1.6, rough: .05 }), ring: room({ tint: [.03, .03, .031], gloss: 1.2, rough: .07 }), brass: room({ tint: [.46, .33, .17], gloss: 2.4, rough: .05 }), lamp: room({ tint: [.80, .70, .56] }), shade: room({ tint: [.10, .115, .10], gloss: 2.0, rough: .05 }),
    leather: room({ tint: [.03, .022, .018], gloss: .6, rough: .1 }), cloth1: room({ tint: [.16, .19, .24] }), cloth2: room({ tint: [.24, .15, .09] }),
  };
  const parts = {}; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) { const n = o.material.name; o.material = MAT[n] || MAT.dark; parts[n] = o; } }); scene.add(gltf.scene);

  // ── the photograph on the wall, and its soft glow around the edge
  const photoM = new THREE.ShaderMaterial({ uniforms: U, toneMapped: false, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform sampler2D A,B; uniform float m; varying vec2 vU;
    void main(){ gl_FragColor=vec4(mix(texture2D(A,vU).rgb,texture2D(B,vU).rgb,m),1.);\n#include <colorspace_fragment>\n}` });
  const wallP = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), photoM); wallP.position.set(0, PZ, -D + .02); scene.add(wallP);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(PW * 1.9, PH * 1.9), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: U, vertexShader: 'varying vec2 vU; void main(){ vU=.5+(uv-.5)*1.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `${COMMON} varying vec2 vU; void main(){ vec2 d=max(abs(vU-.5)-.5,0.); float o=step(1e-6,d.x+d.y); vec3 c=pad(vU,4.5)*.5+pad(vU,5.8)*.5; vec2 e=smoothstep(.95,.6,abs(vU-.5)); gl_FragColor=vec4(pow(c,vec3(.6))*.20*o*e.x*e.y,1.); }` })); halo.position.set(0, PZ, -D + .10); scene.add(halo);

  // ── the three other pages, as lit pictures on the right-hand wall
  const PXW = RW - .4, group = new THREE.Group(), dark = new THREE.MeshBasicMaterial({ color: '#0d0c0b' }), edge = new THREE.MeshBasicMaterial({ color: '#2b2621' }), bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.65, 1.05) }); scene.add(group); let panels = [];
  const framed = (im, P) => { const t = tex(im), g = new THREE.Group(), M = new THREE.ShaderMaterial({ toneMapped: false, uniforms: { map: v(t), k: v(1) }, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D map; uniform float k; varying vec2 vU; void main(){ gl_FragColor=vec4(texture2D(map,vU).rgb*k,1.);\n#include <colorspace_fragment>\n}' });
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.h), M), bx = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; }, e = .035; pic.position.z = .012; g.add(pic); bx(P.w + e * 2, P.h + e * 2, .10, 0, 0, -.055, dark); for (const [w, h, x, y] of [[P.w + e * 2, e, 0, P.h / 2 + e / 2], [P.w + e * 2, e, 0, -P.h / 2 - e / 2], [e, P.h, P.w / 2 + e / 2, 0], [e, P.h, -P.w / 2 - e / 2, 0]]) bx(w, h, .03, x, y, .01, edge);
      bx(P.w * .46, .045, .045, 0, P.h / 2 + .20, .17, edge); bx(P.w * .43, .012, .028, 0, P.h / 2 + .173, .175, bulb); bx(.02, .02, .22, 0, P.h / 2 + .19, .06, edge);
      g.userData = { pic, M, t, w: P.w, h: P.h }; R.initTexture(t); return g; };
  const hang = (pics) => { group.clear(); const P = panelBox(); panels = pics.map((im, i) => { const g = framed(im, P); g.position.set(PXW, P.y, P.z[i]); g.rotation.y = -Math.PI / 2; group.add(g); return g; });
    const total = P.z[2] - P.z[0] + P.w; const at = canv(1024, Math.max(64, Math.round(1024 * P.h / total)), (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); pics.forEach((im, i) => { const k = 1024 / total; x.drawImage(im, (P.z[i] - P.z[0]) * k, 0, P.w * k, P.h * k); }); }); at.flipY = false; U.PT.value = at; U.pg.value.set((P.z[0] + P.z[2]) / 2, total, P.y, -P.h); group.updateMatrixWorld(true); };
  hang(pans); [LP, LS, ...Object.values(T_)].forEach((t) => R.initTexture(t)); 
  // the wall behind you: three photographs, and a ring on the floor where a click would take you
  const ring = new THREE.Mesh(new THREE.RingGeometry(.17, .20, 56), new THREE.MeshBasicMaterial({ color: '#E8E0D0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .012; ring.visible = false; scene.add(ring);
  const backs = [], behind = (im, i) => { const g = framed(im, { w: 2.2, h: 2.2 / 1.5 }); g.position.set((i - 1) * 2.58, 2.55, -.06); g.rotation.y = Math.PI; scene.add(g); g.updateMatrixWorld(true); backs[i] = g; warm(g.userData.t); }, glow = (lk) => { warm(lk); U.LK.value = lk; };
  return { U, room, common: COMMON, wallP, parts, hang, behind, glow, ring, backs, get panels() { return panels; } }; };
  const panelBox = () => { const t = asp < 1, w = t ? 1.02 : 2.45, h = t ? w * 844 / 390 : w * 900 / 1440, gap = t ? .20 : .34, c = -YC; return { w, h, y: t ? 2.48 : 2.55, z: [-1, 0, 1].map((k) => c + k * (w + gap)), span: w * 3 + gap * 2 }; };

  // ── the camera: [T, distance along the room, height, field of view]. No turning anywhere.
  let W, H, asp, ratio = 1, S = [], KEYS = [];
  const spline = (K) => (t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = u * u * u * (u * (u * 6 - 15) + 10); return a.map((x, c) => mix(x, b[c], e)); };
  const layout = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; asp = W / H; R.setPixelRatio(ratio); R.setSize(W, H, false);
    const f = asp < 1 ? 60 : 47, th = Math.tan(f * Math.PI / 360), DP = D - .02, full = DP - Math.min(PH / 1.1, PW / 1.1 / asp) / (2 * th), need0 = Math.max(7.9, PW * (asp < 1 ? 1.41 : 1.05) / (2 * th * asp)), need = asp < 1 ? need0 : Math.max(need0, PW / Math.max(.3, 1 - 2 * Math.min(330, W * .3) / W) / (2 * th * asp)), hold = Math.max(.35, D - need), hf = need0 > D - .37 ? 2 * Math.atan(PW * (asp < 1 ? 1.41 : 1.05) / (2 * asp * (D - .37))) * 180 / Math.PI : f, hz = asp < 1 ? 1.45 : 2.2;
    city.size(canvas.width, canvas.height, asp); if (CAM) CAM.size(asp); if ((asp < 1) !== tall) { tall = asp < 1; if (ready) Promise.all([panelPics(), light(`s${form()}`)]).then(([p, l]) => { ready.hang(p); ready.U.LS.value = l; }).catch(() => {}); }
    const PB = panelBox(), sx = -3.9, sd = RW - .4 - sx, st = Math.max(PB.span * 1.10 / 2 / (sd * asp), PB.h * (asp < 1 ? 1.5 : 1.75) / 2 / sd), sf = 2 * Math.atan(st) * 180 / Math.PI;
    KEYS = (T) => { const k = hold_(T), u = clamp((T - TURN[0]) / (TURN[1] - TURN[0])), e = u * u * u * (u * (u * 6 - 15) + 10); return e <= 0 ? k : [T, mix(k[1], YC, e), mix(k[2], PB.y - (asp < 1 ? .30 : .12), e), 2 * Math.atan(mix(Math.tan(k[3] * Math.PI / 360), st, e)) * 180 / Math.PI, sx * e, -Math.PI / 2 * e]; };
    const hold_ = spline([[5.0, full, PZ, f], [5.56, hold, hz, hf], [9, hold, hz, hf]]);
    if (BK) { BK.size(asp); ZR = BK.zr; }
    S = $$('main section').map((e) => { e.style.height = e.dataset.h + 'vh'; return { e, caps: $$('.cap', e).map((c) => ({ c, a: +(c.dataset.in || 0), b: +(c.dataset.out || 1), o: -1 })) }; }); S.forEach((s) => { s.y = s.e.offsetTop; s.h = s.e.offsetHeight; });
  };
  const RAT = [Math.min(devicePixelRatio || 1, phone ? 2 : 1.75), 1.4, 1.15, .95, .78].filter((x, i, a) => !i || x < a[0]); let qi = 0, slow = 0, bench0 = 0; ratio = RAT[0]; layout();
  const full = new URLSearchParams(location.search).has('full'), quality = (dt) => { if (full) return; slow = clamp(slow + (dt > 21 ? dt / 16 : -1.2), 0, 200); if (slow > 90 && qi < RAT.length - 1) { ratio = RAT[++qi]; slow = 0; city.level(qi); layout(); } };
  addEventListener('resize', () => { if (canvas.clientWidth !== W || canvas.clientHeight !== H) layout(); });
  const tOf = (y) => { const n = S.length - 1; for (let i = n; i >= 0; i--) if (y >= S[i].y) return i + clamp((y - S[i].y) / (i === n ? Math.max(1, S[i].h - innerHeight) : S[i].h)); return 0; };
  const yOf = (t) => { const i = Math.min(S.length - 1, Math.floor(t)); return S[i].y + (t - i) * (i === S.length - 1 ? S[i].h - innerHeight : S[i].h); };

  // photo changes: a plain cross-fade in place, each after the camera has stopped
  // the album: out of the photograph while still inside the lens, one page turns, then straight into the photograph below it
  const LC = +$('#camera').dataset.h, LR = +$('#room').dataset.h, TURNS = [3.42, 3.80], bookAt = (T) => { const s = T < 3 ? (T - 3) * LC : (T - 3) * LR, x = clamp((s + 34) / (34 + .37 * LR)), e = x * x * x * (x * (x * 6 - 15) + 10), u = clamp((T - TURNS[0]) / (TURNS[1] - TURNS[0])), out = mix(-.06, 1, e), z = T > ZI[0] ? 1 - zoomAt(T) / ZR : 1; return [T > ZI[0] ? z : out, mix(u, u * u * (3 - 2 * u), .5)]; };
  let T = 0, Y = 0, vel = 0, fly = null; const RM = { u: 0, on: false }; const FADE = .30, AT = [6, 7], TURN = [8.16, 8.86], phase = (T) => AT.reduce((s, c) => s + clamp((T - c) / FADE), 0), shown = () => { const k = Math.round(Math.min(phase(T), have)); return k % N; };
  const SL = { on: false, a: 2, b: 2, t0: 0, at: 2, busy: false, now() { const u = clamp((performance.now() - this.t0) / 650); if (u >= 1) this.a = this.b; return { a: this.a, b: this.b, m: this.a === this.b ? 0 : u * u * (3 - 2 * u) }; },
    async go(d) { if (this.busy) return; this.busy = true; const n = (this.at + d + SLIDES.length) % SLIDES.length; try { if (!photos[n]) await loadPhoto(n); this.a = this.b; this.b = n; this.t0 = performance.now(); this.at = n; this.on = true; card(); } catch {} setTimeout(() => { this.busy = false; }, 660); } }; let card = () => {};
  function setShot(T) {
    R.clear(); const U = ready && ready.U; const zp = T >= ZI[0] && T < 5 ? zoomAt(T) - ZR : -1, inPx = zp > 0; if (T > 2.79 && T < 5 && BK && !inPx) { const a = R.toneMapping; R.toneMapping = THREE.CustomToneMapping; BK.draw(...bookAt(T), T >= 3); R.toneMapping = a; }
    if (T >= 5 && ready) {
    let p = phase(T); p = Math.min(p, have); const i = Math.min(N - 1, Math.floor(p)), j = (i + 1) % N, b = photos[j] ? j : i, f = p - i;
    U.A.value = photos[i]; U.B.value = photos[b]; U.PA.value = pads[i]; U.PB.value = pads[b]; U.LA.value = L[i]; U.LB.value = L[b]; U.m.value = f * f * (3 - 2 * f);
    if (SL.on) { const q = SL.now(); U.A.value = photos[q.a]; U.B.value = photos[q.b]; U.PA.value = pads[q.a]; U.PB.value = pads[q.b]; U.LA.value = L[q.a]; U.LB.value = L[q.b]; U.m.value = q.m; }
    const k = KEYS(T); U.sl.value = ramp(8.0, 8.7, T) * 2.2; cam.position.set(k[4] || 0, k[2], -k[1]); cam.rotation.set(0, k[5] || 0, 0); cam.fov = k[3]; cam.aspect = asp; if (fly || pull > .001) { const q = fly ? fly.at() : { p: front(0), e: .20 * pull * pull * (3 - 2 * pull) }; cam.position.lerp(q.p, q.e); cam.fov = 2 * Math.atan(Math.tan(k[3] * Math.PI / 360)) * 180 / Math.PI; } if (RM.u > 0) RM.pose(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.render(scene, cam); }
    if (inPx) zoomPx(Math.min(1, zp / Math.log(N0))); else pxV = null;
    if (T < 2) opening(T); else if (T < 3) { if (CAM) { CAM.pose(camAt(T)); R.toneMapping = THREE.CustomToneMapping; R.clearDepth(); R.render(CAM.sc, CAM.cam); R.toneMapping = THREE.ACESFilmicToneMapping; } else opening(1.999); }
    const w = (T >= 5 && !ready) || (T > 2.86 && T < 5 && !BK) || (T > 2.02 && T < 3 && !CAM); if (w !== waiting) { waiting = w; document.body.classList.toggle('wait', w); }
  } let waiting = false;

  // ── what a click hits: the photo on the wall, or a photo in the open album
  const ray = new THREE.Raycaster(), v3 = new THREE.Vector3(), corners = () => { const a = v3.set(-PW / 2, PH / 2, 0).applyMatrix4(ready.wallP.matrixWorld).project(cam).clone(), b = v3.set(PW / 2, -PH / 2, 0).applyMatrix4(ready.wallP.matrixWorld).project(cam), x = (a.x + 1) / 2 * W, y = (1 - a.y) / 2 * H; return { x, y, w: (b.x + 1) / 2 * W - x, h: (1 - b.y) / 2 * H - y }; };
  function hit(x, y) {
    if (T >= TA - .01 && T < 2.03) return { f: SPOT, a: 1.5, rect: () => { const k = Math.max(W / 1.5, H); return { x: (W - k * 1.5) / 2, y: (H - k) / 2, w: k * 1.5, h: k }; } };
    if (pxV) { if (pxV.css < 38 || !pxMap) return null; const X = Math.floor((pxV.x + (x + 1) / 2 * pxV.w) * N0), Y = Math.floor((pxV.y + (1 - y) / 2 * pxV.h) * N0); if (X < 0 || Y < 0 || X >= N0 || Y >= N0) return null; const n = pxMap.data[(Y * pxMap.width + X + N0) * 4], p = LIB[n]; return { f: p.f, a: p.w / p.h, cell: [X, Y], rect: () => (pxV ? { x: (X / N0 - pxV.x) / pxV.w * W, y: (Y / N0 - pxV.y) / pxV.h * H, w: pxV.css, h: pxV.css / 1.5 } : null) }; }
    if (T >= 3.2 && T < 5 && BK) { const h = BK.hit(x, y, W, H); return h && { f: BOOK[h.n], a: 1.5, rect: h.rect }; }
    if (T < 5 || T > 8.2 || !ready) return null; const { wallP, parts } = ready; ray.setFromCamera(v3.set(x, y, 0), cam); const h = ray.intersectObjects([wallP, ...Object.values(parts)], false)[0]; if (!h) return null; return h.object === wallP ? { f: WALL[shown()], a: 1.5, rect: corners } : null;
  }
  const mouse = new THREE.Vector2(); let hasMouse = false, down = null; addEventListener('pointermove', (e) => { mouse.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); hasMouse = e.pointerType === 'mouse'; }, { passive: true });
  addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  addEventListener('click', (e) => { if (e.target.closest('a,button,#view,#label,#credit,#panels,#jump') || stop || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || e.target.closest('#dots,#card,#tour,#print')) return; const h = hit(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); if (RM.on) return RM.tap(e); if (h) { halt(); openPhoto(h.f, h.a, h.rect); } });
  // ── menu, and Play: the page scrolls itself until you touch it
  const STOP = { top: 0, end: 9 }, play = $('#play'); let auto = false, ay = 0;
  const jump = (y) => { RM.drop && RM.drop(); scrollTo(0, y); Y = scrollY; vel = 0; T = tOf(Y); };
  const halt = () => { if (!auto) return; auto = false; play.textContent = 'Play'; };
  play.onclick = () => { if (auto) return halt(); auto = true; play.textContent = 'Pause'; ay = scrollY; if (tOf(ay) > 8.95) { jump(0); ay = 0; } };
  for (const n of ['wheel', 'touchstart']) addEventListener(n, halt, { passive: true }); addEventListener('keydown', (e) => { if (/Arrow|Page|Home|End/.test(e.key)) halt(); });
  $$('a[href="#top"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); halt(); intro.wipe(() => jump(0)); }));
  // the panels: real links that lie exactly over the pictures; a click flies straight into the picture, then the page opens
  const spots = $$('#panels a'), pv = new THREE.Vector3(), box = (g) => { const { w, h } = g.userData, a = pv.set(-w / 2, h / 2, .012).applyMatrix4(g.matrixWorld).project(cam).clone(), b = pv.set(w / 2, -h / 2, .012).applyMatrix4(g.matrixWorld).project(cam); return { x: (a.x + 1) / 2 * W, y: (1 - a.y) / 2 * H, w: (b.x - a.x) / 2 * W, h: (a.y - b.y) / 2 * H }; };
  const lay = () => { const on = ready && T > 8.74, o = on ? ramp(8.74, 8.88, T) * (fly ? 0 : clamp(1 - RM.u * 4)) : 0, pn = $('#panels'); pn.style.opacity = o; pn.classList.toggle('live', o > .02); $('#credit').style.opacity = o; $('#credit').classList.toggle('live', o > .02); { const l = o * (1 - clamp(pull * 6)), b = $('#look'); b.style.opacity = l; b.classList.toggle('live', l > .3); } if (o > 0) ready.panels.forEach((g, i) => { const r = box(g), a = spots[i]; a.style.transform = `translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px)`; a.style.width = r.w.toFixed(1) + 'px'; a.style.height = r.h.toFixed(1) + 'px'; }); };
  const front = (i) => { const g = ready.panels[i], { w, h } = g.userData, t = Math.tan(KEYS(9)[3] * Math.PI / 360), d = Math.min(w / (2 * t * asp), h / (2 * t)) * .998; return new THREE.Vector3(RW - .412 - d, g.position.y + h / 2 - t * d, g.position.z); }, soft = (q) => q * q * q * (q * (q * 6 - 15) + 10);
  const into = (i, dir, end, e0 = 0) => { const g = ready.panels[i], t0 = performance.now(), ms = 950, p = front(i); let over = false;
    fly = { at: () => { const u = clamp((performance.now() - t0) / ms), q = dir > 0 ? u : 1 - u, e = e0 ? mix(e0, 1, u * u * (3 - 2 * u)) : soft(q); g.userData.M.uniforms.k.value = 1; if (u >= 1 && !over) { over = true; if (dir < 0) fly = null; end && end(); } return { p, e }; } }; };
  const enter = (i, e0) => { if (fly || !ready) return; halt(); into(i, 1, () => { try { sessionStorage['room-in'] = i; } catch {} setTimeout(() => leave(spots[i].href), 30); }, e0); };
  spots.forEach((a, i) => { a.addEventListener('click', (e) => { if (own(e)) return; e.preventDefault(); enter(i); }); const lit = (q) => () => { if (ready && ready.panels[i] && !fly) ready.panels[i].userData.M.uniforms.k.value = q; }; a.addEventListener('pointerenter', lit(1.25)); a.addEventListener('focus', lit(1.25)); a.addEventListener('pointerleave', lit(1)); a.addEventListener('blur', lit(1)); });
  addEventListener('pageshow', (e) => { if (!e.persisted) return; intro.reset(); if (fly) into(+(sessionStorage['room-in'] || 0), -1); });
  // fetch the files of the other pages while the panels are in view, so that they open at once
  // ── the end of the page: keep pulling down, let go, and the archive opens
  let pull = 0, aim = 0, held = false, wheelAt = 0, there = 0, ty0 = null; const pullE = $('#pull'), pullT = $('span', pullE), pullV = $('.v', pullE), atEnd = () => !RM.on && RM.u === 0 && tOf(scrollY) > 8.998 && T > 8.97;
  addEventListener('wheel', (e) => { const n = performance.now(), gap = n - wheelAt; wheelAt = n; if (!atEnd() || !view.hidden || fly || e.ctrlKey) { aim = 0; held = false; return; } if (e.deltaY < 0) { aim = Math.max(0, aim + e.deltaY / 500); return; } // what is left of the swing that brought us here does not count
    if (!held && gap < 140 && n - there < 900) return; held = true; const k = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1; aim = Math.min(1, aim + Math.min(110, e.deltaY * k) / 1000); }, { passive: true });
  addEventListener('touchstart', (e) => { ty0 = null; aim = 0; held = e.touches.length === 1 && !e.target.closest('#parts,#view'); }, { passive: true }); addEventListener('touchmove', (e) => { if (!held || fly || !view.hidden) return; if (!atEnd()) { ty0 = null; aim = 0; return; } const y = e.touches[0].clientY; if (ty0 === null) ty0 = y; aim = clamp((ty0 - y - 12) / (innerHeight * .30)); }, { passive: true });
  const letGo = () => { const open = pull > .97 && aim >= 1; held = false; ty0 = null; aim = 0; if (open) enter(0, .20); }; addEventListener('touchend', () => { if (held) letGo(); }, { passive: true }); addEventListener('touchcancel', () => { held = false; aim = 0; });
  let keyed = false; addEventListener('keydown', (e) => { if (!/^(ArrowDown|PageDown| )$/.test(e.key) || !atEnd() || !view.hidden || e.target.closest('a,button') || performance.now() - there < 500) return; keyed = held = true; aim = Math.min(1, aim + (e.repeat ? .045 : .2)); }); addEventListener('keyup', () => { if (keyed) { keyed = false; letGo(); } });
  const pulling = (dt) => { const n = performance.now(); if (!atEnd()) there = n; if (held && !keyed && ty0 === null && wheelAt && n - wheelAt > 240) { wheelAt = 0; letGo(); } if (fly) { pullE.style.opacity = 0; pull = 0; return; }
    pull += clamp((aim - pull) * (1 - Math.exp(-dt / 110)), -.05, dt / 480); if (pull < .001 && !aim) pull = 0; if (aim >= 1 && pull > .985) pull = 1; const rest = atEnd() && !pull && n - there > 700 ? 1 : 0; pullE._o = (pullE._o || 0) + ((pull ? 1 : rest * .85) - (pullE._o || 0)) * (1 - Math.exp(-dt / 120)); pullE.style.opacity = pullE._o.toFixed(3); pullV.style.strokeDashoffset = (1 - pull).toFixed(4); const full = pull > .97; pullE.classList.toggle('full', full); const t = full ? 'Let go to open the Archive' : 'Keep scrolling for the Archive'; if (pullT.textContent !== t) pullT.textContent = t; };
  // ── looking around: from the panels into the middle of the room. Scroll or drag turns the head, a click on the floor walks there
  { const EYE = 1.7, HOME = [-1.5, EYE, -YC], Q0 = -Math.PI / 2, look = $('#look'), bar = $('#roam'), hint = $('span', bar), backB = $('#roam > button'), touch = matchMedia('(hover: none)').matches; hint.textContent = touch ? 'Drag to look around. Tap the floor to walk, tap things to use them.' : 'Scroll or drag to look around. Click the floor to walk, click things to use them.';
    const p = new THREE.Vector3(), to = new THREE.Vector3(), v = new THREE.Vector3(), d3 = new THREE.Vector3(), LIM = [RW - 1.25, -(D - 1.6), -1.0], soft3 = (u) => u * u * (3 - 2 * u); let yaw = Q0, ty = Q0, pit = 0, tp = 0, vy = 0, vp = 0, drag = null, after = null, loaded = null, lit = 0, went = 0, ringA = 0, over = null, F = null, TH = null, stand = null, slow_ = 3.4, flash = null;
    const spring = (x, g, vel, w, s) => { const d = x - g, k = (vel + w * d) * s, e = Math.exp(-w * s); return [g + (d + k) * e, (vel - w * k) * e]; }, lookF = () => Math.tan((asp < 1 ? 72 : 56) * Math.PI / 360), near = (a) => yaw + ((a - yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    // building and uploading takes some long frames: only while nothing on the screen moves
    const quiet = async () => { for (let n = 0; n < 250; n++) { const still = performance.now() - stillAt > 350 && Math.abs(vel) < 4 && !fly && (RM.on ? RM.u === 1 && !drag && Math.abs(vy) + Math.abs(vp) + v.length() < .03 : !RM.u); if (still) return; await new Promise((r) => setTimeout(r, 60)); } };
    // nobody walks through the furniture: [x, z, radius]
    const SOLID = [[-1.35, -4.75, 1.05], [-.35, -5.15, 1.0], [1.55, -6.3, .75], [-4.0, -12, .85], [3.6, -11.7, .85], [-.6, -12.55, .75], [.6, -12.55, .75]], free_ = (x, z) => { for (let k = 0; k < 3; k++) for (const [a, b, r] of SOLID) { const dx = x - a, dz = z - b, q = Math.hypot(dx, dz) || 1e-3; if (q < r) { x = a + dx / q * r; z = b + dz / q * r; } } return [clamp(x, -LIM[0], LIM[0]), clamp(z, LIM[1], LIM[2])]; }, walk = (x, z) => { const [a, b] = free_(x, z); if (F) blur(); to.set(a, EYE, b); slow_ = 3.4; };
    // everything you can use is fetched when the end of the page comes near, one thing at a time
    const extras = () => { if (TH) return TH.all; const gearP = async () => { const [buf, sl, phoneP, desk, grain] = await Promise.all([fetch(`${RT}gear.bin${V}`, { signal: AbortSignal.timeout(60000) }).then((r) => { if (!r.ok) throw new Error('gear'); return r.arrayBuffer(); }), image(`${RT}lshelf.webp${V}`), image(src('Japan/IMG_5931', 480)), image(`${RT}tex/desk.webp${V}`), image(`${RT}tex/grain.webp${V}`)]); await quiet(); const h = readGear(buf); await turn(); return makeGear(R, h, { desk: tex(desk), grain: raw(grain), light: tex(sl, { data: true }), screen: tex(phoneP), ani }); };
      TH = makeThings({ R, scene, ready, src, image, tex, note, title: (f) => { const n = note(f); return n ? n.t : titleOf(f); }, LIB, ani, phone, calm: quiet, W: RW, root: RT, V, pages: PAGES_, open: (f, a, rect) => openPhoto(f, a, rect || (() => null)), rect: (o, w, h) => box2(o, w, h), asp: () => asp, tan: lookF, slide: { go: (d) => SL.go(d), get at() { return SL.at; }, rect: () => box2(ready.wallP, PW, PH)() }, again: () => F && aimAt(F), leave: (u) => intro.close(() => leave(u)), shot, gear: gearP, body: () => CAM.copy()[0] }); TH.AL.on = card; TH.all.then(async () => { await quiet(); if (R.compileAsync) await R.compileAsync(scene, cam).catch(() => {}); marks(); }); return TH.all; };
    RM.load = () => loaded || !ready || (loaded = quiet().then(() => Promise.all([light('bk'), light('lp'), ...BACK.map((f) => image(src(f, 960)))])).then(async ([l, lp, ...pics]) => { warm(lp); ready.U.LM.value = lp; for (let i = 0; i < pics.length; i++) { await quiet(); ready.behind(pics[i], i); await new Promise((r) => setTimeout(r, 60)); } await quiet(); ready.glow(l); lit = 1e-3; await extras(); }).catch((e) => { console.warn(e); loaded = null; }));
    RM.enter = () => { if (RM.on || fly || !ready || !atEnd()) return; halt(); RM.load(); after = null; RM.on = true; RM.sy = scrollY; SL.a = SL.b = SL.at = shown(); yaw = ty = Q0; pit = tp = vy = vp = 0; p.set(...HOME); to.copy(p); v.set(0, 0, 0); went = 0; bar.classList.add('on'); hint.style.opacity = ''; document.body.classList.add('roam'); backB.focus({ preventScroll: true }); marks(); };
    const off = () => { RM.on = false; drag = null; F = null; card(); bar.classList.remove('on'); document.body.classList.remove('roam'); document.documentElement.style.cursor = ''; if (ready) ready.ring.visible = false; };
    RM.leave = (then) => { if (!RM.on) return; if (F && F.leave) F.leave(); off(); after = then || null; yaw -= 2 * Math.PI * Math.round((yaw - Q0) / (2 * Math.PI)); ty = yaw; tp = 0; to.copy(p); if (!then) look.focus({ preventScroll: true }); };
    RM.drop = () => { if (RM.on) { if (F && F.leave) F.leave(); off(); } RM.u = 0; after = null; SL.on = false; };
    RM.pose = () => { const e = soft(RM.u); cam.position.lerp(p, e); cam.rotation.set(pit * e, mix(cam.rotation.y, yaw, e), 0); cam.fov = 2 * Math.atan(mix(Math.tan(cam.fov * Math.PI / 360), lookF(), e)) * 180 / Math.PI; };
    RM.step = (dt) => { const s = dt / 1000; if (lit > 0 && lit < 1) { lit = Math.min(1, lit + s * 1.4); } if (ready) ready.U.kl.value = lit * 2.2 * soft(RM.u); if (!RM.on && !RM.u) return; if (TH) TH.step(dt);
      if (RM.on && tOf(scrollY) < 8.97) RM.leave(); RM.u = clamp(RM.u + (RM.on ? s : -s) / .95); if (!RM.u) { SL.on = false; if (after) { const f = after; after = null; f(); } }
      const w = drag ? 30 : F ? 5 : 9; [yaw, vy] = spring(yaw, ty, vy, w, s); [pit, vp] = spring(pit, tp, vp, w, s); for (const c of ['x', 'y', 'z']) [p[c], v[c]] = spring(p[c], to[c], v[c], slow_, s);
      if (ready) { const r = ready.ring, far = !F && Math.hypot(p.x - to.x, p.z - to.z) > .25, show = RM.on && RM.u > .9 && !F && (far || (over && over.floor)) ? 1 : 0; ringA += (show - ringA) * (1 - Math.exp(-dt / 90)); r.visible = ringA > .01; r.material.opacity = ringA * .75; if (far) r.position.set(to.x, .012, to.z); else if (over && over.floor) r.position.set(over.x, .012, over.z); } place_dots(); };
    // the words and buttons that belong to the thing in front of you
    const cardE = $('#card'), dotsE = $('#dots'), tour = $('#tour'); card = () => { const on = RM.on && F && F.card; cardE.classList.toggle('on', !!on); bar.classList.toggle('busy', !!on); if (!on) return; const c = F.card(), had = cardE.contains(document.activeElement) ? document.activeElement.textContent : null; $('h2', cardE).textContent = c.t; $('p', cardE).textContent = c.p; const mk = ([t, f, no, soft_]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.disabled = !!no; if (soft_) b.className = 'soft'; b.onclick = () => { f(); setTimeout(card, 0); }; return b; }; const all = c.b.map(mk), end = mk(['Step back', () => blur()]); end.className = 'back'; $('.row', cardE).replaceChildren(...all, end); if (had) { const b = [...all, end].find((q) => q.textContent === had && !q.disabled) || end; b.focus({ preventScroll: true }); } };
    const aimAt = (f) => { const q = f.pose(); to.copy(q.p); ty = near(q.yaw); tp = q.pit; slow_ = 3.8; }, use = (f, h) => { if (f.act) { if (F) blur(); f.act(); return; } if (F === f) { f.tap && h && f.tap(h); setTimeout(card, 0); return; } if (F && F.leave) F.leave(); if (!F) stand = [to.x, to.z, ty]; F = f; f.enter && f.enter(h); aimAt(f); went = 3; hint.style.opacity = 0; card(); };
    const blur = () => { if (!F) return; if (F.leave) F.leave(); const c = [to.x, to.z]; F = null; tp = 0; slow_ = 3.4; const [a, b] = free_(...(stand || c)); to.set(a, EYE, b); if (stand) ty = near(stand[2]); stand = null; card(); if (cardE.contains(document.activeElement)) backB.focus({ preventScroll: true }); };
    let made = 0; const marks = () => { if (!TH || made === TH.spots.length) return; made = TH.spots.length; const order = ['gear', 'album', 'projector', 'lamp', 'globe', 'tripod', 'prints'], L = TH.spots.slice().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      dotsE.replaceChildren(...L.map((f) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.innerHTML = '<i></i><span></span>'; b.lastChild.textContent = f.name; b.onclick = () => (f.act ? f.act() : use(f)); f.el = b; return b; })); tour.replaceChildren(...L.map((f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = f.name; b.onclick = () => { if (!f.act) return use(f); f.act(); const d = f.dot, dx = p.x - d.x, dz = p.z - d.z; ty = near(Math.atan2(dx, dz)); tp = 0; }; return b; })); };
    const place_dots = () => { if (!TH || !made) return; const o = RM.on && RM.u > .9 && !F && view.hidden ? 1 : 0; dotsE.classList.toggle('on', !!o); if (!o) return; for (const f of TH.spots) { if (!f.el) continue; const q = d3.copy(f.dot).project(cam), d = f.dot.distanceTo(cam.position), on = q.z < 1 && Math.abs(q.x) < 1.02 && Math.abs(q.y) < 1.02, m = Math.abs(q.x) < .55 && d < 9 ? 1 : 0; f.el.style.opacity = on ? 1 : 0; f.el.style.pointerEvents = on ? 'auto' : 'none'; f.el.classList.toggle('near', !!m); if (on) f.el.style.transform = `translate(${((q.x + 1) / 2 * W).toFixed(1)}px,${Math.max(118, (1 - q.y) / 2 * H).toFixed(1)}px)`; } };
    const box2 = (o, w, h) => () => { const X = [], Y = []; for (const [a, b] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const q = d3.set(a * w / 2, b * h / 2, 0).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse); if (q.z > -.05) return null; q.applyMatrix4(cam.projectionMatrix); X.push((q.x + 1) / 2 * W); Y.push((1 - q.y) / 2 * H); } const x = Math.min(...X), y = Math.min(...Y); return { x, y, w: Math.max(...X) - x, h: Math.max(...Y) - y }; };
    const find = (x, y) => { ray.setFromCamera(d3.set(x, y, 0), cam); const own_ = new Map(), Q = []; if (TH) for (const f of TH.spots) for (const m of f.hit) { own_.set(m, f); Q.push(m); } const L_ = [ready.wallP, ...ready.panels.map((g) => g.userData.pic), ...ready.backs.map((g) => g.userData.pic), ...Object.values(ready.parts).filter((m) => m.visible), ...Q], h = ray.intersectObjects(L_, false).find((q) => own_.has(q.object) || !TH || !['lamp', 'shade', 'brass', 'steel', 'ring', 'seat', 'leather', 'paper'].some((n) => ready.parts[n] === q.object)); if (!h) return null; const o = h.object, i = L_.indexOf(o), n = ready.panels.length;
      if (own_.has(o)) return { spot: own_.get(o), object: o, point: h.point }; if (!i) return { f: SLIDES[SL.at], a: 1.5, rect: box2(o, PW, PH) }; if (i <= n) return { panel: i - 1 }; if (i <= n + ready.backs.length) { const g = ready.backs[i - n - 1].userData; return { f: BACK[i - n - 1], a: 1.5, rect: box2(o, g.w, g.h) }; }
      return o === ready.parts.floor ? { floor: true, x: clamp(h.point.x, -LIM[0], LIM[0]), z: clamp(h.point.z, LIM[1], LIM[2]) } : null; };
    let lastHv = null; RM.find = find; RM.hover = () => { if (drag || !view.hidden || ++fr % 4) return; over = find(mouse.x, mouse.y); const f = over && over.spot; if (lastHv && lastHv !== f && lastHv.hover) lastHv.hover(null); if (f && f.hover) f.hover(over.object); lastHv = f; document.documentElement.style.cursor = over ? 'pointer' : 'grab'; if (TH) for (const q of TH.spots) if (q.el) q.el.classList.toggle('hot', q === f); };
    RM.tap = (e) => { if (!view.hidden || RM.u < .6) return; const h = find(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); if (!h) return; if (h.spot) { if (h.spot.id === 'prints' && !F && h.spot.hit.includes(h.object) && p.distanceTo(h.point) < 3.2) return h.spot.tap(h); return use(h.spot, h); } if (h.floor) { walk(h.x, h.z); went |= 1; tell(); } else if (h.panel >= 0) RM.leave(() => enter(h.panel)); else openPhoto(h.f, h.a, h.rect); };
    // the shutter: a real picture of the room, taken from the tripod
    const print = $('#print'), pic = $('img', print), save = $('a', print), shut = () => { print.hidden = true; document.body.classList.remove('lock'); if (print._u) { URL.revokeObjectURL(print._u); print._u = null; } if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); };
    const shot = (q) => { if (flash) return; const fl = $('#flash'); lastFocus = document.activeElement; fl.classList.add('on'); flash = setTimeout(() => { requestAnimationFrame(() => { const w = 1500, h = 1000, keep = [cam.position.clone(), cam.rotation.clone(), cam.fov, cam.aspect]; R.setPixelRatio(1); R.setSize(w, h, false); cam.position.copy(q.p); { const dx = q.p.x - q.to.x, dy = q.p.y - q.to.y, dz = q.p.z - q.to.z; cam.rotation.set(-Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(dx, dz), 0); } cam.fov = 44; cam.aspect = 1.5; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.clear(); R.render(scene, cam);
        const c = document.createElement('canvas'); c.width = 1680; c.height = 1330; const x = c.getContext('2d'); x.fillStyle = '#f1ece1'; x.fillRect(0, 0, 1680, 1330); x.drawImage(canvas, 90, 90, w, h); x.fillStyle = '#2b241c'; x.textBaseline = 'middle'; x.font = '400 58px "Cormorant Garamond",Georgia,serif'; x.fillText('A visit to the room', 90, 1210); x.textAlign = 'right'; x.fillStyle = '#74685a'; x.font = '400 28px Inter,Arial,sans-serif'; x.fillText('alstonshi.com', 1590, 1212);
        cam.position.copy(keep[0]); cam.rotation.copy(keep[1]); cam.fov = keep[2]; cam.aspect = keep[3]; layout(); setShot(T); fl.classList.remove('on'); c.toBlob((b) => { flash = null; if (!b || !RM.on) return; print._u = URL.createObjectURL(b); pic.src = save.href = print._u; print.hidden = false; document.body.classList.add('lock'); $('button', print).focus({ preventScroll: true }); }, 'image/jpeg', .92); }); }, 110); };
    $('button', print).onclick = shut; print.addEventListener('click', (e) => { if (e.target === print) shut(); }); RM.shut = shut;
    const tell = () => { if (went === 3) hint.style.opacity = 0; }, turn_ = (a, b = 0) => { ty += a; const m = F ? 1.35 : .75; tp = clamp(tp + b, -m, .75); if (Math.abs(ty - Q0) > .8) { went |= 2; tell(); } }, free = (e) => RM.on && view.hidden && print.hidden && !e.target.closest('header,#roam,#jump,#view,#card,#print');
    addEventListener('wheel', (e) => { if (!RM.on || e.ctrlKey || e.target.closest('#parts,#tour')) return; e.preventDefault(); if (!view.hidden || !print.hidden) return; const k = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1, q = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (F) { if (F.album) { if (Math.abs(q * k) > 12 && !F.album.busy) F.album.flip(q > 0 ? 1 : -1); } return; } turn_(-Math.max(-160, Math.min(160, q * k)) * .0021); }, { passive: false });
    addEventListener('touchmove', (e) => { if (RM.on && view.hidden && !e.target.closest('#parts,#tour,#card') && e.cancelable) e.preventDefault(); }, { passive: false });
    addEventListener('pointerdown', (e) => { if (!e.isPrimary || !free(e)) return; drag = { x: e.clientX, y: e.clientY, x0: e.clientX, t: performance.now(), a: 0, book: F && F.album && !F.album.busy ? F.album : null }; over = null; document.documentElement.style.cursor = 'grabbing'; });
    // over the open album a sideways drag turns the page, anywhere else it turns your head
    addEventListener('pointermove', (e) => { if (!drag || !e.isPrimary) return; const k = 2 * lookF() / H, dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k, n = performance.now(); drag.a = mix(drag.a, (drag.book ? e.clientX - drag.x : dx) / Math.max(4, n - drag.t), .4); drag.x = e.clientX; drag.y = e.clientY; drag.t = n; if (drag.book) { drag.book.drag((drag.x - drag.x0) / (Math.min(W, 1100) * .62)); return; } if (!F || F.free) turn_(dx, dy); else turn_(dx * .35, dy * .35); });
    const up = () => { if (!drag) return; const q = performance.now() - drag.t < 60 ? drag.a : 0, bk = drag.book; drag = null; if (bk) { if (bk.busy) bk.drop(q / W * 60); return; } if (RM.on && !F) { turn_(Math.max(-.9, Math.min(.9, q * 190))); document.documentElement.style.cursor = 'grab'; } else if (F && !F.free) aimAt(F); }; addEventListener("pointerup", up); addEventListener('pointercancel', up); addEventListener('blur', up);
    addEventListener('keydown', (e) => { if (!print.hidden) { if (e.key === 'Escape') { e.preventDefault(); shut(); } return; } if (!RM.on || !view.hidden || !parts.hidden || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape') { if (F) blur(); else RM.leave(); return; } if (e.key === ' ' && e.target.closest('a,button')) return; const a = { ArrowLeft: [.4, 0], ArrowRight: [-.4, 0], ArrowUp: [0, 1.1], ArrowDown: [0, -1.1] }[e.key]; if (!a && !/^(PageDown|PageUp|Home|End| )$/.test(e.key)) return; e.preventDefault(); if (!a) return; if (F) { if (F.album && a[0]) F.album.flip(a[0] > 0 ? -1 : 1); else if (a[0]) { const b = $$('.row button', cardE).filter((q) => /^(Previous|Next)/.test(q.textContent)); const q = b[a[0] > 0 ? 0 : 1]; if (q && !q.disabled) q.click(); } else blur(); return; } if (a[0]) turn_(a[0]); else { walk(to.x - Math.sin(ty) * a[1], to.z - Math.cos(ty) * a[1]); went |= 1; tell(); } });
    look.onclick = RM.enter; backB.onclick = () => RM.leave(); addEventListener('resize', () => { if (RM.on) { scrollTo(0, yOf(9)); Y = scrollY; vel = 0; if (F) requestAnimationFrame(() => F && aimAt(F)); } }); RM.info = () => ({ yaw, pit, p: p.toArray(), u: RM.u, on: RM.on, backs: ready ? ready.backs.length : 0, spots: TH ? TH.spots.map((f) => f.id) : [], focus: F && F.id, album: TH && [TH.AL.sp, TH.AL.busy], slide: SL.at, lamp: ready && ready.U.ml.value }); RM.set = (a, b, c) => { ty = yaw = a; tp = pit = b; if (c) { p.set(...c); to.copy(p); v.set(0, 0, 0); } }; RM.use = (id) => use(TH.spots.find((f) => f.id === id)); }
  // ── the way back to any part
  const PARTS = [['Opening', 0], ['Japan at night', .76], ['Dotonbori', 1.84], ['Camera', 2.16], ['Photo album', 3.38], ['Pixels', 4.2], ['Japan', 5.7], ['China', 6.4], ['Taiwan', 7.4], ['Other pages', 9]], again = $('#again'), parts = $('#parts'), menuOf = (on) => { parts.hidden = !on; again.setAttribute('aria-expanded', on); };
  PARTS.forEach(([n, t], i) => { const l = document.createElement('li'), b = document.createElement('button'), m = new Image(); b.type = 'button'; m.width = 240; m.height = 160; m.alt = ''; m.loading = 'lazy'; m.src = `${RT}jump/${i}.webp${V}`; b.append(m, n); b.onclick = () => { menuOf(false); again.focus({ preventScroll: true }); halt(); intro.wipe(() => jump(yOf(t))); }; l.append(b); $('ol', parts).append(l); });
  again.onclick = () => { menuOf(parts.hidden); if (!parts.hidden) $$('button', parts).forEach((b, i) => { const on = PARTS[i][1] <= T + .02 && (i === PARTS.length - 1 || PARTS[i + 1][1] > T + .02); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !parts.hidden) { menuOf(false); again.focus({ preventScroll: true }); } }); addEventListener('pointerdown', (e) => { if (!parts.hidden && !e.target.closest('#jump')) menuOf(false); });
  let warmed = false; const prefetch = () => { if (warmed) return; warmed = true; for (const u of [PAGES_, '/styles.css']) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.append(l); } };
  // the words beside each photograph on the wall: they change together with it
  let named = -1; const label = $('#label'), COUNTRY = (f) => f.split('/')[0];
  const name = (n) => { if (n === named) return; named = n; const q = ROOM[n], c = COUNTRY(q.f), a = $('a', label); $('h2', label).textContent = q.t; $('.place', label).textContent = q.p; exif($('.exif', label), q); a.href = `${PAGES_}#/archive?country=${encodeURIComponent(c)}`; a.textContent = `All ${LIB.filter((p) => p.c === c).length} from ${c}`; };
  function captions(T) {
    S.forEach((s, i) => s.caps.forEach((q) => { const f = T - i, w = .06, o = Math.min(q.a <= 0 ? (f >= -.02 ? 1 : 0) : ramp(q.a, q.a + w, f), 1 - ramp(q.b - w, q.b, f)); if (q.o !== o) { q.o = o; q.c.style.opacity = o; q.c.classList.toggle('live', o > .02); } }));
    const p = Math.min(phase(T), have), f = p - Math.floor(p); name(shown()); const o = ramp(5.46, 5.56, T) * (1 - ramp(8.10, 8.18, T)) * (f > 0 && f < 1 ? Math.abs(1 - 2 * f) : 1); if (label._o !== o) { label._o = o; label.style.opacity = o; label.classList.toggle('live', o > .02); }
    lay(); { const on = T > .62; if (on !== $('#jump')._on) { $('#jump')._on = on; $('#jump').classList.toggle('on', on); if (!on) menuOf(false); } } if (T > 7.4) { prefetch(); if (T > 8.6) RM.load(); }
  }

  history.scrollRestoration = 'manual'; try { const at = +sessionStorage[KEEP]; if (intro.back && at > 0) scrollTo(0, yOf(at)); else scrollTo(0, 0); delete sessionStorage[KEEP]; } catch {} place_ = () => T.toFixed(3); Y = scrollY; T = tOf(Y); for (const q of [0, .55, .8, 1.1, 1.3, 1.5, 1.7, 1.8, 1.85]) { setShot(q); await turn(); } intro.load(.99);
  // how fast is this machine?  Settle the sharpness now, not while someone scrolls
  { const g = R.getContext(), b = new Uint8Array(4), one = (t) => { setShot(t); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); }; for (const e = performance.now() + 140; performance.now() < e;) one(1.35); let ms = 0; for (const q of [1.3, 1.45, 1.62]) { let m = 1e9; for (let i = 0; i < 3; i++) { const a = performance.now(); one(q); m = Math.min(m, performance.now() - a); } ms = Math.max(ms, m); } bench0 = ms; while (!full && ms > 12.5 && qi < RAT.length - 1 && (RAT[qi + 1] > .9 || ms > 26)) { ms *= (RAT[qi + 1] / RAT[qi]) ** 1.6; ratio = RAT[++qi]; } if (qi) { city.level(qi); layout(); } } setShot(T);
  let prev = performance.now(), t0 = prev, hot = false, fr = 0;
  const dbg = window.__shot = { get T() { return T; }, yOf, go: (t) => { jump(yOf(t)); T = t; }, jump, get pull() { return pull; }, set pull(v) { aim = pull = v; }, set clock(v) { clock = v; }, info: () => ({ T, ratio, qi, bench: +bench0.toFixed(1), ms: dbg.ms, calls: R.info.render.calls, tri: R.info.render.triangles, have, at: city.pos && city.pos.map((v) => +v.toFixed(1)), f: city.f, camera: !!CAM, pixels: pxReady, room: !!ready, px: pxV && pxV.css }), hit, city, turned: () => (CAM ? CAM.angle(camAt(T)) : 0), bench: (t, n = 12) => { const g = R.getContext(), b = new Uint8Array(4); setShot(t); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); const t0 = performance.now(); for (let i = 0; i < n; i++) { setShot(t); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); } return (performance.now() - t0) / n; }, wall: () => (ready ? corners() : null), get zr() { return ZR; }, get book() { return BK; }, roam: RM, settled: () => (T < 2 ? city.have : T < 3 ? !!CAM && (T < 2.8 || !!BK) : T < 5 ? !!BK && (T < 4 || pxReady) : true), cityAt, zoomAt, u: camAt, panel: (i) => (ready ? box(ready.panels[i]) : null), get flying() { return !!fly; }, zoomTo: (i, u) => { fly = u > 0 ? { at: () => ({ p: front(i), e: soft(u) }) } : null; }, cam: () => [...cam.position.toArray(), cam.rotation.x, cam.rotation.y, cam.rotation.z, cam.fov], shown, ms: 0, size: () => [canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight] };
  const coarse = matchMedia('(hover: none)').matches;
  function frame(now) {
    if (stop) { R.dispose(); return; } requestAnimationFrame(frame); if (document.hidden) { prev = now; return; }
    const dt = Math.min(120, now - prev); prev = now; dbg.ms = mix(dbg.ms, dt, .05); if (now - t0 > 4000) quality(dt);
    if (auto && view.hidden) { ay += dt / 1000 * H * (T < 2 ? .40 : .55); scrollTo(0, ay); if (tOf(ay) >= 9) halt(); }
    // a spring without overshoot follows the scroll position: its speed has no steps, so neither has the picture
    { const w = auto ? 20 : coarse ? 26 : 8, s = dt / 1000, d = Y - scrollY, k = (vel + w * d) * s, e = Math.exp(-w * s); vel = (vel - w * k) * e; Y = scrollY + (d + k) * e; if (Math.abs(Y - scrollY) < .05 && Math.abs(vel) < 2) { Y = scrollY; vel = 0; } T = tOf(Y); }
    pulling(dt); RM.step(dt);
    if (hasMouse && RM.on) RM.hover(); else if (hasMouse && view.hidden && ++fr % 5 === 0) { const h = !!hit(mouse.x, mouse.y); if (h !== hot) { hot = h; document.documentElement.style.cursor = h ? 'pointer' : ''; } }
    setShot(T); captions(T);
  }
  document.body.classList.add('ready'); t0 = prev = performance.now(); requestAnimationFrame(frame);
  // heavy preparations wait for a moment without movement, unless they are needed right now
  let stillAt = performance.now(); const calm = async () => { if (intro.playing) return; for (let n = 0; n < 200; n++) { if (T > 1.72 || (Math.abs(vel) < 4 && performance.now() - stillAt > 260)) return; await new Promise((r) => setTimeout(r, 60)); } }; addEventListener('scroll', () => { stillAt = performance.now(); }, { passive: true });
  const rest = (async () => {
  // the room, then the other photos in page order, then the sharp versions
  { const f = await roomFiles.catch(() => new Promise((r) => setTimeout(r, 1500)).then(() => roomSet())); await calm(); ready = make(...f); } { const t = T; for (const q of [5.2, 5.7, 8.9]) setShot(q); setShot(t); }
  await camP; await calm(); { const t = T; for (const q of [2.1, 2.4, 2.6]) { setShot(q); await turn(); } setShot(t); } await bookP; await calm(); { const t = T; for (const q of [2.95, 3.3, 3.6, 3.9]) { setShot(q); await turn(); } setShot(t); }
  })(); calmly = calm; await Promise.race([rest, new Promise((r) => setTimeout(r, 1600))]); intro.ready(); await intro.opened; await rest;
  await pixels().catch(() => new Promise((r) => setTimeout(r, 1500)).then(pixels).catch(() => {})); { const t = T; for (const q of [4.3, 4.7]) setShot(q); setShot(t); }
  const retry = (f) => f().catch(() => new Promise((r) => setTimeout(r, 1500)).then(f));
  for (let k = 2; k < N; k += 2) { await Promise.all([k, k + 1].filter((q) => q < N).map((q) => retry(() => loadPhoto(q)))); have = Math.min(N - 1, k + 1); }
  if (big_ > 960) for (let k = 0; k < N; k++) await image(src(WALL[k], big_)).then((i) => { const t = tex(i), o = photos[k]; warm(t); photos[k] = t; setTimeout(() => o.dispose(), 200); }).catch(() => {});
  dbg.loaded = true;
}
