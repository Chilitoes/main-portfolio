/* Kerbside: the 3D models made in Blender (scripts/kerbside-3d) and how they are drawn.

   models3d.bin holds every model: "KB3D", length of the header, header (JSON),
   then per model the vertices (20 bytes: position in half millimetres, normal,
   colour + baked shade, kind of surface, moving part, how far it bends) and the
   triangles (solid ones first, glass after). One shader draws everything on a
   bus: wheels roll and steer, doors slide, the back of a bendy bus turns, lamps
   light up. If the file can't be read, live-buses.js and trees.js keep using
   their own simple shapes. */
(() => {
  const URL_ = "models3d.bin.gz?v=1.3.1";
  const G = { uNight: { value: 0 }, uEye: { value: null }, uSun: { value: null }, uGhost: { value: 1 } };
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
    uniform float uNight, uBrake, uAlpha, uGhost; uniform vec2 uInd; uniform vec3 uEye, uSun;
    varying vec3 vN, vP; varying vec4 vC; varying float vK, vSide;
    vec3 sky(vec3 r) {
      vec3 day = r.z > 0. ? mix(vec3(.93, .95, .96), vec3(.52, .70, .90), pow(r.z, .55)) : mix(vec3(.80, .81, .80), vec3(.36, .38, .39), min(1., -r.z * 2.2));
      vec3 nt = r.z > 0. ? mix(vec3(.30, .27, .26), vec3(.06, .08, .13), pow(r.z, .4)) : vec3(.10, .10, .11);
      return mix(day, nt, uNight);
    }
    void main() {
      float K = floor(vK + .5); vec3 V = normalize(uEye - vP), n = normalize(vN); bool in_ = !gl_FrontFacing; if (in_) n = -n;
      float ao = vC.a; vec3 c = vC.rgb;
      if (in_ && K < 1.5) { c = vec3(.80, .83, .82); K = 6.; }
      float d = max(0., dot(n, uSun)), h = n.z * .5 + .5;
      vec3 amb = mix(mix(vec3(.50, .50, .50), vec3(.74, .77, .80), h), mix(vec3(.24, .24, .27), vec3(.36, .40, .50), h), uNight);
      vec3 sun = mix(vec3(.52, .50, .45), vec3(.05, .06, .08), uNight);
      vec3 o = c * (amb * ao + sun * d * smoothstep(.15, .65, ao)); float a = 1.;
      vec3 r = reflect(-V, n); float f = pow(1. - max(0., dot(n, V)), 5.), sp = pow(max(0., dot(r, uSun)), 90.) * (1. - uNight);
      if (K == 1.) o = mix(o, sky(r), (.05 + .5 * f) * ao) + sp * .55 * ao;                         // paint
      else if (K == 8.) o = mix(o, sky(r) * c * 1.25, .45 * ao) + sp * .5;                          // metal
      else if (K == 2.) { float m = .16 + .84 * f; o = mix(c * mix(.55, .30, uNight), sky(r), m) + sp * .8; a = mix(mix(.70, .26, uNight), 1., min(1., f * 1.3 + .08)); }   // glass
      else if (K == 3.) { float on = mix(.72, 1.15, uNight); o = mix(o, vec3(1., .985, .94) * on, .85); }   // head lamps
      else if (K == 4. || K == 9.) { float b = max(uBrake, K == 4. ? .30 * uNight : 0.); o = mix(o * (K == 9. ? .55 : .9), vec3(1., .16, .10), b); }
      else if (K == 5.) { float b = vSide > 0. ? uInd.x : uInd.y; o = mix(o * .75, vec3(1., .66, .12) * 1.1, b); }
      else if (K == 6.) o = mix(o * .80, c * vec3(1., .93, .80) * (.42 + .62 * ao), uNight);          // inside
      else if (K == 7.) o = mix(o, vec3(1., .96, .86), max(.25, uNight));                             // lights on the ceiling
      gl_FragColor = vec4(o, a * uAlpha * uGhost);
    }`;

  let T = null, P = null;
  function geometry(THREE, buf, base, m) {
    const dv = new DataView(buf, base + m.v, m.nv * 20), N = m.nv, pos = new Float32Array(N * 3), nrm = new Int8Array(N * 4), col = new Uint8Array(N * 4), kind = new Uint8Array(N * 4);
    for (let i = 0; i < N; i++) {
      const o = i * 20;
      for (let k = 0; k < 3; k++) { pos[i * 3 + k] = dv.getInt16(o + k * 2, true) / 2000; nrm[i * 4 + k] = dv.getInt8(o + 8 + k); }
      for (let k = 0; k < 4; k++) { col[i * 4 + k] = dv.getUint8(o + 12 + k); kind[i * 4 + k] = dv.getUint8(o + 16 + k); }
    }
    const g = new THREE.BufferGeometry(), nb = new THREE.InterleavedBuffer(nrm, 4);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.InterleavedBufferAttribute(nb, 3, 0, true));
    g.setAttribute("aCol", new THREE.BufferAttribute(col, 4, true));
    g.setAttribute("aKind", new THREE.BufferAttribute(kind, 4, false));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf.slice(base + m.i, base + m.i + (m.no + m.ng) * 2)), 1));
    g.addGroup(0, m.no, 0); if (m.ng) g.addGroup(m.no, m.ng, 1);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
    return g;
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

  function bus(type, svc, low) {
    const { THREE, geo, head } = T, m = head[type], g = new THREE.Group();
    const u = { uDoor: { value: 0 }, uBend: { value: 0 }, uSteer: { value: 0 }, uRoll: { value: 0 }, uHitch: { value: m.hitch }, uAxle: { value: new THREE.Vector3(m.axles[0], m.axles[1], m.axles[2] || 0) }, uBrake: { value: 0 }, uInd: { value: new THREE.Vector2() }, uAlpha: { value: 1 }, uNight: G.uNight, uEye: G.uEye, uSun: G.uSun, uGhost: G.uGhost };
    const mk = (o) => { const q = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, toneMapped: false, ...o }); q.uniforms = u; return q; };
    const mats = [mk({}), mk({ transparent: true, depthWrite: false, side: THREE.FrontSide })];
    const hi = new THREE.Mesh(geo[type], mats), lo = new THREE.Mesh(geo[type + "lo"], mats); hi.visible = !low; lo.visible = !!low;
    const bend = type === "BD", shadows = bend ? [shadow(THREE, 12.2), shadow(THREE, 5.8)] : [shadow(THREE, m.len)]; shadows.forEach((s) => { s.position.z = .03; g.add(s); });
    const tail = new THREE.Group(); if (bend) { shadows[0].position.x = -.2; tail.position.x = m.hitch; shadows[1].position.set(-9.7 - m.hitch, 0, .035); tail.add(shadows[1]); g.add(tail); }
    g.add(hi, lo);
    const st = signTexture(THREE, svc), sm = new THREE.MeshBasicMaterial({ map: st, toneMapped: false }), [sx, sz, sw, sh] = m.sign;
    const plate = (w, h, x, y, z, ry, tilt = 0) => { const p = new THREE.PlaneGeometry(w, h); p.rotateX(Math.PI / 2); p.rotateZ(ry); if (tilt) p.rotateY(tilt); const q = new THREE.Mesh(p, sm); q.position.set(x, y, z); return q; };
    g.add(plate(sw, sh, sx, 0, sz, Math.PI / 2, m.tilt || 0)); const side = plate(.62, .15, m.side[0], m.side[1], m.side[2], Math.PI); g.add(side);
    const rear = plate(.7, .17, m.rear[0] - (bend ? m.hitch : 0), .62, m.rear[1], -Math.PI / 2); (bend ? tail : g).add(rear);
    const lights = beam(THREE); lights.position.set(m.x1 + .1, 0, .05); lights.visible = G.uNight.value > .5; g.add(lights);
    g.userData = { type, svc, u, hi, lo, tail, lights, mats, plates: [side, rear], shadows };
    return g;
  }
  // What changes from frame to frame.
  function pose(g, s) {
    const { u, hi, lo, tail, lights, shadows, plates } = g.userData;
    u.uDoor.value = s.door; u.uBend.value = s.bend || 0; u.uSteer.value = s.steer; u.uRoll.value = s.roll; u.uBrake.value = s.brake; u.uInd.value.set(s.left, s.right); u.uAlpha.value = s.alpha;
    tail.rotation.z = s.bend || 0; hi.visible = !s.low; lo.visible = !!s.low; lights.visible = G.uNight.value > .5; plates.forEach((p) => { p.visible = !s.low; });
    const fade = s.alpha < 1; if (g.userData.mats[0].transparent !== fade) { g.userData.mats[0].transparent = fade; g.userData.mats[0].needsUpdate = true; } shadows.forEach((q) => { q.material.opacity = s.alpha * (G.uNight.value > .5 ? .8 : 1); });
  }
  function drop(g) { g.traverse((o) => { if (o.isMesh && o.geometry.type === "PlaneGeometry") o.geometry.dispose(); }); const { mats } = g.userData; mats.forEach((m) => m.dispose()); }

  // Things that stand still (bus stop): the same surfaces, nothing moves.
  function solid(THREE) {
    const u = { uDoor: { value: 0 }, uBend: { value: 0 }, uSteer: { value: 0 }, uRoll: { value: 0 }, uHitch: { value: 0 }, uAxle: { value: new THREE.Vector3() }, uBrake: { value: 0 }, uInd: { value: new THREE.Vector2() }, uAlpha: { value: 1 }, uNight: G.uNight, uEye: G.uEye, uSun: G.uSun, uGhost: G.uGhost };
    return [{}, { transparent: true, depthWrite: false }].map((o) => { const q = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, toneMapped: false, ...o }); q.uniforms = u; return q; });
  }

  function load(THREE, url) {
    G.uEye.value ||= new THREE.Vector3(0, 0, 100); G.uSun.value ||= new THREE.Vector3(-.6, -.8, 1.4).normalize();
    return (P ||= fetch(url || URL_).then((r) => { if (!r.ok) throw new Error("models " + r.status); return r.arrayBuffer(); }).then((b) => {
      // Packed on disk; some servers unpack it on the way, then there is nothing left to do.
      if (new Uint8Array(b, 0, 2)[0] !== 0x1f) return b;
      return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    }).then((buf) => {
      if (String.fromCharCode(...new Uint8Array(buf, 0, 4)) !== "KB3D") throw new Error("models: wrong file");
      const n = new DataView(buf).getUint32(4, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), geo = {};
      for (const k in head) geo[k] = geometry(THREE, buf, 8 + n, head[k]);
      T = { THREE, geo, head }; api.head = head; api.geo = geo; api.ready = true; return api;
    }).catch((e) => { P = null; throw e; }));
  }
  // ?old3d=1 shows the simple shapes (to compare). The app tidies the address, so ask for the one that was opened.
  const old = /[?&]old3d\b/.test(performance.getEntriesByType("navigation")[0]?.name || location.search);
  const api = { old, load, solid, bus, pose, drop, G, VERT, FRAG, ready: false, signTexture };
  window.Kerb3D = api;
})();
