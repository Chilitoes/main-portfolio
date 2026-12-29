// Draft pages: they may read what the live app keeps, but never change it.
// Browser storage: a separate copy (keys start with "draft:"). Server: reading only.
(() => {
  'use strict';
  const P = 'draft:', GONE = '\u0000gone', get = Storage.prototype.getItem, set = Storage.prototype.setItem, remove = Storage.prototype.removeItem;
  const mine = (s) => s === window.localStorage, root = document.documentElement;
  Storage.prototype.getItem = function (k) { if (!mine(this)) return get.call(this, k); const v = get.call(this, P + k); return v === null ? get.call(this, k) : v === GONE ? null : v; };
  Storage.prototype.setItem = function (k, v) { return set.call(this, mine(this) ? P + k : k, v); };
  Storage.prototype.removeItem = function (k) { return mine(this) ? set.call(this, P + k, GONE) : remove.call(this, k); };
  // Each visit starts from the real data again.
  if (!('keep' in root.dataset)) for (const k of Object.keys(window.localStorage)) if (k.startsWith(P)) remove.call(window.localStorage, k);
  const real = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const req = input instanceof Request ? input : null, method = ((init && init.method) || (req && req.method) || 'GET').toUpperCase();
    if (method === 'GET' || method === 'HEAD') return real(input, init);
    const message = 'This is a draft: nothing is saved here. Sign in and make changes in the live app.';
    return new Response(JSON.stringify({ detail: message, message, error: { code: 'draft', message } }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  };
  addEventListener('DOMContentLoaded', () => {
    const a = document.createElement('div'), s = document.createElement('style'), l = document.createElement('a'), t = document.createElement('span'), x = document.createElement('button'), hours = root.dataset.hours;
    s.textContent = '.draft-note{position:fixed;left:12px;bottom:calc(var(--draft-up,14px) + env(safe-area-inset-bottom));z-index:9999;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;max-width:calc(100vw - 24px);box-sizing:border-box;padding:4px 4px 4px 14px;border-radius:14px;background:#1b1c1e;color:#fff;font:600 13px/1.4 system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3)}.draft-note a{color:#fff;text-decoration:underline}.draft-note button{width:36px;height:36px;border:0;border-radius:10px;background:none;color:#fff;font:400 20px/1 system-ui;cursor:pointer}.draft-note label{display:flex;gap:8px;align-items:center}.draft-note input{width:120px;height:32px;accent-color:#f0a35a}.draft-note output{min-width:3.2em;font-variant-numeric:tabular-nums}@media(max-width:899px){.draft-note{bottom:auto;top:calc(var(--draft-down,58px) + env(safe-area-inset-top))}html[data-live="/bus/"]{--draft-down:104px}html[data-live="/vinyl/"]{--draft-down:6px}html[data-live="/portfolio/"]{--draft-down:66px}html[data-live="/warranty/"] .draft-note{top:auto;bottom:calc(14px + env(safe-area-inset-bottom))}html[data-live="/warranty/"]:has(.scan) .draft-note{bottom:auto;top:calc(8px + env(safe-area-inset-top));left:auto;right:62px;padding-left:10px;gap:4px 8px}html[data-live="/vinyl/"]:has(.wall-ui){--draft-down:62px}}@media(min-width:900px){html[data-live="/vinyl/"] .draft-note{bottom:auto;top:10px;left:32%;transform:translateX(-50%)}}';
    a.className = 'draft-note'; t.textContent = 'Draft'; l.href = root.dataset.live; l.textContent = 'Live'; x.textContent = '×'; x.setAttribute('aria-label', 'Hide this note'); x.onclick = () => a.remove(); a.append(t, l);
    if (hours) { // try another time of day
      const lab = document.createElement('label'), r = document.createElement('input'), o = document.createElement('output'), d = new Date(Date.now() + 8 * 3600e3), now = d.getUTCHours() + d.getUTCMinutes() / 60; Object.assign(r, { type: 'range', min: 0, max: 23.75, step: .25, value: now }); r.setAttribute('aria-label', 'Try another time of day'); o.textContent = 'now';
      let due = 0; r.oninput = () => { const h = +r.value; o.textContent = String(h | 0).padStart(2, '0') + ':' + String(Math.round(h % 1 * 60)).padStart(2, '0'); if (!due) due = setTimeout(() => { due = 0; const v = +r.value; if (hours === 'sky') window.SgSky && window.SgSky.set(v); else if (typeof Dig3D !== 'undefined') Dig3D.at(v); }, 60); };
      lab.append('Time', r, o); a.append(lab); }
    if (root.dataset.live === '/jlpt/') { // see the two new things at once: a lantern being lit, a kanji being written
      const b = (text, f) => { const n = document.createElement('button'); n.textContent = text; n.style.cssText = 'width:auto;padding:0 10px;font:600 13px/1 system-ui;background:#3a3b3e'; n.onclick = f; a.append(n); };
      b('Light a lantern', () => { const go = () => { const n = document.querySelector('#main .lantern:not(.lit)'); if (n && window.J) { window.J.finished = n.dataset.lamp; window.J.lightLantern(document.getElementById('main')); } }; if (/^#\/home/.test(location.hash) && document.querySelector('#main .lantern')) go(); else { location.hash = '#/home'; setTimeout(go, 900); } });
      b('Kanji', () => { location.hash = '#/kanji'; }); }
    a.append(x); document.head.append(s); document.body.append(a);
  });
})();
