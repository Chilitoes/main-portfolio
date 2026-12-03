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
