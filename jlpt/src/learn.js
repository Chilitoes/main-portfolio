// Learn: the path of units and short lessons, the lesson player (pick, Check, feedback, Continue),
// XP and the daily goal, and the lesson-complete screen. Drills by type play through the same player.
// XP and streaks come from the per-day answer counts the app already keeps; the daily goal and how far
// along the path each level is are settings (prefs), so nothing new goes to the server.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;

  // ── XP, daily goal, streaks ─────────────────────────────────────────────────
  // Every answer earns XP: 2 for a right one, 1 for any other. No answer ever costs anything.
  const xpOf = (r, n) => Number(r) + Number(n);
  J.GOALS = [10, 20, 30, 50];
  J.xp = {
    of: xpOf,
    byDay() {
      const out = {};
      for (const [d, , , r, n] of S.allStats()) out[d] = (out[d] || 0) + xpOf(r, n);
      return out;
    },
    today: () => J.xp.byDay()[J.today()] || 0,
    total: () => Object.values(J.xp.byDay()).reduce((a, b) => a + b, 0),
    goal: () => (J.GOALS.includes(S.pref('goal')) ? S.pref('goal') : 20),
  };
  // The longest run of days with answers.
  J.bestStreak = () => {
    const days = Object.keys(J.xp.byDay()).sort();
    let best = 0, run = 0, prev = null;
    for (const d of days) {
      run = prev && J.addDays(prev, 1) === d ? run + 1 : 1;
      best = Math.max(best, run);
      prev = d;
    }
    return best;
  };

  // ── Icons drawn for this app ────────────────────────────────────────────────
  const PATHS = {
    learn: 'M4 19c3-1 4-4 8-4s5 3 8 4M12 15V5m0 0l-3 3m3-3l3 3',
    review: 'M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 9h6M9 13h4',
    tests: 'M9 4h6v3H9zM7 6H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1M9 13l2 2 4-4',
    profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1.5-4 4.5-5 8-5s6.5 1 8 5',
    flame: 'M12 21c4 0 6.5-2.6 6.5-6.2 0-3.4-2.4-5.4-3.6-8.3-.4 1.9-1.4 3-2.4 3.4.4-2.7-.7-5.6-3.2-6.9.2 3.2-1.6 5-3 6.8-1.2 1.5-1.8 3.1-1.8 5C4.5 18.4 7.6 21 12 21z',
    bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    cross: 'M6 6l12 12M18 6L6 18',
    lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z',
  };
  J.glyph = (name, size = 24, filled = false) => {
    const s = J.svg('svg', { viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true', class: 'glyph',
      fill: filled ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': filled ? 1.2 : 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    J.append(s, J.svg('path', { d: PATHS[name] }));
    return s;
  };
  // The app's emblem: a rounded square with あ in it (A in the English course).
  J.emblem = (size = 32) => {
    const s = J.svg('svg', { viewBox: '0 0 32 32', width: size, height: size, 'aria-hidden': 'true', class: 'emblem' });
    const txt = J.svg('text', { x: 16, y: 22.5, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#fff' });
    txt.textContent = S.eiken() ? 'A' : 'あ';
    J.append(s, J.svg('rect', { x: 1, y: 1, width: 30, height: 30, rx: 9, fill: '#C2410C' }), J.svg('circle', { cx: 25, cy: 7, r: 3, fill: '#FDBA74' }), txt);
    return s;
  };

  // ── Units and lessons ───────────────────────────────────────────────────────
  // A level's path: five units of five lessons. A lesson is about ten questions picked from the
  // unit's question types, new and missed ones first.
  const UNITS = [
    { key: 'script', mark: '字', types: ['kanji', 'ortho', 'kread', 'wread'] },
    { key: 'words', mark: '語', types: ['context', 'para', 'usage', 'wread'] },
    { key: 'grammar', mark: '文', types: ['form', 'particle', 'order'] },
    { key: 'listening', mark: '聴', types: ['lquick', 'lutter', 'lpoint', 'ltask'], size: 6 },
    { key: 'mixed', mark: '総', types: ['kanji', 'ortho', 'context', 'para', 'usage', 'form', 'particle', 'order', 'wread', 'kread'] },
  ];
  // The English (Eiken) course: words, grammar, 和製英語 traps, a/an and plurals, reading, listening, the
  // L/R and th sound pairs, then mixed review. A unit with no questions at a grade (reading at 5級) is left out.
  const E_UNITS = [
    { key: 'ewords', mark: '語', types: ['espell', 'evocab'] },
    { key: 'egrammar', mark: '文', types: ['egram', 'econv', 'eorder'] },
    { key: 'wasei', mark: 'カ', types: ['wasei', 'evocab', 'wasei', 'espell'] },
    { key: 'artpl', mark: 'a', types: ['article', 'plural'] },
    { key: 'ereading', mark: '読', types: ['eread'], size: 5 },
    { key: 'elisten', mark: '聴', types: ['elresp', 'eldial', 'elpass', 'elpic'], size: 6 },
    { key: 'esounds', mark: '音', types: ['elpair'], size: 8 },
    { key: 'emixed', mark: '総', types: ['espell', 'evocab', 'egram', 'econv', 'eorder', 'wasei', 'article', 'plural'] },
  ];
  const PER_UNIT = 5;
  const SIZE = 10;
  J.LESSON_TYPES = ['wread', 'kread'];

  const kanjiRe = /[㐀-鿿]/;
  const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const seedOf = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);

  // Word readings: a list word written with kanji, and four readings of list words. A reading another
  // entry gives the same written word is never a wrong choice.
  function wordItems(words) {
    const readingsOf = {};
    for (const w of words) if (w.r) (readingsOf[w.w] = readingsOf[w.w] || new Set()).add(w.r);
    const pool = [...new Set(words.filter((w) => w.r).map((w) => w.r))];
    const out = [];
    for (const w of words) {
      if (!w.r || !kanjiRe.test(w.w) || !w.m.length) continue;
      const near = J.shuffle(pool.filter((r) => !readingsOf[w.w].has(r) && Math.abs(r.length - w.r.length) <= 1), seedOf(w.id)).slice(0, 3);
      if (near.length < 3) continue;
      const ch = J.shuffle([w.r, ...near], seedOf(w.id + 'c'));
      out.push({ id: 'wr:' + w.id, type: 'wread', word: w.w, ch, a: ch.indexOf(w.r), tm: [w.w, w.r, w.m.join('; ')] });
    }
    return out;
  }
  // Kanji on-readings: a list kanji and four on-readings; none of the wrong ones is a reading it has.
  function kanjiItems(list) {
    const pool = [...new Set(list.flatMap((k) => k.on || []))];
    const out = [];
    for (const k of list) {
      if (!k.on || !k.on.length || !k.m.length) continue;
      const own = new Set([...(k.on || []), ...(k.kun || [])].map((r) => hira(r.replace(/[.-].*$/, '').replace(/-/g, ''))));
      const near = J.shuffle(pool.filter((r) => !own.has(hira(r))), seedOf(k.c)).slice(0, 3);
      if (near.length < 3) continue;
      const ch = J.shuffle([k.on[0], ...near], seedOf(k.c + 'c'));
      const kun = (k.kun || []).filter((r) => !r.startsWith('-')).map((r) => r.replace('.', '')).slice(0, 2);
      out.push({ id: 'kr:' + k.c, type: 'kread', word: k.c, ch, a: ch.indexOf(k.on[0]), tmKey: 'cardKanji',
        tm: [k.c, [k.on.slice(0, 3).join('・'), ...kun].join('、'), k.m.slice(0, 3).join(', ')] });
    }
    return out;
  }

  const bankCache = {};
  J.lessonBanks = (lv) => {
    if (!bankCache[lv] && J.isEiken(lv)) {
      // Reading questions carry their passage, so a lesson can show it above the question.
      bankCache[lv] = Promise.all([J.levelData(lv, 'drills'), J.levelData(lv, 'listening'), J.levelData(lv, 'reading')])
        .then(([drills, listening, reading]) => {
          const banks = { ...drills, eread: reading.flatMap((b) => b.qs.map((q) => ({ ...q, block: b }))) };
          for (const q of J.LISTEN_TYPES) { const l = listening.filter((x) => x.type === q); if (l.length) banks[q] = l; }
          return banks;
        }).catch((e) => { delete bankCache[lv]; throw e; });
    }
    if (!bankCache[lv]) {
      bankCache[lv] = Promise.all([J.levelData(lv, 'drills'), J.levelData(lv, 'words'), J.levelData(lv, 'kanji'), J.levelData(lv, 'listening')])
        .then(([drills, words, kanji, listening]) => {
          const banks = { ...drills, wread: wordItems(words), kread: kanjiItems(kanji) };
          for (const q of J.LISTEN_TYPES) banks[q] = listening.filter((x) => x.type === q);
          delete banks.textg;
          return banks;
        }).catch((e) => { delete bankCache[lv]; throw e; });
    }
    return bankCache[lv];
  };

  // The units this level has data for, each with its lessons (index along the whole path).
  J.pathUnits = (banks, lv) => {
    let n = 0;
    return (J.isEiken(lv) ? E_UNITS : UNITS).map((u) => ({ ...u, types: u.types.filter((q) => banks[q] && banks[q].length) }))
      .filter((u) => u.types.length)
      .map((u, k) => ({ ...u, no: k + 1, lessons: [...Array(PER_UNIT)].map((_, i) => ({ index: n++, no: i + 1 })) }));
  };
  J.pathDone = (lv) => Math.max(0, Number(S.pref('path' + lv)) || 0);

  // New and missed items first, then the rest; never the same item twice.
  function pickFrom(bank, n, taken) {
    const st = (it) => S.itemState(it.id);
    const free = bank.filter((it) => !taken.has(it.id));
    return [...J.shuffle(free.filter((it) => st(it) === 0)), ...J.shuffle(free.filter((it) => st(it) === undefined)), ...J.shuffle(free.filter((it) => st(it) === 1))].slice(0, n);
  }
  function pickLesson(banks, types, size, offset = 0) {
    const want = {};
    for (let i = 0; i < size; i++) { const q = types[(i + offset) % types.length]; want[q] = (want[q] || 0) + 1; }
    const taken = new Set();
    const items = [];
    for (const [q, n] of Object.entries(want)) for (const it of pickFrom(banks[q], n, taken)) { taken.add(it.id); items.push({ ...it, type: it.type || q, qtype: q }); }
    // Mixed order, but questions missed before come first, as in the old drills.
    return J.shuffle(items).sort((x, y) => (S.itemState(y.id) === 0) - (S.itemState(x.id) === 0));
  }

  // ── Lanterns ────────────────────────────────────────────────────────────────
  // One for each unit. J.finished names the unit that was finished just now ("N5-words", "E5-0"): its lantern
  // is lit on the next look at the path, once. Every other finished unit simply has its lantern lit.
  J.finished = null;
  J.lantern = (id, lit, mark, attrs) => el('span', { class: 'lantern' + (lit && J.finished !== id ? ' lit' : ''), 'data-lamp': id, 'aria-hidden': 'true', ...attrs }, el('i'), el('b', { class: 'jp', lang: 'ja' }, mark));
  J.lightLantern = (root) => {
    const lamp = J.finished && root.querySelector(`.lantern[data-lamp="${J.finished}"]`);
    if (!lamp) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { J.finished = null; lamp.classList.add('lit'); return; }
    lamp.scrollIntoView({ block: 'center', behavior: 'instant' });
    const seen = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      setTimeout(() => { if (lamp.isConnected) { J.finished = null; lamp.classList.add('lit', 'kindle'); } }, 350);
    }, { threshold: 0.9 });
    seen.observe(lamp);
  };

  // ── Learn (the home screen) ─────────────────────────────────────────────────

  const goalBar = (x, g) => el('div', { class: 'goal-bar', role: 'progressbar', 'aria-label': t('dailyGoal'), 'aria-valuemin': '0', 'aria-valuemax': String(g), 'aria-valuenow': String(Math.min(x, g)) },
    el('span', { style: { width: `${Math.min(100, Math.round((100 * x) / g))}%` } }));
  J.goalBar = goalBar;

  J.views.home = async (main) => {
    if (!S.level()) { J.go('#/start'); return; }
    const lv = S.level();
    const banks = await J.lessonBanks(lv);
    const eiken = J.isEiken(lv);
    // The English course: a map of levels and units, and "Continue" goes to the next session (course.js).
    const map = eiken ? await J.courseMap() : null;
    const units = eiken ? [] : J.pathUnits(banks, lv);
    const total = eiken ? 1 : units.length * PER_UNIT;
    const done = eiken ? (map.cur ? 0 : 1) : Math.min(J.pathDone(lv), total);
    const next = done < total ? done : total - 1;
    const unitOf = (i) => units.find((u) => u.lessons.some((l) => l.index === i));
    const nu = unitOf(next);
    const contHref = eiken ? (map.cur ? map.cur.href : '#/practice') : '#/lesson/' + next;
    const contName = eiken ? (map.cur ? `${J.lvName(map.cur.st.lv, true)} ${t('unitN', { n: map.cur.st.i + 1 })} · ${map.cur.part === 'check' ? t('unitCheck') : t('part_' + map.cur.part)}` : t('allUnitsDone'))
      : t('lessonOf', { unit: t('unit_' + nu.key), n: next - nu.lessons[0].index + 1 });
    const started = eiken ? !!map.cur && (map.cur.st.bits > 0 || map.cur.st.g > 0) : done > 0;
    const due = J.srs.due().length;
    const x = J.xp.today(), g = J.xp.goal();
    const streak = S.streak();
    const exam = eiken ? null : J.nextExam(S.pref('exam'));
    const mocks = await J.levelData(lv, 'mocks').catch(() => []);
    const reading = eiken ? await J.levelData(lv, 'reading').catch(() => []) : [1];
    const left = eiken ? await J.wordsLeft(lv) : null;

    const goalCard = el('section', { class: 'goal-card', 'aria-labelledby': 'goal-title' },
      el('div', { class: 'goal-row' },
        el('div', { class: 'goal-main' }, el('h2', { id: 'goal-title', text: t('dailyGoal') }),
          el('p', { class: 'goal-x', id: 'xp-today', text: t('xpOfGoal', { x, g }) })),
        el('a', { class: 'streak-big', href: '#/more', id: 'streak', 'aria-label': t('streakChip', { n: streak.days }) },
          J.glyph('flame', 28, true), el('b', { text: String(streak.days) }))),
      goalBar(x, g),
      el('p', { class: 'fine', text: x >= g ? t('goalMet') : t('goalLeft', { n: g - x }) }),
      el('a', { class: 'btn primary big', id: 'continue-path', href: contHref },
        el('span', { text: done >= total ? t('practiseAgain') : started ? t('continueLesson') : t('startLesson') })),
      el('p', { class: 'next-name', lang: eiken ? 'ja' : null, text: contName }));

    const reviewCard = el('a', { class: 'feature-card review', href: '#/review', id: 'review-card' },
      el('span', { class: 'fc-icon' }, J.glyph('review', 26)),
      el('span', { class: 'fc-main' }, el('b', { text: due ? t('reviewCardTitle', { n: due }) : t('reviewNone') }),
        el('span', { text: t('reviewLede') })),
      due ? el('span', { class: 'fc-go', text: t('reviewGo') }) : null);
    const testsCard = el('a', { class: 'feature-card tests', href: '#/tests', id: 'tests-card' },
      el('span', { class: 'fc-icon' }, J.glyph('tests', 26)),
      el('span', { class: 'fc-main' }, el('b', { text: t('mockTests') }),
        el('span', { text: exam ? t('testsCardExam', { n: mocks.length, d: exam.days }) : t('testsCardSub', { n: mocks.length }) })),
      el('span', { class: 'fc-go', text: t('takeTest') }));

    // English course: how many of this grade's words are still to learn before the next grade.
    const nextLv = eiken ? J.E_LEVELS[J.E_LEVELS.indexOf(lv) + 1] : null;
    const wordsCard = left && el('a', { class: 'feature-card words-left', href: '#/words', id: 'words-left' },
      el('span', { class: 'fc-icon jp', lang: 'ja', 'aria-hidden': 'true', text: '語' }),
      el('span', { class: 'fc-main' }, el('b', { text: nextLv ? t('wordsLeftNext', { n: left.left, lv: J.lvName(nextLv) }) : t('wordsLeftLast', { n: left.left, lv: J.lvName(lv) }) }),
        el('span', { text: t('wordsKnown', { k: left.known, n: left.total }) }),
        Object.assign(goalBar(left.known, Math.max(1, left.total)), { ariaLabel: t('wordsTitle') })));

    const path = eiken ? map.node : el('div', { class: 'path', 'aria-label': t('learnTitle', { lv: J.lvName(lv) }) });
    const off = (u, k) => [0, 1, 2, 1, 0, -1, -2, -1][(k + u.no * 2) % 8];      // the path winds; the lantern hangs on the free side
    for (const u of units) {
      const doneInUnit = u.lessons.filter((l) => l.index < done).length;
      J.append(path, el('section', { class: 'unit u-' + u.key, 'aria-labelledby': 'unit-' + u.key },
        el('div', { class: 'unit-head' },
          el('div', {}, el('p', { class: 'unit-no', text: t('unitN', { n: u.no }) }), el('h2', { id: 'unit-' + u.key, text: t('unit_' + u.key) }),
            el('p', { class: 'unit-desc', text: t('unitDesc_' + u.key) })),
          el('span', { class: 'unit-count', text: `${doneInUnit}/${u.lessons.length}` })),
        J.lantern(`${lv}-${u.key}`, doneInUnit === u.lessons.length, u.mark, { style: `--side:${off(u, 0) + off(u, 1) > 0 ? -1 : 1}` }),
        el('ol', { class: 'nodes' }, u.lessons.map((l, k) => {
          const state = l.index < done ? 'done' : l.index === next && done < total ? 'current' : l.index > done ? 'locked' : 'done';
          const label = `${t('lessonOf', { unit: t('unit_' + u.key), n: l.no })} · ${t('node_' + state)}`;
          const face = state === 'done' ? J.glyph('check', 30) : state === 'locked' ? J.glyph('lock', 26) : el('span', { class: 'node-mark jp', lang: 'ja', text: u.mark });
          const node = state === 'locked'
            ? el('button', { class: 'node locked', type: 'button', 'aria-disabled': 'true', 'aria-label': label, 'data-lesson': l.index, onclick: () => J.toast(t('lockedHint')) }, face)
            : el('a', { class: 'node ' + state, href: '#/lesson/' + l.index, 'aria-label': label, 'data-lesson': l.index, 'aria-current': state === 'current' ? 'step' : null }, face);
          return el('li', { class: 'node-li', style: `--off:${off(u, k)}` }, node,
            state === 'current' ? el('span', { class: 'node-tag', 'aria-hidden': 'true', text: t('node_current') }) : null);
        }))));
    }

    const tile = (href, icon, title, sub) => el('a', { class: 'tile-link', href }, el('span', { class: 'tl-icon', 'aria-hidden': 'true', text: icon }),
      el('span', { class: 'tl-main' }, el('b', { text: title }), el('span', { text: sub })));
    const practice = el('section', { class: 'practice-any', 'aria-labelledby': 'pa-title' },
      el('h2', { id: 'pa-title', text: t('practiceAnything') }),
      el('div', { class: 'tile-grid' },
        tile('#/practice', '問', t('byTypeCard'), t('byTypeSub')),
        reading.length ? tile('#/reading', '読', t('readingTitle'), t('readingSub')) : null,
        tile('#/listening', '聴', t('listeningTitle'), t('listeningSub')),
        tile('#/words', '語', t('wordsTitle'), t('wordsSub')),
        eiken ? tile('#/mistakes', '誤', t('mistakesTitle'), t('mistakesSub')) : null,
        eiken ? null : tile('#/kanji', '字', t('kanjiTitle'), t('kanjiSub')),
        eiken ? null : tile('#/grammar', '文', t('grammarTitle'), t('grammarSub')),
        tile('#/progress', '%', t('progressTitle'), t('progressSub'))));

    // One column on phones in this order; on wide screens the path on the left, the cards beside it.
    J.append(main, el('div', { class: 'learn' },
      el('div', { class: 'hero' }, el('h1', { text: eiken ? t('mapTitle') : t('learnTitle', { lv: J.lvName(lv) }) }), el('p', { class: 'fine', text: eiken ? t('mapSub') : done >= total ? t('pathDone', { lv: J.lvName(lv) }) : t('learnSub') })),
      goalCard, reviewCard, wordsCard, testsCard, path, practice,
      !J.account.user && el('div', { class: 'card note guest' }, el('p', { text: t('guestBanner') }), el('a', { class: 'btn', href: '#/account', text: t('signInToSync') }))));
    J.lightLantern(main);
  };

  // ── Lessons ─────────────────────────────────────────────────────────────────

  J.views.lesson = async (main, arg) => {
    if (!S.level()) { J.go('#/start'); return; }
    const lv = S.level();
    if (J.isEiken(lv)) { J.go('#/home'); return; }
    const banks = await J.lessonBanks(lv);
    const units = J.pathUnits(banks, lv);
    const total = units.length * PER_UNIT;
    const index = Math.min(Math.max(0, parseInt(arg, 10) || 0), total - 1);
    if (index > J.pathDone(lv)) { J.toast(t('lockedHint')); J.go('#/home'); return; }
    const unit = units.find((u) => u.lessons.some((l) => l.index === index));
    const items = pickLesson(banks, unit.types, unit.size || SIZE, index);
    playLesson(main, {
      level: lv, items, title: t('lessonOf', { unit: t('unit_' + unit.key), n: index - unit.lessons[0].index + 1 }),
      onFinish: () => {
        if (J.pathDone(lv) !== index) return;
        S.setPref('path' + lv, index + 1);
        if (index === unit.lessons.at(-1).index) J.finished = `${lv}-${unit.key}`;
      },
      doneHref: '#/home',
    });
  };

  // Drills by type play as a lesson of ten questions of one type.
  J.views.drill = async (main, qtype) => {
    if (!S.level()) { J.go('#/start'); return; }
    const lv = S.level();
    const banks = await J.lessonBanks(lv);
    if (qtype === 'textg') return J.passageDrill(main, lv);
    if (!banks[qtype] || !banks[qtype].length || J.LISTEN_TYPES.includes(qtype) || qtype === 'eread' || qtype === 'emean') { J.go('#/practice'); return; }
    playLesson(main, { level: lv, items: pickLesson(banks, [qtype], SIZE), title: t('type_' + qtype), doneHref: '#/practice', again: true });
  };

  // One lesson: a question at a time, Check, a feedback panel with the answer and meanings, Continue.
  function playLesson(main, opts) {
    const { level, items } = opts;
    let i = 0, right = 0, answered = 0, finished = false;
    const hadToday = S.streak().today;
    const app = document.getElementById('app');
    app.classList.add('in-lesson');
    J.setFocus(true);
    // Answers are saved as they go; leaving only loses the lesson itself, so ask once something is answered.
    J.leaveGuard = () => (finished || !answered ? null : t('quitLessonQ') + ' ' + t('quitLessonBody'));

    const bar = el('span', { class: 'lprog-fill' });
    const prog = el('div', { class: 'lprog', role: 'progressbar', 'aria-label': t('lessonProgress'), 'aria-valuemin': '0', 'aria-valuemax': String(items.length) }, bar);
    const quit = el('button', { class: 'icon-btn quit', type: 'button', id: 'quit', 'aria-label': t('quitLesson'), onclick: () => askQuit() }, J.glyph('cross', 26));
    // Furigana is for Japanese text; the English course has none, so it keeps the space empty.
    const fg = J.isEiken(level) ? el('span', { class: 'fg-space', 'aria-hidden': 'true' }) : el('button', { class: 'fg-toggle jp', type: 'button', lang: 'ja', 'aria-pressed': String(!!S.pref('furigana')), 'aria-label': t('furigana'),
      onclick: () => { S.setPref('furigana', !S.pref('furigana')); fg.setAttribute('aria-pressed', String(!!S.pref('furigana'))); J.applyFurigana(); } }, 'あ');
    const body = el('div', { class: 'lesson-body' });
    const foot = el('div', { class: 'lesson-foot' });
    const box = el('div', { class: 'lesson', id: 'lesson' }, el('div', { class: 'lesson-top' }, quit, prog, fg), body, foot);
    J.replace(main, box);

    const onKey = (e) => {
      if (!box.isConnected) { document.removeEventListener('keydown', onKey); return; }
      if (J.sheetOpen() || e.target.closest('input, textarea')) return;
      const n = Number(e.key);
      const tiles = body.querySelectorAll('.choice:not(:disabled)');
      if (n >= 1 && n <= tiles.length) { e.preventDefault(); tiles[n - 1].click(); tiles[n - 1].focus({ preventScroll: true }); }
      // Enter checks (or continues), also from the tile already picked; on another tile it picks that tile.
      else if (e.key === 'Enter' && (!e.target.closest('button, a') || e.target.matches('.choice.picked'))) {
        const b = foot.querySelector('#continue, #check:not(:disabled)');
        if (b) { e.preventDefault(); b.click(); }
      }
    };
    document.addEventListener('keydown', onKey);

    function askQuit() {
      J.openSheet('quit-title', (sheet) => J.append(sheet,
        el('h2', { id: 'quit-title', text: t('quitLessonQ') }),
        el('p', { text: t('quitLessonBody') }),
        el('button', { class: 'btn primary big', type: 'button', id: 'quit-no', autofocus: true, text: t('quitNo'), onclick: J.closeSheet }),
        el('button', { class: 'btn quiet red', type: 'button', id: 'quit-yes', text: t('quitYes'), onclick: () => { finished = true; J.leaveGuard = null; J.closeSheet(); J.go(opts.doneHref); } })),
      { returnFocus: quit });
    }

    function show() {
      if (i >= items.length) { finish(); return; }
      const item = items[i];
      const q = item.qtype || item.type;
      bar.style.width = `${Math.round((100 * i) / items.length)}%`;
      prog.setAttribute('aria-valuenow', String(i));
      const listen = J.isListen(q);
      let picked = null;
      const check = el('button', { class: 'btn primary big', type: 'button', id: 'check', disabled: true, text: t('check'), onclick: () => grade() });
      // Tap-to-order and listen-and-type questions draw themselves (course.js); the rest are choices.
      const custom = J.customQ ? J.customQ(item, { level, onReady: (ok) => { check.disabled = !ok; } }) : null;
      const shown = listen ? J.listenChoices(item) : item;
      const choices = custom ? custom.node : J.choicesNode(shown, { onPick: (k) => { picked = k; choices.mark(k); check.disabled = false; } });
      if (!custom) choices.classList.add('tiles');
      if (!custom && shown.ch.every((c) => typeof c === 'string' && c.length <= 8)) choices.classList.add('grid2');
      let stem;
      const extra = [];
      if (q === 'wread' || q === 'kread') stem = el('p', { class: 'stem jp solo', lang: 'ja' }, el('span', { class: 'target' }, item.word));
      else if (q === 'usage') stem = el('p', { class: 'stem jp big', lang: 'ja' }, J.text(item.q, { tap: level, ruby: true }));
      else if (listen) stem = J.listenStem(item);
      else if (item.block) stem = el('p', { class: 'stem en', lang: 'en' }, J.text(item.q, { tap: J.isEn(item) ? null : level }));
      else if (custom) stem = null;
      else stem = J.stemNode(item, { practice: true, level, answered: false });
      // A reading question shows its passage above it (an English one can be read aloud).
      if (item.block) extra.unshift(el('div', { class: 'card lesson-passage' }, J.isEn(item.block) && J.passagePlay ? J.passagePlay(item.block) : null, J.passageNode(item.block, { practice: true, level })));
      if (item.type === 'particle' && item.en) extra.push(el('p', { class: 'fine en-hint', lang: 'en', text: item.en }));
      let audio = null;
      if (listen) audio = listenBox(item, level);
      box.dataset.item = item.id;                   // which question is on screen (checks and support)
      J.replace(body, el('p', { class: 'ask', id: 'ask', text: t((q === 'eorder' && !custom ? 'test_' : 'ask_') + q) }), audio && audio.node, item.block ? extra.shift() : null, stem, ...extra, choices);
      J.replace(foot, check);
      foot.className = 'lesson-foot';
      body.style.paddingBottom = '';
      const first = body.querySelector('#play') || choices.querySelector('.choice, .tap-chip');
      if (first) first.focus({ preventScroll: true });
      window.scrollTo(0, 0);

      function grade() {
        if (custom ? check.disabled : picked === null) return;
        const ok = custom ? custom.grade() : picked === item.a;
        answered++;
        if (ok) right++;
        if (!custom) choices.mark(picked, item.a);
        S.answer(level, q, ok);
        S.markItem(item.id, ok);
        // English course: a wrong answer goes to the review cards and the mistake list; a right one
        // takes it off the list.
        if (J.isEiken(level) && J.noteMistake) { if (!ok) J.noteMistake(item, level, q); else J.clearMistake(item.id); }
        if (audio) audio.done();
        if (stem && !custom && !listen && !item.block && q !== 'wread' && q !== 'kread' && q !== 'usage') {
          const fresh = J.stemNode(item, { practice: true, level, answered: true });
          stem.replaceWith(fresh);
          stem = fresh;
        }
        const ex = J.explainNode(item, ok, level);
        if (listen) J.append(ex, el('details', { class: 'script-box' }, el('summary', { text: t('script') }), J.scriptNode(item, { practice: true, level })));
        const cont = el('button', { class: 'btn big ' + (ok ? 'ok' : 'no'), type: 'button', id: 'continue', text: t('continue'), onclick: () => { i++; show(); } });
        J.replace(foot, el('div', { class: 'fb-scroll' }, ex), cont);
        foot.className = 'lesson-foot feedback ' + (ok ? 'ok' : 'no');
        bar.style.width = `${Math.round((100 * (i + 1)) / items.length)}%`;
        prog.setAttribute('aria-valuenow', String(i + 1));
        requestAnimationFrame(() => {
          foot.classList.add('up');
          body.style.paddingBottom = `${foot.offsetHeight + 16}px`;
        });
        cont.focus({ preventScroll: true });
      }
    }

    function finish() {
      finished = true;
      J.leaveGuard = null;
      app.classList.remove('in-lesson');
      J.setFocus(false);
      if (J.audio) J.audio.stop();
      const note = opts.onFinish ? opts.onFinish(right, answered) : null;
      J.complete(main, { title: opts.doneTitle ? opts.doneTitle(right, answered) : t('lessonDone'), right, n: answered, hadToday, doneHref: opts.doneHref, again: opts.again, note });
    }
    show();
  }
  J.playLesson = playLesson;

  // A listening question inside a lesson: play (as often as wanted), or the script when the device has
  // no Japanese voice.
  function listenBox(item, level) {
    const node = el('div', { class: 'listen-box' });
    const status = el('p', { class: 'fine', role: 'status' });
    let gone = false;
    J.audio.ready().then((hasVoice) => {
      if (gone || !node.isConnected) return;
      if (!hasVoice) { J.append(node, el('div', { class: 'card note', id: 'no-voice' }, el('p', { text: t('noVoice') })), J.scriptNode(item, { practice: true, level, pre: true })); return; }
      const play = el('button', { class: 'play-btn', type: 'button', id: 'play', 'aria-label': t('play'), onclick: async () => {
        if (J.audio.speaking()) { J.audio.stop(); return; }
        play.classList.add('on');
        status.textContent = t('playing');
        await J.audio.play(J.listenParts(item));
        play.classList.remove('on');
        status.textContent = '';
      } }, J.icon('speak', 34));
      J.append(node, play, status);
      play.focus({ preventScroll: true });
    });
    return { node, done: () => { gone = true; J.audio.stop(); } };
  }

  // ── Words left to the next grade (English course) ───────────────────────────
  // A word counts as known when its review card has graduated (review state) or its spelling question
  // was last answered right.
  J.wordsLeft = async (lv) => {
    const words = await J.levelData(lv, 'words');
    const g = J.lvl(lv);
    let known = 0;
    for (const w of words) {
      const c = S.card(w.card);
      if ((c && !c.s.gone && c.s.st >= 2) || S.itemState(`${g}-sp-${w.id}`) === 1) known++;
    }
    return { known, total: words.length, left: words.length - known };
  };

  // ── Lesson complete ─────────────────────────────────────────────────────────

  J.complete = (main, o) => {
    const xp = xpOf(o.right, o.n);
    const acc = o.n ? Math.round((100 * o.right) / o.n) : 0;
    const streak = S.streak();
    const x = J.xp.today(), g = J.xp.goal();
    J.refreshChrome();
    const count = el('b', { class: 'cnum', id: 'xp-earned', text: '+' + xp });
    const stat = (cls, icon, value, label) => el('div', { class: 'done-stat ' + cls }, J.glyph(icon, 26, icon !== 'target'), value, el('span', { text: label }));
    J.replace(main, el('div', { class: 'done-screen', id: 'lesson-done' },
      el('div', { class: 'done-badge', 'aria-hidden': 'true' }, J.glyph('star', 64, true)),
      el('h1', { tabindex: '-1', text: o.title }),
      el('div', { class: 'done-stats' },
        stat('xp', 'bolt', count, t('xpEarned')),
        stat('acc', 'target', el('b', { class: 'cnum', id: 'accuracy', text: acc + '%' }), t('accuracy')),
        stat('streak', 'flame', el('b', { class: 'cnum', id: 'streak-now', text: String(streak.days) }), t('dayStreak'))),
      o.note ? el('p', { class: 'card note done-note', id: 'done-note', text: o.note }) : null,
      !o.hadToday && streak.today ? el('p', { class: 'big-note', text: t('streakUp', { n: streak.days }) }) : null,
      el('div', { class: 'done-goal' }, el('p', {}, el('b', { text: t('dailyGoal') }), ' ', el('span', { text: t('xpOfGoal', { x, g }) })), goalBar(x, g),
        x >= g ? el('p', { class: 'fine', text: t('goalMet') }) : null),
      el('a', { class: 'btn primary big', href: o.doneHref, id: 'lesson-continue', text: t('continue'), onclick: () => { if (location.hash === o.doneHref) J.route(); } }),
      o.again ? el('button', { class: 'btn quiet', type: 'button', id: 'again', text: t('anotherSet'), onclick: () => J.route() }) : null));
    window.scrollTo(0, 0);
    main.querySelector('h1').focus({ preventScroll: true });
    // Count the XP up, unless motion is reduced.
    if (xp > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t0 = performance.now();
      const step = (now) => {
        if (!count.isConnected) return;
        const k = Math.min(1, (now - t0) / 700);
        count.textContent = '+' + Math.round(xp * k);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  };
})();
