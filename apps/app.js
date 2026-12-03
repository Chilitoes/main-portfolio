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
    setTimeout(finish, 2450);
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
  if (mini) mini.addEventListener('click', () => miniFor && miniFor.stage.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }));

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

  // ---------- the portrait drifts a little slower than the page ----------
  const portrait = document.querySelector('.portrait-img img');
  if (portrait && !still) {
    let pq = false;
    addEventListener('scroll', () => {
      if (pq) return; pq = true;
      requestAnimationFrame(() => { pq = false; if (scrollY < vh * 1.5) portrait.style.transform = `translate3d(0, ${scrollY * 0.12}px, 0) scale(1.08)`; });
    }, { passive: true });
  }
})();
