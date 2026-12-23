// Screens: shell, first run, placement quiz, home, practice (drills, reading, listening, words,
// kanji, grammar), review cards, progress, settings, credits.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;

  // ── Shell ───────────────────────────────────────────────────────────────────

  // Four tabs: Learn, Review (the course's review deck and your own decks), Tests, Profile.
  const TABS = [['home', 'learn', 'tab_learn'], ['decks', 'review', 'tab_review'], ['tests', 'tests', 'tab_tests'], ['more', 'profile', 'tab_more']];
  const TAB_OF = { review: 'decks', deck: 'decks', card: 'decks',
    practice: 'home', drill: 'home', lesson: 'home', reading: 'home', listening: 'home', words: 'home', kanji: 'home', grammar: 'home',
    placement: 'home', start: 'home', unit: 'home', session: 'home', ucheck: 'home', echeck: 'home', mistakes: 'decks', mock: 'tests', result: 'tests', papers: 'tests', paper: 'tests', progress: 'more', account: 'more', credits: 'more', officials: 'more' };
  // During a mock test or a lesson the tab bar and the account link are hidden (J.setFocus(true)).
  J.setFocus = (on) => document.getElementById('app').classList.toggle('focus', !!on);
  // Furigana is drawn everywhere it is allowed and hidden with one class, so the switch works at once.
  J.applyFurigana = () => document.documentElement.classList.toggle('fg-off', !S.pref('furigana'));
  J.renderShell = () => {
    J.applyFurigana();
    const app = document.getElementById('app');
    app.classList.remove('in-lesson');
    const tab = TAB_OF[J.current] || J.current;
    const due = dueNow();
    const lv = S.level();
    const streak = S.streak().days;
    const header = el('header', { class: 'top' },
      el('a', { class: 'brand', href: '#/home', 'aria-label': t('appName') }, J.emblem(34), el('span', { class: 'name', text: t('appName') })),
      el('span', { class: 'chip beta', title: t('betaTitle') }, t('beta')),
      el('span', { class: 'spacer' }),
      lv && el('a', { class: 'chip streak link', href: '#/more', 'aria-label': t('streakChip', { n: streak }) }, J.glyph('flame', 22, true), el('span', { text: String(streak) })),
      lv && el('a', { class: 'chip lv link', href: '#/more', 'aria-label': t('levelIs', { lv: J.lvName(lv) }) }, J.lvName(lv, true)),
      el('a', { class: 'me', href: '#/account', 'aria-label': J.account.user ? t('yourAccount') : t('signIn') },
        J.account.user ? el('span', { class: 'avatar', text: (J.account.user.name || '?').slice(0, 1).toUpperCase() }) : el('span', { class: 'signin-link', text: t('signIn') })));
    const nav = el('nav', { class: 'tabs', 'aria-label': t('mainNav') }, TABS.map(([name, icon, label]) =>
      el('a', { href: '#/' + name, class: 'tab' + (tab === name ? ' on' : ''), 'aria-current': tab === name ? 'page' : null },
        el('span', { class: 'tab-icon' }, J.glyph(icon, 26), name === 'decks' && due > 0 ? el('span', { class: 'badge', text: due > 99 ? '99+' : due }) : null),
        el('span', { class: 'tab-label', text: t(label) }))));
    J.replace(app, header, el('main', { id: 'main', tabindex: '-1' }), nav);
    J.setFocus(false);
  };
  for (const ev of ['jlpt-synced', 'jlpt-stored']) document.addEventListener(ev, () => { if (J.current && !J.sheetOpen()) refreshBadge(); });
  // The Review tab's badge: course cards due now plus what custom decks have to study.
  const dueNow = () => J.srs.due().length + (J.decks ? J.decks.dueAll() : 0);
  // Keeps the header streak and the Review badge current without redrawing the page.
  J.refreshChrome = refreshBadge;
  function refreshBadge() {
    const chip = document.querySelector('.chip.streak');
    if (chip) {
      const n = S.streak().days;
      chip.setAttribute('aria-label', t('streakChip', { n }));
      chip.querySelector('span').textContent = String(n);
    }
    const tab = document.querySelector('.tab[href="#/decks"]');
    if (!tab) return;
    const due = dueNow();
    let b = tab.querySelector('.badge');
    if (!due) { if (b) b.remove(); return; }
    if (!b) { b = el('span', { class: 'badge' }); J.append(tab.querySelector('.tab-icon'), b); }
    b.textContent = due > 99 ? '99+' : String(due);
  }

  const pageHead = (title, sub, backHref) => el('div', { class: 'page-head' },
    backHref && el('a', { class: 'icon-btn', href: backHref, 'aria-label': t('back') }, J.icon('back')),
    el('div', {}, el('h1', { text: title }), sub && el('p', { class: 'fine', text: sub })));
  const needLevel = (main) => {
    if (S.level()) return false;
    J.go('#/start');
    return true;
  };
  const typeName = (q) => t('type_' + q);

  // ── First run ───────────────────────────────────────────────────────────────

  // The two courses, picked by the learner's own language: English speakers learn Japanese (JLPT),
  // Japanese speakers learn English (Eiken). Each label is in its own language.
  const COURSES = [['en', 'I speak English', 'Learn Japanese (JLPT)'], ['ja', '日本語を話します', '英語を学ぶ（英検）']];
  // Switches course: the menus follow the learner's language (the EN/JA switch can still change them).
  J.setMain = (code) => {
    S.setPref('main', code);
    J.setLang(code);
    document.title = t('title');
  };
  J.courseButtons = (current, onPick) => el('div', { class: 'courses', role: 'group', 'aria-label': t('pickCourse') }, COURSES.map(([code, speak, learn]) =>
    el('button', { class: 'course-btn' + (current === code ? ' on' : ''), type: 'button', lang: code, 'data-main': code, 'aria-pressed': String(current === code),
      onclick: () => onPick(code) }, el('b', { text: speak }), el('span', { text: '→ ' + learn }))));

  J.views.start = (main) => {
    const eiken = S.eiken();
    const ready = (lv) => (J.isEiken(lv) ? J.READY_E.includes(lv) : J.READY_LEVELS.includes(lv));
    const later = J.courseLevels().filter((lv) => !ready(lv));
    J.append(main, el('div', { class: 'narrow stack' },
      el('h1', { text: t('welcomeTitle') }),
      el('h2', { text: t('pickCourse') }),
      J.courseButtons(S.main(), (code) => { J.setMain(code); J.route(); const b = document.querySelector(`[data-main="${code}"]`); if (b) b.focus(); }),
      el('p', { text: t('welcomeBody') }),
      el('p', { class: 'fine', text: t('unofficialShort') }),
      eiken ? el('div', { class: 'card stack', id: 'echeck-card' },
        el('h2', { text: t('levelCheck') }),
        el('p', { text: t('levelCheckPitch') }),
        el('a', { class: 'btn primary big', href: '#/echeck', id: 'start-echeck', text: t('takeLevelCheck') })) : null,
      el('h2', { text: eiken ? t('pickLevelOwn') : t('pickLevel') }),
      el('div', { class: 'levels' }, J.courseLevels().filter(ready).map((lv) => el('button', { class: 'level-btn', type: 'button', 'data-level': lv,
        onclick: () => { S.setLevel(lv); J.go('#/home'); } },
        J.isEiken(lv) ? [el('b', { class: 'jp', lang: 'ja', text: lv.slice(1) + '級' }), el('span', {}, el('strong', { text: J.lvName(lv) }), el('br'), t('levelDesc_' + lv))]
          : [el('b', { text: lv }), el('span', { text: t('levelDesc_' + lv) })]))),
      later.length ? el('p', { class: 'fine', id: 'levels-later' }, el('b', { text: later.map((lv) => J.lvName(lv)).join(' · ') }), ' ', t('comingSoon')) : null,
      eiken ? el('p', { class: 'fine', text: t('gradeEstimate') }) : el('div', { class: 'card stack' },
        el('h2', { text: t('notSure') }),
        el('p', { text: t('placementPitch') }),
        el('a', { class: 'btn primary', href: '#/placement', id: 'start-placement', text: t('takePlacement') })),
      el('p', { class: 'fine' }, t('haveAccount'), ' ', el('a', { href: '#/account', text: t('signIn') }))));
  };

  // ── Placement quiz: 10 minutes, N5 and N4 questions; suggests a level ───────

  J.views.placement = async (main) => {
    if (S.eiken()) { J.go('#/start'); return; }
    const data = await J.load('placement.json');
    const items = data.items;
    const answers = new Array(items.length).fill(null);
    const ends = Date.now() + data.minutes * 60000;
    const timer = el('span', { class: 'timer', role: 'timer', 'aria-live': 'off' });
    let tick = null;
    const finish = () => {
      clearInterval(tick);
      J.leaveGuard = null;
      const score = {};
      items.forEach((it, i) => {
        const s = (score[it.level] = score[it.level] || [0, 0]);
        s[1]++;
        if (answers[i] === it.a) s[0]++;
      });
      const pct = (lv) => (score[lv] ? score[lv][0] / score[lv][1] : 0);
      const strong = pct('N5') >= 0.7 && pct('N4') >= 0.6;
      const suggest = strong && J.READY_LEVELS.includes('N4') ? 'N4' : 'N5';
      const other = suggest === 'N4' ? 'N5' : 'N4';
      J.replace(main, el('div', { class: 'narrow stack', id: 'placement-result' },
        el('h1', { text: t('placementDone') }),
        el('div', { class: 'card stack' },
          ['N5', 'N4'].filter((lv) => score[lv]).map((lv) => el('p', {}, el('b', { text: lv + ': ' }), t('rightOf', { r: score[lv][0], n: score[lv][1] }))),
          el('p', { class: 'big-note', text: t('suggestLevel', { lv: suggest }) }),
          el('p', { class: 'fine', text: t(suggest === 'N4' ? 'suggestWhyN4' : 'suggestWhyN5') })),
        el('button', { class: 'btn primary', type: 'button', id: 'use-suggested', text: t('startWith', { lv: suggest }), onclick: () => { S.setLevel(suggest); J.go('#/home'); } }),
        J.READY_LEVELS.includes(other) && el('button', { class: 'btn', type: 'button', text: t('startWith', { lv: other }), onclick: () => { S.setLevel(other); J.go('#/home'); } })));
      window.scrollTo(0, 0);
    };
    const show = () => {
      if (!main.isConnected) { clearInterval(tick); return; }   // left the page
      const left = Math.max(0, Math.round((ends - Date.now()) / 1000));
      timer.textContent = t('timeLeft', { t: `${Math.floor(left / 60)}:${J.pad(left % 60)}` });
      if (left <= 0) finish();
    };
    tick = setInterval(show, 1000);
    show();
    J.leaveGuard = () => t('leaveQuiz');
    const list = el('ol', { class: 'qlist' }, items.map((it, i) => {
      const c = J.choicesNode(it, { onPick: (k) => { answers[i] = k; c.mark(k); } });
      return el('li', { class: 'q' }, it.title ? el('p', { class: 'fine', text: it.title }) : null,
        el('p', { class: 'qtype', text: typeName(it.type) }),
        J.stemNode(it, { practice: false }), c);
    }));
    J.append(main, el('div', { class: 'narrow stack' },
      el('div', { class: 'sticky-bar' }, el('h1', { text: t('placementTitle') }), timer),
      el('p', { text: t('placementHow', { n: items.length, m: data.minutes }) }),
      list,
      el('button', { class: 'btn primary', type: 'button', id: 'placement-finish', text: t('finish'), onclick: () => {
        const blank = answers.filter((a) => a === null).length;
        if (blank && !confirm(t('unansweredQ', { n: blank }))) return;
        finish();
      } })));
  };

  // ── Practice hub ────────────────────────────────────────────────────────────

  J.views.practice = async (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const drills = await J.lessonBanks(lv);
    const eiken = J.isEiken(lv);
    const textg = (await J.levelData(lv, 'drills')).textg;
    const reading = await J.levelData(lv, 'reading');
    const acc = accuracy(lv);
    const row = (q, href, count) => el('a', { class: 'row-link', href, 'data-type': q },
      el('span', { class: 'rl-main' }, el('b', { text: typeName(q) }), el('span', { class: 'fine', text: t('typeHelp_' + q) })),
      el('span', { class: 'rl-side' }, acc[q] ? el('span', { class: 'chip', text: `${Math.round(100 * acc[q][0] / acc[q][1])}%` }) : null,
        el('span', { class: 'fine', text: t('nQuestions', { n: count }) })), J.icon('next'));
    const vocab = J.typesOf(lv, J.VOCAB_TYPES).filter((q) => drills[q] && drills[q].length);
    const grammar = J.typesOf(lv, J.GRAMMAR_TYPES).filter((q) => (q === 'textg' ? textg : drills[q] && drills[q].length));
    const link = (href, title, sub) => el('a', { class: 'row-link', href }, el('span', { class: 'rl-main' }, el('b', { text: title }), el('span', { class: 'fine', text: sub })), J.icon('next'));
    J.append(main, pageHead(t('practiceTitle', { lv: J.lvName(lv) }), t('practiceLede'), '#/home'),
      el('h2', { text: t('sec_vocab') }), el('div', { class: 'list' }, vocab.map((q) => row(q, `#/drill/${q}`, drills[q].length))),
      el('h2', { text: t('sec_grammar') }), el('div', { class: 'list' }, grammar.map((q) => row(q, `#/drill/${q}`, q === 'textg' ? textg.reduce((a, b) => a + b.qs.length, 0) : drills[q].length))),
      el('h2', { text: t('sec_reading_listening') }),
      el('div', { class: 'list' },
        reading.length ? link('#/reading', t('readingTitle'), t('readingSub')) : null,
        link('#/listening', t('listeningTitle'), t('listeningSub')),
        drills.elpair && drills.elpair.length ? row('elpair', '#/drill/elpair', drills.elpair.length) : null,
        drills.edict && drills.edict.length ? row('edict', '#/drill/edict', drills.edict.length) : null),
      el('h2', { text: t('studyLists') }),
      el('div', { class: 'list' },
        link('#/words', t('wordsTitle'), t('wordsSub')),
        eiken ? null : link('#/kanji', t('kanjiTitle'), t('kanjiSub')),
        eiken ? null : link('#/grammar', t('grammarTitle'), t('grammarSub'))),
      eiken ? null : furiganaSwitch());
  };

  function furiganaSwitch() {
    const on = S.pref('furigana');
    return el('div', { class: 'switch-row' },
      el('span', { 'aria-hidden': 'true', text: t('furigana') }),
      el('button', { class: 'switch', type: 'button', role: 'switch', 'aria-checked': String(!!on), 'aria-label': t('furigana'), 'data-fg': '1',
        onclick: (e) => {
          S.setPref('furigana', !S.pref('furigana'));
          for (const b of document.querySelectorAll('.switch[data-fg]')) b.setAttribute('aria-checked', String(!!S.pref('furigana')));
          J.applyFurigana();
        } }, el('span', { class: 'knob' })));
  }
  J.furiganaSwitch = furiganaSwitch;

  function accuracy(lv) {
    const out = {};
    for (const [, l, q, r, n] of S.allStats()) {
      if (l !== lv) continue;
      const a = (out[q] = out[q] || [0, 0]);
      a[0] += Number(r);
      a[1] += Number(n);
    }
    return out;
  }
  J.accuracy = accuracy;

  // ── Drills ──────────────────────────────────────────────────────────────────

  function pickItems(bank, n) {
    const fresh = bank.filter((it) => J.store.itemState(it.id) === undefined);
    const missed = bank.filter((it) => J.store.itemState(it.id) === 0);
    const rest = bank.filter((it) => J.store.itemState(it.id) === 1);
    return [...J.shuffle(missed), ...J.shuffle(fresh), ...J.shuffle(rest)].slice(0, n);
  }

  // 文章の文法: one passage with its numbered gaps (the other drills play as lessons, learn.js).
  J.passageDrill = async (main, lv) => {
    const bank = (await J.levelData(lv, 'drills')).textg;
    return passageSession(main, lv, 'textg', pickItems(bank, 1)[0], '#/drill/textg');
  };

  // A passage with its questions (文章の文法, 読解).
  function passageSession(main, lv, qtype, block, againHref, backHref = '#/practice') {
    const body = J.passageNode(block, { practice: true, level: lv });
    const qs = el('div', { class: 'stack' });
    let left = block.qs.length;
    let right = 0;
    const done = el('div', { class: 'card stack', id: 'passage-done', hidden: true });
    const en = J.isEn(block);
    block.qs.forEach((q, k) => {
      const label = qtype === 'textg' ? `（${q.qt}）` : `${k + 1}. `;
      const stem = qtype === 'textg' ? el('p', { class: 'stem jp', lang: 'ja', text: label })
        // English course: the question's words give no Japanese before it is answered (the passage still does).
        : el('p', { class: en ? 'stem en' : 'stem jp', lang: en ? 'en' : 'ja' }, label, J.text(q.q, { tap: en ? null : lv, ruby: true }));
      J.append(qs, J.practiceQuestion(q, { level: lv, qtype: block.type, stem, onAnswered: (ok) => {
        if (ok) right++;
        if (qtype === 'textg') body.fillBlank(q.qt, q.ch[q.a]);
        if (--left === 0) {
          J.replace(done, el('p', { class: 'big-note', text: t('rightOf', { r: right, n: block.qs.length }) }),
            en && block.ja ? el('details', { class: 'card' }, el('summary', { text: t('inJapanese') }), el('p', { lang: 'ja', text: block.ja })) : null,
            el('a', { class: 'btn primary', href: againHref, text: t('anotherPassage'), onclick: () => { if (location.hash === againHref) J.route(); } }),
            el('a', { class: 'btn', href: backHref, text: t('back') }));
          done.hidden = false;
        }
      } }));
    });
    J.append(main, pageHead(typeName(qtype === 'textg' ? 'textg' : block.type), t('tapWordsHint'), backHref),
      el('div', { class: 'reader' }, el('div', { class: 'reader-text' }, en ? null : furiganaSwitch(), body), el('div', { class: 'reader-qs' }, qs, done)));
  }

  // ── Reading ─────────────────────────────────────────────────────────────────

  J.views.reading = async (main, id) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const list = await J.levelData(lv, 'reading');
    if (id) {
      const block = list.find((b) => b.id === id);
      if (!block) { J.go('#/reading'); return; }
      const nextOne = list[(list.indexOf(block) + 1) % list.length];
      return passageSession(main, lv, 'reading', block, '#/reading/' + nextOne.id, '#/reading');
    }
    J.append(main, pageHead(t('readingTitle'), t('readingLede'), '#/practice'),
      el('div', { class: 'list' }, list.map((b, k) => {
        const seen = b.qs.every((q) => J.store.itemState(q.id) !== undefined);
        return el('a', { class: 'row-link', href: '#/reading/' + b.id },
          el('span', { class: 'rl-main' }, el('b', { class: J.isEn(b) ? 'en' : 'jp', lang: J.isEn(b) ? 'en' : 'ja', text: b.title || t('passageN', { n: k + 1 }) }),
            el('span', { class: 'fine', text: `${typeName(b.type)} · ${t('nQuestions', { n: b.qs.length })}` })),
          seen ? el('span', { class: 'chip ok', text: t('done') }) : null, J.icon('next'));
      })));
  };

  // ── Listening practice ──────────────────────────────────────────────────────

  // What is said for one listening item, in order. Used by practice and by the mock test.
  J.listenParts = (it) => {
    const parts = [];
    const nar = (tx, pause) => parts.push({ t: tx, sp: 'N', pause });
    if (J.isEn(it)) {
      // English course: the talk, then the question ("Question: ..."), then spoken choices numbered 1 to 3.
      if (it.type === 'elpair') { parts.push({ t: it.say, sp: 'N' }, { t: it.say, sp: 'N', pause: 900 }); return parts; }
      for (const ln of it.lines) parts.push({ t: ln.t, sp: ln.sp, pause: 350 });
      if (it.qt) nar(`Question: ${it.qt}`, 700);
      if (it.type === 'elresp' || it.type === 'elpic') {
        const voice = ln0(it) === 'M' ? 'F' : 'M';
        it.ch.forEach((c, i) => parts.push({ t: `${i + 1}. ${c}`, sp: voice, pause: i ? 600 : 800 }));
      }
      return parts;
    }
    // The scene ends with the question (the build checks), so it is not read again before the talk.
    if (it.type === 'ltask' || it.type === 'lpoint') {
      nar(it.scene);
      for (const ln of it.lines) parts.push({ t: ln.t, sp: ln.sp, pause: 350 });
      nar(it.qt, 700);
    } else if (it.type === 'lutter') {
      nar(it.scene);
      it.ch.forEach((c, i) => parts.push({ t: `${i + 1}、${c}`, sp: 'F', pause: 500 }));
    } else {
      for (const ln of it.lines) parts.push({ t: ln.t, sp: ln.sp });
      it.ch.forEach((c, i) => parts.push({ t: `${i + 1}、${c}`, sp: ln0(it) === 'M' ? 'F' : 'M', pause: 500 }));
    }
    return parts;
  };
  const ln0 = (it) => (it.lines[0] ? it.lines[0].sp : 'N');
  // The script, for after answering or when the device has no Japanese voice.
  J.scriptNode = (it, opts) => {
    if (J.isEn(it)) return enScript(it, opts);
    const tap = opts.practice ? opts.level : null;
    const ruby = !!opts.practice;
    const sp = { M: t('spM'), F: t('spF'), N: '' };
    const box = el('div', { class: 'script jp', lang: 'ja' });
    if (it.scene) J.append(box, el('p', { class: 'scene' }, J.text(it.sceneTk, { tap, ruby })));
    for (const ln of it.lines) J.append(box, el('p', {}, sp[ln.sp] ? el('b', { class: 'sp', text: sp[ln.sp] + '：' }) : null, J.text(ln.tk, { tap, ruby })));
    if (it.type === 'lutter' || it.type === 'lquick') {
      J.append(box, el('ol', { class: 'spoken' }, it.chTk.map((c) => el('li', {}, J.text(c, { tap, ruby })))));
    }
    return box;
  };
  // Before answering (no voice on the device) the script has no word taps and no Japanese scene.
  function enScript(it, opts) {
    const tap = opts.practice && !opts.pre ? opts.level : null;
    const sp = { M: t('spM'), F: t('spF'), N: '' };
    const box = el('div', { class: 'script en', lang: 'en' });
    if (it.type === 'elpair') { J.append(box, el('p', {}, el('b', { text: it.say }), el('span', { class: 'ipa', text: ` /${it.ipa[it.a]}/` }))); return box; }
    if (it.scene && tap) J.append(box, el('p', { class: 'scene', lang: 'ja', text: it.scene }));
    for (const ln of it.lines) J.append(box, el('p', {}, sp[ln.sp] ? el('b', { class: 'sp', text: sp[ln.sp] + ': ' }) : null, J.text(ln.tk, { tap })));
    if (it.qtTk) J.append(box, el('p', {}, el('b', { class: 'sp', text: 'Question: ' }), J.text(it.qtTk, { tap })));
    if (it.type === 'elresp' || it.type === 'elpic') J.append(box, el('ol', { class: 'spoken' }, it.chTk.map((c) => el('li', {}, J.text(c, { tap })))));
    return box;
  }
  const SPOKEN = new Set(['lutter', 'lquick', 'elresp', 'elpic']);
  J.SPOKEN = SPOKEN;
  // Choices: printed for 課題理解 and ポイント理解, only numbers for the spoken ones.
  J.listenChoices = (it) => (SPOKEN.has(it.type) ? { ...it, ch: it.ch.map((_, i) => t('choiceN', { n: i + 1 })) } : it);
  // What a listening question shows before answering: the printed question, or for an English picture
  // question its picture (emoji; the Japanese description comes with the script after answering).
  J.listenStem = (it) => {
    if (it.type === 'ltask' || it.type === 'lpoint') return el('p', { class: 'stem jp', lang: 'ja', text: it.qt });
    if (it.type === 'eldial' || it.type === 'elpass') return el('p', { class: 'stem en', lang: 'en', text: it.qt });
    if (it.type === 'elpic') return el('div', { class: 'card scene-card' }, el('span', { class: 'fine', text: t('picture') }), el('p', { class: 'pic', role: 'img', 'aria-label': t('picture'), text: it.pic || '' }));
    return null;
  };

  J.views.listening = async (main, id) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const list = await J.levelData(lv, 'listening');
    if (!id) {
      J.append(main, pageHead(t('listeningTitle'), t('listeningLede'), '#/practice'));
      for (const q of J.typesOf(lv, J.LISTEN_TYPES)) {
        const items = list.filter((x) => x.type === q);
        if (!items.length) continue;
        J.append(main, el('h2', { text: typeName(q) }), el('p', { class: 'fine', text: t('typeHelp_' + q) }),
          el('div', { class: 'list' }, items.map((it, k) => el('a', { class: 'row-link', href: '#/listening/' + it.id },
            el('span', { class: 'rl-main' }, el('b', { text: t('itemN', { n: k + 1 }) }), el('span', { class: J.isEn(it) ? 'fine' : 'fine jp', lang: J.isEn(it) ? 'en' : 'ja', text: it.type === 'lquick' ? '' : it.qt || '' })),
            J.store.itemState(it.id) !== undefined ? el('span', { class: 'chip ok', text: t('done') }) : null, J.icon('next')))));
      }
      return;
    }
    const it = list.find((x) => x.id === id);
    if (!it) { J.go('#/listening'); return; }
    const same = list.filter((x) => x.type === it.type);
    const nextOne = same[(same.indexOf(it) + 1) % same.length];
    const hasVoice = await J.audio.ready();
    const status = el('p', { class: 'fine', role: 'status' });
    const scriptBox = el('div', { hidden: hasVoice });
    const playBtn = el('button', { class: 'btn primary', type: 'button', id: 'play', onclick: async () => {
      if (J.audio.speaking()) { J.audio.stop(); return; }
      playBtn.textContent = t('stop');
      status.textContent = t('playing');
      await J.audio.play(J.listenParts(it));
      playBtn.textContent = t('playAgain');
      status.textContent = '';
    } }, t('play'));
    J.append(main, pageHead(typeName(it.type), t('typeHelp_' + it.type), '#/listening'));
    const box = el('div', { class: 'narrow stack' });
    J.append(main, box);
    if (!hasVoice) J.append(box, el('div', { class: 'card note', id: 'no-voice' }, el('p', { text: t('noVoice') })));
    else J.append(box, el('div', { class: 'row2' }, playBtn), status);
    if (!hasVoice) J.append(scriptBox, J.scriptNode(it, { practice: true, level: lv, pre: J.isEn(it) }));
    J.append(box, scriptBox);
    J.append(box, J.listenStem(it));
    J.append(box, J.practiceQuestion(J.listenChoices(it), { level: lv, qtype: it.type, stem: null, onAnswered: (ok, wrap) => {
      J.audio.stop();
      J.replace(scriptBox, el('h3', { text: t('script') }), J.scriptNode(it, { practice: true, level: lv }));
      scriptBox.hidden = false;
      J.append(wrap, el('a', { class: 'btn primary', href: '#/listening/' + nextOne.id, id: 'next-item', text: t('nextItem') }));
    } }));
  };

  // ── Words, kanji, grammar ───────────────────────────────────────────────────

  J.views.words = async (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const words = await J.levelData(lv, 'words');
    const en = J.isEiken(lv);
    const input = el('input', { type: 'search', id: 'word-search', placeholder: t('searchWords'), 'aria-label': t('searchWords'), autocomplete: 'off' });
    const list = el('div', { class: 'list words' });
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      const hits = words.filter((w) => !q || w.w.toLowerCase().includes(q) || (w.r || '').includes(q) || w.m.some((m) => m.toLowerCase().includes(q))).slice(0, 80);
      J.replace(list, ...hits.map((w) => el('button', { class: 'row-link word-row', type: 'button', onclick: (e) => (en ? openEnWord : openWord)(w, lv, e.currentTarget) },
        en ? el('span', { class: 'en wr', lang: 'en' }, el('b', { text: w.w }), w.ipa ? el('span', { class: 'dim ipa', text: `/${w.ipa}/` }) : null)
          : el('span', { class: 'jp wr', lang: 'ja' }, el('b', { text: w.w }), w.r ? el('span', { class: 'dim', text: w.r }) : null),
        el('span', { class: 'fine', lang: en ? 'ja' : null, text: w.m.join(en ? '、' : '; ') }),
        J.store.card(w.card) && !J.store.card(w.card).s.gone ? el('span', { class: 'chip ok', text: t('inReview') }) : null)));
      if (!hits.length) J.append(list, el('p', { class: 'fine', text: t('noMatches') }));
    };
    input.addEventListener('input', draw);
    J.append(main, pageHead(t('wordsTitle'), t('wordsLede', { n: words.length, lv: J.lvName(lv) }), '#/practice'), input, en ? el('p', { class: 'fine', text: t('gradeEstimate') }) : null, list);
    draw();
  };
  // An English list word: the word sheet, plus its example sentences with Japanese (Tatoeba, with credits).
  async function openEnWord(w, lv, from) {
    const lex = await J.levelData(lv, 'lex');
    const entries = { ...lex.entries, [w.id]: lex.entries[w.id] || w };
    const examples = w.ex.length ? [el('h3', { text: t('examples') }), ...w.ex.map((x) => el('div', { class: 'example' },
      el('p', { class: 'en', lang: 'en' }, J.text(x.tk, { tap: lv })),
      el('p', { class: 'fine', lang: 'ja', text: x.ja }),
      el('p', { class: 'credit' }, t('tatoebaByE', { en: x.by || t('unknownAuthor'), ja: x.jaBy || t('unknownAuthor') }), ' ',
        el('a', { href: `https://tatoeba.org/en/sentences/show/${x.id}`, target: '_blank', rel: 'noopener', text: '#' + x.id }))))] : [];
    J.openSheet('w-title', (sheet) => J.append(sheet, ...J.enWordPanel({ s: w.w, k: w.id }, entries, lv, examples)), { returnFocus: from });
  }
  // A list word: its entry, plus its example sentences (each word tappable, with the author's credit).
  async function openWord(w, lv, from) {
    const lex = await J.levelData(lv, 'lex');
    const entry = lex.entries[w.id];
    J.openSheet('wl-title', (sheet) => {
      const add = el('button', { class: 'btn primary', type: 'button', id: 'add-card' }, t('addToReview'));
      const toDeck = J.deckAdd({ front: w.w, reading: w.r && w.r !== w.w ? w.r : '', back: w.m.join('; ') }, 'ja');
      const has = () => J.store.card(w.card) && !J.store.card(w.card).s.gone;
      const sync = () => { add.disabled = has(); add.textContent = has() ? t('inReview') : t('addToReview'); add.classList.toggle('primary', !has()); };
      add.onclick = () => { J.store.putCard(w.card, J.srs.fresh(), lv); sync(); J.toast(t('addedToReview')); };
      sync();
      J.append(sheet,
        el('div', { class: 'w-head' }, el('h2', { id: 'wl-title', class: 'jp big', lang: 'ja', text: w.w }), w.r && el('span', { class: 'jp reading', lang: 'ja', text: w.r }),
          el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), onclick: () => J.audio.word(w.r || w.w).then((ok) => { if (ok === false) J.toast(t('noVoiceShort')); }) }, J.icon('speak'))),
        el('div', { class: 'chips' }, el('span', { class: 'chip lv' }, lv), entry && entry.p && el('span', { class: 'chip' }, t('pos_' + entry.p.replace(/-/g, '')))),
        el('ol', { class: 'meanings' }, w.m.map((m) => el('li', { text: m }))),
        entry && entry.m.length > 0 && el('details', {}, el('summary', { text: t('moreMeanings') }), el('ol', { class: 'meanings' }, entry.m.map((m) => el('li', { text: m })))),
        w.ex.length ? el('h3', { text: t('examples') }) : null,
        ...w.ex.map((x) => el('div', { class: 'example' },
          el('p', { class: 'jp', lang: 'ja' }, J.text(x.tk, { tap: lv, ruby: true })),
          el('p', { class: 'fine', lang: 'en', text: x.en }),
          el('p', { class: 'credit' }, t('tatoebaBy', { ja: x.by || t('unknownAuthor'), en: x.enBy || t('unknownAuthor') }), ' ',
            el('a', { href: `https://tatoeba.org/en/sentences/show/${x.id}`, target: '_blank', rel: 'noopener', text: '#' + x.id })))),
        add, toDeck,
        el('button', { class: 'btn quiet', type: 'button', text: t('close'), onclick: J.closeSheet }),
        el('p', { class: 'credit' }, t('dictCredit'), ' ', el('a', { href: '#/credits', text: t('sources') })));
    }, { returnFocus: from });
  }

  J.views.kanji = async (main) => {
    if (needLevel(main)) return;
    if (S.eiken()) { J.go('#/practice'); return; }
    const lv = S.level();
    const list = await J.levelData(lv, 'kanji');
    J.append(main, pageHead(t('kanjiTitle'), t('kanjiLede', { n: list.length, lv }), '#/practice'),
      el('div', { class: 'kanji-grid' }, list.map((k) => el('button', { class: 'kanji-tile', type: 'button', 'data-c': k.c,
        onclick: (e) => J.showKanji(k.c, lv, e.currentTarget) },
        el('span', { class: 'jp kc', lang: 'ja', text: k.c }), el('span', { class: 'km', text: k.m.slice(0, 2).join(', ') })))));
  };

  J.views.grammar = async (main, id) => {
    if (needLevel(main)) return;
    if (S.eiken()) { J.go('#/practice'); return; }
    const lv = S.level();
    const list = await J.levelData(lv, 'grammar');
    if (!id) {
      const input = el('input', { type: 'search', placeholder: t('searchGrammar'), 'aria-label': t('searchGrammar'), autocomplete: 'off' });
      const box = el('div', { class: 'list' });
      const draw = () => {
        const q = input.value.trim().toLowerCase();
        J.replace(box, ...list.filter((g) => !q || g.pat.includes(q) || g.m.toLowerCase().includes(q)).map((g) => el('a', { class: 'row-link', href: '#/grammar/' + g.id },
          el('span', { class: 'rl-main' }, el('b', { class: 'jp', lang: 'ja', text: g.pat }), el('span', { class: 'fine', text: g.m })), J.icon('next'))));
      };
      input.addEventListener('input', draw);
      J.append(main, pageHead(t('grammarTitle'), t('grammarLede', { n: list.length, lv }), '#/practice'), input, box);
      draw();
      return;
    }
    const g = list.find((x) => x.id === id);
    if (!g) { J.go('#/grammar'); return; }
    const has = () => J.store.card(g.card) && !J.store.card(g.card).s.gone;
    const add = el('button', { class: 'btn' + (has() ? '' : ' primary'), type: 'button', id: 'add-card', disabled: has(), text: has() ? t('inReview') : t('addToReview'),
      onclick: () => { J.store.putCard(g.card, J.srs.fresh(), lv); add.disabled = true; add.textContent = t('inReview'); add.classList.remove('primary'); J.toast(t('addedToReview')); } });
    const exBox = el('div', { class: 'stack' });
    J.replace(exBox, ...g.ex.map((x) => el('div', { class: 'example' },
      el('p', { class: 'jp', lang: 'ja' }, J.text(x.tk, { tap: lv, ruby: true })), el('p', { class: 'fine', lang: 'en', text: x.en }), J.sourceLine(x))));
    J.append(main, pageHead(g.pat, null, '#/grammar'), el('div', { class: 'narrow stack' },
      el('div', { class: 'card stack' }, el('p', { class: 'big-note', lang: 'en', text: g.m }), el('p', { lang: 'en', text: g.note }),
        J.lang === 'ja' ? el('p', { class: 'fine', text: t('explainInEnglish') }) : null),
      el('div', { class: 'row-between' }, el('h2', { text: t('examples') }), furiganaSwitch()), exBox, add));
  };

  // ── Review cards ────────────────────────────────────────────────────────────

  async function cardFace(id, lv) {
    const level = lv || S.level();
    if (![...J.LEVELS, ...J.E_LEVELS].includes(level)) return null;
    const [kind, key] = [id[0], id.slice(2)];
    if (kind === 'e') {
      const lex = await J.levelData(level, 'lex');
      const e = lex.entries[key];
      if (!e) return null;
      return { front: e.w, reading: e.ipa ? `/${e.ipa}/` : '', back: e.m.join('、'), kind: t('cardWord'), en: true };
    }
    if (kind === 'w') {
      const lex = await J.levelData(level, 'lex');
      const e = lex.entries[key] || (await J.levelData(level, 'words')).find((w) => w.card === id);
      if (!e) return null;
      return { front: e.w, reading: e.r, back: e.m.join(' / '), kind: t('cardWord') };
    }
    if (kind === 'k') {
      const lex = await J.levelData(level, 'lex');
      const kl = await J.levelData(level, 'kanji');
      const k = kl.find((x) => x.c === key) || lex.kanji[key] || {};
      return { front: key, reading: [...(k.on || []), ...(k.kun || [])].slice(0, 4).join('、'), back: (k.m || []).join(', '), kind: t('cardKanji') };
    }
    if (kind === 'g' && J.isEiken(level)) return J.questionFace(level, key);
    const gl = await J.levelData(level, 'grammar');
    const g = gl.find((x) => x.id === key);
    if (!g) return null;
    return { front: g.pat, reading: '', back: g.m, kind: t('cardGrammar'), example: g.ex[0] };
  }

  J.views.review = async (main) => {
    if (needLevel(main)) return;
    const queue = J.shuffle(J.srs.due()).slice(0, 50);
    const total = J.store.liveCards().length;
    const head = pageHead(t('reviewTitle'), t('reviewLede'), '#/decks');
    J.append(main, head);
    const box = el('div', { class: 'narrow stack review-box' });
    J.append(main, box);
    if (!total) {
      J.append(box, el('div', { class: 'card stack' }, el('p', { text: t('noCardsYet') }),
        el('button', { class: 'btn primary', type: 'button', id: 'add-starter', text: t('addStarter', { lv: J.lvName(S.level()) }), onclick: async () => {
          const words = await J.levelData(S.level(), 'words');
          let n = 0;
          for (const w of words) {
            if (n >= 20) break;
            if (!J.store.card(w.card)) { J.store.putCard(w.card, J.srs.fresh(), S.level()); n++; }
          }
          J.toast(t('addedN', { n }));
          J.route();
        } }),
        el('a', { class: 'btn', href: '#/words', text: t('browseWords') })));
      return;
    }
    if (!queue.length) {
      const next = Math.min(...J.store.liveCards().map(([, c]) => c.s.due));
      J.append(box, el('div', { class: 'card stack', id: 'review-clear' }, el('p', { class: 'big-note', text: t('allDone') }),
        el('p', { text: t('nextDue', { when: J.spanText(next - Date.now()) }) }), el('p', { class: 'fine', text: t('cardCount', { n: total }) })));
      return;
    }
    let i = 0;
    let shown = 0;
    let right = 0;
    let graded = 0;
    const hadToday = S.streak().today;
    const bar = el('span', { class: 'lprog-fill' });
    const prog = el('div', { class: 'lprog narrow', role: 'progressbar', 'aria-label': t('reviewTitle'), 'aria-valuemin': '0', 'aria-valuemax': String(queue.length) }, bar);
    main.insertBefore(prog, box);
    const show = async () => {
      bar.style.width = `${Math.round((100 * i) / queue.length)}%`;
      prog.setAttribute('aria-valuenow', String(i));
      if (i >= queue.length) {
        // Grading a card counts as an answer (Good or Easy as right), so reviews earn XP and keep the streak.
        if (graded) { J.complete(main, { title: t('reviewDoneTitle'), right, n: graded, hadToday, doneHref: '#/home' }); return; }
        if (shown) { J.route(); return; }
        // Every due card belongs to study data this version doesn't have: don't loop.
        J.replace(box, el('div', { class: 'card stack', id: 'review-clear' }, el('p', { class: 'big-note', text: t('allDone') }),
          el('p', { class: 'fine', text: t('cardsMissing', { n: queue.length }) })));
        return;
      }
      const [id, c] = queue[i];
      let face = null, pv = null;
      try {
        face = await cardFace(id, c.lv);
        pv = J.srs.preview(c.s);
        if (!pv.every(Number.isFinite)) face = null;
      } catch (e) {
        // Study data that didn't load can be tried again; a card that can't be read is passed over.
        if (e.offline) {
          J.replace(box, el('div', { class: 'card stack', id: 'review-failed' }, el('p', { text: t('loadFailed') }), el('button', { class: 'btn', type: 'button', text: t('tryAgain'), onclick: show })));
          return;
        }
        face = null;
      }
      if (!face) { i++; show(); return; }
      shown++;
      // A question card (English course) shows the question and its choices, then the answer in English
      // with the Japanese and the explanation.
      const qcard = face.sub !== undefined;
      const answer = el('div', { class: 'card-back', hidden: true },
        face.reading ? el('p', { class: face.en ? 'ipa reading' : 'jp reading', lang: face.en ? null : 'ja', text: face.reading }) : null,
        el('p', { class: 'big-note', lang: qcard ? 'en' : face.en ? 'ja' : null, text: face.back }),
        qcard && face.note ? el('p', { class: 'fine qnote', lang: 'ja', text: face.note }) : null,
        face.example ? el('p', { class: 'jp', lang: 'ja' }, J.text(face.example.tk, { ruby: true })) : null);
      const grades = el('div', { class: 'grades', hidden: true }, [1, 2, 3, 4].map((g) => el('button', { class: 'btn grade g' + g, type: 'button', 'data-g': g, onclick: () => {
        J.store.putCard(id, J.srs.rate(c.s, g), c.lv);
        S.answer(c.lv || S.level(), 'srs', g >= 3);
        if (g >= 3) right++;
        graded++;
        i++;
        show();
      } }, el('b', { text: t('grade' + g) }), el('span', { text: J.spanText(pv[g - 1]) }))));
      const showBtn = el('button', { class: 'btn primary', type: 'button', id: 'show-answer', text: t('showAnswer'), onclick: () => {
        answer.hidden = false; grades.hidden = false; showBtn.hidden = true;
        grades.querySelector('[data-g="3"]').focus({ preventScroll: true });
      } });
      J.replace(box, el('p', { class: 'fine', text: t('reviewCount', { i: i + 1, n: queue.length }) }),
        el('div', { class: 'flash card' },
          el('span', { class: 'chip', text: face.kind }),
          el('p', { class: (face.en && !face.frontJa ? 'en front' : 'jp front') + (qcard ? ' qfront' : ''), lang: face.en && !face.frontJa ? 'en' : 'ja', text: face.front }),
          qcard && face.sub ? el('p', { class: 'fine qsub', lang: 'en', text: face.sub }) : null,
          qcard && !face.play ? null : el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), onclick: () => (Array.isArray(face.play) ? J.audio.play(face.play) : J.audio.word(face.play || (face.reading && id[0] === 'w' ? face.reading : face.front))) }, J.icon('speak')),
          answer),
        showBtn, grades,
        el('button', { class: 'btn quiet', type: 'button', text: t('removeCard'), onclick: () => { J.store.removeCard(id); i++; show(); } }));
      showBtn.focus({ preventScroll: true });
    };
    show();
  };

  // ── Progress ────────────────────────────────────────────────────────────────

  J.views.progress = (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const acc = accuracy(lv);
    const sec = {};
    for (const [q, [r, n]] of Object.entries(acc)) {
      if (!J.SECTION_OF[q]) continue;            // review-card grades count for XP, not for a section
      const s = (sec[J.SECTION_OF[q]] = sec[J.SECTION_OF[q]] || [0, 0]);
      s[0] += r; s[1] += n;
    }
    const bar = (r, n) => el('span', { class: 'bar', role: 'img', 'aria-label': `${Math.round(100 * r / n)}%` }, el('span', { style: { width: `${Math.round(100 * r / n)}%` } }));
    const streak = S.streak();
    const days = {};
    for (const [d, , , , n] of S.allStats()) days[d] = (days[d] || 0) + Number(n);
    const last14 = [...Array(14)].map((_, k) => J.addDays(J.today(), k - 13));
    J.append(main, pageHead(t('progressTitle'), t('progressLede', { lv: J.lvName(lv) }), '#/more'),
      el('div', { class: 'grid3' },
        el('div', { class: 'stat' }, el('b', { text: t('streakDays', { n: streak.days }) }), el('span', { text: t('streakLabel') })),
        el('div', { class: 'stat' }, el('b', { text: t('cardCount', { n: J.store.liveCards().length }) }), el('span', { text: t('dueCards', { n: J.srs.due().length }) })),
        el('div', { class: 'stat' }, el('b', { text: t('testsTaken', { n: S.results().filter((r) => r.l === lv).length }) }), el('span', { text: J.lvName(lv) }))),
      el('h2', { text: t('last14') }),
      el('div', { class: 'days', role: 'img', 'aria-label': t('last14') }, last14.map((d) => el('span', { class: 'day' + (days[d] ? ' on' : ''), title: `${d}: ${days[d] || 0}` },
        el('span', { class: 'dn', text: String(Number(d.slice(8))) })))),
      el('h2', { text: t('bySection') }),
      el('div', { class: 'list' }, ['vocab', 'grammar', 'reading', 'listening'].map((s) => el('div', { class: 'row-static' },
        el('b', { text: t('sec_' + s) }), sec[s] ? bar(sec[s][0], sec[s][1]) : null,
        el('span', { class: 'fine', text: sec[s] ? t('pctOf', { p: Math.round(100 * sec[s][0] / sec[s][1]), n: sec[s][1] }) : t('notYet') })))),
      el('h2', { text: t('byType') }),
      el('div', { class: 'list' }, J.typesOf(lv, [...J.VOCAB_TYPES, ...J.GRAMMAR_TYPES, ...J.READING_TYPES, ...J.LISTEN_TYPES, 'elpair'])
        .filter((q) => acc[q] || !((q === 'usage' && lv === 'N5') || (q === 'eread' && lv === 'E5'))).map((q) => el('a', { class: 'row-static link', href: practiceHref(q) },
        el('span', { text: typeName(q) }), acc[q] ? bar(acc[q][0], acc[q][1]) : null,
        el('span', { class: 'fine', text: acc[q] ? t('pctOf', { p: Math.round(100 * acc[q][0] / acc[q][1]), n: acc[q][1] }) : t('notYet') })))));
  };
  const practiceHref = (q) => (J.READING_TYPES.includes(q) || q === 'erq' ? '#/reading' : J.LISTEN_TYPES.includes(q) ? '#/listening' : q === 'ewrite' ? '#/tests' : '#/drill/' + q);
  J.practiceHref = practiceHref;

  // ── Profile: streak and XP, daily goal, settings, account, credits ──────────

  J.views.more = (main) => {
    const lv = S.level();
    const eiken = S.eiken();
    const readyLv = (l) => (J.isEiken(l) ? J.READY_E.includes(l) : J.READY_LEVELS.includes(l));
    const exam = S.pref('exam') || 'next';
    const goal = J.xp.goal();
    const choice = (name, value, label, current, onPick) => el('button', { class: 'seg' + (current === value ? ' on' : ''), type: 'button', 'aria-pressed': String(current === value), 'data-v': value,
      onclick: () => { onPick(value); J.route(); } }, label);
    const user = J.account.user;
    const pstat = (icon, value, label, id) => el('div', { class: 'pstat' }, J.glyph(icon, 24, icon !== 'target'), el('b', { id, text: String(value) }), el('span', { text: label }));
    J.append(main, pageHead(t('moreTitle')),
      el('div', { class: 'narrow stack' },
        el('section', { class: 'profile-card', 'aria-label': t('moreTitle') },
          el('div', { class: 'who-row' }, el('span', { class: 'avatar big', 'aria-hidden': 'true', text: user ? (user.name || '?').slice(0, 1).toUpperCase() : 'あ' }),
            el('div', {}, el('b', { class: 'pname', text: user ? user.name : t('profileGuest') }), el('span', { class: 'fine', text: lv ? t('levelIs', { lv: J.lvName(lv) }) : '' }))),
          el('div', { class: 'pstats' },
            pstat('flame', S.streak().days, t('dayStreak'), 'p-streak'),
            pstat('star', J.bestStreak(), t('bestStreak'), 'p-best'),
            pstat('bolt', J.xp.total(), t('totalXp'), 'p-xp'),
            pstat('target', J.xp.today(), t('todayXp'), 'p-today'))),
        el('div', { class: 'card stack' },
          el('h2', { id: 'goal-label', text: t('dailyGoal') }),
          el('div', { class: 'segs goal-segs', role: 'group', 'aria-labelledby': 'goal-label' }, J.GOALS.map((n) => el('button', {
            class: 'seg goal' + (goal === n ? ' on' : ''), type: 'button', 'aria-pressed': String(goal === n), 'data-goal': n,
            onclick: () => { S.setPref('goal', n); J.route(); const b = document.querySelector(`[data-goal="${n}"]`); if (b) b.focus(); } },
            el('b', { text: `${n} XP` }), el('span', { text: t('goal_' + n) })))),
          el('p', { class: 'fine', text: t('goalNote') })),
        el('div', { class: 'card stack' },
          el('h2', { id: 'lang-label', text: t('language') }),
          el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'lang-label' },
            [['en', 'English'], ['ja', '日本語']].map(([code, name]) => el('button', { class: 'seg lang-btn' + (J.lang === code ? ' on' : ''), type: 'button', lang: code, 'data-lang': code, 'aria-pressed': String(J.lang === code),
              onclick: () => { J.setLang(code); J.route(); const b = document.querySelector(`.lang-btn[data-lang="${code}"]`); if (b) b.focus(); } }, name)))),
        el('div', { class: 'card stack', id: 'course-card' },
          el('h2', { text: t('pickCourse') }),
          J.courseButtons(S.main(), (code) => {
            J.setMain(code);
            J.go(S.level() ? '#/more' : '#/start');
            const b = document.querySelector(`[data-main="${code}"]`);
            if (b) b.focus();
          }),
          el('p', { class: 'fine', text: t('courseNote') })),
        el('div', { class: 'card stack' },
          el('h2', { id: 'lvl-label', text: t('yourLevel') }),
          el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'lvl-label' }, J.courseLevels().map((l) => readyLv(l)
            ? choice('level', l, J.lvName(l, true), lv, (v) => S.setLevel(v))
            : el('button', { class: 'seg', type: 'button', disabled: true, title: t('comingSoon') }, J.lvName(l, true)))),
          el('p', { class: 'fine', text: t('levelsLater') }),
          eiken ? [el('a', { class: 'btn', href: '#/echeck', id: 'more-echeck', text: t('takeLevelCheck') }), el('p', { class: 'fine', text: t('gradeEstimate') })] : el('a', { class: 'btn', href: '#/placement', text: t('retakePlacement') })),
        eiken ? null : el('div', { class: 'card stack' },
          el('h2', { id: 'exam-label', text: t('examCountdown') }),
          el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'exam-label' },
            choice('exam', 'next', t('examNext'), exam, (v) => S.setPref('exam', v)),
            choice('exam', 'jul', t('examJul'), exam, (v) => S.setPref('exam', v)),
            choice('exam', 'dec', t('examDec'), exam, (v) => S.setPref('exam', v))),
          el('p', { class: 'fine', text: t('examNote') })),
        eiken ? null : el('div', { class: 'card' }, furiganaSwitch()),
        el('div', { class: 'list' },
          el('a', { class: 'row-link', href: '#/account' }, el('span', { class: 'rl-main' }, el('b', { text: J.account.user ? t('yourAccount') : t('signIn') }), el('span', { class: 'fine', text: J.account.user ? J.account.user.name : t('signInWhyShort') })), J.icon('next')),
          el('a', { class: 'row-link', href: '#/progress' }, el('span', { class: 'rl-main' }, el('b', { text: t('progressTitle') })), J.icon('next')),
          eiken ? el('a', { class: 'row-link', href: '#/mistakes', id: 'more-mistakes' }, el('span', { class: 'rl-main' }, el('b', { text: t('mistakesTitle') }), el('span', { class: 'fine', text: t('mistakesSub') })), J.icon('next')) : null,
          el('a', { class: 'row-link', href: '#/officials' }, el('span', { class: 'rl-main' }, el('b', { text: t('morePractice') }), el('span', { class: 'fine', text: t('morePracticeSub') })), J.icon('next')),
          el('a', { class: 'row-link', href: '#/credits' }, el('span', { class: 'rl-main' }, el('b', { text: t('creditsTitle') }), el('span', { class: 'fine', text: t('creditsSub') })), J.icon('next'))),
        el('p', { class: 'fine', text: t('unofficialLong') })));
  };

  J.views.officials = (main) => {
    J.append(main, pageHead(t('morePractice'), null, '#/more'), el('div', { class: 'narrow stack' },
      el('div', { class: 'card stack' },
        el('p', { text: t('officialBody') }),
        el('a', { class: 'btn', href: S.eiken() ? `https://www.eiken.or.jp/eiken/exam/grade_${(S.level() || 'E5').slice(1)}/` : 'https://www.jlpt.jp/e/samples/sampleindex.html', target: '_blank', rel: 'noopener', id: 'official-link', text: t('officialLink') }),
        el('p', { class: 'fine', text: t('officialNote') }))));
  };

  J.views.credits = async (main) => {
    let meta = null;
    try { meta = await J.load('meta.json'); } catch {}
    const src = (title, body, links) => el('div', { class: 'card stack' }, el('h2', { text: title }), el('p', { text: body }),
      el('p', {}, links.map(([label, href], k) => [k ? ' · ' : '', el('a', { href, target: '_blank', rel: 'noopener', text: label })])));
    // The learner's own course first.
    const eikenPart = [
      el('h2', { id: 'credits-eiken', text: t('creditEikenTitle') }),
      el('div', { class: 'card note stack' }, el('p', { text: t('unofficialEiken') }), el('p', { class: 'fine', text: t('betaEiken') }), el('p', { class: 'fine', text: t('gradeEstimate') })),
      src('CEFR-J Wordlist', t('creditCefrj'), [['CEFR-J', 'https://www.cefr-j.org/download.html'], [t('licence'), 'https://www.cefr-j.org/download.html']]),
      src('NGSL', t('creditNgsl'), [['NGSL', 'https://www.newgeneralservicelist.com/'], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']]),
      src('JMdict', t('creditJmdictE'), [['EDRDG', 'https://www.edrdg.org/'], [t('licence'), 'https://www.edrdg.org/edrdg/licence.html']]),
      src('EJDict', t('creditEjdict'), [['EJDict-hand', 'https://github.com/kujirahand/EJDict'], ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/']]),
      src('CMUdict', t('creditCmudict'), [['CMUdict', 'https://github.com/cmusphinx/cmudict'], [t('licence'), 'https://github.com/cmusphinx/cmudict/blob/master/LICENSE']]),
      src('Tatoeba', t('creditTatoebaE'), [['Tatoeba', 'https://tatoeba.org/'], ['CC BY 2.0 FR', 'https://creativecommons.org/licenses/by/2.0/fr/']]),
      el('div', { class: 'card stack' }, el('h2', { text: t('creditOursTitle') }), el('p', { text: t('creditOursE') })),
    ];
    const jlptPart = [
      el('h2', { text: t('creditJlptTitle') }),
      el('div', { class: 'card note stack' }, el('p', { text: J.tRaw('unofficialLong') }), el('p', { class: 'fine', text: J.tRaw('betaLong') })),
      src('JMdict / EDICT, KANJIDIC2', t('creditEdrdg'), [['EDRDG', 'https://www.edrdg.org/'], ['JMdict', 'https://www.edrdg.org/jmdict/j_jmdict.html'], ['KANJIDIC2', 'https://www.edrdg.org/wiki/KANJIDIC_Project.html'], [t('licence'), 'https://www.edrdg.org/edrdg/licence.html']]),
      src('KanjiVG', t('creditKanjivg'), [['KanjiVG', 'https://kanjivg.tagaini.net/'], ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/']]),
      src('Tatoeba', t('creditTatoeba'), [['Tatoeba', 'https://tatoeba.org/'], ['CC BY 2.0 FR', 'https://creativecommons.org/licenses/by/2.0/fr/']]),
      src('OpenJLPT', t('creditOpenjlpt'), [['OpenJLPT', 'https://github.com/evanclan/OpenJLPT'], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']]),
      src(t('creditWallerTitle'), t('creditWaller'), [['tanos.co.uk', 'https://www.tanos.co.uk/jlpt/']]),
      src('SudachiPy / SudachiDict', t('creditSudachi'), [['SudachiDict', 'https://github.com/WorksApplications/SudachiDict'], ['Apache-2.0', 'https://www.apache.org/licenses/LICENSE-2.0']]),
      src(t('creditFsrsTitle'), t('creditFsrs'), [['open-spaced-repetition', 'https://github.com/open-spaced-repetition']]),
      el('div', { class: 'card stack' }, el('h2', { text: t('creditOursTitle') }), el('p', { text: t('creditOurs') })),
      el('h2', { text: t('creditBanksTitle') }),
      src('JLPTSuccess', t('creditJls'), [['JLPTSuccess', 'https://github.com/gauravhq/JLPTSuccess'], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/']]),
      src('Japanese AI Coach bank', t('creditAic'), [['Japanese-AI-Coach-bank', 'https://github.com/Aymeric-Dcn/Japanese-AI-Coach-bank'], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], ['Tatoeba', 'https://tatoeba.org/']]),
      src('Hanabira', t('creditHnb'), [['hanabira.org', 'https://hanabira.org'], ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/']]),
    ];
    J.append(main, pageHead(t('creditsTitle'), t('creditsLede'), '#/more'), el('div', { class: 'narrow stack' },
      ...(S.eiken() ? [eikenPart, jlptPart] : [jlptPart, eikenPart]),
      meta && el('p', { class: 'fine', text: t('dataVersion', { v: meta.version, jm: meta.jmdict || '' }) })));
  };
})();
