import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { makeCamera } from './cam.js';
import LIB from './photos.json';
import NOTES from './notes.json';   // what the ten wall photographs were taken with (from the original files), and where
import PATH from './path.json';   // where each picture of the flight was taken (path6.py)

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ramp = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width: 760px)').matches;
const V = '?v=20261222f';   // raise with every publish: the host caches files for up to a year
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
const KEEP = 'draft-at'; let place_ = () => 0; const leave = (href) => { try { sessionStorage[KEEP] = place_(); } catch {} location.assign(href); };
const own = (e) => e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
$$('a[data-page]').forEach((a) => a.addEventListener('click', (e) => { if (own(e)) return; e.preventDefault(); intro.close(() => leave(a.href)); }));
const exif = (e, n) => { e.replaceChildren(...[n.d, n.c, n.l].map((t) => { const p = document.createElement('p'); p.textContent = t; return p; }), (() => { const u = document.createElement('ul'); u.append(...n.s.map((t) => { const l = document.createElement('li'); l.textContent = t; return l; })); return u; })()); };
$$('.exif[data-of]').forEach((e) => exif(e, NOTES[e.dataset.of]));
const menu = $('#menu'), sheet = (on) => { document.body.classList.toggle('menu', on); menu.setAttribute('aria-expanded', on); menu.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); };
menu.onclick = () => sheet(!document.body.classList.contains('menu')); $$('#nav a').forEach((a) => a.addEventListener('click', () => sheet(false))); addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { sheet(false); menu.focus(); } });
const plain = () => { // a still page: every photograph with its details, then the three links
  document.body.classList.add('plain', 'ready'); $('#simple').hidden = true; intro.reset(); $('#label').remove();
  NOTES.forEach((n, i) => { const g = document.createElement('figure'), m = new Image(), c = document.createElement('figcaption'), h = document.createElement('h2'), p = document.createElement('p'), x = document.createElement('div'); m.src = src(n.f, 960); m.alt = n.t; m.width = 960; m.height = 640; m.loading = i ? 'lazy' : 'eager'; h.textContent = n.t; p.textContent = n.p; x.className = 'exif'; exif(x, n); c.append(h, p, x); g.append(m, c); $('#end').append(g); });
};
let stop = false;
if (reduce || new URLSearchParams(location.search).has('simple')) plain(); else start().catch((e) => { console.error(e); stop = true; plain(); });

/* ───────── one move, from Asia at night to the photographs: maps, Osaka (path traced from real map data), one photograph that
   comes into focus, the camera (live 3D), the room, and the pixels of the photograph, which are photographs themselves.
   The room:  Blender baked its light once per photograph, the page blends those bakes.
   Rules: the camera only moves straight back or straight in, never turns, and stands still while photos change. ───────── */
