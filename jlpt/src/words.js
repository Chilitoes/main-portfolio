// Japanese text split into words at build time, shown with optional furigana. In practice mode a
// tap on a word opens its dictionary entry: reading, meanings, level, kanji with stroke order, a
// speak button and "Add to review". Answer choices are never word buttons, so a tap on a choice
// only ever picks the answer.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;

  // tokens -> nodes. opts: { tap: level | null, ruby: bool, lockU: bool (the underlined target can't
  // be looked up yet), noRubyU: bool (no furigana on the underlined target), blanks: {n: text} }
  J.text = (tokens, opts = {}) => {
    const frag = document.createDocumentFragment();
    for (const tk of tokens || []) J.append(frag, tokenNode(tk, opts, false));
    return frag;
  };
  function rubyNode(tk) {
    const r = el('ruby');
    for (const part of tk.r) {
      if (part.length === 1) J.append(r, part[0]);
      else J.append(r, part[0], el('rp', { text: '(' }), el('rt', { text: part[1] }), el('rp', { text: ')' }));
    }
    return r;
  }
  function tokenNode(tk, opts, inU) {
    if (tk.u) {
      const u = el('span', { class: 'target' });
      for (const x of tk.u) J.append(u, tokenNode(x, opts, true));
      return u;
    }
    if (tk.b !== undefined) {
      const label = opts.blanks && opts.blanks[tk.b] !== undefined ? opts.blanks[tk.b] : (tk.b === 1 ? '　　' : tk.b);
      return el('span', { class: 'blank' + (opts.blanks && opts.blanks[tk.b] !== undefined ? ' filled' : '') }, String(label));
    }
    if (tk.slot) {
      return el('span', { class: 'slot' + (tk.star ? ' star' : '') }, tk.star ? '★' : '　');
    }
    const showRuby = tk.r && opts.ruby && !(inU && opts.noRubyU);
    const face = showRuby ? rubyNode(tk) : document.createTextNode(tk.s);
    if (!tk.k && !(tk.s || '').trim()) return document.createTextNode(tk.s === ' ' ? ' ' : tk.s);
    // English course text: any English word can be looked up (names without an entry say so).
    const en = J.isEiken(opts.tap);
    const canTap = opts.tap && !(inU && opts.lockU) && (en ? /[A-Za-z]/.test(tk.s) : /[぀-ヿ㐀-鿿]/.test(tk.s));
    if (!canTap) return el('span', { class: 'w' }, face);
    return el('button', { class: 'w tap', type: 'button', 'data-k': tk.k || '', onclick: (e) => (en ? J.showEnWord : J.showWord)(tk, opts.tap, e.currentTarget) }, face);
  }

  // ── The word sheet ──────────────────────────────────────────────────────────

  const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const readingOf = (tk) => (tk.r ? tk.r.map((p) => (p.length > 1 ? p[1] : hira(p[0]))).join('') : '');

  J.showWord = (tk, level, from) => openStack({ kind: 'word', tk }, level, from);
  J.showKanji = (c, level, from) => openStack({ kind: 'kanji', c }, level, from);
  async function openStack(first, level, from) {
    const lex = await J.levelData(level, 'lex');
    const stack = [];
    J.openSheet('w-title', (sheet) => {
      const render = () => {
        const top = stack[stack.length - 1];
        J.replace(sheet, ...(top.kind === 'kanji' ? kanjiPanel(top.c, lex, level, back) : wordPanel(top.tk, lex, level, openKanji)));
        const f = sheet.querySelector('h2');
        if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
      };
      const openKanji = (c) => { stack.push({ kind: 'kanji', c }); render(); };
      const back = () => { if (stack.length < 2) { J.closeSheet(); return; } stack.pop(); render(); };
      stack.push(first);
      render();
    }, { returnFocus: from });
  }

  function levelChip(l) {
    return l ? el('span', { class: 'chip lv' }, l) : el('span', { class: 'chip dim' }, t('notOnLists'));
  }
  function credit() {
    return el('p', { class: 'credit' }, t('dictCredit'), ' ', el('a', { href: '#/credits', text: t('sources') }));
  }
  function wordPanel(tk, lex, level, openKanji) {
    const e = tk.k ? lex.entries[tk.k] : null;
    const head = e ? e.w : tk.s;
    const reading = e ? (e.r || '') : readingOf(tk);
    const out = [];
    out.push(el('div', { class: 'w-head' },
      el('h2', { id: 'w-title', class: 'jp big', lang: 'ja', text: head }),
      reading && el('span', { class: 'jp reading', lang: 'ja', text: reading }),
      el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), onclick: () => J.audio.word(reading || head).then((ok) => { if (ok === false) noVoice(); }) }, J.icon('speak'))));
    if (tk.s !== head) out.push(el('p', { class: 'fine' }, t('formInText'), ' ', el('span', { class: 'jp', lang: 'ja', text: tk.s })));
    if (!e) {
      out.push(el('p', { text: t('noEntry') }));
    } else {
      out.push(el('div', { class: 'chips' }, levelChip(e.l), e.p && el('span', { class: 'chip' }, t('pos_' + e.p.replace(/-/g, '')))));
      out.push(el('ol', { class: 'meanings' }, e.m.map((m) => el('li', { text: m }))));
      const kanji = [...new Set([...head].filter((c) => /[㐀-鿿]/.test(c)))];
      if (kanji.length) {
        out.push(el('h3', { text: t('kanjiInWord') }));
        out.push(el('div', { class: 'kanji-row' }, kanji.map((c) => {
          const k = lex.kanji[c] || {};
          return el('button', { class: 'kanji-tile', type: 'button', onclick: () => openKanji(c), 'aria-label': t('strokeOrderOf', { c }) },
            el('span', { class: 'jp kc', lang: 'ja', text: c }),
            el('span', { class: 'km', text: (k.m || []).slice(0, 2).join(', ') || '—' }),
            k.l && el('span', { class: 'chip lv sm' }, k.l));
        })));
      }
      const id = 'w:' + tk.k;
      const has = J.store.card(id) && !J.store.card(id).s.gone;
      const add = el('button', { class: 'btn' + (has ? '' : ' primary'), type: 'button', id: 'add-card', disabled: has, text: has ? t('inReview') : t('addToReview'), onclick: () => {
        J.store.putCard(id, J.srs.fresh(), level);
        add.textContent = t('inReview');
        add.disabled = true;
        add.classList.remove('primary');
        J.toast(t('addedToReview'));
      } });
      out.push(add, J.deckAdd({ front: head, reading: reading && reading !== head ? reading : '', back: e.m.slice(0, 3).join('; ') }, 'ja'));
    }
    out.push(el('button', { class: 'btn quiet', type: 'button', text: t('close'), onclick: J.closeSheet }));
    out.push(credit());
    return out;
  }

  function kanjiPanel(c, lex, level, back) {
    const k = lex.kanji[c] || {};
    const box = el('div', { class: 'strokes' });
    const out = [
      el('div', { class: 'w-head' },
        el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('back'), onclick: back }, J.icon('back')),
        el('h2', { id: 'w-title', class: 'jp big', lang: 'ja', text: c }),
        k.l && el('span', { class: 'chip lv' }, k.l)),
      el('dl', { class: 'kinfo' },
        el('dt', { text: t('meaning') }), el('dd', { text: (k.m || []).join(', ') || '—' }),
        el('dt', { text: t('onReading') }), el('dd', { class: 'jp', lang: 'ja', text: (k.on || []).join('、') || '—' }),
        el('dt', { text: t('kunReading') }), el('dd', { class: 'jp', lang: 'ja', text: (k.kun || []).join('、') || '—' }),
        el('dt', { text: t('strokes') }), el('dd', { text: k.n || '—' })),
      el('h3', { text: t('strokeOrder') }),
      box,
    ];
    drawStrokes(c, box);
    const id = 'k:' + c;
    const has = J.store.card(id) && !J.store.card(id).s.gone;
    const add = el('button', { class: 'btn' + (has ? '' : ' primary'), type: 'button', disabled: has, text: has ? t('inReview') : t('addKanjiToReview'), onclick: () => {
      J.store.putCard(id, J.srs.fresh(), level);
      add.textContent = t('inReview');
      add.disabled = true;
      J.toast(t('addedToReview'));
    } });
    out.push(add, el('button', { class: 'btn quiet', type: 'button', text: t('close'), onclick: J.closeSheet }),
      el('p', { class: 'credit' }, t('kanjiCredit'), ' ', el('a', { href: '#/credits', text: t('sources') })));
    return out;
  }

  // The kanji written with a brush (brush.js) along KanjiVG's strokes: once when it opens, and again on
  // the button. The numbers of the strokes can be laid over it.
  let numbers = matchMedia('(prefers-reduced-motion: reduce)').matches;      // nothing moves then: the numbers show the order
  async function drawStrokes(c, box) {
    const canvas = el('canvas', { 'aria-hidden': 'true' });
    const svg = J.svg('svg', { viewBox: '0 0 109 109', class: 'kvg', role: 'img', 'aria-label': t('strokeOrderOf', { c }) });
    const count = el('p', { class: 'fine', text: '\u00a0' });
    const replay = el('button', { class: 'btn', type: 'button', disabled: true, text: t('replayStrokes') });
    const nums = el('button', { class: 'btn', type: 'button', text: t('strokeNumbers'), onclick: () => { numbers = !numbers; mark(); } });
    const paper = el('div', { class: 'washi' }, canvas, svg);
    const mark = () => { nums.setAttribute('aria-pressed', String(numbers)); paper.classList.toggle('numbered', numbers); };
    mark();
    J.replace(box, paper, count, el('div', { class: 'stroke-btns' }, replay, nums));
    let d;
    try { d = await J.load(`strokes/${c.codePointAt(0).toString(16).padStart(5, '0')}.json`); } catch {
      J.replace(box, el('p', { class: 'fine', text: t('noStrokes') }));
      return;
    }
    if (!box.isConnected) return;      // closed while the strokes were on their way
    const paths = d.p.map((p) => J.svg('path', { d: p, class: 'stroke' }));
    J.append(svg, ...paths);
    d.n.forEach(([x, y], i) => { const n = J.svg('text', { x, y, class: 'num' }); n.textContent = String(i + 1); J.append(svg, n); });
    count.textContent = t('strokeCount', { n: paths.length });
    const brush = J.brush(canvas, paths);
    replay.disabled = false;
    replay.onclick = () => brush.play();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) brush.show(); else brush.play(300);
  }

  function noVoice() { J.toast(t('noVoiceShort')); }

  // ── The English word sheet (English course) ─────────────────────────────────
  // The headword, its sound (IPA from CMUdict; never katakana), part of speech, Japanese meanings (JMdict,
  // the team's own, or EJDict marked as such), a 和製英語 warning where one applies, and "Add to review".

  // running -> run, studied -> study, boxes -> box: a few English endings, for words the build had no key for.
  function enKey(s, entries) {
    const w = s.toLowerCase().replace(/’/g, "'");
    if (entries[w]) return w;
    const tries = [['ies', 'y'], ['ied', 'y'], ['es', ''], ['s', ''], ['ed', 'e'], ['ed', ''], ['ing', 'e'], ['ing', '']];
    for (const [suf, rep] of tries) {
      if (!w.endsWith(suf) || w.length <= suf.length + 2) continue;
      const stem = w.slice(0, -suf.length) + rep;
      if (entries[stem]) return stem;
      if (stem.length > 2 && stem.at(-1) === stem.at(-2) && entries[stem.slice(0, -1)]) return stem.slice(0, -1);
    }
    return null;
  }
  J.enKey = enKey;
  J.showEnWord = async (tk, level, from) => {
    const lex = await J.levelData(level, 'lex');
    J.openSheet('w-title', (sheet) => J.append(sheet, ...enWordPanel(tk, lex.entries, level)), { returnFocus: from });
  };
  J.enWordPanel = enWordPanel;
  function enWordPanel(tk, entries, level, extra = []) {
    const key = (tk.k && entries[tk.k] ? tk.k : null) || enKey(tk.s, entries);
    const e = key ? entries[key] : null;
    const head = e ? e.w : tk.s;
    const out = [el('div', { class: 'w-head' },
      el('h2', { id: 'w-title', class: 'en big', lang: 'en', text: head }),
      e && e.ipa && el('span', { class: 'ipa reading', text: `/${e.ipa}/` }),
      el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), onclick: () => J.audio.word(head).then((ok) => { if (ok === false) noVoice(); }) }, J.icon('speak')))];
    if (tk.s.toLowerCase() !== head.toLowerCase()) out.push(el('p', { class: 'fine' }, t('formInText'), ' ', el('span', { lang: 'en', text: tk.s })));
    if (!e || !e.m.length) {
      out.push(el('p', { text: t('noEntry') }));
    } else {
      out.push(el('div', { class: 'chips' }, e.l ? el('span', { class: 'chip lv' }, J.lvName(e.l)) : el('span', { class: 'chip dim' }, t('notOnLists')),
        e.p && el('span', { class: 'chip' }, t('epos_' + e.p))));
      out.push(el('ol', { class: 'meanings', lang: 'ja' }, e.m.map((m) => el('li', { text: m }))));
      if (e.src === 'ej') out.push(el('p', { class: 'fine src', text: t('fromEjdict') }));
      if (e.wa) out.push(el('div', { class: 'card note wasei', role: 'note' }, el('b', { text: t('waseiWarn') }), el('p', { lang: 'ja', text: e.wa })));
      out.push(...extra);
      const id = 'e:' + key;
      const has = J.store.card(id) && !J.store.card(id).s.gone;
      const add = el('button', { class: 'btn' + (has ? '' : ' primary'), type: 'button', id: 'add-card', disabled: has, text: has ? t('inReview') : t('addToReview'), onclick: () => {
        J.store.putCard(id, J.srs.fresh(), level);
        add.textContent = t('inReview');
        add.disabled = true;
        add.classList.remove('primary');
        J.toast(t('addedToReview'));
      } });
      out.push(add, J.deckAdd({ front: head, reading: e.ipa ? `/${e.ipa}/` : '', back: e.m.slice(0, 3).join('、'), notes: e.wa || '' }, 'en'));
    }
    out.push(el('button', { class: 'btn quiet', type: 'button', text: t('close'), onclick: J.closeSheet }));
    out.push(el('p', { class: 'credit' }, t('dictCreditE'), ' ', el('a', { href: '#/credits', text: t('sources') })));
    return out;
  }
})();
