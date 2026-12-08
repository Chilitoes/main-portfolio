// ============ About page ============
//
// Mirrors the live about.html: one short bio paragraph, gear list,
// CTAs (Get in Touch + Instagram), and a six-image photo strip below.

function About({ go, onOpenLightbox }) {
  const portraitRef = React.useRef(null);
  window.useDevelop(portraitRef);
  // Same six shots as the live about page's strip, in the same order.
  const stripFiles = [
    "Japan/IMG_5583.JPG",       // Dotonbori
    "China/DSCF8511.JPG",       // Garden Pavilion
    "Japan/IMG_6090.JPG",       // Sakura After Dark
    "China/IMG_9089.JPG",       // Temple Incense
    "Japan/IMG_0393.JPG",       // Torii Gate, Hakone
    "China/DSCF8518.JPG",
  ];
  const strip = stripFiles
    .map((f) => window.PORTFOLIO_BY_FILE[f])
    .filter(Boolean);

  return (
    <div className="page">
      <section className="about-hero">
        <div className="about-portrait darkroom" ref={portraitRef}>
          <div className="about-portrait-img" style={{ backgroundImage: window.bgImage(window.PORTRAIT_IMG, 960) }} />
          <div className="about-portrait-grain"></div>
          <span className="dr-veil" aria-hidden="true" />
          <span className="dr-sheen" aria-hidden="true" />
        </div>
        <div className="about-body">
          <h1 className="reveal in">
            Alston <br /><span className="italic">Shi</span>
          </h1>
          <div className="label" style={{ color: "var(--ochre)" }}>Photographer</div>

          <div className="para">
            <p>
              I'm a travel and editorial photographer based in Singapore. Since 2020 I've been making pictures across Asia — temple courtyards in China, cherry-blossom streets in Japan, night markets and quiet corners most people walk past without a second look.
            </p>
            <p>
              I shoot people too: events, portraits, the moments worth holding onto. Different subjects, same instinct. I travel with a camera the way other people keep a journal — to slow things down and pay attention.
            </p>
            <p>
              The work is really about proximity. I don't look for extraordinary places; I look for ordinary ones at extraordinary moments — and try to get close enough that you stop being a tourist and start being a witness.
            </p>
          </div>

          {/* Next steps right after the bio */}
          <div className="about-ctas">
            <a className="btn-arrow about-cta-primary" href="#/archive" data-cursor="hover"
               onClick={(e) => { e.preventDefault(); go("archive"); }}>
              View Archive
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a className="btn-arrow" href="#/contact" data-cursor="hover"
               onClick={(e) => { e.preventDefault(); go("contact"); }}>
              Get in Touch
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a className="about-social-link" href="https://instagram.com/alstonsjpeg"
               target="_blank" rel="noopener" data-cursor="hover">Instagram <span aria-hidden="true">↗</span></a>
          </div>

          <div className="about-gear-inline reveal">
            <div className="label" style={{ marginBottom: 14 }}>Gear</div>
            <div className="gear-tags">
              {window.GEAR.map((g, i) => (
                <span key={i} className="gear-tag">{g}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six-photo strip — matches the live site */}
      <section className="about-strip">
        {strip.map((item, i) => {
          const fullIdx = window.PORTFOLIO.findIndex((p) => p === item);
          return (
            <button key={i}
               type="button"
               className="about-strip-item"
               data-cursor="view"
               data-cursor-label="Open"
               onClick={() => onOpenLightbox && onOpenLightbox(fullIdx)}
               style={{ backgroundImage: window.bgImage(item.src, 480) }}
               aria-label={`Open photo: ${item.title}`}
            />
          );
        })}
      </section>

      <Footer go={go} />
    </div>
  );
}

window.About = About;
