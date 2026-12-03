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

  // ---------- each app: the section pins while scrolling down slides its screenshots sideways ----------
  const apps = [...document.querySelectorAll('.app')].map((el) => ({
    el,
    pin: el.querySelector('.pin'),
    head: el.querySelector('.app-head'),
    gallery: el.querySelector('.gallery'),
    track: el.querySelector('.track'),
    tiles: [...el.querySelectorAll('.tile')],
    bar: el.querySelector('.progress span'),
    travel: 0, top: 0, x: [], w: [], last: -1,
  }));
  let pinned = false, vw = innerWidth, vh = innerHeight;

  const measure = () => {
    vw = innerWidth; vh = innerHeight;
    // Pin only when the header and the cards fit on the screen; otherwise the row simply swipes sideways.
    let fits = true;
    for (const a of apps) {
      const room = vh - a.head.offsetHeight - a.el.querySelector('.tagline').offsetHeight - 150;
      if (room < 280) fits = false;
      a.el.style.setProperty('--th', Math.round(Math.max(280, Math.min(room, vw < 761 ? 440 : 520))) + 'px');
    }
    pinned = !still && fits;
    root.classList.toggle('pinned', pinned);
    for (const a of apps) {
      a.track.style.transform = '';
      if (!pinned) a.tiles.forEach((t) => { t.style.transform = ''; t.style.opacity = ''; });
      a.travel = Math.max(0, a.track.scrollWidth - a.gallery.clientWidth);
      a.el.style.height = pinned ? Math.round(vh + a.travel) + 'px' : '';
      a.top = a.el.getBoundingClientRect().top + scrollY;
      a.x = a.tiles.map((t) => t.offsetLeft); a.w = a.tiles.map((t) => t.offsetWidth);
      a.last = -1;
    }
    frame();
  };

  // One write per element per frame, transforms only, nothing that makes the browser lay out again.
  let queued = false;
  const frame = () => {
    queued = false;
    if (!pinned) return;
    const y = scrollY;
    for (const a of apps) {
      const p = a.travel ? Math.min(1, Math.max(0, (y - a.top) / a.travel)) : 0;
      if (p === a.last) continue;
      a.last = p;
      const shift = p * a.travel;
      a.track.style.transform = `translate3d(${-shift}px, 0, 0)`;
      a.bar.style.transform = `scaleX(${p})`;
      // Cards coming in from the right grow and brighten as they arrive.
      const edge = a.gallery.offsetLeft + a.gallery.clientWidth;
      a.tiles.forEach((t, i) => {
        const left = a.x[i] - shift + a.gallery.offsetLeft;
        const k = Math.min(1, Math.max(0, (edge - left) / Math.min(a.w[i], vw * 0.45)));
        t.style.transform = `scale(${0.9 + 0.1 * k})`;
        t.style.opacity = 0.35 + 0.65 * k;
      });
    }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
  let resizeT;
  addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(measure, 120); });
  addEventListener('load', measure);
  document.fonts && document.fonts.ready.then(measure);
  measure();

  // Arrows: one card's worth along (pinned: by scrolling the page; otherwise the row itself).
  for (const a of apps) a.el.querySelectorAll('.arrow').forEach((b) => b.addEventListener('click', () => {
    const dir = Number(b.dataset.dir);
    if (pinned) {
      const step = a.gallery.clientWidth * 0.7;
      const cur = Math.min(a.travel, Math.max(0, scrollY - a.top));
      scrollTo({ top: a.top + Math.min(a.travel, Math.max(0, cur + dir * step)), behavior: still ? 'auto' : 'smooth' });
    } else a.gallery.scrollBy({ left: dir * a.gallery.clientWidth * 0.8, behavior: still ? 'auto' : 'smooth' });
  }));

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
