// Draft pages: they may read what the live app keeps, but never change it.
// Browser storage: a separate copy (keys start with "draft:"). Server: reading only; Japan 47's marks are answered here.
(() => {
  'use strict';
  const P = 'draft:', GONE = '\u0000gone', get = Storage.prototype.getItem, set = Storage.prototype.setItem;
  const mine = (s) => s === window.localStorage;
  Storage.prototype.getItem = function (k) { if (!mine(this)) return get.call(this, k); const v = get.call(this, P + k); return v === null ? get.call(this, k) : v === GONE ? null : v; };
  Storage.prototype.setItem = function (k, v) { return set.call(this, mine(this) ? P + k : k, v); };
  const remove = Storage.prototype.removeItem;
  Storage.prototype.removeItem = function (k) { return mine(this) ? set.call(this, P + k, GONE) : remove.call(this, k); };
  // Each visit starts from the real data again.
  for (const k of Object.keys(window.localStorage)) if (k.startsWith(P)) remove.call(window.localStorage, k);
  const real = window.fetch.bind(window), json = (o, status) => new Response(JSON.stringify(o), { status: status || 200, headers: { 'Content-Type': 'application/json' } });
  let n = 0;
  window.fetch = async (input, init) => {
    const req = input instanceof Request ? input : null, url = new URL(req ? req.url : String(input), location.href), method = ((init && init.method) || (req && req.method) || 'GET').toUpperCase();
    if (method === 'GET' || method === 'HEAD') return real(input, init);
    let b = {}; try { b = JSON.parse((init && init.body) || '{}'); } catch (e) { /* a file */ }
    if (url.pathname.includes('/japan-api/')) {
      if (method === 'PUT' && /\/prefectures\/[^/]+$/.test(url.pathname)) return json({ ...b, updatedAt: Math.floor(Date.now() / 1000) });
      if (method === 'POST' && url.pathname.endsWith('/visits')) return json({ id: 900000 + ++n, clientId: b.clientId, code: b.code, visitedOn: b.visitedOn, note: b.note });
      if (method === 'PATCH') { const id = url.pathname.split('/').pop(), old = window.JP.store.state.visits.find((v) => String(v.id) === id) || {}; return json({ ...old, visitedOn: b.visitedOn, note: b.note }); }
      if (method === 'DELETE' && url.pathname.includes('/visits/')) return json({ ok: true });
    }
    const message = 'This is a draft: nothing is saved here. Sign in and make changes in the live app.';
    return json({ detail: message, message, error: { code: 'draft', message } }, 403);
  };
  document.addEventListener('DOMContentLoaded', () => {
    const live = document.documentElement.dataset.live, a = document.createElement('div'), s = document.createElement('style');
    s.textContent = '.draft-note{display:flex;gap:10px;justify-content:center;padding:5px 12px;background:#1b1c1e;color:#fff;font:600 13px/1.5 system-ui,sans-serif}.draft-note a{color:#fff;text-decoration:underline}@media(min-width:900px){html[data-live="/japan/"] .draft-note{position:fixed;inset:auto 0 0;z-index:70}}';
    a.className = 'draft-note'; a.append('Draft: nothing is saved'); const l = document.createElement('a'); l.href = live; l.textContent = 'Live app'; a.append(l);
    document.head.append(s); document.body.prepend(a);
  });
})();
