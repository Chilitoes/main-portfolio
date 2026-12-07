// ============ 3D Carousel with vertical wave ============
// Cards orbit on a ring with gentle vertical sine-wave bobbing.
// Translucent frosted glass cards. Scroll-driven.
// Adapted from the Claude Design handoff to use the local PORTFOLIO data.

// Real <picture>/<img> inside each carousel card so iOS Safari composites a
// native GPU image layer instead of software-tiling CSS background-image
// (which WebKit can partially clip during scroll transforms).
function CardPhoto({ src, alt }) {
  const m = typeof src === "string" && /^(.+)\.(jpe?g|png)$/i.exec(src);
  if (!m) {
    return (
      <img
        className="c3d-card-img"
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable="false"
      />
    );
  }
  const base = m[1];
  return (
    <picture className="c3d-card-pic">
      <source type="image/avif" srcSet={`${base}-480.avif`} />
      <source type="image/webp" srcSet={`${base}-480.webp`} />
      <img
        className="c3d-card-img"
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable="false"
      />
    </picture>
  );
}

function Cinematic3DCarousel({ onOpenLightbox }) {
  // Pick representative shots — keyed by file path so it stays stable across
  // data edits. Japan-heavy per photographer preference.
  const items = React.useMemo(() => {
    const picks = [
      "Japan/IMG_0393.JPG",       // Torii Gate, Hakone
      "Japan/IMG_0496.JPG",       // Skytree & Sakura
      "Japan/IMG_1282.JPG",       // Cherry Blossom Crossing
      "China/IMG_7694.JPG",       // Shanghai Night
      "Japan/IMG_5936.JPG",       // Neon Alley
      "Japan/IMG_8970.JPG",       // Sakura Canal
      "Taiwan/IMG_4112.jpeg",     // Taiwan
      "Japan/IMG_6229 2.JPG",     // Shibuya Crossing
    ];
    return picks
      .map((p) => window.PORTFOLIO_BY_FILE && window.PORTFOLIO_BY_FILE[p])
      .filter(Boolean);
  }, []);

  const N = items.length;
  const SLICE = N > 0 ? 360 / N : 0;

  const sectionRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const progressRef = React.useRef(null);
  const capCountryRef = React.useRef(null);
  const capCityRef = React.useRef(null);
  const capTitleRef = React.useRef(null);
  const [expanded, setExpanded] = React.useState(null);
  const [expandAnim, setExpandAnim] = React.useState(false);
  const isTouch = React.useMemo(
    () => window.matchMedia("(hover: none), (pointer: coarse)").matches || (navigator.maxTouchPoints || 0) > 0,
    []
  );

  // Static background, built once: React skips it when the caption changes.
  // Stars twinkle in 3 groups (3 animated layers) instead of 80 separately
  // animated dots, which cost frame rate on phones.
  const background = React.useMemo(() => (
    <div className="c3d-bg" aria-hidden="true">
      <div className="c3d-bg-grad" />
      <div className="c3d-nebula n1" />
      <div className="c3d-nebula n2" />
      <div className="c3d-nebula n3" />
      <div className="c3d-stars">
        {[0, 1, 2].map((g) => (
          <div key={g} className={"c3d-star-group g" + g}>
            {Array.from({ length: 80 }).map((_, i) => (i % 3 !== g ? null : (
              <span key={i} className="c3d-star" style={{
                left: `${(i * 37 + 13) % 100}%`,
                top: `${(i * 53 + 7) % 100}%`,
                width: `${1.5 + (i % 3)}px`,
                height: `${1.5 + (i % 3)}px`,
              }} />
            )))}
          </div>
        ))}
      </div>
    </div>
  ), []);

  // Scroll-driven rotation on EVERY device, smoothed in a single rAF loop.
  // Scroll events only move a TARGET angle; each frame the displayed angle
  // follows it and card styles are written straight to the DOM:
  //  1. Wheel/touch scrolling arrives in chunky steps. A critically damped
  //     spring (no overshoot) follows the target with continuous velocity,
  //     so the ring glides instead of lurching each time the target moves.
  //     It is time-based, so it feels the same at 60 Hz and 120 Hz.
  //  2. Writing styles imperatively avoids a React re-render of every card
  //     per frame, and lets CSS keep NO transition on the card transform.
  //  3. Scroll reads use window.scrollY against cached geometry, so a scroll
  //     event never forces a layout. Sticky height (svh) stays stable while
  //     the iPhone address bar shows/hides, so the ring doesn't jump.
  React.useLayoutEffect(() => {
    const sec = sectionRef.current;
    const stage = stageRef.current;
    if (!sec || !stage || N === 0) return;
    const sticky = sec.querySelector(".c3d-sticky");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    const OMEGA = 15;
    let radius = 600;
    let wave = 55;
    let secTop = 0;
    let scrollable = 1;
    let target = 0;
    let display = 0;
    let vel = 0;
    let raf = null;
    let last = 0;
    let inView = true;
    let lastFront = -1;
    let lastProg = "";
    const cards = Array.from(stage.children);
    const nCards = cards.length;
    const lastZ = new Array(nCards).fill(-1);
    const lastOp = new Array(nCards).fill("");
    const zVals = new Array(nCards);
    const order = Array.from({ length: nCards }, (_, i) => i);

    const measure = () => {
      // Ring radius shrinks on narrow screens so the neighbouring cards peek
      // in from the edges instead of orbiting entirely off-screen.
      radius = Math.min(600, window.innerWidth * 0.78);
      // Wave height follows the card size (cards are sized from the viewport
      // height in CSS), so short screens don't push cards into the heading.
      wave = cards[0] ? cards[0].offsetHeight * 0.098 : 55; // 55px on a 560px card
      secTop = sec.getBoundingClientRect().top + window.scrollY;
      const viewH = sticky ? sticky.offsetHeight : window.innerHeight;
      scrollable = Math.max(1, sec.offsetHeight - viewH);
    };

    const readScroll = () => {
      target = Math.max(0, Math.min(1, (window.scrollY - secTop) / scrollable)) * 360;
    };

    const apply = () => {
      let best = 0, bestZ = -Infinity;
      for (let i = 0; i < nCards; i++) {
        const rad = ((i * SLICE + display) * Math.PI) / 180;
        const x = Math.sin(rad);
        const z = Math.cos(rad); // 1 = front, -1 = back
        zVals[i] = z;
        const depthT = (z + 1) / 2;
        const el = cards[i];
        const s = 0.65 + depthT * 0.35;
        // Pure 2D uniform-scale GPU transform: crisp edges and zero WebKit
        // layer splitting or non-uniform rasterization churn.
        el.style.transform =
          `translate3d(${(x * radius).toFixed(2)}px, ${(Math.sin(rad * 2) * wave).toFixed(2)}px, 0) ` +
          `scale(${s.toFixed(4)})`;
        const op = (0.35 + depthT * 0.65).toFixed(3);
        if (op !== lastOp[i]) { lastOp[i] = op; el.style.opacity = op; }
        if (z > bestZ) { bestZ = z; best = i; }
      }
      // Assign exact stacking rank (1..N) instead of 0..100 so z-index only
      // changes when two cards actually cross (~16 times/orbit instead of every frame).
      order.sort((a, b) => zVals[a] - zVals[b]);
      for (let r = 0; r < nCards; r++) {
        const idx = order[r];
        const zi = r + 1;
        if (zi !== lastZ[idx]) { lastZ[idx] = zi; cards[idx].style.zIndex = String(zi); }
      }
      if (progressRef.current) {
        const ps = (display / 360).toFixed(4);
        if (ps !== lastProg) {
          lastProg = ps;
          progressRef.current.style.transform = `scaleY(${ps})`;
        }
      }
      if (best !== lastFront) {
        if (lastFront >= 0 && cards[lastFront]) cards[lastFront].classList.remove("front");
        cards[best].classList.add("front");
        lastFront = best;
        const item = items[best];
        if (item) {
          if (capCountryRef.current) capCountryRef.current.textContent = item.country;
          if (capCityRef.current) capCityRef.current.textContent = item.city;
          if (capTitleRef.current) capTitleRef.current.textContent = item.title;
        }
      }
    };

    const step = (now) => {
      if (!inView) { raf = null; return; }
      // Poll scrollY each rAF tick so iOS momentum scrolling never waits on a
      // coalesced scroll event between frames.
      readScroll();
      const dt = Math.min(0.05, Math.max(0.001, (now - (last || now - 16.7)) / 1000));
      last = now;
      if (reduce) {
        display = target; vel = 0;
      } else if (isTouch) {
        // Touch already has native inertial momentum: an unconditionally stable
        // exponential follower tracks the finger smoothly without spring lag or jitter.
        display += (target - display) * (1 - Math.exp(-28 * dt));
        vel = 0;
        if (Math.abs(target - display) < 0.02) display = target;
      } else {
        // Exact analytical critically damped spring (stable at any frame rate).
        const e = Math.exp(-OMEGA * dt);
        const diff = display - target;
        const nextDiff = (diff + (vel + OMEGA * diff) * dt) * e;
        vel = (vel - OMEGA * (vel + OMEGA * diff) * dt) * e;
        display = target + nextDiff;
        if (Math.abs(target - display) < 0.01 && Math.abs(vel) < 0.05) { display = target; vel = 0; }
      }
      apply();
      if (display === target && vel === 0) { raf = null; return; } // settled — kick() rearms
      raf = requestAnimationFrame(step);
    };
    const kick = () => {
      if (inView && raf == null) { last = 0; raf = requestAnimationFrame(step); }
    };

    // Pause all work while the section is off-screen.
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView) { readScroll(); kick(); }
      else if (raf != null) { cancelAnimationFrame(raf); raf = null; }
    }, { rootMargin: "80px" });
    io.observe(sec);

    const onScroll = () => { readScroll(); kick(); };
    let lastW = window.innerWidth;
    const onResize = () => {
      measure();
      readScroll();
      // A real width change (rotation) jumps straight to the new layout;
      // address-bar height wobble on phones just keeps gliding.
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; display = target; vel = 0; apply(); }
      kick();
    };
    // Images/fonts loading above the section can shift where it starts.
    const roTarget = document.getElementById("app") || document.documentElement;
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => { measure(); readScroll(); kick(); }) : null;
    if (ro && roTarget) ro.observe(roTarget);

    // First paint: land directly on the scroll position, no swoop-in.
    measure();
    readScroll();
    display = target;
    apply();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      if (ro) ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, []);

  const onCardClick = (i) => {
    setExpanded(i);
    requestAnimationFrame(() => requestAnimationFrame(() => setExpandAnim(true)));
  };
  const onClose = () => {
    setExpandAnim(false);
    setTimeout(() => setExpanded(null), 500);
  };
  React.useEffect(() => {
    if (expanded !== null) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [expanded]);

  // Card transforms/opacity/z-index, .front class, and caption text are all
  // updated imperatively by the rAF loop above (zero React re-renders during scroll).
  const initialItem = items[0];

  if (N === 0) return null;

  const expandPortal = expanded !== null ? ReactDOM.createPortal(
    <div
      className={"c3d-expand-overlay" + (expandAnim ? " open" : "")}
      onClick={onClose}
    >
      <div className="c3d-expand-card" onClick={(e) => e.stopPropagation()}>
        <div className="c3d-expand-img" style={{ backgroundImage: window.bgImage(items[expanded].src, 1920) }} />
        <div className="c3d-expand-info">
          <div className="label ochre">{items[expanded].country} · {items[expanded].city}</div>
          <h3 className="c3d-expand-title serif">{items[expanded].title}</h3>
        </div>
        <button className="c3d-expand-close" onClick={onClose} data-cursor="hover" aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <React.Fragment>
      <section className="c3d" ref={sectionRef}>
        <div className="c3d-sticky">
          {background}

          <div className="c3d-head">
            <div className="label ochre">Selected Work</div>
            <h2 className="section-title">
              From the <span className="italic">archive.</span>
            </h2>
            <div className="label dim">{isTouch ? "Scroll to orbit · tap to expand" : "Scroll to orbit · click to expand"}</div>
          </div>

          {/* Carousel ring — per-card transforms are driven by the rAF loop */}
          <div className="c3d-ring-stage" ref={stageRef}>
            {items.map((item, i) => {
              return (
                <div
                  key={item.id}
                  className="c3d-card"
                  onClick={() => onCardClick(i)}
                  data-cursor="view"
                  data-cursor-label="Expand"
                >
                  <CardPhoto src={item.src} alt={item.title} />
                  <div className="c3d-card-border" />
                  <div className="c3d-card-meta">
                    <div className="c3d-meta-top">
                      <span className="label">{item.country}</span>
                      <span className="label dim">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="c3d-meta-bot">
                      <div className="c3d-card-city serif">{item.city}</div>
                      <div className="label dim">{item.title}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live caption mirroring whichever card faces the camera */}
          <div className="c3d-caption">
            <div className="c3d-caption-inner">
              <span className="label ochre" ref={capCountryRef}>{initialItem.country}</span>
              <span className="c3d-caption-dot" />
              <span className="serif italic" ref={capCityRef}>{initialItem.city}</span>
              <span className="c3d-caption-dot" />
              <span className="label dim" ref={capTitleRef}>{initialItem.title}</span>
            </div>
          </div>

          {/* Vertical progress bar — fill driven by the rAF loop */}
          <div className="c3d-progress-bar">
            <div className="c3d-progress-fill" ref={progressRef} />
          </div>
        </div>
      </section>
      {expandPortal}
    </React.Fragment>
  );
}

window.Cinematic3DCarousel = Cinematic3DCarousel;
