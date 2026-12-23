/* Kerbside: the 3D models made in Blender (scripts/kerbside-3d) and how they are drawn.

   buses3d.bin holds every model: "KB3E", length of the header, header (JSON),
   then per model the vertices (position in half millimetres, normal, colour +
   baked shade, kind of surface, moving part, how far it bends) and the
   triangles (solid ones first, glass after), see pack() in bus.py. Each type of
   bus comes in three designs: "SD", "SD2", "SD3" and so on, "lo" for the simple
   version. The header also says where people can sit and stand; crowd() puts
   them there. One shader draws everything on a
   bus: wheels roll and steer, doors slide, the back of a bendy bus turns, lamps
   light up. If the file can't be read, live-buses.js and trees.js keep using
   their own simple shapes. */
(() => {
  const URL_ = "buses3d.bin.gz?v=1.4.0";
  const G = { uNight: { value: 0 }, uEye: { value: null }, uSun: { value: null }, uGhost: { value: 1 }, uAmb: { value: [1, 1, 1] }, uSunC: { value: [1, 1, 1] }, uSkyH: { value: [.90, .94, .96] }, uSkyZ: { value: [.42, .64, .88] }, uGlow: { value: [0, 0, 0] }, uSunAz: { value: [-1, 0] } };
  // take over the light of this hour (sky.js)
  G.sky = (V) => { G.uNight.value = V.night; G.uSun.value?.set(...V.sun); G.uAmb.value = V.amb.map((v, i) => v / [.655, .69, .745][i]); G.uSunC.value = V.sunC.map((v, i) => v / [.62, .555, .43][i]); G.uSkyH.value = V.h; G.uSkyZ.value = V.z; G.uGlow.value = V.glow; G.uSunAz.value = V.az; };
  const VERT = `
    attribute vec4 aCol; attribute vec4 aKind;
    uniform float uDoor, uBend, uSteer, uRoll, uHitch; uniform vec3 uAxle;
    varying vec3 vN, vP; varying vec4 vC; varying float vK, vSide;
    void main() {
      vec3 p = position, n = normal; float part = aKind.y;
      if (part > .5 && part < 3.5) {
        float ax = part < 1.5 ? uAxle.x : part < 2.5 ? uAxle.y : uAxle.z, c = cos(uRoll), s = sin(uRoll);
        p.x -= ax; p.z -= .5;
        p.xz = vec2(c * p.x + s * p.z, c * p.z - s * p.x); n.xz = vec2(c * n.x + s * n.z, c * n.z - s * n.x);
        if (part < 1.5) { float sy = p.y > 0. ? 1.08 : -1.08, cs = cos(uSteer), ss = sin(uSteer); p.y -= sy; p.xy = vec2(cs * p.x - ss * p.y, ss * p.x + cs * p.y); n.xy = vec2(cs * n.x - ss * n.y, ss * n.x + cs * n.y); p.y += sy; }
        p.x += ax; p.z += .5;
      } else if (part > 7.5) {
        float o = min(1., uDoor * 5.), m = smoothstep(.12, 1., uDoor);
        p.y += .085 * o; p.x += (part < 8.5 ? .56 : -.56) * m;
      }
      vSide = position.y; vK = aKind.x;
      float a = uBend * aKind.z / 255.;
      if (aKind.z > 0.) { float c = cos(a), s = sin(a); p.x -= uHitch; p.xy = vec2(c * p.x - s * p.y, s * p.x + c * p.y); n.xy = vec2(c * n.x - s * n.y, s * n.x + c * n.y); p.x += uHitch; }
      vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vN = mat3(modelMatrix) * n; vC = aCol;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`;
  const FRAG = `
    precision highp float;
    uniform float uNight, uBrake, uAlpha, uGhost; uniform vec2 uInd; uniform vec3 uEye, uSun, uAmb, uSunC, uSkyH, uSkyZ, uGlow; uniform vec2 uSunAz;
    varying vec3 vN, vP; varying vec4 vC; varying float vK, vSide;
    vec3 sky(vec3 r) {
      vec3 day = r.z > 0. ? mix(uSkyH + vec3(.03, .01, 0.), uSkyZ + vec3(.10, .06, .02), pow(r.z, .55)) : mix(vec3(.80, .81, .80), vec3(.36, .38, .39), min(1., -r.z * 2.2)) * uAmb;
      vec3 nt = r.z > 0. ? mix(vec3(.30, .27, .26), vec3(.06, .08, .13), pow(r.z, .4)) : vec3(.10, .10, .11);
      float w = max(dot(r.xy, uSunAz) / max(length(r.xy), .001), 0.);
      return mix(day, nt, uNight) + (r.z > 0. ? uGlow * w * w * (1. - r.z * .8) : vec3(0.));
    }
    void main() {
      float K = floor(vK + .5); vec3 V = normalize(uEye - vP), n = normalize(vN); bool in_ = !gl_FrontFacing; if (in_) n = -n;
      float ao = vC.a; vec3 c = vC.rgb;
      if (in_ && K < 1.5) { c = vec3(.66, .70, .70); K = 6.; }
      float d = max(0., dot(n, uSun)), h = n.z * .5 + .5;
      vec3 amb = mix(mix(vec3(.50, .50, .50), vec3(.74, .77, .80), h) * uAmb, mix(vec3(.24, .24, .27), vec3(.36, .40, .50), h), uNight);
      vec3 sun = mix(vec3(.52, .50, .45) * uSunC, vec3(.05, .06, .08), uNight);
      vec3 o = c * (amb * ao + sun * d * smoothstep(.15, .65, ao)); float a = 1.;
      vec3 r = reflect(-V, n); float f = pow(1. - max(0., dot(n, V)), 5.), sp = pow(max(0., dot(r, uSun)), 90.) * (1. - uNight) * min(1., uSunC.r);
      if (K == 1.) o = mix(o, sky(r), (.05 + .5 * f) * ao) + sp * .55 * ao;                         // paint
      else if (K == 8.) o = mix(o, sky(r) * c * 1.25, .45 * ao) + sp * .5;                          // metal
      else if (K == 2.) { float m = .16 + .84 * f; o = mix(c * mix(.55, .30, uNight), sky(r), m) + sp * .8; a = mix(mix(.40, .20, uNight), 1., min(1., f * 1.3 + .05)); }   // glass
      else if (K == 3.) { float on = mix(.72, 1.15, uNight); o = mix(o, vec3(1., .985, .94) * on, .85); }   // head lamps
      else if (K == 4. || K == 9.) { float b = max(uBrake, K == 4. ? .30 * uNight : 0.); o = mix(o * (K == 9. ? .55 : .9), vec3(1., .16, .10), b); }
      else if (K == 5.) { float b = vSide > 0. ? uInd.x : uInd.y; o = mix(o * .75, vec3(1., .66, .12) * 1.1, b); }
      else if (K == 6.) o = mix(c * (.52 + .62 * ao) + c * sun * d * .35, c * vec3(1., .93, .80) * (.42 + .62 * ao), uNight);          // inside
      else if (K == 7.) o = mix(o, vec3(1., .96, .86), max(.25, uNight));                             // lights on the ceiling
      gl_FragColor = vec4(o, a * uAlpha * uGhost);
    }`;

  let T = null, P = null;
  // Unpack one model: numbers are stored one kind after the other, positions as steps, triangles as distance from the newest vertex.
  function unpack(buf, base, m) {
    const b = new Uint8Array(buf, base + m.a), N = m.nv, I = m.no + m.ng, pos = new Float32Array(N * 3), nrm = new Int8Array(N * 4), col = new Uint8Array(N * 4), kind = new Uint8Array(N * 4), idx = new Uint16Array(I); let o = 0;
    for (let k = 0; k < 3; k++) { let p = 0; for (let i = 0; i < N; i++) { const z = b[o + i] | b[o + N + i] << 8; p = (p + (z & 1 ? ~(z >> 1) : z >> 1)) << 16 >> 16; pos[i * 3 + k] = p / 2000; } o += 2 * N; }
    for (let k = 0; k < 3; k++, o += N) for (let i = 0; i < N; i++) nrm[i * 4 + k] = b[o + i];
    for (let k = 0; k < 4; k++, o += N) for (let i = 0; i < N; i++) col[i * 4 + k] = b[o + i];
    for (let k = 0; k < 3; k++, o += N) for (let i = 0; i < N; i++) kind[i * 4 + k] = b[o + i];
    for (let i = 0, hw = 0; i < I; i++) { const c = b[o + i] | b[o + I + i] << 8; idx[i] = hw - c; if (!c) hw++; }
    return { pos, nrm, col, kind, idx };
  }
  function wrap(THREE, d) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(d.pos, 3));
    g.setAttribute("normal", new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(d.nrm, 4), 3, 0, true));
    g.setAttribute("aCol", new THREE.BufferAttribute(d.col, 4, true));
    g.setAttribute("aKind", new THREE.BufferAttribute(d.kind, 4, false));
    g.setIndex(new THREE.BufferAttribute(d.idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
    return g;
  }
  function geometry(THREE, buf, base, m) {
    const g = wrap(THREE, unpack(buf, base, m));
    g.addGroup(0, m.no, 0); if (m.ng) g.addGroup(m.no, m.ng, 1);
    return g;
  }

  // ── People on board ──
  // Eight figures (four sitting, four standing) in different clothes, one for
  // every place in the bus, in MIX different orders. Drawing the first n of an
  // order fills the bus: seats first, then the aisle.
  const MIX = 4, SHIRTS = [0xd9dde0, 0x2f4a72, 0xb5483f, 0x3f7f73, 0xe0b04a, 0x6c5a8e, 0x23282e, 0x86a7c4, 0xd98a7a, 0x59743f, 0xf0efe9, 0x9a3f63], LEGS = [0x23272e, 0x39465c, 0x6d6458, 0x4a4f55, 0x2d3a52, 0x8d8a82], SKINS = [0xe3b48f, 0xd29d74, 0xb87f58, 0x8a5a3c, 0xe9c3a3], HAIRS = [0x17140f, 0x1e1a18, 0x2b211b, 0x4a3527, 0x8b8a88];
  const rng = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const crowds = new Map();
  function crowd(key) {
    if (crowds.has(key)) return crowds.get(key);
    const { THREE, head, buf, base } = T, { sit, stand } = head[key], rnd = rng([...key].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)), pick = (l) => l[Math.floor(rnd() * l.length)];
    const fig = T.fig ||= Object.fromEntries(Object.keys(head).filter((k) => k.startsWith("p_")).map((k) => [k, unpack(buf, base, head[k])]));
    const who = [...sit.map((p) => ({ p, f: fig["p_sit" + "aabbcd"[Math.floor(rnd() * 6)]] })), ...stand.map((p) => ({ p, f: fig["p_st" + "abcd"[Math.floor(rnd() * 4)]] }))];
    const N = who.reduce((s, w) => s + w.f.pos.length / 3, 0), d = { pos: new Float32Array(N * 3), nrm: new Int8Array(N * 4), col: new Uint8Array(N * 4), kind: new Uint8Array(N * 4) }; let at = 0;
    for (const w of who) {
      const { f, p } = w, n = f.pos.length / 3, up = p[2] < 1 && p[4] !== undefined && who.indexOf(w) >= sit.length, a = up ? p[4] * .7 + rnd() * .5 : (rnd() - .5) * .5, c = Math.cos(a), s = Math.sin(a), size = .93 + rnd() * .12, dress = [pick(SHIRTS), pick(LEGS), pick(SKINS), pick(HAIRS)];
      w.at = at;
      for (let i = 0; i < n; i++, at++) {
        const x = f.pos[i * 3] * size, y = f.pos[i * 3 + 1] * size, z = f.pos[i * 3 + 2];
        d.pos[at * 3] = p[0] + c * x - s * y; d.pos[at * 3 + 1] = p[1] + s * x + c * y; d.pos[at * 3 + 2] = p[2] + (z > 0 ? z * size : p[2] > 1.1 && p[2] < 1.5 ? Math.max(z, -.07) : z);   // over a wheel there is no room for legs
        const nx = f.nrm[i * 4], ny = f.nrm[i * 4 + 1]; d.nrm[at * 4] = c * nx - s * ny; d.nrm[at * 4 + 1] = s * nx + c * ny; d.nrm[at * 4 + 2] = f.nrm[i * 4 + 2];
        const R = f.col[i * 4], Gr = f.col[i * 4 + 1], B = f.col[i * 4 + 2], q = R === 255 && Gr === 255 && !B ? 3 : R === 255 && !Gr && !B ? 0 : !R && Gr === 255 && !B ? 1 : !R && !Gr && B === 255 ? 2 : -1, h = q < 0 ? R << 16 | Gr << 8 | B : dress[q];
        d.col[at * 4] = h >> 16; d.col[at * 4 + 1] = h >> 8 & 255; d.col[at * 4 + 2] = h & 255; d.col[at * 4 + 3] = f.col[i * 4 + 3] * .92;
        d.kind[at * 4] = f.kind[i * 4]; d.kind[at * 4 + 2] = p[3] * 255;
      }
    }
    const mixes = []; let first = null;
    for (let m = 0; m < MIX; m++) {
      const sh = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
      const order = [...sh(who.slice(0, sit.length)), ...sh(who.slice(sit.length))], ends = [0], idx = new (N > 65535 ? Uint32Array : Uint16Array)(order.reduce((s, w) => s + w.f.idx.length, 0)); let o = 0;
      for (const w of order) { for (const i of w.f.idx) idx[o++] = i + w.at; ends.push(o); }
      const g = first ? new THREE.BufferGeometry() : wrap(THREE, { ...d, idx }); if (first) { for (const k in first.attributes) g.setAttribute(k, first.attributes[k]); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.boundingSphere = first.boundingSphere; } first ||= g;
      g.addGroup(0, Infinity, 0); mixes.push({ g, ends });
    }
    const c = { mixes, seats: sit.length, places: stand.length }; crowds.set(key, c); return c;
  }
  // How many people for LTA's crowd level. LTA gives three steps, not a count: SEA seats free, SDA standing room, LSD nearly full.
  function aboard(c, load, seed) {
    if (load === "SEA") return Math.round(c.seats * (.3 + .35 * seed));
    if (load === "SDA") return c.seats + Math.round(c.places * (.25 + .25 * seed));
    if (load === "LSD") return c.seats + c.places;
    return 0;
  }

  // Amber LED service number. Three places: over the windscreen, beside the front door, at the back.
  const signs = new Map();
  function signTexture(THREE, svc) {
    if (signs.has(svc)) return signs.get(svc);
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 40; const x = cv.getContext("2d");
    x.fillStyle = "#0a0b0c"; x.fillRect(0, 0, 256, 40); x.fillStyle = "#ffb52a"; x.font = "bold 36px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(svc, 128, 21);
    x.fillStyle = "rgba(0,0,0,.34)"; for (let i = 0; i < 256; i += 3) x.fillRect(i, 0, 1, 40); for (let i = 0; i < 40; i += 3) x.fillRect(0, i, 256, 1);
    const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; signs.set(svc, t); return t;
  }

  // Soft shadow under a vehicle of length L.
  const shadowTex = new Map();
  function shadow(THREE, L) {
    if (!shadowTex.has(L)) {
      const s = 14, w = Math.round((L + 3) * s), h = Math.round(5.5 * s), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d");
      const blob = (blur, a, pad) => { x.shadowColor = `rgba(8,12,16,${a})`; x.shadowBlur = blur * s; x.shadowOffsetX = 5000; x.fillStyle = "#000"; x.fillRect(1.5 * s + pad * s - 5000, 1.5 * s + pad * s, L * s - 2 * pad * s, 2.5 * s - 2 * pad * s); };
      blob(1.5, .42, -.1); blob(.6, .55, .12); shadowTex.set(L, new THREE.CanvasTexture(cv));
    }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(L + 3, 5.5), new THREE.MeshBasicMaterial({ map: shadowTex.get(L), transparent: true, depthWrite: false, toneMapped: false })); m.renderOrder = -2; return m;
  }
  let beamTex = null;
  function beam(THREE) {   // light of the head lamps on the road
    if (!beamTex) { const cv = document.createElement("canvas"); cv.width = 128; cv.height = 64; const x = cv.getContext("2d"), im = x.createImageData(128, 64); for (let j = 0; j < 64; j++) for (let i = 0; i < 128; i++) { const u = i / 127, v = (j - 31.5) / 32, w = .22 + .62 * u, q = Math.max(0, 1 - (v / w) ** 2), a = q * q * Math.min(1, u * 9) * (1 - u) ** 1.6; im.data.set([255, 236, 196, a * 150], (j * 128 + i) * 4); } x.putImageData(im, 0, 0); beamTex = new THREE.CanvasTexture(cv); }
    const g = new THREE.PlaneGeometry(11, 6.4); g.translate(5.4, 0, 0); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); m.renderOrder = -1; return m;
  }

  // design: 1, 2 or 3; seed 0..1: which people are on it.
  function bus(type, svc, low, design = 1, seed = 0) {
    const { THREE, geo, head } = T, key = type + (design > 1 ? design : ""), m = head[key], g = new THREE.Group();
    const u = { uDoor: { value: 0 }, uBend: { value: 0 }, uSteer: { value: 0 }, uRoll: { value: 0 }, uHitch: { value: m.hitch }, uAxle: { value: new THREE.Vector3(m.axles[0], m.axles[1], m.axles[2] || 0) }, uBrake: { value: 0 }, uInd: { value: new THREE.Vector2() }, uAlpha: { value: 1 }, uNight: G.uNight, uEye: G.uEye, uSun: G.uSun, uGhost: G.uGhost, uAmb: G.uAmb, uSunC: G.uSunC, uSkyH: G.uSkyH, uSkyZ: G.uSkyZ, uGlow: G.uGlow, uSunAz: G.uSunAz };
    const mk = (o) => { const q = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, toneMapped: false, ...o }); q.uniforms = u; return q; };
    const mats = [mk({}), mk({ transparent: true, depthWrite: false, side: THREE.FrontSide })];
    const hi = new THREE.Mesh(geo[key], mats), lo = new THREE.Mesh(geo[key + "lo"], mats); hi.visible = !low; lo.visible = !!low;
    const bend = type === "BD", shadows = bend ? [shadow(THREE, 12.2), shadow(THREE, 5.8)] : [shadow(THREE, m.len)]; shadows.forEach((s) => { s.position.z = .03; g.add(s); });
    const tail = new THREE.Group(); if (bend) { shadows[0].position.x = -.2; tail.position.x = m.hitch; shadows[1].position.set(-9.7 - m.hitch, 0, .035); tail.add(shadows[1]); g.add(tail); }
    g.add(hi, lo);
    const st = signTexture(THREE, svc), sm = new THREE.MeshBasicMaterial({ map: st, toneMapped: false }), [sx, sz, sw, sh] = m.sign;
    const plate = (w, h, x, y, z, ry, tilt = 0) => { const p = new THREE.PlaneGeometry(w, h); p.rotateX(Math.PI / 2); p.rotateZ(ry); if (tilt) p.rotateY(tilt); const q = new THREE.Mesh(p, sm); q.position.set(x, y, z); return q; };
    g.add(plate(sw, sh, sx, 0, sz, Math.PI / 2, m.tilt || 0)); const side = plate(.62, .15, m.side[0], m.side[1], m.side[2], Math.PI); g.add(side);
    const rear = plate(.7, .17, m.rear[0] - (bend ? m.hitch : 0), .62, m.rear[1], -Math.PI / 2); (bend ? tail : g).add(rear);
    const lights = beam(THREE); lights.position.set(m.x1 + .1, 0, .05); lights.visible = G.uNight.value > .3; g.add(lights);
    g.userData = { type, key, design, seed, people: null, n: -1, nAt: 0, svc, u, hi, lo, tail, lights, mats, plates: [side, rear], shadows };
    return g;
  }
  // The people: made when a bus is first seen close by; after that they get on and off one by one.
  function fill(g, load, low) {
    const q = g.userData; if (low || load === undefined) { if (q.people) q.people.visible = false; return; }
    const c = crowd(q.key), want = aboard(c, load, q.seed), now = performance.now();
    if (!q.people) {
      const { g: geo, ends } = c.mixes[Math.floor(q.seed * 997) % MIX], p = q.people = new T.THREE.Mesh(geo, q.mats); p.frustumCulled = false; q.n = want;
      p.onBeforeRender = () => { geo.drawRange.start = 0; geo.drawRange.count = ends[Math.max(0, q.n)]; }; g.add(p);
    } else if (q.n !== want && now - q.nAt > 140) { q.n += Math.sign(want - q.n); q.nAt = now; }
    q.people.visible = q.n > 0;
  }
  // What changes from frame to frame.
  function pose(g, s) {
    const { u, hi, lo, tail, lights, shadows, plates } = g.userData;
    u.uDoor.value = s.door; u.uBend.value = s.bend || 0; u.uSteer.value = s.steer; u.uRoll.value = s.roll; u.uBrake.value = s.brake; u.uInd.value.set(s.left, s.right); u.uAlpha.value = s.alpha;
    tail.rotation.z = s.bend || 0; hi.visible = !s.low; lo.visible = !!s.low; lights.visible = G.uNight.value > .3; plates.forEach((p) => { p.visible = !s.low; });
    fill(g, s.load, s.crowd === false);
    const fade = s.alpha < 1; if (g.userData.mats[0].transparent !== fade) { g.userData.mats[0].transparent = fade; g.userData.mats[0].needsUpdate = true; } shadows.forEach((q) => { q.material.opacity = s.alpha * (G.uNight.value > .5 ? .8 : 1); });
  }
  function drop(g) { g.traverse((o) => { if (o.isMesh && o.geometry.type === "PlaneGeometry") o.geometry.dispose(); }); const { mats } = g.userData; mats.forEach((m) => m.dispose()); }

  // Things that stand still (bus stop): the same surfaces, nothing moves.
  function solid(THREE) {
    const u = { uDoor: { value: 0 }, uBend: { value: 0 }, uSteer: { value: 0 }, uRoll: { value: 0 }, uHitch: { value: 0 }, uAxle: { value: new THREE.Vector3() }, uBrake: { value: 0 }, uInd: { value: new THREE.Vector2() }, uAlpha: { value: 1 }, uNight: G.uNight, uEye: G.uEye, uSun: G.uSun, uGhost: G.uGhost, uAmb: G.uAmb, uSunC: G.uSunC, uSkyH: G.uSkyH, uSkyZ: G.uSkyZ, uGlow: G.uGlow, uSunAz: G.uSunAz };
    return [{}, { transparent: true, depthWrite: false }].map((o) => { const q = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, toneMapped: false, ...o }); q.uniforms = u; return q; });
  }

  function load(THREE, url) {
    G.uEye.value ||= new THREE.Vector3(0, 0, 100); G.uSun.value ||= new THREE.Vector3(-.6, -.8, 1.4).normalize();
    return (P ||= fetch(url || URL_).then((r) => { if (!r.ok) throw new Error("models " + r.status); return r.arrayBuffer(); }).then((b) => {
      // Packed on disk; some servers unpack it on the way, then there is nothing left to do.
      if (new Uint8Array(b, 0, 2)[0] !== 0x1f) return b;
      return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    }).then((buf) => {
      if (String.fromCharCode(...new Uint8Array(buf, 0, 4)) !== "KB3E") throw new Error("models: wrong file");
      const n = new DataView(buf).getUint32(4, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), geo = {};
      for (const k in head) if (!k.startsWith("p_")) geo[k] = geometry(THREE, buf, 8 + n, head[k]);
      T = { THREE, geo, head, buf, base: 8 + n }; api.head = head; api.geo = geo; api.ready = true; return api;
    }).catch((e) => { P = null; throw e; }));
  }
  // ?old3d=1 shows the simple shapes (to compare). The app tidies the address, so ask for the one that was opened.
  const old = /[?&]old3d\b/.test(performance.getEntriesByType("navigation")[0]?.name || location.search);
  const api = { old, load, solid, bus, pose, drop, G, VERT, FRAG, ready: false, signTexture };
  window.Kerb3D = api;
})();
