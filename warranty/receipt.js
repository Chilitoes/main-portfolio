/* Warranty: what you see while a receipt is read.

   The photo opens large on the scan card and one soft light passes over it. When the answer is there, a
   highlighter marks the lines that were read, each value travels from its line into its field, and the
   photo goes back to its small place on the card.

   All of this is only a picture on top: app.js has put the values in the form before it starts. Any touch,
   key, scroll or tab switch ends it at once, and what the person is looking at stays where it is.
   Without the places (an older server), with reduced motion, or when the photo is not in view, the values
   are simply there. Everything moves with transform, opacity and clip-path. */
(() => {
  'use strict';
  const OUT = 'cubic-bezier(.22,1,.36,1)', MOVE = 'cubic-bezier(.65,0,.35,1)';
  const SMALL_W = 60, SMALL_H = 76, STUCK = 8;   // .scan-img and .scan.large in style.css
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const box = (n) => n.getBoundingClientRect();
  const div = (cls, ...kids) => { const n = document.createElement('div'); n.className = cls; n.append(...kids); return n; };

  function svg(tag, attrs, ...kids) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    n.append(...kids);
    return n;
  }

  // One stroke of a highlighter: slanted ends, edges a little uneven, darker where the pen starts, stops
  // and goes over its own ink. `long` is its length in line heights.
  // Drawn twice: once to lighten the paper (that is what makes the ink glow), once in yellow over it.
  function stroke(long, seed, light) {
    const L = Math.max(12, long * 10), wob = (i) => Math.sin(seed * 9.1 + i * 2.7) * .32 + Math.sin(seed * 4.3 + i * 1.1) * .22;
    const n = Math.max(3, Math.round(L / 14)), edge = (y, from, to, k) => Array.from({ length: n + 1 }, (_, i) => `${(from + (to - from) * i / n).toFixed(2)} ${(y + wob(i + k)).toFixed(2)}`);
    const body = `M${edge(.8, 1.5, L - .2, 0).join('L')}L${edge(9.3, L - 1.6, .2, 9).join('L')}Z`;
    const over = `M${edge(5.9, 1, L - 1.1, 21).join('L')}L${edge(9.3, L - 1.6, .4, 9).join('L')}Z`;
    const all = { viewBox: `0 0 ${L.toFixed(2)} 10`, preserveAspectRatio: 'none', 'aria-hidden': 'true' };
    if (light) return svg('svg', all, svg('path', { d: body, fill: '#2b2b2b' }));
    return svg('svg', all,
      svg('path', { d: body, fill: '#ffec3d' }),
      svg('path', { d: over, fill: '#ffdc1f', opacity: '.4' }),
      svg('path', { d: `M1.5 .9L3.6 .8L2.2 9.3L.2 9.3ZM${L - 2} .8L${L - .2} .9L${L - 1.6} 9.2L${L - 3.4} 9.3Z`, fill: '#ffd012', opacity: '.35' }));
  }

  window.ReceiptStage = function ReceiptStage(card, form) {
    let photo = null;          // { url, src (upright picture), ratio, paper, w, h (its large size) }
    let large = false, show = null, moves = [], last = 0, gapTimer = 0, seenAt = 0;

    // ── The photo ──
    // Drawn once at a sensible size: a phone photo of 48 megapixels would make every frame heavy.
    async function load(url) {
      photo = null;
      const img = new Image();
      img.src = url;
      try { await img.decode(); } catch { return false; }   // a format this browser can't show
      const w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, 1800 / Math.max(w, h));
      if (!w || !h) return false;
      const src = document.createElement('canvas');
      src.width = Math.round(w * k); src.height = Math.round(h * k);
      const c = src.getContext('2d');
      c.imageSmoothingQuality = 'high';
      c.drawImage(img, 0, 0, src.width, src.height);
      const paper = div('scan-paper', src);
      photo = { url, src, ratio: w / h, paper };
      return true;
    }

    // The small place on the card, with the photo in it if this is the one that was loaded.
    function slot(url) {
      if (!photo || photo.url !== url) return null;
      const s = div('scan-img', photo.paper);
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', 'Your receipt');
      small();
      return s;
    }
    // The paper keeps its large size and is scaled into the small place, cropped to it.
    function crop() {
      const { w, h } = photo, s = Math.max(SMALL_W / w, SMALL_H / h);
      return { s, clip: `inset(${(h - SMALL_H / s) / 2}px ${(w - SMALL_W / s) / 2}px round ${10 / s}px)` };
    }
    function small() {
      photo.w ||= 300; photo.h ||= 300 / photo.ratio;
      const { s, clip } = crop();
      Object.assign(photo.paper.style, { width: `${photo.w}px`, height: `${photo.h}px`, margin: `${-photo.h / 2}px 0 0 ${-photo.w / 2}px`, transform: `scale(${s})`, clipPath: clip });
    }

    // ── Moving things ──
    function run(node, frames, ms, easing, more) {
      const a = node.animate(frames, { duration: ms, easing, fill: 'backwards', ...more });
      moves.push(a);
      a.finished.catch(() => {}).then(() => { moves = moves.filter((x) => x !== a); });
      return a;
    }
    // The card's background in three pieces (top, sides, bottom), so its height can change without
    // stretching the corners.
    function panel(h0, h1, ms) {
      const mid = div('scan-bg mid'), cap = div('scan-bg cap');
      card.prepend(div('scan-bg'), mid, cap);
      if (!ms || Math.abs(h0 - h1) < 1) return [];
      return [run(mid, [{ transform: `scaleY(${(h0 - 34) / (h1 - 34)})` }, { transform: 'none' }], ms, MOVE),
        run(cap, [{ transform: `translateY(${h0 - h1}px)` }, { transform: 'none' }], ms, MOVE)];
    }
    // Change the page in one go, then let everything slide from where it was to where it is now.
    function glide(change, ms, paperFrom) {
      const no = ++last, things = [form.closest('.main')?.querySelector('.top'), ...form.children].filter((n) => n && n !== card);
      const was = things.map((n) => box(n).top), c0 = box(card);
      moves.forEach((a) => a.cancel());
      card.querySelectorAll('.scan-bg').forEach((n) => n.remove());
      change();
      const c1 = box(card), dy = c0.top - c1.top, move = (n, d) => run(n, [{ transform: `translateY(${d}px)` }, { transform: 'none' }], ms, MOVE);
      const p1 = paperFrom && photo.paper.isConnected && box(photo.paper);   // before anything moves
      if (!ms) { if (large) panel(c1.height, c1.height); return Promise.resolve(); }
      const all = things.map((n, i) => {
        const r = box(n), d = was[i] - r.top;
        return Math.abs(d) > .5 && Math.min(was[i], r.top) < innerHeight && Math.max(was[i], r.top) + r.height > 0 ? move(n, d) : null;
      });
      const pieces = large || c0.height !== c1.height ? panel(c0.height, c1.height, ms) : [];
      card.classList.toggle('moving', pieces.length > 0);
      if (Math.abs(dy) > .5) all.push(move(card, dy));
      if (p1) {
        const now = photo.paper.style, end = { transform: now.transform || 'none', clipPath: now.clipPath || 'inset(0px round 10px)' };
        const dx = paperFrom.x - (p1.left + p1.width / 2), down = paperFrom.y - (p1.top + p1.height / 2) - dy;
        all.push(run(photo.paper, [{ transform: `translate(${dx}px, ${down}px) scale(${paperFrom.s})`, clipPath: paperFrom.clip }, end], ms, MOVE));
      }
      return Promise.all([...all, ...pieces].filter(Boolean).map((a) => a.finished.catch(() => {}))).then(() => {
        if (no !== last) return;            // something newer is moving
        card.classList.remove('moving');
        card.querySelectorAll('.scan-bg').forEach((n) => n.remove());
        if (large) panel(1, 1);
      });
    }
    const fade = (n) => n && !calm.matches && run(n, [{ opacity: 0 }, { opacity: 1 }], 200, 'linear', { delay: 360 });

    // ── Is the person busy with something else? ──
    const typing = () => { const a = document.activeElement; return Boolean(a && form.contains(a) && a.matches('input:not([type=file]),select,textarea')); };
    const floor = () => { const b = form.closest('.main')?.querySelector('.savebar'); return b ? box(b).top : innerHeight; };
    const elsewhere = () => { const r = box(card); return typing() || document.hidden || r.top < -20 || r.top > floor() - 120; };

    // ── Large, and small again ──
    async function open(title, text) {
      if (!photo || large || elsewhere()) return;
      const before = card.querySelector('.scan-img'), r = before && box(before), it = photo;
      photo.paper.querySelectorAll('.scan-mark').forEach((m) => m.remove());
      let from = null;
      if (r) { small(); const { s, clip } = crop(); from = { x: r.left + r.width / 2, y: r.top + r.height / 2, clip, s }; }
      closeGap();
      const grown = glide(() => {
        large = true;
        card.style.minHeight = '';
        form.classList.add('scanning');
        card.classList.add('large');
        photo.paper.removeAttribute('style');
        const s = div('scan-img', photo.paper);
        s.style.setProperty('--r', photo.ratio);
        const top = card.querySelector('.scan-top');
        top.replaceChildren(s, card.querySelector('.scan-txt'));
        card.querySelector('.scan-bar')?.remove();
        say(title, text);
        const p = box(photo.paper);
        photo.w = p.width; photo.h = p.height;
        if (from) { // the same crop as before, measured on the large paper
          const c = crop(); from.s = c.s; from.clip = c.clip;
        }
      }, calm.matches ? 0 : 460, calm.matches ? null : from);
      fade(card.querySelector('.scan-txt'));
      await grown;
      if (photo !== it || !large || calm.matches) return;
      // One pass, then quiet, however long the reading takes.
      const glow = div('scan-light');
      photo.paper.append(glow);
      glow.animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(100%)' }], { duration: 1700, easing: 'cubic-bezier(.45,.05,.55,.95)' }).finished.catch(() => {}).then(() => glow.remove());
    }
    function say(title, text) {
      if (!large) return false;
      card.querySelector('.scan-txt h2').textContent = title;
      card.querySelector('.scan-txt p').textContent = text;
      return true;
    }

    // draw() builds the small card. `back`: where the page was before the show moved it; null: leave the page alone.
    function close(draw, back = { y: window.scrollY }) {
      if (!card.isConnected) { draw(); return; }
      const p = large && photo && box(photo.paper), hold = !back || elsewhere();
      const from = p && { x: p.left + p.width / 2, y: p.top + p.height / 2, s: 1, clip: 'inset(0px round 10px)' };
      if (p && p.width) { photo.w = p.width; photo.h = p.height; }
      glide(() => {
        const next = card.nextElementSibling, y = box(next).top;
        large = false;
        card.classList.remove('large');
        card.style.minHeight = '';
        draw();
        if (!hold) window.scrollTo(0, back.y);
        else {
          // Keep the form where the person sees it; what the page can't scroll stays as a gap for now.
          window.scrollBy(0, box(next).top - y);
          const left = y - box(next).top;
          if (left > 1) { card.style.marginBottom = `${8 + left}px`; watchGap(); }
        }
      }, calm.matches ? 0 : p ? 520 : 300, calm.matches ? null : from).then(() => form.classList.remove('scanning'));
      fade(card.querySelector('.scan-txt'));
      fade(card.querySelector('button'));
    }
    // While the photo is being opened the card keeps its height, so nothing below it moves twice.
    function begin(draw) {
      const h = box(card).height;
      draw();
      card.style.minHeight = `${h}px`;
    }
    // Any other change in the form while the person watches: what is below slides instead of jumping.
    const slide = (change) => glide(change, calm.matches ? 0 : 300);
    // The gap closes when nobody is typing or touching the page.
    const touch = () => { seenAt = performance.now(); };
    function watchGap() {
      clearInterval(gapTimer);
      touch();
      for (const e of ['pointerdown', 'pointerup', 'keydown', 'scroll', 'wheel', 'touchmove']) window.addEventListener(e, touch, { passive: true });
      gapTimer = setInterval(() => {
        if (!form.isConnected) { closeGap(); return; }
        if (typing() || performance.now() - seenAt < 700) return;
        if (box(card).bottom + parseFloat(card.style.marginBottom) < 0) {
          const next = card.nextElementSibling, y = box(next).top;
          closeGap();
          window.scrollBy(0, box(next).top - y);
        } else glide(closeGap, calm.matches ? 0 : 380);
      }, 200);
    }
    function closeGap() {
      clearInterval(gapTimer);
      gapTimer = 0;
      card.style.marginBottom = '';
      for (const e of ['pointerdown', 'pointerup', 'keydown', 'scroll', 'wheel', 'touchmove']) window.removeEventListener(e, touch);
    }

    // ── Marks and travelling values ──
    function mark(place, seed) {
      const [x, y, w, h, turn = 0] = place, tall = h / photo.ratio, ex = .3 * tall, ey = .14 * tall;   // in photo widths
      const both = ['light', 'ink'].map((c) => div(`scan-mark ${c}`, stroke((w + 2 * ex) / (tall + 2 * ey), seed, c === 'light')));
      for (const m of both) Object.assign(m.style, { left: `${(x - ex) * 100}%`, top: `${(y - ey * photo.ratio) * 100}%`, width: `${(w + 2 * ex) * 100}%`, height: `${(tall + 2 * ey) * photo.ratio * 100}%`, transform: `rotate(${turn}deg)` });
      photo.paper.append(...both);
      return both.map((m) => m.firstChild);
    }
    // The marked line itself, cut out of the photo, straight, as high as the text in the field.
    function strip(place, input) {
      const [x, y, w, h, turn = 0] = place, r = box(input), css = getComputedStyle(input), pad = parseFloat(css.paddingLeft) + 1, room = r.width - 2 * pad;
      const p = box(photo.paper), W = w * p.width, H = h * p.height * 1.16, high = Math.min(26, room * H / W), wide = high * W / H, q = Math.min(3, devicePixelRatio || 1);
      const c = document.createElement('canvas'), g = c.getContext('2d');
      c.className = 'scan-fly';
      c.width = Math.ceil(wide * q); c.height = Math.ceil(high * q);
      c.style.width = `${wide}px`; c.style.height = `${high}px`;
      const k = c.width / (w * photo.src.width);
      g.imageSmoothingQuality = 'high';
      g.translate(c.width / 2, c.height / 2); g.scale(k, k); g.rotate(-turn * Math.PI / 180);
      g.drawImage(photo.src, -(x + w / 2) * photo.src.width, -(y + h / 2) * photo.src.height);
      g.resetTransform();
      for (const [mode, ink] of [['color-dodge', '#2b2b2b'], ['multiply', '#ffec4a']]) { g.globalCompositeOperation = mode; g.fillStyle = ink; g.fillRect(0, 0, c.width, c.height); }
      const at = (cx, cy, a, s) => `translate(${cx - wide / 2}px, ${cy - high / 2}px) rotate(${a}deg) scale(${s})`;
      return { node: c, from: at(p.left + (x + w / 2) * p.width, p.top + (y + h / 2) * p.height, turn, W / wide), to: at(r.left + pad + wide / 2, r.top + r.height / 2, 0, 1) };
    }
    const landed = (f) => f.classList.remove('arriving');

    // fields: [key, input] in the order of the form. Answers false when the form was left meanwhile.
    async function play(places, fields) {
      if (!large) return { ok: true };
      const list = fields.filter(([key]) => places && places[key]).map(([key, input], i) => ({ place: places[key], input, field: input.closest('.field'), seed: i + 1 }));
      const ink = [...list].sort((a, b) => a.place[1] - b.place[1]), back = { y: window.scrollY };
      const r = box(photo.paper), seen = Math.min(r.bottom, floor()) - Math.max(r.top, 0) > r.height * .7;
      if (!list.length || calm.matches || elsewhere() || !seen) { ink.forEach((l) => mark(l.place, l.seed)); return { ok: true, back: elsewhere() ? null : back }; }
      const me = show = { off: false, gone: false, stop: null };
      const stopped = new Promise((ok) => { me.stop = () => { if (!me.off) { me.off = true; ok(); } }; });
      let y = window.scrollY;
      const scrolled = () => { if (Math.abs(window.scrollY - y) > 2) me.stop(); };
      const acts = ['pointerdown', 'touchstart', 'wheel', 'keydown', 'click', 'focusin', 'resize'];
      for (const e of acts) window.addEventListener(e, me.stop, { capture: true, passive: true });
      window.addEventListener('scroll', scrolled, { passive: true });
      document.addEventListener('visibilitychange', me.stop);
      const step = async (p) => { await Promise.race([p, stopped]); return !me.off; };
      const flying = [], marks = new Map();
      list.forEach((l) => l.field.classList.add('arriving'));

      const inBand = (f) => { const b = box(f), t = box(card); return b.top >= t.bottom - 2 && b.bottom <= floor() + 6; };
      // Bring a field in view under the photo, which stays at the top of the screen.
      const bring = (f) => {
        const h = box(card).height;
        if (floor() - STUCK - h < box(f).height) return Promise.resolve();
        return glide(() => { window.scrollBy(0, box(f).top - (STUCK + h + 10)); y = window.scrollY; }, 560);
      };
      (async () => {
        if (!await step(wait(120))) return;
        for (const l of ink) {
          const m = mark(l.place, l.seed);
          marks.set(l, m);
          const drawn = m.map((n) => run(n, [{ clipPath: 'inset(-10% 100% -10% -2%)' }, { clipPath: 'inset(-10% -2% -10% -2%)' }], 330, 'cubic-bezier(.4,0,.3,1)').finished);
          if (!await step(Promise.all(drawn).catch(() => {}))) return;
          if (!await step(wait(70))) return;
        }
        if (!await step(wait(160))) return;
        let flight = Promise.resolve();
        for (const l of list) {
          if (!inBand(l.field)) {
            if (!await step(flight)) return;
            if (!await step(bring(l.field))) return;
            if (!inBand(l.field)) { landed(l.field); continue; }
          }
          const s = strip(l.place, l.input);
          document.body.append(s.node);
          flying.push(s.node);
          flight = run(s.node, [{ transform: s.from }, { transform: s.to }], 640, MOVE, { fill: 'both' }).finished.catch(() => {}).then(() => {
            if (me.off) return null;
            landed(l.field);
            // The strip is wiped off from the left and the typed value stands in its place.
            return s.node.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 260, easing: MOVE, fill: 'forwards' }).finished.catch(() => {});
          });
          if (!await step(wait(170))) return;
        }
        if (await step(flight)) await step(wait(260));
      })().catch(() => {}).then(() => { me.done = true; me.stop(); });
      await stopped;

      for (const e of acts) window.removeEventListener(e, me.stop, { capture: true });
      window.removeEventListener('scroll', scrolled);
      document.removeEventListener('visibilitychange', me.stop);
      flying.forEach((n) => n.remove());
      list.forEach((l) => landed(l.field));
      show = null;
      if (me.gone) return { ok: false };
      ink.forEach((l) => { if (!marks.has(l)) mark(l.place, l.seed); });
      return { ok: true, back: me.done ? back : null };
    }

    // The form is being left: nothing may stay behind.
    function leave() {
      if (show) { show.gone = true; show.stop(); }
      moves.forEach((a) => a.cancel());
      closeGap();
      photo = null;
    }

    return { load, slot, begin, open, say, slide, close, play, leave, forget: () => { if (!large) photo = null; } };
  };
})();
