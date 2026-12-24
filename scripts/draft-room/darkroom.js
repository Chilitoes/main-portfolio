// The darkroom bench under the prints: put a blank sheet into the first tray, and one of the photographs comes up on it under the red lamp.
// Shapes and light come from darkroom.py (room/dark.glb, ldk.webp: the quiet room, ldr.webp: the red lamp). Paper, liquid and light are drawn here.
import * as THREE from 'three';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, S = (value) => ({ value }), soft = (x) => x * x * x * (x * (x * 6 - 15) + 10), part = (t, a, b) => clamp((t - a) / (b - a));
export const DARK = ['Japan/DSC_0516', 'Japan/_U5A6288', 'Japan/IMG_2564', 'China/IMG_8661', 'Japan/IMG_0544 2', 'Taiwan/IMG_4289', 'Japan/IMG_8970', 'China/IMG_3244', 'Japan/IMG_2341', 'Japan/IMG_5804 3'];
// from dark.json
const UV = [[-.17457, 0, -.06788, 0, -.17458, -.15927], [-.17457, 0, -.069, 0, -.17458, -.45678], [-.17457, 0, -.05674, 0, -.17458, .1501]], TX = -4.715, TZ = [-3.49, -4.055, -4.62], BED = .8675, WET = BED + .030, EASEL = [-4.73, .8915, -2.80], LAMP = [-4.875, 1.56, -3.955];
export const RED = `const vec3 RED=vec3(1.,.022,.009)*.62; const vec3 RL=vec3(${LAMP.map((v) => v.toFixed(3)).join()});`;
const WAVE = `uniform float t; uniform vec3 am;
  // slow rocking, and small rings of a sheet that just went in
  float wv(vec2 p,float a){ return a*(sin(p.y*17.+t*2.1)*.55+sin(p.x*23.-p.y*9.+t*2.9)*.30+sin(p.x*41.+p.y*31.-t*4.3)*.12+sin(p.y*57.-p.x*22.+t*5.6)*.07); }
  vec2 gr(vec2 p,float a){ float e=.004; return vec2(wv(p+vec2(e,0.),a)-wv(p-vec2(e,0.),a),wv(p+vec2(0.,e),a)-wv(p-vec2(0.,e),a))/(2.*e); }`;

