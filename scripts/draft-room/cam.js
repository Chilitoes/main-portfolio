// The camera, live: cam3.glb (made by cam3.py) with the light of a small studio around it.
// The camera turns once around itself on its stand, comes apart on the way and is whole again at the end; then straight in through the lens.
import * as THREE from 'three';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * t * (t * (t * 6 - 15) + 10); }, lg = (a, b, t) => Math.exp(mix(Math.log(a), Math.log(b), t));
const EX = [-13.4, -12.1, -10.9, -9.5, -8.3, -6.9, -5.7, -4.7, -3.6, -2.5, -1.5], MID = [-1.70, -1.52, -1.33, -1.30, -.96, -.92, -.74, -.91, -.52, -.37, -.10];
const BL = Array.from({ length: 11 }, (_, i) => [.603 * Math.cos(i / 11 * 2 * Math.PI), -.945 + .0052 * i, .603 * Math.sin(i / 11 * 2 * Math.PI), i / 11 * 2 * Math.PI]);
const LENS = { lens0: ['g1', -1.56], lens1: ['g3', -1.30], lens2: ['g6', -.74], lens3: ['g9', -.38] }, SHEET = 2.0;
const F = { chrome: [.62, .61, .59, .27, 1, .05], black: [.018, .018, .020, .36, 0, .06, .25], anod: [.030, .030, .034, .30, .6, 0, 0, .55], alu: [.56, .57, .60, .24, 1, 0, 0, .65], brass: [.78, .53, .22, .22, 1, 0, 0, .55], gold: [.95, .66, .27, .2, 1], rubber: [.014, .014, .015, .62, 0, .16], leather: [.016, .015, .015, .50, 0, -1], inner: [.006, .006, .007, .75, 0], steel: [.42, .43, .45, .30, 1, 0, 0, .7], red: [.30, .008, .012, .35, 0, 0, .3], white: [.75, .74, .70, .5, 0], amber: [.9, .38, .04, .5, 0], blade: [.20, .205, .22, .30, .95], screw: [.5, .5, .5, .25, 1], pane: [.01, .012, .03, .05, 0, 0, 1] };
// same tone curve as the path traced pictures
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', 'vec3 CustomToneMapping( vec3 color ) { color=max(color*toneMappingExposure,0.); return mix(color,.6+.4*(1.-exp(-(color-.6)/.4)),step(.6,color)); }');

