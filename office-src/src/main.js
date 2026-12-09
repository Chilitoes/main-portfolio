// Bot Office login gate. Nothing about the team is fetched or drawn until the office
// password is accepted. The API is cross-site, so the session is a bearer token kept in
// localStorage (iPhone Safari blocks third-party cookies), valid for 7 days.
import { boot } from './boot.js';
import './style.css';

const API = __OFFICE_API__;
const TOKEN_KEY = 'office.token';
const POLL_MS = 20000;

const $ = (id) => document.getElementById(id);
const loginEl = $('login'), form = $('loginform'), pw = $('pw'), msg = $('loginmsg'), btn = $('loginbtn'), bootEl = $('boot');

const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
const setToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* private mode */ } };

class ApiError extends Error {
  constructor(status, detail) { super(detail || `HTTP ${status}`); this.status = status; }
}
async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  let r;
  try {
    r = await fetch(API + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000) });
  } catch {
    throw new ApiError(0, 'network');
  }
  if (!r.ok) {
    let detail = '';
    try { detail = (await r.json()).detail; } catch { /* not JSON */ }
    throw new ApiError(r.status, typeof detail === 'string' ? detail : '');
  }
  return r.json();
}

function showLogin(text = '') {
  bootEl.textContent = '';
  loginEl.hidden = false;
  msg.textContent = text;
  pw.value = '';
  pw.focus();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!pw.value || btn.disabled) { pw.focus(); return; }
  btn.disabled = true; msg.textContent = 'Checking…';
  try {
    const { token } = await api('/login', { method: 'POST', body: { password: pw.value } });
    pw.value = '';
    setToken(token);
    btn.disabled = false;
    await enter(token);
  } catch (err) {
    btn.disabled = false;
    pw.select();
    if (err.status === 429) msg.textContent = 'Too many attempts, try again later.';
    else if (err.status === 401) msg.textContent = 'Wrong password.';
    else if (err.status === 503) msg.textContent = 'The office is not set up yet.';
    else if (err.status === 0) msg.textContent = 'Can’t reach the office server. Check your connection and try again.';
    else msg.textContent = 'Something went wrong. Try again.';
  }
});

async function logout() {
  const token = getToken();
  setToken(null);
  if (token) { try { await api('/logout', { method: 'POST', body: {}, token }); } catch { /* token dropped locally anyway */ } }
  location.reload();
}

async function enter(token) {
  loginEl.hidden = true;
  bootEl.textContent = 'Opening the office…';
  let state;
  try {
    state = await api('/state', { token });
  } catch (err) {
    if (err.status === 401) { setToken(null); showLogin('Your session ended. Sign in again.'); return; }
    showLogin(err.status === 0 ? 'Can’t reach the office server. Try again.' : 'Something went wrong. Try again.');
    return;
  }
  boot.state = state;
  boot.hooks = { logout };
  $('app').hidden = false;
  let office;
  try {
    office = await import('./office.js');
  } catch {
    $('app').hidden = true;
    showLogin('Couldn’t load the office. Reload the page.');
    return;
  }
  bootEl.textContent = '';
  poll(token, office);
}

function poll(token, office) {
  let timer = null, busy = false;
  const run = async () => {
    if (busy || document.hidden) return;
    busy = true;
    try {
      office.update(await api('/state', { token }), true);
    } catch (err) {
      if (err.status === 401) { setToken(null); location.reload(); return; }
      office.update(null, false);
    } finally { busy = false; }
  };
  timer = setInterval(run, POLL_MS);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) run(); });
  return () => clearInterval(timer);
}

const saved = getToken();
if (saved) enter(saved); else showLogin();
