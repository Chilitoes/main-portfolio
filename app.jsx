// ============ Opening Intro + Aperture Iris (first-load & route transitions) ============
// First load (~3.08 s, desktop & phones):
//   Beat 1 (0.00–0.92 s): viewfinder frame draws + center AF hunts & locks green
//   Beat 2 (0.92–2.23 s): 3 staggered shutter-capture photos pop in, then settle
//   Beat 3 (2.23–3.08 s): SVG lens diaphragm (7 blades desktop / 5 phones) opens
// Skippable at any beat (click/tap, Escape, Enter). Skipped on repeat visits and
// under Reduce Motion.
// Route changes: fast iris-only (7 blades desktop / 5 blades phones; closes in
// 180 ms, swaps behind closed blades, opens in 260 ms). Under Reduce Motion,
// skipped in favor of a 100 ms CSS opacity dissolve on .route-stage.
const INTRO_SHOTS = [
  { id: "main", base: "/images/Japan/IMG_0393" },
  { id: "left", base: "/images/Japan/IMG_1282" },
  { id: "right", base: "/images/Singapore/IMG_6462" },
];

function ApertureIris({ leaving }) {
  const isReduce = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isPhone = () => window.matchMedia && window.matchMedia("(max-width: 900px), (hover: none)").matches;

  const [state, setState] = React.useState(() => {
    if (isReduce() || sessionStorage.getItem("as-intro-seen")) return null;
    return { mode: "intro", blades: isPhone() ? 5 : 7 };
  });

  const ringRef = React.useRef(null);
  const bladeRefs = React.useRef([]);
  const edgeRefs = React.useRef([]);
  const fstopRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const openRef = React.useRef(state ? 0 : 1);
  const rafRef = React.useRef(null);
  const prevLeaving = React.useRef(false);

  const stopRaf = () => {
    if (rafRef.current != null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
  };

  // Trigger iris on route changes (leaving: false → true → false)
  React.useEffect(() => {
    if (leaving === prevLeaving.current) return;
    prevLeaving.current = leaving;
    if (isReduce()) { setState(null); openRef.current = 1; return; }
    if (leaving) {
      setState({ mode: "closing", blades: isPhone() ? 5 : 7 });
    } else {
      setState((cur) => (cur ? { mode: "opening", blades: cur.blades } : null));
    }
  }, [leaving]);

  // Dismiss initial #intro cover if we aren't playing the intro iris
  React.useEffect(() => {
    if (!state) window.hideLoader();
  }, []);

  // Run the active iris animation (intro / closing / opening); 0 idle rAF once done
  React.useLayoutEffect(() => {
    stopRaf();
    if (!state) return undefined;

    const { mode, blades } = state;
    const tanHalf = Math.tan(Math.PI / blades);
    // The overlay's own box: on iOS it is the large viewport (behind the
    // toolbar), which can be taller than innerHeight.
    const box = ringRef.current && ringRef.current.ownerSVGElement
      ? ringRef.current.ownerSVGElement.getBoundingClientRect() : null;
    const W = (box && box.width) || window.innerWidth, H = (box && box.height) || window.innerHeight;
    const maxDim = Math.max(W, H, 1);
    const aMax = Math.hypot((1000 * W) / maxDim, (1000 * H) / maxDim) * 1.05;

    const apply = (open) => {
      openRef.current = open;
      const a = open * aMax;
      const yOff = -a * tanHalf;
      const rot = (1 - open) * 38 + (blades === 5 ? 12 : 6);
      const tr = `translate(${a.toFixed(1)} ${yOff.toFixed(1)})`;
      if (ringRef.current) ringRef.current.setAttribute("transform", `rotate(${rot.toFixed(2)})`);
      const edgeOp = (0.18 + Math.min(1, open * 5) * (1 - open * 0.65) * 0.82).toFixed(3);
      for (let i = 0; i < blades; i++) {
        const b = bladeRefs.current[i];
        if (b) b.setAttribute("transform", tr);
        const e = edgeRefs.current[i];
        if (e) { e.setAttribute("transform", tr); e.style.opacity = edgeOp; }
      }
    };

    const easeInOutSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    if (mode === "intro") {
      // Heavy first-load work (the WebGL camera) waits for "as-intro-done",
      // so a 300 ms shader compile never freezes the opening sequence.
      window.__asIntroPlaying = true;
      apply(0);
      if (fstopRef.current) fstopRef.current.style.opacity = "0";
      sessionStorage.setItem("as-intro-seen", "1");
      window.hideLoader();

      // Single clamped rAF timeline keeps Beats 1–2 and Beat 3 iris in lockstep
      // even under CPU throttling, with zero React re-renders.
      const T_LOCK = 600;
      const T_S1 = 920;
      const T_S2 = 1220;
      const T_S3 = 1520;
      const T_OUT = 2080;
      const T_IRIS = 2230;
      const IRIS_DUR = 850;

      const stage = stageRef.current;
      let elapsed = 0, lastNow = null, step = 0;

      const finish = () => {
        stopRaf();
        openRef.current = 1;
        setState(null);
      };
      const onKey = (e) => { if (e.key === "Escape" || e.key === "Enter") finish(); };
      window.addEventListener("keydown", onKey);

      const tick = (now) => {
        if (lastNow != null) elapsed += Math.min(40, Math.max(0, now - lastNow));
        lastNow = now;

        if (stage) {
          if (step < 1 && elapsed >= T_LOCK) { stage.classList.add("ivf-locked"); step = 1; }
          if (step < 2 && elapsed >= T_S1)   { stage.classList.add("ivf-s1"); step = 2; }
          if (step < 3 && elapsed >= T_S2)   { stage.classList.add("ivf-s2"); step = 3; }
          if (step < 4 && elapsed >= T_S3)   { stage.classList.add("ivf-s3"); step = 4; }
          if (step < 5 && elapsed >= T_OUT)  { stage.classList.add("ivf-out"); step = 5; }
          if (step < 6 && elapsed >= T_IRIS) { stage.classList.add("ivf-gone"); step = 6; }
        }

        if (elapsed >= T_OUT && elapsed < T_IRIS) {
          if (fstopRef.current) {
            fstopRef.current.style.opacity = Math.min(1, (elapsed - T_OUT) / (T_IRIS - T_OUT)).toFixed(3);
          }
        } else if (elapsed >= T_IRIS) {
          const raw = Math.min(1, (elapsed - T_IRIS) / IRIS_DUR);
          // Sine ease-in-out spreads the opening evenly across the full 0.85 s
          apply(easeInOutSine(raw));
          if (fstopRef.current) {
            const fo = raw < 0.65 ? 1 : Math.max(0, 1 - (raw - 0.65) / 0.3);
            fstopRef.current.style.opacity = fo.toFixed(3);
          }
          if (raw >= 1) { finish(); return; }
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      return () => {
        stopRaf();
        window.removeEventListener("keydown", onKey);
        window.__asIntroPlaying = false;
        window.dispatchEvent(new Event("as-intro-done"));
      };
    }

    if (mode === "closing") {
      const from = openRef.current;
      apply(from);
      const dur = 180;
      let elapsed = 0, lastNow = null;
      const tick = (now) => {
        if (lastNow != null) elapsed += Math.min(40, Math.max(0, now - lastNow));
        lastNow = now;
        const raw = Math.min(1, elapsed / dur);
        apply(from * (1 - easeInOutSine(raw)));
        if (raw >= 1) { rafRef.current = null; return; }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      return stopRaf;
    }

    if (mode === "opening") {
      const from = openRef.current;
      apply(from);
      const dur = 260;
      let elapsed = 0, lastNow = null;
      const tick = (now) => {
        if (lastNow != null) elapsed += Math.min(40, Math.max(0, now - lastNow));
        lastNow = now;
        const raw = Math.min(1, elapsed / dur);
        apply(from + (1 - from) * easeOutCubic(raw));
        if (raw >= 1) { rafRef.current = null; openRef.current = 1; setState(null); return; }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      return stopRaf;
    }

    return stopRaf;
  }, [state]);

  if (!state) return null;

  const { mode, blades } = state;
  const skipIntro = mode === "intro" ? () => { stopRaf(); openRef.current = 1; setState(null); } : undefined;

  return (
    <div
      className={"iris-overlay" + (mode === "intro" ? " iris-intro" : "")}
      aria-hidden="true"
      onClick={skipIntro}
    >
      <svg className="iris-svg" viewBox="-1000 -1000 2000 2000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="iris-blade-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1c1915" />
            <stop offset="55%" stopColor="#0f0d0b" />
            <stop offset="100%" stopColor="#070605" />
          </linearGradient>
        </defs>
        <g ref={ringRef}>
          {Array.from({ length: blades }).map((_, i) => (
            <g key={"b" + i} transform={`rotate(${(i * 360) / blades})`}>
              <g ref={(el) => { bladeRefs.current[i] = el; }}>
                <path
                  d="M 0 0 L 0 2800 L 2800 2800 L 2800 0 Z"
                  fill="url(#iris-blade-grad)"
                  stroke="#000"
                  strokeWidth="2.5"
                />
              </g>
            </g>
          ))}
          {Array.from({ length: blades }).map((_, i) => (
            <g key={"e" + i} transform={`rotate(${(i * 360) / blades})`}>
              <g ref={(el) => { edgeRefs.current[i] = el; }}>
                <line
                  x1="0" y1="0" x2="0" y2="2800"
                  stroke="rgba(200,162,101,0.5)"
                  strokeWidth="1.5"
                />
              </g>
            </g>
          ))}
        </g>
      </svg>
      {mode === "intro" && (
        <div className="ivf-stage" ref={stageRef}>
          <div className="ivf-vignette" />
          <div className="ivf-safe">
            <div className="ivf-frame">
              <span className="ivf-line ivf-h h1" />
              <span className="ivf-line ivf-h h2" />
              <span className="ivf-line ivf-v v1" />
              <span className="ivf-line ivf-v v2" />
              <span className="ivf-c tl"><i className="h" /><i className="v" /></span>
              <span className="ivf-c tr"><i className="h" /><i className="v" /></span>
              <span className="ivf-c bl"><i className="h" /><i className="v" /></span>
              <span className="ivf-c br"><i className="h" /><i className="v" /></span>
              <div className="ivf-af">
                <span className="b tl" />
                <span className="b tr" />
                <span className="b bl" />
                <span className="b br" />
                <span className="dot" />
                <span className="ivf-af-tag">
                  <span className="t-hunt">AF</span>
                  <span className="t-lock">AF LOCK</span>
                </span>
              </div>
              <div className="ivf-hud">
                <span className="ivf-hud-item ss">1/250</span>
                <span className="ivf-hud-item exp">EXP +0.3</span>
                <span className="ivf-hud-item iso">ISO 1600</span>
                <span className="ivf-hud-item fstop">f/1.4</span>
              </div>
            </div>
            <div className="ivf-shots">
              {INTRO_SHOTS.map((s) => (
                <div key={s.id} className={"ivf-shot ivf-shot-" + s.id}>
                  <picture>
                    <source media="(max-width: 900px)" type="image/avif" srcSet={s.base + "-480.avif"} />
                    <source media="(max-width: 900px)" type="image/webp" srcSet={s.base + "-480.webp"} />
                    <source type="image/avif" srcSet={s.base + "-960.avif"} />
                    <source type="image/webp" srcSet={s.base + "-960.webp"} />
                    <img
                      className="ivf-shot-img"
                      src={s.base + ".JPG"}
                      alt=""
                      decoding="async"
                      fetchpriority="high"
                    />
                  </picture>
                  <span className="ivf-shutter-flash" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {mode === "intro" && <div className="iris-fstop" ref={fstopRef}>f/1.4</div>}
    </div>
  );
}

// ============ App root ============

function App() {
  const { route, query, leaving, go } = window.useRouter();
  const [t, setTweak] = window.useTweaks(window.TWEAK_DEFAULTS);

  // Apply font tweaks via CSS vars on :root
  React.useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--serif", `"${t.serifFamily}", Georgia, "Times New Roman", serif`);
    r.setProperty("--sans", `"${t.sansFamily}", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif`);
    r.setProperty("--mono", `"${t.monoFamily}", ui-monospace, SFMono-Regular, Menlo, monospace`);
    r.setProperty("--headline-weight", String(t.headlineWeight));
    r.setProperty("--headline-tracking", t.headlineTracking + "em");
  }, [t.serifFamily, t.sansFamily, t.monoFamily, t.headlineWeight, t.headlineTracking]);


  // Lightbox state (shared across pages)
  const [lbIndex, setLbIndex] = React.useState(null);

  // Update browser tab title per route
  React.useEffect(() => {
    const titles = {
      home: "Alston Shi — Travel & Editorial Photographer | Singapore",
      archive: "Archive — Alston Shi Photography",
      about: "About — Alston Shi Photography",
      contact: "Contact — Alston Shi Photography",
    };
    document.title = titles[route] || titles.home;
  }, [route]);

  // Re-run reveal observer whenever route changes
  window.useReveal([route, leaving]);

  const onOpenLightbox = (i) => setLbIndex(i);
  const onCloseLightbox = () => setLbIndex(null);
  const onPrev = () => setLbIndex((i) => (i == null ? null : (i - 1 + window.PORTFOLIO.length) % window.PORTFOLIO.length));
  const onNext = () => setLbIndex((i) => (i == null ? null : (i + 1) % window.PORTFOLIO.length));

  let Page = null;
  if (route === "home") Page = window.Home;
  else if (route === "archive") Page = window.Portfolio;
  else if (route === "about") Page = window.About;
  else if (route === "contact") Page = window.Contact;
  else Page = window.Home;

  return (
    <React.Fragment>
      <window.Nav route={route} go={go} />

      <div className={"route-stage " + (leaving ? "route-leaving" : "route-entering")}>
        <Page go={go} query={query} onOpenLightbox={onOpenLightbox} />
      </div>

      <ApertureIris leaving={leaving} />

      <window.Lightbox
        items={window.PORTFOLIO}
        index={lbIndex}
        onClose={onCloseLightbox}
        onPrev={onPrev}
        onNext={onNext}
      />

      <window.TweaksPanel title="Tweaks">
        <window.TweakSection label="Typography" />
        <window.TweakSelect
          label="Headline serif"
          value={t.serifFamily}
          options={[
            "Cormorant Garamond",
            "EB Garamond",
            "Libre Caslon Text",
            "Lora",
            "Crimson Pro",
            "Playfair Display",
            "Fraunces",
            "Georgia",
          ]}
          onChange={(v) => setTweak("serifFamily", v)}
        />
        <window.TweakSelect
          label="Body sans"
          value={t.sansFamily}
          options={["Inter", "Work Sans", "Nunito Sans", "Helvetica Neue", "Georgia"]}
          onChange={(v) => setTweak("sansFamily", v)}
        />
        <window.TweakSelect
          label="Label mono"
          value={t.monoFamily}
          options={["JetBrains Mono", "Inter", "Work Sans", "Georgia"]}
          onChange={(v) => setTweak("monoFamily", v)}
        />
        <window.TweakSlider
          label="Headline weight"
          value={t.headlineWeight}
          min={300} max={500} step={100}
          onChange={(v) => setTweak("headlineWeight", v)}
        />
        <window.TweakSlider
          label="Headline tracking"
          value={t.headlineTracking}
          min={-0.05} max={0} step={0.005} unit="em"
          onChange={(v) => setTweak("headlineTracking", v)}
        />
      </window.TweaksPanel>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App />);
