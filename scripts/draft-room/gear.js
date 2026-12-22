// The camera shelf on the left wall: real models of the equipment (gear.py). Their light is baked per corner, the reflections are live.
import * as THREE from 'three';
export const GEAR = [
  { n: 'x100v', t: 'Fujifilm X100V', s: 'X100V', p: 'Fixed 23mm f/2 lens, small enough to take everywhere.', f: 'Taiwan/DSCF4224' },
  { n: 'r6', t: 'Canon EOS R6 Mark III', s: 'EOS R6 Mark III', p: 'Full frame, 32.5 megapixels. It took most of the Japan and Hong Kong trip.', f: 'Japan/_U5A6285' },
  { n: 'pocket3', t: 'DJI Osmo Pocket 3', s: 'Osmo Pocket 3', p: 'A 1-inch sensor on a gimbal, for video on the move.' },
  { n: 'ef70300', t: 'Canon EF 70-300mm f/4-5.6L IS USM', s: 'EF 70-300mm L', p: 'The long lens, for whatever is too far to walk to.' },
  { n: 'tamron', t: 'Tamron SP 24-70mm f/2.8 Di VC USD G2', s: 'Tamron 24-70mm G2', p: 'Wide to portrait at f/2.8. It took most of the Japan and Hong Kong trip, on the R6.', f: 'Hong Kong/_U5A9674' },
  { n: 'duo', t: 'iPhone Duo', s: 'iPhone Duo', p: 'For the pictures between the pictures.', f: 'Hong Kong/IMG_4973' },
];
const LT = 8;

export function readGear(buf) {
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, new DataView(buf).getUint32(0, true)))), at = 4 + new DataView(buf).getUint32(0, true), sub = (T, o, n) => ((at + o) % T.BYTES_PER_ELEMENT ? new T(buf.slice(at + o, at + o + n * T.BYTES_PER_ELEMENT)) : new T(buf, at + o, n));
  h.items = h.items.map((q) => { const p = sub(Int16Array, q.p, q.nv * 4), P = new Float32Array(q.nv * 3), c = [0, 1, 2].map((i) => (q.lo[i] + q.hi[i]) / 2), s = [0, 1, 2].map((i) => (q.hi[i] - q.lo[i]) / 65534); for (let i = 0; i < q.nv; i++) for (let j = 0; j < 3; j++) P[i * 3 + j] = c[j] + p[i * 4 + j] * s[j];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(sub(Int8Array, q.o, q.nv * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(q.nv > 65535 ? sub(Uint32Array, q.i, q.ni) : sub(Uint16Array, q.i, q.ni), 1));
    if (q.c !== undefined) { const c4 = sub(Uint8Array, q.c, q.nv * 4), L = new Uint8Array(q.nv * 4), M = new Float32Array(q.nv); for (let i = 0; i < q.nv; i++) { L.set([c4[i * 4], c4[i * 4 + 1], c4[i * 4 + 2], 255], i * 4); M[i] = c4[i * 4 + 3]; } g.setAttribute('lit', new THREE.BufferAttribute(L, 4, true)); g.setAttribute('mi', new THREE.BufferAttribute(M, 1)); }
    if (q.u !== undefined) { const u = sub(Float32Array, q.u, q.nv * 5), A = new Float32Array(q.nv * 2), B = new Float32Array(q.nv * 3); for (let i = 0; i < q.nv; i++) { A.set([u[i * 5], u[i * 5 + 1]], i * 2); B.set([u[i * 5 + 2], u[i * 5 + 3], u[i * 5 + 4]], i * 3); } g.setAttribute('wood', new THREE.BufferAttribute(A, 2)); g.setAttribute('lm', new THREE.BufferAttribute(B, 3)); }
    g.computeBoundingBox(); g.computeBoundingSphere(); return { n: q.n, g }; });
  return h;
}

// what the metal and the glass reflect: two warm strips above, the big picture far away, a dark room
function studio(R) {
  const s = new THREE.Scene(), add = (w, h, d, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c).multiplyScalar(k) })); m.position.set(x, y, z); s.add(m); };
  s.background = new THREE.Color(.012, .012, .014); add(6, .10, .22, 0, 1.5, 1.0, [1, .74, .48], 17); add(6, .5, .1, 0, 2.3, 2.6, [1, .80, .58], 1.6); add(3.2, 2.0, .1, 4.2, .6, 3.4, [.72, .84, 1], 2.2); add(1.0, 2.4, .1, -4.4, .3, 2.0, [1, .86, .70], .9); add(12, .1, 12, 0, -2.2, 0, [.5, .36, .24], .10);
  const p = new THREE.PMREMGenerator(R), t = p.fromScene(s, .012).texture; p.dispose(); return t;
}

