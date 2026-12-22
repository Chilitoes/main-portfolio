// The photo album on the desk: out of one photograph, one page turns, into the next photograph.
// Units: a page is 3 wide and 2.3 high. x to the right, y away from the reader, z up from the desk. The page is bent by arc length, so nothing on it is ever stretched.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const PW = 3, PH = 2.3, FW = 2.25, FH = 1.5;                     // page, photograph
const X0 = .5, Y0 = -.60, GUT = .42, NS = 56, NY = 10, ZF = .20;        // photograph: distance from the spine and height on the page; width of the bent part; height of the flat part
const rest = (s) => { const q = clamp(1 - s / GUT); return .95 * q * q; };
// the bent part ends a little nearer to the spine than its length
let LOST = 0, RISE = 0; for (let i = 0; i < 400; i++) { const p = rest((i + .5) / 400 * PW); LOST += (1 - Math.cos(p)) * PW / 400; RISE += Math.sin(p) * PW / 400; } const ZS = ZF - RISE;

export function makeBook(R, o) {
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .05, 60), S = (value) => ({ value });
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; sc.background = new THREE.Color(0x050404);
  const lamp = new THREE.SpotLight(0xffe2bd, 560, 0, .52, .95, 2); lamp.position.set(-5.6, 6.2, 10.5); lamp.target.position.set(-.3, -.1, 0); lamp.castShadow = true; lamp.shadow.mapSize.set(o.phone ? 1024 : 2048, o.phone ? 1024 : 2048); lamp.shadow.radius = o.phone ? 5 : 8; lamp.shadow.bias = -.0006; lamp.shadow.normalBias = .012; lamp.shadow.camera.near = 6; lamp.shadow.camera.far = 22; sc.add(lamp, lamp.target);
  sc.add(new THREE.HemisphereLight(0xcfd8ff, 0x53402c, .62)); sc.environment = o.env || null; sc.environmentIntensity = .16;
  o.desk.wrapS = o.desk.wrapT = THREE.MirroredRepeatWrapping; o.grain.wrapS = o.grain.wrapT = THREE.RepeatWrapping;

  // ── the desk
  const wood = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .5, map: o.desk }); wood.onBeforeCompile = (s) => {
    s.uniforms.grain = S(o.grain); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vD;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=position.xy;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vD;uniform sampler2D grain;').replace('#include <map_fragment>', `vec3 tx=texture2D(map,vD/vec2(7.2,4.8)+vec2(.46,.30)).rgb;float g=texture2D(grain,vD*vec2(.35,2.6)).z;tx*=.86+.28*g;
      vec2 b=abs(vD-vec2(0.,-.02))-vec2(3.13,1.26);float d=length(max(b,0.))+min(max(b.x,b.y),0.);float ao=mix(.28,1.,smoothstep(-.06,.42,d))*mix(.80,1.,smoothstep(0.,1.6,d));diffuseColor.rgb=pow(tx,vec3(1.08))*vec3(.92,.86,.82)*ao;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=.40+.35*(1.-smoothstep(.02,.25,tx.r));'); };
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(34, 26), wood); desk.receiveShadow = true; sc.add(desk);

  // ── cover and the pages below
  const skin = new THREE.MeshStandardMaterial({ color: new THREE.Color(.030, .019, .014), roughness: .55, bumpMap: o.grain, bumpScale: 1.2 }), cover = new THREE.Mesh(new RoundedBoxGeometry(PW * 2 + .22, PH + .20, .055, 3, .027), skin); cover.position.z = .03; cover.castShadow = cover.receiveShadow = true; sc.add(cover);
  const line = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const x = c.getContext('2d'); for (let i = 0; i < 128; i++) { const l = i % 6 < 1 ? 118 : 196 + (i * 37 % 23); x.fillStyle = `rgb(${l},${l * .95 | 0},${l * .86 | 0})`; x.fillRect(0, i, 8, 1); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = o.ani; return t; })(), edge = new THREE.MeshStandardMaterial({ map: line, roughness: .9 });
  const prof = []; { let x = 0, z = ZS; for (let i = 0; i <= NS; i++) { prof.push([x, z]); const p = rest((i + .5) / NS * PW); x += Math.cos(p) * PW / NS; z += Math.sin(p) * PW / NS; } }
  for (const d of [1, -1]) { const P = [], U = [], q = (a, b, c, e) => { for (const v of d > 0 ? [a, b, c, a, c, e] : [a, c, b, a, e, c]) { P.push(v[0] * d, v[1], v[2]); U.push(v[3] || 0, v[2] * 5.2); } }, B = .055, y0 = -PH / 2, y1 = PH / 2, sk = .05;
    for (let i = 0; i < NS; i++) { const [xa, za] = prof[i], [xb, zb] = prof[i + 1], ea = za - .006, eb = zb - .006; q([xa, y0 - sk * .6, B], [xb, y0 - sk * .6, B], [xb, y0, eb], [xa, y0, ea]); q([xb, y1 + sk * .6, B], [xa, y1 + sk * .6, B], [xa, y1, ea], [xb, y1, eb]); }
    const [xe, ze] = prof[NS]; q([xe + sk, y0 - sk * .6, B], [xe + sk, y1 + sk * .6, B], [xe, y1, ze - .006], [xe, y0, ze - .006]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); const m = new THREE.Mesh(g, edge); m.castShadow = m.receiveShadow = true; sc.add(m); }

  // ── a page: paper with a caption, and the photograph itself on top, straight from its file
  const paper = (n, left) => { const k = o.phone ? 300 : 400, c = document.createElement('canvas'); c.width = PW * k; c.height = PH * k; const x = c.getContext('2d'), fx = (left ? PW - X0 - FW : X0) * k, fy = (PH / 2 - Y0) * k; x.fillStyle = '#efe9dc'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = 'rgba(60,48,36,.20)'; x.lineWidth = k * .004; x.strokeRect(fx - k * .012, fy - FH * k - k * .012, FW * k + k * .024, FH * k + k * .024);
    x.fillStyle = '#2b241c'; x.font = `400 ${k * .125}px "Cormorant Garamond",Georgia,serif`; x.textBaseline = 'alphabetic'; x.fillText(n.t, fx, fy + k * .185); x.fillStyle = '#74685a'; x.font = `400 ${k * .062}px Inter,Arial,sans-serif`; x.fillText(`${n.p}, ${n.d.split(' ').slice(-1)[0]}`, fx, fy + k * .31); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = o.ani; t.flipY = false; return t; };
  const thru = S(0);   // light that comes through the page while it stands up
  const page = (k, left, side) => { const u = { pht: S(o.photos[k]), raw: S(0), thru }, m = new THREE.MeshStandardMaterial({ side, roughness: .8, map: paper(o.notes[k], left) }); if (k === 0 || k === 3) u.thru = S(0); m.customProgramCacheKey = () => 'page' + left; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.uniforms.grain = S(o.grain);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 sy;varying vec2 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS=sy;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vS;uniform sampler2D pht,grain;uniform float raw,thru;')
        .replace('#include <map_fragment>', `vec2 pq=vec2(${left ? `${PW.toFixed(1)}-vS.x` : 'vS.x'},vS.y);diffuseColor.rgb=texture2D(map,vec2(pq.x/${PW.toFixed(1)},.5-pq.y/${PH.toFixed(2)})).rgb*(.965+.07*texture2D(grain,pq*1.7).z);
          vec2 fq=(pq-vec2(${(left ? PW - X0 - FW : X0).toFixed(3)},${Y0.toFixed(3)}))/vec2(${FW.toFixed(3)},${FH.toFixed(3)});fq.y=1.-fq.y;vec2 fd=min(fq,1.-fq)/max(fwidth(fq),vec2(1e-6));float fi=clamp(min(fd.x,fd.y)+.5,0.,1.);vec3 ph=texture2D(pht,fq).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,pow(ph,vec3(2.2)),fi);diffuseColor.rgb*=mix(.42,1.,smoothstep(0.,.46,vS.x));`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.88,.46,fi);')
        
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(.34,.25,.16)*thru;').replace('#include <dithering_fragment>', 'gl_FragColor.rgb=mix(gl_FragColor.rgb,ph,raw*fi);'); }; m.userData.u = u; return m; };
  // geometry of one sheet; t: 0 lies on the right, 1 lies on the left. The outer edge goes first and the lower corner before the upper one
  const sheet = (up) => { const n = (NS + 1) * (NY + 1), g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), Q = new Float32Array(n * 2), I = []; for (let j = 0; j <= NY; j++) for (let i = 0; i <= NS; i++) { const k = j * (NS + 1) + i; Q[k * 2] = i / NS * PW; Q[k * 2 + 1] = (j / NY - .5) * PH; if (i < NS && j < NY) I.push(k, k + 1, k + NS + 2, k, k + NS + 2, k + NS + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('sy', new THREE.BufferAttribute(Q, 2)); g.setAttribute('uv', new THREE.BufferAttribute(Q, 2)); g.setIndex(I); let was = -1;
    const bend = (t) => { if (t === was) return; was = t; const lag = .30, cr = .10; for (let j = 0; j <= NY; j++) { let x = 0, z = ZS + up; const c = 1 - j / NY; for (let i = 0; i <= NS; i++) { const k = (j * (NS + 1) + i) * 3; P[k] = x; P[k + 1] = (j / NY - .5) * PH; P[k + 2] = z; const s = (i + .5) / NS, q = clamp(t * (1 + lag + cr) - lag * (1 - s) - cr * (1 - c)), e = q * q * (3 - 2 * q), a = rest(s * PW), f = mix(a, Math.PI - a, e); x += Math.cos(f) * PW / NS; z += Math.sin(f) * PW / NS; } } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }; return { g, bend }; };
  const add = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; sc.add(o); return o; };
  const right = sheet(0), left = sheet(0), turn = sheet(.0045); right.bend(0); left.bend(1); turn.bend(0);
  const mL = page(0, true, THREE.BackSide), mA = page(1, false, THREE.FrontSide), mK = page(2, true, THREE.BackSide), mB = page(3, false, THREE.FrontSide); add(right.g, mB); add(left.g, mL); add(turn.g, mA); add(turn.g, mK).castShadow = false;

  // ── the camera from the scene before lies beside it, with the lens up
  let prop = null; const place = (g, iC, uR) => { const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3()), k = 1.72 / z.x, h = new THREE.Group(), i = new THREE.Group(); i.add(g); g.position.set(-c.x, -b.max.y, -c.z); h.add(i); i.rotation.x = -Math.PI / 2; h.scale.setScalar(k); prop = { h, iC, uR }; g.traverse((o) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = false; } }); sc.add(h); size(asp); };

  // ── views: w is the width of the picture on the page, tilt how far the head leans back
  let asp = 1.7, v1 = { w: 10, x: 0, y: 0, tilt: .5 }, fill = 2; const F = 30 * Math.PI / 180, cx = PW / 2;
  const size = (a) => { asp = a; const tall = a < 1; fill = FW / 1.1 * Math.min(1, a / 1.5); v1 = tall ? { w: Math.max(4.7, 7.2 * a), x: .98, y: .42, tilt: .40 } : { w: Math.max(9.2, 5.9 * a), x: -1.42 * clamp((a - 1) / .6), y: -.62, tilt: .56 }; cam.aspect = a; if (prop) { prop.h.position.set(...(tall ? [1.45, 2.95, .02] : [-4.72, .92, .02])); prop.h.rotation.z = tall ? -.10 : .24; prop.h.updateMatrixWorld(true); } };
  const PX = X0 + FW / 2 - LOST, PY = Y0 + FH / 2;
  // q: 0 the photograph fills the screen, 1 the whole book (below 0: closer still)
  const look = (q, z = ZF) => { const w = fill * Math.exp(q * Math.log(v1.w / fill)), k = Math.max(0, (w - fill) / (v1.w - fill)) ** 1.7, t = v1.tilt * sm(.10, 1, q), x = mix(PX, v1.x, k), y = mix(PY, v1.y, k), d = w / (2 * Math.tan(F / 2) * asp);
    cam.fov = 30; cam.position.set(x, y - Math.sin(t) * d, z + Math.cos(t) * d); cam.up.set(0, 1, 0); cam.lookAt(x, y, z); cam.near = Math.max(.02, d * .2); cam.far = d + 26; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
  let turned = 0;
  const draw = (q, t, withProp) => { turned = t; turn.bend(t); look(q, t > .5 ? ZF : ZF + .0045); const near = 1 - sm(0, .42, q); mA.userData.u.raw.value = t < .5 ? near : 0; mB.userData.u.raw.value = t > .5 ? near : 0; thru.value = 4 * t * (1 - t); if (prop) { prop.h.visible = withProp; if (withProp) { const g = prop.h.children[0].children[0]; prop.iC.value.copy(g.matrixWorld).invert(); prop.uR.value.setFromMatrix4(new THREE.Matrix4().extractRotation(g.matrixWorld)); } } R.render(sc, cam); };
  // which photograph lies under the pointer, and where it is on the screen
  const p = new THREE.Vector3(), scr = (x, y, W, H) => { p.set(x, y, ZF).project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
  const at = (left, W, H) => { const a = left ? -(X0 + FW - LOST) : X0 - LOST, c = [[a, Y0], [a + FW, Y0], [a, Y0 + FH], [a + FW, Y0 + FH]].map(([x, y]) => scr(x, y, W, H)), X = c.map((q) => q[0]), Y = c.map((q) => q[1]), x = Math.min(...X), y = Math.min(...Y); return { x, y, w: Math.max(...X) - x, h: Math.max(...Y) - y }; };
  const hit = (X, Y, W, H) => { p.set(X, Y, .5).unproject(cam).sub(cam.position); const k = (ZF - cam.position.z) / p.z, x = cam.position.x + p.x * k, y = cam.position.y + p.y * k, s = Math.abs(x) + LOST, l = x < 0; if (k < 0 || s < X0 || s > X0 + FW || y < Y0 || y > Y0 + FH) return null; if (turned > .02 && turned < .98) return null; const n = l ? (turned > .5 ? 2 : 0) : turned > .5 ? 3 : 1; return { n, rect: () => at(l, W, H) }; };
  size(asp); return { sc, cam, draw, size, hit, place, at, get zr() { return Math.log(v1.w / fill); } };
}