export function makeDark(o, g, Lq, Lr) {   // g: dark.glb, Lq Lr: the two lights
  const { scene, ready, src, image, tex, note, title, calm } = o, { U, parts } = ready, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const own = { LQ: S(Lq), LR: S(Lr), wh: S(0), t: S(0), am: S(V3(0, 0, 0)), wood: S(parts.desk.material.uniforms.map.value) }, u = { ...U, ...own };
  const HEAD = `${ready.common} ${RED} uniform sampler2D LQ,LR,wood; uniform float wh; vec3 lightAt(vec2 l){ vec3 q=dec(texture2D(LQ,l).rgb); float r=texture2D(LR,l).r; return q*(1.9*dm+wh*vec3(1.42,1.35,1.24))+RED*rd*(r*r*r*8.+.03); }
    vec3 shine(vec3 P,vec3 N,vec3 V,float k){ vec3 Q=reflect(V,N),D=normalize(RL-P); float s=max(dot(Q,D),0.); return RED*rd*(pow(s,k)*k*.045+pow(s,6.)*.30)+(vec3(.75,.80,.95)*dm*.16+vec3(1.,.93,.84)*wh*.55)*smoothstep(.35,1.,Q.y); }`, TAIL = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
  const body = new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'attribute vec4 color; attribute vec2 uv1; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vC=color; vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `${HEAD} varying vec3 vP,vN; varying vec4 vC; varying vec2 vU,vL; void main(){ float k=floor(vC.a*5.+.5); if(k>4.5){ gl_FragColor=vec4(mix(vec3(.07,.008,.006),vec3(9.,.42,.14),rd),1.);${TAIL}return; }
      vec3 al=vC.rgb, L=lightAt(vL), N=normalize(vN), V=normalize(vP-cameraPosition); if(k>3.5) al=texture2D(wood,vU).rgb*vec3(2.5,2.2,1.95);
      float f=pow(1.-clamp(-dot(V,N),0.,1.),5.), oc=clamp(dot(L,vec3(.5))*1.4,0.,1.); vec3 c;
      if(k>2.5) c=al*(L*.30+shine(vP,N,V,60.)*1.6*(.35+oc)); else { float gl=k>3.5?.45:k<.5?0.:k<1.5?.35:1.; c=al*L+shine(vP,N,V,k>1.5&&k<2.5?140.:18.)*(.04+.5*f)*gl*(.2+oc); }
      gl_FragColor=vec4(c,1.);${TAIL}}` });
  // floor, wall and ribs: darker where the bench stands, red where the lamp reaches
  const spill = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, vertexShader: 'attribute vec2 uv1; varying vec2 vL; varying vec3 vP; void main(){ vL=uv1; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `${HEAD} varying vec2 vL; varying vec3 vP; void main(){ float q=texture2D(LQ,vL).g,r=texture2D(LR,vL).r; float al=vP.y<.02?.045:.055; vec2 e=smoothstep(vec2(0.),vec2(.5),vec2(vP.z+6.6,-1.2-vP.z)); float ed=e.x*e.y*(vP.y<.02?smoothstep(-2.4,-3.0,vP.x):1.-smoothstep(2.9,3.4,vP.y)); gl_FragColor=vec4(RED*rd*r*r*r*8.*al*ed,1.);${TAIL} gl_FragColor.a=mix(1.,min(1.,q*1.04),ed); }` });
  g.scene.updateMatrixWorld(true); g.scene.traverse((m) => { if (!m.isMesh) return; const s = m.material.name === 'spill'; m.material = s ? spill : body; if (s) m.renderOrder = 1; }); scene.add(g.scene);

  // ───────── the liquid in the three trays
  const wet = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, vertexShader: 'varying vec3 vP; varying vec2 vU; void main(){ vU=(uv-.5)*vec2(.490,.378); vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
    fragmentShader: `${HEAD} ${WAVE} varying vec3 vP; varying vec2 vU; void main(){ vec2 q=abs(vU)-vec2(.245,.189)+.037; float d=length(max(q,0.))-.037; if(d>0.) discard; float i=vP.z>-3.77?am.x:vP.z>-4.34?am.y:am.z; vec2 G=gr(vP.xz,i); float me=smoothstep(-.008,0.,d); vec3 N=normalize(vec3(-G.x-me*.0,1.,-G.y)),V=normalize(vP-cameraPosition); float f=.03+.97*pow(1.-clamp(-dot(V,N),0.,1.),5.);
      vec3 Q=reflect(V,N),D=normalize(RL-vP); float s=max(dot(Q,D),0.); vec3 c=RED*rd*(pow(s,700.)*8.+pow(s,60.)*.8)*(.35+f*3.)+(vec3(.70,.78,.95)*dm*.5+vec3(1.,.94,.86)*wh*1.1)*f*(.35+.65*smoothstep(.0,.9,Q.y))+(RED*rd*.05+vec3(.8,.85,.9)*wh*.10+dm*.02)*me; gl_FragColor=vec4(c,1.);${TAIL} gl_FragColor.a=.05+.10*f; }` });
  for (const z of TZ) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.490, .378), wet); m.matrixAutoUpdate = false; m.matrix.makeBasis(V3(0, 0, -1), V3(-1, 0, 0), V3(0, 1, 0)).setPosition(TX, WET, z); m.renderOrder = 4; scene.add(m); m.updateMatrixWorld(true); }

  // ───────── a sheet of paper
  const W_ = .392, H_ = .272, geo = new THREE.PlaneGeometry(W_, H_, 32, 22), BASE = new THREE.Matrix4().makeBasis(V3(0, 0, -1), V3(-1, 0, 0), V3(0, 1, 0)), one = (() => { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1, 1); return tex(c); })();
  const sheet = () => { const q = { ...u, map: S(one), dv: S(0), cu: S(new THREE.Vector4()), la: S(V3(...UV[0].slice(0, 3))), lb: S(V3(...UV[0].slice(3))), ce: S(V3(TX, TZ[0], 1)), un: S(0), sd: S(Math.random() * 40) };
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: q, side: THREE.DoubleSide, vertexShader: `uniform vec4 cu; varying vec3 vP,vN; varying vec2 vU; vec3 bend(vec2 p){ return vec3(p, cu.x*p.x*p.x+cu.y*p.y*p.y+cu.z*p.x*p.y+cu.w*p.y*p.y*p.y*4.); } void main(){ vec3 p=bend(position.xy),a=bend(position.xy+vec2(.002,0.))-p,b=bend(position.xy+vec2(0.,.002))-p; vU=position.xy; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*cross(a,b)); gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `${HEAD} ${WAVE} uniform sampler2D map; uniform float dv,un,sd; uniform vec3 la,lb,ce; varying vec3 vP,vN; varying vec2 vU;
      float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7))+sd)*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); }
      void main(){ float i=vP.z>-3.77?am.x:vP.z>-4.34?am.y:am.z; float wetK=un*smoothstep(${(WET + .001).toFixed(4)},${(WET - .001).toFixed(4)},vP.y); vec2 G=gr(vP.xz,i)*wetK, p=vU+vec2(-G.y,-G.x)*.035;
        vec3 al=vec3(.80,.785,.75); vec2 b=vec2(${(W_ / 2 - .012).toFixed(4)},${(H_ / 2 - .012).toFixed(4)}), q=p/b*.5+.5; vec2 e=smoothstep(b+.0004,b-.0004,abs(p)); float in_=e.x*e.y;
        if(dv>0.&&gl_FrontFacing){ vec3 ph=texture2D(map,vec2(q.x,1.-q.y)).rgb; float l=dot(ph,vec3(.30,.59,.11)); l=sqrt(l); // the dark parts come first, and not everywhere at once
          float n=ns(p*13.)*.6+ns(p*31.)*.3+ns(p*90.)*.1, a=.05+.50*l+.20*n, k=smoothstep(a,a+.30,dv*1.12); vec3 th=mix(vec3(.80,.785,.75),ph*.94+.012,pow(k,1.5)); al=mix(al,th,in_); }
        vec2 Pc=clamp(vP.xz,ce.xy-vec2(.150,.205),ce.xy+vec2(.150,.205)); vec2 L_=vec2(dot(la,vec3(Pc,1.)),dot(lb,vec3(Pc,1.))); vec3 L=(lightAt(L_+vec2(.0035,.0012))+lightAt(L_+vec2(-.0012,.0035))+lightAt(L_-vec2(.0035,.0012))+lightAt(L_+vec2(.0012,-.0035)))*.25*mix(vec3(1.),vec3(.56,.575,.57),ce.z); vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(vP-cameraPosition);
        float tilt=mix(clamp(.35+.65*N.y,0.,1.),1.,un); L*=tilt*(1.+wetK*wv(vP.xz,i)*(-9.)); vec3 c=al*L*mix(1.,.94,wetK)+shine(vP,N,V,22.)*.030*(1.-wetK);
        gl_FragColor=vec4(c,1.);${TAIL}}` })); m.matrixAutoUpdate = false; m.visible = false; m.frustumCulled = false; scene.add(m);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: S(0), b: S(.02) }, vertexShader: `uniform float b; varying vec2 p; void main(){ p=position.xy*(vec2(${W_},${H_})+b*4.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.); }`, fragmentShader: `uniform float a,b; varying vec2 p; void main(){ vec2 d=smoothstep(vec2(${W_ / 2},${H_ / 2})+b,vec2(${W_ / 2},${H_ / 2})-b,abs(p)); gl_FragColor=vec4(0.,0.,0.,a*d.x*d.y); }` })); sh.matrixAutoUpdate = false; sh.visible = false; sh.renderOrder = 2; scene.add(sh);
    return { m, q, sh, at: -1, mv: null, yaw: 0, y: 0, p: V3(0, 0, 0), f: null }; };
  const pool = [sheet(), sheet(), sheet(), sheet(), sheet()], M = new THREE.Matrix4(), Q_ = new THREE.Quaternion(), E = new THREE.Euler();
  // where a sheet lies: -1 on the enlarger, 0..2 in a tray; n: how many already lie below it there
  const spot = (at, n = 0) => (at < 0 ? { p: V3(...EASEL), yaw: 0 } : { p: V3(TX + (at ? .006 * (n % 3 - 1) : 0), BED + .0035 + .0012 * n, TZ[at] + (at ? .008 * (n % 2 ? 1 : -1) : -.004)), yaw: at ? .035 * (n % 2 ? 1 : -1) : 0 });
  const pose = (s, p, rx, rz, yaw, cu, near) => { s.p.copy(p); M.copy(BASE).setPosition(p); M.multiply(new THREE.Matrix4().makeRotationFromQuaternion(Q_.setFromEuler(E.set(rx, rz, yaw, 'ZYX')))); s.m.matrix.copy(M); s.m.matrixWorld.copy(M); s.m.matrixWorldNeedsUpdate = false; s.q.cu.value.set(...cu);
    const base = near < 0 ? EASEL[1] - .001 : p.y > WET ? .8615 : BED + .001, h = Math.max(0, p.y - base); s.sh.visible = s.m.visible; s.sh.material.uniforms.a.value = .42 * Math.exp(-h * 9) * (U.dm.value * .4 + own.wh.value * .6 + U.rd.value * .7); s.sh.material.uniforms.b.value = .0025 + h * .28; M.copy(BASE).setPosition(p.x + h * .12, base + .0004, p.z - h * .10); s.sh.matrix.copy(M); s.sh.matrixWorld.copy(M); s.sh.matrixWorldNeedsUpdate = false; };
  const lay = (s) => { const q = spot(s.at, s.n || 0); s.yaw = q.yaw; pose(s, q.p, 0, 0, q.yaw, [0, 0, 0, 0], s.at); s.q.un.value = s.at >= 0 ? 1 : 0; const l = UV[Math.max(0, s.at)]; s.q.la.value.set(...l.slice(0, 3)); s.q.lb.value.set(...l.slice(3)); s.q.ce.value.set(TX, TZ[Math.max(0, s.at)], s.at < 0 ? 1 : 0); };
  const amp = own.am.value, hitWater = (i, k) => { const c = 'xyz'[i]; amp[c] = Math.max(amp[c], k); };
  const go = (s, to, n, ms, then) => { s.mv = { a: spot(s.at, s.n || 0), b: spot(to, n), from: s.at, to, n, t: 0, ms, wet: s.at >= 0, then }; };
  const move = (s, dt) => { const v = s.mv; v.t = Math.min(1, v.t + dt / v.ms); const t = v.t, up = soft(part(t, 0, .34)), over = soft(part(t, .16, .74)), dn = soft(part(t, .60, 1)), lift = .155, p = V3(mix(v.a.p.x, v.b.p.x, over), mix(v.a.p.y, v.b.p.y, over) + lift * up * (1 - dn), mix(v.a.p.z, v.b.p.z, over)), hang = up * (1 - dn), lead = Math.sin(Math.PI * part(t, .52, .98)), first = Math.sin(Math.PI * part(t, 0, .44));
    // taken by its right-hand edge: the left one hangs a little behind, and goes into the liquid first at the far side
    const rx = -.16 * lead + .13 * first, rz = -.10 * first + .20 * lead; p.y += .137 * Math.abs(Math.sin(rx)) + .197 * Math.abs(Math.sin(rz)) + .012 * (lead + first);
    pose(s, p, rx, rz, mix(v.a.yaw, v.b.yaw, over), [-.55 * hang, -.30 * hang, 0, 0], v.to); const y = p.y;
    const w = y < WET + .012; if (v.from >= 0 && v.wet && !w) { v.wet = false; hitWater(v.from, .0030); } if (!v.wet && w && t > .6) { v.wet = true; hitWater(v.to, .0042); } s.q.un.value = y < WET + .02 ? 1 : 0;
    const l = UV[Math.max(0, over > .5 ? v.to : v.from)], k = UV[Math.max(0, v.from)], j = UV[v.to]; if (v.from < 0) { s.q.la.value.set(...l.slice(0, 3)); s.q.lb.value.set(...l.slice(3)); } else { s.q.la.value.set(mix(k[0], j[0], over), 0, mix(k[2], j[2], over)); s.q.lb.value.set(0, mix(k[4], j[4], over), mix(k[5], j[5], over)); }
    s.q.ce.value.set(TX, mix(TZ[Math.max(0, v.from)], TZ[v.to], over), v.from < 0 ? 1 - over : 0);
    if (t >= 1) { s.mv = null; s.at = v.to; s.n = v.n; lay(s); v.then && v.then(); } };

  // ───────── what happens: idle → in → rise → shown (the light comes on)
  const TIME = 9500; let st = 'idle', k = -1, dev = 0, cur = null, here = false, light = 0, white = false, wait = 0, asked = null, lampWas = 0; const pics = new Map(), api = { on: null };
  const get = (i) => { const f = DARK[(i + DARK.length) % DARK.length]; if (!pics.has(f)) pics.set(f, image(src(f, 960)).then(async (im) => { await calm(); const c = document.createElement('canvas'); c.width = 1110; c.height = 750; const x = c.getContext('2d'), z = Math.max(1110 / im.width, 750 / im.height); x.drawImage(im, (1110 - im.width * z) / 2, (750 - im.height * z) / 2, im.width * z, im.height * z); const t = tex(c); t.flipY = false; o.R.initTexture(t); return t; }).catch(() => { pics.delete(f); return null; })); return pics.get(f); };
  const fresh = () => { const s = pool.find((q) => q.at === -1 && !q.mv && q.m.visible) || pool.find((q) => !q.m.visible); s.at = -1; s.n = 0; s.q.dv.value = 0; s.q.map.value = one; s.f = null; s.m.visible = true; lay(s); return s; };
  const tell = () => api.on && api.on(), inTray = (i) => pool.filter((s) => s.m.visible && s.at === i && !s.mv);
  let next = fresh();
  const start = () => { if (st === 'in' || st === 'rise') return; white = false; wait = 0;
    // the sheets before move one tray on; in the last one they lie on each other
    const c = inTray(0)[0], b = inTray(1)[0]; if (b) { const old = inTray(2).sort((x, y) => x.n - y.n); if (old.length > 1) { old[0].m.visible = false; old[0].sh.visible = false; old[1].n = 0; lay(old[1]); } go(b, 2, old.length ? 1 : 0, 1500); } if (c) go(c, 1, 0, 1700);
    k++; st = 'in'; dev = 0; cur = next; const mine = cur; asked = get(k); wait = c ? 750 : 0; mine.wait = () => go(mine, 0, 0, 2100, () => { asked.then((t) => { if (!t) { k++; asked = get(k); return asked.then((q) => ready_(mine, q)); } return ready_(mine, t); }); next = fresh(); get(k + 1); }); if (!wait) { mine.wait(); mine.wait = null; } o.again(); setTimeout(tell, 0); };
  const ready_ = (s, t) => { if (!t) { st = 'idle'; return tell(); } s.q.map.value = t; s.f = DARK[(k + DARK.length) % DARK.length]; st = 'rise'; tell(); };
  const step = (dt) => { dt = Math.min(dt, 60); own.t.value = (own.t.value + dt / 1000) % 628.3; if (st === 'in' && cur.wait) { wait -= dt; if (wait <= 0) { const f = cur.wait; cur.wait = null; f(); } }
    for (const s of pool) if (s.mv) move(s, dt);
    if (st === 'rise') { dev += dt / TIME; cur.q.dv.value = clamp(dev); if (dev >= 1.10) { st = 'shown'; white = true; tell(); } }
    const rock = st === 'rise' ? .0011 * (1 - soft(part(dev, .92, 1.08))) : 0; for (const [i, c] of ['x', 'y', 'z'].entries()) { const g_ = i ? 0 : rock; amp[c] = g_ + (amp[c] - g_) * Math.exp(-dt / 850); if (amp[c] < 2e-6) amp[c] = 0; }
    // red while you are here, white when the picture is done; the room comes back when you leave
    const red = here && !white ? 1 : 0, wht = here && white ? 1 : 0, d = here ? (white ? .50 : .10) : 1, to = (u_, g_, ms) => { const x = u_.value, z = x + clamp(g_ - x, -dt / ms, dt / ms); u_.value = Math.abs(z - g_) < 1e-4 ? g_ : z; }; to(U.rd, red, 900); to(own.wh, wht, here ? 1500 : 800); to(U.dm, d, here ? 1100 : 800); if (U.rd.value !== light) { light = U.rd.value; for (const s of pool) if (s.m.visible && !s.mv) lay(s); } };
  // out of the room nothing is drawn step by step any more: the light of the room is back at once
  const rest = () => { if (here) return; U.rd.value = own.wh.value = light = 0; U.dm.value = 1; };
  const hitB = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d)); m.position.set(x, y, z); m.updateMatrixWorld(true); return m; };
  const place = { id: 'darkroom', name: 'Darkroom', dot: V3(-4.62, 1.10, -3.62), hit: [hitB(.70, 1.0, 2.66, -4.75, .5, -3.85), hitB(.34, .66, .36, -4.78, 1.24, -2.80), hitB(.24, .22, .24, -4.88, 1.60, -3.95)], tap: () => start(),
    pose: () => { const tall = o.asp() < 1; return st === 'idle' ? o.pose(V3(-4.74, tall ? .98 : 1.04, tall ? -3.30 : -3.80), V3(1, tall ? .95 : .66, 0), tall ? 1.18 : 2.75, tall ? 1.0 : 1.22) : o.pose(V3(TX, .875, TZ[0]), V3(1, 1.55, 0), tall ? .47 : .86, tall ? .40 : .43); },
    enter: () => { if (!here) lampWas = o.lampOn(); here = true; own.t.value = 0; get(k + 1); if (st === 'shown') white = true; o.lamp(false); }, leave: () => { here = false; if (lampWas) o.lamp(true); lampWas = 0; if (st === 'shown') white = false; },
    card: () => { if (st === 'in' || st === 'rise') return { t: st === 'in' ? 'Into the developer' : 'Developing', p: 'The dark parts come first. Give it a few seconds.', b: [] }; if (st === 'shown') { const f = cur.f, n = note(f); return { t: n ? n.t : title(f), p: n ? `${n.p}. ${n.d}.` : f.split('/')[0] + '.', b: [['Another sheet', start], ['Open photo', () => o.open(f, 1.5, () => null), false, true], [white ? 'Red light' : 'White light', () => { white = !white; }, false, true]] }; } return { t: 'Darkroom', p: 'Put a blank sheet into the first tray and watch a photograph appear.', b: [['Put in the paper', start]] }; } };
  return { spot: place, step, rest, api, info: () => ({ st, dev, k, f: cur && cur.f, red: U.rd.value, white: own.wh.value, room: U.dm.value, amp: amp.toArray(), sheets: pool.map((s) => [s.m.visible, s.at, s.n]) }) };
}
