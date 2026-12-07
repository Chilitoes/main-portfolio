// ============ Camera Anatomy — Three.js scene ============
// Canon EOS R6 Mark III + RF 24-70mm f/2.8 L IS USM built from real 3D
// primitives (~50 distinct meshes). Scroll drives a smooth assemble →
// explode → reassemble cycle, with the whole assembly oscillating in 3D
// throughout. Rim lighting from behind for the warm edge glow.

function Camera3D() {
  const sectionRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const ctxRef = React.useRef(null);
  const [phase, setPhase] = React.useState(0);

  const PHILOSOPHY = [
    { kicker: "I",   title: "How I see.",
      desc: "Travel photographer based in Singapore, shooting across Asia since 2020.",
      spec: "32.5MP FULL-FRAME · DUAL PIXEL AF" },
    { kicker: "II",  title: "What I look for.",
      desc: "Quiet streets, soft light, the in-between moments most people walk past.",
      spec: "RF 24-70MM F/2.8 L · 21 ELEMENTS" },
    { kicker: "III", title: "Ordinary places, extraordinary moments.",
      desc: "Street, travel, and editorial photography.",
      spec: "IBIS 8 STOPS · DIGIC X" },
    { kicker: "IV",  title: "The photo is what stays.",
      desc: "Browse the archive, or get in touch for work.",
      spec: "EST. 2020 · SINGAPORE" },
  ];

  React.useEffect(() => {
    if (typeof THREE === 'undefined') return;
    const container = containerRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const easeInOut = (t) => t * t * (3 - 2 * t);
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const isTouch = isMobile || window.matchMedia('(hover: none)').matches;

    /* ── scene ───────────────────────────────────────────────────────── */
    const scene = new THREE.Scene();
    // Mobile gets a wider FOV and further pull-back so the full
    // explosion (~3 units wide either side, ~3 units forward) actually
    // fits inside a portrait viewport without clipping.
    const camera = new THREE.PerspectiveCamera(
      isMobile ? 42 : 30,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1, 100
    );
    camera.position.set(0, isMobile ? 0.35 : 0.25, isMobile ? 9.0 : 6.0);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true, alpha: true, stencil: false, powerPreference: "high-performance"
    });
    // Phones/tablets render at 1.15x (with MSAA it stays crisp while cutting pixel
    // shading work by ~40% vs 1.5x so scroll stays fluid at 60-120 Hz).
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1.15 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.55;            // brighter overall curve
    container.appendChild(renderer.domElement);

    /* ── lighting ────────────────────────────────────────────────────── */
    // Warmer + brighter ambient so the body never sinks into black
    scene.add(new THREE.AmbientLight(0x383840, 1.35));

    // Main key — brighter, gives the strong primary specular highlight
    const keyLight = new THREE.DirectionalLight(0xfff4e4, isTouch ? 4.0 : 3.3);
    keyLight.position.set(2.4, 3.2, 2.4);
    scene.add(keyLight);

    // Secondary key (desktop only — on phones the PMREM studio handles fill)
    if (!isTouch) {
      const keyLight2 = new THREE.DirectionalLight(0xeaf0ff, 1.8);
      keyLight2.position.set(-2.6, 2.0, 2.0);
      scene.add(keyLight2);
    }

    // Rim light from behind — the warm edge glow that defines the look
    const rimLight = new THREE.DirectionalLight(0xE0B070, isTouch ? 5.2 : 4.0);
    rimLight.position.set(-1.6, 1.0, -2.0);
    scene.add(rimLight);

    // Second rim (desktop only; keeps PBR fragment cost down on phones)
    let rimLight2 = null;
    if (!isTouch) {
      rimLight2 = new THREE.DirectionalLight(0xFFCC88, 2.4);
      rimLight2.position.set(1.4, 1.6, -2.2);
      scene.add(rimLight2);
    }

    // Cool fill from below for shape definition
    const fillLight = new THREE.DirectionalLight(0x5a78b0, isTouch ? 1.25 : 1.0);
    fillLight.position.set(-2.2, -1.0, 1.6);
    scene.add(fillLight);

    // Warm point accent near the lens for bright glass speculars
    const accentLight = new THREE.PointLight(0xFFD8A0, isTouch ? 3.8 : 3.0, 10, 1.5);
    accentLight.position.set(0.8, 1.4, 1.8);
    scene.add(accentLight);

    if (!isTouch) {
      const accentLight2 = new THREE.PointLight(0xFFE0B0, 2.0, 8, 1.8);
      accentLight2.position.set(-0.6, 0.6, 1.6);
      scene.add(accentLight2);
    }

    /* ── environment reflections ─────────────────────────────────────────
       A tiny hand-built "studio" (softbox panels around the origin) baked
       through PMREM. Metals and lens glass pick up real reflections from it
       instead of relying on point speculars alone — this is what makes the
       chrome read as chrome. Baked once; costs nothing per frame. */
    let envTex = null;
    {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x0b0a09);
      const panel = (color, w, h, pos) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color })
        );
        m.position.set(pos[0], pos[1], pos[2]);
        m.lookAt(0, 0, 0);
        envScene.add(m);
      };
      panel(0xfff2dc, 6, 3, [3, 5, 3]);      // warm overhead key softbox
      panel(0x9fb2d8, 4, 5, [-6, 1, 2]);     // cool side fill
      panel(0xe0b070, 5, 2.5, [-2, 2, -6]);  // warm rim card behind
      panel(0x2a2a33, 8, 8, [0, -6, 0]);     // dim floor bounce
      envTex = pmrem.fromScene(envScene, 0.05).texture;
      scene.environment = envTex;
      pmrem.dispose();
      envScene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
    }

    /* ── model ───────────────────────────────────────────────────────── */
    const built = buildModel(renderer.capabilities.getMaxAnisotropy());
    scene.add(built.group);
    // Initial pose: slightly angled so we see the lens depth
    built.group.rotation.y = -0.55;
    built.group.rotation.x = 0.15;

    // Temper the baked environment so it layers under the existing light rig
    // instead of blowing it out.
    built.group.traverse((o) => {
      if (o.material && o.material.isMeshStandardMaterial) {
        o.material.envMapIntensity = 0.55;
      }
      // Glass without transmission: transmission makes three.js render the
      // whole scene a second time every frame. Plain transparency + a stronger
      // env reflection reads the same at this size for half the GPU work.
      if (o.material && o.material.isMeshPhysicalMaterial && o.material.transmission > 0) {
        o.material.transmission = 0;
        o.material.opacity = 0.62;
        o.material.envMapIntensity = 1.4;
      }
    });

    // Ordered teardown: each part moves along one axis only, and parts leave
    // in layers: the shell lifts first (layer 0), then the lens slides apart
    // (1), then the internals step out of the mount (2). Reassembly runs the
    // same order backwards for free. A tiny index jitter keeps it from
    // looking robotic.
    built.parts.forEach((p, i) => {
      p.delay = (p.layer || 0) * 0.14 + ((i * 37) % 23) / 23 * 0.04;
    });

    /* ── contact shadow ──────────────────────────────────────────────── */
    // Soft radial disc under the assembly. Spreads and thins out as the
    // parts fly apart, visually grounding the object in the void.
    let shadowMesh = null;
    {
      const sc = document.createElement('canvas');
      sc.width = sc.height = 256;
      const g = sc.getContext('2d');
      const grad = g.createRadialGradient(128, 128, 8, 128, 128, 128);
      grad.addColorStop(0, 'rgba(0,0,0,0.55)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, 256, 256);
      const shadowTex = new THREE.CanvasTexture(sc);
      shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 2.2),
        new THREE.MeshBasicMaterial({
          map: shadowTex, transparent: true, depthWrite: false, opacity: 0.5,
        })
      );
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = -1.32;
      scene.add(shadowMesh);
    }

    /* ── dust motes ──────────────────────────────────────────────────── */
    // A sparse cloud of warm specks drifting through the light volume —
    // gives the black void depth and atmosphere.
    let motes = null;
    if (!reduce) {
      const COUNT = isTouch ? 50 : 110;
      const posArr = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        posArr[i * 3]     = (((i * 73) % 100) / 100 - 0.5) * 9;
        posArr[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.45) * 5;
        posArr[i * 3 + 2] = (((i * 89) % 100) / 100 - 0.6) * 5;
      }
      const moteGeo = new THREE.BufferGeometry();
      moteGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({
        color: 0xC8A265, size: 0.02, sizeAttenuation: true,
        transparent: true, opacity: 0.4, depthWrite: false,
        blending: THREE.AdditiveBlending,
      }));
      scene.add(motes);
    }

    /* ── technical callouts ──────────────────────────────────────────── */
    // Teardown-diagram labels with leader lines, pinned to key parts in 3D
    // and projected to the screen every frame. They fade in as the
    // explosion approaches its peak. Desktop only — too dense for phones.
    const CALLOUTS = [
      { anchor: 'anchor-sensor',  num: '01', label: 'FULL-FRAME CMOS', sub: '32.5 MP · DUAL PIXEL AF', dx: 150,  dy: -80 },
      { anchor: 'anchor-optics',  num: '02', label: 'RF 24-70 F/2.8 L', sub: '21 ELEMENTS · 15 GROUPS', dx: 140,  dy: 90 },
      { anchor: 'anchor-pcb',     num: '03', label: 'DIGIC X',          sub: 'IMAGE PROCESSOR',         dx: -50,  dy: -150 },
      { anchor: 'anchor-battery', num: '04', label: 'LP-E6P',           sub: 'POWER CELL',              dx: 170,  dy: 40 },
      { anchor: 'anchor-evf',     num: '05', label: 'OLED EVF',         sub: '5.76M DOTS',              dx: 60,   dy: -90 },
    ];
    let calloutEls = null;
    const _v = new THREE.Vector3();
    if (!isMobile && !reduce) {
      const overlay = document.createElement('div');
      overlay.className = 'cam3d-callouts';
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'cam3d-callout-lines');
      overlay.appendChild(svg);
      calloutEls = CALLOUTS.map((c) => {
        const mesh = built.group.getObjectByName(c.anchor);
        const line = document.createElementNS(svgNS, 'polyline');   // elbow leader
        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('r', '3');
        svg.appendChild(line);
        svg.appendChild(dot);
        const el = document.createElement('div');
        el.className = 'cam3d-callout';
        el.innerHTML =
          `<span class="cam3d-callout-num">${c.num}</span>` +
          `<span class="cam3d-callout-label">${c.label}</span>` +
          `<span class="cam3d-callout-sub">${c.sub}</span>`;
        overlay.appendChild(el);
        return { ...c, mesh, el, line, dot };
      }).filter((c) => c.mesh);
      container.appendChild(overlay);
    }

    /* ── scroll state ────────────────────────────────────────────────── */
    let scrollP = 0;
    let lastPhase = -1;
    let secTop = 0;
    let runway = 1;
    const stickyEl = section.querySelector('.cam3d-sticky');
    const measureScroll = () => {
      secTop = section.getBoundingClientRect().top + window.scrollY;
      const viewH = stickyEl ? stickyEl.offsetHeight : window.innerHeight;
      runway = Math.max(1, section.offsetHeight - viewH);
    };
    const readScroll = () => {
      scrollP = Math.max(0, Math.min(1, (window.scrollY - secTop) / runway));
      const ph = scrollP < 0.25 ? 0 : scrollP < 0.55 ? 1 : scrollP < 0.85 ? 2 : 3;
      if (ph !== lastPhase) { lastPhase = ph; setPhase(ph); }
    };
    measureScroll();
    readScroll();
    const onScroll = () => { readScroll(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const roTarget = document.getElementById('app') || document.documentElement;
    const scrollRo = 'ResizeObserver' in window ? new ResizeObserver(() => { measureScroll(); readScroll(); }) : null;
    if (scrollRo && roTarget) scrollRo.observe(roTarget);

    /* ── mouse parallax (desktop only) ───────────────────────────────── */
    // The whole assembly leans a few degrees toward the cursor, lerped in
    // the tick so it feels weighted rather than glued to the pointer.
    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 … 1
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce && !isMobile) window.addEventListener('mousemove', onMouse, { passive: true });

    /* ── fit-to-frame ────────────────────────────────────────────────── */
    // Instead of hand-tuned dolly constants per breakpoint, measure the fully
    // exploded pose once (and on resize) and pull the camera back / pan until
    // the whole spread sits inside a safe box that keeps the caption clear.
    const PEAK_YAW = isMobile ? 0.55 : 0.78;      // fixed 3/4 view for the plate
    const PEAK_PITCH = 0.35;
    const SAFE = isMobile
      ? { x0: -0.92, x1: 0.92, y0: -0.2, y1: 0.66 }     // between the FIG plate and the phone caption
      : { x0: -0.22, x1: 0.94, y0: -0.9, y1: 0.74 };    // right of the desktop caption
    const camBaseZ = camera.position.z, camBaseY = camera.position.y;
    let fit = { z: camBaseZ, px: 0, py: 0 };
    const _bb = new THREE.Box3(), _bc = new THREE.Vector3();
    const setCam = (z, px, py) => {
      camera.position.set(px, camBaseY + py, z);
      camera.lookAt(px, -0.05 + py, 0);
      camera.updateMatrixWorld(true);
    };
    const screenBounds = () => {
      built.group.updateMatrixWorld(true);
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      built.group.traverse((o) => {
        if (!o.isMesh || !o.geometry) return;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        _bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
        for (let i = 0; i < 8; i++) {
          _bc.set(i & 1 ? _bb.max.x : _bb.min.x, i & 2 ? _bb.max.y : _bb.min.y, i & 4 ? _bb.max.z : _bb.min.z).project(camera);
          x0 = Math.min(x0, _bc.x); x1 = Math.max(x1, _bc.x);
          y0 = Math.min(y0, _bc.y); y1 = Math.max(y1, _bc.y);
        }
      });
      return { x0, x1, y0, y1 };
    };
    const applyParts = (xT) => {
      const parts = built.parts;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const d = p.delay || 0;
        const local = Math.max(0, Math.min(1, (xT - d) / (1 - d)));
        const t = easeInOut(local) * (p.weight || 1);
        p.mesh.position.x = p.rest.position.x + (p.target.position.x - p.rest.position.x) * t;
        p.mesh.position.y = p.rest.position.y + (p.target.position.y - p.rest.position.y) * t;
        p.mesh.position.z = p.rest.position.z + (p.target.position.z - p.rest.position.z) * t;
        p.mesh.rotation.x = p.rest.rotation.x + (p.target.rotation.x - p.rest.rotation.x) * t;
        p.mesh.rotation.y = p.rest.rotation.y + (p.target.rotation.y - p.rest.rotation.y) * t;
        p.mesh.rotation.z = p.rest.rotation.z + (p.target.rotation.z - p.rest.rotation.z) * t;
      }
    };
    const computeFit = () => {
      built.group.rotation.set(PEAK_PITCH, PEAK_YAW + 0.11, 0);
      built.group.position.set(0, 0, 0);
      applyParts(1);
      const sw = SAFE.x1 - SAFE.x0, sh = SAFE.y1 - SAFE.y0;
      let z = camBaseZ;
      setCam(z, 0, 0);
      for (let k = 0; k < 60; k++) {
        const b = screenBounds();
        if (b.x1 - b.x0 <= sw && b.y1 - b.y0 <= sh) break;
        z += 0.25; setCam(z, 0, 0);
      }
      const b = screenBounds();
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * z, halfW = halfH * camera.aspect;
      fit = {
        z,
        px: -(((SAFE.x0 + SAFE.x1) / 2) - ((b.x0 + b.x1) / 2)) * halfW,
        py: -(((SAFE.y0 + SAFE.y1) / 2) - ((b.y0 + b.y1) / 2)) * halfH,
      };
      // put the resting pose back (matters for reduced motion, where tick never sets rotation)
      built.group.rotation.set(0.15, -0.55, 0);
    };

    /* ── resize ──────────────────────────────────────────────────────── */
    let vw = container.clientWidth, vh = container.clientHeight;
    const onResize = () => {
      measureScroll();
      readScroll();
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0 || (w === vw && h === vh)) return;
      vw = w; vh = h;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      computeFit();
      if (calloutEls) calloutEls.forEach((c) => { c._bw = 0; });   // re-measure label boxes
    };
    window.addEventListener('resize', onResize);

    /* ── animation loop ──────────────────────────────────────────────── */
    // explode 0.06→0.36, HOLD 0.36→0.66 (the readable plate), close 0.66→0.92
    const explodeCurve = (p) => {
      if (p < 0.36) return easeInOut(Math.max(0, (p - 0.06) / 0.30));
      if (p < 0.66) return 1;
      return 1 - easeInOut(Math.min(1, (p - 0.66) / 0.26));
    };
    // Turn to a fixed 3/4 view while opening, drift slowly during the hold,
    // then swing round to the back so the section ends on the photo on the
    // LCD, under "The photo is what stays."
    const yawCurve = (p) => {
      if (p < 0.36) return -0.55 + (PEAK_YAW + 0.55) * easeInOut(p / 0.36);
      if (p < 0.66) return PEAK_YAW + 0.22 * ((p - 0.36) / 0.30);
      return PEAK_YAW + 0.22 + (Math.PI - 0.38 - PEAK_YAW - 0.22) * easeInOut(Math.min(1, (p - 0.66) / 0.30));
    };
    computeFit();

    let raf;
    // Only render while the section is anywhere near the viewport — Home is a
    // long page, and an always-on rAF loop burns GPU/battery the entire time
    // the user is reading other sections.
    let visible = false;
    const vio = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) { lastNow = 0; raf = requestAnimationFrame(tick); }
    }, { rootMargin: "200px" });
    vio.observe(section);

    // If the WebGL context is lost (GPU pressure, tab backgrounding on
    // mobile), stop the loop and re-render once it's restored — otherwise the
    // canvas stays permanently blank.
    const onCtxLost = (e) => { e.preventDefault(); cancelAnimationFrame(raf); };
    const onCtxRestored = () => { raf = requestAnimationFrame(tick); };
    renderer.domElement.addEventListener("webglcontextlost", onCtxLost, false);
    renderer.domElement.addEventListener("webglcontextrestored", onCtxRestored, false);

    // Scroll smoothing: the rendered progress chases the raw scroll position
    // each frame, so fast flicks and touch momentum resolve into one fluid
    // motion instead of the assembly snapping between scroll events.
    let smoothP = scrollP;
    let tiltX = 0, tiltY = 0;
    let lastNow = 0;

    const tick = () => {
      if (!visible) return;
      readScroll();
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - (lastNow || now - 16.7)) / 1000));
      lastNow = now;
      // Time-based exponential smoothing: identical feel at 60 Hz and 120 Hz,
      // snappier on touch so it tracks iOS momentum scrolling cleanly.
      const k = isTouch ? 14 : 6;
      smoothP += (scrollP - smoothP) * (1 - Math.exp(-k * dt));
      const xT = explodeCurve(smoothP);

      // Straight-line, eased, layer-staggered moves (see the delay setup above).
      applyParts(xT);

      // Camera follows the measured fit: pull back + pan as the spread opens.
      // (desktop rest pose sits a touch right so it never touches the caption)
      const restPx = isMobile ? 0 : -0.35;
      setCam(camBaseZ + (fit.z - camBaseZ) * xT, restPx + (fit.px - restPx) * xT, fit.py * xT);
      rimLight.intensity = (isTouch ? 5.2 : 4.0) + xT * (isTouch ? 3.2 : 2.6);
      if (rimLight2) rimLight2.intensity = 2.4 + xT * 1.5;
      accentLight.intensity = (isTouch ? 3.8 : 3.0) + Math.sin(now * 0.0035) * 0.5 * xT;

      // Contact shadow spreads and thins as parts leave the ground plane
      if (shadowMesh) {
        shadowMesh.material.opacity = 0.5 - xT * 0.3;
        const ss = 1 + xT * 0.9;
        shadowMesh.scale.set(ss, ss, 1);
      }
      if (motes) motes.rotation.y = now * 0.000018;

      if (!reduce) {
        // Cursor tilt eases toward the pointer (zero on mobile — no cursor).
        // Damped during the hold so the plate stays readable.
        const damp = 1 - 0.6 * xT;
        tiltX += (mouseX * 0.07 * damp - tiltX) * 0.04;
        tiltY += (mouseY * 0.05 * damp - tiltY) * 0.04;
        const pitch = 0.15 + 0.2 * xT;
        built.group.rotation.y = yawCurve(smoothP) + tiltX + Math.sin(now * 0.00045) * 0.012;
        built.group.rotation.x = pitch + tiltY + Math.sin(now * 0.00062) * 0.008;
        built.group.position.y = Math.sin(now * 0.0008) * 0.022 * (1 - xT);
      }

      // Teardown callouts: labels live in two gutters either side of the
      // spread, sorted by height so leaders never cross, with elbow leaders
      // like a printed plate. They only show during the hold.
      if (calloutEls) {
        built.group.updateMatrixWorld(true);
        const show = Math.max(0, Math.min(1, (xT - 0.85) / 0.15));
        const cx = vw * 0.62;
        const left = [], right = [];
        for (const c of calloutEls) {
          c.mesh.getWorldPosition(_v);
          _v.project(camera);
          c._px = (_v.x * 0.5 + 0.5) * vw;
          c._py = (-_v.y * 0.5 + 0.5) * vh;
          c._o = _v.z > 1 ? 0 : show;
          if (!c._bw) { c._bw = c.el.offsetWidth; c._bh = c.el.offsetHeight; }
          (c._px < cx ? left : right).push(c);
        }
        const place = (list, side) => {
          list.sort((a, b) => a._py - b._py);
          let lastY = 150;   // clear of the FIG. 01 plate
          const gx = side === 'l' ? Math.max(vw * 0.30, 430) : vw - 64;
          for (const c of list) {
            // right-hand labels sit above the lens stack (empty sky), left ones level with their part
            const want = side === 'r' ? c._py - 120 : c._py;
            const ly = Math.max(lastY, Math.min(vh * 0.62, want));
            lastY = ly + 64;
            const bx = gx - c._bw;
            const ex = side === 'l' ? gx : bx;
            const knee = side === 'l' ? Math.min(c._px - 24, ex + 40) : Math.max(c._px + 24, ex - 40);
            c.el.classList.toggle('r', side === 'r');
            c.el.style.opacity = c._o;
            c.el.style.transform = `translate(${bx}px, ${ly - c._bh / 2}px)`;
            c.line.setAttribute('points', `${c._px},${c._py} ${knee},${ly} ${ex},${ly}`);
            c.line.style.opacity = c._o;
            c.dot.setAttribute('cx', c._px); c.dot.setAttribute('cy', c._py);
            c.dot.style.opacity = c._o;
          }
        };
        place(left, 'l'); place(right, 'r');
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    renderer.render(scene, camera);

    ctxRef.current = { scene, renderer, camera, model: built };

    /* ── cleanup ─────────────────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(raf);
      vio.disconnect();
      if (scrollRo) scrollRo.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", onCtxLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onCtxRestored);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
      if (envTex) envTex.dispose();
      container.querySelector('.cam3d-callouts')?.remove();
      container.removeChild(renderer.domElement);
      // Dispose geometries + materials + their textures. material.dispose()
      // does NOT free attached textures — without disposing maps, the label
      // canvases and the full-size LCD photo leak GPU memory on every
      // Home-route remount.
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => {
            for (const k of ["map", "emissiveMap", "normalMap", "roughnessMap", "metalnessMap", "alphaMap"]) {
              if (m[k]?.dispose) m[k].dispose();
            }
            m.dispose();
          });
        }
      });
      renderer.dispose();
    };
  }, []);

  const cur = PHILOSOPHY[phase];

  return (
    <section className="cam3d-section" ref={sectionRef}>
      <div className="cam3d-sticky">
        <div className="cam3d-canvas" ref={containerRef} aria-hidden="true" />

        {/* Figure plate — technical-drawing framing for the teardown */}
        <div className="cam3d-fig" aria-hidden="true">
          <span className="cam3d-fig-no">FIG. 01</span>
          <span className="cam3d-fig-name">EOS R6 MARK III — EXPLODED VIEW</span>
        </div>

        {/* Viewfinder corner ticks framing the stage */}
        <div className="cam3d-corners" aria-hidden="true">
          <span className="cc tl" /><span className="cc tr" />
          <span className="cc bl" /><span className="cc br" />
        </div>

        <div className="cam3d-cap">
          <div className="cam3d-kicker">{cur.kicker}</div>
          <h2 className="cam3d-title" key={"t" + phase}>{cur.title}</h2>
          <p className="cam3d-desc" key={"d" + phase}>{cur.desc}</p>
          <div className="cam3d-spec" key={"s" + phase}>{cur.spec}</div>
          <div className="cam3d-progress" aria-hidden="true">
            {PHILOSOPHY.map((_, i) => (
              <span key={i} className={"c3d-dot" + (i === phase ? " on" : (i < phase ? " past" : ""))} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   Procedural model builder. Returns { group, parts } where parts are
   each { mesh, rest, target, weight } so the animation loop can lerp
   per-mesh between rest and target on every scroll frame.
   ────────────────────────────────────────────────────────────────────── */
function buildModel(maxAnisotropy = 4) {
  const group = new THREE.Group();
  const parts = [];

  // ── materials ───────────────────────────────────────────────────────
  const matBody       = new THREE.MeshStandardMaterial({ color: 0x35302a, roughness: 0.38, metalness: 0.7 });
  const matBodyDark   = new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 0.55, metalness: 0.45 });
  const matRubber     = new THREE.MeshStandardMaterial({ color: 0x1c1814, roughness: 0.85, metalness: 0.05 });
  const matMetal      = new THREE.MeshStandardMaterial({ color: 0x45403a, roughness: 0.22, metalness: 0.92 });
  const matMetalLight = new THREE.MeshStandardMaterial({ color: 0x5e5853, roughness: 0.18, metalness: 0.95 });
  const matOchre = new THREE.MeshStandardMaterial({ color: 0xC8A265, roughness: 0.35, metalness: 0.8, emissive: 0x6a4a20, emissiveIntensity: 0.15 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xE03A3E, roughness: 0.4, metalness: 0.6, emissive: 0xE03A3E, emissiveIntensity: 0.35 });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0x101e30, roughness: 0.08, metalness: 0.1,
    transmission: 0.45, thickness: 0.15, opacity: 0.92, transparent: true,
    clearcoat: 1.0, clearcoatRoughness: 0.05, ior: 1.5,
  });
  const matGlassTint = new THREE.MeshPhysicalMaterial({
    color: 0x18331f, roughness: 0.06, metalness: 0.1,
    transmission: 0.5, thickness: 0.1, opacity: 0.9, transparent: true,
    clearcoat: 1.0, clearcoatRoughness: 0.05, ior: 1.52,
  });
  const matSensor = new THREE.MeshStandardMaterial({ color: 0x2a4a72, roughness: 0.18, metalness: 0.7, emissive: 0x1f3a5a, emissiveIntensity: 0.35 });
  const matPCB = new THREE.MeshStandardMaterial({ color: 0x1a4030, roughness: 0.5, metalness: 0.3 });
  const matChip = new THREE.MeshStandardMaterial({ color: 0x202428, roughness: 0.6, metalness: 0.7 });

  // ── helpers ─────────────────────────────────────────────────────────
  const addPart = (mesh, opts) => {
    const o = opts || {};
    if (o.pos) mesh.position.set(o.pos[0], o.pos[1], o.pos[2]);
    if (o.rot) mesh.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
    const tPos = o.target ? [
      mesh.position.x + o.target[0],
      mesh.position.y + o.target[1],
      mesh.position.z + o.target[2],
    ] : [mesh.position.x, mesh.position.y, mesh.position.z];
    const tRot = o.targetRot ? [
      mesh.rotation.x + o.targetRot[0],
      mesh.rotation.y + o.targetRot[1],
      mesh.rotation.z + o.targetRot[2],
    ] : [mesh.rotation.x, mesh.rotation.y, mesh.rotation.z];
    parts.push({
      mesh,
      rest:   { position: { x: mesh.position.x, y: mesh.position.y, z: mesh.position.z },
                rotation: { x: mesh.rotation.x, y: mesh.rotation.y, z: mesh.rotation.z } },
      target: { position: { x: tPos[0], y: tPos[1], z: tPos[2] },
                rotation: { x: tRot[0], y: tRot[1], z: tRot[2] } },
      weight: o.weight != null ? o.weight : 1,
      layer: o.layer || 0,
    });
    group.add(mesh);
    return mesh;
  };
  const box = (w, h, d, s) => { const g = new THREE.BoxGeometry(w, h, d, s||1, s||1, s||1); return g; };
  const cyl = (rt, rb, h, s, openEnded) => new THREE.CylinderGeometry(rt, rb, h, s || 48, 1, openEnded || false);
  const tor = (r, tube, rad, tub) => new THREE.TorusGeometry(r, tube, rad || 16, tub || 72);
  // Rounded box: extrude a rounded rectangle shape along its depth so corners
  // are properly chamfered instead of flat boxes. Returns geometry centred at
  // origin in all axes.
  const roundedBox = (w, h, d, r) => {
    const radius = Math.min(r, w / 2, h / 2);
    const shape = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
    shape.moveTo(x + radius, y);
    shape.lineTo(x + w - radius, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + radius);
    shape.lineTo(x + w, y + h - radius);
    shape.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    shape.lineTo(x + radius, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: d, bevelEnabled: true, bevelThickness: radius * 0.6,
      bevelSize: radius * 0.5, bevelSegments: 4, steps: 1, curveSegments: 12,
    });
    geo.translate(0, 0, -d / 2);
    return geo;
  };

  // Helper to make a "lens element" — sphere flattened on Z axis.
  // Each element gets a thin metal rim around it (a slim torus) so the
  // chain reads as a series of discs with mounting hardware.
  const lensElement = (rGlass, rRim, depth, mat) => {
    const elGroup = new THREE.Group();
    const sphereGeo = new THREE.SphereGeometry(rGlass, 48, 32);
    const glass = new THREE.Mesh(sphereGeo, mat);
    glass.scale.set(1, 1, depth);
    elGroup.add(glass);
    const rim = new THREE.Mesh(tor(rRim, 0.012, 8, 48), matMetal);
    elGroup.add(rim);
    return elGroup;
  };

  // ── engraved-text labels ────────────────────────────────────────────
  // Real cameras have printed branding all over them — adding it is what
  // separates "a model of a camera" from "a stack of toy primitives".
  // Each label is a transparent canvas with the text drawn on it, mapped
  // to a thin plane that sits flush against a body/lens surface. The text
  // is slightly emissive-bright so it reads as crisp printed lettering.
  const labelCache = [];
  const makeLabel = (text, opts) => {
    const o = opts || {};
    const color = o.color || '#d8d2c4';
    const weight = o.weight || '700';
    const planeW = o.w || 0.4;
    // Canvas sized to the text; high-res for crisp lettering when zoomed
    const fontPx = 80;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.font = `${weight} ${fontPx}px "Helvetica Neue", Arial, sans-serif`;
    const metrics = ctx.measureText(text);
    const padX = 28, padY = 22;
    canvas.width = Math.ceil(metrics.width) + padX * 2;
    canvas.height = fontPx + padY * 2;
    // Redeclare font after resize (resizing clears context state)
    ctx.font = `${weight} ${fontPx}px "Helvetica Neue", Arial, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    if (o.letterSpacing) ctx.letterSpacing = o.letterSpacing;
    ctx.fillStyle = color;
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    labelCache.push(tex);

    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, toneMapped: false,
      opacity: o.opacity != null ? o.opacity : 0.92,
    });
    const aspect = canvas.height / canvas.width;
    const plane = new THREE.PlaneGeometry(planeW, planeW * aspect);
    return new THREE.Mesh(plane, mat);
  };

  /* ════════════════════════════════════════════════════════════════════
     CAMERA BODY
     Coordinate system: lens points +Z (toward camera). Y up. X right.
     ════════════════════════════════════════════════════════════════════ */

  // Main chassis — proper rounded box for the body shell
  addPart(new THREE.Mesh(roundedBox(1.55, 1.05, 0.72, 0.08), matBody), {
    pos: [0, 0, -0.32],
    target: [0, 0, -0.9],
  });

  // Right-side grip (camera's right = image left). Rounded too for the
  // ergonomic bulge.
  addPart(new THREE.Mesh(roundedBox(0.28, 1.0, 0.62, 0.13), matRubber), {
    pos: [-0.82, -0.02, -0.28],
    target: [-0.85, 0, 0],
  });
  // Grip texture rings (3 horizontal lines)
  for (let i = 0; i < 3; i++) {
    addPart(new THREE.Mesh(box(0.23, 0.014, 0.58), matBodyDark), {
      pos: [-0.82, -0.25 + i * 0.18, -0.28],
      target: [-0.85, 0, 0],
    });
  }

  // EVF prism hump (top center) — small pyramid using small cylinder
  const evfGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.22, 4);
  evfGeo.rotateY(Math.PI / 4);
  const evfMesh = addPart(new THREE.Mesh(evfGeo, matBody), {
    pos: [0, 0.65, -0.28],
    target: [0, 1.55, 0],
  });
  evfMesh.name = 'anchor-evf'; // callout anchor
  // EVF eyepiece (back side, small)
  addPart(new THREE.Mesh(cyl(0.08, 0.09, 0.05, 32), matBodyDark), {
    pos: [0, 0.62, -0.66],
    rot: [Math.PI/2, 0, 0],
    target: [0, 1.55, -0.3],
  });

  // Top plate
  addPart(new THREE.Mesh(roundedBox(1.55, 0.08, 0.72, 0.05), matBody), {
    pos: [0, 0.54, -0.32],
    target: [0, 1.05, 0],
  });

  // ── branding / engraved labels ──────────────────────────────────────
  // "EOS R6 Mark III" on the front body face, below the lens mount.
  // Travels with the main chassis (delta [0,0,-0.7]). z=0.12 clears the
  // bevelled front face (~0.09) so the print sits on the surface.
  addPart(makeLabel('EOS R6  Mark III', { color: '#d8d2c4', weight: '600', w: 0.48, letterSpacing: '2px' }), {
    pos: [0.16, -0.47, 0.12],
    target: [0, 0, -0.9],
  });

  // Hot shoe
  addPart(new THREE.Mesh(box(0.28, 0.04, 0.2), matBodyDark), {
    pos: [0, 0.58, -0.18],
    target: [0, 1.85, 0],
  });
  // Hot shoe contacts (3 tiny rectangles)
  for (let i = 0; i < 3; i++) {
    addPart(new THREE.Mesh(box(0.04, 0.005, 0.13), matOchre), {
      pos: [-0.06 + i * 0.06, 0.6, -0.18],
      target: [0, 1.85, 0],
    });
  }

  // Mode dial (top left)
  const modeDialGroup = new THREE.Group();
  const modeBase = new THREE.Mesh(cyl(0.16, 0.165, 0.075, 32), matMetal);
  modeDialGroup.add(modeBase);
  // Tick marks around dial
  for (let i = 0; i < 12; i++) {
    const tick = new THREE.Mesh(box(0.006, 0.01, 0.018), matOchre);
    const a = (i / 12) * Math.PI * 2;
    tick.position.set(Math.cos(a) * 0.145, 0.04, Math.sin(a) * 0.145);
    modeDialGroup.add(tick);
  }
  modeDialGroup.position.set(-0.55, 0.6, -0.18);
  parts.push({
    mesh: modeDialGroup,
    rest: { position: { x: -0.55, y: 0.6, z: -0.18 }, rotation: { x: 0, y: 0, z: 0 } },
    target: { position: { x: -0.55, y: 1.75, z: -0.18 }, rotation: { x: 0, y: 0, z: 0 } },
    weight: 1, layer: 0,
  });
  group.add(modeDialGroup);

  // Top-plate LCD (right shoulder)
  addPart(new THREE.Mesh(box(0.32, 0.04, 0.14), matBodyDark), {
    pos: [0.45, 0.58, -0.32],
    target: [0, 1.35, 0],
  });
  // LCD screen surface (slightly raised)
  addPart(new THREE.Mesh(box(0.28, 0.012, 0.1), matOchre), {
    pos: [0.45, 0.605, -0.32],
    target: [0, 1.35, 0],
  });

  // Shutter button (top of grip, slightly angled)
  addPart(new THREE.Mesh(cyl(0.06, 0.055, 0.05, 24), matOchre), {
    pos: [0.62, 0.59, 0.0],
    rot: [0.18, 0, 0],
    target: [0, 1.45, 0],
  });

  // Front control dial (in front, top of grip)
  addPart(new THREE.Mesh(cyl(0.07, 0.08, 0.04, 32), matMetalLight), {
    pos: [0.62, 0.5, 0.12],
    rot: [Math.PI/2, 0, 0],
    target: [0, 1.25, 0.15],
  });

  // Power switch
  addPart(new THREE.Mesh(box(0.12, 0.03, 0.05), matBodyDark), {
    pos: [-0.58, 0.6, -0.04],
    target: [0, 1.4, 0],
  });

  // Vari-angle back LCD — flat photo plane mounted just outside the body
  // back, with a thin bezel frame around it. Displays one of Alston's
  // photos as a texture so the LCD is showing a real frame, like a camera
  // mid-review. Moves with the body chassis during the explosion so the
  // photo stays attached to the camera and is always clearly outside the
  // body's silhouette (visible when the assembly rotates around to face
  // the camera at p≈0.73).
  {
    const texLoader = new THREE.TextureLoader();
    // Sakura After Dark — night cherry blossoms over a canal, glowing
    // pink. An archive-only frame (not on the home page), reads vividly on
    // the small LCD. Max anisotropy keeps it sharp at glancing angles.
    const photoTex = texLoader.load('images/Japan/IMG_6090.JPG');
    photoTex.colorSpace = THREE.SRGBColorSpace;
    photoTex.anisotropy = maxAnisotropy;
    photoTex.colorSpace = THREE.SRGBColorSpace;

    // MeshBasicMaterial bypasses lighting entirely — the photo appears
    // at its full texture brightness regardless of scene illumination,
    // which is what we want for the LCD (it's emitting its own light,
    // not being lit by the scene). DoubleSide so the photo renders
    // whichever side of the plane faces the camera through the rotation.
    const matScreen = new THREE.MeshBasicMaterial({
      map: photoTex,
      side: THREE.DoubleSide,
      toneMapped: false,
    });

    // Bezel — sits at z=-0.78 (0.10 outside body back face at z=-0.68)
    const bezel = new THREE.Mesh(roundedBox(0.96, 0.66, 0.06, 0.03), matBodyDark);
    addPart(bezel, {
      pos: [0, 0, -0.78],
      target: [0, 0, -1.55],  // screen lifts off the back
    });

    // LCD photo plane — ~3:2 aspect. Pushed further outside the bezel
    // so there's no z-fighting (the bezel is 0.06 deep; plane needs to
    // sit clearly beyond bezel's outer face).
    const lcd = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.62),
      matScreen
    );
    addPart(lcd, {
      pos: [0, 0, -0.86],
      rot: [0, Math.PI, 0],   // face backwards so the photo isn't mirrored when you see the back
      target: [0, 0, -1.6],
    });
  }

  // Multi-controller (joystick, back)
  addPart(new THREE.Mesh(cyl(0.05, 0.05, 0.06, 24), matMetal), {
    pos: [0.55, 0.05, -0.68],
    rot: [Math.PI/2, 0, 0],
    target: [0, 0, -1.25],
  });

  // Back buttons (rear grid of 6 small buttons)
  for (let i = 0; i < 6; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    addPart(new THREE.Mesh(cyl(0.022, 0.022, 0.018, 16), matBodyDark), {
      pos: [0.5 + col * 0.07, -0.16 - row * 0.11, -0.68],
      rot: [Math.PI/2, 0, 0],
      target: [0, 0, -1.25],
      targetRot: [Math.PI/2, 0, 0],
    });
  }

  // Canon red dot (front, on grip)
  addPart(new THREE.Mesh(cyl(0.04, 0.04, 0.012, 24), matRed), {
    pos: [0.62, 0.2, 0.1],
    rot: [Math.PI/2, 0, 0],
    target: [0, 0, -0.9],
  });

  // AF assist (small lens on body front)
  addPart(new THREE.Mesh(cyl(0.04, 0.04, 0.01, 24), matBodyDark), {
    pos: [-0.42, 0.18, 0.1],
    rot: [Math.PI/2, 0, 0],
    target: [0, 0, -0.9],
  });

  // Strap lugs (rings on top corners of body)
  for (let i = 0; i < 2; i++) {
    addPart(new THREE.Mesh(tor(0.045, 0.014, 8, 24), matMetalLight), {
      pos: [i === 0 ? -0.82 : 0.82, 0.46, -0.12],
      rot: [0, 0, Math.PI/2],
      target: [(i === 0 ? -0.85 : 1.0), 0, 0],
    });
  }

  // Card door (right side of body — hinges open)
  addPart(new THREE.Mesh(box(0.06, 0.5, 0.32), matBody), {
    pos: [0.81, 0.0, -0.28],
    target: [1.0, 0, 0],
    targetRot: [0, -Math.PI/2.2, 0],
  });

  // Battery door (bottom)
  addPart(new THREE.Mesh(box(0.42, 0.06, 0.36), matBody), {
    pos: [-0.5, -0.55, -0.18],
    target: [0, -1.0, 0],
  });

  /* ════════════════════════════════════════════════════════════════════
     LENS — RF 24-70mm f/2.8 L IS USM
     ════════════════════════════════════════════════════════════════════ */

  // Lens mount on body (RF mount with bayonet)
  addPart(new THREE.Mesh(tor(0.4, 0.045, 12, 48), matMetalLight), {
    pos: [0, 0, 0.05],
    target: [0, 0, 0.95], layer: 1,
  });
  // RF mount red index dot
  addPart(new THREE.Mesh(cyl(0.012, 0.012, 0.012, 16), matRed), {
    pos: [0, 0.42, 0.07],
    rot: [Math.PI/2, 0, 0],
    target: [0, 0, 0.95], layer: 1,
  });

  // Lens barrel body (chunky cylinder, 24-70 is a big lens)
  const barrelGeo = cyl(0.35, 0.38, 0.62, 64);
  const barrel = new THREE.Mesh(barrelGeo, matBody);
  barrel.rotation.x = Math.PI / 2;
  addPart(barrel, {
    pos: [0, 0, 0.5],
    rot: [Math.PI/2, 0, 0],
    target: [0, -1.05, 1.35], layer: 1,
  });

  // Zoom ring (wide, with knurled texture — separate cylinder slightly larger)
  const zoomGeo = cyl(0.395, 0.395, 0.18, 64);
  addPart(new THREE.Mesh(zoomGeo, matBodyDark), {
    pos: [0, 0, 0.38],
    rot: [Math.PI/2, 0, 0],
    target: [0, -1.05, 2.15], layer: 1,
  });
  // Zoom ring knurl ridges — single InstancedMesh (24 draw calls -> 1)
  {
    const knurlZoom = new THREE.InstancedMesh(box(0.012, 0.16, 0.008), matMetal, 24);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0);
      dummy.rotation.set(0, 0, a);
      dummy.updateMatrix();
      knurlZoom.setMatrixAt(i, dummy.matrix);
    }
    knurlZoom.instanceMatrix.needsUpdate = true;
    knurlZoom.frustumCulled = false;
    addPart(knurlZoom, {
      pos: [0, 0, 0.38],
      target: [0, -1.05, 2.15], layer: 1,
    });
  }

  // Focus ring (narrower, in front of zoom)
  addPart(new THREE.Mesh(cyl(0.39, 0.39, 0.1, 64), matBodyDark), {
    pos: [0, 0, 0.6],
    rot: [Math.PI/2, 0, 0],
    target: [0, -1.05, 2.45], layer: 1,
  });
  // Focus ring knurl ridges — single InstancedMesh (32 draw calls -> 1)
  {
    const knurlFocus = new THREE.InstancedMesh(box(0.008, 0.09, 0.006), matMetal, 32);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 0.394, Math.sin(a) * 0.394, 0);
      dummy.rotation.set(0, 0, a);
      dummy.updateMatrix();
      knurlFocus.setMatrixAt(i, dummy.matrix);
    }
    knurlFocus.instanceMatrix.needsUpdate = true;
    knurlFocus.frustumCulled = false;
    addPart(knurlFocus, {
      pos: [0, 0, 0.6],
      target: [0, -1.05, 2.45], layer: 1,
    });
  }

  // Control ring (back of lens, near mount)
  addPart(new THREE.Mesh(cyl(0.385, 0.385, 0.05, 64), matMetal), {
    pos: [0, 0, 0.22],
    rot: [Math.PI/2, 0, 0],
    target: [0, -1.05, 0.75], layer: 1,
  });

  // L-ring (red, signature L lens marker)
  addPart(new THREE.Mesh(tor(0.4, 0.014, 8, 64), matRed), {
    pos: [0, 0, 0.72],
    target: [0, -1.05, 2.75], layer: 1,
  });

  // Front element ring (filter thread housing)
  addPart(new THREE.Mesh(tor(0.36, 0.04, 12, 48), matBodyDark), {
    pos: [0, 0, 0.78],
    target: [0, -1.05, 2.95], layer: 1,
  });
  // Lens hood mount tabs (3 small bumps)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    addPart(new THREE.Mesh(box(0.025, 0.025, 0.03), matMetal), {
      pos: [Math.cos(a) * 0.37, Math.sin(a) * 0.37, 0.8],
      target: [0, -1.05, 2.95], layer: 1,
    });
  }

  // 7 lens glass elements — chain from rear to front
  // Each is a slightly differently sized disc with a metal rim
  const lensSpecs = [
    { rG: 0.20, rR: 0.22, depth: 0.16, mat: matGlass,     z: 0.10 },
    { rG: 0.22, rR: 0.24, depth: 0.20, mat: matGlassTint, z: 0.22 },
    { rG: 0.25, rR: 0.27, depth: 0.16, mat: matGlass,     z: 0.34 },
    { rG: 0.27, rR: 0.29, depth: 0.18, mat: matGlassTint, z: 0.46 },
    { rG: 0.29, rR: 0.31, depth: 0.20, mat: matGlass,     z: 0.56 },
    { rG: 0.31, rR: 0.33, depth: 0.16, mat: matGlassTint, z: 0.66 },
    { rG: 0.33, rR: 0.35, depth: 0.18, mat: matGlass,     z: 0.74 },
  ];
  lensSpecs.forEach((s, i) => {
    const el = lensElement(s.rG, s.rR, s.depth, s.mat);
    if (i === 4) el.name = 'anchor-optics'; // callout anchor (mid element)
    el.position.set(0, 0, s.z);
    // Target: chain forward AND fan slightly upward as they get rear
    const tPos = { x: 0, y: 0, z: 1.5 + i * 0.34 };   // one optical axis, even pitch
    parts.push({
      mesh: el,
      rest:   { position: { x: 0, y: 0, z: s.z }, rotation: { x: 0, y: 0, z: 0 } },
      target: { position: tPos, rotation: { x: 0, y: 0, z: 0 } },
      weight: 1, layer: 1,
    });
    group.add(el);
  });

  // Aperture blades (9 thin triangles between elements 3-4)
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.02);
    shape.lineTo(0.18, 0.0);
    shape.lineTo(0, 0.02);
    shape.closePath();
    const blade = new THREE.Mesh(new THREE.ShapeGeometry(shape), matMetal);
    blade.position.set(Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0.40);
    blade.rotation.z = a;
    addPart(blade, {
      pos: [Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0.40],
      rot: [0, 0, a],
      target: [Math.cos(a) * 0.05, Math.sin(a) * 0.05, 1.95],   // iris opens a touch, stays an iris
      targetRot: [0, 0, 0.35], layer: 1,
    });
  }

  // Lens switches (AF/MF + IS on/off, on left side of lens)
  for (let i = 0; i < 2; i++) {
    addPart(new THREE.Mesh(box(0.035, 0.06, 0.025), matBodyDark), {
      pos: [-0.4, -0.05 + i * 0.13, 0.46],
      target: [0, -1.05, 1.35], layer: 1,
    });
    // Switch nub
    addPart(new THREE.Mesh(box(0.018, 0.04, 0.012), matOchre), {
      pos: [-0.418, -0.05 + i * 0.13, 0.46],
      target: [0, -1.05, 1.35], layer: 1,
    });
  }

  /* ════════════════════════════════════════════════════════════════════
     INTERNALS — revealed during explosion
     These start at zero scale-equivalent (clipped inside body) and fly
     out to meaningful positions when the assembly opens.
     ════════════════════════════════════════════════════════════════════ */

  // Full-frame CMOS sensor + IBIS frame — flies straight out the front
  const sensorGroup = new THREE.Group();
  const sensorPlate = new THREE.Mesh(box(0.38, 0.26, 0.02), matSensor);
  sensorGroup.add(sensorPlate);
  // IBIS suspension arms (4 corners)
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Mesh(cyl(0.008, 0.008, 0.12, 8), matMetalLight);
    const cx = (i % 2) ? 0.21 : -0.21;
    const cy = (i < 2) ? 0.15 : -0.15;
    arm.position.set(cx, cy, 0);
    arm.rotation.z = Math.atan2(cy, cx);
    sensorGroup.add(arm);
  }
  sensorGroup.name = 'anchor-sensor'; // callout anchor
  sensorGroup.position.set(0, 0, 0.03);
  parts.push({
    mesh: sensorGroup,
    rest:   { position: { x: 0, y: 0,    z: 0.03 }, rotation: { x: 0, y: 0, z: 0 } },
    target: { position: { x: 0, y: 0,  z: 0.6  }, rotation: { x: 0, y: 0, z: 0 } },
    weight: 1, layer: 2,
  });
  group.add(sensorGroup);

  // PCB (behind sensor)
  const pcbMesh = addPart(new THREE.Mesh(box(0.55, 0.42, 0.02), matPCB), {
    pos: [0, 0, -0.12],
    target: [0, 0, 0.25], layer: 2,
  });
  pcbMesh.name = 'anchor-pcb'; // callout anchor
  // DIGIC X processor chip (on PCB)
  addPart(new THREE.Mesh(box(0.14, 0.14, 0.035), matChip), {
    pos: [0.08, 0.05, -0.1],
    target: [0, 0, 0.25], layer: 2,
  });
  // Smaller chips on PCB
  for (let i = 0; i < 3; i++) {
    addPart(new THREE.Mesh(box(0.07, 0.05, 0.02), matChip), {
      pos: [-0.18 + i * 0.05, -0.12, -0.1],
      target: [0, 0, 0.25], layer: 2,
    });
  }

  // Battery (LP-E6P) inside grip
  const battMesh = addPart(new THREE.Mesh(box(0.18, 0.42, 0.14), matBodyDark), {
    pos: [-0.82, -0.18, -0.32],
    target: [-0.85, -1.4, 0], layer: 2,
  });
  battMesh.name = 'anchor-battery'; // callout anchor
  // Battery contacts (3 golden strips on top)
  for (let i = 0; i < 3; i++) {
    addPart(new THREE.Mesh(box(0.018, 0.012, 0.018), matOchre), {
      pos: [-0.86 + i * 0.04, 0.03, -0.32],
      target: [-0.85, -1.4, 0], layer: 2,
    });
  }

  // CFexpress card (top slot)
  addPart(new THREE.Mesh(box(0.14, 0.1, 0.015), matMetalLight), {
    pos: [0.78, 0.1, -0.32],
    target: [1.5, 0.15, 0], layer: 2,
  });
  // CFexpress label strip
  addPart(new THREE.Mesh(box(0.06, 0.025, 0.005), matOchre), {
    pos: [0.76, 0.115, -0.318],
    target: [1.5, 0.15, 0], layer: 2,
  });

  // SD card (bottom slot)
  addPart(new THREE.Mesh(box(0.12, 0.09, 0.012), matMetal), {
    pos: [0.78, -0.05, -0.32],
    target: [1.5, -0.15, 0], layer: 2,
  });

  // Random screw heads scattered around the body — mechanical detail
  // They fly out radially when exploded
  const screwPositions = [
    [-0.7, 0.42, -0.65], [0.7, 0.42, -0.65],
    [-0.7, -0.42, -0.65], [0.7, -0.42, -0.65],
    [-0.42, -0.55, -0.1], [0.42, -0.55, -0.1],
    [-0.55, 0.3, 0.05], [0.55, 0.3, 0.05],
  ];
  for (const sp of screwPositions) {
    addPart(new THREE.Mesh(cyl(0.016, 0.018, 0.012, 16), matMetalLight), {
      pos: sp,
      rot: [Math.PI/2, 0, 0],
      target: [sp[0] * 0.45, sp[1] * 0.45, -0.9],
    });
  }

  return { group, parts };
}

window.Camera3D = Camera3D;
