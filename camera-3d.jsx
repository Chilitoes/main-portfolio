// ============ Camera Anatomy ============
// Desktop: a Three.js Canon EOS R6 Mark III + RF 24-70mm f/2.8 L built from
// ~50 primitives. Scroll drives explode → hold → reassemble → turn to the back,
// ending on the photo on the rear LCD (click it to open it). It renders only
// while something moves, so a settled page costs no GPU.
// Phones (≤900px) get the same scene, framed for portrait and lighter: wider
// lens, 1.15x pixels, fewer lights and motes, no callouts or cursor tilt.
// Fallback when THREE is missing or WebGL won't start: three pre-rendered
// stills that crossfade by phase. Reduce Motion: the stills as a triptych.

const CAM_PHILOSOPHY = [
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
// Section progress → caption phase. 0–.05 rest, .05–.32 explode, .32–.55 hold,
// .55–.78 reassemble + turn, .78–1 the photo on the back screen.
const camPhaseAt = (p) => (p < 0.2 ? 0 : p < 0.55 ? 1 : p < 0.78 ? 2 : 3);
// The photo shown on the rear LCD (opens in the lightbox).
const CAM_LCD_FILE = "Japan/IMG_6090.JPG";
// Pre-rendered stills (scripts/camera-stills.html) and part pins on the
// exploded still, in % of the image.
const CAM_STILL = (n) => `/images/camera/r6-${n}`;
const CAM_PINS = [
  { num: "01", label: "CMOS",     x: 49.0, y: 50.5 },
  { num: "02", label: "RF 24-70", x: 72.7, y: 58.5 },
  { num: "03", label: "DIGIC X",  x: 36.5, y: 41.5 },
  { num: "04", label: "LP-E6P",   x: 18.0, y: 70.0 },
  { num: "05", label: "EVF",      x: 36.7, y: 15.6 },
];

function CamCaption({ phase, onOpenLcd }) {
  const cur = CAM_PHILOSOPHY[phase];
  return (
    <div className="cam3d-cap">
      <div className="cam3d-kicker">{cur.kicker}</div>
      <h2 className="cam3d-title" key={"t" + phase}>{cur.title}</h2>
      <p className="cam3d-desc" key={"d" + phase}>{cur.desc}</p>
      <div className="cam3d-spec" key={"s" + phase}>{cur.spec}</div>
      {phase === 3 && <CamLinks onOpenLcd={onOpenLcd} />}
      <div className="cam3d-progress" aria-hidden="true">
        {CAM_PHILOSOPHY.map((_, i) => (
          <span key={i} className={"c3d-dot" + (i === phase ? " on" : (i < phase ? " past" : ""))} />
        ))}
      </div>
    </div>
  );
}

function CamLinks({ onOpenLcd }) {
  return (
    <div className="cam3d-links">
      <a href="#/archive" data-cursor="hover">View Archive <span aria-hidden="true">→</span></a>
      <a href="#/contact" data-cursor="hover">Get in Touch <span aria-hidden="true">→</span></a>
      {onOpenLcd && (
        <button type="button" className="cam3d-lcd-link" onClick={onOpenLcd} data-cursor="hover">
          See the photo on the screen
        </button>
      )}
    </div>
  );
}

function CamStill({ n, className, alt = "" }) {
  return (
    <picture>
      <source type="image/avif" srcSet={CAM_STILL(n) + ".avif"} />
      <img className={className} src={CAM_STILL(n) + ".webp"} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}

function Camera3D({ onOpenLightbox }) {
  const [mode, setMode] = React.useState(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
    if (typeof THREE === "undefined") return "stills";
    return "webgl";
  });
  const lcdIdx = window.PORTFOLIO.indexOf(window.PORTFOLIO_BY_FILE[CAM_LCD_FILE]);
  const onOpenLcd = onOpenLightbox && lcdIdx >= 0 ? () => onOpenLightbox(lcdIdx) : null;
  if (mode === "static") return <CameraTriptych onOpenLcd={onOpenLcd} />;
  if (mode === "stills") return <CameraStills onOpenLcd={onOpenLcd} />;
  return <CameraWebGL onOpenLcd={onOpenLcd} onFail={() => setMode("stills")} />;
}

// Reduce Motion: one static row (stacked on phones), height: auto.
function CameraTriptych({ onOpenLcd }) {
  const panels = [[1, 0], [2, 1], [3, 3]];   // [still, caption]
  return (
    <section className="cam3d-section cam3d-static" aria-label="Camera anatomy">
      <div className="cam3d-fig" aria-hidden="true">
        <span className="cam3d-fig-no">FIG. 01</span>
        <span className="cam3d-fig-name">EOS R6 MARK III — EXPLODED VIEW</span>
      </div>
      <div className="cam3d-tri">
        {panels.map(([n, ph]) => {
          const c = CAM_PHILOSOPHY[ph];
          const still = <CamStill n={n} className="cam3d-tri-img" alt={n === 3 ? "The photo on the camera's back screen" : ""} />;
          return (
            <figure key={n} className="cam3d-tri-panel">
              {n === 3 && onOpenLcd
                ? <button type="button" className="cam3d-tri-photo" onClick={onOpenLcd} aria-label="Open the photo on the back screen">{still}</button>
                : <div className="cam3d-tri-photo">{still}</div>}
              <figcaption>
                <div className="cam3d-kicker">{c.kicker}</div>
                <h2 className="cam3d-title">{c.title}</h2>
                <p className="cam3d-desc">{c.desc}</p>
                <div className="cam3d-spec">{c.spec}</div>
                {ph === 3 && <CamLinks onOpenLcd={onOpenLcd} />}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

// Fallback (no THREE / no WebGL): three stills crossfading by phase. One passive
// scroll listener with cached geometry; React re-renders only when the phase changes.
function CameraStills({ onOpenLcd }) {
  const sectionRef = React.useRef(null);
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    let top = 0, runway = 1, last = -1;
    const measure = () => {
      top = sec.getBoundingClientRect().top + window.scrollY;
      runway = Math.max(1, sec.offsetHeight - window.innerHeight);
    };
    const read = () => {
      const ph = camPhaseAt(Math.max(0, Math.min(1, (window.scrollY - top) / runway)));
      if (ph !== last) { last = ph; setPhase(ph); }
    };
    measure(); read();
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => { measure(); read(); }) : null;
    if (ro) ro.observe(document.getElementById("app") || document.documentElement);
    window.addEventListener("scroll", read, { passive: true });
    return () => { if (ro) ro.disconnect(); window.removeEventListener("scroll", read); };
  }, []);
  const still = phase === 0 ? 1 : phase === 3 ? 3 : 2;
  return (
    <section className="cam3d-section cam3d-stills" ref={sectionRef} aria-label="Camera anatomy">
      <div className="cam3d-sticky">
        <div className="cam3d-stage">
          {[1, 2, 3].map((n) => (
            <div key={n} className={"cam3d-still" + (n === still ? " on" : "")} aria-hidden={n !== still}>
              <div className="cam3d-still-frame">
                <CamStill n={n} className="cam3d-still-img" />
                {n === 2 && CAM_PINS.map((pin) => (
                  <span key={pin.num} className="cam3d-pin" style={{ left: pin.x + "%", top: pin.y + "%" }}>
                    <b>{pin.num}</b>{pin.label}
                  </span>
                ))}
                {n === 3 && onOpenLcd && (
                  <button type="button" className="cam3d-lcd-hit" onClick={onOpenLcd}
                          tabIndex={still === 3 ? 0 : -1} aria-label="Open the photo on the back screen" />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="cam3d-fig" aria-hidden="true">
          <span className="cam3d-fig-no">FIG. 01</span>
        </div>
        <CamCaption phase={phase} onOpenLcd={onOpenLcd} />
      </div>
    </section>
  );
}

function CameraWebGL({ onOpenLcd, onFail }) {
  const sectionRef = React.useRef(null);
  const containerRef = React.useRef(null);
  const lcdBtnRef = React.useRef(null);
  const [phase, setPhase] = React.useState(0);
  // Build the scene only once the first-load intro has finished (see app.jsx).
  // Checked in an effect: the intro sets its flag in a layout effect, after render.
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    if (ready) return undefined;
    const go = () => setReady(true);
    if (!window.__asIntroPlaying) { go(); return undefined; }
    window.addEventListener("as-intro-done", go, { once: true });
    const t = setTimeout(go, 5500);
    return () => { window.removeEventListener("as-intro-done", go); clearTimeout(t); };
  }, [ready]);

  React.useEffect(() => {
    if (!ready) return undefined;
    const container = containerRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const easeInOut = (t) => t * t * (3 - 2 * t);
    // Same 900px phone breakpoint as the rest of the site; touch also covers
    // tablets, which keep the desktop framing but get the lighter rendering.
    const isPhone = window.matchMedia("(max-width: 900px)").matches;
    const isTouch = isPhone || window.matchMedia("(hover: none)").matches;

    /* ── scene ───────────────────────────────────────────────────────── */
    const scene = new THREE.Scene();
    // Phones: wider lens and further back so the whole spread fits portrait.
    const camera = new THREE.PerspectiveCamera(
      isPhone ? 42 : 30, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 100
    );
    camera.position.set(0, isPhone ? 0.35 : 0.25, isPhone ? 9.0 : 6.0);
    camera.lookAt(0, -0.05, 0);

    // No WebGL (blocked, out of contexts, old GPU): show the stills instead of
    // an empty 280vh section.
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true, alpha: true, stencil: false, powerPreference: "high-performance"
      });
      if (!renderer.getContext()) throw new Error("no WebGL context");
    } catch (err) {
      if (renderer) renderer.dispose();
      if (onFail) onFail();
      return undefined;
    }
    // Touch: 1.15x keeps MSAA edges crisp at ~40% less shading work than 1.5x.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1.15 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.55;            // brighter overall curve
    container.appendChild(renderer.domElement);

    // Render on demand: anything that changes the picture calls kick().
    let raf = null;
    let visible = false;
    let ctxLost = false;
    const kick = () => { if (visible && !ctxLost && raf == null) { lastNow = 0; raf = requestAnimationFrame(tick); } };

    /* ── lighting + environment + model ─────────────────────────────── */
    const lights = camLights(scene, isTouch);
    let envTex = camEnvironment(renderer, scene);
    const built = buildModel(renderer.capabilities.getMaxAnisotropy(), () => kick());
    scene.add(built.group);
    camPrepareModel(built);
    const lcdMesh = built.group.getObjectByName("lcd-photo");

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
    // A sparse, still cloud of warm specks in the light volume (they no
    // longer drift: that kept the GPU busy on a page nobody was scrolling).
    {
      const COUNT = isTouch ? 50 : 110;
      const posArr = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        posArr[i * 3]     = (((i * 73) % 100) / 100 - 0.5) * 9;
        posArr[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.45) * 5;
        posArr[i * 3 + 2] = (((i * 89) % 100) / 100 - 0.6) * 5;
      }
      const moteGeo = new THREE.BufferGeometry();
      moteGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      scene.add(new THREE.Points(moteGeo, new THREE.PointsMaterial({
        color: 0xC8A265, size: 0.02, sizeAttenuation: true,
        transparent: true, opacity: 0.4, depthWrite: false,
        blending: THREE.AdditiveBlending,
      })));
    }

    /* ── technical callouts ──────────────────────────────────────────── */
    // Teardown-diagram labels with leader lines, pinned to key parts in 3D
    // and projected to the screen each rendered frame. They fade in as the
    // explosion reaches its peak.
    // Desktop only: on a phone the labels would cover the parts.
    const CALLOUTS = isPhone ? [] : [
      { anchor: 'anchor-sensor',  num: '01', label: 'FULL-FRAME CMOS', sub: '32.5 MP · DUAL PIXEL AF' },
      { anchor: 'anchor-optics',  num: '02', label: 'RF 24-70 F/2.8 L', sub: '21 ELEMENTS · 15 GROUPS' },
      { anchor: 'anchor-pcb',     num: '03', label: 'DIGIC X',          sub: 'IMAGE PROCESSOR' },
      { anchor: 'anchor-battery', num: '04', label: 'LP-E6P',           sub: 'POWER CELL' },
      { anchor: 'anchor-evf',     num: '05', label: 'OLED EVF',         sub: '5.76M DOTS' },
    ];
    const _v = new THREE.Vector3();
    const overlay = document.createElement('div');
    overlay.className = 'cam3d-callouts';
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'cam3d-callout-lines');
    overlay.appendChild(svg);
    const calloutEls = CALLOUTS.map((c) => {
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
    if (calloutEls.length) container.appendChild(overlay);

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
      const ph = camPhaseAt(scrollP);
      if (ph !== lastPhase) { lastPhase = ph; setPhase(ph); }
    };
    measureScroll();
    readScroll();
    const onScroll = () => { readScroll(); kick(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    // Phones: the Phase IV caption (with its links) fills the lower half, so
    // the payoff lifts the camera into the gap between the FIG plate and the
    // caption's measured top.
    const capEl = section.querySelector('.cam3d-cap');
    const figEl = section.querySelector('.cam3d-fig');
    let band = null;
    const measureBand = () => {
      band = isPhone && capEl && figEl
        ? { top: figEl.offsetTop + figEl.offsetHeight, bottom: capEl.offsetTop } : null;
    };
    measureBand();
    const capRo = isPhone && capEl && 'ResizeObserver' in window ? new ResizeObserver(() => { measureBand(); kick(); }) : null;
    if (capRo) capRo.observe(capEl);
    const roTarget = document.getElementById('app') || document.documentElement;
    const scrollRo = 'ResizeObserver' in window ? new ResizeObserver(() => { measureScroll(); readScroll(); kick(); }) : null;
    if (scrollRo && roTarget) scrollRo.observe(roTarget);

    /* ── mouse parallax ──────────────────────────────────────────────── */
    // The whole assembly leans a few degrees toward the cursor, eased in
    // the tick so it feels weighted rather than glued to the pointer.
    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 … 1
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    };
    if (!isTouch) window.addEventListener('mousemove', onMouse, { passive: true });

    /* ── fit-to-frame ────────────────────────────────────────────────── */
    // Measure the fully exploded pose once (and on resize) and pull the
    // camera back / pan until the whole spread sits inside a safe box that
    // keeps the caption clear.
    const PEAK_YAW = isPhone ? 0.55 : 0.78;      // fixed 3/4 view for the plate
    const PEAK_PITCH = 0.35;
    const BACK_YAW = Math.PI - 0.38;
    const SAFE = isPhone
      ? { x0: -0.92, x1: 0.92, y0: -0.2, y1: 0.66 }     // between the FIG plate and the phone caption
      : { x0: -0.22, x1: 0.94, y0: -0.9, y1: 0.74 };    // right of the desktop caption
    const camBaseZ = camera.position.z, camBaseY = camera.position.y;
    let fit = { z: camBaseZ, px: 0, py: 0 };
    const setCam = (z, px, py) => {
      camera.position.set(px, camBaseY + py, z);
      camera.lookAt(px, -0.05 + py, 0);
      camera.updateMatrixWorld(true);
    };
    const computeFit = () => {
      built.group.rotation.set(PEAK_PITCH, PEAK_YAW + 0.11, 0);
      built.group.position.set(0, 0, 0);
      camApplyParts(built.parts, 1);
      fit = camFitBox(built.group, camera, SAFE, camBaseZ, setCam);
      built.group.rotation.set(0.15, -0.55, 0);
    };

    /* ── resize ──────────────────────────────────────────────────────── */
    let vw = container.clientWidth, vh = container.clientHeight;
    const onResize = () => {
      measureBand();
      measureScroll();
      readScroll();
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0 || (w === vw && h === vh)) { kick(); return; }
      vw = w; vh = h;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      computeFit();
      calloutEls.forEach((c) => { c._bw = 0; });   // re-measure label boxes
      kick();
    };
    window.addEventListener('resize', onResize);

    /* ── animation curves ────────────────────────────────────────────── */
    const explodeCurve = (p) => {
      if (p < 0.32) return easeInOut(Math.max(0, (p - 0.05) / 0.27));
      if (p < 0.55) return 1;
      return 1 - easeInOut(Math.min(1, (p - 0.55) / 0.23));
    };
    // Turn to a fixed 3/4 view while opening, drift slowly during the hold,
    // swing round to the back while closing, then hold on the LCD photo.
    const yawCurve = (p) => {
      if (p < 0.32) return -0.55 + (PEAK_YAW + 0.55) * easeInOut(Math.max(0, (p - 0.05) / 0.27));
      if (p < 0.55) return PEAK_YAW + 0.22 * ((p - 0.32) / 0.23);
      return PEAK_YAW + 0.22 + (BACK_YAW - PEAK_YAW - 0.22) * easeInOut(Math.min(1, (p - 0.55) / 0.23));
    };
    // The payoff: a gentle push in on the back screen over .78 → .92.
    const pushCurve = (p) => easeInOut(Math.max(0, Math.min(1, (p - 0.78) / 0.14)));
    computeFit();

    const vio = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { readScroll(); kick(); }
      else if (raf != null) { cancelAnimationFrame(raf); raf = null; }
    }, { rootMargin: "200px" });
    vio.observe(section);

    // If the WebGL context is lost (GPU pressure, iOS backgrounding the tab),
    // stop, and on restore rebuild the PMREM studio (a render target, so its
    // pixels are gone) and re-render. Not back within 4 s while visible: fall
    // back to stills.
    let lostTimer = null;
    const armLostTimer = () => {
      clearTimeout(lostTimer);
      lostTimer = null;
      if (ctxLost && !document.hidden) {
        lostTimer = setTimeout(() => { if (ctxLost && onFail) onFail(); }, 4000);
      }
    };
    const onCtxLost = (e) => {
      e.preventDefault();
      ctxLost = true;
      if (raf != null) cancelAnimationFrame(raf);
      raf = null;
      armLostTimer();
    };
    const onCtxRestored = () => {
      ctxLost = false;
      clearTimeout(lostTimer);
      lostTimer = null;
      try { const t = camEnvironment(renderer, scene); if (envTex) envTex.dispose(); envTex = t; } catch (err) { /* keep the old one */ }
      kick();
    };
    const onVisibility = () => {
      if (!ctxLost) return;
      if (document.hidden) { clearTimeout(lostTimer); lostTimer = null; }
      else armLostTimer();
    };
    renderer.domElement.addEventListener("webglcontextlost", onCtxLost, false);
    renderer.domElement.addEventListener("webglcontextrestored", onCtxRestored, false);
    document.addEventListener("visibilitychange", onVisibility);

    // Scroll smoothing: the rendered progress chases the raw scroll position
    // each frame, so fast flicks resolve into one fluid motion. The loop
    // stops as soon as progress and tilt have settled.
    let smoothP = scrollP;
    let tiltX = 0, tiltY = 0;
    let lastNow = 0;
    const lcdCorners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];

    const tick = (now) => {
      raf = null;
      if (!visible || ctxLost) return;
      readScroll();
      const dt = Math.min(0.05, Math.max(0.001, (now - (lastNow || now - 16.7)) / 1000));
      lastNow = now;
      // Time-based exponential smoothing: same feel at 60 Hz and 120 Hz,
      // snappier on touch so it tracks iOS momentum scrolling.
      smoothP += (scrollP - smoothP) * (1 - Math.exp(-(isTouch ? 14 : 6) * dt));
      if (Math.abs(scrollP - smoothP) < 0.0005) smoothP = scrollP;
      const xT = explodeCurve(smoothP);
      const push = pushCurve(smoothP);

      camApplyParts(built.parts, xT);

      // Camera follows the measured fit: pull back + pan as the spread opens,
      // then eases in toward the back screen for the payoff.
      const restPx = isPhone ? 0 : -0.35;   // desktop rest pose sits clear of the caption
      const camZ = (camBaseZ + (fit.z - camBaseZ) * xT) * (1 - 0.16 * push);
      let lift = 0;
      if (band && push > 0) {
        const ndc = 1 - (band.top + band.bottom) / vh;               // band centre, NDC y
        lift = -ndc * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camZ * push;
      }
      setCam(camZ, restPx + (fit.px - restPx) * xT, fit.py * xT + lift);
      lights.rim.intensity = lights.rim.userData.base + xT * lights.rim.userData.gain;
      if (lights.rim2) lights.rim2.intensity = 2.4 + xT * 1.5;
      if (shadowMesh) {
        shadowMesh.material.opacity = 0.5 - xT * 0.3;
        const ss = 1 + xT * 0.9;
        shadowMesh.scale.set(ss, ss, 1);
      }

      // Cursor tilt eases toward the pointer, damped during the hold so the
      // plate stays readable.
      const damp = 1 - 0.6 * xT;
      const tx = mouseX * 0.07 * damp, ty = mouseY * 0.05 * damp;
      tiltX += (tx - tiltX) * (1 - Math.exp(-2.4 * dt));
      tiltY += (ty - tiltY) * (1 - Math.exp(-2.4 * dt));
      const tiltDone = Math.abs(tx - tiltX) < 0.0004 && Math.abs(ty - tiltY) < 0.0004;
      if (tiltDone) { tiltX = tx; tiltY = ty; }
      built.group.rotation.y = yawCurve(smoothP) + tiltX;
      built.group.rotation.x = 0.15 + 0.2 * xT + tiltY;

      // Teardown callouts: labels in two gutters either side of the spread,
      // sorted by height so leaders never cross. Only during the hold.
      const show = Math.max(0, Math.min(1, (xT - 0.85) / 0.15));
      if (show > 0 || calloutEls.some((c) => c._o > 0)) {
        built.group.updateMatrixWorld(true);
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

      // Click target over the back screen during the payoff.
      const btn = lcdBtnRef.current;
      if (btn && lcdMesh) {
        if (smoothP >= 0.8) {
          built.group.updateMatrixWorld(true);
          const g = lcdMesh.geometry.parameters;
          let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], i) => {
            lcdCorners[i].set(sx * g.width / 2, sy * g.height / 2, 0).applyMatrix4(lcdMesh.matrixWorld).project(camera);
            const px = (lcdCorners[i].x * 0.5 + 0.5) * vw, py = (-lcdCorners[i].y * 0.5 + 0.5) * vh;
            x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
          });
          btn.style.transform = `translate(${x0}px, ${y0}px)`;
          btn.style.width = (x1 - x0) + "px";
          btn.style.height = (y1 - y0) + "px";
          btn.hidden = false;
        } else if (!btn.hidden) btn.hidden = true;
      }

      renderer.render(scene, camera);
      if (smoothP !== scrollP || !tiltDone) raf = requestAnimationFrame(tick);
    };
    renderer.render(scene, camera);

    /* ── cleanup ─────────────────────────────────────────────────────── */
    return () => {
      if (raf != null) cancelAnimationFrame(raf);
      clearTimeout(lostTimer);
      vio.disconnect();
      if (scrollRo) scrollRo.disconnect();
      if (capRo) capRo.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", onCtxLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onCtxRestored);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouse);
      if (envTex) envTex.dispose();
      overlay.remove();
      container.removeChild(renderer.domElement);
      // Dispose geometries + materials + their textures (material.dispose()
      // does not free attached textures).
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
  }, [ready]);

  return (
    <section className="cam3d-section" ref={sectionRef} aria-label="Camera anatomy">
      <div className="cam3d-sticky">
        <div className="cam3d-canvas" ref={containerRef} aria-hidden="true" />
        <button ref={lcdBtnRef} type="button" className="cam3d-lcd-hit" hidden
                onClick={onOpenLcd || undefined} aria-label="Open the photo on the back screen"
                data-cursor="view" data-cursor-label="Open" />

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

        <CamCaption phase={phase} onOpenLcd={onOpenLcd} />
      </div>
    </section>
  );
}

