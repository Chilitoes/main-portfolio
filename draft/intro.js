// The opening of the site (app.jsx, ApertureIris) without React: viewfinder, focus lock, three photos, then the lens opens.
// It is the loading screen here: the lens opens only when the first pictures have arrived.
(() => {
  const $ = (s) => document.querySelector(s), box = $('#iris'), ring = $('#ring'), stage = $('#stage'), fstop = $('#fstop');
  const mm = (q) => matchMedia(q).matches, reduce = mm('(prefers-reduced-motion: reduce)'), n = mm('(max-width: 900px), (hover: none)') ? 5 : 7, plain = new URLSearchParams(location.search).has('simple');
  const nav = performance.getEntriesByType('navigation')[0], back = !!nav && nav.type === 'back_forward';      // coming back: only the lens, not the whole opening
  const th = Math.tan(Math.PI / n), G = (i) => `<g transform="rotate(${i * 360 / n})"><g class="p">`;
  let h = ''; for (let i = 0; i < n; i++) h += G(i) + '<path d="M 0 0 L 0 2800 L 2800 2800 L 2800 0 Z" fill="url(#iris-blade-grad)" stroke="#000" stroke-width="2.5"/></g></g>'; for (let i = 0; i < n; i++) h += G(i) + '<line x1="0" y1="0" x2="0" y2="2800" stroke="rgba(200,162,101,0.5)" stroke-width="1.5"/></g></g>'; ring.innerHTML = h;
  const parts = [...ring.querySelectorAll('.p')]; let open = 0, raf = 0;
  const apply = (o) => { open = o; const W = box.clientWidth || innerWidth, H = box.clientHeight || innerHeight, m = Math.max(W, H, 1), a = o * Math.hypot(1000 * W / m, 1000 * H / m) * 1.05, tr = `translate(${a.toFixed(1)} ${(-a * th).toFixed(1)})`; ring.setAttribute('transform', `rotate(${((1 - o) * 38 + (n === 5 ? 12 : 6)).toFixed(2)})`); const e = (.18 + Math.min(1, o * 5) * (1 - o * .65) * .82).toFixed(3); parts.forEach((p, i) => { p.setAttribute('transform', tr); if (i >= n) p.style.opacity = e; }); };
  const sine = (t) => .5 - .5 * Math.cos(Math.PI * t);
  const run = (f) => { cancelAnimationFrame(raf); let last = null, t = 0; const tick = (now) => { if (last != null) t += Math.min(40, Math.max(0, now - last)); last = now; if (f(t) !== false) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); };
  let ready = false, skip = false, done; const opened = new Promise((r) => { done = r; });
  const hide = () => { box.style.display = 'none'; box.classList.remove('iris-intro'); done(); };
  window.__intro = { opened, back, ready() { ready = true; }, get playing() { return box.style.display !== 'none'; },
    close(then) { if (reduce) return then(); box.style.display = ''; stage.style.display = fstop.style.display = 'none'; const from = open; apply(from); run((t) => { const r = Math.min(1, t / 180); apply(from * (1 - sine(r))); if (r >= 1) { then(); return false; } }); },
    reset() { cancelAnimationFrame(raf); apply(1); box.style.display = 'none'; } };
  if (reduce || plain) { apply(1); hide(); return; }
  try { sessionStorage.setItem('as-intro-seen', '1'); } catch {}      // the other pages then open without playing it a second time
  if (!back) $('#shots').innerHTML = [['main', 'Japan/IMG_0393'], ['left', 'Japan/IMG_1282'], ['right', 'Singapore/IMG_6462']].map(([id, f]) => { const b = '/images/' + f; return `<div class="ivf-shot ivf-shot-${id}"><picture><source media="(max-width: 900px)" type="image/avif" srcset="${b}-480.avif"><source media="(max-width: 900px)" type="image/webp" srcset="${b}-480.webp"><source type="image/avif" srcset="${b}-960.avif"><source type="image/webp" srcset="${b}-960.webp"><img class="ivf-shot-img" src="${b}.JPG" alt="" decoding="async" fetchpriority="high"></picture><span class="ivf-shutter-flash"></span></div>`; }).join('');
  apply(0); fstop.style.opacity = 0;
  const STEP = back ? [[600, 'ivf-locked']] : [[600, 'ivf-locked'], [920, 'ivf-s1'], [1220, 'ivf-s2'], [1520, 'ivf-s3']], OUT = back ? 250 : 2080; let k = 0, out = null;
  const go = () => { skip = true; }; box.addEventListener('click', go); addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter') go(); });
  run((t) => {
    while (k < STEP.length && t >= STEP[k][0]) stage.classList.add(STEP[k++][1]);
    if (out == null) { if (ready && (skip || t >= OUT)) { out = t; stage.classList.add('ivf-out'); } else { if (t > OUT + 900) stage.classList.add('hold'); return; } }
    const q = t - out; if (q < 150) { fstop.style.opacity = Math.min(1, q / 150).toFixed(3); return; }
    stage.classList.add('ivf-gone'); const r = Math.min(1, (q - 150) / 850); apply(sine(r)); fstop.style.opacity = (r < .65 ? 1 : Math.max(0, 1 - (r - .65) / .3)).toFixed(3); if (r >= 1) { hide(); return false; }
  });
})();
