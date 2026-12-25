/* Kerbside — 3D trees on the live maps.

   OpenMapTiles has woods, parks and grass areas but no individual trees, so
   trees are scattered inside those polygons: a jittered grid, dense in woods
   and sparser in parks and grass, seeded by position so the same trees come
   back every time (they don't reshuffle as you pan). Drawn with three.js
   (loaded on demand, shared with live-buses.js) as instanced low-poly trees
   of three kinds made in Blender (models3d.bin through kerbside-3d.js; simple
   shapes built here if that file can't be loaded), each with a soft shadow on
   the ground, in a MapLibre custom layer under the
   buses, depth-tested so buildings hide them. Only from zoom 15, capped in
   number, and rebuilt when the map stops moving. Attaches to every MapLibre
   map in the app (app.js's _sgGLMaps). */

(() => {
  const MIN_ZOOM = 14.6;          // MapLibre zoom (Leaflet 15.6)
  const MAX_TREES = 1600;
  const MAX_LAMPS = 250;
  const LAMP_SP = 70;            // m between street lights on each side of a main road
  // Roadside trees: half-width of the road (m) by class; both sides on
  // main roads, one side (alternating) on small streets.
  const ROAD = { trunk: [12, 40, 2], primary: [10, 40, 2], secondary: [8, 45, 2], tertiary: [7, 50, 2] };
  const LIT = new Set(["trunk", "primary", "secondary", "tertiary"]);
  const ORIGIN = { lat: 1.3521, lng: 103.8198 };
  const R = 6371000, RAD = Math.PI / 180, COS = Math.cos(ORIGIN.lat * RAD);
  const toXY = (lng, lat) => [(lng - ORIGIN.lng) * RAD * R * COS, (lat - ORIGIN.lat) * RAD * R];
  // spacing (m) by landcover class/subclass
  const SPACING = (p) => p.class === "wood" ? 22 : ({ park: 34, garden: 30, recreation_ground: 44, golf_course: 55, grass: 50, meadow: 55 })[p.subclass] || 0;

  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

  function inRing(x, y, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function scatter(map) {
    if (map.getZoom() < MIN_ZOOM) { const e = []; e.lamps = []; return e; }
    const feats = map.querySourceFeatures("openmaptiles", { sourceLayer: "landcover" });
    const b = map.getBounds();
    const [x0, y0] = toXY(b.getWest(), b.getSouth()), [x1, y1] = toXY(b.getEast(), b.getNorth());
    const out = [], seen = new Set(), lamps = [];
    out.lamps = lamps;
    // Parks often include their ponds: no trees in water.
    const water = [];
    for (const w of map.querySourceFeatures("openmaptiles", { sourceLayer: "water" })) {
      const ps = w.geometry.type === "Polygon" ? [w.geometry.coordinates] : w.geometry.type === "MultiPolygon" ? w.geometry.coordinates : [];
      for (const poly of ps) {
        const ring = poly[0].map(([lng, lat]) => toXY(lng, lat));
        let a = Infinity, bb = Infinity, c = -Infinity, d = -Infinity;
        for (const [x, y] of ring) { a = Math.min(a, x); c = Math.max(c, x); bb = Math.min(bb, y); d = Math.max(d, y); }
        if (c < x0 - 50 || a > x1 + 50 || d < y0 - 50 || bb > y1 + 50) continue;
        water.push({ ring, a, bb, c, d });
      }
    }
    const wet = (x, y) => water.some((w) => x >= w.a && x <= w.c && y >= w.bb && y <= w.d && inRing(x, y, w.ring));
    // Every road in view, as segments with a half-width, so nothing is ever
    // placed on a carriageway (dual carriageways are two separate lines, so a
    // tree set beside one could land on the other).
    const inView = (x, y) => x > x0 - 60 && x < x1 + 60 && y > y0 - 60 && y < y1 + 60;
    const HALF = { motorway: 13, trunk: 11, primary: 9, secondary: 7.5, tertiary: 6.5, minor: 4.5, service: 3.5 };
    const roads = map.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" });
    const grid = new Map(), CELL = 40, segs = [];
    for (const f of roads) {
      const half = HALF[f.properties.class];
      if (!half || f.properties.brunnel === "tunnel") continue;
      const lines = f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.type === "MultiLineString" ? f.geometry.coordinates : [];
      for (const line of lines) {
        const pts = line.map(([lng, lat]) => toXY(lng, lat));
        for (let k = 1; k < pts.length; k++) {
          const sg = { ax: pts[k - 1][0], ay: pts[k - 1][1], bx: pts[k][0], by: pts[k][1], half, cls: f.properties.class, brunnel: f.properties.brunnel };
          if (!inView(sg.ax, sg.ay) && !inView(sg.bx, sg.by)) continue;
          segs.push(sg);
          const gx0 = Math.floor(Math.min(sg.ax, sg.bx) / CELL), gx1 = Math.floor(Math.max(sg.ax, sg.bx) / CELL);
          const gy0 = Math.floor(Math.min(sg.ay, sg.by) / CELL), gy1 = Math.floor(Math.max(sg.ay, sg.by) / CELL);
          for (let gx = gx0; gx <= gx1; gx++) for (let gy = gy0; gy <= gy1; gy++) {
            const key = gx + ":" + gy; if (!grid.has(key)) grid.set(key, []); grid.get(key).push(sg);
          }
        }
      }
    }
    // Is (x, y) at least `margin` m clear of every road's edge?
    const clear = (x, y, margin) => {
      const gx = Math.floor(x / CELL), gy = Math.floor(y / CELL);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        for (const sg of grid.get((gx + i) + ":" + (gy + j)) || []) {
          const dx = sg.bx - sg.ax, dy = sg.by - sg.ay, L2 = dx * dx + dy * dy || 1;
          const t = Math.max(0, Math.min(1, ((x - sg.ax) * dx + (y - sg.ay) * dy) / L2));
          if (Math.hypot(x - sg.ax - dx * t, y - sg.ay - dy * t) < sg.half + margin) return false;
        }
      }
      return true;
    };

    // Street lights and roadside trees, on main roads only.
    for (const sg of segs) {
      const cfg = ROAD[sg.cls];
      if (!cfg || sg.brunnel === "bridge") continue;
      const [, sp] = cfg, half = sg.half;
      const L = Math.hypot(sg.bx - sg.ax, sg.by - sg.ay);
      if (L < 1) continue;
      const ux = (sg.bx - sg.ax) / L, uy = (sg.by - sg.ay) / L;
      const along = sg.ax * ux + sg.ay * uy;
      // Lights: one side, alternating, every LAMP_SP m (world-anchored).
      if (LIT.has(sg.cls)) {
        for (let t = (LAMP_SP - (along % LAMP_SP + LAMP_SP) % LAMP_SP); t < L; t += LAMP_SP) {
          const cx = sg.ax + ux * t, cy = sg.ay + uy * t;
          if (!inView(cx, cy) || lamps.length >= MAX_LAMPS) continue;
          const side = (Math.round((along + t) / LAMP_SP) % 2) ? 1 : -1;
          const x = cx - uy * side * (half + 0.8), y = cy + ux * side * (half + 0.8);
          const key = `l:${Math.round(x / 25)}:${Math.round(y / 25)}`;
          if (seen.has(key) || !clear(x, y, 0.4)) continue;
          seen.add(key);
          lamps.push({ x, y, r: Math.atan2(-ux * side, uy * side), arm: Math.min(2.6, half * 0.45) });
        }
      }
      // Trees: both sides, set back further, with plenty of gaps.
      for (let t = (sp - (along % sp + sp) % sp); t < L; t += sp) {
        const cx = sg.ax + ux * t, cy = sg.ay + uy * t;
        if (!inView(cx, cy)) continue;
        for (const side of [1, -1]) {
          const x = cx - uy * side * (half + 4.5), y = cy + ux * side * (half + 4.5);
          const key = `r:${Math.round(x / 12)}:${Math.round(y / 12)}`;
          if (seen.has(key)) continue;
          const r1 = hash(Math.round(x), Math.round(y));
          if (r1 < 0.45 || wet(x, y) || !clear(x, y, 3.5)) continue;
          seen.add(key);
          out.push({ x, y, s: 0.8 + 0.5 * hash(Math.round(y), Math.round(x)), r: r1 * Math.PI * 2, c: hash(Math.round(x) + 5, Math.round(y) - 9) });
          if (out.length >= MAX_TREES * 0.5) break;
        }
      }
    }
    // With the 3D city: its own spots (lawns between the blocks, gardens, parks), which keep clear of buildings.
    const c = map.getCenter(), [cx, cy] = toXY(c.lng, c.lat), far = Math.min(1500, 700 * Math.pow(2, 16 - map.getZoom()) + 250);
    // The city draws its own trees. Only at street level the ones right beside the camera are drawn here, with every leaf.
    if (window.City3D?.own?.(map)) { out.length = 0; out.lamps = lamps; if (map._sgStreet?.()) { const e = map._sgStreet(), a = window.City3D.trees(map, e.x, e.y, 230, true) || []; for (let i = 0; i < a.length; i += 5) { const h = hash(Math.round(a[i] * 4), Math.round(a[i + 1] * 4)); out.push({ x: a[i], y: a[i + 1], s: a[i + 2] / 10.5, r: h * 91, c: (h * 17.3) % 1, k: 0 }); } } return out; }
    const spots = window.City3D?.trees(map, cx, cy, far);
    if (spots && spots.length) {
      const max = (Math.min(screen.width, screen.height) < 600 ? 1500 : 3200) - out.length, th = Math.min(1, max / (spots.length / 2));
      for (let i = 0; i < spots.length; i += 2) { const x = spots[i], y = spots[i + 1], a = hash(Math.round(x), Math.round(y)); if (a > th) continue; const b = hash(Math.round(y) + 3, Math.round(x) - 8); out.push({ x, y, s: 0.62 + 0.6 * b, r: a * 91, c: (a * 17.3) % 1, k: 0 }); }
      return out;
    }
    // Parks and woods: gather every candidate first, then thin them evenly to the budget, so a big
    // wood (MacRitchie) gets a lighter forest everywhere instead of one full tile and bare tiles beside it.
    const cand = [];
    for (const f of feats) {
      const sp = SPACING(f.properties);
      if (!sp) continue;
      const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [];
      for (const poly of polys) {
        const rings = poly.map((r) => r.map(([lng, lat]) => toXY(lng, lat)));
        let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
        for (const [x, y] of rings[0]) { bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
        bx0 = Math.max(bx0, x0 - 50); bx1 = Math.min(bx1, x1 + 50); by0 = Math.max(by0, y0 - 50); by1 = Math.min(by1, y1 + 50);
        for (let gx = Math.floor(bx0 / sp); gx * sp <= bx1; gx++) {
          for (let gy = Math.floor(by0 / sp); gy * sp <= by1; gy++) {
            const key = `${sp}:${gx}:${gy}`;
            if (seen.has(key)) continue;   // polygons are split across tiles
            const r1 = hash(gx, gy), r2 = hash(gy * 7 + 3, gx * 13 + 1);
            if (r1 < (sp > 25 ? 0.4 : 0.2)) continue;      // clumps and clearings
            const x = (gx + 0.15 + 0.7 * r1) * sp, y = (gy + 0.15 + 0.7 * r2) * sp;
            if (!inRing(x, y, rings[0]) || rings.slice(1).some((h) => inRing(x, y, h)) || wet(x, y) || !clear(x, y, 2.5)) continue;
            seen.add(key);
            cand.push({ x, y, s: 0.75 + 0.55 * hash(gx + 11, gy - 5), r: r1 * Math.PI * 2, c: r2, k: hash(gx * 3 + 1, gy * 5 + 7) });
            if (cand.length >= MAX_TREES * 10) break;
          }
        }
      }
    }
    const room = Math.max(0, MAX_TREES - out.length);
    const keep = cand.length > room ? room / cand.length : 1;
    for (const t of cand) if (t.k < keep) out.push(t);
    return out;
  }

  function treeGeometry(THREE) {
    // Singapore rain tree, low-poly: slim trunk, wide flattened canopy.
    const parts = [];
    const trunk = new THREE.CylinderGeometry(0.35, 0.5, 4, 6); trunk.rotateX(Math.PI / 2); trunk.translate(0, 0, 2);
    const crown = new THREE.IcosahedronGeometry(3.6, 0); crown.scale(1.25, 1.25, 0.8); crown.translate(0, 0, 6.2);
    const top = new THREE.IcosahedronGeometry(2.4, 0); top.scale(1.1, 1.1, 0.85); top.translate(0.8, -0.5, 8);
    parts.push([trunk, 0x6b4a2e], [crown, 0xffffff], [top, 0xffffff]);
    const pos = [], nrm = [], col = [], c = new THREE.Color();
    for (const [g0, hex] of parts) {
      const g = g0.index ? g0.toNonIndexed() : g0;
      g.computeVertexNormals();
      c.setHex(hex);
      const a = g.attributes.position.array, n = g.attributes.normal.array;
      for (let k = 0; k < a.length; k++) { pos.push(a[k]); nrm.push(n[k]); }
      for (let k = 0; k < a.length / 3; k++) col.push(c.r, c.g, c.b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    return geo;
  }

  // Singapore-style street light: tall grey pole, a slim arm out over the
  // road (+x), a flat lamp head. Head and night-time glow are separate
  // instanced meshes sharing the same per-lamp transform.
  function lampGeometries(THREE) {
    const pole = new THREE.CylinderGeometry(0.11, 0.16, 9, 6); pole.rotateX(Math.PI / 2); pole.translate(0, 0, 4.5);
    const arm = new THREE.BoxGeometry(2.4, 0.12, 0.12); arm.translate(1.2, 0, 8.9);
    const base = new THREE.CylinderGeometry(0.28, 0.32, 0.6, 6); base.rotateX(Math.PI / 2); base.translate(0, 0, 0.3);
    const merge = (list) => {
      const pos = [], nrm = [];
      for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; g.computeVertexNormals();
        pos.push(...g.attributes.position.array); nrm.push(...g.attributes.normal.array); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
      return geo;
    };
    const head = new THREE.BoxGeometry(0.9, 0.38, 0.16); head.translate(2.35, 0, 8.82);
    const glow = new THREE.PlaneGeometry(9, 9); glow.translate(2.35, 0, 0.08);
    return { body: merge([pole, arm, base]), head, glow };
  }
  // Leaves take the colour of their tree, bark keeps its own. The shade
  // between the leaves was worked out in Blender.
  const TREE_V = `attribute vec4 aCol; attribute vec4 aKind; varying vec3 vC, vN; varying float vA;
    uniform vec4 uCam; uniform float uLeaf, uOnly;
    void main() { mat3 m = mat3(instanceMatrix); vN = normalize(m * normal); vA = aCol.a; vC = aKind.x > .5 ? instanceColor * mix(1., .5, uLeaf) : aCol.rgb; vec4 w = modelMatrix * instanceMatrix * vec4(position * mix(1., 1. - smoothstep(39.1, 46., distance((modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xy, uCam.xy)), uOnly), 1.);
      vec3 t = (modelMatrix * instanceMatrix * vec4(0., 0., 6., 1.)).xyz; w.z *= mix(1., smoothstep(9., 24., distance(t, uCam.xyz)), uCam.w);   // a tree the camera flies past makes itself small (street-2.js)
      gl_Position = projectionMatrix * viewMatrix * w; }`;
  const TREE_F = `precision highp float; uniform float uNight; uniform vec3 uSun, uAmb, uSunC; varying vec3 vC, vN; varying float vA;
    void main() { vec3 n = normalize(vN), s = uSun; float d = clamp(dot(n, s) * .62 + .38, 0., 1.), h = n.z * .5 + .5;
      vec3 day = mix(vec3(.46, .50, .55), vec3(.80, .84, .86), h) * vA * uAmb + vec3(.62, .58, .42) * uSunC * d * d * smoothstep(.1, .7, vA), nt = mix(vec3(.42, .42, .46), vec3(.74, .80, .92), h) * vA;
      vec3 dim = mix(vec3(dot(vC, vec3(.35, .5, .15))), vC, .68) * .66;   // greens lose colour at night
      float g = dot(vC, vec3(.3, .59, .11)); vec3 c = mix(vec3(g), vC, .74) * vec3(1.02, .94, .86); gl_FragColor = vec4(mix(c * day, dim * nt, uNight), 1.); }`;
  let _shadeTex = null;
  function shadeTexture(THREE) {
    if (_shadeTex) return _shadeTex;
    const cv = document.createElement("canvas"); cv.width = cv.height = 64;
    const x = cv.getContext("2d"), g = x.createRadialGradient(32, 32, 4, 32, 32, 32);
    g.addColorStop(0, "rgba(20,34,24,.40)"); g.addColorStop(0.55, "rgba(20,34,24,.26)"); g.addColorStop(1, "rgba(20,34,24,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return (_shadeTex = new THREE.CanvasTexture(cv));
  }
  let _glowTex = null;
  function glowTexture(THREE) {
    if (_glowTex) return _glowTex;
    const cv = document.createElement("canvas"); cv.width = cv.height = 64;
    const x = cv.getContext("2d"), g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    g.addColorStop(0, "rgba(255,214,140,.75)"); g.addColorStop(0.5, "rgba(255,190,110,.25)"); g.addColorStop(1, "rgba(255,180,100,0)");
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return (_glowTex = new THREE.CanvasTexture(cv));
  }

  function attach(glm) {
    const map = glm._gl;
    const T = { THREE: null, scene: null, camera: null, renderer: null, mesh: null, geo: null, mat: null, dark: null };
    let pending = null;

    // the light of this hour (sky.js): leaves, shade, street lamps
    function relight() {
      const V = SgSky.view(), n = V.night, on = Math.max(0, Math.min(1, (n - .12) / .4)), set = (c, a, b, k) => c.setHex(a).lerp(new T.THREE.Color(b), k);
      if (T.leaf) { const u = T.leaf.uniforms; u.uNight.value = n; u.uSun.value.set(...V.sun); u.uAmb.value = V.amb.map((v, i) => v / [.655, .69, .745][i]); u.uSunC.value = V.sunC.map((v, i) => v / [.62, .555, .43][i]); }
      if (T.shadeMat) { T.shadeMat.opacity = Math.max(0, 1 - n * 1.6); if (T.shade) T.shade.visible = n < .6; }
      if (T.lampMat) { set(T.lampMat.color, 0x8b9199, 0x5a6069, n); set(T.headMat.color, 0xdfe3e8, 0xffe6a8, on); T.glowMat.opacity = on; }
      if (T.glows) T.glows.visible = on > 0;
      map.triggerRepaint();
    }
    SgSky.sub(relight); map._sgStreet = () => glm._leaves?.eye || null;

    async function rebuild() {
      if (map.getZoom() < MIN_ZOOM) { T.off = true; map.triggerRepaint(); return; }
      T.off = false;
      // Set up once, even when two builds ask at the same time (slow phones).
      T.boot ||= (async () => {
        try { T.THREE = await window.SGLoadThree(); } catch { T.boot = null; return false; }
        const THREE = T.THREE;
        T.scene = new THREE.Scene();
        T.scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        const sun = new THREE.DirectionalLight(0xffffff, 0.75); sun.position.set(-0.6, -0.8, 1.4); T.scene.add(sun);
        T.camera = new THREE.Camera();
        T.K = window.Kerb3D && !window.Kerb3D.old ? await window.Kerb3D.load(THREE).catch(() => null) : null;
        if (T.K) {
          T.leaf = new THREE.ShaderMaterial({ vertexShader: TREE_V, fragmentShader: TREE_F, uniforms: { uNight: { value: 0 }, uSun: { value: new THREE.Vector3(-.6, -.8, 1.4).normalize() }, uAmb: { value: [1, 1, 1] }, uSunC: { value: [1, 1, 1] }, uCam: { value: new THREE.Vector4() }, uLeaf: { value: 0 }, uOnly: { value: 0 } } });
          T.leafNear = new THREE.ShaderMaterial({ vertexShader: TREE_V, fragmentShader: TREE_F, uniforms: { ...T.leaf.uniforms, uLeaf: { value: 0 }, uOnly: { value: 0 } } });
          T.shadeGeo = new THREE.PlaneGeometry(10.5, 9); T.shadeGeo.translate(0.9, 1.2, 0.05);
          T.shadeMat = new THREE.MeshBasicMaterial({ map: shadeTexture(THREE), transparent: true, depthWrite: false });
        }
        T.geo = treeGeometry(THREE);
        T.mat = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.92 });
        T.lampGeo = lampGeometries(THREE);
        T.lampMat = new THREE.MeshLambertMaterial({ color: 0x8b9199 });
        T.headMat = new THREE.MeshBasicMaterial({ color: 0xdfe3e8 });
        T.glowMat = new THREE.MeshBasicMaterial({ map: glowTexture(THREE), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
        T.ok = true; addLayer(); return true;
      })();
      if (!await T.boot) return;
      const THREE = T.THREE, trees = scatter(map);
      const dark = glm._dark;
      for (const o of T.trees || []) { T.scene.remove(o); o.dispose?.(); }
      T.trees = [];
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), z = new THREE.Vector3(0, 0, 1), col = new THREE.Color(), one = new THREE.Vector3();
      const plant = (geo, mat, list, tint, turn = true) => {
        const o = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
        o.count = list.length; o.frustumCulled = false;
        list.forEach((t, i) => {
          q.setFromAxisAngle(z, turn ? t.r : 0);
          m.compose(one.set(t.x, t.y, 0).clone(), q, new THREE.Vector3(t.s, t.s, t.s));
          o.setMatrixAt(i, m);
          if (tint) o.setColorAt(i, tint(t));
        });
        o.instanceMatrix.needsUpdate = true;
        if (tint && !list.length) o.setColorAt(0, col.set(0xffffff));   // the shader needs the colour list even when it is empty
        if (o.instanceColor) o.instanceColor.needsUpdate = true;
        T.scene.add(o); T.trees.push(o);
        return o;
      };
      if (T.K) {
        // Near the middle of the map the full trees, further off (and zoomed out) the simple ones.
        const c = map.getCenter(), [cx, cy] = toXY(c.lng, c.lat), near = map.getZoom() > 16.3 || map._sgStreet?.() ? 260 : 0, kinds = [[], [], [], [], [], []];
        for (const t of trees) kinds[(t.c < 0.55 ? 0 : t.c < 0.85 ? 1 : 2) + (Math.hypot(t.x - cx, t.y - cy) < near ? 0 : 3)].push(t);
        T.mesh = T.shade = plant(T.shadeGeo, T.shadeMat, trees, null, false);
        T.near = [null, null, null]; kinds.forEach((list, i) => { if (!list.length && i) return; T.mesh = plant(T.K.geo[`tree${i % 3}${i < 3 ? "" : "lo"}`], i < 3 ? T.leafNear : T.leaf, list, (t) => { const h = (t.c * 7.3) % 1; return col.setHSL(0.255 + 0.07 * h, 0.44, 0.33 + 0.09 * ((t.c * 13.7) % 1)); }); if (i < 3) T.near[i] = T.mesh; });
        T.count = trees.length; dress();
      } else {
        // canopy greens vary a little; the brown trunk is tinted the same way (barely visible)
        T.mesh = plant(T.geo, T.mat, trees, (t) => col.setHSL(0.27 + 0.06 * t.c, dark ? 0.32 : 0.45, (dark ? 0.24 : 0.36) + 0.08 * t.c));
        T.count = trees.length;
      }
      // Street lights (+ lit heads and a pool of light on the road at night).
      for (const k of ["lamps", "heads", "glows"]) if (T[k]) { T.scene.remove(T[k]); T[k].dispose?.(); }
      const L = trees.lamps || [], n = Math.max(1, L.length);
      const lampK = T.K && T.K.geo[map.getZoom() > 16.3 ? "lamp" : "lamplo"];
      T.lamps = new THREE.InstancedMesh(lampK || T.lampGeo.body, T.lampMat, n);
      T.heads = new THREE.InstancedMesh(T.lampGeo.head, T.headMat, n);
      T.glows = new THREE.InstancedMesh(T.lampGeo.glow, T.glowMat, n);
      L.forEach((l, i) => {
        q.setFromAxisAngle(z, l.r);
        m.compose(new THREE.Vector3(l.x, l.y, 0), q, new THREE.Vector3(1, 1, 1));
        T.lamps.setMatrixAt(i, m); T.heads.setMatrixAt(i, m); T.glows.setMatrixAt(i, m);
      });
      for (const k of ["lamps", "heads", "glows"]) { T[k].count = L.length; T[k].instanceMatrix.needsUpdate = true; T.scene.add(T[k]); }
      relight();
      map.triggerRepaint();
    }

    // At street level (street-2.js) the trees nearby get leaves; from above their simple shape is enough.
    function dress() {
      for (const o of T.leaves || []) T.scene.remove(o);
      T.leaves = []; const L = T.dressed = glm._leaves; if (!T.leaf) return;
      if (!L) { T.leaf.uniforms.uCam.value.w = 0; T.leafNear.uniforms.uLeaf.value = 0; return; }
      L.mat ||= L.make(T.leafNear.uniforms);
      (T.near || []).forEach((m, i) => { if (!m?.count) return; const o = new T.THREE.InstancedMesh(L.geo[i], L.mat, 0); o.count = m.count; o.instanceMatrix = m.instanceMatrix; o.instanceColor = m.instanceColor; o.frustumCulled = false; T.scene.add(o); T.leaves.push(o); });
    }

    function addLayer() {
      if (!T.ok || map.getLayer("sg-trees")) return;
      const layer = {
        id: "sg-trees", type: "custom", renderingMode: "3d",
        onAdd(_, gl) {
          if (!T.renderer) { T.renderer = new T.THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true }); T.renderer.autoClear = false; }
        },
        render(gl, args) {
          if (!T.mesh || T.off || (!T.count && !T.lamps?.count)) return;
          const THREE = T.THREE;
          const mc = maplibregl.MercatorCoordinate.fromLngLat([ORIGIN.lng, ORIGIN.lat], 0);
          const u = mc.meterInMercatorCoordinateUnits();
          const matrix = args?.defaultProjectionData?.mainMatrix || args;
          T.camera.projectionMatrix = new THREE.Matrix4().fromArray(matrix)
            .multiply(new THREE.Matrix4().makeTranslation(mc.x, mc.y, mc.z))
            .multiply(new THREE.Matrix4().makeScale(u, -u, u));
          // Drawn around the middle of the map, so close views don't shimmer from rounding.
          const c = map.getCenter(), [cx, cy] = toXY(c.lng, c.lat), ox = Math.round(cx / 200) * 200, oy = Math.round(cy / 200) * 200;
          if (T.dressed !== glm._leaves) dress();
          const L = glm._leaves; if (L && T.leaf) { T.leafNear.uniforms.uLeaf.value = L.k; T.leafNear.uniforms.uOnly.value = T.leaf.uniforms.uOnly.value = window.City3D?.own?.(map) ? 1 : 0; T.leaf.uniforms.uCam.value.set(L.eye.x - ox, L.eye.y - oy, L.eye.z, L.high); for (const o of T.leaves) o.visible = L.k > 0; }
          T.scene.position.set(-ox, -oy, 0); T.camera.projectionMatrix.multiply(new THREE.Matrix4().makeTranslation(ox, oy, 0));
          T.renderer.resetState();
          T.renderer.render(T.scene, T.camera);
        },
      };
      // Under the buses (added later), over the ground and buildings' bases.
      map.addLayer(layer, map.getLayer("sg-live-buses") ? "sg-live-buses" : undefined);
    }

    // While the map keeps moving (following a bus) it never "ends": then plant
    // again whenever it has gone far enough from the last time.
    let at = null, fresh = 0;
    const build = () => { clearTimeout(pending); pending = null; fresh = 0; const c = map.getCenter(); at = toXY(c.lng, c.lat); return rebuild(); };
    const schedule = (news) => {
      if (news === true) fresh ||= performance.now();   // new map tiles: their trees are missing until the next build
      if (pending) { const c = map.getCenter(), [x, y] = toXY(c.lng, c.lat); if ((at && Math.hypot(x - at[0], y - at[1]) > 140) || (fresh && performance.now() - fresh > 900)) { build(); return; } }
      clearTimeout(pending); pending = setTimeout(build, 350);
    };
    map.on("moveend", () => schedule());
    map.on("sourcedata", (e) => { if (e.sourceId === "openmaptiles" && e.isSourceLoaded) schedule(true); });
    window.addEventListener("sgcity", (e) => { if (e.detail === map) schedule(true); });   // the 3D city got another piece
    map.on("style.load", () => { addLayer(); schedule(); });   // theme swap replaces the style
    if (map.isStyleLoaded()) schedule(); else map.once("idle", schedule);
  }

  const done = new WeakSet();
  setInterval(() => {
    if (typeof _sgGLMaps === "undefined") return;
    _sgGLMaps.forEach((m) => { if (!done.has(m)) { done.add(m); attach(m); } });
  }, 1000);
})();
