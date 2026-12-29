// ============ Chrome: Nav, SideMeta, Footer, Lightbox ============

function Nav({ route, go }) {
  const simple = route === "home" || window.isSimple();
  const homeHref = simple ? "#/home" : "/#room";
  const [menuOpen, setMenuOpen] = React.useState(false);
  const progressRef = React.useRef(null);
  const hamburgerRef = React.useRef(null);
  const links = [
    { id: "home", label: "Home" },
    { id: "archive", label: "Archive" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  // Close mobile menu on route change
  React.useEffect(() => { setMenuOpen(false); }, [route]);

  // Lock body scroll and listen for Escape while mobile menu is open
  React.useEffect(() => {
    if (!menuOpen) {
      document.body.classList.remove("nav-menu-open");
      return;
    }
    document.body.classList.add("nav-menu-open");
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("nav-menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Scroll progress bar — width grows as user scrolls the page (cached height
  // so scrolling never forces a layout read).
  React.useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    let raf = null;
    let scrollable = 1;
    const measure = () => {
      const h = document.documentElement;
      scrollable = Math.max(1, h.scrollHeight - window.innerHeight);
    };
    const update = () => {
      const pct = Math.max(0, Math.min(1, window.scrollY / scrollable));
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
      raf = null;
    };
    const onScroll = () => { if (raf == null) raf = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    measure();
    update();
    const roTarget = document.getElementById("app") || document.documentElement;
    const ro = "ResizeObserver" in window ? new ResizeObserver(onResize) : null;
    if (ro && roTarget) ro.observe(roTarget);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, [route]);

  return (
    <nav className={"nav" + (menuOpen ? " nav-open" : "")}>
      <div ref={progressRef} className="nav-progress" aria-hidden="true" />
      <a className="nav-brand" href={homeHref} data-cursor="hover"
         onClick={(e) => { e.preventDefault(); go("home"); setMenuOpen(false); }}>
        Alston <span className="italic">Shi</span>
      </a>
      <button
        ref={hamburgerRef}
        className={"nav-hamburger" + (menuOpen ? " open" : "")}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        data-cursor="hover">
        <span></span><span></span><span></span>
      </button>
      <div
        className="nav-backdrop"
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />
      <div className="nav-drawer-clip">
        <div className={"nav-links" + (menuOpen ? " open" : "")}>
          {links.map((l) => (
            <a key={l.id}
               href={l.id === "home" ? homeHref : "#/" + l.id}
               className={"nav-link" + (route === l.id ? " active" : "")}
               data-cursor="hover"
               onClick={(e) => { e.preventDefault(); go(l.id); setMenuOpen(false); }}>
              {l.label}
            </a>
          ))}
          <span className="nav-sep" aria-hidden="true" />
          {simple && <a href="/" className="nav-link nav-link-ext" data-cursor="hover" title="The 3D version of this home page">3D version <span className="ext-arrow" aria-hidden="true">↗</span></a>}
          <a href="/portfolio/" className="nav-link nav-link-ext" data-cursor="hover" title="Digital portfolio">
            Digital Portfolio <span className="ext-arrow" aria-hidden="true">↗</span>
          </a>
          <a href="/apps/" className="nav-link nav-link-ext" data-cursor="hover" title="Apps I've built">
            Apps <span className="ext-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

function SideMeta({ route }) {
  const idx = ({ home: "01", archive: "02", about: "03", contact: "04" })[route] || "01";
  const label = ({ home: "Index", archive: "Archive", about: "About", contact: "Contact" })[route] || "Index";
  return (
    <div className="side-meta">
      N° {idx} &nbsp;·&nbsp; {label} &nbsp;·&nbsp; MMXXV
    </div>
  );
}

function Footer({ go }) {
  return (
    <footer className="site-footer site-footer-simple">
      <a className="footer-brand-mark" href={window.isSimple() ? "#/home" : "/#room"} data-cursor="hover"
         onClick={(e) => { e.preventDefault(); go("home"); }}>
        Alston <span className="italic">Shi</span>
      </a>
      <nav className="footer-nav" aria-label="Footer navigation">
        <a href="#/archive" data-cursor="hover" onClick={(e) => { e.preventDefault(); go("archive"); }}>Archive</a>
        <a href="#/about" data-cursor="hover" onClick={(e) => { e.preventDefault(); go("about"); }}>About</a>
        <a href="#/contact" data-cursor="hover" onClick={(e) => { e.preventDefault(); go("contact"); }}>Contact</a>
        <a href="/portfolio/" data-cursor="hover" className="nav-link-ext" title="Digital portfolio">Digital Portfolio <span aria-hidden="true">↗</span></a>
        <a href="/apps/" data-cursor="hover" className="nav-link-ext" title="Apps I've built">Apps <span aria-hidden="true">↗</span></a>
      </nav>
      <div className="footer-copy dim">© 2026 Alston Shi. All rights reserved.</div>
    </footer>
  );
}

// ---- PhotoImg: responsive <picture> with AVIF / WebP / JPG fallbacks ----
// Given a src like "images/Japan/IMG_2564.JPG", emits <picture> referencing
// the precompiled -480/-960/-1920 variants generated by scripts/optimize-images.js.
// Paths that don't look like one of our optimized sources fall through to a
// plain <img>.
function PhotoImg({ src, alt, className, style, sizes = "100vw", loading = "lazy", decoding = "async", ...rest }) {
  const m = typeof src === "string" && /^(.+)\.(jpe?g|png)$/i.exec(src);
  if (!m) {
    return <img src={src} alt={alt} className={className} style={style} loading={loading} decoding={decoding} {...rest} />;
  }
  const base = m[1];
  const widths = [480, 960, 1920];
  const set = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={src} alt={alt} className={className} style={style} loading={loading} decoding={decoding} {...rest} />
    </picture>
  );
}

// ---- Lightbox: "folded print" viewer ----
// Opening a photo unfolds it like a gallery print: the print hinges forward on
// a vertical crease, a light sweep crosses it once, and a notes flap opens
// beside it (story, dominant colour). Desktop has a 1.8x loupe on L. Phones get
// a simple lift with the notes under the photo; Reduce Motion gets a plain
// 150 ms crossfade (all in CSS). Escape closes and focus returns to the photo
// that opened it.
const LOUPE_ZOOM = 1.8;

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return "#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
}

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const drag = React.useRef({ active: false, startX: 0, startY: 0, dx: 0 });
  const wrapRef = React.useRef(null);
  const rootRef = React.useRef(null);
  const closeRef = React.useRef(null);
  const loupeRef = React.useRef(null);
  const returnFocus = React.useRef(null);
  const [openKey, setOpenKey] = React.useState(0);
  const [loupeOn, setLoupeOn] = React.useState(false);
  const isOpen = index != null;
  const canLoupe = React.useMemo(
    () => window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px)").matches, []);

  // Open/close: remember what had focus, move focus into the dialog, give it
  // back on close. A new openKey replays the unfold on every open (but not on
  // prev/next, which crossfade).
  React.useEffect(() => {
    if (!isOpen) return;
    returnFocus.current = document.activeElement;
    setOpenKey((k) => k + 1);
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 30);
    return () => {
      clearTimeout(t);
      setLoupeOn(false);
      const el = returnFocus.current;
      if (el && el.isConnected && el.focus) el.focus({ preventScroll: true });
    };
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
      else if ((e.key === "l" || e.key === "L") && canLoupe && !e.metaKey && !e.ctrlKey) setLoupeOn((v) => !v);
      else if (e.key === "Tab" && rootRef.current) {
        // keep keyboard focus inside the dialog
        const f = Array.from(rootRef.current.querySelectorAll("button:not([disabled])"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, onPrev, onNext, canLoupe]);

  // Loupe: a circular 1.8x view of the print under the pointer. Reuses the
  // image the browser already loaded (currentSrc); moves with transforms and
  // only while the pointer moves.
  const loupeRaf = React.useRef(null);
  const onPrintMove = (e) => {
    if (!loupeOn) return;
    const lp = loupeRef.current, wrap = wrapRef.current;
    const img = wrap && wrap.querySelector("img");
    if (!lp || !img) return;
    const x = e.clientX, y = e.clientY;
    if (loupeRaf.current) return;
    loupeRaf.current = requestAnimationFrame(() => {
      loupeRaf.current = null;
      const r = img.getBoundingClientRect();
      const px = x - r.left, py = y - r.top;
      const R = lp.offsetWidth / 2;
      const inside = px >= 0 && py >= 0 && px <= r.width && py <= r.height;
      lp.style.opacity = inside ? "1" : "0";
      const src = img.currentSrc || img.src;
      if (lp.dataset.src !== src) { lp.dataset.src = src; lp.style.backgroundImage = `url("${src}")`; }
      lp.style.backgroundSize = `${r.width * LOUPE_ZOOM}px ${r.height * LOUPE_ZOOM}px`;
      lp.style.backgroundPosition = `${-(px * LOUPE_ZOOM - R)}px ${-(py * LOUPE_ZOOM - R)}px`;
      lp.style.transform = `translate3d(${px + (r.left - wrap.getBoundingClientRect().left) - R}px, ${py + (r.top - wrap.getBoundingClientRect().top) - R}px, 0)`;
    });
  };
  React.useEffect(() => () => { if (loupeRaf.current) cancelAnimationFrame(loupeRaf.current); }, []);

  const onLbPointerDown = (e) => {
    if (e.target.closest("button")) return;
    drag.current = { active: true, startX: e.clientX, startY: e.clientY, dx: 0 };
  };

  const onLbPointerMove = (e) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    const dy = e.clientY - drag.current.startY;
    drag.current.dx = dx;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      const wrap = wrapRef.current;
      if (wrap) {
        const t = Math.min(1, Math.abs(dx) / 160);
        wrap.style.transition = "none";
        wrap.style.transform = `scale(${1 - t * 0.03}) translateX(${dx * 0.08}px)`;
        wrap.style.opacity = String(1 - t * 0.25);
        if (rootRef.current) rootRef.current.classList.add("scrubbed");
      }
    }
  };

  const onLbPointerUp = (e) => {
    if (!drag.current.active) return;
    const { dx, startY } = drag.current;
    const dy = e.clientY - startY;
    drag.current.active = false;

    const wrap = wrapRef.current;
    const swiped = Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy);

    if (wrap) {
      if (swiped) {
        wrap.style.transition = "";
        wrap.style.transform = "";
        wrap.style.opacity = "";
      } else {
        // Restore transition then clear so the snap-back animates
        requestAnimationFrame(() => {
          if (wrap) wrap.style.transition = "";
          requestAnimationFrame(() => {
            if (wrap) { wrap.style.transform = ""; wrap.style.opacity = ""; }
          });
        });
      }
    }

    if (swiped) { if (dx < 0) onNext(); else onPrev(); }
  };

  const onLbClick = () => {
    // Suppress close if the pointer moved — it was a drag, not a tap
    if (Math.abs(drag.current.dx) > 10) { drag.current.dx = 0; return; }
    onClose();
  };

  const item = isOpen ? items[index] : null;
  const color = item && window.vsGetColor ? window.vsGetColor(item) : null;
  const story = item && window.STORY_BY_SRC ? window.STORY_BY_SRC[item.src] : null;
  const frame = isOpen ? String(index + 1).padStart(3, "0") : "";

  return (
    <div
      ref={rootRef}
      className={"lightbox" + (isOpen ? " open" : "") + (loupeOn ? " loupe-on" : "")}
      role="dialog"
      aria-modal="true"
      aria-label={item ? `Photo: ${item.title}` : "Photo viewer"}
      onClick={onLbClick}
      onPointerDown={onLbPointerDown}
      onPointerMove={onLbPointerMove}
      onPointerUp={onLbPointerUp}
      onPointerCancel={onLbPointerUp}
      data-cursor="hover"
    >
      {item && (
        <React.Fragment>
          <div className="lightbox-counter" aria-hidden="true">
            {frame} / {String(items.length).padStart(3, "0")}
          </div>
          <button ref={closeRef} className="lightbox-close" onClick={(e) => { e.stopPropagation(); onClose(); }} data-cursor="hover">
            <span>Close</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13"/></svg>
          </button>

          <button className="lightbox-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onPrev(); }} data-cursor="hover">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M15 5l-8 7 8 7"/></svg>
          </button>
          <button className="lightbox-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onNext(); }} data-cursor="hover">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M9 5l8 7-8 7"/></svg>
          </button>

          <div className="folio" key={openKey} onClick={(e) => e.stopPropagation()}>
            <div className="folio-print" ref={wrapRef} onPointerMove={onPrintMove}>
              {/* key remounts the picture on prev/next so the crossfade plays */}
              <PhotoImg key={item.src} className="lightbox-img" src={item.src} alt={item.title} sizes="80vw" loading="eager" />
              <span className="folio-sheen" aria-hidden="true" />
              {canLoupe && <div className="folio-loupe" ref={loupeRef} aria-hidden="true" />}
            </div>
            <aside className="folio-notes">
              <div className="label ochre">{item.country} · {frame}</div>
              <h2 className="folio-city">{item.city}</h2>
              {item.title !== item.city && <div className="folio-title">{item.title}</div>}
              {story && <p className="folio-story">{story}</p>}
              {/* Camera and year rows appear only when the data has them */}
              <dl className="folio-facts">
                <dt>Country</dt><dd>{item.country}</dd>
                {item.camera && <React.Fragment><dt>Camera</dt><dd>{item.camera}</dd></React.Fragment>}
                {item.year && <React.Fragment><dt>Year</dt><dd>{item.year}</dd></React.Fragment>}
                <dt>Frame</dt><dd>{frame} of {String(items.length).padStart(3, "0")}</dd>
              </dl>
              {color && (
                <div className="folio-swatch">
                  <i style={{ background: `hsl(${color.h}deg ${color.s}% ${color.l}%)` }} aria-hidden="true" />
                  <span>Dominant colour · {hslToHex(color.h, color.s, color.l)}</span>
                </div>
              )}
              {canLoupe && (
                <button type="button" className="folio-loupe-btn" aria-pressed={loupeOn}
                        onClick={() => setLoupeOn((v) => !v)} data-cursor="hover">
                  <kbd>L</kbd> Loupe {loupeOn ? "on" : "off"}
                </button>
              )}
            </aside>
          </div>

          <div className="lightbox-hint" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M15 5l-8 7 8 7"/></svg>
            <span>Drag to scrub</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M9 5l8 7-8 7"/></svg>
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

// ---- Featured stories — sticky editorial captions over tall photo cells ----
// Three picks from PORTFOLIO render as single-column 100vh frames. The caption
// `position: sticky; top: <nav-h>` so as the user scrolls the story, the title
// stays pinned to the top of the viewport for the duration of that photo's
// scroll range, then yields when the next story begins.
const FEATURED_PICKS = [
  { file: "Japan/IMG_0544.JPG", kicker: "I · Canal in Spring",          lede: "Kyoto in April — the boat moving slowly enough to count the petals on the water." },
  { file: "China/IMG_9089.JPG", kicker: "II · Temple Incense",          lede: "Smoke and afternoon light. The kind of room where you remember to be quiet." },
  { file: "Japan/IMG_5583.JPG", kicker: "III · Dotonbori After Dark",   lede: "Reflections breaking apart in the canal — every shop sign trying to outshout the next." },
];
// The lightbox notes flap shows a story line for these photos.
window.STORY_BY_SRC = Object.fromEntries(FEATURED_PICKS
  .filter((p) => window.PORTFOLIO_BY_FILE && window.PORTFOLIO_BY_FILE[p.file])
  .map((p) => [window.PORTFOLIO_BY_FILE[p.file].src, p.lede]));

function FeaturedStories({ onOpenLightbox }) {
  const items = FEATURED_PICKS
    .map((p) => ({ ...p, item: window.PORTFOLIO_BY_FILE && window.PORTFOLIO_BY_FILE[p.file] }))
    .filter((p) => p.item);

  if (!items.length) return null;

  return (
    <section className="featured-stories" aria-label="Featured stories">
      {items.map((s, i) => (
        <FeaturedStory key={i} s={s} onOpenLightbox={onOpenLightbox} />
      ))}
    </section>
  );
}

function FeaturedStory({ s, onOpenLightbox }) {
  const photoRef = React.useRef(null);
  window.useDevelop(photoRef);
  const idx = window.PORTFOLIO.indexOf(s.item);
  return (
    <div className="fs-story">
      <div className="fs-meta">
        <div className="fs-kicker">{s.kicker}</div>
        <h2 className="fs-title">{s.item.title}</h2>
        <p className="fs-lede">{s.lede}</p>
        <div className="fs-loc">{s.item.country} · {s.item.city}</div>
      </div>
      <button
        ref={photoRef}
        className="fs-photo darkroom"
        onClick={() => onOpenLightbox && onOpenLightbox(idx)}
        data-cursor="view"
        data-cursor-label="Open"
        aria-label={`Open ${s.item.title}`}
      >
        <PhotoImg src={s.item.src} alt={s.item.title} sizes="(max-width: 900px) 92vw, 60vw" loading="lazy" />
        <span className="dr-veil" aria-hidden="true" />
        <span className="dr-sheen" aria-hidden="true" />
      </button>
    </div>
  );
}

// ---- Animated section divider — hairlines draw in on scroll ----
function SectionDivider({ mark = "◆", numeral, label }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add("in");
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="section-divider" aria-hidden="true">
      <span className="sd-line sd-line-left" />
      <span className="sd-center">
        {numeral && <span className="sd-numeral">{numeral}</span>}
        <span className="sd-mark">{mark}</span>
        {label && <span className="sd-label">{label}</span>}
      </span>
      <span className="sd-line sd-line-right" />
    </div>
  );
}

Object.assign(window, { Nav, SideMeta, Footer, Lightbox, SectionDivider, PhotoImg, FeaturedStories });
