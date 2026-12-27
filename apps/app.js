(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  // ---------- intro: icons shutter in, the name settles, then the whole thing zooms away ----------
  const intro = document.getElementById('intro');
  const ready = () => root.classList.add('ready'); // starts the hero's own entrance
  if (root.classList.contains('intro-seen') || !intro) { intro && intro.remove(); ready(); }
  else {
    root.classList.add('intro-on');
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      try { sessionStorage.setItem('apps-intro-seen', '1'); } catch (e) {}
      intro.classList.add('gone'); root.classList.remove('intro-on'); ready();
      setTimeout(() => intro.remove(), 1000);
    };
    setTimeout(finish, 1900);
    // Any tap, key or scroll skips it.
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((t) => addEventListener(t, finish, { once: true, passive: true }));
  }

  // ---------- each app: the points rise in as they arrive; the one level with the video is highlighted ----------
  const feats = [...document.querySelectorAll('.feat')];
  let vh = innerHeight;
  addEventListener('resize', () => { vh = innerHeight; });
  if (still || !('IntersectionObserver' in window)) feats.forEach((f) => f.classList.add('seen', 'on'));
  else {
    const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    // The last point to cross the middle of the screen stays lit until the next one does.
    const on = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.closest('.features').querySelectorAll('.feat.on').forEach((f) => f.classList.remove('on'));
      e.target.classList.add('on');
    }), { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.features .feat:first-child').forEach((f) => f.classList.add('on'));
    feats.forEach((f) => { seen.observe(f); on.observe(f); });
  }

  // ---------- narrow screens: once an app's video scrolls away, it carries on in a mini player in the corner ----------
  const mini = document.querySelector('.mini'), miniVideo = mini && mini.querySelector('video');
  const narrow = matchMedia('(max-width: 900px)');
  const stories = [...document.querySelectorAll('.story')].map((el) => ({ el, stage: el.querySelector('.stage'), video: el.querySelector('.stage video') }));
  let miniFor = null, mq = false;
  const updateMini = () => {
    mq = false;
    if (!mini || !narrow.matches) { if (miniFor) { mini.classList.remove('show'); miniFor = null; } return; }
    const h = innerHeight;
    // The app whose screenshots are on screen while its own video has gone off the top.
    const s = stories.find((x) => { const r = x.el.getBoundingClientRect(), st = x.stage.getBoundingClientRect(); return st.bottom < 60 && r.bottom > h * 0.8; });
    if (s === miniFor) return;
    miniFor = s || null;
    if (!s) { mini.classList.remove('show'); miniVideo.pause(); return; }
    if (miniVideo.getAttribute('src') !== s.video.getAttribute('src')) {
      miniVideo.src = s.video.getAttribute('src'); miniVideo.poster = s.video.poster;
      miniVideo.addEventListener('loadedmetadata', () => { try { miniVideo.currentTime = s.video.currentTime || 0; } catch (e) {} }, { once: true });
    }
    mini.classList.add('show');
    if (!still) miniVideo.play().catch(() => {});
  };
  addEventListener('scroll', () => { if (!mq) { mq = true; requestAnimationFrame(updateMini); } }, { passive: true });
  narrow.addEventListener && narrow.addEventListener('change', updateMini);
  // Drag it anywhere; on release it glides to the nearest corner (remembered). A tap still jumps back to the video.
  let dragged = false;
  if (mini) {
    const CORNER_KEY = 'apps-mini-corner';
    const setCorner = (c) => { mini.classList.toggle('at-left', c.includes('l')); mini.classList.toggle('at-top', c.includes('t')); };
    try { setCorner(localStorage.getItem(CORNER_KEY) || 'br'); } catch (e) {}
    let start = null;
    mini.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      dragged = false;
    });
    mini.addEventListener('pointermove', (e) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!dragged && Math.hypot(dx, dy) < 6) return;
      if (!dragged) { dragged = true; mini.setPointerCapture(e.pointerId); mini.classList.remove('snapping'); mini.classList.add('dragging'); }
      mini.style.translate = `${dx}px ${dy}px`;
    });
    const end = (e) => {
      if (!start || e.pointerId !== start.id) return;
      start = null;
      if (!dragged) return;
      // FLIP: note where it is, move it to the new corner, then animate the gap away.
      const before = mini.getBoundingClientRect();
      const c = (before.top + before.height / 2 < innerHeight / 2 ? 't' : 'b') + (before.left + before.width / 2 < innerWidth / 2 ? 'l' : 'r');
      mini.classList.remove('dragging');
      mini.style.translate = '';
      setCorner(c);
      const after = mini.getBoundingClientRect();
      mini.style.translate = `${before.left - after.left}px ${before.top - after.top}px`;
      void mini.offsetWidth;
      mini.classList.add('snapping');
      mini.style.translate = '';
      try { localStorage.setItem(CORNER_KEY, c); } catch (err) {}
    };
    mini.addEventListener('pointerup', end);
    mini.addEventListener('pointercancel', end);
    mini.addEventListener('click', (e) => {
      if (dragged) { e.preventDefault(); dragged = false; return; }
      if (miniFor) miniFor.stage.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    });
  }

  // ---------- previews: load before they're on screen, start only once the first frame is ready ----------
  const videos = [...document.querySelectorAll('.phone video')];
  const play = (v) => {
    if (still) return;
    if (v.readyState >= 3) v.play().catch(() => {});
    else v.addEventListener('canplay', () => { if (v.dataset.on) v.play().catch(() => {}); }, { once: true });
  };
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && e.target.preload !== 'auto') { e.target.preload = 'auto'; e.target.load(); }
    }), { rootMargin: '100% 100%' });
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.dataset.on = '1'; play(v); } else { delete v.dataset.on; v.pause(); }
    }), { threshold: 0.4 });
    videos.forEach((v) => { near.observe(v); seen.observe(v); });
  }
  videos.forEach((v) => v.parentElement.addEventListener('click', () => (v.paused ? v.play().catch(() => {}) : v.pause())));

  // ---------- sticky app switcher: highlight whichever app is in view ----------
  const bar = document.querySelector('.app-switcher');
  const swLinks = [...document.querySelectorAll('.app-switcher .sw-link')];
  const appSections = swLinks.map((a) => document.getElementById(a.dataset.target)).filter(Boolean);
  if (swLinks.length && 'IntersectionObserver' in window) {
    const setActive = (id) => swLinks.forEach((a) => {
      const on = a.dataset.target === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
      // On phones the bar scrolls sideways: bring the current app's name into view.
      if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2, behavior: still || document.documentElement.classList.contains('arriving') ? 'auto' : 'smooth' });
    });
    const swObs = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    appSections.forEach((s) => swObs.observe(s));
  }
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