async function start() {
  const canvas = $('#gl'), R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.autoClear = false; canvas.addEventListener('webglcontextrestored', () => { try { const k = 'draft-gl', n = Date.now(); if (n - (+sessionStorage[k] || 0) < 20000) return; sessionStorage[k] = n; } catch {} location.reload(); });
  R.toneMapping = THREE.ACESFilmicToneMapping; R.setClearColor('#050505');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(47, 1, .05, 40), ani = Math.min(8, R.capabilities.getMaxAnisotropy());
  const D = 11, PW = 5.625, PH = 3.75, PZ = 2.42, big_ = phone ? 960 : 1920;
  const WALL = ['Japan/IMG_5583', 'Japan/DSC_0516', 'Japan/IMG_0393', 'Japan/IMG_6090', 'China/IMG_6010', 'China/IMG_3228', 'China/IMG_8661', 'Taiwan/DSCF4224', 'Taiwan/DSCF3903', 'Taiwan/DSCF4191'], N = WALL.length;
  const PAGES = ['Japan/IMG_2564', 'Japan/IMG_0496'], names = ['floor', 'wall', 'desk', 'shelf'];

  // ── loading: the page opens with the first photo, the rest follow in order
  let done = 0, all = 0, moved = performance.now(); const tick = (p) => { all++; return p.then((v) => { done++; moved = performance.now(); return v; }); };
  const image = (u, o) => fetch(u, { signal: AbortSignal.timeout(20000) }).then((r) => { if (!r.ok) throw new Error('missing ' + u); return r.blob(); }).then((b) => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', ...o }));
  const tex = (i, o = {}) => { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.generateMipmaps = !o.data; t.minFilter = o.data ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; if (o.tile) t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.anisotropy = o.data ? 1 : ani; t.needsUpdate = true; return t; };
  const canv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return tex(c); };
  const light = (k) => image(`l${k}.webp${V}`, phone ? { resizeWidth: 1024, resizeHeight: 1024, resizeQuality: 'high' } : {}).then((i) => tex(i, { data: true }));
  // draw each new picture once off screen, so its first appearance does not cost a frame
  const wq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ toneMapped: false })), ws = new THREE.Scene(), wc = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1), wt = new THREE.WebGLRenderTarget(8, 8); ws.add(wq); const warm = (t) => { R.initTexture(t); wq.material.map = t; wq.material.needsUpdate = true; R.setRenderTarget(wt); R.render(ws, wc); R.setRenderTarget(null); };
  const L = [], photos = [], pads = []; let have = 0;
  const loadPhoto = (k) => Promise.all([light(k), image(src(WALL[k], 960))]).then(([l, i]) => { L[k] = l; photos[k] = tex(i); pads[k] = canv(512, 512, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.drawImage(i, 128, 128, 256, 256); }); [l, photos[k], pads[k]].forEach(warm); });
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); let watch; const stalled = new Promise((_, no) => { watch = setInterval(() => { if (performance.now() - moved > 20000) no(new Error('loading stalled')); }, 1000); });
  // pictures of the flight: 84 places evenly spaced in log distance to the photograph; the wide set has one more between each pair from 40 to 64, where close buildings pass
  const IX = (f) => (f <= 40 ? f : 2 * f - 40), SET = { w: { n: 108, i: (f) => (f <= 40 ? f : f <= 64 ? 2 * f - 40 : f + 24), f: (k) => (k <= 40 ? k : k <= 88 ? 20 + k / 2 : k - 24) }, t: { n: 84, i: (f) => f, f: (k) => k } }, set = () => SET[tall ? 't' : 'w'];
  // ── the opening: maps, clouds and the two sequences
  const raw = (i, mip = true) => { const t = new THREE.Texture(i); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = mip ? ani : 1; t.needsUpdate = true; return t; };
  let tall = innerWidth < innerHeight; const small = (n) => (phone ? { resizeWidth: n, resizeHeight: n, resizeQuality: 'high' } : {});
  // a sequence keeps its files in memory and decodes only the frames around the one on screen
  const seq = (name) => { let count = set().n;
    const q = { blobs: [], bits: new Map(), busy: new Set(), pair: [{ k: -1, tex: null, dep: null }, { k: -1, tex: null, dep: null }], keep: null, exact: false, shown: -1, dir: 1, last: 0, kind: '' };
    q.url = (k) => ['', 'd'].map((d) => `seq/${name}${tall ? 't' : 'w'}/${d}${k}.webp${V}`);   // the picture and how far away everything in it is
    q.fetch = (k) => (q.blobs[k] ? Promise.resolve() : (() => { const at = tall; return Promise.all(q.url(k).map((u) => fetch(u, { signal: AbortSignal.timeout(25000) }).then((r) => { if (!r.ok) throw new Error('missing frame'); return r.blob(); }))).then((b) => { if (at === tall) q.blobs[k] = b; }); })());
    q.reset = () => { count = set().n; q.blobs = []; q.bits.forEach((b) => b.close()); q.bits.clear(); q.shown = -1; q.pair.forEach((p) => { if (p.tex) { p.tex.dispose(); p.dep.dispose(); } p.tex = p.dep = null; p.k = -1; }); };
    q.decode = (k) => { if (q.bits.has(k) || q.busy.has(k) || !q.blobs[k]) return null; q.busy.add(k); const blob = q.blobs[k]; return Promise.all(blob.map((x) => createImageBitmap(x, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }))).then(([i, d]) => { const b = { i, d, close: () => { i.close(); d.close(); } }; if (q.blobs[k] === blob) q.bits.set(k, b); else b.close(); }).catch(() => {}).finally(() => q.busy.delete(k)); };
    // nearest frame that has arrived, looking outwards
    q.near = (k, ok) => { for (let d = 0; d < count; d++) { if (k - d >= 0 && ok(k - d)) return k - d; if (k + d < count && ok(k + d)) return k + d; } return -1; };
    q.want = (f) => {
      const k = clamp(Math.round(f), 0, count - 1); if (k !== q.last) q.dir = Math.sign(k - q.last); q.last = k; const has = (n) => q.blobs[n], room = phone ? 9 : 15;
      for (let n = 0; n < room - 3 && q.busy.size < 4; n++) { const t = q.near(clamp(k + (n < room - 5 ? n : room - 6 - n) * q.dir, 0, count - 1), has); if (t >= 0) q.decode(t); }
      if (q.bits.size > room) [...q.bits.keys()].sort((a, b) => Math.abs(b - k) - Math.abs(a - k)).slice(0, q.bits.size - room).forEach((n) => { if (!q.pair.some((p) => p.k === n)) { q.bits.get(n).close(); q.bits.delete(n); } });
      const get = (n) => { const b = q.near(clamp(n, 0, count - 1), (m) => q.bits.has(m)); if (b < 0) return q.pair.find((p) => p.k >= 0) || null; let p = q.pair.find((p) => p.k === b); if (p) return p; const o = q.keep; p = q.pair.find((p) => p !== o) || q.pair[0]; const z = q.bits.get(b); if (!p.tex) { p.tex = raw(z.i, false); p.dep = raw(z.d, false); } else { p.tex.image = z.i; p.dep.image = z.d; p.tex.needsUpdate = p.dep.needsUpdate = true; } p.k = b; return p; };
      const i = Math.floor(clamp(f, 0, count - 1.0001)); q.keep = null; const lo = get(i); q.keep = lo; const hi = get(i + 1); q.shown = lo ? lo.k : -1; q.exact = !!lo && lo.k === i && !!hi && hi.k === i + 1; return [lo, hi];
    };
    return q;
  };
  const city = seq('b'), FULL = image(src(WALL[0], big_)).then((i) => raw(i));
  const [maps, cloudT] = await Promise.race([stalled, Promise.all([Promise.all([0, 1, 2, 3, 4].map((n) => tick(image(`map/m${n}.webp${V}`, small(1024))).then((i) => raw(i)))), tick(image(`map/cloud.webp${V}`)).then((i) => { const t = raw(i); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }), ...Array.from({ length: 14 }, (_, i) => Math.round(i * (set().n - 1) / 13)).concat(1).map((k) => tick(city.fetch(k)))])]); const fullT = await tick(FULL);
  // everything else, in the order it is needed; a coarse pass first, so that fast scrolling always has a frame near
  const order = (n, st) => { const o = []; for (let g = st; g >= 1; g = g >> 1) for (let k = 0; k < n; k += g) if (!o.includes(k)) o.push(k); if (!o.includes(n - 1)) o.unshift(n - 1); return o; };
  const pull = async (q, list) => { const l = [...list]; await Promise.all(Array.from({ length: phone ? 4 : 6 }, async () => { while (l.length && !stop) { const k = l.shift(); await q.fetch(k).catch(() => new Promise((r) => setTimeout(r, 1200)).then(() => q.fetch(k)).catch(() => {})); } })); };
  const flat = (fragmentShader, uniforms, o = {}) => { const sc = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms, vertexShader: 'varying vec2 v;void main(){v=vec2(position.x*.5+.5,.5-position.y*.5);gl_Position=vec4(position.xy,0.,1.);}', fragmentShader, ...o })); m.frustumCulled = false; sc.add(m); return sc; };
  const PRE = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const WID = [9e6, 2.2e6, 5.5e5, 1.4e5, 4.48e4], mU = { a: { value: 1 }, r: { value: WID.map(() => 1) }, cl: { value: cloudT }, fog: { value: 0 }, z: { value: 1 } }; WID.forEach((_, i) => { mU['m' + i] = { value: maps[i] }; });
  // clouds: three sheets that the view falls through
  const CLOUD = `uniform sampler2D cl;uniform float fog,z,a;vec4 clouds(vec2 v){vec2 p=(v-.5)*vec2(a,1.);vec3 c=vec3(0.);float al=0.;for(int i=0;i<4;i++){float f=float(i),s=fract(z+f*.25),k=exp2(.55-s*3.1),w=smoothstep(0.,.3,s)*(1.-smoothstep(.70,1.,s));vec2 q0=p*k*.5+vec2(f*.37,f*.61)+.5;vec4 t=texture2D(cl,q0,-.4),b=texture2D(cl,q0,3.);float d=smoothstep(.12,.95,mix(t.r,b.r,.35))*w*fog*1.05;vec3 q=mix(vec3(.060,.070,.115),vec3(.40,.42,.52),pow(t.g,1.5))*(.40+.75*b.r)+vec3(.30,.15,.05)*(1.-t.r)*.55;c=c*(1.-d)+q*d;al=al*(1.-d)+d;}float f2=smoothstep(.70,1.,fog);vec4 m=texture2D(cl,p*.16+.5+z*.02,3.);c=mix(c,mix(vec3(.105,.115,.165),vec3(.185,.185,.235),m.r)*(1.-.30*length(p)),f2);return vec4(c,mix(al,1.,f2));}`;
  const mapS = flat(`varying vec2 v;uniform float r[5];uniform sampler2D ${WID.map((_, i) => 'm' + i).join(',')};${CLOUD}float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void lay(inout vec3 c,sampler2D m,float k,bool first){vec2 p=(v-.5)*vec2(1.,1./a)*k+.5;vec3 t=texture2D(m,p).rgb;vec2 e=abs(p-.5)*2.;float q=max(e.x,e.y),f=first?1.:(1.-smoothstep(.55,.97,q))*smoothstep(3.6,1.7,k);c=mix(c,t,f);}
    void main(){vec3 c=vec3(0.);${WID.map((_, i) => `lay(c,m${i},r[${i}],${i === 0});`).join('')}float g=length((v-.5)*vec2(1.,.8));c*=1.-.35*smoothstep(.3,.8,g);if(fog>0.){vec4 k=clouds(v);c=mix(c,k.rgb,k.a);}gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/200.,1.);}`, mU);
  // the flight: along the heading, to the side, height, pitch.  It ends where the photograph was taken, looking the same way.
  const TA = 1.82, F_ = 83, KP = PATH.p, HT = Math.tan(24.5 * Math.PI / 180), PW_ = 960 / 1760, PH_ = 640 / 1760, PP = Array.from({ length: F_ + 1 }, (_, k) => KP[IX(k)]);
  const cityAt = (T) => { const u = clamp((T - 1) / (TA - 1)); return F_ * (1 - (1 - u) ** 2); }, camAt = (T) => clamp((T - 2.0) / 1.0);
  const node = (k, c) => { if (k < 0) return 2 * PP[0][c] - PP[-k][c]; if (k > F_) return 2 * PP[F_][c] - PP[2 * F_ - k][c]; return PP[k][c]; };
  const where = (f) => { const i = Math.min(F_ - 1, Math.floor(f)), t = f - i; return [0, 1, 2, 3].map((c) => { const a = node(i - 1, c), b = node(i, c), d = node(i + 1, c), e = node(i + 2, c); return b + .5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * (b - d) + e - a))); }); };
  const cU = { ta: { value: null }, tb: { value: null }, da: { value: null }, db: { value: null }, ca: { value: new THREE.Vector4() }, cb: { value: new THREE.Vector4() }, c0: { value: new THREE.Vector4() }, w: { value: 0 }, pm: { value: 0 }, pe: { value: .05 }, pl: { value: 0 }, tn: { value: new THREE.Vector2() }, tf: { value: new THREE.Vector2() }, pa: { value: fullT }, cp: { value: new THREE.Vector4() }, dp: { value: null }, od: { value: 0 }, pg: { value: 0 }, a: mU.a, cl: mU.cl, fog: { value: 0 }, z: mU.z, on: { value: 1 }, ins: { value: 1 }, vis: { value: 1 } };
  const cityS = flat(`varying vec2 v;uniform sampler2D ta,tb,da,db,pa;uniform sampler2D dp;uniform vec4 ca,cb,c0,cp;uniform vec2 tn,tf;uniform float w,pm,pg,od,pe,pl,on,ins,vis;${CLOUD}
    vec3 ray(vec2 s,float p){float c=cos(p),n=sin(p);return vec3(c-s.y*n,s.x,n+s.y*c);}
    // where a point of this view is in a stored picture: follow the ray until it meets the surface that the picture's depth describes
    vec4 see(sampler2D D,vec4 k,vec3 q){float c=cos(k.w),n=sin(k.w),z=max(q.x*c+q.z*n,.5);vec2 u=.5+vec2(q.y,q.x*n-q.z*c)/z/tf*.5;return vec4(u,z,4.*exp(6.9078*textureLod(D,clamp(u,.001,.999),0.).r));}
    vec4 find(sampler2D D,vec4 k,vec3 d){vec3 o=c0.xyz-k.xyz;float a=1./3.5,b=a,st=a/11.;vec4 h=see(D,k,o+d*3.5);
      for(int i=0;i<11;i++){b=max(a-st,1./6000.);h=see(D,k,o+d/b);if(h.z>=h.w)break;a=b;}
      for(int i=0;i<5;i++){float m=(a+b)*.5;h=see(D,k,o+d/m);if(h.z>=h.w)b=m;else a=m;}
      vec4 f=see(D,k,o+d/a),g=see(D,k,o+d/b);float x=abs(log(f.z/f.w)),y=abs(log(g.z/g.w));h=x<y?f:g;float far=1./(x<y?a:b);x=min(x,y);
      vec2 e=min(h.xy,1.-h.xy);return vec4(h.xy,smoothstep(0.,.012,min(e.x,e.y))*mix(.02,1.,exp(-max(x-.02,0.)*18.)),far);}
    // the photograph at a point of the street
    vec4 pic(vec3 p,vec3 d){float m=pm;if(pm<1.){float y=p.x*.03054-p.y*.99953;bool bank=(y>5.3&&y<14.9)||(y<-7.9&&y>-15.2);if(p.z<2.6){m=pg;if(bank)m=smoothstep(.36,1.,pg);if(bank&&d.z<-.004)p=c0.xyz+d*((.16-c0.z)/d.z);}
        if(od>0.&&!(bank&&p.z<2.6)){vec4 o=see(dp,cp,p-cp.xyz);vec2 e=min(o.xy,1.-o.xy);if(min(e.x,e.y)>0.&&o.w<150.)m*=1.-(1.-smoothstep(.45,.85,pg))*smoothstep(.07,.20,log(o.z/o.w));}}
      vec3 q=p-cp.xyz;float c=cos(cp.w),n=sin(cp.w),z=q.x*c+q.z*n;vec2 u=.5+vec2(q.y,q.x*n-q.z*c)/max(z,.01)/vec2(${PW_.toFixed(5)},${PH_.toFixed(5)})*.5,e=smoothstep(vec2(-.0001),vec2(pe),min(u,1.-u));return vec4(textureLod(pa,clamp(u,0.,1.),pl).rgb,step(.5,z)*e.x*e.y*m);}
    void main(){vec3 c=vec3(0.);vec2 s=vec2(v.x-.5,.5-v.y)*2.*tn/ins;vec3 d=ray(s,c0.w);
      float hole=1.;if(vis<1.){vec2 h=abs(v-.5)*2./ins;float m=max(h.x,h.y);hole=smoothstep(1.,1.-clamp((1.-ins)*2.6,.002,.62),m)*vis;if(hole<=0.)discard;}
      if(pm>=1.)c=pic(c0.xyz+d*60.,d).rgb;
      else if(on>0.){vec4 A=find(da,ca,d),B=find(db,cb,d);float a=(1.-w)*A.z+1e-4*(1.-w),b=w*B.z+1e-5*w;vec3 g=texture2D(ta,A.xy).rgb,h=texture2D(tb,B.xy).rgb;
        if(pm>0.){vec4 k=pic(c0.xyz+d*A.w,d),l=pic(c0.xyz+d*B.w,d);g=mix(g,k.rgb,k.a);h=mix(h,l.rgb,l.a);}c=(g*a+h*b)/max(a+b,1e-6)*on;}
      if(fog>0.){vec4 k=clouds(v);c=mix(c,k.rgb,k.a);}gl_FragColor=vec4(c*hole,hole);}`, cU, PRE);
  const FOG_ = .72, LW = Math.log(9e6), vwAt = (T) => { const f = asp > 1.5 ? 1 : asp / 1.5, u = clamp((T - .03) / .95), e = u < .18 ? u * u / .36 : u - .09; return Math.exp(mix(LW + Math.log(f), Math.log(3.6e4 * Math.max(.42, f)), e / .91)); };
  // how far away everything is from the last place: what is hidden from there must not get the photograph
  let lastAt = null; const last = () => { const at = lastAt = tall; cU.od.value = 0; image(`seq/b${at ? 't' : 'w'}/d${set().n - 1}.webp${V}`).then((i) => { if (at !== tall) return; const t = raw(i, false); if (cU.dp.value) cU.dp.value.dispose(); cU.dp.value = t; cU.od.value = 1; }).catch(() => {}); };
  const rad = (q, o) => o.set(q[0], q[1], q[2], q[3] * Math.PI / 180);
  function opening(T) {
    if (T < 1) { const w = vwAt(T); mU.r.value = WID.map((x) => w / x); mU.fog.value = FOG_ * ramp(.66, .92, T); mU.z.value = T * 1.9; R.render(mapS, cam); if (T <= .84) { if (T > .5) city.want(0); return; } }
    // through the gap in the clouds the city already grows at the speed of the map, so the view never goes blank
    const x = Math.max(0, 1 - T), f = cityAt(Math.max(1, T)), fa = tall ? .5 : 16 / 9, ty = tall ? HT : HT * 1.5 / fa, tx = ty * fa, nx = tx * Math.min(1, asp / fa), ny = ty * Math.min(1, fa / asp); cU.tf.value.set(tx, ty); cU.tn.value.set(nx, ny); cU.fog.value = T < 1 ? mU.fog.value : FOG_ * (1 - ramp(1.0, 1.14, T)); cU.ins.value = Math.exp(-(3.2 * x + 10 * x * x)); cU.vis.value = ramp(.84, 1, T); mU.z.value = T * 1.9;
    // at the last place the lens is as narrow as the photographer's, so that the photograph just fills this window, whatever its shape
    const zoom = Math.min(PW_ / nx, PH_ / ny) ** ramp(38, F_, f); cU.tn.value.multiplyScalar(zoom); rad(where(f), cU.c0.value); rad(PP[F_], cU.cp.value);
    cU.pm.value = f >= F_ ? 1 : .999 * ramp(56, 79, f); cU.pg.value = ramp(66, 82, f); if (lastAt !== tall) last(); cU.pe.value = .0001 + .06 * (1 - ramp(74, F_, f)); cU.pl.value = Math.max(0, Math.log2(fullT.image.width / PW_ * cU.tn.value.x / canvas.width));
    if (f < F_) { const n = set().i(f), [a, b] = city.want(n); cU.on.value = a ? 1 : 0; if (a) { cU.ta.value = a.tex; cU.tb.value = b.tex; cU.da.value = a.dep; cU.db.value = b.dep; rad(KP[IX(set().f(a.k))], cU.ca.value); rad(KP[IX(set().f(b.k))], cU.cb.value); cU.w.value = a.k === b.k ? 0 : clamp((n - a.k) / (b.k - a.k)); } } else cU.on.value = 0;
    R.render(cityS, cam);
  }
  // ── every pixel is a photograph: one straight zoom into the photo on the wall
  const PX = { N: 96, tx: 46, ty: 48, near: [[42, 40, 29, 91, 92], [101, 64, 39, 90, 14], [77, 23, 33, 94, 7], [86, 85, 72, 43, 76], [45, 93, 102, 82, 53]] }, N0 = PX.N, pxU = { p: { value: fullT }, m: { value: null }, at: { value: null }, nr: { value: null }, one: { value: null }, r: { value: new THREE.Vector4() }, c: { value: 1 }, g: { value: 0 }, th: { value: 0 }, tr: { value: 0 }, hv: { value: new THREE.Vector2(-9, -9) } }; let pxReady = false, pxMap = null, pxV = null;
  const pxS = flat(`varying vec2 v;uniform sampler2D p,m,at,nr,one;uniform vec4 r;uniform vec2 hv;uniform float c,g,th,tr;const float N=${N0}.;const vec2 TG=vec2(${PX.tx}.,${PX.ty}.);
    void main(){vec2 u=r.xy+v*r.zw,q=u*N,id=floor(q),f=q-id;vec3 k=pow(texture2D(p,u).rgb,vec3(2.2));
      if(g>0.){vec3 a=pow(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))),0).rgb,vec3(2.2));vec3 o=a;
        if(th>0.){int n=int(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))+vec2(N,0.)),0).r*255.+.5);vec3 av=pow(texelFetch(m,ivec2(n,int(N)),0).rgb,vec3(2.2));
          float l=max(0.,log2(240./c));vec2 e=vec2(.5)/vec2(240.,160.)*exp2(min(l,4.)),s=clamp(f,e,1.-e);vec3 t=textureLod(at,(vec2(mod(float(n),11.),floor(float(n)/11.))+s)/vec2(11.,10.),min(l,4.)).rgb;
          vec2 b=id-TG;if(abs(b.x)<2.5&&abs(b.y)<2.5){vec2 du=vec2(1.)/(c*5.);vec3 h=textureLod(nr,(b+2.+clamp(f,.004,.996))/5.,max(0.,log2(480./c))).rgb;t=mix(t,h,smoothstep(150.,240.,c));if(abs(b.x)+abs(b.y)<.5)t=mix(t,textureLod(one,f,max(0.,log2(1920./c))).rgb,smoothstep(300.,460.,c));}
          t=pow(t,vec3(2.2));vec3 x=t*mix(a/(av+.004),vec3(1.),.25);x=mix(a,x,.5+.35*th);o=mix(a,mix(x,t,tr),th);if(distance(id,hv)<.5)o*=1.25;}
        float w=clamp(c*.02,.6,7.);vec2 d=min(f,1.-f)*vec2(c,c/1.5);float edge=smoothstep(w*.5-.6,w*.5+.6,min(d.x,d.y));o*=mix(1.,edge,smoothstep(16.,40.,c));k=mix(k,o,g);}
      gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`, pxU, { glslVersion: null });
  const zoomPx = (z) => { // z: 0 the photo as the room leaves it, 1 the same view of one pixel
    const w0 = Math.min(1 / 1.1, 1 / 1.1 * asp / 1.5), h0 = w0 * 1.5 / asp, k = N0 ** -z, w = w0 * k, h = h0 * k, s = (k - 1 / N0) / (1 - 1 / N0), cx = mix((PX.tx + .5) / N0, .5, s), cy = mix((PX.ty + .5) / N0, .5, s), c = W * ratio / (w * N0), css = W / (w * N0);
    pxV = { x: cx - w / 2, y: cy - h / 2, w, h, css }; pxU.r.value.set(pxV.x, pxV.y, w, h); pxU.c.value = c; pxU.g.value = pxReady ? ramp(17, 34, css) : 0; pxU.th.value = ramp(24, 60, css); pxU.tr.value = ramp(90, 260, css); R.render(pxS, cam);
  };
  // scroll lengths of the straight way in: from the middle of the room to one pixel, at one steady speed
  const ZI = [3.52, 150, 250], zoomLen = (T) => (T < 4 ? (T - ZI[0]) * ZI[1] : (4 - ZI[0]) * ZI[1] + (T - 4) * ZI[2]), zoomAt = (T) => { const L = zoomLen(5), x = clamp(zoomLen(T) / L), a = .26, b = .24, A = 1 - a / 2 - b / 2; const I = x < a ? x * x / (2 * a) : x < 1 - b ? x - a / 2 : A - (1 - x) * (1 - x) / (2 * b); return I / A * (ZR + Math.log(N0)); }; let ZR = 1;
  const PAN = ['archive', 'about', 'contact'], form = () => (innerWidth < innerHeight ? 't' : 'w'), panelPics = () => Promise.all(PAN.map((n) => image(`panels/${n}-${form()}.webp${V}`)));
  const roomSet = () => Promise.all([loader.loadAsync('room.glb' + V), light(N), Promise.all(names.map((n) => image(`tex/${n}.webp${V}`))), Promise.all(PAGES.map((f) => image(src(f, 480)))), loadPhoto(0), loadPhoto(1), light(`s${form()}`), panelPics()]), roomFiles = roomSet(); roomFiles.catch(() => {});
  // the camera comes right after the first pictures, the mosaic later
  let CAM = null; const camFiles = () => Promise.all([loader.loadAsync('cam3.glb' + V), image(`tex/grain.webp${V}`)]), camP = camFiles().catch(() => new Promise((r) => setTimeout(r, 1500)).then(camFiles)).then(async (r) => { await intro.opened; return r; }).then(([g, n]) => { const t = raw(n); CAM = makeCamera(R, g, t, fullT); CAM.size(asp); return R.compileAsync ? (R.toneMapping = THREE.CustomToneMapping, CAM.pose(.5), R.compileAsync(CAM.sc, CAM.cam).then(() => { R.toneMapping = THREE.ACESFilmicToneMapping; })) : 0; });
  const filling = (async () => { await pull(city, order(set().n, 4)); })();
  const pixels = async () => { const [m, a, one, near] = await Promise.all([image(`px/map.png${V}`), image(`px/atlas.webp${V}`), image(src(WALL[1], big_)), Promise.all(PX.near.flat().map((n) => image(src(LIB[n].f, 480))))]); const mt = raw(m, false); mt.minFilter = mt.magFilter = THREE.NearestFilter; const c = document.createElement('canvas'); c.width = 2400; c.height = 1600; const x = c.getContext('2d'); near.forEach((i, k) => { const s = Math.max(480 / i.width, 320 / i.height), w = i.width * s, h = i.height * s; x.save(); x.beginPath(); x.rect(k % 5 * 480, Math.floor(k / 5) * 320, 480, 320); x.clip(); x.drawImage(i, k % 5 * 480 + (480 - w) / 2, Math.floor(k / 5) * 320 + (320 - h) / 2, w, h); x.restore(); }); pxU.m.value = mt; pxU.at.value = raw(a); pxU.nr.value = raw(c); pxU.one.value = raw(one); [mt, pxU.at.value, pxU.nr.value, pxU.one.value].forEach((t) => R.initTexture(t)); const d = document.createElement('canvas'); d.width = m.width; d.height = m.height; const y = d.getContext('2d', { willReadFrequently: true }); y.drawImage(m, 0, 0); pxMap = y.getImageData(0, 0, d.width, d.height); pxReady = true; };
  clearInterval(watch); let ready = null; const make = (gltf, LP, texs, pages, _a, _b, LS, pans) => { have = 1;
  const T_ = Object.fromEntries(names.map((n, i) => [n, tex(texs[i], { tile: i < 3 })]));
  const pageT = pages.map((i, k) => canv(512, 380, (x) => { x.fillStyle = '#f1ece2'; x.fillRect(0, 0, 512, 380); x.drawImage(i, 51, 53, 410, 273); const g = x.createLinearGradient(k ? 0 : 512, 0, k ? 75 : 437, 0); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 512, 380); }));

  // ── one shader for the whole room
  const v = (value) => ({ value }), U = { A: v(photos[0]), B: v(photos[1]), PA: v(pads[0]), PB: v(pads[1]), LA: v(L[0]), LB: v(L[1]), LP: v(LP), LS: v(LS), m: v(0), wl: v(.7), sl: v(0), PT: v(null), pg: v(new THREE.Vector4()) };
  const COMMON = `uniform sampler2D PA,PB,LA,LB,LP,LS,PT; uniform float m,wl,sl; uniform vec4 pg; const float PX_=4.2; const vec3 PC=vec3(0.,${PZ},${-D + .02}); const vec2 PS=vec2(${PW},${PH});
    vec3 dec(vec3 v){ return v*v*v*8.; } vec3 pad(vec2 u,float l){ u=.5+(vec2(u.x,1.-u.y)-.5)*.5; return mix(textureLod(PA,u,l).rgb,textureLod(PB,u,l).rgb,m); }`;
  const room = (o) => new THREE.ShaderMaterial({
    uniforms: { ...U, map: v(o.map || null), tint: v(new THREE.Color(...(o.tint || [1, 1, 1]))), sc: v(new THREE.Vector2(...(o.sc || [1, 1]))) }, defines: { ...(o.map && { MAP: 1 }), ...(o.gloss && { GLOSS: o.gloss.toFixed(3), ROUGH: o.rough.toFixed(3) }) },
    vertexShader: 'attribute vec2 uv1; varying vec3 vP,vN; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `${COMMON} uniform sampler2D map; uniform vec3 tint; uniform vec2 sc; varying vec3 vP,vN; varying vec2 vU,vL;
    void main(){ vec3 al=tint;
      #ifdef MAP
      vec3 tx=texture2D(map,vU*sc).rgb; al*=tx;
      #endif
      vec3 c=al*(mix(dec(texture2D(LA,vL).rgb),dec(texture2D(LB,vL).rgb),m)+wl*dec(texture2D(LP,vL).rgb)+sl*dec(texture2D(LS,vL).rgb));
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
    desk: room({ map: T_.desk, sc: [.6, .9], tint: [1.25, 1.2, 1.15], gloss: 1.1, rough: .05 }), dark: room({ tint: [.02, .02, .021], gloss: .8, rough: .08 }), shelf: room({ map: T_.shelf, tint: [1.5, 1.42, 1.35] }), paper: room({ tint: [.6, .57, .52] }),
    pagel: room({ map: pageT[0], tint: [1.1, 1.08, 1.04], gloss: .5, rough: .06 }), pager: room({ map: pageT[1], tint: [1.1, 1.08, 1.04], gloss: .5, rough: .06 }), leather: room({ tint: [.03, .022, .018], gloss: .6, rough: .1 }), cloth1: room({ tint: [.16, .19, .24] }), cloth2: room({ tint: [.24, .15, .09] }),
  };
  const parts = {}; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) { const n = o.material.name; o.material = MAT[n] || MAT.dark; parts[n] = o; } }); scene.add(gltf.scene);

  // ── the photograph on the wall, and its soft glow around the edge
  const photoM = new THREE.ShaderMaterial({ uniforms: U, toneMapped: false, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform sampler2D A,B; uniform float m; varying vec2 vU;
    void main(){ gl_FragColor=vec4(mix(texture2D(A,vU).rgb,texture2D(B,vU).rgb,m),1.);\n#include <colorspace_fragment>\n}` });
  const wallP = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), photoM); wallP.position.set(0, PZ, -D + .02); scene.add(wallP);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(PW * 1.9, PH * 1.9), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: U, vertexShader: 'varying vec2 vU; void main(){ vU=.5+(uv-.5)*1.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `${COMMON} varying vec2 vU; void main(){ vec2 d=max(abs(vU-.5)-.5,0.); float o=step(1e-6,d.x+d.y); vec3 c=pad(vU,4.5)*.5+pad(vU,5.8)*.5; vec2 e=smoothstep(.95,.6,abs(vU-.5)); gl_FragColor=vec4(pow(c,vec3(.6))*.20*o*e.x*e.y,1.); }` })); halo.position.set(0, PZ, -D + .10); scene.add(halo);

  // ── the three other pages, as lit pictures on the right-hand wall
  const PXW = 4.2, group = new THREE.Group(), dark = new THREE.MeshBasicMaterial({ color: '#0d0c0b' }), edge = new THREE.MeshBasicMaterial({ color: '#2b2621' }), bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.65, 1.05) }); scene.add(group); let panels = [];
  const hang = (pics) => { group.clear(); const P = panelBox(); panels = pics.map((im, i) => { const t = tex(im), g = new THREE.Group(), M = new THREE.ShaderMaterial({ toneMapped: false, uniforms: { map: v(t), k: v(1) }, vertexShader: 'varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D map; uniform float k; varying vec2 vU; void main(){ gl_FragColor=vec4(texture2D(map,vU).rgb*k,1.);\n#include <colorspace_fragment>\n}' });
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.h), M), bx = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; }, e = .035; pic.position.z = .012; g.add(pic); bx(P.w + e * 2, P.h + e * 2, .10, 0, 0, -.055, dark); for (const [w, h, x, y] of [[P.w + e * 2, e, 0, P.h / 2 + e / 2], [P.w + e * 2, e, 0, -P.h / 2 - e / 2], [e, P.h, P.w / 2 + e / 2, 0], [e, P.h, -P.w / 2 - e / 2, 0]]) bx(w, h, .03, x, y, .01, edge);
      bx(P.w * .46, .045, .045, 0, P.h / 2 + .20, .17, edge); bx(P.w * .43, .012, .028, 0, P.h / 2 + .173, .175, bulb); bx(.02, .02, .22, 0, P.h / 2 + .19, .06, edge);
      g.position.set(PXW, P.y, P.z[i]); g.rotation.y = -Math.PI / 2; g.userData = { pic, M, t, w: P.w, h: P.h }; group.add(g); R.initTexture(t); return g; });
    const total = P.z[2] - P.z[0] + P.w; const at = canv(1024, Math.max(64, Math.round(1024 * P.h / total)), (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); pics.forEach((im, i) => { const k = 1024 / total; x.drawImage(im, (P.z[i] - P.z[0]) * k, 0, P.w * k, P.h * k); }); }); at.flipY = false; U.PT.value = at; U.pg.value.set((P.z[0] + P.z[2]) / 2, total, P.y, -P.h); group.updateMatrixWorld(true); };
  hang(pans); [LP, LS, ...pageT, ...Object.values(T_)].forEach((t) => R.initTexture(t)); return { U, wallP, parts, hang, get panels() { return panels; } }; };
  const panelBox = () => { const t = asp < 1, w = t ? 1.02 : 2.45, h = t ? w * 844 / 390 : w * 900 / 1440, gap = t ? .20 : .34, c = -5.6; return { w, h, y: t ? 2.42 : 2.46, z: [-1, 0, 1].map((k) => c + k * (w + gap)), span: w * 3 + gap * 2 }; };

  // ── the camera: [T, distance along the room, height, field of view]. No turning anywhere.
  let W, H, asp, ratio = 1, S = [], KEYS = [];
  const spline = (K) => (t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = u * u * u * (u * (u * 6 - 15) + 10); return a.map((x, c) => mix(x, b[c], e)); };
  const layout = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; asp = W / H; R.setPixelRatio(ratio); R.setSize(W, H, false);
    const f = asp < 1 ? 58 : 47, th = Math.tan(f * Math.PI / 360), DP = D - .02, full = DP - Math.min(PH / 1.1, PW / 1.1 / asp) / (2 * th), need0 = Math.max(6.9, PW * 1.05 / (2 * th * asp)), need = asp < 1 ? need0 : Math.max(need0, PW / Math.max(.3, 1 - 2 * Math.min(330, W * .3) / W) / (2 * th * asp)), hold = Math.max(.35, D - need), hf = need0 > D - .37 ? 2 * Math.atan(PW * 1.05 / (2 * asp * (D - .37))) * 180 / Math.PI : f, hz = asp < 1 ? 1.35 : 2.15, rf = asp < 1 ? 66 : 54;
    const hy = asp < 1 ? 1.75 : 2.1; mU.a.value = asp; if (CAM) CAM.size(asp); if ((asp < 1) !== tall) { tall = asp < 1; if (ready) Promise.all([panelPics(), light(`s${form()}`)]).then(([p, l]) => { ready.hang(p); ready.U.LS.value = l; }).catch(() => {}); city.reset(); pull(city, order(set().n, 4)); }
    const PB = panelBox(), sx = -3.45, sd = 4.2 - sx, st = Math.max(PB.span * 1.10 / 2 / (sd * asp), PB.h * (asp < 1 ? 1.5 : 1.75) / 2 / sd), sf = 2 * Math.atan(st) * 180 / Math.PI;
    KEYS = (T) => { if (T < 3.5) return walk(T); if (T < 5) return dive(T); const k = hold_(T), u = clamp((T - TURN[0]) / (TURN[1] - TURN[0])), e = u * u * u * (u * (u * 6 - 15) + 10); return e <= 0 ? k : [T, mix(k[1], 5.6, e), mix(k[2], PB.y - (asp < 1 ? .30 : .12), e), 2 * Math.atan(mix(Math.tan(k[3] * Math.PI / 360), st, e)) * 180 / Math.PI, sx * e, -Math.PI / 2 * e]; }; const IN = asp < 1 ? 74 : 52, v0 = asp < 1 ? -4.9 : -8.5, walk = (T) => { const u = clamp((T - 2.3) / 1.2), w = u * 1.2, x = clamp((w - .7) / .5), e = w < .7 ? w * w * (1.6 - .6 * w) : .5782 + .4218 * (1.61 * x * (1 - x) * (1 - x) + x * x * (3 - 2 * x)); return [T, mix(v0, .35, e), mix(PZ, hy, ramp(.46, 1, u)), mix(IN, rf, ramp(.5, 1, u))]; };
    const hold_ = spline([[5.0, full, PZ, f], [5.44, hold, hz, hf], [9, hold, hz, hf]]);
    const t0 = Math.tan(rf * Math.PI / 360) * (DP - .35), t1 = th * (DP - full); ZR = Math.log(t0 / t1); const dive = (T) => { const z = Math.min(zoomAt(T), ZR), p = z / ZR, e = p * p * (3 - 2 * p), q = mix(rf, f, e); return [T, DP - t0 * Math.exp(-z) / Math.tan(q * Math.PI / 360), mix(hy, PZ, e), q]; };
    S = $$('main section').map((e) => { e.style.height = e.dataset.h + 'vh'; return { e, caps: $$('.cap', e).map((c) => ({ c, a: +(c.dataset.in || 0), b: +(c.dataset.out || 1), o: -1 })) }; }); S.forEach((s) => { s.y = s.e.offsetTop; s.h = s.e.offsetHeight; });
  };
  const RAT = [Math.min(devicePixelRatio || 1, phone ? 2 : 1.75), 1.4, 1.15, .95].filter((x, i, a) => !i || x < a[0]); let qi = 0, slow = 0; ratio = RAT[0]; layout();
  const quality = (dt) => { slow = clamp(slow + (dt > 21 ? dt / 16 : -1.2), 0, 200); if (slow > 90 && qi < RAT.length - 1) { ratio = RAT[++qi]; slow = 0; layout(); } };
  addEventListener('resize', () => { if (canvas.clientWidth !== W || canvas.clientHeight !== H) layout(); });
  const tOf = (y) => { const n = S.length - 1; for (let i = n; i >= 0; i--) if (y >= S[i].y) return i + clamp((y - S[i].y) / (i === n ? Math.max(1, S[i].h - innerHeight) : S[i].h)); return 0; };
  const yOf = (t) => { const i = Math.min(S.length - 1, Math.floor(t)); return S[i].y + (t - i) * (i === S.length - 1 ? S[i].h - innerHeight : S[i].h); };

  // photo changes: a plain cross-fade in place, each after the camera has stopped
  let T = 0, fly = null; const FADE = .16, AT = [4.5, 5.62, 5.80, 6, 6.34, 6.67, 7, 7.34, 7.67], TURN = [8.16, 8.86], phase = (T) => AT.reduce((s, c) => s + clamp((T - c) / FADE), 0), shown = () => { const k = Math.round(Math.min(phase(T), have)); return k % N; };
  function setShot(T) {
    R.clear(); const U = ready && ready.U; const zp = T >= ZI[0] && T < 5 ? zoomAt(T) - ZR : -1, inPx = zp > 0; if (T >= 2.3 && ready && !inPx) {
    let p = phase(T); p = Math.min(p, have); const i = Math.min(N - 1, Math.floor(p)), j = (i + 1) % N, b = photos[j] ? j : i, f = p - i;
    U.A.value = photos[i]; U.B.value = photos[b]; U.PA.value = pads[i]; U.PB.value = pads[b]; U.LA.value = L[i]; U.LB.value = L[b]; U.m.value = f * f * (3 - 2 * f);
    const k = KEYS(T); U.sl.value = ramp(8.0, 8.7, T) * 2.2 + .5 * (1 - ramp(3.3, 3.6, T)); cam.position.set(k[4] || 0, k[2], -k[1]); cam.rotation.set(0, k[5] || 0, 0); cam.fov = k[3]; cam.aspect = asp; if (fly) { const q = fly.at(); cam.position.lerp(q.p, q.e); cam.fov = 2 * Math.atan(Math.tan(k[3] * Math.PI / 360)) * 180 / Math.PI; } cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.render(scene, cam); }
    if (inPx) zoomPx(Math.min(1, zp / Math.log(N0))); else pxV = null;
    if (T < 2) opening(T); else if (T < 3) { if (CAM) { CAM.pose(camAt(T)); R.toneMapping = THREE.CustomToneMapping; R.clearDepth(); R.render(CAM.sc, CAM.cam); R.toneMapping = THREE.ACESFilmicToneMapping; } else opening(1.999); }
    const w = (T >= 3 && !ready) || (T > 2.02 && T < 3 && !CAM); if (w !== waiting) { waiting = w; document.body.classList.toggle('wait', w); }
  } let waiting = false;

  // ── what a click hits: the photo on the wall, or a photo in the open album
  const ray = new THREE.Raycaster(), v3 = new THREE.Vector3(), corners = () => { const a = v3.set(-PW / 2, PH / 2, 0).applyMatrix4(ready.wallP.matrixWorld).project(cam).clone(), b = v3.set(PW / 2, -PH / 2, 0).applyMatrix4(ready.wallP.matrixWorld).project(cam), x = (a.x + 1) / 2 * W, y = (1 - a.y) / 2 * H; return { x, y, w: (b.x + 1) / 2 * W - x, h: (1 - b.y) / 2 * H - y }; };
  function hit(x, y) {
    if (T >= TA - .01 && T < 2.03) return { f: WALL[0], a: 1.5, rect: () => { const k = Math.max(W / 1.5, H); return { x: (W - k * 1.5) / 2, y: (H - k) / 2, w: k * 1.5, h: k }; } };
    if (pxV) { if (pxV.css < 60 || !pxMap) return null; const X = Math.floor((pxV.x + (x + 1) / 2 * pxV.w) * N0), Y = Math.floor((pxV.y + (1 - y) / 2 * pxV.h) * N0); if (X < 0 || Y < 0 || X >= N0 || Y >= N0) return null; const n = pxMap.data[(Y * pxMap.width + X + N0) * 4], p = LIB[n]; return { f: p.f, a: p.w / p.h, cell: [X, Y], rect: () => (pxV ? { x: (X / N0 - pxV.x) / pxV.w * W, y: (Y / N0 - pxV.y) / pxV.h * H, w: pxV.css, h: pxV.css / 1.5 } : null) }; }
    if (T < 3.2 || T > 8.2 || !ready) return null; const { wallP, parts } = ready; ray.setFromCamera(v3.set(x, y, 0), cam); const h = ray.intersectObjects([wallP, ...Object.values(parts)], false)[0]; if (!h) return null; const o = h.object; if (o === wallP) return { f: WALL[shown()], a: 1.5, rect: corners };
    for (const [n, i] of [['pagel', 0], ['pager', 1]]) if (o === parts[n]) { const c = h.point.clone().project(cam), X = (c.x + 1) / 2 * W, Y = (1 - c.y) / 2 * H; return { f: PAGES[i], a: 1.5, rect: () => ({ x: X - 90, y: Y - 60, w: 180, h: 120 }) }; } return null;
  }
  const mouse = new THREE.Vector2(); let hasMouse = false, down = null; addEventListener('pointermove', (e) => { mouse.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); hasMouse = e.pointerType === 'mouse'; }, { passive: true });
  addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  addEventListener('click', (e) => { if (e.target.closest('a,button,#view,#label,#credit,#panels') || stop || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const h = hit(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); if (h) { halt(); openPhoto(h.f, h.a, h.rect); } });
  // ── menu, and Play: the page scrolls itself until you touch it
  const STOP = { top: 0, end: 9 }, play = $('#play'); let auto = false, ay = 0;
  const halt = () => { if (!auto) return; auto = false; play.textContent = 'Play'; };
  play.onclick = () => { if (auto) return halt(); auto = true; play.textContent = 'Pause'; ay = scrollY; if (tOf(ay) > 8.95) { scrollTo(0, 0); T = 0; ay = 0; } };
  for (const n of ['wheel', 'touchstart']) addEventListener(n, halt, { passive: true }); addEventListener('keydown', (e) => { if (/Arrow|Page|Home|End/.test(e.key)) halt(); });
  $$('a[href="#top"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); halt(); $('#veil').classList.add('on'); setTimeout(() => { scrollTo(0, 0); T = 0; $('#veil').classList.remove('on'); }, 260); }));
  // the panels: real links that lie exactly over the pictures; a click flies straight into the picture, then the page opens
  const spots = $$('#panels a'), pv = new THREE.Vector3(), box = (g) => { const { w, h } = g.userData, a = pv.set(-w / 2, h / 2, .012).applyMatrix4(g.matrixWorld).project(cam).clone(), b = pv.set(w / 2, -h / 2, .012).applyMatrix4(g.matrixWorld).project(cam); return { x: (a.x + 1) / 2 * W, y: (1 - a.y) / 2 * H, w: (b.x - a.x) / 2 * W, h: (a.y - b.y) / 2 * H }; };
  const lay = () => { const on = ready && T > 8.74, o = on ? ramp(8.74, 8.88, T) * (fly ? 0 : 1) : 0, pn = $('#panels'); pn.style.opacity = o; pn.classList.toggle('live', o > .02); $('#credit').style.opacity = o; $('#credit').classList.toggle('live', o > .02); if (o > 0) ready.panels.forEach((g, i) => { const r = box(g), a = spots[i]; a.style.transform = `translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px)`; a.style.width = r.w.toFixed(1) + 'px'; a.style.height = r.h.toFixed(1) + 'px'; }); };
  const front = (i) => { const g = ready.panels[i], { w, h } = g.userData, t = Math.tan(KEYS(9)[3] * Math.PI / 360), d = Math.min(w / (2 * t * asp), h / (2 * t)) * .998; return new THREE.Vector3(4.188 - d, g.position.y + h / 2 - t * d, g.position.z); }, soft = (q) => q * q * q * (q * (q * 6 - 15) + 10);
  const into = (i, dir, end) => { const g = ready.panels[i], t0 = performance.now(), ms = 950, p = front(i); let over = false;
    fly = { at: () => { const u = clamp((performance.now() - t0) / ms), q = dir > 0 ? u : 1 - u, e = soft(q); g.userData.M.uniforms.k.value = 1; if (u >= 1 && !over) { over = true; if (dir < 0) fly = null; end && end(); } return { p, e }; } }; };
  spots.forEach((a, i) => { a.addEventListener('click', (e) => { if (own(e)) return; e.preventDefault(); if (fly) return; halt(); into(i, 1, () => { try { sessionStorage['draft-in'] = i; } catch {} setTimeout(() => leave(a.href), 30); }); }); const lit = (q) => () => { if (ready && ready.panels[i] && !fly) ready.panels[i].userData.M.uniforms.k.value = q; }; a.addEventListener('pointerenter', lit(1.25)); a.addEventListener('focus', lit(1.25)); a.addEventListener('pointerleave', lit(1)); a.addEventListener('blur', lit(1)); });
  addEventListener('pageshow', (e) => { if (!e.persisted) return; intro.reset(); if (fly) into(+(sessionStorage['draft-in'] || 0), -1); });
  // fetch the files of the other pages while the panels are in view, so that they open at once
  let warmed = false; const prefetch = () => { if (warmed) return; warmed = true; for (const u of ['/', '/styles.css']) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.append(l); } };
  // the words beside each photograph on the wall: they change together with it
  let named = -1; const label = $('#label'), COUNTRY = (f) => f.split('/')[0];
  const name = (n) => { if (n === named) return; named = n; const q = NOTES[n], c = COUNTRY(q.f), a = $('a', label); $('h2', label).textContent = q.t; $('.place', label).textContent = q.p; exif($('.exif', label), q); a.href = `/#/archive?country=${c}`; a.textContent = `All ${LIB.filter((p) => p.c === c).length} from ${c}`; };
  function captions(T) {
    S.forEach((s, i) => s.caps.forEach((q) => { const f = T - i, w = .06, o = Math.min(q.a <= 0 ? (f >= -.02 ? 1 : 0) : ramp(q.a, q.a + w, f), 1 - ramp(q.b - w, q.b, f)); if (q.o !== o) { q.o = o; q.c.style.opacity = o; q.c.classList.toggle('live', o > .02); } }));
    const p = Math.min(phase(T), have), f = p - Math.floor(p); name(shown()); const o = ramp(5.34, 5.42, T) * (1 - ramp(8.10, 8.18, T)) * (f > 0 && f < 1 ? Math.abs(1 - 2 * f) : 1); if (label._o !== o) { label._o = o; label.style.opacity = o; label.classList.toggle('live', o > .02); }
    lay(); if (T > 7.4) prefetch();
  }

  [...maps, cloudT, fullT].forEach((t) => R.initTexture(t)); history.scrollRestoration = 'manual'; try { const at = +sessionStorage[KEEP]; if (intro.back && at > 0) scrollTo(0, yOf(at)); else scrollTo(0, 0); delete sessionStorage[KEEP]; } catch {} place_ = () => T.toFixed(3); T = tOf(scrollY); city.want(0); setShot(0); setShot(T);
  let prev = performance.now(), t0 = prev, hot = false, fr = 0;
  const dbg = window.__shot = { get T() { return T; }, yOf, go: (t) => { scrollTo(0, yOf(t)); T = t; }, info: () => ({ T, ratio, qi, ms: dbg.ms, calls: R.info.render.calls, tri: R.info.render.triangles, have, city: city.shown, camera: !!CAM, pixels: pxReady, room: !!ready, got: city.blobs.filter(Boolean).length, vw: vwAt(T), px: pxV && pxV.css }), hit, wall: () => (ready ? corners() : null), settled: () => (T < 1 ? city.exact || T < .5 : T < 2 ? cityAt(T) >= F_ || city.exact : T < 3 ? !!CAM : T < 5 ? pxReady : true), cityAt, zoomAt, u: camAt, panel: (i) => (ready ? box(ready.panels[i]) : null), get flying() { return !!fly; }, zoomTo: (i, u) => { fly = u > 0 ? { at: () => ({ p: front(i), e: soft(u) }) } : null; }, cam: () => [...cam.position.toArray(), cam.rotation.x, cam.rotation.y, cam.rotation.z, cam.fov], shown, ms: 0, size: () => [canvas.width, canvas.height, canvas.clientWidth, canvas.clientHeight] };
  function frame(now) {
    if (stop) { R.dispose(); return; } requestAnimationFrame(frame); if (document.hidden) { prev = now; return; }
    const dt = Math.min(120, now - prev); prev = now; dbg.ms = mix(dbg.ms, dt, .05); if (now - t0 > 4000) quality(dt);
    if (auto && view.hidden) { ay += dt / 1000 * H * (T < 2 ? .30 : .50); scrollTo(0, ay); if (tOf(ay) >= 9) halt(); }
    const want = tOf(scrollY); T += (want - T) * (1 - Math.exp(-dt / (T < 3 ? 90 : 110))); if (Math.abs(want - T) < .0002) T = want;
    if (hasMouse && view.hidden && ++fr % 5 === 0) { const h = !!hit(mouse.x, mouse.y); if (h !== hot) { hot = h; document.documentElement.style.cursor = h ? 'pointer' : ''; } }
    setShot(T); captions(T);
  }
  document.body.classList.add('ready'); intro.ready(); t0 = prev = performance.now(); requestAnimationFrame(frame);
  // the room, then the other photos in page order, then the sharp versions
  await intro.opened; ready = make(...await roomFiles.catch(() => new Promise((r) => setTimeout(r, 1500)).then(() => roomSet()))); { const t = T; for (const q of [3.2, 5.6, 8.9]) setShot(q); setShot(t); }
  await camP; { const t = T; for (const q of [2.1, 2.6, 2.95]) setShot(q); setShot(t); }
  await filling; await pixels().catch(() => new Promise((r) => setTimeout(r, 1500)).then(pixels).catch(() => {})); { const t = T; for (const q of [4.2, 4.7]) setShot(q); setShot(t); }
  const retry = (f) => f().catch(() => new Promise((r) => setTimeout(r, 1500)).then(f));
  for (let k = 2; k < N; k += 2) { await Promise.all([k, k + 1].filter((q) => q < N).map((q) => retry(() => loadPhoto(q)))); have = Math.min(N - 1, k + 1); }
  if (big_ > 960) for (let k = 0; k < N; k++) await image(src(WALL[k], big_)).then((i) => { const t = tex(i), o = photos[k]; warm(t); photos[k] = t; setTimeout(() => o.dispose(), 200); }).catch(() => {});
  dbg.loaded = true;
}
$('#simple').onclick = () => { stop = true; plain(); scrollTo(0, 0); };