export function makeGear(R, h, o) {   // o: desk, grain, light (shelf light map), screen (picture on the phone), ani
  const S = (value) => ({ value }), G = new THREE.Group(), env = studio(R), n = h.mats.length, D = new Float32Array(n * 8); h.mats.forEach((m, i) => { D.set([...m.c, m.r], i * 4); D.set([m.m, m.b, m.k, 0], (n + i) * 4); });
  const mt = new THREE.DataTexture(D, n, 2, THREE.RGBAFormat, THREE.FloatType); mt.needsUpdate = true; o.grain.wrapS = o.grain.wrapT = THREE.RepeatWrapping;
  const mat = (hv, mn = 0) => { const m = new THREE.MeshStandardMaterial({ envMap: env, envMapIntensity: 1 }); m.userData.hv = hv; m.customProgramCacheKey = () => 'gear'; m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { mt: S(mt), grain: S(o.grain), hv, mn: S(mn) });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 lit;attribute float mi;varying vec3 vLt,vO,vNo;flat varying float vM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLt=lit.rgb;vM=mi;vO=position;vNo=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLt,vO,vNo;flat varying float vM;uniform sampler2D mt,grain;uniform float hv,mn;vec4 A_,B_;vec3 li_;')
      .replace('#include <map_fragment>', `A_=texelFetch(mt,ivec2(int(vM+.5),0),0);B_=texelFetch(mt,ivec2(int(vM+.5),1),0);li_=max(vLt*vLt*${LT.toFixed(1)},mn*vec3(1.,.86,.70));diffuseColor.rgb=A_.rgb;if(B_.z>1.5&&B_.z<2.5)diffuseColor.rgb*=.55+.9*smoothstep(-.5,.5,sin(vO.y*700.));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=A_.a;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=B_.x;')
      .replace('#include <normal_fragment_maps>', `if(abs(B_.y)>.001){vec3 a=abs(vNo);vec2 q=a.z>a.x&&a.z>a.y?vO.xy:a.x>a.y?vO.zy:vO.xz;float le=step(B_.y,0.);vec3 g=texture2D(grain,q*mix(9.,5.2,le)).xyz-.5;vec2 e=le>.5?g.xy:vec2(g.z,-g.z);vec3 T=normalize(dFdx(vViewPosition)),B=cross(normal,T);normal=normalize(normal+(T*e.x+B*e.y)*abs(B_.y)*mix(3.,5.,le));}`)
      // the baked light takes the place of the lamps; reflections fade where little light arrives
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>\nirradiance=vec3(0.);iblIrradiance=vec3(0.);float oc_=clamp(dot(li_,vec3(.33))*1.5+.05,0.,1.);if(B_.z>.5&&B_.z<1.5){float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.5);radiance*=mix(vec3(.9,.55,1.25),vec3(.5,1.2,.8),f)*1.3;oc_=max(oc_,.5);}radiance*=oc_;`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=li_*diffuseColor.rgb*(1.-.85*B_.x)*(1.+.22*hv);'); }; return m; };
  const items = {};
  for (const q of h.items) if (q.n !== 'shelf') { const m = new THREE.Mesh(q.g, mat(S(0))); m.name = q.n; items[q.n] = m; G.add(m); }
  o.desk.wrapS = o.desk.wrapT = THREE.MirroredRepeatWrapping;
  const sh = h.items.find((q) => q.n === 'shelf'), wood = new THREE.Mesh(sh.g, new THREE.ShaderMaterial({ uniforms: { map: S(o.desk), lm: S(o.light) }, vertexShader: 'attribute vec2 wood;attribute vec3 lm;varying vec2 u;varying vec3 l;void main(){u=wood;l=lm;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform sampler2D map,lm;varying vec2 u;varying vec3 l;void main(){vec3 v=texture2D(lm,l.xy).rgb;vec3 c=texture2D(map,u*vec2(.6,.9)).rgb*vec3(1.25,1.2,1.15)*v*v*v*8.;if(l.z>.5)c=vec3(2.6,1.95,1.2);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); wood.name = 'shelf'; G.add(wood);
  // the picture on the phone
  { const { a, b } = h.screen, w = Math.hypot(b[0] - a[0], b[2] - a[2]), hh = b[1] - a[1], q = new THREE.Mesh(new THREE.PlaneGeometry(w * .97, hh * .985), new THREE.ShaderMaterial({ uniforms: { map: S(o.screen), k: S(w * .97 / (hh * .985)) }, vertexShader: 'varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', toneMapped: false, fragmentShader: `uniform sampler2D map;uniform float k;varying vec2 v;void main(){vec2 u=v;vec2 z=vec2(textureSize(map,0));float a=z.x/z.y;u=a>k?vec2(.5+(v.x-.5)*k/a,v.y):vec2(v.x,.5+(v.y-.5)*a/k);vec2 d=abs(v-.5)*vec2(k,1.);float r=.045,e=length(max(d-vec2(k*.5-r,.5-r),0.))-r;if(e>0.)discard;gl_FragColor=vec4(texture2D(map,u).rgb*.82,1.);\n#include <colorspace_fragment>\n}` })); q.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); q.rotation.y = Math.atan2(a[2] - b[2], b[0] - a[0]); q.translateZ(.0022); G.add(q); }
  const plates = new THREE.Group();
  // name plates on the front edges of the boards
  { G.add(plates); const c = document.createElement('canvas'), k = 1024; c.width = k * 2; c.height = 128 * 3; const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#EBDCC2'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '500 76px Inter,Arial,sans-serif'; GEAR.forEach((g, i) => x.fillText(g.s, k * (i % 2) + k / 2, 128 * (i >> 1) + 66)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = o.ani; const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: new THREE.Color(.62, .62, .62) }), P = [-.90, -.02, .88];
    GEAR.forEach((g, i) => { const q = new THREE.PlaneGeometry(.60, .075), u = q.attributes.uv, X = i % 2 / 2, Y = 1 - ((i >> 1) + 1) / 3; for (let j = 0; j < 4; j++) u.setXY(j, X + u.getX(j) / 2, Y + u.getY(j) / 3); const e = new THREE.Mesh(q, m); e.position.set(P[i % 3], i < 3 ? -.0225 : -.9415, .4835); plates.add(e); }); }
  const centre = Object.fromEntries(Object.entries(items).map(([k, m]) => { const b = m.geometry.boundingBox; return [k, { c: b.getCenter(new THREE.Vector3()), s: b.getSize(new THREE.Vector3()) }]; }));
  return { G, plates, items, wood, centre, env, mat };
}
