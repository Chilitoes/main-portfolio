// Mock tests: the real section order and time limits, listening played once with no pause, then an
// estimated score per scoring section and a review with explanations and "practise this next".
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;

  // Every question of a mock in order: { id, type, si (section), item (the question), block (passage) }.
  // Writing tasks (Eiken 3級) are not choice questions: they are marked by the learner afterwards (writes).
  function flatten(mock) {
    const qs = [];
    mock.sections.forEach((sec, si) => sec.parts.forEach((part, pi) => part.items.forEach((it) => {
      if (it.type === 'ewrite') return;
      if (it.qs) it.qs.forEach((q) => qs.push({ id: q.id, type: it.type, si, pi, item: q, block: it }));
      else qs.push({ id: it.id, type: it.type, si, pi, item: it });
    })));
    return qs;
  }
  const writesOf = (mock) => mock.sections.flatMap((sec) => sec.parts.flatMap((p) => p.items.filter((it) => it.type === 'ewrite')));
  // The highest total: 180 for the JLPT, the CSE sum of the skills for Eiken.
  const maxOf = (groups) => groups.reduce((a, g) => a + g.max, 0);
  const secName = (key) => t('msec_' + key);
  const mmss = (s) => `${Math.floor(s / 60)}:${J.pad(s % 60)}`;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Scaled scores are not public, so the estimate is the share right times each section's maximum.
  // selfW: the share (0-1) of writing checklist points the learner ticked, for a self-marked writing group.
  function score(mock, qs, answers, selfW = null) {
    const bySec = mock.sections.map(() => [0, 0]);
    const tried = mock.sections.map(() => 0);
    const byType = {};
    qs.forEach((q, i) => {
      const right = answers[i] === q.item.a;
      if (answers[i] !== null) tried[q.si]++;
      bySec[q.si][1]++;
      if (right) bySec[q.si][0]++;
      const b = (byType[q.type] = byType[q.type] || [0, 0]);
      b[1]++;
      if (right) b[0]++;
    });
    const groups = mock.scoring.groups.map((g) => {
      if (g.self) {
        const est = Math.round((selfW || 0) * g.max);
        return { key: g.key, r: 0, n: 0, est, max: g.max, min: g.min, absent: false, ok: est >= g.min, self: 1 };
      }
      let r = 0, n = 0, absent = false;
      mock.sections.forEach((s, si) => { if (g.sections.includes(s.key)) { r += bySec[si][0]; n += bySec[si][1]; if (!tried[si]) absent = true; } });
      const est = n ? Math.round((r / n) * g.max) : 0;
      // A section left wholly blank is like being absent from it, which fails the real test.
      return { key: g.key, r, n, est, max: g.max, min: g.min, absent, ok: est >= g.min && !absent };
    });
    const total = groups.reduce((a, g) => a + g.est, 0);
    const passed = total >= mock.scoring.pass && groups.every((g) => g.ok);
    return { groups, total, pass: mock.scoring.pass, passed, bySec, byType };
  }

  // ── Test list ───────────────────────────────────────────────────────────────

  // A saved result's title in the current UI language (the stored title is in the language it was taken in).
  const resultTitle = (b, mocks) => {
    if (b.paper) return (J.lang === 'ja' ? b.title : b.titleEn) || b.title;
    const k = mocks.findIndex((m) => m.id === b.mock);
    return k < 0 ? b.title || b.mock : t('mockN', { lv: J.lvName(b.level), n: k + 1 });
  };

  J.views.tests = async (main) => {
    if (!S.level()) { J.go('#/start'); return; }
    const lv = S.level();
    const mocks = await J.levelData(lv, 'mocks');
    const past = S.results().filter((r) => r.l === lv);
    J.append(main, el('div', { class: 'page-head' }, el('div', {}, el('h1', { text: t('mockTests') }), el('p', { class: 'fine', text: t('mockLede', { lv: J.lvName(lv) }) }))),
      el('div', { class: 'list mock-list' }, mocks.map((m, k) => {
        const mine = past.filter((r) => r.b.mock === m.id);
        const best = mine.length ? Math.max(...mine.map((r) => r.b.total)) : null;
        return el('a', { class: 'row-link', href: '#/mock/' + m.id, 'data-mock': m.id },
          el('span', { class: 'rl-main' }, el('b', { text: t('mockN', { lv: J.lvName(lv), n: k + 1 }) }),
            el('span', { class: 'fine', text: t('mockInfo', { n: m.count, min: m.sections.reduce((a, s) => a + s.minutes, 0) }) })),
          best !== null ? el('span', { class: 'chip', text: t('bestScore', { n: best }) }) : null, J.icon('next'));
      })),
      el('div', { id: 'papers-slot' }),
      el('p', { class: 'fine', text: t('estimateNote') }),
      past.length ? el('h2', { text: t('pastResults') }) : null,
      past.length ? el('div', { class: 'list' }, past.slice(0, 20).map((r) => el('a', { class: 'row-link', href: '#/result/' + r.id },
        el('span', { class: 'rl-main' }, el('b', { text: resultTitle(r.b, mocks) }),
          el('span', { class: 'fine', text: new Date(r.t).toLocaleString(J.lang === 'ja' ? 'ja-JP' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) + (r.b.paper ? ` · ${t('paperTag')}` : '') })),
        el('span', { class: 'chip ' + (r.b.paper ? 'dim' : r.b.passed ? 'ok' : 'no'), text: `${r.b.total} / ${maxOf(r.b.groups)}` }), J.icon('next')))) : null);
    // Official papers (approved accounts only): the entry appears only if the account server lists some.
    if (J.papersEntry) J.papersEntry(main.querySelector('#papers-slot'));
  };

  // ── Taking a mock ───────────────────────────────────────────────────────────

  J.views.mock = async (main, id) => {
    const lv = S.level();
    if (!lv) { J.go('#/start'); return; }
    const mocks = await J.levelData(lv, 'mocks');
    const k = mocks.findIndex((m) => m.id === id);
    if (k < 0) { J.go('#/tests'); return; }
    const mock = mocks[k];
    const title = t('mockN', { lv: J.lvName(lv), n: k + 1 });
    const qs = flatten(mock);
    const answers = new Array(qs.length).fill(null);
    const writes = writesOf(mock);
    const written = {};          // writing task id -> the learner's text
    const eiken = J.isEiken(lv);
    const hasVoice = await J.audio.ready();
    const started = Date.now();
    let alive = true;          // false once the page is left
    let timer = null;

    J.append(main, el('div', { class: 'narrow stack', id: 'mock-intro' },
      el('h1', { text: title }),
      el('p', { text: t('mockIntro') }),
      el('ol', { class: 'plain' }, mock.sections.map((s, si) => el('li', {}, el('b', { text: secName(s.key) }), ' — ',
        t('minQuestions', { min: s.minutes, n: qs.filter((q) => q.si === si).length }),
        s.parts.some((p) => p.type === 'ewrite') ? [' + ', t('writingTasks', { n: writes.length })] : null))),
      el('ul', { class: 'plain dots' },
        el('li', { text: t('ruleTimer') }), el('li', { text: t('ruleNoTaps') }), el('li', { text: t('ruleOnce') }),
        el('li', { text: t('ruleSections') }), writes.length ? el('li', { text: t('ruleWriting') }) : null),
      hasVoice ? el('p', { class: 'fine', text: t('soundOn') }) : el('div', { class: 'card note', id: 'no-voice' }, el('p', { text: t('noVoiceTest') })),
      el('p', { class: 'fine', text: t('estimateNote') }),
      el('button', { class: 'btn primary', type: 'button', id: 'start-mock', text: t('startTest'), onclick: () => {
        J.setFocus(true);
        J.leaveGuard = () => (alive ? t('leaveTest') : null);
        runSection(0);
      } }),
      el('a', { class: 'btn quiet', href: '#/tests', text: t('back') })));

    const stillHere = () => alive && main.isConnected;
    window.addEventListener('hashchange', function gone() {
      if (main.isConnected) return;
      alive = false;
      clearInterval(timer);
      window.removeEventListener('hashchange', gone);
    });

    function between(si) {
      const next = mock.sections[si];
      J.replace(main, el('div', { class: 'narrow stack', id: 'mock-break' },
        el('h1', { text: t('sectionDone', { s: secName(mock.sections[si - 1].key) }) }),
        el('p', { text: t('nextSection', { s: secName(next.key), min: next.minutes }) }),
        next.key === 'listening' ? el('p', { class: 'card note', text: hasVoice ? t('listenWarn') : t('noVoiceTest') }) : null,
        el('button', { class: 'btn primary', type: 'button', id: 'start-section', text: t('startSection'), onclick: () => runSection(si) })));
      window.scrollTo(0, 0);
      main.querySelector('#start-section').focus();
    }
    function endSection(si) {
      clearInterval(timer);
      if (!stillHere()) return;
      if (si + 1 < mock.sections.length) between(si + 1);
      else finish();
    }
    function runSection(si) {
      if (mock.sections[si].key === 'listening') return runListening(si);
      return runPaper(si);
    }

    // Numbered questions of one section, grouped by part ("問題 1" and so on).
    function questionCards(si, opts) {
      const box = el('div', { class: 'stack' });
      let n = 0;
      const sec = mock.sections[si];
      sec.parts.forEach((part, pi) => {
        J.append(box, el('h2', { class: 'part-head' }, el('span', { text: t('partN', { n: pi + 1 }) }), ' ', el('span', { class: 'fine', text: t('test_' + part.type) })));
        part.items.forEach((it) => {
          if (opts.listening) { J.append(box, listenCard(it, ++n, opts)); return; }
          if (it.type === 'ewrite') { J.append(box, writeCard(it, ++n)); return; }
          if (it.qs) {
            const wrap = el('div', { class: 'qblock' }, J.passageNode(it, { practice: false }));
            it.qs.forEach((q) => J.append(wrap, paperQ(q, ++n, it)));
            J.append(box, wrap);
          } else J.append(box, paperQ(it, ++n, null));
        });
      });
      return box;
    }
    function picker(item, idx) {
      const c = J.choicesNode(item, { onPick: (i) => { answers[idx] = i; c.mark(i); } });
      if (answers[idx] !== null) c.mark(answers[idx]);
      return c;
    }
    function paperQ(item, n, block) {
      const idx = qs.findIndex((q) => q.item === item);
      let stem;
      if (block && block.type === 'textg') stem = el('p', { class: 'stem jp', lang: 'ja', text: `（${item.qt}）` });
      else if (block && J.isEn(block)) stem = el('p', { class: 'stem en', lang: 'en' }, J.text(item.q, {}));
      else if (block) stem = el('p', { class: 'stem jp', lang: 'ja' }, J.text(item.q, {}));
      else if (item.type === 'usage') stem = el('p', { class: 'stem jp big', lang: 'ja' }, J.text(item.q, {}));
      else stem = J.stemNode(item, { practice: false });
      return el('div', { class: 'q test-q', 'data-q': idx }, el('span', { class: 'qn', text: String(n) }), stem, picker(item, idx));
    }

    function runPaper(si) {
      const sec = mock.sections[si];
      const ends = Date.now() + sec.minutes * 60000;
      const clock = el('span', { class: 'timer', role: 'timer', id: 'section-timer' });
      let warned = false;
      const tick = () => {
        const left = Math.max(0, Math.ceil((ends - Date.now()) / 1000));
        clock.textContent = mmss(left);
        clock.classList.toggle('low', left <= 300);
        if (left <= 300 && !warned) { warned = true; J.toast(t('fiveLeft')); }
        if (left <= 0) { J.toast(t('timeUp')); endSection(si); }
      };
      const secQs = qs.map((q, i) => [q, i]).filter(([q]) => q.si === si);
      J.replace(main,
        el('div', { class: 'sticky-bar test-bar' }, el('b', { text: secName(sec.key) }), clock,
          el('button', { class: 'btn small', type: 'button', id: 'finish-section', text: t('finishSection'), onclick: () => {
            const blank = secQs.filter(([, i]) => answers[i] === null).length;
            if (!confirm(blank ? t('finishBlank', { n: blank }) : t('finishSure'))) return;
            endSection(si);
          } })),
        el('div', { class: 'narrow' }, questionCards(si, {}),
          el('button', { class: 'btn primary', type: 'button', text: t('finishSection'), onclick: () => main.querySelector('#finish-section').click() })));
      window.scrollTo(0, 0);
      timer = setInterval(tick, 1000);
      tick();
    }

    // A writing task (Eiken 3級): the prompt in English, the instructions in Japanese, a box to write in.
    // It is not marked by the app: after the test the learner compares it with a model answer.
    function writeCard(it, n) {
      const words = el('span', { class: 'fine', 'aria-live': 'polite' });
      const count = () => { const v = written[it.id] || ''; words.textContent = t('wordCount', { n: (v.match(/[A-Za-z0-9'’-]+/g) || []).length }); };
      const box = el('textarea', { class: 'write-box', id: 'write-' + it.id, rows: 7, lang: 'en', spellcheck: 'false', autocomplete: 'off', 'aria-label': t('yourAnswer'),
        oninput: (e) => { written[it.id] = e.target.value; count(); } });
      box.value = written[it.id] || '';
      count();
      return el('div', { class: 'q test-q write-q', 'data-write': it.id },
        el('span', { class: 'qn', text: String(n) }),
        el('p', { class: 'fine', lang: 'ja', text: it.ja }),
        el('div', { class: 'card passage en', lang: 'en' }, it.prompt.map((line) => el('p', {}, J.text(line, {})))),
        box, words);
    }

    // Listening: each item plays once, in order, then a short time to answer. No pause, no replay.
    // Eiken plays each item twice, as the real test does.
    function listenCard(it, n) {
      const idx = qs.findIndex((q) => q.item === it);
      const shown = J.listenChoices(it);
      return el('div', { class: 'q test-q listen-q', 'data-q': idx, 'data-item': it.id },
        el('span', { class: 'qn', text: String(n) }),
        it.type === 'elpic' ? J.listenStem(it) : null,
        el('div', { class: 'script-slot' }),
        picker(shown, idx));
    }
    async function runListening(si) {
      const sec = mock.sections[si];
      const status = el('span', { class: 'timer', role: 'status', id: 'listen-status' });
      J.replace(main,
        el('div', { class: 'sticky-bar test-bar' }, el('b', { text: secName(sec.key) }), status),
        el('p', { class: 'fine narrow', text: hasVoice ? t('listenWarn') : t('noVoiceTest') }),
        el('div', { class: 'narrow' }, questionCards(si, { listening: true })));
      window.scrollTo(0, 0);
      const items = qs.filter((q) => q.si === si);
      for (let k = 0; k < items.length; k++) {
        if (!stillHere()) return;
        const it = items[k].item;
        const card = main.querySelector(`[data-item="${it.id}"]`);
        main.querySelectorAll('.listen-q.now').forEach((c) => c.classList.remove('now'));
        card.classList.add('now');
        card.scrollIntoView({ block: 'center', behavior: 'instant' });
        status.textContent = t('nowPlaying', { i: k + 1, n: items.length });
        if (hasVoice) {
          await J.audio.play(J.listenParts(it));
          if (eiken && stillHere()) { await sleep(1500); if (stillHere()) await J.audio.play(J.listenParts(it)); }
        } else {
          // No Japanese voice: the script is shown for about as long as it would take to hear.
          const slot = card.querySelector('.script-slot');
          J.replace(slot, J.scriptNode(it, { practice: false }));
          const chars = J.listenParts(it).reduce((a, p) => a + p.t.length, 0);
          await sleep((4000 + chars * (eiken ? 90 : 180)) * (eiken ? 2 : 1));
          if (stillHere()) J.replace(slot, el('p', { class: 'fine', text: t('scriptGone') }));
        }
        if (!stillHere()) return;
        status.textContent = t('answerNow', { i: k + 1, n: items.length });
        await sleep(it.type === 'ltask' || it.type === 'lpoint' || it.type === 'eldial' || it.type === 'elpass' ? 10000 : 6000);
      }
      card0Done();
      endSection(si);
    }
    const card0Done = () => main.querySelectorAll('.listen-q.now').forEach((c) => c.classList.remove('now'));

    // Writing: each answer next to the model, with the marking points to tick. The share ticked becomes
    // the writing estimate. Nothing is sent until the learner saves, as results can't be changed later.
    function selfCheck() {
      J.audio.stop();
      const ticks = writes.map((w) => w.points.map(() => false));
      J.replace(main, el('div', { class: 'narrow stack', id: 'self-check' },
        el('h1', { text: t('selfCheckTitle') }),
        el('p', { text: t('selfCheckLede') }),
        writes.map((w, wi) => el('div', { class: 'card stack', 'data-write': w.id },
          el('h2', { text: t('writingN', { n: wi + 1 }) }),
          el('h3', { text: t('yourAnswer') }),
          el('p', { class: 'write-out en', lang: 'en', text: (written[w.id] || '').trim() || t('noAnswer') }),
          el('h3', { text: t('modelAnswer') }),
          el('p', { class: 'write-out en model', lang: 'en', text: w.model }),
          el('h3', { text: t('checkPoints') }),
          el('div', { class: 'stack' }, w.points.map((pt, pi) => {
            const box = el('input', { type: 'checkbox', 'data-point': `${wi}-${pi}`, onchange: (e) => { ticks[wi][pi] = e.target.checked; } });
            return el('label', { class: 'check-row' }, box, el('span', { lang: 'ja', text: pt }));
          })))),
        el('p', { class: 'fine', text: t('selfCheckNote') }),
        el('button', { class: 'btn primary', type: 'button', id: 'save-self', text: t('saveResult'), onclick: () => {
          const all = ticks.flat();
          finish(all.length ? all.filter(Boolean).length / all.length : 0);
        } })));
      window.scrollTo(0, 0);
    }

    function finish(selfW) {
      if (writes.length && selfW === undefined) { selfCheck(); return; }
      alive = false;
      J.leaveGuard = null;
      J.audio.stop();
      const sc = score(mock, qs, answers, selfW);
      // Only questions actually answered count (a blank one earns no XP).
      qs.forEach((q, i) => { if (answers[i] !== null) S.answer(lv, q.type, answers[i] === q.item.a); });
      // English course: answered questions that were wrong go to the review cards and the mistake list.
      if (J.isEiken(lv) && J.noteMistake) qs.forEach((q, i) => { if (answers[i] !== null && answers[i] !== q.item.a) J.noteMistake({ ...q.item, block: q.block }, lv, q.type); });
      const rid = S.addResult({
        level: lv, mock: mock.id, title, total: sc.total, pass: sc.pass, passed: sc.passed,
        groups: sc.groups.map((g) => ({ key: g.key, est: g.est, max: g.max, min: g.min, r: g.r, n: g.n, absent: g.absent, self: g.self })),
        types: sc.byType, ans: answers.map((a) => (a === null ? '-' : String(a))).join(''), ms: Date.now() - started,
      });
      J.go('#/result/' + rid);
    }
  };

  // ── Result and review ───────────────────────────────────────────────────────

  J.views.result = async (main, rid) => {
    const r = S.slot.results[rid];
    if (!r) { J.go('#/tests'); return; }
    const b = r.b;
    if (b.paper) { J.paperResult(main, r); return; }
    const mocks = await J.levelData(b.level, 'mocks');
    const mock = mocks.find((m) => m.id === b.mock);
    const qs = mock ? flatten(mock) : [];
    const answers = [...(b.ans || '')].map((c) => (c === '-' ? null : Number(c)));
    const weak = Object.entries(b.types).filter(([, [ok, n]]) => n && ok / n < 0.7).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]);
    const meter = (g) => el('div', { class: 'score-row', 'data-group': g.key },
      el('div', { class: 'row-between' }, el('b', { text: t('grp_' + g.key) }), el('span', { class: 'score', text: `${g.est} / ${g.max}` })),
      el('span', { class: 'meter', role: 'img', 'aria-label': `${g.est} / ${g.max}` },
        el('span', { class: 'fill' + (g.est >= g.min && !g.absent ? '' : ' low'), style: { width: `${(100 * g.est) / g.max}%` } }),
        g.min ? el('span', { class: 'min', style: { left: `${(100 * g.min) / g.max}%` }, title: t('minimum') }) : null),
      el('p', { class: 'fine', text: g.self ? t('selfMarked') : !g.min ? t('rightOfN', { r: g.r, n: g.n }) : t(g.absent ? 'sectionBlank' : g.est >= g.min ? 'minMet' : 'minMissed', { min: g.min, r: g.r, n: g.n }) }));
    J.append(main, el('div', { class: 'page-head' }, el('a', { class: 'icon-btn', href: '#/tests', 'aria-label': t('back') }, J.icon('back')),
      el('div', {}, el('h1', { text: resultTitle(b, mocks) }), el('p', { class: 'fine', text: new Date(r.t).toLocaleString(J.lang === 'ja' ? 'ja-JP' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) }))),
    el('div', { class: 'narrow stack', id: 'result' },
      el('div', { class: 'card stack' },
        el('p', { class: 'chip beta', text: t('estimateLabel') }),
        el('p', { class: 'total' }, el('span', { class: 'big-num', id: 'total-score', text: String(b.total) }), el('span', { text: ` / ${maxOf(b.groups)}` })),
        el('p', { class: 'verdict-line ' + (b.passed ? 'ok' : 'no'), id: 'pass-line', text: t(b.passed ? 'wouldPass' : 'wouldNotPass', { pass: b.pass }) }),
        ...b.groups.map(meter),
        el('p', { class: 'fine', text: t('estimateNote') })),
      el('h2', { text: t('byType') }),
      el('div', { class: 'list' }, Object.entries(b.types).map(([q, [ok, n]]) => el('div', { class: 'row-static' },
        el('span', { text: t('type_' + q) }), el('span', { class: 'fine', text: `${ok} / ${n}` })))),
      weak.length ? el('h2', { text: t('practiseNext') }) : null,
      weak.length ? el('div', { class: 'list', id: 'weak' }, weak.slice(0, 4).map(([q, [ok, n]]) => el('a', { class: 'row-link', href: J.practiceHref(q), 'data-type': q },
        el('span', { class: 'rl-main' }, el('b', { text: t('type_' + q) }), el('span', { class: 'fine', text: t('pctOf', { p: Math.round((100 * ok) / n), n }) })),
        el('span', { class: 'chip', text: t('practise') }), J.icon('next')))) : el('p', { text: t('noWeak') }),
      mock ? el('button', { class: 'btn primary', type: 'button', id: 'show-review', text: t('reviewAnswers'), onclick: (e) => { e.currentTarget.replaceWith(review(mock, qs, answers, b.level)); } }) : el('p', { class: 'fine', text: t('mockGone') }),
      el('a', { class: 'btn', href: '#/tests', text: t('backToTests') })));
  };

  // Every question with the answer given, the right one and why; listening with its script.
  function review(mock, qs, answers, lv) {
    const box = el('div', { class: 'stack', id: 'review' });
    const onlyWrong = el('input', { type: 'checkbox', id: 'only-wrong' });
    const list = el('div', { class: 'stack' });
    const draw = () => {
      J.replace(list);
      let lastBlock = null;
      let lastSec = -1;
      qs.forEach((q, i) => {
        const right = answers[i] === q.item.a;
        if (onlyWrong.checked && right) return;
        if (q.si !== lastSec) { lastSec = q.si; J.append(list, el('h2', { text: t('msec_' + mock.sections[q.si].key) })); }
        if (q.block && q.block !== lastBlock) {
          lastBlock = q.block;
          J.append(list, el('details', { class: 'card' }, el('summary', { text: t('showPassage') }), J.passageNode(q.block, { practice: true, level: lv })));
        }
        const it = q.item;
        const isListen = J.LISTEN_TYPES.includes(q.type);
        const en = J.isEn(q.item) || J.isEn(q.block);
        const shown = isListen ? J.listenChoices(it) : it;
        const stem = q.block && q.block.type === 'textg' ? el('p', { class: 'stem jp', lang: 'ja', text: `（${it.qt}）` })
          : q.block ? el('p', { class: en ? 'stem en' : 'stem jp', lang: en ? 'en' : 'ja' }, J.text(it.q, { tap: lv, ruby: true }))
          : isListen ? null
          : q.type === 'usage' ? el('p', { class: 'stem jp big', lang: 'ja' }, J.text(it.q, { tap: lv, ruby: true }))
          : J.stemNode(it, { practice: true, level: lv, answered: true });
        const c = J.choicesNode(shown, { onPick: () => {} });
        c.mark(answers[i] === null ? -1 : answers[i], it.a);
        J.append(list, el('div', { class: 'q review-q ' + (right ? 'ok' : 'no') },
          el('p', { class: 'fine' }, el('b', { text: `${i + 1}. ` }), t('type_' + q.type), ' · ', answers[i] === null ? t('noAnswer') : right ? t('right') : t('wrong')),
          stem, isListen ? J.scriptNode(it, { practice: true, level: lv }) : null, c,
          en ? J.explainNode(it, right, lv) : [
            it.full ? el('p', { class: 'jp full', lang: 'ja' }, J.text(it.full, { tap: lv, ruby: true })) : null, J.meaningsNode(it),
            it.ex ? el('p', { class: 'ex', lang: 'en', text: it.ex }) : null,
            J.sourceLine(it)],
          el('a', { class: 'fine', href: J.practiceHref(q.type), text: t('practiseType', { type: t('type_' + q.type) }) })));
      });
      if (!list.firstChild) J.append(list, el('p', { text: t('allRight') }));
    };
    onlyWrong.addEventListener('change', draw);
    J.append(box, el('label', { class: 'check-row' }, onlyWrong, el('span', { text: t('onlyWrong') })), J.isEiken(lv) ? null : J.furiganaSwitch(), list);
    draw();
    return box;
  }
  J.scoreMock = score;
})();
