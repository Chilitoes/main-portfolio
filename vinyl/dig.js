/*
 * Dig: flip through records standing in a wooden crate. Scrolling tips the front record toward you
 * and brings the next one up; tapping the front record pulls it out of the crate, slides the vinyl
 * out of its sleeve and shows its details.
 *
 * The scroller holds one invisible snap point per record (STEP px each). A sticky 3D stage sits on
 * top and positions every sleeve from the scroll position, so iPhone momentum and snapping are native.
 */
const Dig = (() => {
  const STEP = 110; // matches .dig-snap height
  const VISIBLE_BEHIND = 9;
  const VISIBLE_FRONT = 3;

  const COLORS = {
    red: '#d8342a', ruby: '#a3122a', blue: '#2f5bff', sky: '#7cc4ff', green: '#2fa86a', mint: '#8fe3c0', olive: '#7d8a3a',
    yellow: '#f2c230', gold: '#c99a2e', orange: '#ff7a1f', pink: '#ff7eb6', purple: '#8a4bd6', violet: '#8a4bd6',
    magenta: '#d63ca6', white: '#ece8e0', cream: '#efe2c4', bone: '#e6dcc6', clear: '#cfd8dc', transparent: '#cfd8dc',
    silver: '#b9bec4', grey: '#8d9196', gray: '#8d9196', brown: '#7a4a2a', tan: '#c49a6c', teal: '#1f9e9a', aqua: '#4fd1d9',
  };
  // Swatch colour for a Discogs colour description ("Light Blue Translucent" -> blue), or null.
  const colorFor = (text) => {
    const m = (text || '').toLowerCase().match(new RegExp(`\\b(${Object.keys(COLORS).join('|')})\\b`));
    return m ? COLORS[m[1]] : null;
  };
  const discColor = (r) => (r.colored ? colorFor(r.format) || '#ff5a1f' : null);

  // ---------- the crate ----------
  function mount(root, records, { art, esc, money, pctHtml, pct, onDetails }) {
    if (!records.length) {
      root.innerHTML = '<div class="empty"><h3>Nothing to dig through</h3><p>Add some records first.</p></div>';
      return;
    }
    root.innerHTML = `
      <div class="dig">
        <div class="dig-info" aria-live="polite"><div><div class="t"></div><div class="a"></div></div><div class="v"></div></div>
        <div class="dig-scroller" tabindex="0" aria-label="Crate: scroll to flip through records, press Enter to pull one out">
          <span class="dig-hint">Scroll to flip · tap to pull out</span><span class="dig-count"></span>
          <div class="dig-stage">
            ${records.map((r, i) => `<div class="dig-sleeve" data-i="${i}"><div class="face">${art(r.cover || r.thumb, r.title)}</div><div class="shade"></div></div>`).join('')}
            <div class="dig-crate"><span class="hole"></span></div>
          </div>
          ${records.map(() => '<div class="dig-snap"></div>').join('')}
          <div class="dig-tail"></div>
        </div>
      </div>`;
    const scroller = root.querySelector('.dig-scroller');
    const sleeves = [...root.querySelectorAll('.dig-sleeve')];
    const info = { t: root.querySelector('.dig-info .t'), a: root.querySelector('.dig-info .a'), v: root.querySelector('.dig-info .v'), n: root.querySelector('.dig-count') };
    let current = -1;
    let frame = null;

    function layout() {
      frame = null;
      const f = scroller.scrollTop / STEP;
      sleeves.forEach((el, i) => {
        const d = i - f;
        if (d > VISIBLE_BEHIND || d < -VISIBLE_FRONT) {
          el.style.display = 'none';
          return;
        }
        el.style.display = '';
        let rot, z, y, shade, opacity = 1;
        if (d >= 0) {
          // Standing in the crate, leaning back a little, further ones deeper and darker.
          rot = 6;
          z = -d * 46;
          y = -d * 9;
          shade = Math.min(0.55, d * 0.07);
        } else {
          // Flipped forward toward you.
          const t = Math.min(1, -d);
          const extra = Math.max(0, -d - 1);
          rot = 6 - t * 84 - extra * 3;
          z = t * 26 + extra * 10;
          y = t * 6;
          shade = 0.1 + t * 0.15;
          opacity = d < -2 ? Math.max(0, 1 - (-d - 2)) : 1;
        }
        el.style.transform = `translate3d(0, ${y}px, ${z}px) rotateX(${rot}deg)`;
        el.style.zIndex = String(d >= 0 ? 1000 - Math.round(d * 10) : 1000 + Math.round(-d * 10));
        el.style.opacity = opacity;
        el.querySelector('.shade').style.opacity = shade;
      });
      const idx = Math.max(0, Math.min(records.length - 1, Math.round(f)));
      if (idx !== current) {
        current = idx;
        const r = records[idx];
        info.t.textContent = r.title;
        info.a.textContent = [r.artist, r.year].filter(Boolean).join(' · ');
        info.v.innerHTML = r.value != null ? money(r.value) : 'No listings';
        info.n.textContent = `${idx + 1} / ${records.length}`;
      }
    }
    // Room after the last snap point so the last record can reach the front, whatever the crate's height.
    const tail = root.querySelector('.dig-tail');
    const sizeTail = () => { tail.style.height = Math.max(0, scroller.clientHeight - STEP) + 'px'; };
    sizeTail();
    const schedule = () => { if (!frame) frame = requestAnimationFrame(layout); };
    window.addEventListener('resize', sizeTail);
    scroller.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    layout();

    sleeves.forEach((el) => el.addEventListener('click', () => {
      const i = Number(el.dataset.i);
      if (i === current) pullOut(records[i], el, { art, esc, money, pctHtml, pct, onDetails });
      else scroller.scrollTo({ top: i * STEP, behavior: 'smooth' });
    }));
    scroller.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); scroller.scrollTo({ top: (current + 1) * STEP, behavior: 'smooth' }); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); scroller.scrollTo({ top: (current - 1) * STEP, behavior: 'smooth' }); }
      if (e.key === 'Enter') pullOut(records[current], sleeves[current], { art, esc, money, pctHtml, pct, onDetails });
    });
  }

  // ---------- pull it out ----------
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pullOut(r, fromEl, { art, esc, money, pctHtml, pct, onDetails }) {
    const start = fromEl.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    const S = Math.round(Math.min(vw * 0.6, 330, vh * 0.42));
    const cx = vw / 2, cy = Math.min(vh * 0.36, vh - 300);
    const box = { left: cx - S * 0.71, top: cy - S / 2 };
    const color = discColor(r);

    const overlay = document.createElement('div');
    overlay.className = 'pull';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', r.title);
    overlay.innerHTML = `
      <div class="pull-disc" style="left:${box.left}px;top:${box.top}px;width:${S}px;height:${S}px">
        <div class="vinyl" style="${color ? `background:radial-gradient(circle, var(--bg) 0 3%, transparent 3.2%), repeating-radial-gradient(circle, ${color} 0 1.2%, color-mix(in srgb, ${color} 75%, #000) 1.3% 1.6%);` : ''}">
          <div class="label">${art(r.thumb || r.cover, '')}</div></div></div>
      <div class="pull-cover" style="left:${box.left}px;top:${box.top}px;width:${S}px;height:${S}px">${art(r.cover || r.thumb, r.title)}</div>
      <div class="pull-panel">
        <div class="t">${esc(r.title)}</div>
        <div class="a">${esc([r.artist, r.year, r.colored ? 'Coloured vinyl' : ''].filter(Boolean).join(' · '))}</div>
        <div><b style="font-size:20px">${money(r.value)}</b> ${pctHtml(pct(r.value, r.value30)) ? '<span style="margin-left:6px">' + pctHtml(pct(r.value, r.value30)) + ' in 30 days</span>' : ''}</div>
        <div class="row2"><button class="btn primary" data-act="details">Full details</button><button class="btn" data-act="back">Put it back</button></div>
      </div>`;
    document.body.appendChild(overlay);
    const cover = overlay.querySelector('.pull-cover');
    const disc = overlay.querySelector('.pull-disc');
    const panel = overlay.querySelector('.pull-panel');
    fromEl.style.visibility = 'hidden';

    const fromT = `translate(${start.left - box.left}px, ${start.top - box.top}px) scale(${start.width / S})`;
    const liftT = `translate(${start.left - box.left}px, ${start.top - box.top - start.height * 0.55}px) scale(${start.width / S})`;
    const fast = reduced();

    disc.style.opacity = '0';
    overlay.animate([{ background: 'rgba(21,18,15,0)' }, { background: 'rgba(21,18,15,0.62)' }], { duration: 320, fill: 'forwards' });
    const lift = cover.animate(
      fast ? [{ transform: 'none' }, { transform: 'none' }]
        : [{ transform: fromT }, { transform: liftT, offset: 0.4 }, { transform: 'none' }],
      { duration: 640, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
    lift.finished.then(() => {
      disc.style.opacity = '1';
      const slide = disc.animate(
        [{ transform: 'translateX(0) rotate(0deg)' }, { transform: `translateX(${S * 0.42}px) rotate(200deg)` }],
        { duration: fast ? 1 : 620, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
      slide.finished.then(() => {
        disc.style.transform = `translateX(${S * 0.42}px)`;
        slide.cancel();
        if (!fast) disc.querySelector('.vinyl').classList.add('spin'); // the inner record spins; the outer one holds its position
      });
      panel.animate([{ opacity: 0, transform: 'translate(-50%, 16px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }], { duration: 300, delay: fast ? 0 : 200, fill: 'forwards', easing: 'ease-out' });
    });

    let closing = false;
    function close(then) {
      if (closing) return;
      closing = true;
      disc.querySelector('.vinyl').classList.remove('spin');
      panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
      disc.animate([{ transform: `translateX(${S * 0.42}px)` }, { transform: 'translateX(0)' }], { duration: fast ? 1 : 320, fill: 'forwards', easing: 'ease-in' })
        .finished.then(() => {
          disc.style.opacity = '0';
          const back = then ? cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' })
            : cover.animate([{ transform: 'none' }, { transform: liftT, offset: 0.6 }, { transform: fromT }], { duration: fast ? 1 : 460, easing: 'ease-in-out', fill: 'forwards' });
          overlay.animate([{ background: 'rgba(21,18,15,0.62)' }, { background: 'rgba(21,18,15,0)' }], { duration: 300, fill: 'forwards' });
          back.finished.then(() => {
            fromEl.style.visibility = '';
            overlay.remove();
            document.removeEventListener('keydown', onKey);
            if (then) then();
          });
        });
    }
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (act && act.dataset.act === 'details') close(() => onDetails(r));
      else if ((act && act.dataset.act === 'back') || e.target === overlay) close();
    });
    panel.querySelector('[data-act="details"]').focus({ preventScroll: true });
  }

  return { mount, pullOut, colorFor };
})();
