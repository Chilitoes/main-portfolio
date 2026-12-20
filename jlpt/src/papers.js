// Official past papers, for accounts the owner approved. Everything about a paper (its pages, audio,
// answer key, even its name) comes from the account server, and only to an approved, signed-in account;
// this file holds none of it. Pages and audio load from short-lived signed links. For anyone else (a
// guest, a signed-out or unapproved account) the server answers 404 and the entry under Tests never appears.
// (The old tailnet-only paper server is no longer used; its code path is removed.)
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;

  const PROBE_MS = 4000;
  const LOAD_MS = 10000;
  const FRESH_MS = 30 * 60000;      // links last about 2 hours; a section starting later than this gets new ones
  const mmss = (s) => `${Math.floor(s / 60)}:${J.pad(Math.floor(s % 60))}`;

  // Names from the server are used only after these checks: ids and plain file names, nothing else.
  const okId = (s) => typeof s === 'string' && /^[a-z0-9-]{3,40}$/.test(s);
  const okFile = (s, ext) => typeof s === 'string' && new RegExp(`^[A-Za-z0-9_-][A-Za-z0-9._-]{0,60}\\.${ext}$`).test(s) && !s.includes('..');
  const fileUrl = (p, f) => J.API + p.links[f];

  // Signed in only; any answer but 200 (404 for everyone not approved) means no papers.
  async function getJSON(path, ms) {
    const token = J.account.token;
    if (!token) return null;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(J.API + path, { signal: ctl.signal, headers: { Authorization: 'Bearer ' + token }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' });
      return r.ok ? await r.json() : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  // The list, asked at most once a minute per account.
  let probe = null;
  let probedAt = 0;
  let probedFor = null;
  function manifest() {
    const who = J.account.user ? J.account.user.id : null;
    if (!who) return Promise.resolve(null);
    if (!probe || probedFor !== who || Date.now() - probedAt > 60000) {
      probedAt = Date.now();
      probedFor = who;
      probe = getJSON('/papers', PROBE_MS).then((m) => (m && Array.isArray(m.papers) ? m : null));
    }
    return probe;
  }
  // The papers of the course being learnt: the English course has Eiken papers, the Japanese one JLPT.
  async function papersForCourse() {
    const m = await manifest();
    if (!m) return null;
    const exam = S.eiken() ? 'eiken' : 'jlpt';
    const lv = S.level();
    return m.papers.filter((p) => p && okId(p.id) && p.exam === exam && J.courseLevels().includes(p.level))
      .sort((a, b) => (a.level === lv ? -1 : 0) - (b.level === lv ? -1 : 0) || J.courseLevels().indexOf(a.level) - J.courseLevels().indexOf(b.level));
  }
  // Every file the paper names must come with its own signed link on the account server.
  async function loadPaper(id) {
    if (!okId(id)) return null;
    const p = await getJSON(`/papers/${id}`, LOAD_MS);
    if (!p || p.id !== id || !Array.isArray(p.sections) || !p.links || typeof p.links !== 'object') return null;
    const linked = (f) => typeof p.links[f] === 'string' && p.links[f].startsWith(`/papers/f/${id}/${f}?`);
    for (const s of p.sections) {
      if (!Array.isArray(s.pages) || !s.pages.every((f) => okFile(f, 'jpg') && linked(f)) || !Array.isArray(s.parts)) return null;
      if (s.audio && !s.audio.every((f) => okFile(f, 'mp3') && linked(f))) return null;
    }
    for (const k of ['script', 'answerPages']) if (p[k] && !p[k].every((f) => okFile(f, 'jpg') && linked(f))) return null;
    p.fetchedAt = Date.now();
    return p;
  }
  const loadKey = async (id) => {
    if (!okId(id)) return null;
    const k = await getJSON(`/papers/${id}/key`, LOAD_MS);
    return k && k.id === id && k.key ? k.key : null;
  };
  const paperTitle = (p) => (J.lang === 'ja' ? p.title : p.titleEn || p.title);
  // A page or track that fails to load (most likely an expired link) gets fresh links once; a second
  // failure is left alone, so nothing loops. One request serves every element that failed together.
  const freshLinks = (p) => {
    if (Date.now() - p.fetchedAt < 60000) return Promise.resolve();
    if (!p.refreshing) {
      p.refreshing = loadPaper(p.id).then((q) => { if (q) Object.assign(p, { links: q.links, fetchedAt: q.fetchedAt }); })
        .finally(() => { p.refreshing = null; });
    }
    return p.refreshing;
  };
  const retryOnce = (p, node, f) => {
    node.addEventListener('error', async () => {
      if (node.dataset.retried) return;
      node.dataset.retried = '1';
      await freshLinks(p);
      if (node.isConnected) node.src = fileUrl(p, f);
    });
    return node;
  };

  // How sections, parts and question numbers are named on the real paper.
  const secName = (p, s) => t(`psec_${p.exam}_${s.key}${s.writing ? '_w' : ''}`);
  const partName = (p, s, part) => t(p.exam === 'jlpt' ? 'ppart_jlpt' : s.key === 'listening' ? 'ppart_eiken_l' : 'ppart_eiken_r', { n: part.label });
  const qLabel = (p, s, q) => (p.exam === 'jlpt' ? q : s.key === 'listening' ? `No. ${q}` : `(${q})`);
  const qids = (s) => s.parts.flatMap((part, pi) => part.qs.map((q) => ({ id: `${pi}.${q}`, q, part, pi })));

  // ── Entry under Tests ───────────────────────────────────────────────────────
  // Fills the slot only for an approved account; otherwise the slot stays empty (no hint at all).
  J.papersEntry = async (slot) => {
    const list = await papersForCourse();
    if (!list || !list.length || !slot.isConnected) return;
    J.replace(slot, el('div', { class: 'list' }, el('a', { class: 'row-link', href: '#/papers', id: 'papers-entry' },
      el('span', { class: 'rl-main' }, el('b', { text: t('papersEntry') }), el('span', { class: 'fine', text: t('papersCount', { n: list.length }) })),
      el('span', { class: 'chip', text: t('privateTag') }), J.icon('next'))));
  };

  // ── Paper list ──────────────────────────────────────────────────────────────
  J.views.papers = async (main) => {
    if (!S.level()) { J.go('#/start'); return; }
    const head = el('div', { class: 'page-head' }, el('a', { class: 'icon-btn', href: '#/tests', 'aria-label': t('back') }, J.icon('back')),
      el('div', {}, el('h1', { text: t('papersEntry') }), el('p', { class: 'fine', text: t('papersLede') })));
    J.append(main, head);
    const list = await papersForCourse();
    if (!list) { J.append(main, el('div', { class: 'card note', id: 'papers-down' }, el('p', { text: t('papersDown') }))); return; }
    if (!list.length) { J.append(main, el('p', { text: t('papersNone') })); return; }
    const past = S.results().filter((r) => r.b.paper);
    J.append(main, el('div', { class: 'list', id: 'paper-list' }, list.map((p) => {
      const mine = past.filter((r) => r.b.paper === p.id);
      const best = mine.length ? Math.max(...mine.map((r) => r.b.total)) : null;
      return el('a', { class: 'row-link', href: '#/paper/' + p.id, 'data-paper': p.id },
        el('span', { class: 'rl-main' }, el('b', { text: paperTitle(p) }),
          el('span', { class: 'fine', text: t('paperInfo', { lv: J.lvName(p.level), n: p.count, min: p.minutes }) })),
        best !== null ? el('span', { class: 'chip', text: `${best} / ${p.count}` }) : null, J.icon('next'));
    })), el('p', { class: 'fine', text: t('paperLocal') }));
  };

  // ── Taking a paper ──────────────────────────────────────────────────────────
  J.views.paper = async (main, id) => {
    if (!S.level()) { J.go('#/start'); return; }
    const p = await loadPaper(id);
    if (!p) {
      J.append(main, el('div', { class: 'narrow stack' }, el('div', { class: 'card note', id: 'papers-down' }, el('p', { text: t('papersDown') })),
        el('a', { class: 'btn', href: '#/tests', text: t('backToTests') })));
      return;
    }
    const keyP = loadKey(id);                  // fetched now, so marking works even if the link drops later
    const answers = {};                         // "part.q" -> 1..4, per section key
    p.sections.forEach((s) => { answers[s.key] = {}; });
    const started = Date.now();
    let alive = true;
    let timer = null;
    let player = null;

    J.append(main, el('div', { class: 'narrow stack', id: 'paper-intro' },
      el('h1', { text: paperTitle(p) }),
      el('p', {}, el('span', { class: 'chip beta', text: t('paperTag') })),
      el('ol', { class: 'plain' }, p.sections.map((s) => el('li', {}, el('b', { text: secName(p, s) }), ' — ',
        t(s.byAudio ? 'paperSecAudio' : 'minQuestions', { min: s.minutes, n: qids(s).length })))),
      el('ul', { class: 'plain dots' },
        el('li', { text: t('paperRulePages') }), el('li', { text: t('paperRuleTimer') }), el('li', { text: t('paperRuleAudio') }),
        el('li', { text: t('paperLocal') })),
      el('button', { class: 'btn primary', type: 'button', id: 'start-paper', text: t('startTest'), onclick: () => {
        J.setFocus(true);
        J.leaveGuard = () => (alive ? t('leaveTest') : null);
        runSection(0);
      } }),
      el('a', { class: 'btn quiet', href: '#/papers', text: t('back') })));

    const stillHere = () => alive && main.isConnected;
    window.addEventListener('hashchange', function gone() {
      if (main.isConnected) return;
      stop();
      window.removeEventListener('hashchange', gone);
    });
    function stop() {
      alive = false;
      clearInterval(timer);
      if (player) { player.pause(); player.removeAttribute('src'); player.load(); player = null; }
    }

    function endSection(si) {
      clearInterval(timer);
      if (player) { player.pause(); player = null; }
      if (!stillHere()) return;
      if (si + 1 < p.sections.length) between(si + 1);
      else finish();
    }
    function between(si) {
      const next = p.sections[si];
      J.replace(main, el('div', { class: 'narrow stack', id: 'paper-break' },
        el('h1', { text: t('sectionDone', { s: secName(p, p.sections[si - 1]) }) }),
        el('p', { text: next.byAudio ? t('paperNextAudio', { s: secName(p, next) }) : t('nextSection', { s: secName(p, next), min: next.minutes }) }),
        el('button', { class: 'btn primary', type: 'button', id: 'start-section', text: t('startSection'), onclick: () => runSection(si) })));
      window.scrollTo(0, 0);
      main.querySelector('#start-section').focus();
    }

    // The answer sheet: one row per question, bubbles 1-4 (1-3 where the paper has three choices).
    // Tap a bubble to mark it, tap it again to clear it.
    function sheet(s) {
      const box = el('aside', { class: 'paper-sheet', id: 'answer-sheet', 'aria-label': t('paperSheet') },
        el('h2', { class: 'sheet-title', text: t('paperSheet') }));
      s.parts.forEach((part, pi) => {
        J.append(box, el('h3', { text: partName(p, s, part) }));
        part.qs.forEach((q) => {
          const id = `${pi}.${q}`;
          const label = qLabel(p, s, q);
          const row = el('div', { class: 'sheet-row', role: 'radiogroup', 'aria-label': label, 'data-q': id }, el('span', { class: 'qlabel', text: label }));
          for (let c = 1; c <= (part.choices || 4); c++) {
            J.append(row, el('button', { class: 'bubble', type: 'button', role: 'radio', 'aria-checked': String(answers[s.key][id] === c),
              'aria-label': t('paperBubble', { q: label, c }), 'data-c': c, text: String(c), onclick: (e) => {
                answers[s.key][id] = answers[s.key][id] === c ? undefined : c;
                row.querySelectorAll('.bubble').forEach((b) => b.setAttribute('aria-checked', String(answers[s.key][id] === Number(b.dataset.c))));
                e.currentTarget.focus();
              } }));
          }
          J.append(box, row);
        });
      });
      if (s.writing) J.append(box, el('p', { class: 'fine', text: t('paperWriting') }));
      return box;
    }
    const pagesNode = (files, alt) => el('div', { class: 'paper-pages' }, files.map((f, i) => retryOnce(p, el('img', {
      crossorigin: 'anonymous', src: fileUrl(p, f), alt: t(alt, { n: i + 1 }), loading: i < 2 ? 'eager' : 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' }), f)));

    async function runSection(si) {
      if (Date.now() - p.fetchedAt > FRESH_MS) {
        const q = await loadPaper(p.id);
        if (q) Object.assign(p, { links: q.links, fetchedAt: q.fetchedAt });
        if (!stillHere()) return;
      }
      const s = p.sections[si];
      const ids = qids(s);
      const bar = el('div', { class: 'sticky-bar test-bar' }, el('b', { text: secName(p, s) }));
      const sheetBox = sheet(s);
      const toggle = el('button', { class: 'btn small sheet-toggle', type: 'button', id: 'sheet-toggle', 'aria-controls': 'answer-sheet', 'aria-expanded': 'false',
        text: t('paperSheet'), onclick: () => {
          const open = !sheetBox.classList.contains('open');
          sheetBox.classList.toggle('open', open);
          toggle.setAttribute('aria-expanded', String(open));
          toggle.textContent = open ? t('paperHideSheet') : t('paperSheet');
        } });
      const finishBtn = el('button', { class: 'btn small', type: 'button', id: 'finish-section', text: t('finishSection'), onclick: () => {
        const blank = ids.filter((q) => !answers[s.key][q.id]).length;
        if (!confirm(blank ? t('finishBlank', { n: blank }) : t('finishSure'))) return;
        endSection(si);
      } });
      let audioBox = null;
      if (s.byAudio) {
        audioBox = listenPlayer(s);
        J.append(bar, audioBox.status, toggle, finishBtn);
      } else {
        const clock = el('span', { class: 'timer', role: 'timer', id: 'section-timer' });
        const ends = Date.now() + s.minutes * 60000;
        let warned = false;
        const tick = () => {
          const left = Math.max(0, Math.ceil((ends - Date.now()) / 1000));
          clock.textContent = mmss(left);
          clock.classList.toggle('low', left <= 300);
          if (left <= 300 && !warned) { warned = true; J.toast(t('fiveLeft')); }
          if (left <= 0) { J.toast(t('timeUp')); endSection(si); }
        };
        J.append(bar, clock, toggle, finishBtn);
        timer = setInterval(tick, 1000);
        tick();
      }
      J.replace(main, bar,
        el('div', { class: 'paper-layout' },
          el('div', { class: 'paper-main' }, audioBox && audioBox.node, pagesNode(s.pages, 'paperPageN')),
          sheetBox));
      window.scrollTo(0, 0);
    }

    // The official audio, part after part, as on the day: one play button, no seeking.
    function listenPlayer(s) {
      const status = el('span', { class: 'timer', role: 'status', id: 'listen-status', text: t('paperReady') });
      const btn = el('button', { class: 'btn primary', type: 'button', id: 'paper-play', text: t('paperPlay') });
      let k = 0;
      const retried = new Set();
      const partOf = (i) => s.parts.find((part) => part.audio === i) || s.parts[i];
      const show = () => {
        if (!player) return;
        const len = Number.isFinite(player.duration) ? player.duration : 0;
        status.textContent = t('paperTrack', { part: partName(p, s, partOf(k)), at: mmss(player.currentTime || 0), len: mmss(len) });
      };
      // from: where to go on after a failed load got fresh links (the same track, from the same second).
      const playTrack = (from = 0) => {
        if (!stillHere()) return;
        const a = new Audio();
        player = a;
        player.crossOrigin = 'anonymous';
        player.preload = 'auto';
        player.src = fileUrl(p, s.audio[k]);
        if (from) player.addEventListener('loadedmetadata', () => { a.currentTime = from; }, { once: true });
        player.addEventListener('loadedmetadata', show);
        player.addEventListener('timeupdate', show);
        player.addEventListener('ended', () => {
          k++;
          if (k < s.audio.length) playTrack();
          else { status.textContent = t('paperAudioDone'); btn.hidden = true; J.toast(t('paperAudioDone')); }
        });
        player.addEventListener('error', async () => {
          if (player !== a) return;
          if (!retried.has(k)) {
            retried.add(k);
            const at = a.currentTime || 0;
            await freshLinks(p);
            if (player === a && stillHere()) playTrack(at);
            return;
          }
          player = null; status.textContent = t('paperAudioFail'); btn.textContent = t('paperPlay');
        });
        player.play().then(() => { btn.textContent = t('paperPause'); }).catch(() => { btn.textContent = t('paperPlay'); });
      };
      btn.addEventListener('click', () => {
        if (!player) { playTrack(); return; }
        if (player.paused) player.play().then(() => { btn.textContent = t('paperPause'); }).catch(() => {});
        else { player.pause(); btn.textContent = t('paperPlay'); }
      });
      return { status, node: el('div', { class: 'card paper-audio' }, el('p', { class: 'fine', text: t('paperAudioNote') }), btn) };
    }

    async function finish() {
      stop();
      J.leaveGuard = null;
      J.replace(main, el('p', { class: 'fine', text: t('paperMarking') }));
      const key = await keyP;
      if (!key) {
        J.setFocus(false);
        J.replace(main, el('div', { class: 'narrow stack' }, el('div', { class: 'card note', id: 'papers-down' }, el('p', { text: t('paperNoKey') })),
          el('a', { class: 'btn', href: '#/tests', text: t('backToTests') })));
        return;
      }
      const groups = p.sections.map((s) => {
        let r = 0, n = 0;
        for (const q of qids(s)) {
          const right = key[s.key] && key[s.key][q.id];
          if (!right) continue;
          n++;
          if (answers[s.key][q.id] === right) r++;
        }
        return { key: s.key, est: r, max: n, min: 0, r, n };
      });
      const total = groups.reduce((a, g) => a + g.r, 0);
      const rid = S.addResult({
        level: p.level, paper: p.id, exam: p.exam, title: p.title, titleEn: p.titleEn || p.title, official: 1,
        total, groups, types: {}, passed: null,
        ans: Object.fromEntries(p.sections.map((s) => [s.key, qids(s).map((q) => answers[s.key][q.id] || '-').join('')])),
        ms: Date.now() - started,
      });
      J.go('#/result/' + rid);
    }
  };

  // ── Result and review ───────────────────────────────────────────────────────
  // Raw counts per section (no score conversion). The review fetches the key and pages again (fresh links).
  J.paperResult = (main, r) => {
    const b = r.b;
    const title = (J.lang === 'ja' ? b.title : b.titleEn) || b.title;
    const max = b.groups.reduce((a, g) => a + g.max, 0);
    const secLabel = (g) => t(`psec_${b.exam}_${g.key}`);
    J.append(main, el('div', { class: 'page-head' }, el('a', { class: 'icon-btn', href: '#/tests', 'aria-label': t('back') }, J.icon('back')),
      el('div', {}, el('h1', { text: title }), el('p', { class: 'fine', text: new Date(r.t).toLocaleString(J.lang === 'ja' ? 'ja-JP' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) }))),
    el('div', { class: 'narrow stack', id: 'result' },
      el('div', { class: 'card stack' },
        el('p', { class: 'chip beta', text: t('paperTag') }),
        el('p', { class: 'total' }, el('span', { class: 'big-num', id: 'total-score', text: String(b.total) }), el('span', { text: ` / ${max}` })),
        ...b.groups.map((g) => el('div', { class: 'score-row', 'data-group': g.key },
          el('div', { class: 'row-between' }, el('b', { text: secLabel(g) }), el('span', { class: 'score', text: `${g.r} / ${g.n}` })),
          el('span', { class: 'meter', role: 'img', 'aria-label': `${g.r} / ${g.n}` }, el('span', { class: 'fill', style: { width: `${g.n ? (100 * g.r) / g.n : 0}%` } })))),
        el('p', { class: 'fine', text: t('paperRawNote') }),
        el('p', { class: 'fine', text: t('paperLocal') })),
      el('button', { class: 'btn primary', type: 'button', id: 'show-review', text: t('paperReview'), onclick: async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const [p, key] = await Promise.all([loadPaper(b.paper), loadKey(b.paper)]);
        if (!p || !key) { btn.replaceWith(el('div', { class: 'card note', id: 'papers-down' }, el('p', { text: t('papersDown') }))); return; }
        btn.replaceWith(review(p, key, b));
      } }),
      el('a', { class: 'btn', href: '#/tests', text: t('backToTests') })));
  };

  function review(p, key, b) {
    const box = el('div', { class: 'stack', id: 'review' });
    let wrong = 0;
    for (const s of p.sections) {
      const given = String((b.ans && b.ans[s.key]) || '');
      const rows = [];
      qids(s).forEach((q, i) => {
        const right = key[s.key] && key[s.key][q.id];
        const mine = given[i] && given[i] !== '-' ? Number(given[i]) : null;
        if (!right || mine === right) return;
        wrong++;
        rows.push(el('div', { class: 'row-static paper-wrong', 'data-q': q.id },
          el('b', { text: `${partName(p, s, q.part)} · ${qLabel(p, s, q.q)}` }),
          el('span', {}, el('span', { class: 'chip no', text: mine ? t('paperYour', { a: mine }) : t('noAnswer') }), ' ',
            el('span', { class: 'chip ok', text: t('paperRight', { a: right }) }))));
      });
      J.append(box, el('h2', { text: secName(p, s) }),
        rows.length ? el('div', { class: 'list' }, rows) : el('p', { text: t('allRight') }),
        s.audio ? el('div', { class: 'stack paper-tracks' }, s.audio.map((f, i) => el('div', { class: 'row-static' },
          el('span', { text: partName(p, s, s.parts.find((part) => part.audio === i) || s.parts[i]) }),
          retryOnce(p, el('audio', { controls: '', preload: 'none', crossorigin: 'anonymous', src: fileUrl(p, f) }), f)))) : null,
        el('details', { class: 'card' }, el('summary', { text: t('paperPages') }), pagesOf(p, s.pages)));
    }
    if (p.script && p.script.length) J.append(box, el('details', { class: 'card' }, el('summary', { text: t('paperScript') }), pagesOf(p, p.script)));
    if (p.answerPages && p.answerPages.length) J.append(box, el('details', { class: 'card' }, el('summary', { text: t('paperAnswerPage') }), pagesOf(p, p.answerPages)));
    box.dataset.wrong = String(wrong);
    return box;
  }
  const pagesOf = (p, files) => el('div', { class: 'paper-pages' }, files.map((f, i) => retryOnce(p, el('img', {
    crossorigin: 'anonymous', src: fileUrl(p, f), alt: t('paperPageN', { n: i + 1 }), loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' }), f)));
})();
