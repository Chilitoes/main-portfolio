// ============ Home page ============

function Home({ go, onOpenLightbox }) {
  const heroBgRef = React.useRef(null);
  const heroScrollRef = React.useRef(null);
  const heroZoomRef = React.useRef(null);
  const splitScrollRef = React.useRef(null);
  const splitImgRef = React.useRef(null);
  const splitZoomRef = React.useRef(null);
  const splitTextRef = React.useRef(null);
  window.useMouseParallax(heroBgRef, 14);

  // Scroll-linked hero zoom and the about-teaser reveal (desktop only).
  // Geometry is measured once and on resize (ResizeObserver), never inside
  // the scroll handler; scroll only schedules one rAF that writes styles.
  React.useEffect(() => {
    const heroZone = heroScrollRef.current;
    const zoom = heroZoomRef.current;
    const zone = splitScrollRef.current;
    const card = splitImgRef.current;
    const kb = splitZoomRef.current;
    const text = splitTextRef.current;
    const btn = text?.querySelector('.btn-arrow');
    if (!heroZone || !zone || !card) return;
    const showSplit = () => {
      card.style.opacity = '1';
      card.style.transform = 'none';
      if (kb) kb.style.transform = 'none';
      if (text) { text.style.opacity = '1'; text.style.transform = 'none'; }
      if (btn) { btn.style.opacity = '1'; btn.style.transform = 'none'; }
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(max-width: 900px)').matches) { showSplit(); return; }

    const content = heroZone.querySelector('.hero-content');
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    let heroTop = 0, splitTop = 0, vh = window.innerHeight, raf = null;
    const measure = () => {
      vh = window.innerHeight;
      heroTop = heroZone.getBoundingClientRect().top + window.scrollY;
      splitTop = zone.getBoundingClientRect().top + window.scrollY;
    };
    const write = () => {
      raf = null;
      const y = window.scrollY;
      // Hero: zoom 1.2 → 1.0; content drifts up and fades as it scrolls away.
      const hp = clamp01((y - heroTop) / vh);
      if (hp < 1 || zoom.style.transform !== 'scale(1)') {
        zoom.style.transform = `scale(${(1.2 - 0.2 * hp).toFixed(4)})`;
        if (content) {
          content.style.opacity = String(Math.max(0, 1 - hp * 1.6));
          content.style.transform = `translateY(${(hp * -46).toFixed(1)}px)`;
        }
      }
      // About teaser: e = 0 when its top meets the bottom of the screen,
      // 1 when it reaches the top. Card, then text, then button.
      const e = clamp01((y - (splitTop - vh)) / vh);
      const cardP = easeOut(clamp01(e / 0.55));
      card.style.opacity = cardP;
      card.style.transform = `translateY(${(1 - cardP) * 80}px) scale(${0.95 + 0.05 * cardP})`;
      if (kb) kb.style.transform = `scale(${(1.3 - 0.3 * e).toFixed(4)})`;
      if (text) {
        const tp = easeOut(clamp01((e - 0.35) / 0.45));
        text.style.opacity = tp;
        text.style.transform = `translateX(${(1 - tp) * -120}px)`;
      }
      if (btn) {
        const bp = easeOut(clamp01((e - 0.55) / 0.4));
        btn.style.opacity = bp;
        btn.style.transform = `translateX(${(1 - bp) * -100}px)`;
      }
    };
    const onScroll = () => { if (raf == null) raf = requestAnimationFrame(write); };
    const onResize = () => { measure(); onScroll(); };
    measure();
    write();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(document.getElementById('app') || document.documentElement);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, []);

  // Word-by-word pull quote
  const quoteRef = React.useRef(null);
  React.useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    const words = el.querySelectorAll(".w");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          words.forEach((w, i) => {
            w.style.transitionDelay = (0.05 + i * 0.025) + "s";   // ~0.85 s for the whole line
          });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="page">
      {/* Hero — scroll zone gives sticky room for zoom-out effect */}
      <div className="hero-scroll-zone" ref={heroScrollRef}>
      <section className="hero">
        <div ref={heroZoomRef} className="hero-bg-zoom">
          <div className="hero-bg-kb">
            <div
              ref={heroBgRef}
              className="hero-bg"
              style={{ backgroundImage: window.bgImage(window.HERO_IMG, 1920) }}
            />
          </div>
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-content">
          <div className="stagger">
            <div className="hero-meta">
              <span className="label">Est. 2020</span>
            </div>
            <h1 className="hero-title" aria-label="Alston Shi">
              {/* Per-character cascade — each letter rises with its own delay.
                  aria-label keeps the split invisible to screen readers. */}
              {"Alston".split("").map((c, i) => (
                <span key={"f" + i} className="ch" aria-hidden="true" style={{ "--chd": `${0.25 + i * 0.045}s` }}>{c}</span>
              ))}
              <span className="ch-space" aria-hidden="true"> </span>
              <span className="last">
                {"Shi".split("").map((c, i) => (
                  <span key={"l" + i} className="ch" aria-hidden="true" style={{ "--chd": `${0.55 + i * 0.055}s` }}>{c}</span>
                ))}
              </span>
            </h1>
            <p className="hero-tagline">
              I photograph places. I photograph people. <span className="em">Sometimes both at once.</span>
            </p>
            <div style={{ marginTop: 36 }}>
              <a className="btn-arrow" href="#/archive" data-cursor="hover"
                 onClick={(e) => { e.preventDefault(); go("archive"); }}>
                View Archive
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint" aria-hidden="true">Scroll <i /></div>
      </section>
      </div>{/* end hero-scroll-zone */}

      <window.SectionDivider numeral="I" label="Selected Work" />

      {/* 3D carousel ring (replaces the swirl gallery) */}
      <window.Cinematic3DCarousel onOpenLightbox={onOpenLightbox} />

      {/* Featured stories — sticky editorial captions */}
      <window.FeaturedStories onOpenLightbox={onOpenLightbox} />

      <window.SectionDivider numeral="II" label="Philosophy" />

      {/* Pull quote — same single line as the live site's philosophy block */}
      <section className="pull-quote" ref={quoteRef}>
        <p className="pull-quote-text">
          {"I don't look for extraordinary places."
            .split(" ")
            .map((w, i) => <span key={"a" + i} className="w">{w}&nbsp;</span>)}
          <br />
          <span className="italic">
          {"I look for ordinary places at extraordinary moments."
            .split(" ")
            .map((w, i) => <span key={"b" + i} className="w">{w}&nbsp;</span>)}
          </span>
        </p>
      </section>

      {/* Camera anatomy — Three.js pinned scene */}
      <window.Camera3D onOpenLightbox={onOpenLightbox} />

      {/* About teaser */}
      <div className="split-scroll-zone" ref={splitScrollRef}>
      <section className="split">
        <div className="split-img reveal-img" ref={splitImgRef}>
          <div ref={splitZoomRef} className="split-img-zoom">
            <div className="split-img-inner" style={{ backgroundImage: window.bgImage(window.PORTRAIT_IMG_HOME || window.PORTRAIT_IMG, 960) }} />
          </div>
        </div>
        <div className="split-text" ref={splitTextRef}>
          <div className="label" style={{ color: "var(--ochre)" }}>About the photographer</div>
          <h2>
            Stories from the road <br /><span className="italic">and closer to home.</span>
          </h2>
          <p>
            I travel with a camera the way other people keep a journal — to slow things down and pay attention. From temple courtyards in China to cherry-blossom streets in Japan, I photograph the moments most people walk past.
          </p>
          <p>
            My work is about proximity: getting close enough to a place that you stop being a tourist and start being a witness.
          </p>
          <a className="btn-arrow" href="#/about" data-cursor="hover"
             onClick={(e) => { e.preventDefault(); go("about"); }}>
            Read My Story
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </a>
        </div>
      </section>
      </div>{/* end split-scroll-zone */}

      <window.SectionDivider numeral="III" label="The Archive" />

      {/* Archive CTA with Country Browse */}
      <section style={{ padding: "120px 40px 80px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <h2 style={{ fontSize: "48px", fontFamily: "var(--serif)", fontWeight: "300", marginBottom: "20px" }}>
              Browse by <span style={{ fontStyle: "italic", color: "var(--ochre)" }}>Country</span>
            </h2>
            <p style={{ color: "var(--fg-dim)", fontSize: "14px", letterSpacing: "0.1em" }}>
              Explore the complete archive of travel photography
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "60px" }}>
            {/* Countries with photos first; "Coming soon" ones go last so they
                never interrupt the grid. */}
            {(window.COUNTRIES || []).filter(c => c !== "All")
              .map((c) => [c, (window.PORTFOLIO || []).some((p) => p.country === c)])
              .sort((a, b) => b[1] - a[1])
              .map(([country]) => {
              const countryPhotos = (window.PORTFOLIO || []).filter(p => p.country === country);
              const firstPhoto = countryPhotos[0];
              const hasPhotos = countryPhotos.length > 0;

              if (!hasPhotos) {
                return (
                  <div
                    key={country}
                    style={{
                      position: "relative",
                      aspectRatio: "2/1",
                      background: "rgba(200, 162, 101, 0.08)",
                      borderRadius: "8px",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(200, 162, 101, 0.2)",
                    }}
                  >
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "24px", fontFamily: "var(--serif)", fontWeight: "300", marginBottom: "8px", color: "var(--ochre)" }}>
                        {country}
                      </div>
                      <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "var(--fg-dim)", textTransform: "uppercase" }}>
                        Coming Soon
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={country}
                  className="country-card"
                  href={`#/archive?country=${encodeURIComponent(country)}`}
                  data-cursor="hover"
                  style={{
                    position: "relative",
                    aspectRatio: "2/1",
                    backgroundImage: window.bgImage(firstPhoto.src, 480),
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    borderRadius: "8px",
                    overflow: "hidden",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.62)" }} />
                  <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
                    <div style={{ fontSize: "24px", fontFamily: "var(--serif)", fontWeight: "300", marginBottom: "8px", color: "#F3ECDE" }}>
                      {country}
                    </div>
                    <div style={{ fontSize: "12px", letterSpacing: "0.1em", color: "#E8E0D0" }}>
                      {String(countryPhotos.length).padStart(2, "0")} PHOTOS
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <div style={{ textAlign: "center" }}>
            <a className="btn-arrow" href="#/archive" data-cursor="hover"
               onClick={(e) => { e.preventDefault(); go("archive"); }}>
              View All
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </section>

      <Footer go={go} />
    </div>
  );
}

window.Home = Home;