export function makeCamera(R, gltf, grain, photo) {
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .02, 200); cam.rotation.x = Math.PI / 2;
  // ── the studio: soft boxes far away, pink and blue from the canal at the sides
  const env = new THREE.Scene(), box = (p, s, c, k, look = [0, -5, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Vector3(...c).multiplyScalar(k) } }, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform vec3 c;void main(){vec2 e=1.-smoothstep(.12,.5,abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}' })); m.position.set(...p); m.up.set(0, 0, 1); m.scale.set(...s, 1); m.lookAt(...look); env.add(m); };
  box([-2, -9, 17], [30, 16], [1, .95, .88], 9); box([-20, -10, 4], [9, 26], [1, .28, .50], 11); box([21, -7, 3], [8, 26], [.30, .52, 1], 13); box([6, -36, 14], [26, 7], [1, .93, .85], 11); box([-16, -34, -2], [6, 22], [1, .82, .70], 6); box([0, -12, -16], [26, 8], [.45, .5, .9], 1.6);
  const pm = new THREE.PMREMGenerator(R), tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping; sc.environment = pm.fromScene(env, 0, .1, 200, { size: 256, position: new THREE.Vector3(0, -4, 0) }).texture; R.toneMapping = tm; pm.dispose();
  const iC = { value: new THREE.Matrix4() }, uR = { value: new THREE.Matrix3() };
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  const mat = (n) => {
    const [r, g, b, ro, me, bump = 0, coat = 0, spin = 0] = F[n] || F.black, m = new THREE.MeshPhysicalMaterial({ roughness: ro, metalness: me, clearcoat: coat, clearcoatRoughness: .12, vertexColors: true, side: n === 'blade' ? THREE.DoubleSide : THREE.FrontSide }); m.color.setRGB(r, g, b, THREE.LinearSRGBColorSpace); if (spin) m.anisotropy = spin;
    m.onBeforeCompile = (s) => {
      s.uniforms.grain = { value: grain }; s.uniforms.iC = iC; s.uniforms.uR = uR; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 oP,oN;uniform mat4 iC;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{mat4 oM=iC*modelMatrix;oP=(oM*vec4(position,1.)).xyz-vec3(0.,oM[3].y,0.);oN=normal;}');
      let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 oP,oN;uniform sampler2D grain;uniform mat3 uR;
        vec3 tri(float k){vec3 w=pow(abs(oN),vec3(6.));w/=w.x+w.y+w.z;vec3 q=oP*k;return texture2D(grain,q.yz).rgb*w.x+texture2D(grain,q.xz).rgb*w.y+texture2D(grain,q.xy).rgb*w.z;}`)
        .replace('#include <color_fragment>', '')
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor*=.88+.24*tri(.21).z;`)
        .replace('#include <normal_fragment_maps>', bump ? `#include <normal_fragment_maps>\n{vec3 g=tri(${bump < 0 ? '1.25' : '5.3'})*2.-1.;vec3 d=${bump < 0 ? 'vec3(g.x,g.y,g.x*.6)*.40' : `vec3(g.z,-g.z,g.z)*${bump.toFixed(3)}`};normal=normalize(normal+(viewMatrix*vec4(uR*(d-oN*dot(d,oN)),0.)).xyz);}` : '#include <normal_fragment_maps>')
        .replace('#include <lights_fragment_begin>', `${spin ? `{vec3 q=normalize(vec3(oP.x,0.,oP.z)+1e-5);if(abs(oN.y)<.7)q=vec3(0.,1.,0.);vec3 T=(viewMatrix*vec4(uR*q,0.)).xyz;T=normalize(T-normal*dot(T,normal));material.anisotropyT=T;material.anisotropyB=normalize(cross(normal,T));material.anisotropy=${spin.toFixed(2)};material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));}` : ''}\n#include <lights_fragment_begin>`)
        .replace('#include <aomap_fragment>', `{float ao=max(.10,vColor.r),nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.indirectDiffuse*=ao;float so=saturate(pow(nv+ao,exp2(-12.*material.roughness-1.))-1.+ao);so=mix(so,ao*ao,.55);reflectedLight.indirectSpecular*=so;\n#ifdef USE_CLEARCOAT\nclearcoatSpecularIndirect*=so;\n#endif\n}`);
      s.fragmentShader = f;
    }; m.customProgramCacheKey = () => n; return m;
  };
  const piv = new THREE.Group(), inn = new THREE.Group(); sc.add(piv); piv.add(inn);
  const M = {}, G = {}, grp = (n) => G[n] || (inn.add(G[n] = new THREE.Group()), G[n]), glass = [], blades = [], found = [];
  gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) found.push(o); });
  for (const o of found) {
    let n = o.name, p = o; while (!/[|]/.test(p.userData.name || p.name) && p.parent && p.parent !== gltf.scene) p = p.parent; n = (p.userData.name || p.name); const mw = o.matrixWorld.clone(); let [g, m] = n.split('|');
    if (!m) { const q = n.match(/^(g\d+|b[a-z]+|blade\d+|lens\d)(chrome|black|anod|alu|brass|gold|rubber|leather|inner|steel|red|white|amber|blade|screw|pane|glass)/); [g, m] = q ? [q[1], q[2]] : ['body', 'black']; }
    o.removeFromParent(); mw.decompose(o.position, o.quaternion, o.scale);
    if (m === 'glass') {
      const [par, y] = LENS[g], film = { lens0: [1.33, 410], lens1: [1.33, 340], lens2: [1.36, 470], lens3: [1.33, 380] }[g];
      const gm = new THREE.MeshPhysicalMaterial({ envMap: sc.environment, color: 0, roughness: .02, metalness: 0, ior: 1.52, iridescence: 1, iridescenceIOR: film[0], iridescenceThicknessMinimum: film[1], iridescenceThicknessMaximum: film[1], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, vertexColors: false }); gm.defines = { ...gm.defines };
      o.material = gm; o.renderOrder = 5; grp(par).add(o); glass.push({ o, par, y, m: gm });
    } else if (m === 'blade') { const k = +g.slice(5), h = new THREE.Group(); h.position.set(...BL[k].slice(0, 3)); h.add(o); o.material = M.blade ||= mat('blade'); grp('g5').add(h); blades.push([h, BL[k][3]]); }
    else { o.material = M[m] ||= mat(m); grp(g).add(o); }
  }
  // ── the dark sheet behind it, open only where the light goes in; and the photograph in the front glass
  const bU = { open: { value: 0 } }, sheet = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.ShaderMaterial({ transparent: true, toneMapped: false, side: THREE.DoubleSide, uniforms: bU, vertexShader: 'varying vec2 v;void main(){v=vec2(position.x,position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float open;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float r=length(v),k=1.-smoothstep(0.,1.,r/12.);vec3 c=mix(vec3(.030,.029,.036),vec3(.118,.113,.140),k);float a=mix(1.,smoothstep(.97,1.0,r),open);gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,a);}' })); sheet.rotation.x = Math.PI / 2; sheet.position.y = SHEET; sheet.renderOrder = -2; sc.add(sheet);
  const RD = .672, YD = -1.535, pU = { t: { value: photo }, s: { value: new THREE.Vector2(1, 1) }, vg: { value: 1 }, al: { value: 1 } };
  const disc = new THREE.Mesh(new THREE.CircleGeometry(RD, 128), new THREE.ShaderMaterial({ transparent: true, toneMapped: false, uniforms: pU, vertexShader: 'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform sampler2D t;uniform vec2 s;uniform float vg,al;void main(){vec2 u=v*s+.5;u=1.-abs(1.-mod(vec2(u.x,1.-u.y),2.));vec3 c=pow(texture2D(t,u).rgb,vec3(2.2))*mix(1.,vg,smoothstep(${(RD * .72).toFixed(4)},${RD},length(v)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),al);}` })); disc.rotation.x = Math.PI / 2; disc.position.y = YD; disc.renderOrder = 1; grp('g1').add(disc);

  const st = {}; let asp = 1, tall = false;
  const size = (a) => { asp = a; tall = a < 1; const F0 = tall ? 46 : 34, th = Math.tan(F0 * Math.PI / 360), half = RD / Math.hypot(1, a); st.F0 = F0; st.d0 = half / th * .985; st.ph = 2 * half * Math.max(1, a / 1.5) * .985; };
  // u: 0 the photograph fills the screen · .15 the whole camera · .15-.74 once around, apart in the middle · 1 through the lens
  const lin = (x, a = .16) => { x = clamp(x); const A = 1 - a; return (x < a ? x * x / (2 * a) : x < 1 - a ? x - a / 2 : A - (1 - x) * (1 - x) / (2 * a)) / A; };
  const angle = (u) => 2 * Math.PI * lin((u - .14) / .60);
  const pose = (u) => {
    const e = sm(.17, .36, u) * (1 - sm(.52, .72, u)), go = clamp((u - .73) / .27), q = tall ? .52 : 1, ax = .42 * sm(.74, .90, u);
    for (let i = 0; i < 11; i++) grp('g' + i).position.y = (EX[i] - MID[i]) * (q * sm(.17 + .006 * i, .31 + .005 * i, u) * (1 - sm(.52 + .005 * (10 - i), .67 + .005 * (10 - i), u)) + ax);
    grp('btop').position.z = .54 * e; grp('bknob').position.z = 1.0 * e; grp('bbase').position.z = -.62 * e; grp('bback').position.y = 1.02 * q * e; if (G.bback) G.bback.position.z = 0;
    const cy = mix(-.55, -6.1 * q, e), th = angle(u); piv.position.set(0, cy, 0); piv.rotation.z = th; inn.position.set(0, -cy, 0); piv.updateMatrixWorld(true); iC.value.copy(inn.matrixWorld).invert(); uR.value.setFromMatrix4(inn.matrixWorld);
    const FAR = tall ? 11.5 : 5.6, back = sm(0, .15, u), out = sm(.12, .26, u), v = new THREE.Vector3(0, YD - lg(st.d0, FAR, back), 0), A = tall ? [0, -21, 3.2] : [0, -11.2, 1.7], B = tall ? [0, -37, 9] : [0, -29.5, 6.4], fE = tall ? 35 : 26.5; let f = mix(st.F0, fE, out), ty = mix(0, cy, out);
    const w = [0, 1, 2].map((c) => mix(A[c], B[c], e)); v.lerp(new THREE.Vector3(...w), out);
    if (go > 0) { const a = sm(0, .50, go), g = (go < .2 ? go * go / .4 : go - .1) / .9; v.set(0, mix(w[1], SHEET + .1, g), w[2] * (1 - a)); f = mix(fE, tall ? 74 : 52, sm(.15, .80, go)); }
    const s = out * (1 - sm(0, .5, go)), tv = Math.tan(f * Math.PI / 360), d = Math.max(.6, ty - v.y), sx = 0, sz = -v.z / d / (2 * tv) + (tall ? .05 : .03) * s; sheet.position.y = SHEET + 7 * e;
    let near = 9; for (const y of [...EX.map((_, i) => MID[i] - .15 + G['g' + i].position.y), -.4]) if (y + .5 > v.y) near = Math.min(near, Math.max(0, y - v.y)); near = go > 0 || u < .14 ? clamp(near * .5, .012, 6) : 1.2;
    cam.position.copy(v); cam.fov = f; cam.aspect = asp; cam.near = near; cam.far = Math.max(60, near * 400); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = 2 * sx / asp; cam.projectionMatrix.elements[9] = 2 * sz; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
    const cl = .545 * sm(.19, .33, u) * (1 - sm(.80, .89, u)); for (const [h, a] of blades) h.rotation.set(.012 * Math.cos(a), -a - cl, .012 * Math.sin(a));
    glass.forEach((g, k) => { const dist = g.y + G[g.par].position.y - v.y; let q = go > 0 ? clamp((dist - .15) / 1.5) : 1; if (k === 0 || g.o.parent === G.g1) q = Math.min(q, mix(0, .07, sm(.04, .15, u)) + .93 * sm(.18, .30, u)); g.m.envMapIntensity = q * 1.1; g.o.visible = q > .002; });
    pU.al.value = 1 - sm(.17, .27, u); pU.vg.value = mix(1, .10, sm(0, .10, u)); disc.visible = u < .28; const h = mix(st.ph, Math.max(st.ph, 2 * RD * 1.03), sm(0, .13, u)); pU.s.value.set(1 / (h * 1.5), 1 / h); bU.open.value = sm(.80, .92, u);
  };
  sc.environmentIntensity = 1; size(1.7);
  // the whole camera once more, for the desk of the album
  const copy = () => { pose(.73); return [inn.clone(true), iC, uR]; };
  return { sc, cam, size, pose, copy, G, angle, open: () => bU.open.value };
}
