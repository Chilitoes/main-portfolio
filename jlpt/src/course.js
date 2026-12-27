// The English course (英検 side): levels of units, each unit five short sessions (words, grammar,
// read and listen, listen and type, write) and a unit check; the level check on first start; the
// tap-to-order and listen-and-type questions; and the mistake list that feeds the review queue.
// Progress is in synced settings: pathUE5, pathUE4, pathUE3 hold a set of done parts per unit
// (store.js joins two copies part by part, so a unit's progress never goes back).
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;

  // ── Progress ────────────────────────────────────────────────────────────────
  const PARTS = ['w', 'g', 't', 'd', 'x'];            // words, grammar, text, dictation, writing
  const BIT = { w: 1, g: 2, t: 4, d: 8, x: 16 };
  const PASSED = 32;
  const CHECK_SIZE = 12;
  const PASS_SHARE = 0.8;
  const bitsOf = (lv, i) => S.unitsOf(S.pref('pathU' + lv))[i] || 0;
  function addBits(lv, i, bits) {
    const units = S.unitsOf(S.pref('pathU' + lv));
    while (units.length <= i) units.push(0);
    units[i] |= bits;
    S.setPref('pathU' + lv, S.packUnits(units));
  }
  J.unitBits = bitsOf;

  const courseCache = {};
  J.course = (lv) => {
    if (!courseCache[lv]) courseCache[lv] = J.levelData(lv, 'course').catch((e) => { delete courseCache[lv]; throw e; });
    return courseCache[lv];
  };
  // Every unit of every level, in course order (5級 first).
  async function allUnits() {
    const out = [];
    for (const lv of J.E_LEVELS.filter((l) => J.READY_E.includes(l))) {
      const c = await J.course(lv).catch(() => ({ units: [] }));
      c.units.forEach((u, i) => out.push({ lv, i, u, g: out.length }));
    }
    return out;
  }
  // Old path (lessons by question type, before units): a learner part way along keeps that share of the
  // level's units open (not passed), so nobody is sent back to the start.
  const OLD_TOTAL = { E5: 35, E4: 40, E3: 40 };
  function openedOf(lv, n) {
    const old = Number(S.pref('path' + lv)) || 0;
    const migrated = old ? Math.ceil((Math.min(old, OLD_TOTAL[lv]) / OLD_TOTAL[lv]) * n) : 0;
    return Math.max(Number(S.pref('pathO' + lv)) || 0, migrated);
  }
  // A unit is open when it is the first one, follows a passed unit (anywhere earlier in the course), has
  // progress of its own, was opened by the old path, or is the first unit of the learner's level.
  function states(list) {
    let maxPassed = -1;
    for (const x of list) if (bitsOf(x.lv, x.i) & PASSED) maxPassed = x.g;
    const counts = {};
    for (const x of list) counts[x.lv] = (counts[x.lv] || 0) + 1;
    return list.map((x) => {
      const bits = bitsOf(x.lv, x.i);
      const open = x.g === 0 || x.g <= maxPassed + 1 || bits > 0 || x.i < openedOf(x.lv, counts[x.lv]) || (x.lv === S.level() && x.i === 0);
      const done = PARTS.filter((p) => bits & BIT[p]).length;
      return { ...x, bits, open, passed: !!(bits & PASSED), done };
    });
  }
  const nextPart = (st) => PARTS.find((p) => !(st.bits & BIT[p])) || 'check';
  const partHref = (lv, i, p) => (p === 'check' ? `#/ucheck/${lv}/${i}` : `#/session/${lv}/${i}/${p}`);
  // Where "Continue" goes: the first open, unpassed unit from the learner's level on.
  function current(sts) {
    const from = sts.findIndex((x) => x.lv === S.level());
    const after = sts.slice(Math.max(0, from));
    return after.find((x) => x.open && !x.passed) || null;
  }
  J.courseNext = async () => {
    const sts = states(await allUnits());
    const cur = current(sts);
    return cur ? { st: cur, part: nextPart(cur), href: partHref(cur.lv, cur.i, nextPart(cur)) } : null;
  };

  // ── Progress map (the 英検 home) ───────────────────────────────────────────
  J.courseMap = async () => {
    const sts = states(await allUnits());
    const cur = current(sts);
    const node = el('div', { class: 'cmap', id: 'course-map', 'aria-label': t('mapTitle') });
    for (const lv of J.E_LEVELS) {
      const mine = sts.filter((x) => x.lv === lv);
      if (!mine.length) continue;
      const passed = mine.filter((x) => x.passed).length;
      const list = el('ol', { class: 'cmap-units' }, mine.map((x) => {
        const state = x.passed ? 'done' : cur && cur.g === x.g ? 'current' : x.open ? 'open' : 'locked';
        const label = `${t('unitN', { n: x.i + 1 })} ${x.u.gp} · ${t('node_' + state)}`;
        return el('li', {}, el('a', { class: 'cunit ' + state, href: `#/unit/${lv}/${x.i}`, 'aria-label': label, 'data-unit': `${lv}-${x.i}`, 'aria-current': state === 'current' ? 'step' : null },
          el('span', { class: 'cu-mark' }, J.lantern(`${lv}-${x.i}`, x.passed, state === 'locked' ? J.glyph('lock', 16) : String(x.i + 1))),
          el('span', { class: 'cu-main' }, el('b', { lang: 'ja', text: x.u.gp }), el('span', { class: 'fine', lang: 'ja', text: x.u.lead })),
          state === 'locked' ? null : el('span', { class: 'cu-parts', 'aria-hidden': 'true' }, PARTS.map((p) => el('i', { class: x.bits & BIT[p] ? 'on' : '' })))));
      }));
      const here = lv === (cur ? cur.lv : S.level()) || !!J.finished && J.finished.startsWith(lv + '-');
      J.append(node, el('details', { class: 'cmap-level', open: here, 'data-level': lv },
        el('summary', {}, el('b', { text: J.lvName(lv) }), el('span', { class: 'fine', text: t('unitsPassed', { k: passed, n: mine.length }) })),
        list));
    }
    return { node, cur: cur && { st: cur, part: nextPart(cur), href: partHref(cur.lv, cur.i, nextPart(cur)) } };
  };

  // ── Unit page ───────────────────────────────────────────────────────────────
  const partName = (p, u) => t('part_' + p, { gp: u.gp });
  J.views.unit = async (main, lv, ix) => {
    if (!J.isEiken(lv) || !S.eiken()) { J.go('#/home'); return; }
    const sts = states(await allUnits());
    const st = sts.find((x) => x.lv === lv && x.i === Number(ix));
    if (!st) { J.go('#/home'); return; }
    const u = st.u;
    const text = u.text ? (await J.levelData(lv, 'reading')).find((b) => b.id === u.text) : null;
    const sub = { w: t('partSub_w', { n: u.words.length }), g: u.en, t: text ? text.title : '', d: t('partSub_d'), x: t('partSub_x') };
    const rows = PARTS.map((p, k) => {
      const done = !!(st.bits & BIT[p]);
      const inner = [el('span', { class: 'pn', 'aria-hidden': 'true' }, done ? J.glyph('check', 18) : String(k + 1)),
        el('span', { class: 'rl-main' }, el('b', { text: partName(p, u) }), el('span', { class: 'fine', lang: p === 'g' || p === 't' ? 'en' : null, text: sub[p] })),
        done ? el('span', { class: 'chip ok', text: t('done') }) : null];
      return st.open ? el('a', { class: 'row-link part', href: partHref(lv, st.i, p), 'data-part': p }, ...inner, J.icon('next'))
        : el('div', { class: 'row-static part locked', 'data-part': p }, ...inner, J.glyph('lock', 18));
    });
    const check = el('a', { class: 'btn ' + (st.open && st.done === PARTS.length && !st.passed ? 'primary' : '') + ' big', id: 'unit-check', href: partHref(lv, st.i, 'check') },
      st.passed ? t('checkAgain') : st.open ? t('unitCheck') : t('testOut'));
    J.append(main, el('div', { class: 'page-head' },
      el('a', { class: 'icon-btn', href: '#/home', 'aria-label': t('back') }, J.icon('back')),
      el('div', {}, el('p', { class: 'unit-no', text: `${J.lvName(lv)} · ${t('unitN', { n: st.i + 1 })}` }), el('h1', { lang: 'ja', text: u.gp }), el('p', { class: 'fine', lang: 'ja', text: u.lead }))),
      el('div', { class: 'narrow stack' },
        st.passed ? el('p', { class: 'card note', id: 'unit-passed', text: t('unitPassedNote') }) : null,
        st.open ? null : el('p', { class: 'card note', id: 'unit-locked', text: t('unitLockedNote') }),
        el('div', { class: 'list parts' }, rows),
        check,
        el('p', { class: 'fine', text: t('checkHow', { n: CHECK_SIZE, p: Math.round(PASS_SHARE * 100) }) })));
  };

  // ── Sessions ────────────────────────────────────────────────────────────────
  async function unitCtx(lv, ix) {
    if (!J.isEiken(lv) || !S.eiken()) return null;
    const sts = states(await allUnits());
    const st = sts.find((x) => x.lv === lv && x.i === Number(ix));
    if (!st || !st.open) return null;
    const banks = await J.lessonBanks(lv);
    const byId = itemIndex(banks);
    const pick = (ids, from, n) => (ids || []).slice(from, from + n).map((id) => byId[id]).filter(Boolean);
    return { st, u: st.u, lv, banks, byId, pick };
  }
  function itemIndex(banks) {
    const out = {};
    for (const [q, bank] of Object.entries(banks)) for (const it of bank) out[it.id] = { ...it, qtype: q };
    return out;
  }
  const finishPart = (c, p) => { addBits(c.lv, c.st.i, BIT[p]); };
  const unitHref = (c) => `#/unit/${c.lv}/${c.st.i}`;
  const title = (c, p) => `${t('unitN', { n: c.st.i + 1 })} · ${partName(p, c.u)}`;

  J.views.session = async (main, lv, ix, p) => {
    const c = await unitCtx(lv, ix);
    if (!c || !PARTS.includes(p)) { J.toast(t('lockedHint')); J.go('#/home'); return; }
    return ({ w: wordsSession, g: grammarSession, t: textSession, d: listenSession, x: writeSession })[p](main, c);
  };

  // A screen before the questions (word cards, the grammar point, the text): the lesson's frame without
  // its progress, with one button at the bottom.
  function introFrame(main, c, heading, body, button, onGo) {
    const app = document.getElementById('app');
    app.classList.add('in-lesson');
    J.setFocus(true);
    const quit = el('a', { class: 'icon-btn quit', href: unitHref(c), id: 'quit', 'aria-label': t('back') }, J.glyph('cross', 26));
    const go = el('button', { class: 'btn primary big', type: 'button', id: 'intro-go', text: button, onclick: onGo });
    J.replace(main, el('div', { class: 'lesson intro', id: 'lesson' },
      el('div', { class: 'lesson-top' }, quit, el('p', { class: 'intro-title', text: heading }), el('span', { class: 'fg-space', 'aria-hidden': 'true' })),
      el('div', { class: 'lesson-body' }, body), el('div', { class: 'lesson-foot' }, go)));
    window.scrollTo(0, 0);
    go.focus({ preventScroll: true });
    return go;
  }
  const speakBtn = (text, label) => el('button', { class: 'btn ghost say-btn', type: 'button', 'aria-label': label || t('speak'),
    onclick: () => J.audio.word(text).then((ok) => { if (ok === false) J.toast(t('noVoiceShort')); }) }, J.icon('speak'), label ? ' ' + label : null);

  // (1) Words: a card per word (sound, meaning, example), then a quick check of each, then the unit's
  // word questions. The words join the review cards at the end.
  function wordsSession(main, c) {
    const ws = c.u.words;
    let k = 0;
    const show = () => {
      const w = ws[k];
      const card = el('div', { class: 'card word-card stack', 'data-word': w.k },
        el('p', { class: 'fine', text: t('wordOf', { i: k + 1, n: ws.length }) }),
        el('div', { class: 'wc-head' }, el('h2', { class: 'en wc-word', lang: 'en', text: w.w }), speakBtn(w.w)),
        w.ipa ? el('p', { class: 'ipa', text: `/${w.ipa}/` }) : null,
        el('p', { class: 'chips' }, el('span', { class: 'chip', text: t('epos_' + w.p) })),
        el('p', { class: 'big-note wc-mean', lang: 'ja', text: w.m.join('、') }),
        el('div', { class: 'example' }, el('p', { class: 'en', lang: 'en' }, J.text(w.ex.tk, { tap: c.lv }), ' ', speakBtn(w.ex.tk.map((x) => x.s || '').join(''), null)),
          el('p', { class: 'fine', lang: 'ja', text: w.ex.ja })));
      const go = introFrame(main, c, title(c, 'w'), card, k < ws.length - 1 ? t('nextWord') : t('toQuestions'), () => {
        if (k < ws.length - 1) { k++; show(); } else quiz();
      });
      go.dataset.k = String(k);
    };
    const quiz = () => {
      const items = [...J.shuffle(meaningItems(c)).slice(0, 6), ...c.pick(c.u.vocab, 0, 4)];
      // Count words that weren't in review before this quiz: a wrong answer during it already makes the card.
      const had = new Set(ws.filter((w) => S.card(w.card) && !S.card(w.card).s.gone).map((w) => w.card));
      J.playLesson(main, {
        level: c.lv, items, title: title(c, 'w'), doneHref: unitHref(c),
        onFinish: () => {
          let n = 0;
          for (const w of ws) {
            if (!S.card(w.card) || S.card(w.card).s.gone) S.putCard(w.card, J.srs.fresh(), c.lv);
            if (!had.has(w.card)) n++;
          }
          finishPart(c, 'w');
          return n ? t('wordsAdded', { n }) : null;
        },
      });
    };
    show();
  }
  // "What does this word mean?": the word, four Japanese meanings. Wrong ones are other words of the same
  // part of speech, from this unit first.
  function meaningItems(c) {
    const ws = c.u.words;
    return ws.map((w, k) => {
      const same = ws.filter((x) => x !== w && x.p === w.p);
      const rest = ws.filter((x) => x !== w && x.p !== w.p);
      const wrong = [...J.shuffle(same, k + 3), ...J.shuffle(rest, k + 5)].slice(0, 3).map((x) => x.m.slice(0, 2).join('、'));
      const right = w.m.slice(0, 2).join('、');
      const ch = J.shuffle([right, ...wrong], k + 11);
      return { id: `${c.u.id}-m-${w.k}`, type: 'emean', w: w.w, k: w.k, ch, a: ch.indexOf(right), chJa: true,
        tm: [w.w, w.ipa, w.m.join('、')], full: w.ex.tk, ja: w.ex.ja };
    });
  }

  // (2) Grammar: the point explained in Japanese with examples, then gap and word-order questions.
  function grammarSession(main, c) {
    const u = c.u;
    const body = el('div', { class: 'card stack grammar-card' },
      el('h2', { lang: 'ja', text: u.gp }), el('p', { class: 'fine', lang: 'en', text: u.en }),
      ...u.explain.map((p) => el('p', { lang: 'ja', text: p })),
      el('h3', { text: t('examples') }),
      ...u.ex.map((x) => el('div', { class: 'example' }, el('p', { class: 'en', lang: 'en' }, J.text(x.tk, { tap: c.lv }), ' ',
        speakBtn(x.tk.map((y) => y.s || '').join(''))), el('p', { class: 'fine', lang: 'ja', text: x.ja }))));
    introFrame(main, c, title(c, 'g'), body, t('toQuestions'), () => {
      J.playLesson(main, { level: c.lv, items: [...c.pick(u.gram, 0, 6), ...c.pick(u.order, 0, 3)], title: title(c, 'g'), doneHref: unitHref(c),
        onFinish: () => { finishPart(c, 'g'); } });
    });
  }

  // (3) Read and listen: the text (read aloud on request), then its questions and short conversations.
  async function textSession(main, c) {
    const block = c.u.text ? (await J.levelData(c.lv, 'reading')).find((b) => b.id === c.u.text) : null;
    const qs = block ? block.qs.map((q) => ({ ...q, block, qtype: 'eread' })) : [];
    const items = [...qs, ...c.pick(c.u.conv, 0, 3)];
    if (!block) { J.playLesson(main, { level: c.lv, items, title: title(c, 't'), doneHref: unitHref(c), onFinish: () => { finishPart(c, 't'); } }); return; }
    const body = el('div', { class: 'card lesson-passage stack' }, J.passagePlay(block), J.passageNode(block, { practice: true, level: c.lv }),
      el('details', { class: 'ja-box' }, el('summary', { text: t('inJapanese') }), el('p', { lang: 'ja', text: block.ja })));
    introFrame(main, c, title(c, 't'), body, t('toQuestions'), () => {
      J.playLesson(main, { level: c.lv, items, title: title(c, 't'), doneHref: unitHref(c), onFinish: () => { finishPart(c, 't'); } });
    });
  }
  // A play button for an English passage: reads the whole text (not the title) once.
  J.passagePlay = (block) => {
    const status = el('span', { class: 'fine', role: 'status' });
    const btn = el('button', { class: 'btn ghost say-btn', type: 'button', id: 'play-text', onclick: async () => {
      if (J.audio.speaking()) { J.audio.stop(); return; }
      status.textContent = t('playing');
      // An email's From / To / Subject lines aren't read out.
      const lines = block.text.map((l) => l.map((x) => x.s || '').join('')).filter((l) => l.trim() && !/^(From|To|Subject|Date):/i.test(l.trim()));
      const ok = await J.audio.play(lines.map((l) => ({ t: l, sp: 'N', pause: 250 })));
      status.textContent = ok === false && !(await J.audio.ready()) ? t('noVoiceShort') : '';
    } }, J.icon('speak'), ' ', t('readAloud'));
    return el('p', { class: 'row-between' }, btn, status);
  };

  // (4) Listen and type: sentences from the unit's text, then listening questions.
  function listenSession(main, c) {
    const items = [...c.pick(c.u.dict, 0, 3), ...c.pick(c.u.listen, 0, 2)];
    J.playLesson(main, { level: c.lv, items, title: title(c, 'd'), doneHref: unitHref(c), onFinish: () => { finishPart(c, 'd'); } });
  }

  // (5) Write: a few sentences with the unit's grammar, then the model answer and a checklist. The app
  // doesn't mark it: the learner ticks what their answer does.
  function writeSession(main, c) {
    const w = c.u.write;
    if (!w) { finishPart(c, 'x'); J.go(unitHref(c)); return; }
    const box = el('textarea', { class: 'write-box', id: 'write-box', rows: 5, lang: 'en', spellcheck: 'false', autocapitalize: 'sentences', autocomplete: 'off', 'aria-label': t('yourAnswer') });
    const count = el('span', { class: 'fine', 'aria-live': 'polite' });
    const key = `jlpt_write_${S.key}_${c.u.id}`;      // per account: see dropDrafts in account.js
    try { box.value = sessionStorage.getItem(key) || ''; } catch {}
    const wc = () => { count.textContent = t('wordCount', { n: (box.value.match(/[A-Za-z0-9'’-]+/g) || []).length }); };
    box.addEventListener('input', () => { wc(); try { sessionStorage.setItem(key, box.value); } catch {} });
    wc();
    const after = el('div', { class: 'stack', id: 'write-after', hidden: true });
    const body = el('div', { class: 'stack' },
      el('div', { class: 'card stack' }, el('p', { lang: 'ja', text: w.ja }), w.prompt.length ? el('div', { class: 'passage en', lang: 'en' }, w.prompt.map((l) => el('p', {}, J.text(l, { tap: c.lv })))) : null),
      box, count, after);
    const go = introFrame(main, c, title(c, 'x'), body, t('compareModel'), () => {
      if (after.hidden) {
        const ticks = w.points.map((p, k) => el('label', { class: 'tick' }, el('input', { type: 'checkbox', 'data-k': k }), el('span', { lang: 'ja', text: p })));
        J.replace(after, el('h3', { text: t('modelAnswer') }),
          el('div', { class: 'card passage en model', lang: 'en' }, w.model.split('\n').map((l) => el('p', { text: l })), speakBtn(w.model.replace(/\n/g, ' '))),
          el('h3', { text: t('checkPoints') }), el('p', { class: 'fine', text: t('writeTick') }), el('div', { class: 'ticks stack' }, ticks));
        after.hidden = false;
        box.readOnly = true;
        go.textContent = t('finishWriting');
        go.focus({ preventScroll: true });
        finishPart(c, 'x');
        after.querySelector('h3').scrollIntoView({ block: 'start', behavior: 'smooth' });
        return;
      }
      try { sessionStorage.removeItem(key); } catch {}
      document.getElementById('app').classList.remove('in-lesson');
      J.go(unitHref(c));
    });
  }

  // ── Unit check (and testing out of a unit) ──────────────────────────────────
  // Twelve questions from the unit, mostly ones the sessions didn't use; 80% passes and opens the next unit.
  J.views.ucheck = async (main, lv, ix) => {
    if (!J.isEiken(lv) || !S.eiken()) { J.go('#/home'); return; }
    const sts = states(await allUnits());
    const st = sts.find((x) => x.lv === lv && x.i === Number(ix));
    if (!st) { J.go('#/home'); return; }
    const banks = await J.lessonBanks(lv);
    const byId = itemIndex(banks);
    const u = st.u;
    const take = (ids, from, n) => (ids || []).slice(from).concat((ids || []).slice(0, from)).map((id) => byId[id]).filter(Boolean).slice(0, n);
    let items = [...take(u.vocab, 4, 3), ...take(u.gram, 6, 4), ...take(u.conv, 3, 2), ...take(u.order, 3, 1), ...take(u.listen, 2, 2)];
    if (items.length < CHECK_SIZE) {
      const have = new Set(items.map((x) => x.id));
      const more = [...u.gram, ...u.vocab, ...u.conv].map((id) => byId[id]).filter((x) => x && !have.has(x.id));
      items = items.concat(more.slice(0, CHECK_SIZE - items.length));
    }
    items = J.shuffle(items);
    const list = sts.filter((x) => x.lv === lv);
    J.playLesson(main, {
      level: lv, items, title: `${t('unitN', { n: st.i + 1 })} · ${t('unitCheck')}`, doneHref: `#/unit/${lv}/${st.i}`,
      doneTitle: (r, n) => (n && r / n >= PASS_SHARE ? t('checkPassed') : t('checkNotYet')),
      onFinish: (r, n) => {
        const pct = n ? Math.round((100 * r) / n) : 0;
        if (!n || r / n < PASS_SHARE) return t('checkFailNote', { p: pct, need: Math.round(PASS_SHARE * 100) });
        if (!(bitsOf(lv, st.i) & PASSED)) J.finished = `${lv}-${st.i}`;      // its lantern on the map is lit once
        addBits(lv, st.i, PASSED);
        // The last unit of a level moves the learner on to the next level.
        if (st.i === list.length - 1) {
          const next = J.E_LEVELS[J.E_LEVELS.indexOf(lv) + 1];
          if (next && J.READY_E.includes(next) && S.level() === lv) S.setLevel(next);
          return t(next && J.READY_E.includes(next) ? 'levelDoneNote' : 'lastLevelNote', { lv: J.lvName(lv) });
        }
        return t('checkPassNote', { p: pct });
      },
    });
  };

  // ── Level check (first start, and from マイページ) ──────────────────────────
  // One question per unit, 5級 first. A level with fewer than 60% right ends the check there. The learner
  // starts at the first unit they missed; every unit before it counts as passed.
  J.views.echeck = async (main) => {
    if (!S.eiken()) { J.go('#/start'); return; }
    const data = await J.load('echeck.json');
    const sts = states(await allUnits());
    const byLv = {};
    // Only questions for units this version has (a level without units is left out).
    for (const it of data.items) if (sts.some((x) => x.lv === it.lv && x.i === it.unit)) (byLv[it.lv] = byLv[it.lv] || []).push(it);
    const levels = J.E_LEVELS.filter((lv) => byLv[lv] && J.READY_E.includes(lv));
    if (!levels.length) { J.go('#/start'); return; }
    const answers = {};
    let li = 0, k = 0;
    const app = document.getElementById('app');
    app.classList.add('in-lesson');
    J.setFocus(true);
    J.leaveGuard = () => (Object.keys(answers).length ? t('leaveQuiz') : null);
    const total = levels.reduce((a, lv) => a + byLv[lv].length, 0);
    const bar = el('span', { class: 'lprog-fill' });
    const prog = el('div', { class: 'lprog', role: 'progressbar', 'aria-label': t('levelCheck'), 'aria-valuemin': '0', 'aria-valuemax': String(total) }, bar);
    const body = el('div', { class: 'lesson-body' });
    const foot = el('div', { class: 'lesson-foot' });
    const quit = el('a', { class: 'icon-btn quit', href: S.level() ? '#/more' : '#/start', id: 'quit', 'aria-label': t('back') }, J.glyph('cross', 26));
    J.replace(main, el('div', { class: 'lesson', id: 'lesson' }, el('div', { class: 'lesson-top' }, quit, prog, el('span', { class: 'fg-space', 'aria-hidden': 'true' })), body, foot));
    let done = 0;
    const show = () => {
      const lv = levels[li];
      const it = byLv[lv][k];
      bar.style.width = `${Math.round((100 * done) / total)}%`;
      prog.setAttribute('aria-valuenow', String(done));
      let picked = null;
      const next = el('button', { class: 'btn primary big', type: 'button', id: 'check', disabled: true, text: t('nextQ'), onclick: () => answer(picked) });
      const skip = el('button', { class: 'btn quiet', type: 'button', id: 'dont-know', text: t('dontKnow'), onclick: () => answer(null) });
      const choices = J.choicesNode(it, { onPick: (i) => { picked = i; choices.mark(i); next.disabled = false; } });
      choices.classList.add('tiles');
      if (it.ch.every((x) => x.length <= 8)) choices.classList.add('grid2');
      main.querySelector('#lesson').dataset.item = it.id;      // which question is on screen (checks)
      J.replace(body, el('p', { class: 'ask', text: t('checkAsk', { lv: J.lvName(lv) }) }), J.stemNode(it, { practice: false }), choices);
      J.replace(foot, next, skip);
      window.scrollTo(0, 0);
      const f = choices.querySelector('.choice');
      if (f) f.focus({ preventScroll: true });
    };
    let over = false;
    const answer = (picked) => {
      if (over) return;
      const lv = levels[li];
      answers[byLv[lv][k].id] = picked === byLv[lv][k].a;
      done++;
      k++;
      if (k < byLv[lv].length) { show(); return; }
      const r = byLv[lv].filter((x) => answers[x.id]).length;
      if (r / byLv[lv].length < 0.6 || li === levels.length - 1) { result(); return; }
      li++;
      k = 0;
      show();
    };
    const result = () => {
      over = true;
      J.leaveGuard = null;
      app.classList.remove('in-lesson');
      J.setFocus(false);
      // The learner's level is the first one answered with under 80% right (else the last one answered);
      // they start at its first missed unit, and everything before that counts as passed.
      const asked = levels.slice(0, li + 1);
      const pct = (lv) => byLv[lv].filter((x) => answers[x.id]).length / byLv[lv].length;
      const at = asked.find((lv) => pct(lv) < 0.8) || asked[asked.length - 1];
      const unitAt = (lv, i) => sts.find((x) => x.lv === lv && x.i === i);
      const missed = byLv[at].filter((x) => !answers[x.id]).map((x) => unitAt(at, x.unit)).filter(Boolean).sort((a, b) => a.g - b.g);
      const start = missed[0] || null;
      const last = sts.filter((x) => x.lv === at).slice(-1)[0];
      const scores = asked.map((lv) => [lv, byLv[lv].filter((x) => answers[x.id]).length, byLv[lv].length]);
      const apply = () => {
        const upTo = start ? start.g : last.g + 1;
        for (const x of sts) if (x.g < upTo && !x.passed) addBits(x.lv, x.i, PASSED);
        const lvTo = start ? start.lv : last.lv;
        S.setLevel(lvTo);
        J.go(start ? `#/unit/${start.lv}/${start.i}` : '#/home');
      };
      J.replace(main, el('div', { class: 'narrow stack', id: 'echeck-result' },
        el('h1', { tabindex: '-1', text: t('checkResultTitle') }),
        el('div', { class: 'card stack' },
          scores.map(([lv, r, n]) => el('p', {}, el('b', { text: J.lvName(lv) + '：' }), t('rightOf', { r, n }))),
          el('p', { class: 'big-note', id: 'echeck-start' }, start ? t('startAt', { lv: J.lvName(start.lv), n: start.i + 1, gp: start.u.gp }) : t('startAfter', { lv: J.lvName(last.lv) })),
          el('p', { class: 'fine', text: t('checkResultNote') })),
        el('button', { class: 'btn primary big', type: 'button', id: 'echeck-apply', text: t('startHere'), onclick: apply }),
        el('a', { class: 'btn', href: '#/start', id: 'echeck-own', text: t('pickOwn') })));
      window.scrollTo(0, 0);
      main.querySelector('h1').focus({ preventScroll: true });
    };
    show();
  };

  // ── Tap-to-order and listen-and-type questions (played by the lesson player) ─
  // J.customQ(item) returns { node, ready(), grade() -> right, after() -> node | null } or null.
  J.customQ = (item, ctx) => {
    if (item.type === 'eorder' && item.chips) return tapOrder(item, ctx);
    if (item.type === 'edict') return dictation(item, ctx);
    return null;
  };

  // Right when the tiles read as the model answer or as another correct order (item.alt, from the builder).
  // Compared by their words: capitals and the comma on a tile don't count.
  const tileKey = (c) => c.toLowerCase().replace(/,$/, '');
  J.orderRight = (item, placed) => {
    const read = (order) => order.map((i) => tileKey(item.chips[i])).join(' ');
    return [item.ans, ...(item.alt || [])].some((o) => read(o) === read(placed));
  };

  function tapOrder(item, ctx) {
    const placed = [];
    const line = el('div', { class: 'tap-line', id: 'tap-line', 'aria-label': t('yourOrder'), 'aria-live': 'polite' });
    const pool = el('div', { class: 'tap-pool', role: 'group', 'aria-label': t('wordChips') });
    const btns = item.chips.map((c, i) => el('button', { class: 'tap-chip', type: 'button', lang: 'en', 'data-i': i, onclick: () => add(i) }, c));
    J.append(pool, btns);
    let locked = false;
    // "got home," ends the sentence in the other order: no comma before the full stop.
    const tileText = (i, at) => (at === item.chips.length - 1 ? item.chips[i].replace(/,$/, '') : item.chips[i]);
    const draw = () => {
      J.replace(line, placed.map((i, at) => el('button', { class: 'tap-chip in', type: 'button', lang: 'en', 'data-i': i, disabled: locked, onclick: () => remove(i) }, tileText(i, at))),
        placed.length === item.chips.length && item.end ? el('span', { class: 'tap-end', text: item.end }) : null);
      if (!placed.length) J.append(line, el('span', { class: 'fine tap-hint', text: t('tapHint') }));
      btns.forEach((b, i) => { b.disabled = locked || placed.includes(i); b.classList.toggle('used', placed.includes(i)); });
      ctx.onReady(placed.length === item.chips.length);
    };
    const add = (i) => { if (!locked && !placed.includes(i)) { placed.push(i); draw(); } };
    const remove = (i) => { if (!locked) { placed.splice(placed.indexOf(i), 1); draw(); } };
    draw();
    const node = el('div', { class: 'tap-q' }, el('p', { class: 'stem ja-prompt', lang: 'ja', text: item.jq }), line, pool);
    return {
      node,
      grade() {
        locked = true;
        const right = J.orderRight(item, placed);
        draw();
        line.classList.add(right ? 'ok' : 'no');
        return right;
      },
    };
  }

  // Words for comparing: lower case, no punctuation around them, curly apostrophes made straight.
  const wordsOf = (s) => (s.toLowerCase().replace(/[’‘]/g, "'").match(/[a-z0-9]+(?:'[a-z]+)*/g) || []);
  // The longest common subsequence of two word lists: which target words were typed, which typed words are extra.
  function align(target, typed) {
    const m = target.length, n = typed.length;
    const L = [...Array(m + 1)].map(() => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = target[i] === typed[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const hitT = new Array(m).fill(false), hitY = new Array(n).fill(false);
    let i = 0, j = 0;
    while (i < m && j < n) {
      if (target[i] === typed[j]) { hitT[i] = hitY[j] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    return { hitT, hitY };
  }
  J.dictAlign = align;
  J.dictWords = wordsOf;

  function dictation(item, ctx) {
    let slow = false;
    const status = el('p', { class: 'fine', role: 'status' });
    const input = el('textarea', { class: 'write-box dict-box', id: 'dict-input', rows: 2, lang: 'en', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off',
      'aria-label': t('typeWhatYouHear'), oninput: () => ctx.onReady(!!input.value.trim()) });
    let run = 0;                   // the latest play; an earlier one that was cut off leaves the screen alone
    const start = async () => {
      const my = ++run;
      play.classList.add('on');
      status.textContent = t('playing');
      const ok = await J.audio.play([{ t: item.t, sp: 'N' }], { rate: slow ? 0.6 : 0.85 });
      if (my !== run) return;
      play.classList.remove('on');
      status.textContent = ok === false && !(await J.audio.ready()) ? t('noVoiceShort') : '';
    };
    const play = el('button', { class: 'play-btn', type: 'button', id: 'play', 'aria-label': t('play'), onclick: () => {
      if (!J.audio.speaking()) { start(); return; }
      run++;
      J.audio.stop();
      play.classList.remove('on');
      status.textContent = '';
    } }, J.icon('speak', 34));
    // A browser voice can't change speed halfway, so a change while it speaks starts the sentence again.
    const slowBtn = el('button', { class: 'seg', type: 'button', id: 'slow', 'aria-pressed': 'false', text: t('slower'), onclick: () => {
      slow = !slow;
      slowBtn.setAttribute('aria-pressed', String(slow));
      slowBtn.classList.toggle('on', slow);
      if (J.audio.speaking()) start();
    } });
    const box = el('div', { class: 'listen-box dict' }, el('div', { class: 'row2' }, play, slowBtn), status);
    // No English voice: the Japanese meaning and the words, shuffled, take the place of the sound.
    J.audio.ready().then((has) => {
      if (has || !box.isConnected) return;
      J.replace(box, el('div', { class: 'card note', id: 'no-voice' }, el('p', { text: t('noVoiceDict') }), el('p', { lang: 'ja', text: item.ja }),
        el('p', { class: 'en dim', lang: 'en', text: J.shuffle(wordsOf(item.t), item.t.length).join(' · ') })));
    });
    return {
      node: el('div', { class: 'dict-q' }, box, input),
      focus: play,
      grade() {
        input.readOnly = true;
        J.audio.stop();
        const target = item.t.match(/\S+/g) || [];
        const yw = wordsOf(input.value);
        const { hitT, hitY } = align(wordsOf(item.t), yw);
        const right = hitT.every(Boolean) && hitY.every(Boolean);
        // "11:00" is two words (11, 00): it counts as heard when both were typed.
        let at = 0;
        const heard = target.map((w) => { const n = wordsOf(w).length; at += n; return hitT.slice(at - n, at).every(Boolean); });
        const diff = el('div', { class: 'dict-diff', id: 'dict-diff' },
          el('p', {}, el('b', { text: t('dictAnswer') + ' ' }), el('span', { lang: 'en' }, target.map((w, k) => [k ? ' ' : '', el('span', { class: heard[k] ? 'hit' : 'miss', text: w })]))),
          right ? null : el('p', {}, el('b', { text: t('dictYours') + ' ' }), el('span', { lang: 'en' }, yw.length ? yw.map((w, k) => [k ? ' ' : '', el('span', { class: hitY[k] ? 'hit' : 'extra', text: w })]) : t('dictEmpty'))),
          right ? null : el('p', { class: 'fine', text: t('dictLegend') }));
        input.after(diff);
        return right;
      },
    };
  }

  // ── Mistakes: every wrong answer goes to the review cards and the mistake list ─
  // A word question makes (or brings back) the word's card; any other question becomes a card of its own
  // (g:<question id>, shown as the question with its answer). The list itself stays on this device.
  const wordOf = (item) => {
    if (item.type === 'espell') return item.say;
    if (item.type === 'emean') return item.k;
    if ((item.type === 'evocab' || item.type === 'wasei') && Array.isArray(item.full)) {
      const at = item.q.findIndex((x) => x.b !== undefined);
      const tk = item.full[at];
      return tk && tk.k;
    }
    return null;
  };
  J.noteMistake = async (item, lv, q) => {
    if (!J.isEiken(lv) || !item || !item.id) return;
    const s = S.slot;
    s.mistakes = S.keepMistakes({ ...s.mistakes, [item.id]: { t: Date.now(), lv, q } });
    S.save();
    let id = null;
    const w = wordOf(item);
    if (w) {
      const lex = await J.levelData(lv, 'lex').catch(() => null);
      if (S.slot !== s) return;      // signed in or out meanwhile: the card isn't this learner's
      if (lex && lex.entries[w]) id = 'e:' + w;
    }
    if (!id && item.type !== 'emean' && item.type !== 'espell') id = 'g:' + item.id;
    if (!id || id.length > 42) return;
    const c = S.card(id);
    if (c && !c.s.gone) { if (c.s.st >= 2) S.putCard(id, J.srs.rate(c.s, 1), c.lv); }
    else S.putCard(id, J.srs.fresh(), lv);
  };
  // Answered right later: off the list (its card stays in review).
  J.clearMistake = (id) => {
    const m = S.slot.mistakes;
    if (m && m[id]) { delete m[id]; S.save(); }
  };

  // Any question of a level by id (drills, listening, reading questions with their passage, mocks).
  // null when there is none, also for a level this version doesn't have.
  J.findItem = async (lv, id) => {
    if (!J.READY_E.includes(lv)) return null;
    // Word-meaning questions are made from the unit's words, not stored in a bank.
    const wm = /^(.+)-m-/.exec(id);
    if (wm) {
      const u = (await J.course(lv)).units.find((x) => x.id === wm[1]);
      const it = u && meaningItems({ u }).find((x) => x.id === id);
      return it ? { ...it, qtype: 'emean' } : null;
    }
    const banks = await J.lessonBanks(lv);
    for (const [q, bank] of Object.entries(banks)) { const it = bank.find((x) => x.id === id); if (it) return { ...it, qtype: q }; }
    const mocks = await J.levelData(lv, 'mocks').catch(() => []);
    for (const m of mocks) for (const sec of m.sections) for (const p of sec.parts) for (const it of p.items) {
      if (it.id === id) return { ...it, qtype: it.type };
      for (const q of it.qs || []) if (q.id === id) return { ...q, block: it, qtype: it.type };
    }
    return null;
  };
  const plain = (tks) => (tks || []).map((x) => (x.b !== undefined ? '(　　)' : x.s || '')).join('');
  // A question card's two sides (views.js cardFace, kind g at an English level).
  J.questionFace = async (lv, id) => {
    const it = await J.findItem(lv, id);
    if (!it) return null;
    const kind = t('cardMistake');
    const answer = Array.isArray(it.ch) && it.a !== undefined ? it.ch[it.a] : '';
    const ans = typeof answer === 'string' ? answer : plain(answer);
    if (it.type === 'edict') return { front: t('type_edict'), sub: '', play: it.t, reading: '', back: it.t, note: it.ja, kind, en: true };
    if (it.type === 'eorder') return { front: it.jq, sub: (it.chips || []).join(' / '), reading: '', back: plain(it.full), note: it.jx || '', kind, en: false, frontJa: true };
    if (J.LISTEN_TYPES.includes(it.type) || it.type === 'elpair') {
      return { front: it.qt || t('type_' + it.type), sub: (it.ch || []).join(' / '), play: J.listenParts(it), reading: '', back: ans, note: it.ja || '', kind, en: true };
    }
    if (it.block) return { front: plain(it.q), sub: it.ch.join(' / '), reading: '', back: ans, note: it.jx || '', kind, en: true };
    const front = it.conv ? it.q.map(plain).join('\n') : plain(it.q);
    return { front, sub: (it.ch || []).map((x) => (typeof x === 'string' ? x : plain(x))).join(' / '), reading: '', back: it.full ? plain(it.full) : ans,
      note: [it.ja, it.jx].filter(Boolean).join('\n'), kind, en: true };
  };

  // The mistake list: newest first, with a button to try them again as a lesson.
  J.views.mistakes = async (main) => {
    if (!S.level()) { J.go('#/start'); return; }
    const all = Object.entries(S.keepMistakes(S.slot.mistakes));
    const head = el('div', { class: 'page-head' }, el('a', { class: 'icon-btn', href: '#/decks', 'aria-label': t('back') }, J.icon('back')),
      el('div', {}, el('h1', { text: t('mistakesTitle') }), el('p', { class: 'fine', text: t('mistakesLede') })));
    if (!S.eiken()) { J.append(main, head, el('p', { class: 'card', text: t('mistakesEikenOnly') })); return; }
    // Questions since taken out of the course don't count and don't take a place in the list.
    const live = (await Promise.all(all.map(([id, m]) => J.findItem(m.lv, id).then((it) => it && { it, m })))).filter(Boolean);
    const items = live.slice(0, 60);
    if (!items.length) { J.append(main, head, el('div', { class: 'narrow stack' }, el('p', { class: 'card note', id: 'no-mistakes', text: t('noMistakes') }))); return; }
    // A retry is one level's mistakes (the learner's level first), newest first, ten at most.
    const lvRetry = items.some((x) => x.m.lv === S.level()) ? S.level() : items[0].m.lv;
    const retryItems = items.filter((x) => x.m.lv === lvRetry).slice(0, 10).map((x) => x.it);
    const retry = el('button', { class: 'btn primary big', type: 'button', id: 'retry-mistakes', text: t('retryMistakes', { n: retryItems.length }), onclick: () => {
      J.playLesson(main, { level: lvRetry, items: J.shuffle(retryItems), title: t('mistakesTitle'), doneHref: '#/mistakes' });
    } });
    const when = (ms) => new Date(ms).toLocaleDateString(J.lang === 'ja' ? 'ja-JP' : 'en-GB', { month: 'short', day: 'numeric' });
    J.append(main, head, el('div', { class: 'narrow stack' }, retry,
      el('p', { class: 'fine', text: t('mistakesNote', { n: live.length }) }),
      el('div', { class: 'list', id: 'mistake-list' }, items.map(({ it, m }) => el('div', { class: 'row-static mistake', 'data-id': it.id },
        el('span', { class: 'rl-main' }, rowText(it),
          el('span', { class: 'fine', text: `${J.lvName(m.lv, true)} · ${t('type_' + (m.q || it.type))} · ${when(m.t)}` })))))));
  };
  // A row's text: the Japanese sentence or picture description, else English, else the question type's name.
  function rowText(it) {
    const ja = it.type === 'eorder' ? it.jq : it.type === 'elpic' ? it.scene : '';
    if (ja) return el('b', { lang: 'ja', text: ja });
    const en = snippet(it);
    return en ? el('b', { lang: 'en', class: 'en', text: en }) : el('b', { text: t('type_' + it.type) });
  }
  function snippet(it) {
    if (it.type === 'edict') return it.t;
    if (it.type === 'emean') return it.w;
    if (it.type === 'espell') return it.say;
    if (it.type === 'elpair') return it.ch.join(' / ');                     // it.say is the answer
    if (it.type === 'elresp') return (it.lines.slice(-1)[0] || {}).t;       // the line to reply to
    if (it.qt) return it.qt;
    if (it.conv) return it.q.map(plain).join(' ');
    return plain(it.q);
  }
})();