/* ── shared scene helpers (also used by scripts/camera-stills.html) ───── */
// touch: 5 lights instead of 8 (the PMREM studio does the fill), the rest a
// little brighter to make up for it — less PBR fragment work per pixel.
function camLights(scene, touch = false) {
  scene.add(new THREE.AmbientLight(0x383840, 1.35));
  const key = new THREE.DirectionalLight(0xfff4e4, touch ? 4.0 : 3.3);
  key.position.set(2.4, 3.2, 2.4); scene.add(key);
  if (!touch) {
    const key2 = new THREE.DirectionalLight(0xeaf0ff, 1.8);
    key2.position.set(-2.6, 2.0, 2.0); scene.add(key2);
  }
  // Rim light from behind — the warm edge glow that defines the look
  const rimBase = touch ? 5.2 : 4.0;
  const rim = new THREE.DirectionalLight(0xE0B070, rimBase);
  rim.position.set(-1.6, 1.0, -2.0); scene.add(rim);
  rim.userData.base = rimBase; rim.userData.gain = touch ? 3.2 : 2.6;
  let rim2 = null;
  if (!touch) {
    rim2 = new THREE.DirectionalLight(0xFFCC88, 2.4);
    rim2.position.set(1.4, 1.6, -2.2); scene.add(rim2);
  }
  const fill = new THREE.DirectionalLight(0x5a78b0, touch ? 1.25 : 1.0);
  fill.position.set(-2.2, -1.0, 1.6); scene.add(fill);
  const accent = new THREE.PointLight(0xFFD8A0, touch ? 3.8 : 3.0, 10, 1.5);
  accent.position.set(0.8, 1.4, 1.8); scene.add(accent);
  if (!touch) {
    const accent2 = new THREE.PointLight(0xFFE0B0, 2.0, 8, 1.8);
    accent2.position.set(-0.6, 0.6, 1.6); scene.add(accent2);
  }
  return { rim, rim2 };
}

