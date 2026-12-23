// Custom decks (Anki-style): up to 50 decks of your own cards next to the course's review cards, on the
// same FSRS-4.5 schedule (srs.js). A card has a front and a back, plus an optional reading (or IPA),
// example and notes: plain text only, always shown with textContent. A deck has a language (of the front:
// for the speak button and the dictionary), a daily cap on new cards and a direction (front to back, back
// to front, or both). Cram goes through every card without changing the schedule. Decks and cards are
// kept in the device's slot and sync with the account (store.js, account.js); a deleted one stays deleted.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;
  const S = J.store;
  const D = (J.decks = {});

  const MAX_DECKS = 50;
  const MAX_CARDS = 5000;
  const CAPS = { name: 60, front: 200, back: 500, reading: 100, example: 500, notes: 1000 };
  const CARD_KEYS = ['front', 'back', 'reading', 'example', 'notes'];
  const TAG_RE = /<[/!?A-Za-z]/;                 // what a browser would read as a tag (the server refuses it too)
  const CTRL_RE = /[\x00-\x08\x0b-\x1f\x7f]/;     // eslint-disable-line no-control-regex
  const MIN = 60000;
  const AHEAD = 20 * MIN;                         // a learning card due within 20 minutes comes back in the session
  const SESSION_MAX = 300;
  let lastDeck = null;                            // the deck the last card went into (this page load)

  // ── Data ────────────────────────────────────────────────────────────────────
  const created = (r) => r.c || r.t;
  D.list = () => Object.entries(S.slot.decks).filter(([, d]) => !d.gone).sort((a, b) => created(a[1]) - created(b[1]))
    .map(([id, d]) => ({ id, ...d.b }));
  D.get = (id) => { const d = S.slot.decks[id]; return d && !d.gone ? { id, ...d.b } : null; };
  D.cards = (deckId) => Object.entries(S.slot.dcards).filter(([, c]) => !c.gone && c.b.deck === deckId)
    .sort((a, b) => created(a[1]) - created(b[1])).map(([id, c]) => ({ id, ...c.b }));
  D.card = (id) => { const c = S.slot.dcards[id]; return c && !c.gone && D.get(c.b.deck) ? { id, ...c.b } : null; };
  D.cardCount = () => Object.values(S.slot.dcards).filter((c) => !c.gone && D.get(c.b.deck)).length;

  const sides = (dir) => (dir === 'r' ? ['r'] : dir === 'b' ? ['f', 'r'] : ['f']);
  const sid = (id, side) => (side === 'r' ? `d:${id}~r` : `d:${id}`);
  const stateOf = (id, side) => { const c = S.slot.cards[sid(id, side)]; return c && !c.s.gone ? c.s : null; };
  const otherLang = (lang) => (lang === 'ja' ? 'en' : 'ja');

  // Due: studied before and due now. New: not studied yet, up to what is left of today's cap. Total: cards.
  D.counts = (deck, now = Date.now()) => {
    const day = J.today(new Date(now));
    let due = 0, fresh = 0, today = 0;
    const cards = D.cards(deck.id);
    for (const c of cards) {
      for (const side of ['f', 'r']) {
        const st = stateOf(c.id, side);
        if (st && st.nd === day) today++;
        if (!sides(deck.dir).includes(side)) continue;
        if (!st || st.st === 0) fresh++;
        else if (st.due <= now) due++;
      }
    }
    const left = Math.max(0, (Number(deck.np) || 0) - today);
    return { due, new: Math.min(fresh, left), fresh, left, total: cards.length };
  };
  // For the Review tab's badge: what custom decks have to study now.
  D.dueAll = () => D.list().reduce((a, d) => { const c = D.counts(d); return a + c.due + c.new; }, 0);
  // The course's own review deck, counted the same way (its new cards are due at once).
  D.courseCounts = (now = Date.now()) => {
    const live = S.liveCards();
    const fresh = live.filter(([, c]) => c.s.st === 0).length;
    return { due: live.filter(([, c]) => c.s.st !== 0 && c.s.due <= now).length, new: fresh, total: live.length };
  };

  // Today's queue: due cards (oldest first), then new ones up to the cap; new fronts before new backs.
  function queue(deck, now) {
    const due = [], fresh = [];
    for (const c of D.cards(deck.id)) {
      for (const side of sides(deck.dir)) {
        const st = stateOf(c.id, side);
        if (!st || st.st === 0) fresh.push({ card: c, side });
        else if (st.due <= now) due.push({ card: c, side, due: st.due });
      }
    }
    due.sort((a, b) => a.due - b.due);
    fresh.sort((a, b) => (a.side === b.side ? 0 : a.side === 'f' ? -1 : 1));
    return [...due, ...fresh.slice(0, D.counts(deck, now).left)];
  }

  // ── Checks (the server applies the same ones) ───────────────────────────────
  const fieldName = (k) => t('field_' + k);
  function problem(obj, keys) {
    for (const k of keys) {
      const v = obj[k] || '';
      if (v.length > CAPS[k]) return t('tooLong', { field: fieldName(k), max: CAPS[k] });
      if (TAG_RE.test(v)) return t('plainOnly');
      if (CTRL_RE.test(v)) return t('plainOnly');
    }
    return '';
  }
  const clean = (v) => String(v || '').replace(/\r\n?/g, '\n').trim();

  // name, lang, np, dir -> { id } or { error }
  D.saveDeck = (id, f) => {
    const b = { name: clean(f.name), lang: f.lang === 'en' ? 'en' : 'ja', np: Math.max(0, Math.min(999, Math.round(Number(f.np)) || 0)), dir: ['f', 'r', 'b'].includes(f.dir) ? f.dir : 'f' };
    if (!b.name) return { error: t('needName') };
    const bad = problem(b, ['name']);
    if (bad) return { error: bad };
    if (!id && D.list().length >= MAX_DECKS) return { error: t('tooManyDecks') };
    const key = id || J.uid(12);
    if (!S.putDeck(key, b)) return { error: t('deckGone') };
    return { id: key };
  };
  // deck, front, back, reading, example, notes -> { id } or { error }
  D.saveCard = (id, f) => {
    const b = { deck: f.deck };
    for (const k of CARD_KEYS) { const v = clean(f[k]); if (v || k === 'front' || k === 'back') b[k] = v; }
    if (!D.get(b.deck)) return { error: t('pickDeck') };
    if (!b.front) return { error: t('needFront') };
    if (!b.back) return { error: t('needBack') };
    const bad = problem(b, CARD_KEYS);
    if (bad) return { error: bad };
    if (!id && D.cardCount() >= MAX_CARDS) return { error: t('tooManyCards') };
    const key = id || J.uid(12);
    if (!S.putDCard(key, b)) return { error: t('cardGone') };
    return { id: key };
  };

  // ── The built-in dictionary (JMdict words for Japanese, the Eiken lexicon for English) ──
  D.lookup = async (text, lang) => {
    const q = clean(text);
    if (!q) return null;
    const levels = lang === 'en' ? J.READY_E : J.READY_LEVELS;
    for (const lv of levels) {
      let lex = null, words = [];
      try { [lex, words] = await Promise.all([J.levelData(lv, 'lex'), J.levelData(lv, 'words')]); } catch { continue; }
      if (lang === 'en') {
        const k = J.enKey(q, lex.entries);
        const e = k && lex.entries[k];
        if (e && e.m && e.m.length) return { front: e.w, back: e.m.slice(0, 3).join('、'), reading: e.ipa ? `/${e.ipa}/` : '', notes: e.wa || '' };
        continue;
      }
      const all = [...words, ...Object.values(lex.entries)];
      const e = all.find((x) => x.w === q) || all.find((x) => x.r === q);
      if (e && e.m && e.m.length) return { front: e.w, back: e.m.slice(0, 3).join('; '), reading: e.r && e.r !== e.w ? e.r : '' };
    }
    return null;
  };
  const cut = (v, k) => String(v || '').slice(0, CAPS[k]);

  // ── "Add to a deck" on a word sheet ─────────────────────────────────────────
  // fields: front, back, reading, notes (from the sheet); lang: the word's language.
  J.deckAdd = (fields, lang) => {
    const box = el('div', { class: 'deck-add stack' });
    const add = (deckId) => {
      const deck = D.get(deckId);
      if (D.cards(deckId).some((c) => c.front === fields.front)) {
        J.replace(box, el('p', { class: 'fine', role: 'status', text: t('alreadyInDeck', { deck: deck.name }) }));
        return;
      }
      const r = D.saveCard(null, { deck: deckId, front: cut(fields.front, 'front'), back: cut(fields.back, 'back'), reading: cut(fields.reading, 'reading'), notes: cut(fields.notes, 'notes') });
      const msg = r.error || t('addedToDeck', { deck: deck.name });
      J.replace(box, el('p', { class: r.error ? 'err' : 'fine', role: 'status', id: 'deck-added', text: msg }));
      if (!r.error) J.toast(msg);
    };
    const pick = () => {
      const decks = D.list();
      const mine = decks.find((d) => d.name === t('defaultDeck'));
      J.replace(box, el('p', { class: 'fine', text: t('pickDeck') }),
        el('div', { class: 'deck-choices' },
          decks.map((d) => el('button', { class: 'btn small', type: 'button', 'data-deck': d.id, text: d.name, onclick: () => add(d.id) })),
          mine || decks.length >= MAX_DECKS ? null : el('button', { class: 'btn small', type: 'button', id: 'deck-new-default', text: t('newDeckNamed', { name: t('defaultDeck') }), onclick: () => {
            const r = D.saveDeck(null, { name: t('defaultDeck'), lang, np: 20, dir: 'f' });
            if (r.error) J.toast(r.error); else add(r.id);
          } })));
      const first = box.querySelector('button');
      if (first) first.focus({ preventScroll: true });
    };
    J.append(box, el('button', { class: 'btn', type: 'button', id: 'add-deck', text: t('addToDeck'), onclick: pick }));
    return box;
  };

  // ── Screens ─────────────────────────────────────────────────────────────────
  const pageHead = (title, sub, backHref) => el('div', { class: 'page-head' },
    backHref && el('a', { class: 'icon-btn', href: backHref, 'aria-label': t('back') }, J.icon('back')),
    el('div', {}, el('h1', { text: title }), sub && el('p', { class: 'fine', text: sub })));
  const needLevel = () => { if (S.level()) return false; J.go('#/start'); return true; };
  const counts = (c) => el('span', { class: 'deck-counts' },
    el('span', { class: 'n-due', text: t('nDue', { n: c.due }) }), el('span', { class: 'n-new', text: t('nNew', { n: c.new }) }),
    el('span', { class: 'n-total', text: t('nTotal', { n: c.total }) }));
  const deckSub = (d) => `${t(d.lang === 'en' ? 'langEn' : 'langJa')} · ${t('dir_' + d.dir)} · ${t('npShort', { n: d.np })}`;

  // The Review tab: the course's review deck, then your own decks.
  J.views.decks = (main) => {
    if (needLevel()) return;
    const cc = D.courseCounts();
    const decks = D.list();
    const row = (id, name, sub, c, href, studyHref) => el('div', { class: 'deck-row', 'data-deck': id },
      el('a', { class: 'deck-main', href }, el('b', { text: name }), el('span', { class: 'fine', text: sub }), counts(c)),
      el('a', { class: 'btn small' + (c.due + c.new ? ' primary' : ''), href: studyHref, 'aria-label': `${t('study')}: ${name}`, text: t('study') }));
    J.append(main, pageHead(t('decksTitle'), t('decksLede')),
      el('div', { class: 'narrow stack' },
        el('div', { class: 'list deck-list', id: 'deck-list' },
          row('course', t('courseDeck'), t('courseDeckSub', { lv: J.lvName(S.level()) }), cc, '#/review', '#/review'),
          decks.map((d) => row(d.id, d.name, deckSub(d), D.counts(d), '#/deck/' + d.id, `#/deck/${d.id}/study`))),
        decks.length ? null : el('div', { class: 'card note', id: 'no-decks' }, el('p', { text: t('noDecks') })),
        el('div', { class: 'row2' },
          el('a', { class: 'btn' + (decks.length ? '' : ' primary'), href: '#/deck/new', id: 'new-deck', text: t('newDeck') }),
          decks.length ? el('a', { class: 'btn', href: '#/card/new', id: 'new-card', text: t('newCard') }) : null),
        S.eiken() ? el('a', { class: 'row-link', href: '#/mistakes', id: 'decks-mistakes' }, el('span', { class: 'rl-main' }, el('b', { text: t('mistakesTitle') }), el('span', { class: 'fine', text: t('mistakesSub') })), J.icon('next')) : null,
        el('p', { class: 'fine', text: t('decksNote') })));
  };

  // One deck: counts and what to do with it; also new (form), study, cram and manage.
  J.views.deck = (main, id, mode) => {
    if (needLevel()) return;
    if (id === 'new') return deckForm(main, null);
    const deck = D.get(id);
    if (!deck) { J.go('#/decks'); return; }
    if (mode === 'study') return study(main, deck, false);
    if (mode === 'cram') return study(main, deck, true);
    if (mode === 'manage') return manage(main, deck);
    const c = D.counts(deck);
    const now = Date.now();
    const later = D.cards(id).flatMap((x) => sides(deck.dir).map((s) => stateOf(x.id, s))).filter((s) => s && s.st !== 0 && s.due > now).map((s) => s.due);
    const ready = c.due + c.new;
    J.append(main, pageHead(deck.name, deckSub(deck), '#/decks'),
      el('div', { class: 'narrow stack', id: 'deck-view' },
        el('div', { class: 'grid3' },
          el('div', { class: 'stat' }, el('b', { class: 'n-due', text: String(c.due) }), el('span', { text: t('dueLabel') })),
          el('div', { class: 'stat' }, el('b', { class: 'n-new', text: String(c.new) }), el('span', { text: t('newLabel', { n: deck.np }) })),
          el('div', { class: 'stat' }, el('b', { text: String(c.total) }), el('span', { text: t('totalLabel') }))),
        ready ? el('a', { class: 'btn primary big', href: `#/deck/${id}/study`, id: 'study-deck', text: t('studyN', { n: ready }) })
          : el('div', { class: 'card note', id: 'deck-clear' }, el('p', { text: c.total ? (later.length ? t('nothingDue', { when: J.spanText(Math.min(...later) - now) }) : t('nothingNew')) : t('nothingAtAll') })),
        c.total ? el('a', { class: 'btn', href: `#/deck/${id}/cram`, id: 'cram-deck', text: t('cram') }) : null,
        c.total ? el('p', { class: 'fine', text: t('cramNote') }) : null,
        el('div', { class: 'row2' },
          el('a', { class: 'btn', href: '#/card/new/' + id, id: 'add-to-deck', text: t('newCard') }),
          el('a', { class: 'btn', href: `#/deck/${id}/manage`, id: 'manage-deck', text: t('manageDeck') }))));
  };

  const seg = (name, value, label, current) => el('button', { class: 'seg' + (current === value ? ' on' : ''), type: 'button', 'aria-pressed': String(current === value), ['data-' + name]: value,
    onclick: (e) => {
      const g = e.currentTarget.parentNode;
      for (const b of g.querySelectorAll('.seg')) { const on = b === e.currentTarget; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
    } }, label);
  const segValue = (box, name) => { const b = box.querySelector(`.seg.on[data-${name}]`); return b ? b.getAttribute('data-' + name) : null; };
  const field = (label, input, hint) => el('label', { class: 'field' }, el('span', { text: label }), input, hint ? el('span', { class: 'hint', text: hint }) : null);

  // Name, language of the front, new cards a day and direction; for a new deck or an existing one.
  function deckForm(main, deck, mount) {
    const d = deck || { name: '', lang: S.eiken() ? 'en' : 'ja', np: 20, dir: 'f' };
    const name = el('input', { type: 'text', id: 'deck-name', maxlength: CAPS.name, value: d.name, autocomplete: 'off' });
    const np = el('input', { type: 'number', id: 'deck-np', min: 0, max: 999, step: 1, inputmode: 'numeric', value: d.np });
    const err = el('p', { class: 'err', role: 'alert', hidden: true });
    const form = el('form', { class: 'card stack', id: 'deck-form', novalidate: true, onsubmit: (e) => {
      e.preventDefault();
      const r = D.saveDeck(deck && deck.id, { name: name.value, lang: segValue(form, 'lang'), np: np.value, dir: segValue(form, 'dir') });
      if (r.error) { err.textContent = r.error; err.hidden = false; return; }
      J.toast(t(deck ? 'deckSaved' : 'deckCreated'));
      J.go(deck ? `#/deck/${r.id}/manage` : '#/deck/' + r.id);
    } },
    field(t('field_name'), name),
    el('div', { class: 'field' }, el('span', { id: 'lang-l', text: t('deckLang') }),
      el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'lang-l' }, seg('lang', 'ja', t('langJa'), d.lang), seg('lang', 'en', t('langEn'), d.lang))),
    field(t('newPerDay'), np),
    el('div', { class: 'field' }, el('span', { id: 'dir-l', text: t('direction') }),
      el('div', { class: 'segs', role: 'group', 'aria-labelledby': 'dir-l' }, ['f', 'r', 'b'].map((v) => seg('dir', v, t('dir_' + v), d.dir)))),
    err,
    el('button', { class: 'btn primary', type: 'submit', id: 'deck-save', text: t(deck ? 'saveDeck' : 'createDeck') }));
    if (mount) return form;
    J.append(main, pageHead(t('newDeckTitle'), null, '#/decks'), el('div', { class: 'narrow stack' }, form));
    name.focus();
    return form;
  }

  function manage(main, deck) {
    const input = el('input', { type: 'search', id: 'card-search', placeholder: t('searchCards'), 'aria-label': t('searchCards'), autocomplete: 'off' });
    const list = el('div', { class: 'list', id: 'card-list' });
    const all = D.cards(deck.id);
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      const hits = all.filter((c) => !q || CARD_KEYS.some((k) => (c[k] || '').toLowerCase().includes(q))).slice(0, 200);
      J.replace(list, hits.map((c) => el('a', { class: 'row-link', href: '#/card/' + c.id, 'data-card': c.id },
        el('span', { class: 'rl-main' }, el('b', { lang: deck.lang, text: c.front }), el('span', { class: 'fine', lang: otherLang(deck.lang), text: c.back })), J.icon('next'))));
      if (!hits.length) J.append(list, el('p', { class: 'row-static fine', text: all.length ? t('noMatches') : t('nothingAtAll') }));
    };
    input.addEventListener('input', draw);
    J.append(main, pageHead(t('manageDeck'), deck.name, '#/deck/' + deck.id),
      el('div', { class: 'narrow stack' },
        deckForm(main, deck, true),
        el('div', { class: 'row-between' }, el('h2', { text: t('cardsN', { n: all.length }) }), el('a', { class: 'btn small', href: '#/card/new/' + deck.id, text: t('newCard') })),
        all.length ? input : null, list,
        el('button', { class: 'btn quiet red', type: 'button', id: 'delete-deck', text: t('deleteDeck'), onclick: () => {
          if (!confirm(t('deleteDeckQ', { name: deck.name, n: all.length }))) return;
          S.dropDeck(deck.id);
          J.toast(t('deckDeleted'));
          J.go('#/decks');
        } })));
    draw();
  }

  // A card: new (in a deck, or pick one) or edited. The front fills empty fields from the dictionary.
  J.views.card = (main, id, deckId) => {
    if (needLevel()) return;
    const decks = D.list();
    if (!decks.length) { J.go('#/deck/new'); return; }
    const old = id && id !== 'new' ? D.card(id) : null;
    if (id && id !== 'new' && !old) { J.go('#/decks'); return; }
    const start = old ? old.deck : D.get(deckId) ? deckId : (decks.find((d) => d.id === lastDeck) || decks[0]).id;
    const deckSel = el('select', { id: 'card-deck' }, decks.map((d) => el('option', { value: d.id, text: d.name })));
    deckSel.value = start;
    const lang = () => (D.get(deckSel.value) || decks[0]).lang;
    const inputs = {
      front: el('input', { type: 'text', id: 'card-front', maxlength: CAPS.front, autocomplete: 'off', spellcheck: 'false' }),
      back: el('textarea', { id: 'card-back', rows: 2, maxlength: CAPS.back }),
      reading: el('input', { type: 'text', id: 'card-reading', maxlength: CAPS.reading, autocomplete: 'off', spellcheck: 'false' }),
      example: el('textarea', { id: 'card-example', rows: 2, maxlength: CAPS.example }),
      notes: el('textarea', { id: 'card-notes', rows: 2, maxlength: CAPS.notes }),
    };
    for (const k of CARD_KEYS) inputs[k].value = old ? old[k] || '' : '';
    const readingLabel = el('span', { text: '' });
    const setLangs = () => {
      const l = lang();
      inputs.front.lang = l; inputs.reading.lang = l === 'en' ? 'en' : 'ja'; inputs.example.lang = l; inputs.back.lang = otherLang(l);
      readingLabel.textContent = t(l === 'en' ? 'field_ipa' : 'field_reading');
    };
    deckSel.addEventListener('change', setLangs);
    setLangs();
    const note = el('p', { class: 'fine', id: 'dict-note', role: 'status' });
    const err = el('p', { class: 'err', role: 'alert', hidden: true });
    // Fills only empty fields, so nothing typed is ever replaced.
    const fill = async (say) => {
      const want = inputs.front.value;
      const hit = await D.lookup(want, lang());
      if (inputs.front.value !== want) return;
      if (!hit) { if (say) note.textContent = t('dictNone'); return; }
      let n = 0;
      for (const k of ['back', 'reading', 'notes']) if (hit[k] && !inputs[k].value.trim()) { inputs[k].value = cut(hit[k], k); n++; }
      note.textContent = n ? t('dictFilled') : say ? t('dictNothingNew') : '';
    };
    inputs.front.addEventListener('change', () => fill(false));
    const form = el('form', { class: 'card stack', id: 'card-form', novalidate: true, oninput: () => { err.hidden = true; }, onsubmit: (e) => {
      e.preventDefault();
      const r = D.saveCard(old && old.id, { deck: deckSel.value, ...Object.fromEntries(CARD_KEYS.map((k) => [k, inputs[k].value])) });
      if (r.error) { err.textContent = r.error; err.hidden = false; return; }
      lastDeck = deckSel.value;
      if (old) { J.toast(t('cardSaved')); J.go(`#/deck/${deckSel.value}/manage`); return; }
      // Adding: stay on the form for the next card, as in a notebook.
      J.toast(t('cardAdded'));
      for (const k of CARD_KEYS) inputs[k].value = '';
      note.textContent = '';
      inputs.front.focus();
    } },
    field(t('deckField'), deckSel),
    field(t('field_front'), inputs.front),
    el('button', { class: 'btn small', type: 'button', id: 'dict-fill', text: t('fillDict'), onclick: () => fill(true) }),
    note,
    field(t('field_back'), inputs.back),
    el('label', { class: 'field' }, readingLabel, inputs.reading),
    field(t('field_example'), inputs.example),
    field(t('field_notes'), inputs.notes),
    err,
    el('button', { class: 'btn primary', type: 'submit', id: 'card-save', text: t(old ? 'saveCard' : 'addCard') }),
    old ? el('button', { class: 'btn quiet red', type: 'button', id: 'delete-card', text: t('deleteCard'), onclick: () => {
      if (!confirm(t('deleteCardQ'))) return;
      S.dropDCard(old.id);
      J.toast(t('cardDeleted'));
      J.go(`#/deck/${old.deck}/manage`);
    } }) : null);
    J.append(main, pageHead(t(old ? 'editCard' : 'newCardTitle'), t('plainNote'), old ? `#/deck/${old.deck}/manage` : (D.get(deckId) ? '#/deck/' + deckId : '#/decks')),
      el('div', { class: 'narrow stack' }, form));
    inputs.front.focus();
  };

  // ── Studying ────────────────────────────────────────────────────────────────
  // Show the question side, then the answer; grade Again/Hard/Good/Easy (with the next interval on each
  // button). Cram: every card in a shuffled order, "Again" or "Got it", and the schedule doesn't change.
  function study(main, deck, cram) {
    const now0 = Date.now();
    const items = cram ? J.shuffle(D.cards(deck.id).flatMap((card) => sides(deck.dir).map((side) => ({ card, side })))) : queue(deck, now0);
    const back = '#/deck/' + deck.id;
    if (!items.length) { J.go(back); return; }
    let i = 0, right = 0, graded = 0;
    const hadToday = S.streak().today;
    const bar = el('span', { class: 'lprog-fill' });
    const prog = el('div', { class: 'lprog narrow', role: 'progressbar', 'aria-label': deck.name, 'aria-valuemin': '0' }, bar);
    const box = el('div', { class: 'narrow stack review-box', id: 'deck-study' });
    J.append(main, pageHead(cram ? t('cramTitle', { name: deck.name }) : deck.name, cram ? t('cramNote') : null, back), prog, box);
    const speak = (card) => {
      const text = deck.lang === 'ja' && card.reading && !/[A-Za-z]/.test(card.reading) ? card.reading : card.front;
      J.audio.word(text, deck.lang).then((ok) => { if (ok === false) J.toast(t('noVoiceShort')); });
    };
    const show = () => {
      bar.style.width = `${Math.round((100 * i) / items.length)}%`;
      prog.setAttribute('aria-valuemax', String(items.length));
      prog.setAttribute('aria-valuenow', String(i));
      if (i >= items.length) return done();
      const { card, side } = items[i];
      const flang = deck.lang, blang = otherLang(deck.lang);
      const [qText, qLang, aText, aLang] = side === 'f' ? [card.front, flang, card.back, blang] : [card.back, blang, card.front, flang];
      const speakBtn = el('button', { class: 'icon-btn', type: 'button', 'aria-label': t('speak'), hidden: side === 'r', onclick: () => speak(card) }, J.icon('speak'));
      const answer = el('div', { class: 'card-back', hidden: true },
        el('p', { class: 'big-note answer-text', lang: aLang, text: aText }),
        card.reading ? el('p', { class: deck.lang === 'en' ? 'ipa reading' : 'jp reading', lang: deck.lang, text: card.reading }) : null,
        card.example ? el('p', { class: 'example-text', lang: deck.lang, text: card.example }) : null,
        card.notes ? el('p', { class: 'fine notes-text', text: card.notes }) : null);
      const next = () => { i++; show(); };
      let grades;
      if (cram) {
        grades = el('div', { class: 'grades two', hidden: true },
          el('button', { class: 'btn grade g1', type: 'button', 'data-g': 1, onclick: () => {
            if ((items[i].again || 0) < 2 && items.length < SESSION_MAX) items.push({ ...items[i], again: (items[i].again || 0) + 1 });
            next();
          } }, el('b', { text: t('grade1') })),
          el('button', { class: 'btn grade g3', type: 'button', 'data-g': 3, onclick: () => { right++; graded++; next(); } }, el('b', { text: t('gotIt') })));
      } else {
        const st = stateOf(card.id, side) || J.srs.fresh();
        const pv = J.srs.preview(st);
        grades = el('div', { class: 'grades', hidden: true }, [1, 2, 3, 4].map((g) => el('button', { class: 'btn grade g' + g, type: 'button', 'data-g': g, onclick: () => {
          const at = Date.now();
          const ns = J.srs.rate(st, g, at);
          if (!st.st) ns.nd = J.today(new Date(at));                 // counts against today's new cards
          S.putCard(sid(card.id, side), ns, null);
          S.answer(S.level(), 'srs', g >= 3);
          if (g >= 3) right++;
          graded++;
          if (ns.due - at <= AHEAD && items.length < SESSION_MAX) items.push({ card, side });
          next();
        } }, el('b', { text: t('grade' + g) }), el('span', { text: J.spanText(pv[g - 1]) }))));
      }
      const showBtn = el('button', { class: 'btn primary', type: 'button', id: 'show-answer', text: t('showAnswer'), onclick: () => {
        answer.hidden = false; grades.hidden = false; showBtn.hidden = true; speakBtn.hidden = false;
        grades.querySelector('[data-g="3"]').focus({ preventScroll: true });
      } });
      J.replace(box, el('p', { class: 'fine', text: t('reviewCount', { i: i + 1, n: items.length }) }),
        el('div', { class: 'flash card' },
          el('span', { class: 'chip', text: side === 'f' ? t('dir_f') : t('dir_r') }),
          el('p', { class: 'front' + (qText.length > 12 ? ' long' : ''), lang: qLang, text: qText }),
          speakBtn, answer),
        showBtn, grades);
      showBtn.focus({ preventScroll: true });
    };
    function done() {
      if (!cram && graded) { J.complete(main, { title: t('deckDoneTitle'), right, n: graded, hadToday, doneHref: '#/decks' }); return; }
      J.replace(main, el('div', { class: 'narrow stack', id: 'cram-done' },
        el('h1', { text: t('cramDone') }),
        el('p', { class: 'big-note', text: t('rightOf', { r: right, n: graded }) }),
        el('a', { class: 'btn primary', href: `#/deck/${deck.id}/cram`, id: 'cram-again', text: t('cramAgainBtn'), onclick: () => { if (location.hash === `#/deck/${deck.id}/cram`) J.route(); } }),
        el('a', { class: 'btn', href: back, text: t('backToDeck') })));
      window.scrollTo(0, 0);
    }
    show();
  }
})();
