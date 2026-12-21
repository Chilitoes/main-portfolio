// Progress on this device: one slot for the guest and one per signed-in account.
// A slot holds settings, review cards, answer counts (per day, level and question type) and
// test results. Signed in, changes are marked dirty and sent by J.sync (account.js).
// Several tabs share a slot: before each write, and whenever another tab writes, the stored slot is
// merged in, so one tab never overwrites what another saved (see absorb). An unsynced flag holds
// the change's time or count (not just 1), so a tab that changes an item again keeps it unsynced
// even when another tab has just synced and cleared the earlier version. Old flags of 1/true still count.
(() => {
  'use strict';
  const J = window.J;
  const GUEST = 'jlpt_slot_guest';
  const slotKey = (userId) => (userId ? 'jlpt_slot_u' + userId : GUEST);

  function blank() {
    return {
      v: 1, device: J.uid(12),
      prefs: { level: null, exam: 'next', furigana: true, t: 0 },
      cards: {},      // id -> { s: state, t: ms of last change, lv: level the card came from }
      stats: {},      // "day|level|qtype" -> [right, total] on this device
      others: {},     // "device|day|level|qtype" -> [right, total] from the account's other devices
      results: {},    // id -> { t, l, b }
      decks: {},      // custom decks: id -> { b: { name, lang, np, dir }, t, c: created } or { gone: 1, t }
      dcards: {},     // their cards: id -> { b: { deck, front, back, reading, example, notes }, t, c } or { gone: 1, t }
      seq: 0,
      dirty: { cards: {}, stats: {}, results: {}, decks: {}, dcards: {}, prefs: false },
    };
  }
  const getRaw = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  function parse(raw) {
    try {
      const s = raw && JSON.parse(raw);
      if (s && s.v === 1) {
        const b = blank();
        return Object.assign(b, s, { dirty: { ...b.dirty, ...s.dirty } });   // slots from before decks lack their parts
      }
    } catch {}
    return null;
  }
  const read = (key) => parse(getRaw(key)) || blank();

  // ── Tabs sharing a slot ─────────────────────────────────────────────────────
  // base is the slot as this tab last read or wrote it. A value this tab changed since base keeps
  // this tab's version; anything else takes the stored version (another tab's change).
  let base = null;
  let baseRaw = null;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const pick = (mine, was, disk, both) => {
    if (same(mine, was)) return disk;
    if (same(disk, was) || !both) return mine;
    return both(mine, disk, was);
  };
  function mergeMap(m, w, d, both) {
    const out = {}, mine = m || {}, was = w || {}, disk = d || {};
    for (const k of new Set([...Object.keys(mine), ...Object.keys(was), ...Object.keys(disk)])) {
      const v = pick(mine[k], was[k], disk[k], both);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  const newer = (m, d) => (!d || (m && m.t >= d.t) ? m : d);
  // Decks and their cards: a deletion always wins (it is never undone), otherwise the newer copy.
  const tomb = (m, d) => (m && m.gone ? m : d && d.gone ? d : newer(m, d));
  // How far along a level's path is (prefs pathN5, pathN4...) only grows: of two copies, the larger wins,
  // whichever setting was saved later. The English course's units (pathUE3...) are "0x" and two hex
  // digits per unit, the last unit first, each a set of done parts (0-63): two copies join part by part.
  // It is written as a number because the version before units compares every path with Number(): there,
  // more progress is always the larger number, so an old tab takes it over instead of undoing it.
  const MAX_UNITS = 60;
  const unitsOf = (v) => (typeof v === 'string' && /^0x(?:[0-9a-f]{2})+$/.test(v)
    ? v.slice(2).match(/../g).reverse().slice(0, MAX_UNITS).map((h) => parseInt(h, 16) & 63) : []);
  const packUnits = (units) => {
    let n = units.length;
    while (n && !units[n - 1]) n--;
    return n ? '0x' + units.slice(0, n).reverse().map((x) => x.toString(16).padStart(2, '0')).join('') : '';
  };
  const joinUnits = (a, b) => {
    const x = unitsOf(a), y = unitsOf(b);
    return packUnits((x.length > y.length ? x : y).map((_, i) => (x[i] || 0) | (y[i] || 0)));
  };
  const keepPath = (prefs, other) => {
    let raised = false;
    for (const k of Object.keys(other || {})) {
      if (/^pathU/.test(k)) {
        const v = joinUnits(prefs[k], other[k]);
        if (v !== packUnits(unitsOf(prefs[k]))) { prefs[k] = v; raised = true; }
      } else if (/^path/.test(k) && Number(other[k]) > (Number(prefs[k]) || 0)) { prefs[k] = other[k]; raised = true; }
    }
    return raised;
  };
  // Settings as the server sent them, with unit progress that can't be read left out.
  function readPrefs(raw) {
    const v = JSON.parse(raw);
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    for (const k of Object.keys(v)) {
      if (!/^pathU/.test(k)) continue;
      v[k] = packUnits(unitsOf(v[k]));
      if (!v[k]) delete v[k];
    }
    return v;
  }
  const addCounts = (m = [0, 0], d = [0, 0], w = [0, 0]) => [0, 1].map((i) => d[i] + m[i] - w[i]);
  // Folds the stored slot into this tab's slot in place (J.sync holds the slot object across awaits).
  function absorb(disk) {
    const s = S.slot;
    const was = base || blank();
    for (const k of new Set([...Object.keys(s), ...Object.keys(disk)])) {
      if (k === 'dirty') continue;
      if (k === 'cards') s.cards = mergeMap(s.cards, was.cards, disk.cards, newer);
      else if (k === 'decks' || k === 'dcards') s[k] = mergeMap(s[k], was[k], disk[k], tomb);
      else if (k === 'stats') s.stats = mergeMap(s.stats, was.stats, disk.stats, addCounts);
      else if (k === 'prefs') {
        const mineFirst = (s.prefs.t || 0) >= (disk.prefs.t || 0);
        const mine = s.prefs;
        s.prefs = mergeMap(s.prefs, was.prefs, disk.prefs, (m, d) => (mineFirst ? m : d));
        keepPath(s.prefs, mine);
        keepPath(s.prefs, disk.prefs);
        s.prefs.t = Math.max(s.prefs.t || 0, disk.prefs.t || 0);
      } else if (k === 'seq') s.seq = pick(s.seq, was.seq, disk.seq, Math.max);
      else if (s[k] && typeof s[k] === 'object') s[k] = mergeMap(s[k], was[k], disk[k]);
      else s[k] = pick(s[k], was[k], disk[k]);
    }
    const d = s.dirty, wd = was.dirty, dd = disk.dirty;
    for (const k of ['cards', 'stats', 'results', 'decks', 'dcards']) d[k] = mergeMap(d[k], wd[k], dd[k]);
    d.prefs = pick(d.prefs, wd.prefs, dd.prefs, (m, x) => m || x);
  }
  function setBase(raw) {
    baseRaw = raw;
    base = parse(raw) || JSON.parse(JSON.stringify(S.slot));
  }
  function load(key) {
    const raw = getRaw(key);
    S.slot = parse(raw) || blank();
    setBase(raw);
  }

  const S = { key: GUEST, slot: null };
  J.store = S;
  S.keepPath = keepPath;
  S.unitsOf = unitsOf;
  S.packUnits = packUnits;
  load(GUEST);
  let saveTimer = null;
  S.save = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(S.saveNow, 150);
  };
  S.saveNow = () => {
    clearTimeout(saveTimer);
    const raw = getRaw(S.key);
    if (raw !== baseRaw) absorb(parse(raw) || blank());
    const out = JSON.stringify(S.slot);
    try { localStorage.setItem(S.key, out); setBase(out); } catch { J.toast(J.t('storageLocalFull')); }
  };
  // Another tab saved this slot: take its changes now, keeping this tab's own unsaved ones.
  window.addEventListener('storage', (e) => {
    if (e.storageArea !== localStorage || (e.key !== null && e.key !== S.key)) return;
    const raw = getRaw(S.key);
    if (raw === baseRaw) return;
    absorb(parse(raw) || blank());
    setBase(raw);
    document.dispatchEvent(new CustomEvent('jlpt-stored'));
  });
  // Leaving or hiding the page writes at once, so a batched save is never lost.
  window.addEventListener('pagehide', () => S.saveNow());
  document.addEventListener('visibilitychange', () => { if (document.hidden) S.saveNow(); });
  // Switches slot. save: false drops the current slot's unsaved state (it is about to be forgotten).
  S.use = (userId, { save = true } = {}) => {
    if (save) S.saveNow(); else clearTimeout(saveTimer);
    S.key = slotKey(userId);
    load(S.key);
  };
  S.guestHasProgress = () => {
    const g = read(GUEST);
    const decks = Object.values(g.decks).filter((d) => !d.gone).length;
    // The level check and a unit's writing part leave no answers, only a place in the course.
    const path = Object.keys(g.prefs).some((k) => (/^pathU/.test(k) ? unitsOf(g.prefs[k]).length > 0 : /^path/.test(k) && Number(g.prefs[k]) > 0));
    return path || Object.keys(g.cards).length + Object.keys(g.stats).length + Object.keys(g.results).length + decks > 0 ? g : null;
  };
  // Units with at least one part done, over every level.
  S.unitsStarted = (prefs) => Object.keys(prefs).filter((k) => /^pathU/.test(k)).reduce((n, k) => n + unitsOf(prefs[k]).filter(Boolean).length, 0);
  // The mistake list (English course), question id -> { t, lv, q }: the newest 300 readable entries.
  S.keepMistakes = (map) => Object.fromEntries(Object.entries(map || {}).filter(([, m]) => m && typeof m === 'object' && Number.isFinite(m.t))
    .sort((a, b) => b[1].t - a[1].t).slice(0, 300));
  S.resetGuest = () => { localStorage.setItem(GUEST, JSON.stringify(blank())); };
  S.forget = (userId) => { try { localStorage.removeItem(slotKey(userId)); } catch {} };
  S.changed = () => { S.save(); if (J.syncSoon) J.syncSoon(); };

  // ── Settings ────────────────────────────────────────────────────────────────
  S.pref = (k) => S.slot.prefs[k];
  S.setPref = (k, v) => {
    S.slot.prefs[k] = v;
    S.slot.prefs.t = Math.max(Date.now(), (S.slot.prefs.t || 0) + 1);
    S.slot.dirty.prefs = S.slot.prefs.t;
    S.changed();
  };
  // Two courses share a slot: English speakers learn Japanese (JLPT levels N5…, pref level) and Japanese
  // speakers learn English (Eiken grades E5…, pref levelE). main is the learner's own language. A slot
  // from before courses has none and a JLPT level, so it stays the Japanese course; a new learner's
  // course follows the browser's language until they pick one.
  const navJa = () => /^ja\b/i.test((navigator.languages && navigator.languages[0]) || navigator.language || '');
  S.main = () => {
    const p = S.slot.prefs;
    return p.main || (p.level ? 'en' : p.levelE ? 'ja' : navJa() ? 'ja' : 'en');
  };
  S.eiken = () => S.main() === 'ja';
  S.level = () => (S.eiken() ? S.slot.prefs.levelE : S.slot.prefs.level) || null;
  S.setLevel = (lv) => {
    if (!S.slot.prefs.main) S.slot.prefs.main = J.isEiken(lv) ? 'ja' : 'en';    // saved with the level
    S.setPref(J.isEiken(lv) ? 'levelE' : 'level', lv);
  };
  const mine = (lv, id) => J.isEiken(lv) || /^e:/.test(id || '') ? S.eiken() : !S.eiken();

  // ── Answers ─────────────────────────────────────────────────────────────────
  S.answer = (level, qtype, right) => {
    const k = `${J.today()}|${level}|${qtype}`;
    const c = S.slot.stats[k] || [0, 0];
    c[1] += 1;
    if (right) c[0] += 1;
    S.slot.stats[k] = c;
    S.slot.dirty.stats[k] = c[1];
    S.changed();
  };
  // [day, level, qtype, right, total] over this device and the account's others, for the current course.
  S.allStats = () => {
    const rows = [];
    for (const [k, [r, n]] of Object.entries(S.slot.stats)) rows.push([...k.split('|'), r, n]);
    for (const [k, [r, n]] of Object.entries(S.slot.others)) rows.push([...k.split('|').slice(1), r, n]);
    return rows.filter((r) => mine(r[1]));
  };
  S.streak = () => {
    const days = new Set(S.allStats().filter((r) => r[4] > 0).map((r) => r[0]));
    let d = J.today();
    if (!days.has(d)) d = J.addDays(d, -1);
    let n = 0;
    while (days.has(d)) { n++; d = J.addDays(d, -1); }
    return { days: n, today: days.has(J.today()) };
  };

  // ── Review cards ────────────────────────────────────────────────────────────
  S.card = (id) => S.slot.cards[id];
  S.putCard = (id, state, lv) => {
    const now = Date.now();
    const prev = S.slot.cards[id];
    S.slot.cards[id] = { s: state, t: Math.max(now, prev ? prev.t + 1 : 0), lv: lv || (prev && prev.lv) };
    S.slot.dirty.cards[id] = S.slot.cards[id].t;
    S.changed();
  };
  S.removeCard = (id) => {
    const c = S.slot.cards[id];
    if (!c) return;
    // Removing is a change with a newer time, so other devices drop it too.
    S.putCard(id, { ...c.s, gone: 1 }, c.lv);
  };
  // The course's review cards (custom decks' schedules, d:..., are counted by decks.js).
  S.liveCards = () => Object.entries(S.slot.cards).filter(([id, c]) => !c.s.gone && id[0] !== 'd' && mine(c.lv, id));

  // ── Test results ────────────────────────────────────────────────────────────
  // Results of official papers (body.paper) stay on this device: they are never marked for sync.
  S.addResult = (body) => {
    const id = J.uid(16);
    S.slot.results[id] = { t: Date.now(), l: body.level, b: body };
    if (!body.paper) S.slot.dirty.results[id] = 1;
    S.changed();
    return id;
  };
  S.results = () => Object.entries(S.slot.results).map(([id, r]) => ({ id, ...r })).filter((r) => mine(r.l)).sort((a, b) => b.t - a.t);

  // ── Custom decks ────────────────────────────────────────────────────────────
  // A deck or card is replaced with a newer copy; a deleted one stays deleted ({ gone, t }), here and on
  // the server. A card's schedule lives with the review cards as d:<id> (and d:<id>~r back to front).
  const stamp = (prev) => Math.max(Date.now(), prev ? prev.t + 1 : 0);
  function putRec(kind, id, b) {
    const prev = S.slot[kind][id];
    if (prev && prev.gone) return false;
    const rec = { b, t: stamp(prev), c: prev ? prev.c || prev.t : Date.now() };
    S.slot[kind][id] = rec;
    S.slot.dirty[kind][id] = rec.t;
    S.changed();
    return true;
  }
  S.putDeck = (id, b) => putRec('decks', id, b);
  S.putDCard = (id, b) => putRec('dcards', id, b);
  function dropSchedules(id) {
    for (const k of ['d:' + id, `d:${id}~r`]) { delete S.slot.cards[k]; delete S.slot.dirty.cards[k]; }
  }
  // send: false for a deletion that came from the server.
  function dropRec(kind, id, send, t) {
    const prev = S.slot[kind][id];
    if (prev && prev.gone) return;
    S.slot[kind][id] = { gone: 1, t: t || stamp(prev) };
    if (send) S.slot.dirty[kind][id] = S.slot[kind][id].t;
    else delete S.slot.dirty[kind][id];
  }
  // The deck's cards as this device has them. send: true for a deck deleted on this device, so a card
  // moved into it before the server heard about it is deleted there too; false for a deletion pulled
  // from the server (the server already deleted the cards it has in that deck, and a card another
  // device moved out of it first must not be deleted from here).
  function dropCardsOf(deckId, send) {
    for (const [id, c] of Object.entries(S.slot.dcards)) {
      if (!c.gone && c.b.deck === deckId) { dropRec('dcards', id, send); dropSchedules(id); }
    }
  }
  S.dropDCard = (id) => { dropRec('dcards', id, true); dropSchedules(id); S.changed(); };
  S.dropDeck = (id) => { dropRec('decks', id, true); dropCardsOf(id, true); S.changed(); };
  S.recWire = (id, rec) => (rec.gone ? { id, t: rec.t, gone: true } : { id, t: rec.t, b: JSON.stringify(rec.b) });
  // One deck or card from the server: a deletion always wins; else the newer copy.
  function mergeRec(kind, r) {
    const s = S.slot;
    const mine = s[kind][r.id];
    if (mine && mine.gone) return;
    if (r.gone) {
      dropRec(kind, r.id, false, r.t);
      if (kind === 'decks') dropCardsOf(r.id, false);
      else dropSchedules(r.id);
      return;
    }
    if (mine && r.t <= mine.t) return;
    let b;
    try { b = JSON.parse(r.b); } catch { return; }
    if (!b || typeof b !== 'object') return;
    s[kind][r.id] = { b, t: r.t, c: mine ? mine.c : r.t };
    delete s.dirty[kind][r.id];
  }

  // ── Merging what the server sends ───────────────────────────────────────────
  S.mergeFromServer = (out) => {
    const s = S.slot;
    // Cards first: a card moved out of a deck lands in its new deck before that deck's deletion.
    for (const r of out.dcards || []) mergeRec('dcards', r);
    for (const r of out.decks || []) mergeRec('decks', r);
    for (const c of out.cards || []) {
      const d = /^d:([^~]+)/.exec(c.id);
      if (d && s.dcards[d[1]] && s.dcards[d[1]].gone) continue;      // a deleted custom card's schedule
      let st;
      try { st = JSON.parse(c.s); } catch { continue; }
      if (!st || typeof st !== 'object' || (st.state && typeof st.state !== 'object')) continue;
      const mine = s.cards[c.id];
      if (!mine || c.t > mine.t) {
        s.cards[c.id] = { s: st.state || st, t: c.t, lv: st.lv };
        delete s.dirty.cards[c.id];
      }
    }
    for (const r of out.stats || []) s.others[`${r.device}|${r.d}|${r.l}|${r.q}`] = [r.r, r.n];
    for (const r of out.results || []) {
      if (s.results[r.id]) continue;
      try { s.results[r.id] = { t: r.t, l: r.l, b: JSON.parse(r.b) }; } catch {}
    }
    if (out.prefs) {
      try {
        const theirs = readPrefs(out.prefs.v);
        if (out.prefs.t > (s.prefs.t || 0)) {
          // The server's copy has a level less far along, or not at all: keep ours and send it back with
          // a newer time.
          const kept = keepPath(theirs, s.prefs);
          s.prefs = { ...s.prefs, ...theirs, t: out.prefs.t };
          s.dirty.prefs = false;
          if (kept) { s.prefs.t = out.prefs.t + 1; s.dirty.prefs = s.prefs.t; }
        // Ours is newer, but the server's copy may be further along a path: take that, and send it back
        // with our newer settings so the next sync doesn't lower the server's path. The time must be later
        // than the server's: it drops a copy with the same time, so unsent settings with that time move on too.
        } else if (keepPath(s.prefs, theirs) || (s.dirty.prefs && out.prefs.t === s.prefs.t)) { s.prefs.t = Math.max(s.prefs.t, out.prefs.t + 1); s.dirty.prefs = s.prefs.t; }
      } catch {}
    }
    s.seq = out.seq;
  };
  // A card as sent: the FSRS state plus the level it came from.
  S.cardWire = (id) => {
    const c = S.slot.cards[id];
    return { id, s: JSON.stringify({ state: c.s, lv: c.lv }), t: c.t };
  };
})();
