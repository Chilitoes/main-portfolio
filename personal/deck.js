/*
 * The long lists fold up. Apps: a hand of phones; pick one and it comes out of the fan into its card, the others
 * wait behind it; close it and the hand is dealt again. "What it hosts": small tiles that open in place.
 * Without this script the page shows every card in full.
 */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), work = document.getElementById('work'), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const el = (tag, cls, html = '') => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };

  // ---------- the apps ----------
  // Only with its own styles: during an update an old stylesheet can still be around, and the plain list is better then.
  const probe = document.body.appendChild(el('button', 'deck-close')), styled = getComputedStyle(probe).display === 'none'; probe.remove();
  const apps = work && styled ? [...work.querySelectorAll('.app')] : [];
  if (apps.length > 2) {
    const lists = [...work.querySelectorAll('.apps')], hobby = work.querySelector('#hobbies'), split = apps.findIndex((a) => hobby && hobby.compareDocumentPosition(a) & 4), n = apps.length;
    const deck = el('div', 'deck', '<div class="deck-tabs"></div><div class="deck-stage"><div class="deck-view"></div><div class="deck-fan" aria-hidden="true"></div></div><button type="button" class="deck-close">Fold it away</button>');
    const tabs = deck.querySelector('.deck-tabs'), stage = deck.querySelector('.deck-stage'), view = deck.querySelector('.deck-view'), fan = deck.querySelector('.deck-fan');
    lists[0].before(deck);
    const cards = apps.map((a, i) => {
      const name = a.querySelector('h3').textContent, img = a.querySelector('.app-shot img'), icon = a.querySelector('.app-icon').cloneNode(true); a.classList.remove('reveal'); a.id = a.id || `app-${i}`; a.inert = true;
      const tab = el('button', 'deck-tab', `<span class="deck-name">${name}<small>${a.querySelector('.cat').textContent.split('·')[0].trim()}</small></span>`); tab.type = 'button'; tab.prepend(icon); tab.setAttribute('aria-expanded', 'false'); tab.setAttribute('aria-controls', a.id);
      if (i === split) { const l = el('span', 'deck-group', hobby.textContent); tabs.append(l); tab.classList.add('first-hobby'); }
      tabs.append(tab); view.append(a);
      const card = el('div', 'deck-card'); const pic = img.cloneNode(); pic.loading = 'lazy'; pic.alt = ''; pic.draggable = false; card.append(pic); fan.append(card);
      tab.addEventListener('click', () => pick(open === i ? null : i)); card.addEventListener('click', () => pick(open === i ? null : i));
      const hot = (on) => { if (open == null && hovered !== (on ? i : null)) { hovered = on ? i : null; tab.classList.toggle('hot', on); lay(); } };
      for (const t of [tab, card]) { t.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hot(true)); t.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hot(false)); }
      return { a, tab, card, img };
    });
    lists.forEach((l) => l.remove()); if (hobby) { const sub = work.querySelector('.group-sub'); if (sub) sub.remove(); hobby.className = 'deck-anchor'; hobby.textContent = ''; deck.before(hobby); }
    let open = null, hovered = null, dealt = false, W = 0, base = 0;

    function lay() {
      const small = W < 700, gap = small ? 0 : Math.min(26, W * 0.022), step = small ? Math.min(56, (W - 146) / (n - 1)) : (W - gap) / n, pw = small ? 112 : Math.min(172, step * 1.14), k = pw / base, mid = (n - 1) / 2, H = pw * 1318 / 786, top = small ? 26 : 34;
      const fanH = H + top + (small ? 26 : 40), target = open == null ? null : spot(cards[open]);
      cards.forEach((c, i) => {
        const d = i - mid; let x, y, r, s = k, o = 1;
        if (open != null) { x = target.x; y = target.y; r = 0; s = 1; if (i !== open) { x += clamp(i - open, -1, 1) * base * 0.42; s = 0.84; r = clamp(i - open, -1, 1) * 5; o = 0; } }
        else if (!dealt) { x = W / 2 - base / 2; y = top + 30; r = d * 1.6; o = i > mid - 2 && i < mid + 2 ? 1 : 0; }
        else { const cx = small ? W / 2 + d * step : (i + 0.5) * step + (i >= split && split > 0 ? gap : 0); x = cx - base / 2; y = top + d * d * (small ? 2.1 : 2.6); r = d * (small ? 3.6 : 2.4); if (hovered === i) { y -= 20; s *= 1.05; } }
        // the card is as large as it gets when it is open, and is made smaller for the fan, so it stays sharp
        c.card.style.transform = `translate3d(${x.toFixed(1)}px,${(y - (1 - s) * 0).toFixed(1)}px,0) translate(${(base * (1 - s) / 2).toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`; c.card.style.opacity = o; c.card.style.zIndex = open === i ? 60 : hovered === i ? 50 : 20 + (small ? i : Math.round(10 - Math.abs(d)));
        c.card.style.transitionDelay = calm.matches ? '0s' : open == null && dealing ? `${Math.abs(d) * 45}ms` : '0s';
        c.card.style.pointerEvents = open == null || i === open ? '' : 'none';
      });
      stage.style.height = `${Math.ceil(open == null ? fanH : cards[open].a.offsetHeight)}px`;
    }
    const spot = (c) => { const s = c.a.querySelector('.app-shot'), b = c.img; return { x: c.a.offsetLeft + s.offsetLeft + b.offsetLeft, y: c.a.offsetTop + s.offsetTop + b.offsetTop }; };
    let dealing = false; const deal = () => { dealing = true; setTimeout(() => { dealing = false; }, 900); };
    function measure(still) {
      W = stage.clientWidth; base = cards[0].img.offsetWidth || 200; deck.style.setProperty('--phone', `${base}px`);
      if (still) { deck.classList.add('still'); lay(); void deck.offsetWidth; requestAnimationFrame(() => deck.classList.remove('still')); } else lay();
    }
    function pick(i) {
      const from = open; open = i; hovered = null; if (!dealt) dealt = true; if (i == null) deal();
      deck.classList.toggle('open', i != null); deck.classList.toggle('back', from != null && i != null && i < from);
      cards.forEach((c, k) => { const on = k === i; c.a.classList.toggle('on', on); c.a.inert = !on; c.tab.classList.toggle('on', on); c.tab.classList.remove('hot'); c.tab.setAttribute('aria-expanded', String(on)); });
      lay(); if (i != null && tabs.scrollWidth > tabs.clientWidth + 4) tabs.scrollTo({ left: cards[i].tab.offsetLeft - tabs.clientWidth / 2 + cards[i].tab.offsetWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' });
      // stay with the list when a tall card above the window's top edge folds away
      const y = deck.getBoundingClientRect().top; if (y < 0) window.scrollBy({ top: y - 70, behavior: calm.matches ? 'auto' : 'smooth' });
    }
    deck.querySelector('.deck-close').addEventListener('click', () => { const t = open != null && cards[open].tab; pick(null); if (t) t.focus({ preventScroll: true }); });
    deck.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open != null) { const t = cards[open].tab; pick(null); t.focus({ preventScroll: true }); } });
    let last = 0; const resize = () => { if (stage.clientWidth !== last) { last = stage.clientWidth; measure(true); } }; addEventListener('resize', resize); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => measure(true));
    document.documentElement.classList.add('has-deck'); resize();
    if (calm.matches || !('IntersectionObserver' in window)) { dealt = true; measure(true); }
    else { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const go = () => { if (dealt) return; dealt = true; deal(); lay(); };
        // dealt once the pictures are there, or after a second on a slow line
        const pics = [...fan.querySelectorAll('img')]; pics.forEach((p) => { p.loading = 'eager'; }); Promise.race([Promise.all(pics.map((p) => p.decode().catch(() => {}))), new Promise((ok) => setTimeout(ok, 1200))]).then(go); }, { threshold: 0.45 }); io.observe(stage); }
    window.__deck = { pick, get open() { return open; } };
  }

  // ---------- what it hosts ----------
  const box = document.querySelector('.hosts'), hosts = box ? [...box.querySelectorAll('.host')] : [];
  // Only with its own styles, like the apps above.
  const trial = document.body.appendChild(el('div', 'host-more')), foldable = getComputedStyle(trial).display === 'none'; trial.remove();
  if (foldable && hosts.length) {
    box.classList.add('folded');
    hosts.forEach((h, i) => {
      h.classList.remove('reveal'); const title = h.querySelector('h4'), more = el('div', 'host-more'), b = el('button', 'host-head'); b.type = 'button'; more.id = `host-${i}`; more.append(...[...h.children].filter((c) => c.matches('p, .chips'))); const name = el('span', 'host-name'); name.append(...title.childNodes); b.append(h.querySelector('svg'), name, el('span', 'host-sign')); title.append(b); h.append(title, more); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', more.id);
      b.addEventListener('click', () => {
        const on = !h.classList.contains('on'), was = hosts.map((x) => x.getBoundingClientRect()), high = box.offsetHeight;
        hosts.forEach((x) => { const o = x === h && on; x.classList.toggle('on', o); x.querySelector('button').setAttribute('aria-expanded', String(o)); });
        if (calm.matches || !h.animate) return;
        const ease = 'cubic-bezier(.22,1,.36,1)', now = hosts.map((x) => x.getBoundingClientRect());
        hosts.forEach((x, k) => { const a = was[k], z = now[k], dx = a.left - z.left, dy = a.top - z.top; if (!dx && !dy && a.width === z.width && a.height === z.height) return; const grow = z.width > a.width || z.height > a.height;
          x.style.zIndex = grow ? 2 : ''; x.animate(grow ? [{ transform: `translate(${dx}px,${dy}px)`, clipPath: `inset(-20px ${z.width - a.width}px ${z.height - a.height}px -20px round 18px)` }, { transform: 'none', clipPath: 'inset(-20px -20px -40px -20px round 18px)' }] : [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 460, easing: ease }); });
        box.animate([{ height: `${high}px` }, { height: `${box.offsetHeight}px` }], { duration: 460, easing: ease });
        if (on) more.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 90, easing: ease, fill: 'backwards' });
      });
    });
  }
})();