// A tiny hand-built "studio" (softbox panels) baked once through PMREM so
// metals and lens glass pick up real reflections.
function camEnvironment(renderer, scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0a09);
  const panel = (color, w, h, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color }));
    m.position.set(pos[0], pos[1], pos[2]);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  panel(0xfff2dc, 6, 3, [3, 5, 3]);      // warm overhead key softbox
  panel(0x9fb2d8, 4, 5, [-6, 1, 2]);     // cool side fill
  panel(0xe0b070, 5, 2.5, [-2, 2, -6]);  // warm rim card behind
  panel(0x2a2a33, 8, 8, [0, -6, 0]);     // dim floor bounce
  // sigma 0.04 stays within three.js's 20-sample blur limit (0.05 clipped
  // and logged two console warnings).
  const envTex = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();
  envScene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
  return envTex;
}

function camPrepareModel(built) {
  built.group.rotation.y = -0.55;
  built.group.rotation.x = 0.15;
  built.group.traverse((o) => {
    if (o.material && o.material.isMeshStandardMaterial) o.material.envMapIntensity = 0.55;
    // Glass without transmission (transmission renders the scene twice a frame).
    if (o.material && o.material.isMeshPhysicalMaterial && o.material.transmission > 0) {
      o.material.transmission = 0;
      o.material.opacity = 0.62;
      o.material.envMapIntensity = 1.4;
    }
  });
  // Ordered teardown: the shell lifts first (layer 0), then the lens slides
  // apart (1), then the internals step out (2).
  built.parts.forEach((p, i) => {
    p.delay = (p.layer || 0) * 0.14 + ((i * 37) % 23) / 23 * 0.04;
  });
}

