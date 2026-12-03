/*
 * A short note per ticker ("waiting for a pullback to 180").
 * Stored in localStorage under 'chartdesk:notes' as { SYMBOL: text }; Account syncs it when signed in.
 * The Note button lights up when the open symbol has a note; watchlist rows show a ✎ mark.
 */
const Notes = (() => {
  const KEY = 'chartdesk:notes';
  const MAX_LEN = 1000;
  let notes = {};
  let hooks = null;
  const els = {};

  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '{}');
      notes = v && typeof v === 'object' ? v : {};
    } catch (e) {
      notes = {};
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(notes));
    } catch (e) { /* storage disabled */ }
    if (typeof Account !== 'undefined') Account.touched('notes');
  }

  const get = (sym) => notes[sym] || '';

  function set(sym, text) {
    const t = text.trim().slice(0, MAX_LEN);
    if (t) notes[sym] = t;
    else delete notes[sym];
    save();
    refresh();
  }

  // Re-reads storage (after a sync) and updates the button and watchlist marks.
  function refresh() {
    load();
    const has = !!get(hooks.currentSymbol());
    els.btn.classList.toggle('has-note', has);
    els.btn.title = has ? 'Note: ' + get(hooks.currentSymbol()) : 'Add a note for this ticker';
    hooks.onChange();
  }

  function open() {
    const sym = hooks.currentSymbol();
    els.title.textContent = 'Note for ' + sym;
    els.text.value = get(sym);
    els.del.classList.toggle('hidden', !get(sym));
    els.modal.classList.remove('hidden');
    els.text.focus();
  }
  function close() {
    els.modal.classList.add('hidden');
  }

  function init(options) {
    hooks = options;
    const $ = (s) => document.querySelector(s);
    els.btn = $('#noteBtn');
    els.modal = $('#noteModal');
    els.title = $('#noteTitle');
    els.text = $('#noteText');
    els.save = $('#noteSave');
    els.del = $('#noteDelete');
    els.btn.addEventListener('click', open);
    els.save.addEventListener('click', () => {
      set(hooks.currentSymbol(), els.text.value);
      close();
    });
    els.del.addEventListener('click', () => {
      set(hooks.currentSymbol(), '');
      close();
    });
    document.querySelectorAll('[data-close="note"]').forEach((b) => b.addEventListener('click', close));
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) close();
    });
    load();
  }

  return { init, get, refresh };
})();
