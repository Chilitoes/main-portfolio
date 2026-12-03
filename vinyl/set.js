/*
 * Tonight's set: picks three records from a crate that go together (shared genre / style / decade,
 * different artists), skipping records from the last few sets. Shuffles through the crate, deals the
 * three out, lets you swap any of them, then "Play the set" shows what's spinning.
 * Recent sets are kept in localStorage under 'crate:sets' so picks don't repeat night after night.
 */
const CrateSet = (() => {
  const RECENT_KEY = 'crate:sets';
  const SIZE = 3;

  const recentSets = () => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    } catch (e) {
      return [];
    }
  };
  function remember(ids) {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify([{ at: Date.now(), ids }, ...recentSets()].slice(0, 12)));
    } catch (e) { /* storage disabled */ }
  }

  // How well a record fits with the ones already chosen.
  function fit(r, chosen, recent) {
    let score = Math.random() * 1.5;
    if (recent.has(r.releaseId)) score -= 3;
    for (const c of chosen) {
      score += r.genres.filter((g) => c.genres.includes(g)).length * 2;
      score += r.styles.filter((s) => c.styles.includes(s)).length * 3;
      if (r.year && c.year && Math.floor(r.year / 10) === Math.floor(c.year / 10)) score += 1;
      if (r.artist === c.artist) score -= 4;
    }
    return score;
  }

  function pickSet(records, keep = []) {
    const recent = new Set(recentSets().slice(0, 3).flatMap((s) => s.ids));
    const chosen = [...keep];
    if (!chosen.length) {
      const fresh = records.filter((r) => !recent.has(r.releaseId));
      const from = fresh.length ? fresh : records;
      chosen.push(from[Math.floor(Math.random() * from.length)]);
    }
    while (chosen.length < Math.min(SIZE, records.length)) {
      const left = records.filter((r) => !chosen.includes(r));
      left.sort((a, b) => fit(b, chosen, recent) - fit(a, chosen, recent));
      chosen.push(left[Math.floor(Math.random() * Math.min(2, left.length))]);
    }
    return chosen;
  }

  const hourLabel = () => {
    const h = new Date().getHours();
    return `${((h + 11) % 12) + 1}${h < 12 ? 'am' : 'pm'}`;
  };
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function open(records, { art, esc, onDetails }) {
    const pool = records.filter((r) => r.hdCover || r.cover || r.thumb);
    if (!pool.length) return;
    let set = pickSet(pool);
    const coverOf = (r) => r.hdCover || r.cover || r.thumb;

    const overlay = document.createElement('div');
    overlay.className = 'set-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', "Tonight's set");
    overlay.innerHTML = `<button class="set-x" aria-label="Close">×</button><div class="set-body"></div>`;
    document.body.appendChild(overlay);
    const body = overlay.querySelector('.set-body');
    const close = () => {
      overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished.then(() => overlay.remove());
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    overlay.querySelector('.set-x').onclick = close;
    overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });

    // 1. Shuffle: covers flick past in the middle, slowing down, with the artist's name underneath.
    function shuffle() {
      body.innerHTML = `<div class="set-shuffle"><div class="set-flip"></div><div class="set-name"></div></div><p class="set-sub">Digging through your crate…</p>`;
      const flip = body.querySelector('.set-flip'), name = body.querySelector('.set-name');
      const ticks = reduced() ? 1 : 16;
      let n = 0;
      const tick = () => {
        const r = n === ticks - 1 ? set[0] : pool[Math.floor(Math.random() * pool.length)];
        flip.innerHTML = art(coverOf(r), r.title);
        name.textContent = r.artist;
        flip.animate([{ transform: `rotateY(-35deg) translateX(30px) scale(.94)`, opacity: 0.5 }, { transform: 'none', opacity: 1 }],
          { duration: 90 + n * 14, easing: 'cubic-bezier(.16,1,.3,1)' });
        n += 1;
        if (n < ticks) setTimeout(tick, 60 + n * n * 1.6);
        else setTimeout(deal, reduced() ? 0 : 520);
      };
      tick();
    }

    // 2. The set: three cards dealt out, each can be swapped.
    function deal() {
      body.innerHTML = `
        <div class="set-head"><div class="eyebrow">Your ${hourLabel()} selection</div><p class="set-sub">${set.length} records from your crate that go together</p></div>
        <div class="set-cards">${set.map((r, i) => card(r, i)).join('')}</div>
        <div class="set-actions"><button class="btn" data-act="again">Shuffle again</button><button class="btn primary" data-act="play">▶ Play the set</button></div>`;
      body.querySelectorAll('.set-card').forEach((el, i) => {
        el.animate([{ transform: 'translateY(40px) scale(.85) rotate(-4deg)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: reduced() ? 1 : 620, delay: reduced() ? 0 : i * 110, easing: 'cubic-bezier(.22,1.28,.36,1)', fill: 'backwards' });
      });
      body.querySelectorAll('[data-change]').forEach((b) => (b.onclick = () => change(Number(b.dataset.change))));
      body.querySelectorAll('.set-card .cv').forEach((c) => (c.onclick = () => { close(); onDetails(set[Number(c.closest('.set-card').dataset.i)]); }));
      body.querySelector('[data-act="again"]').onclick = () => { set = pickSet(pool); shuffle(); };
      body.querySelector('[data-act="play"]').onclick = play;
    }
    const card = (r, i) => `
      <div class="set-card" data-i="${i}">
        <button class="cv" title="Open ${esc(r.title)}">${art(coverOf(r), r.title)}</button>
        <div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div>
        <button class="set-change" data-change="${i}">↻ Change</button>
      </div>`;

    // Swap one card for another record that fits with the other two; the card flips over to show it.
    function change(i) {
      const others = set.filter((_, j) => j !== i);
      const options = pool.filter((r) => !set.includes(r));
      if (!options.length) return;
      const recent = new Set(recentSets().slice(0, 3).flatMap((s) => s.ids));
      options.sort((a, b) => fit(b, others, recent) - fit(a, others, recent));
      set[i] = options[Math.floor(Math.random() * Math.min(3, options.length))];
      const el = body.querySelector(`.set-card[data-i="${i}"]`);
      el.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(90deg)' }], { duration: reduced() ? 1 : 180, easing: 'ease-in' }).finished.then(() => {
        el.outerHTML = card(set[i], i);
        const fresh = body.querySelector(`.set-card[data-i="${i}"]`);
        fresh.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }], { duration: reduced() ? 1 : 260, easing: 'cubic-bezier(.16,1,.3,1)' });
        fresh.querySelector('[data-change]').onclick = () => change(i);
        fresh.querySelector('.cv').onclick = () => { close(); onDetails(set[i]); };
      });
    }

    // 3. Enjoy your spin: the three sleeves stacked, and the running order.
    function play() {
      remember(set.map((r) => r.releaseId));
      body.innerHTML = `
        <div class="set-spin">
          <div class="set-stack">${set.map((r, i) => `<div class="sl" style="--i:${i}">${art(coverOf(r), r.title)}</div>`).join('')}</div>
          <div>
            <div class="eyebrow">Enjoy your spin</div>
            <ol class="set-list">${set.map((r) => `<li>${art(r.thumb || coverOf(r), '')}<div><div class="t">${esc(r.title)}</div><div class="a">${esc(r.artist)}</div></div></li>`).join('')}</ol>
            <button class="btn primary" data-act="done">Done</button>
          </div>
        </div>`;
      body.querySelectorAll('.set-stack .sl').forEach((el, i) => {
        el.animate([{ transform: 'translateY(60px) rotate(0deg)', opacity: 0 }, { opacity: 1 }],
          { duration: reduced() ? 1 : 560, delay: reduced() ? 0 : i * 120, easing: 'cubic-bezier(.22,1.28,.36,1)', fill: 'backwards' });
      });
      body.querySelector('[data-act="done"]').onclick = close;
    }

    shuffle();
  }

  return { open };
})();
