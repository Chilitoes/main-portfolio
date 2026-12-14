// Screens: shell, first run, placement quiz, home, practice (drills, reading, listening, words,
// kanji, grammar), review cards, progress, settings, credits.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;

  // ── Shell ───────────────────────────────────────────────────────────────────

  const TABS = [['home', 'home'], ['practice', 'practice'], ['review', 'review'], ['tests', 'test'], ['more', 'more']];
  const TAB_OF = { drill: 'practice', reading: 'practice', listening: 'practice', words: 'practice', kanji: 'practice', grammar: 'practice',
    mock: 'tests', result: 'tests', progress: 'home', placement: 'home', start: 'home', account: 'more', credits: 'more', officials: 'more' };
  // During a mock test the tab bar and the account link are hidden (J.setFocus(true)).
  J.setFocus = (on) => document.getElementById('app').classList.toggle('focus', !!on);
  // Furigana is drawn everywhere it is allowed and hidden with one class, so the switch works at once.
  J.applyFurigana = () => document.documentElement.classList.toggle('fg-off', !S.pref('furigana'));
  J.renderShell = () => {
    J.applyFurigana();
    const app = document.getElementById('app');
    const tab = TAB_OF[J.current] || J.current;
    const due = J.srs.due().length;
    const lv = S.level();
    const header = el('header', { class: 'top' },
      el('a', { class: 'brand', href: '#/home' }, logo(), el('span', { class: 'name', text: t('appName') })),
      el('span', { class: 'chip beta', title: t('betaTitle') }, t('beta')),
      el('span', { class: 'spacer' }),
      lv && el('a', { class: 'chip lv link', href: '#/more', 'aria-label': t('levelIs', { lv }) }, lv),
      el('a', { class: 'me', href: '#/account', 'aria-label': J.account.user ? t('yourAccount') : t('signIn') },
        J.account.user ? el('span', { class: 'avatar', text: (J.account.user.name || '?').slice(0, 1).toUpperCase() }) : el('span', { class: 'signin-link', text: t('signIn') })));
    const nav = el('nav', { class: 'tabs', 'aria-label': t('mainNav') }, TABS.map(([name, ic]) =>
      el('a', { href: '#/' + name, class: 'tab' + (tab === name ? ' on' : ''), 'aria-current': tab === name ? 'page' : null },
        J.icon(ic), el('span', { text: t('tab_' + name) }), name === 'review' && due > 0 ? el('span', { class: 'badge', text: due > 99 ? '99+' : due }) : null)));
    app.replaceChildren(header, el('main', { id: 'main', tabindex: '-1' }), nav);
    J.setFocus(false);
  };
  function logo() {
    // Three rising steps (the levels) and a small seal: the app's own mark.
    const s = J.svg('svg', { viewBox: '0 0 32 32', width: 28, height: 28, 'aria-hidden': 'true', class: 'logo' });
    s.append(J.svg('rect', { x: 1, y: 1, width: 30, height: 30, rx: 8, fill: '#2B4C9B' }),
      J.svg('path', { d: 'M7 24h5v-5h5v-5h5v-5h3v15z', fill: '#fff' }),
      J.svg('circle', { cx: 10.5, cy: 10.5, r: 3, fill: '#E0573A' }));
    return s;
  }
  document.addEventListener('jlpt-synced', () => { if (J.current && !J.sheetOpen()) refreshBadge(); });
  function refreshBadge() {
    const tab = document.querySelector('.tab[href="#/review"]');
    if (!tab) return;
    const due = J.srs.due().length;
    let b = tab.querySelector('.badge');
    if (!due) { if (b) b.remove(); return; }
    if (!b) { b = el('span', { class: 'badge' }); tab.append(b); }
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

  J.views.start = (main) => {
    main.append(el('div', { class: 'narrow stack' },
      el('h1', { text: t('welcomeTitle') }),
      el('p', { text: t('welcomeBody') }),
      el('p', { class: 'fine', text: t('unofficialShort') }),
      el('h2', { text: t('pickLevel') }),
      el('div', { class: 'levels' }, J.LEVELS.map((lv) => {
        const ready = J.READY_LEVELS.includes(lv);
        return el('button', { class: 'level-btn', type: 'button', disabled: !ready, 'data-level': lv, onclick: () => { S.setPref('level', lv); J.go('#/home'); } },
          el('b', { text: lv }), el('span', { text: ready ? t('levelDesc_' + lv) : t('comingSoon') }));
      })),
      el('div', { class: 'card stack' },
        el('h2', { text: t('notSure') }),
        el('p', { text: t('placementPitch') }),
        el('a', { class: 'btn primary', href: '#/placement', id: 'start-placement', text: t('takePlacement') })),
      el('p', { class: 'fine' }, t('haveAccount'), ' ', el('a', { href: '#/account', text: t('signIn') }))));
  };

  // ── Placement quiz: 10 minutes, N5 and N4 questions; suggests a level ───────

  J.views.placement = async (main) => {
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
      main.replaceChildren(el('div', { class: 'narrow stack', id: 'placement-result' },
        el('h1', { text: t('placementDone') }),
        el('div', { class: 'card stack' },
          ['N5', 'N4'].filter((lv) => score[lv]).map((lv) => el('p', {}, el('b', { text: lv + ': ' }), t('rightOf', { r: score[lv][0], n: score[lv][1] }))),
          el('p', { class: 'big-note', text: t('suggestLevel', { lv: suggest }) }),
          el('p', { class: 'fine', text: t(suggest === 'N4' ? 'suggestWhyN4' : 'suggestWhyN5') })),
        el('button', { class: 'btn primary', type: 'button', id: 'use-suggested', text: t('startWith', { lv: suggest }), onclick: () => { S.setPref('level', suggest); J.go('#/home'); } }),
        J.READY_LEVELS.includes(other) && el('button', { class: 'btn', type: 'button', text: t('startWith', { lv: other }), onclick: () => { S.setPref('level', other); J.go('#/home'); } })));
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
    main.append(el('div', { class: 'narrow stack' },
      el('div', { class: 'sticky-bar' }, el('h1', { text: t('placementTitle') }), timer),
      el('p', { text: t('placementHow', { n: items.length, m: data.minutes }) }),
      list,
      el('button', { class: 'btn primary', type: 'button', id: 'placement-finish', text: t('finish'), onclick: () => {
        const blank = answers.filter((a) => a === null).length;
        if (blank && !confirm(t('unansweredQ', { n: blank }))) return;
        finish();
      } })));
  };

  // ── Home ────────────────────────────────────────────────────────────────────

  J.views.home = (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const due = J.srs.due().length;
    const streak = S.streak();
    const exam = J.nextExam(S.pref('exam'));
    const today = S.allStats().filter((r) => r[0] === J.today()).reduce((a, r) => a + Number(r[4]), 0);
    main.append(
      el('div', { class: 'hero' },
        el('h1', { text: t('homeTitle', { lv }) }),
        el('p', { class: 'fine', text: t('homeSub') })),
      el('div', { class: 'grid3' },
        el('div', { class: 'stat' }, J.icon('flame'), el('b', { id: 'streak', text: t('streakDays', { n: streak.days }) }), el('span', { text: streak.today ? t('streakToday') : t('streakKeep') })),
        el('a', { class: 'stat link', href: '#/review' }, J.icon('review'), el('b', { text: t('dueCards', { n: due }) }), el('span', { text: t('reviewNow') })),
        exam && el('a', { class: 'stat link', href: '#/more' }, J.icon('calendar'), el('b', { id: 'countdown', text: t('daysToExam', { n: exam.days }) }),
          el('span', { text: t('examOn', { date: exam.date.toLocaleDateString(J.lang === 'ja' ? 'ja-JP' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }) }) }))),
      el('p', { class: 'fine', text: t('answeredToday', { n: today }) }),
      el('h2', { text: t('keepGoing') }),
      el('div', { class: 'grid2' },
        bigLink('#/practice', 'practice', t('tab_practice'), t('practiceSub')),
        bigLink('#/tests', 'test', t('mockTests'), t('mockSub')),
        bigLink('#/reading', 'book', t('readingTitle'), t('readingSub')),
        bigLink('#/listening', 'ear', t('listeningTitle'), t('listeningSub')),
        bigLink('#/progress', 'calendar', t('progressTitle'), t('progressSub')),
        bigLink('#/words', 'search', t('wordsTitle'), t('wordsSub'))),
      !J.account.user && el('div', { class: 'card note' }, el('p', { text: t('guestBanner') }), el('a', { class: 'btn', href: '#/account', text: t('signInToSync') })));
  };
  const bigLink = (href, ic, title, sub) => el('a', { class: 'big-link', href }, J.icon(ic, 26), el('b', { text: title }), el('span', { text: sub }));

  // ── Practice hub ────────────────────────────────────────────────────────────

  J.views.practice = async (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const drills = await J.levelData(lv, 'drills');
    const acc = accuracy(lv);
    const row = (q, href, count) => el('a', { class: 'row-link', href, 'data-type': q },
      el('span', { class: 'rl-main' }, el('b', { text: typeName(q) }), el('span', { class: 'fine', text: t('typeHelp_' + q) })),
      el('span', { class: 'rl-side' }, acc[q] ? el('span', { class: 'chip', text: `${Math.round(100 * acc[q][0] / acc[q][1])}%` }) : null,
        el('span', { class: 'fine', text: t('nQuestions', { n: count }) })), J.icon('next'));
    const vocab = J.VOCAB_TYPES.filter((q) => drills[q]);
    const grammar = J.GRAMMAR_TYPES.filter((q) => drills[q]);
    main.append(pageHead(t('practiceTitle', { lv }), t('practiceLede')),
      el('h2', { text: t('sec_vocab') }), el('div', { class: 'list' }, vocab.map((q) => row(q, `#/drill/${q}`, drills[q].length))),
      el('h2', { text: t('sec_grammar') }), el('div', { class: 'list' }, grammar.map((q) => row(q, `#/drill/${q}`, q === 'textg' ? drills[q].reduce((a, b) => a + b.qs.length, 0) : drills[q].length))),
      el('h2', { text: t('sec_reading_listening') }),
      el('div', { class: 'list' },
        el('a', { class: 'row-link', href: '#/reading' }, el('span', { class: 'rl-main' }, el('b', { text: t('readingTitle') }), el('span', { class: 'fine', text: t('readingSub') })), J.icon('next')),
        el('a', { class: 'row-link', href: '#/listening' }, el('span', { class: 'rl-main' }, el('b', { text: t('listeningTitle') }), el('span', { class: 'fine', text: t('listeningSub') })), J.icon('next'))),
      el('h2', { text: t('studyLists') }),
      el('div', { class: 'list' },
        el('a', { class: 'row-link', href: '#/words' }, el('span', { class: 'rl-main' }, el('b', { text: t('wordsTitle') }), el('span', { class: 'fine', text: t('wordsSub') })), J.icon('next')),
        el('a', { class: 'row-link', href: '#/kanji' }, el('span', { class: 'rl-main' }, el('b', { text: t('kanjiTitle') }), el('span', { class: 'fine', text: t('kanjiSub') })), J.icon('next')),
        el('a', { class: 'row-link', href: '#/grammar' }, el('span', { class: 'rl-main' }, el('b', { text: t('grammarTitle') }), el('span', { class: 'fine', text: t('grammarSub') })), J.icon('next'))),
      furiganaSwitch());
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

  J.views.drill = async (main, qtype) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const drills = await J.levelData(lv, 'drills');
    const bank = drills[qtype];
    if (!bank) { J.go('#/practice'); return; }
    if (qtype === 'textg') return passageSession(main, lv, qtype, pickItems(bank, 1)[0], '#/drill/textg');
    const items = pickItems(bank, 10);
    let i = 0;
    let right = 0;
    const box = el('div', { class: 'narrow stack' });
    main.append(pageHead(typeName(qtype), t('typeHelp_' + qtype), '#/practice'), box);
    const next = () => {
      if (i >= items.length) {
        box.replaceChildren(el('div', { class: 'card stack', id: 'drill-done' },
          el('h2', { text: t('setDone') }), el('p', { class: 'big-note', text: t('rightOf', { r: right, n: items.length }) }),
          el('button', { class: 'btn primary', type: 'button', text: t('anotherSet'), onclick: () => J.route() }),
          el('a', { class: 'btn', href: '#/practice', text: t('backToPractice') })));
        return;
      }
      const item = items[i];
      const nextBtn = el('button', { class: 'btn primary', type: 'button', id: 'next-q', text: i + 1 < items.length ? t('nextQ') : t('seeScore'), onclick: () => { i++; next(); window.scrollTo(0, 0); } });
      box.replaceChildren(...[
        el('p', { class: 'progress-line' }, el('span', { text: t('qOfN', { i: i + 1, n: items.length }) }), furiganaSwitch()),
        qtype === 'usage' ? el('p', { class: 'stem jp big', lang: 'ja' }, J.text(item.q, { tap: lv, ruby: true })) : null,
        el('p', { class: 'fine', text: t('ask_' + qtype) }),
        J.practiceQuestion(item, { level: lv, qtype, stem: qtype === 'usage' ? null : undefined, onAnswered: (ok, wrap) => { if (ok) right++; wrap.append(nextBtn); nextBtn.focus({ preventScroll: true }); } }),
      ].filter(Boolean));
    };
    next();
  };

  // A passage with its questions (文章の文法, 読解).
  function passageSession(main, lv, qtype, block, againHref, backHref = '#/practice') {
    const body = J.passageNode(block, { practice: true, level: lv });
    const qs = el('div', { class: 'stack' });
    let left = block.qs.length;
    let right = 0;
    const done = el('div', { class: 'card stack', id: 'passage-done', hidden: true });
    block.qs.forEach((q, k) => {
      const label = qtype === 'textg' ? `（${q.qt}）` : `${k + 1}. `;
      const stem = qtype === 'textg' ? el('p', { class: 'stem jp', lang: 'ja', text: label })
        : el('p', { class: 'stem jp', lang: 'ja' }, label, J.text(q.q, { tap: lv, ruby: true }));
      qs.append(J.practiceQuestion(q, { level: lv, qtype: block.type, stem, onAnswered: (ok) => {
        if (ok) right++;
        if (qtype === 'textg') body.fillBlank(q.qt, q.ch[q.a]);
        if (--left === 0) {
          done.replaceChildren(el('p', { class: 'big-note', text: t('rightOf', { r: right, n: block.qs.length }) }),
            el('a', { class: 'btn primary', href: againHref, text: t('anotherPassage'), onclick: () => { if (location.hash === againHref) J.route(); } }),
            el('a', { class: 'btn', href: backHref, text: t('back') }));
          done.hidden = false;
        }
      } }));
    });
    main.append(pageHead(typeName(qtype === 'textg' ? 'textg' : block.type), t('tapWordsHint'), backHref),
      el('div', { class: 'reader' }, el('div', { class: 'reader-text' }, furiganaSwitch(), body), el('div', { class: 'reader-qs' }, qs, done)));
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
    main.append(pageHead(t('readingTitle'), t('readingLede'), '#/practice'),
      el('div', { class: 'list' }, list.map((b, k) => {
        const seen = b.qs.every((q) => J.store.itemState(q.id) !== undefined);
        return el('a', { class: 'row-link', href: '#/reading/' + b.id },
          el('span', { class: 'rl-main' }, el('b', { class: 'jp', lang: 'ja', text: b.title || t('passageN', { n: k + 1 }) }),
            el('span', { class: 'fine', text: `${typeName(b.type)} · ${t('nQuestions', { n: b.qs.length })}` })),
          seen ? el('span', { class: 'chip ok', text: t('done') }) : null, J.icon('next'));
      })));
  };

  // ── Listening practice ──────────────────────────────────────────────────────

  // What is said for one listening item, in order. Used by practice and by the mock test.
  J.listenParts = (it) => {
    const parts = [];
    const nar = (tx, pause) => parts.push({ t: tx, sp: 'N', pause });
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
    const tap = opts.practice ? opts.level : null;
    const ruby = !!opts.practice;
    const sp = { M: t('spM'), F: t('spF'), N: '' };
    const box = el('div', { class: 'script jp', lang: 'ja' });
    if (it.scene) box.append(el('p', { class: 'scene' }, J.text(it.sceneTk, { tap, ruby })));
    for (const ln of it.lines) box.append(el('p', {}, sp[ln.sp] ? el('b', { class: 'sp', text: sp[ln.sp] + '：' }) : null, J.text(ln.tk, { tap, ruby })));
    if (it.type === 'lutter' || it.type === 'lquick') {
      box.append(el('ol', { class: 'spoken' }, it.chTk.map((c) => el('li', {}, J.text(c, { tap, ruby })))));
    }
    return box;
  };
  // Choices: printed for 課題理解 and ポイント理解, only numbers for the spoken ones.
  J.listenChoices = (it) => (it.type === 'lutter' || it.type === 'lquick' ? { ...it, ch: it.ch.map((_, i) => t('choiceN', { n: i + 1 })) } : it);

  J.views.listening = async (main, id) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const list = await J.levelData(lv, 'listening');
    if (!id) {
      main.append(pageHead(t('listeningTitle'), t('listeningLede'), '#/practice'));
      for (const q of J.LISTEN_TYPES) {
        const items = list.filter((x) => x.type === q);
        if (!items.length) continue;
        main.append(el('h2', { text: typeName(q) }), el('p', { class: 'fine', text: t('typeHelp_' + q) }),
          el('div', { class: 'list' }, items.map((it, k) => el('a', { class: 'row-link', href: '#/listening/' + it.id },
            el('span', { class: 'rl-main' }, el('b', { text: t('itemN', { n: k + 1 }) }), el('span', { class: 'fine jp', lang: 'ja', text: it.type === 'lquick' ? '' : it.qt })),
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
    main.append(pageHead(typeName(it.type), t('typeHelp_' + it.type), '#/listening'));
    const box = el('div', { class: 'narrow stack' });
    main.append(box);
    if (!hasVoice) box.append(el('div', { class: 'card note', id: 'no-voice' }, el('p', { text: t('noVoice') })));
    else box.append(el('div', { class: 'row2' }, playBtn), status);
    if (!hasVoice) scriptBox.append(J.scriptNode(it, { practice: true, level: lv }));
    box.append(scriptBox);
    if (it.type === 'ltask' || it.type === 'lpoint') box.append(el('p', { class: 'stem jp', lang: 'ja', text: it.qt }));
    box.append(J.practiceQuestion(J.listenChoices(it), { level: lv, qtype: it.type, stem: null, onAnswered: (ok, wrap) => {
      J.audio.stop();
      if (hasVoice) { scriptBox.replaceChildren(el('h3', { text: t('script') }), J.scriptNode(it, { practice: true, level: lv })); scriptBox.hidden = false; }
      wrap.append(el('a', { class: 'btn primary', href: '#/listening/' + nextOne.id, id: 'next-item', text: t('nextItem') }));
    } }));
  };

  // ── Words, kanji, grammar ───────────────────────────────────────────────────

  J.views.words = async (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const words = await J.levelData(lv, 'words');
    const input = el('input', { type: 'search', id: 'word-search', placeholder: t('searchWords'), 'aria-label': t('searchWords'), autocomplete: 'off' });
    const list = el('div', { class: 'list words' });
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      const hits = words.filter((w) => !q || w.w.includes(q) || (w.r || '').includes(q) || w.m.some((m) => m.toLowerCase().includes(q))).slice(0, 80);
      list.replaceChildren(...hits.map((w) => el('button', { class: 'row-link word-row', type: 'button', onclick: (e) => openWord(w, lv, e.currentTarget) },
        el('span', { class: 'jp wr', lang: 'ja' }, el('b', { text: w.w }), w.r ? el('span', { class: 'dim', text: w.r }) : null),
        el('span', { class: 'fine', text: w.m.join('; ') }),
        J.store.card(w.card) && !J.store.card(w.card).s.gone ? el('span', { class: 'chip ok', text: t('inReview') }) : null)));
      if (!hits.length) list.append(el('p', { class: 'fine', text: t('noMatches') }));
    };
    input.addEventListener('input', draw);
    main.append(pageHead(t('wordsTitle'), t('wordsLede', { n: words.length, lv }), '#/practice'), input, list);
    draw();
  };
  // A list word: its entry, plus its example sentences (each word tappable, with the author's credit).
  async function openWord(w, lv, from) {
    const lex = await J.levelData(lv, 'lex');
    const entry = lex.entries[w.id];
    J.openSheet('wl-title', (sheet) => {
      const add = el('button', { class: 'btn primary', type: 'button', id: 'add-card' }, t('addToReview'));
      const has = () => J.store.card(w.card) && !J.store.card(w.card).s.gone;
      const sync = () => { add.disabled = has(); add.textContent = has() ? t('inReview') : t('addToReview'); add.classList.toggle('primary', !has()); };
      add.onclick = () => { J.store.putCard(w.card, J.srs.fresh(), lv); sync(); J.toast(t('addedToReview')); };
      sync();
      sheet.append(
        el('div', { class: 'w-head' }, el('h2', { id: 'wl-title', class: 'jp big', lang: 'ja', text: w.w }), w.r && el('span', { class: 'jp reading', lang: 'ja', text: w.r }),
          el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), onclick: () => J.audio.word(w.r || w.w).then((ok) => { if (ok === false) J.toast(t('noVoiceShort')); }) }, J.icon('speak'))),
        el('div', { class: 'chips' }, el('span', { class: 'chip lv' }, lv), entry && entry.p && el('span', { class: 'chip' }, t('pos_' + entry.p.replace(/-/g, '')))),
        el('ol', { class: 'meanings' }, w.m.map((m) => el('li', { text: m }))),
        entry && entry.m.length && el('details', {}, el('summary', { text: t('moreMeanings') }), el('ol', { class: 'meanings' }, entry.m.map((m) => el('li', { text: m })))),
        w.ex.length ? el('h3', { text: t('examples') }) : null,
        ...w.ex.map((x) => el('div', { class: 'example' },
          el('p', { class: 'jp', lang: 'ja' }, J.text(x.tk, { tap: lv, ruby: true })),
          el('p', { class: 'fine', lang: 'en', text: x.en }),
          el('p', { class: 'credit' }, t('tatoebaBy', { ja: x.by || t('unknownAuthor'), en: x.enBy || t('unknownAuthor') }), ' ',
            el('a', { href: `https://tatoeba.org/en/sentences/show/${x.id}`, target: '_blank', rel: 'noopener', text: '#' + x.id })))),
        add,
        el('button', { class: 'btn quiet', type: 'button', text: t('close'), onclick: J.closeSheet }),
        el('p', { class: 'credit' }, t('dictCredit'), ' ', el('a', { href: '#/credits', text: t('sources') })));
    }, { returnFocus: from });
  }

  J.views.kanji = async (main) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const list = await J.levelData(lv, 'kanji');
    main.append(pageHead(t('kanjiTitle'), t('kanjiLede', { n: list.length, lv }), '#/practice'),
      el('div', { class: 'kanji-grid' }, list.map((k) => el('button', { class: 'kanji-tile', type: 'button', 'data-c': k.c,
        onclick: (e) => J.showKanji(k.c, lv, e.currentTarget) },
        el('span', { class: 'jp kc', lang: 'ja', text: k.c }), el('span', { class: 'km', text: k.m.slice(0, 2).join(', ') })))));
  };

  J.views.grammar = async (main, id) => {
    if (needLevel(main)) return;
    const lv = S.level();
    const list = await J.levelData(lv, 'grammar');
    if (!id) {
      const input = el('input', { type: 'search', placeholder: t('searchGrammar'), 'aria-label': t('searchGrammar'), autocomplete: 'off' });
      const box = el('div', { class: 'list' });
      const draw = () => {
        const q = input.value.trim().toLowerCase();
        box.replaceChildren(...list.filter((g) => !q || g.pat.includes(q) || g.m.toLowerCase().includes(q)).map((g) => el('a', { class: 'row-link', href: '#/grammar/' + g.id },
          el('span', { class: 'rl-main' }, el('b', { class: 'jp', lang: 'ja', text: g.pat }), el('span', { class: 'fine', text: g.m })), J.icon('next'))));
      };
      input.addEventListener('input', draw);
      main.append(pageHead(t('grammarTitle'), t('grammarLede', { n: list.length, lv }), '#/practice'), input, box);
      draw();
      return;
    }
    const g = list.find((x) => x.id === id);
    if (!g) { J.go('#/grammar'); return; }
    const has = () => J.store.card(g.card) && !J.store.card(g.card).s.gone;
    const add = el('button', { class: 'btn' + (has() ? '' : ' primary'), type: 'button', id: 'add-card', disabled: has(), text: has() ? t('inReview') : t('addToReview'),
      onclick: () => { J.store.putCard(g.card, J.srs.fresh(), lv); add.disabled = true; add.textContent = t('inReview'); add.classList.remove('primary'); J.toast(t('addedToReview')); } });
    const exBox = el('div', { class: 'stack' });
    exBox.replaceChildren(...g.ex.map((x) => el('div', { class: 'example' },
      el('p', { class: 'jp', lang: 'ja' }, J.text(x.tk, { tap: lv, ruby: true })), el('p', { class: 'fine', lang: 'en', text: x.en }), J.sourceLine(x))));
    main.append(pageHead(g.pat, null, '#/grammar'), el('div', { class: 'narrow stack' },
      el('div', { class: 'card stack' }, el('p', { class: 'big-note', lang: 'en', text: g.m }), el('p', { lang: 'en', text: g.note }),
        J.lang === 'ja' ? el('p', { class: 'fine', text: t('explainInEnglish') }) : null),
      el('div', { class: 'row-between' }, el('h2', { text: t('examples') }), furiganaSwitch()), exBox, add));
  };

  // ── Review cards ────────────────────────────────────────────────────────────

  async function cardFace(id, lv) {
    const level = lv || S.level();
    const [kind, key] = [id[0], id.slice(2)];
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
    const gl = await J.levelData(level, 'grammar');
    const g = gl.find((x) => x.id === key);
    if (!g) return null;
    return { front: g.pat, reading: '', back: g.m, kind: t('cardGrammar'), example: g.ex[0] };
  }

  J.views.review = async (main) => {
    if (needLevel(main)) return;
    const queue = J.shuffle(J.srs.due()).slice(0, 50);
    const total = J.store.liveCards().length;
    main.append(pageHead(t('reviewTitle'), t('reviewLede')));
    const box = el('div', { class: 'narrow stack' });
    main.append(box);
    if (!total) {
      box.append(el('div', { class: 'card stack' }, el('p', { text: t('noCardsYet') }),
        el('button', { class: 'btn primary', type: 'button', id: 'add-starter', text: t('addStarter', { lv: S.level() }), onclick: async () => {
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
      box.append(el('div', { class: 'card stack', id: 'review-clear' }, el('p', { class: 'big-note', text: t('allDone') }),
        el('p', { text: t('nextDue', { when: J.spanText(next - Date.now()) }) }), el('p', { class: 'fine', text: t('cardCount', { n: total }) })));
      return;
    }
    let i = 0;
    let shown = 0;
    const show = async () => {
      if (i >= queue.length) {
        if (shown) { J.route(); return; }
        // Every due card belongs to study data this version doesn't have: don't loop.
        box.replaceChildren(el('div', { class: 'card stack', id: 'review-clear' }, el('p', { class: 'big-note', text: t('allDone') }),
          el('p', { class: 'fine', text: t('cardsMissing', { n: queue.length }) })));
        return;
      }
      const [id, c] = queue[i];
      const face = await cardFace(id, c.lv);
      if (!face) { i++; show(); return; }
      shown++;
      const answer = el('div', { class: 'card-back', hidden: true },
        face.reading ? el('p', { class: 'jp reading', lang: 'ja', text: face.reading }) : null,
        el('p', { class: 'big-note', text: face.back }),
        face.example ? el('p', { class: 'jp', lang: 'ja' }, J.text(face.example.tk, { ruby: true })) : null);
      const pv = J.srs.preview(c.s);
      const grades = el('div', { class: 'grades', hidden: true }, [1, 2, 3, 4].map((g) => el('button', { class: 'btn grade g' + g, type: 'button', 'data-g': g, onclick: () => {
        J.store.putCard(id, J.srs.rate(c.s, g), c.lv);
        i++;
        show();
      } }, el('b', { text: t('grade' + g) }), el('span', { text: J.spanText(pv[g - 1]) }))));
      const showBtn = el('button', { class: 'btn primary', type: 'button', id: 'show-answer', text: t('showAnswer'), onclick: () => {
        answer.hidden = false; grades.hidden = false; showBtn.hidden = true;
        grades.querySelector('[data-g="3"]').focus({ preventScroll: true });
      } });
      box.replaceChildren(el('p', { class: 'fine', text: t('reviewCount', { i: i + 1, n: queue.length }) }),
        el('div', { class: 'flash card' },
          el('span', { class: 'chip', text: face.kind }),
          el('p', { class: 'jp front', lang: 'ja', text: face.front }),
          el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), onclick: () => J.audio.word(face.reading && id[0] === 'w' ? face.reading : face.front) }, J.icon('speak')),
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
      const s = (sec[J.SECTION_OF[q]] = sec[J.SECTION_OF[q]] || [0, 0]);
      s[0] += r; s[1] += n;
    }
    const bar = (r, n) => el('span', { class: 'bar', role: 'img', 'aria-label': `${Math.round(100 * r / n)}%` }, el('span', { style: { width: `${Math.round(100 * r / n)}%` } }));
    const streak = S.streak();
    const days = {};
    for (const [d, , , , n] of S.allStats()) days[d] = (days[d] || 0) + Number(n);
    const last14 = [...Array(14)].map((_, k) => J.addDays(J.today(), k - 13));
    main.append(pageHead(t('progressTitle'), t('progressLede', { lv }), '#/home'),
      el('div', { class: 'grid3' },
        el('div', { class: 'stat' }, J.icon('flame'), el('b', { text: t('streakDays', { n: streak.days }) }), el('span', { text: t('streakLabel') })),
        el('div', { class: 'stat' }, J.icon('review'), el('b', { text: t('cardCount', { n: J.store.liveCards().length }) }), el('span', { text: t('dueCards', { n: J.srs.due().length }) })),
        el('div', { class: 'stat' }, J.icon('test'), el('b', { text: t('testsTaken', { n: S.results().filter((r) => r.l === lv).length }) }), el('span', { text: lv }))),
      el('h2', { text: t('last14') }),
      el('div', { class: 'days', role: 'img', 'aria-label': t('last14') }, last14.map((d) => el('span', { class: 'day' + (days[d] ? ' on' : ''), title: `${d}: ${days[d] || 0}` },
        el('span', { class: 'dn', text: String(Number(d.slice(8))) })))),
      el('h2', { text: t('bySection') }),
      el('div', { class: 'list' }, ['vocab', 'grammar', 'reading', 'listening'].map((s) => el('div', { class: 'row-static' },
        el('b', { text: t('sec_' + s) }), sec[s] ? bar(sec[s][0], sec[s][1]) : null,
        el('span', { class: 'fine', text: sec[s] ? t('pctOf', { p: Math.round(100 * sec[s][0] / sec[s][1]), n: sec[s][1] }) : t('notYet') })))),
      el('h2', { text: t('byType') }),
      el('div', { class: 'list' }, [...J.VOCAB_TYPES, ...J.GRAMMAR_TYPES, ...J.READING_TYPES, ...J.LISTEN_TYPES].filter((q) => acc[q] || !(q === 'usage' && lv === 'N5')).map((q) => el('a', { class: 'row-static link', href: practiceHref(q) },
        el('span', { text: typeName(q) }), acc[q] ? bar(acc[q][0], acc[q][1]) : null,
        el('span', { class: 'fine', text: acc[q] ? t('pctOf', { p: Math.round(100 * acc[q][0] / acc[q][1]), n: acc[q][1] }) : t('notYet') })))));
  };
  const practiceHref = (q) => (J.READING_TYPES.includes(q) ? '#/reading' : J.LISTEN_TYPES.includes(q) ? '#/listening' : '#/drill/' + q);
  J.practiceHref = practiceHref;

  // ── More: settings, account, other practice, credits ────────────────────────

  J.views.more = (main) => {
    const lv = S.level();
    const exam = S.pref('exam') || 'next';
    const choice = (name, value, label, current, onPick) => el('button', { class: 'seg' + (current === value ? ' on' : ''), type: 'button', 'aria-pressed': String(current === value), 'data-v': value,
      onclick: () => { onPick(value); J.route(); } }, label);
    main.append(pageHead(t('moreTitle')),
      el('div', { class: 'narrow stack' },
        el('div', { class: 'card stack' },
          el('h2', { id: 'lang-label', text: t('language') }),
          el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'lang-label' },
            [['en', 'English'], ['ja', '日本語']].map(([code, name]) => el('button', { class: 'seg lang-btn' + (J.lang === code ? ' on' : ''), type: 'button', lang: code, 'data-lang': code, 'aria-pressed': String(J.lang === code),
              onclick: () => { J.setLang(code); J.route(); const b = document.querySelector(`.lang-btn[data-lang="${code}"]`); if (b) b.focus(); } }, name)))),
        el('div', { class: 'card stack' },
          el('h2', { id: 'lvl-label', text: t('yourLevel') }),
          el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'lvl-label' }, J.LEVELS.map((l) => J.READY_LEVELS.includes(l)
            ? choice('level', l, l, lv, (v) => S.setPref('level', v))
            : el('button', { class: 'seg', type: 'button', disabled: true, title: t('comingSoon') }, l))),
          el('p', { class: 'fine', text: t('levelsLater') }),
          el('a', { class: 'btn', href: '#/placement', text: t('retakePlacement') })),
        el('div', { class: 'card stack' },
          el('h2', { id: 'exam-label', text: t('examCountdown') }),
          el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'exam-label' },
            choice('exam', 'next', t('examNext'), exam, (v) => S.setPref('exam', v)),
            choice('exam', 'jul', t('examJul'), exam, (v) => S.setPref('exam', v)),
            choice('exam', 'dec', t('examDec'), exam, (v) => S.setPref('exam', v))),
          el('p', { class: 'fine', text: t('examNote') })),
        el('div', { class: 'card' }, furiganaSwitch()),
        el('div', { class: 'list' },
          el('a', { class: 'row-link', href: '#/account' }, el('span', { class: 'rl-main' }, el('b', { text: J.account.user ? t('yourAccount') : t('signIn') }), el('span', { class: 'fine', text: J.account.user ? J.account.user.name : t('signInWhyShort') })), J.icon('next')),
          el('a', { class: 'row-link', href: '#/progress' }, el('span', { class: 'rl-main' }, el('b', { text: t('progressTitle') })), J.icon('next')),
          el('a', { class: 'row-link', href: '#/officials' }, el('span', { class: 'rl-main' }, el('b', { text: t('morePractice') }), el('span', { class: 'fine', text: t('morePracticeSub') })), J.icon('next')),
          el('a', { class: 'row-link', href: '#/credits' }, el('span', { class: 'rl-main' }, el('b', { text: t('creditsTitle') }), el('span', { class: 'fine', text: t('creditsSub') })), J.icon('next'))),
        el('p', { class: 'fine', text: t('unofficialLong') })));
  };

  J.views.officials = (main) => {
    main.append(pageHead(t('morePractice'), null, '#/more'), el('div', { class: 'narrow stack' },
      el('div', { class: 'card stack' },
        el('p', { text: t('officialBody') }),
        el('a', { class: 'btn', href: 'https://www.jlpt.jp/e/samples/sampleindex.html', target: '_blank', rel: 'noopener', id: 'official-link', text: t('officialLink') }),
        el('p', { class: 'fine', text: t('officialNote') }))));
  };

  J.views.credits = async (main) => {
    let meta = null;
    try { meta = await J.load('meta.json'); } catch {}
    const src = (title, body, links) => el('div', { class: 'card stack' }, el('h2', { text: title }), el('p', { text: body }),
      el('p', {}, links.map(([label, href], k) => [k ? ' · ' : '', el('a', { href, target: '_blank', rel: 'noopener', text: label })])));
    main.append(pageHead(t('creditsTitle'), t('creditsLede'), '#/more'), el('div', { class: 'narrow stack' },
      el('div', { class: 'card note stack' }, el('p', { text: t('unofficialLong') }), el('p', { class: 'fine', text: t('betaLong') })),
      src('JMdict / EDICT, KANJIDIC2', t('creditEdrdg'), [['EDRDG', 'https://www.edrdg.org/'], ['JMdict', 'https://www.edrdg.org/jmdict/j_jmdict.html'], ['KANJIDIC2', 'https://www.edrdg.org/wiki/KANJIDIC_Project.html'], [t('licence'), 'https://www.edrdg.org/edrdg/licence.html']]),
      src('KanjiVG', t('creditKanjivg'), [['KanjiVG', 'https://kanjivg.tagaini.net/'], ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/']]),
      src('Tatoeba', t('creditTatoeba'), [['Tatoeba', 'https://tatoeba.org/'], ['CC BY 2.0 FR', 'https://creativecommons.org/licenses/by/2.0/fr/']]),
      src('OpenJLPT', t('creditOpenjlpt'), [['OpenJLPT', 'https://github.com/evanclan/OpenJLPT'], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']]),
      src(t('creditWallerTitle'), t('creditWaller'), [['tanos.co.uk', 'https://www.tanos.co.uk/jlpt/']]),
      src('SudachiPy / SudachiDict', t('creditSudachi'), [['SudachiDict', 'https://github.com/WorksApplications/SudachiDict'], ['Apache-2.0', 'https://www.apache.org/licenses/LICENSE-2.0']]),
      src(t('creditFsrsTitle'), t('creditFsrs'), [['open-spaced-repetition', 'https://github.com/open-spaced-repetition']]),
      el('div', { class: 'card stack' }, el('h2', { text: t('creditOursTitle') }), el('p', { text: t('creditOurs') })),
      el('h2', { text: t('creditBanksTitle') }),
      src('JLPTSuccess', t('creditJls'), [['JLPTSuccess', 'https://github.com/gauravhq/JLPTSuccess'], ['MIT', 'https://github.com/gauravhq/JLPTSuccess/blob/main/LICENSE'], ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/']]),
      src('Japanese AI Coach bank', t('creditAic'), [['Japanese-AI-Coach-bank', 'https://github.com/Aymeric-Dcn/Japanese-AI-Coach-bank'], ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], ['Tatoeba', 'https://tatoeba.org/']]),
      src('Hanabira', t('creditHnb'), [['hanabira.org', 'https://hanabira.org'], ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/']]),
      meta && el('p', { class: 'fine', text: t('dataVersion', { v: meta.version, jm: meta.jmdict || '' }) })));
  };
})();