function camApplyParts(parts, xT) {
  const ease = (t) => t * t * (3 - 2 * t);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    const d = p.delay || 0;
    const t = ease(Math.max(0, Math.min(1, (xT - d) / (1 - d)))) * (p.weight || 1);
    p.mesh.position.x = p.rest.position.x + (p.target.position.x - p.rest.position.x) * t;
    p.mesh.position.y = p.rest.position.y + (p.target.position.y - p.rest.position.y) * t;
    p.mesh.position.z = p.rest.position.z + (p.target.position.z - p.rest.position.z) * t;
    p.mesh.rotation.x = p.rest.rotation.x + (p.target.rotation.x - p.rest.rotation.x) * t;
    p.mesh.rotation.y = p.rest.rotation.y + (p.target.rotation.y - p.rest.rotation.y) * t;
    p.mesh.rotation.z = p.rest.rotation.z + (p.target.rotation.z - p.rest.rotation.z) * t;
  }
}

// Pull the camera back until the group's screen bounds fit the SAFE box (NDC),
// then return the pan that centres it there.
function camFitBox(group, camera, SAFE, baseZ, setCam) {
  const _bb = new THREE.Box3(), _bc = new THREE.Vector3();
  const bounds = () => {
    group.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    group.traverse((o) => {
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
  const sw = SAFE.x1 - SAFE.x0, sh = SAFE.y1 - SAFE.y0;
  let z = baseZ;
  setCam(z, 0, 0);
  for (let k = 0; k < 60; k++) {
    const b = bounds();
    if (b.x1 - b.x0 <= sw && b.y1 - b.y0 <= sh) break;
    z += 0.25; setCam(z, 0, 0);
  }
  const b = bounds();
  const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * z, halfW = halfH * camera.aspect;
  return {
    z,
    px: -(((SAFE.x0 + SAFE.x1) / 2) - ((b.x0 + b.x1) / 2)) * halfW,
    py: -(((SAFE.y0 + SAFE.y1) / 2) - ((b.y0 + b.y1) / 2)) * halfH,
  };
}

/* ──────────────────────────────────────────────────────────────────────
   Procedural model builder. Returns { group, parts } where parts are
   each { mesh, rest, target, weight } so the animation loop can lerp
   per-mesh between rest and target on every scroll frame.
   ────────────────────────────────────────────────────────────────────── */
function buildModel(maxAnisotropy = 4, onTexture) {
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
    const photoTex = texLoader.load('/images/Japan/IMG_6090-1920.webp', onTexture);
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
    lcd.name = 'lcd-photo';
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
// For scripts/camera-stills.html (renders the phone / Reduce Motion stills).
window.CAM3D = { buildModel, camLights, camEnvironment, camPrepareModel, camApplyParts, camFitBox };
