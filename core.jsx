// ============ Core systems: cursor, reveal, loader, router, theme ============

// ---- Reveal on scroll (IntersectionObserver) ----
function useReveal(deps = []) {
  React.useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-img, .pull-quote, .about-body .para");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -80px 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, deps);
}

// ---- Darkroom develop: a photo clears from an amber safelight veil once,
// the first time a quarter of it is on screen (CSS does the rest). ----
function useDevelop(ref) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("developed"); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("developed"); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

// ---- Initial cover cleanup (aperture iris in app.jsx handles the reveal) ----
function hideLoader() {
  const el = document.getElementById("intro");
  if (el) el.remove();
  document.documentElement.classList.add("intro-seen");
}

// ---- Router (hash-based multi-page) with fade transition ----
// Understands query strings in the hash (#/archive?country=Japan): the query
// is split off before route matching — previously such URLs fell through to
// Home — and exposed so pages can read their params.
function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [path, qs = ""] = raw.split("?");
  return { route: path.replace(/\/+$/, "") || "home", query: new URLSearchParams(qs) };
}

function isSimple() { try { return sessionStorage.getItem("as-simple") === "1"; } catch (e) { return false; } }
function setSimple() { try { sessionStorage.setItem("as-simple", "1"); } catch (e) { /* private mode */ } }

function useRouter() {
  const [state, setState] = React.useState(parseHash);
  const [leaving, setLeaving] = React.useState(false);
  const pendingTmr = React.useRef(null);

  React.useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      // Cancel any in-flight transition first. Rapid back/forward inside the
      // 450 ms window could otherwise commit the OLD target after the URL had
      // already changed back, desyncing the page from the address bar (and
      // dead-locking the nav, since re-clicking writes an identical hash).
      if (pendingTmr.current) { clearTimeout(pendingTmr.current); pendingTmr.current = null; }
      if (next.route === state.route) {
        // Same page — only the query changed (or a cancelled transition
        // returned here). Commit instantly, no fade.
        setState(next);
        setLeaving(false);
        return;
      }
      // Swap when the aperture iris finishes closing (180 ms), or halfway
      // through the 100 ms opacity dissolve under Reduce Motion.
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const swapMs = reduce ? 50 : 180;
      setLeaving(true);
      pendingTmr.current = setTimeout(() => {
        pendingTmr.current = null;
        setState(next);
        setLeaving(false);
        window.scrollTo({ top: 0, behavior: "instant" });
      }, swapMs);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      if (pendingTmr.current) clearTimeout(pendingTmr.current);
    };
  }, [state.route]);

  // Whoever opened the simple home stays with it; everyone else goes back to
  // the room of the 3D home, past its opening.
  React.useEffect(() => { if (state.route === "home") setSimple(); }, [state.route]);
  const go = (r) => {
    if (r === "home" && !isSimple()) { window.location.href = "/#room"; return; }
    window.location.hash = "#/" + r;
  };
  return { route: state.route, query: state.query, leaving, go };
}

// ---- Magnetic button ----
function useMagnetic(ref, strength = 0.4) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const inner = el.querySelector(".magnetic-inner") || el;
    let raf = null;
    let tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      tx = (e.clientX - cx) * strength;
      ty = (e.clientY - cy) * strength;
    };
    // Runs only while easing toward the pointer, then stops (it used to
    // run every frame forever, even on phones with no pointer).
    const tick = () => {
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      const done = Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05;
      if (done) { x = tx; y = ty; }
      el.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
      inner.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
      raf = done ? null : requestAnimationFrame(tick);
    };
    const kick = () => { if (raf == null) raf = requestAnimationFrame(tick); };
    const onMoveK = (e) => { onMove(e); kick(); };
    const onLeave = () => { tx = 0; ty = 0; kick(); };
    el.addEventListener("mousemove", onMoveK);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMoveK);
      el.removeEventListener("mouseleave", onLeave);
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, [ref, strength]);
}

// ---- Mouse parallax (for hero) ----
function useMouseParallax(ref, strength = 12) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    let raf = null, tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      tx = -nx * strength;
      ty = -ny * strength;
    };
    // Eases toward the pointer and stops once settled; touch-only devices
    // never fire mousemove, so they never run this loop at all.
    const write = () => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.transform = `translate(${x}px, ${y}px) scale(1.12)`;
    };
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      const done = Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05;
      if (done) { x = tx; y = ty; }
      write();
      raf = done ? null : requestAnimationFrame(tick);
    };
    const onMoveK = (e) => { onMove(e); if (raf == null) raf = requestAnimationFrame(tick); };
    write();
    window.addEventListener("mousemove", onMoveK);
    return () => {
      window.removeEventListener("mousemove", onMoveK);
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, [ref, strength]);
}

Object.assign(window, {
  useReveal, useDevelop, hideLoader, useRouter, useMagnetic, useMouseParallax, isSimple
});
