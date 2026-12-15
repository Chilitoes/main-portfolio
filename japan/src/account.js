// Accounts, API transport, Google Sign-In, username/password + recovery code, and session management.
(() => {
  'use strict';
  const JP = window.JP;
  const { el, t } = JP;
  const TOKEN_KEY = 'japan47_token';
  const USER_KEY = 'japan47_user';

  const A = (JP.account = {
    token: null,
    user: null,
    config: null,
    meInfo: null,
    googleReady: null,
  });

  try {
    A.token = localStorage.getItem(TOKEN_KEY);
    A.user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {}
  if (!A.token || !A.user) { A.token = null; A.user = null; }

  const SPECIFIC_429 = ['account_locked', 'too_many_tries', 'too_many_signups_today'];
  function friendlyError({ status, data, method, network }) {
    if (network) return t(method === 'GET' ? 'netLoad' : 'netSave');
    const code = data && data.code;
    if (status === 429 && !SPECIFIC_429.includes(code)) return t('busy');
    const L = JP.L();
    const dict = (typeof code === 'string') && (L.err && L.err[code] ? L.err[code] : JP.I18N.en.err[code]);
    if (dict) return dict;
    if (status >= 500 && status !== 507) return t('serverError');
    if (data && typeof data.detail === 'string' && data.detail) return data.detail;
    if (status === 422) return t('invalid');
    return t(method === 'GET' ? 'netLoad' : 'netSave');
  }
  JP.errText = (e) => (e && e.info ? friendlyError(e.info) : (e && e.message) || t('netSave'));

  function makeApiError(info) {
    const err = new Error(friendlyError(info));
    err.info = info;
    err.status = info.status;
    return err;
  }

  function clearSessionLocally() {
    A.token = null;
    A.user = null;
    A.meInfo = null;
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch {}
    JP.store.loadGuestState();
  }

  function setSession(me) {
    A.user = { id: me.id, name: me.name, email: me.email || '', kind: me.kind };
    if (me.token) A.token = me.token;
    try {
      localStorage.setItem(TOKEN_KEY, A.token);
      localStorage.setItem(USER_KEY, JSON.stringify(A.user));
    } catch {}
  }

  async function api(method, path, body) {
    const headers = {};
    if (A.token) headers.Authorization = 'Bearer ' + A.token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetch(JP.API + path, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      throw makeApiError({ network: true, method });
    }
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch {}
      if (res.status === 401 && !path.startsWith('/auth/')) {
        clearSessionLocally();
        JP.toast(t('signedOutAgain'));
        if (JP.render) JP.render();
      }
      throw makeApiError({ status: res.status, data, method });
    }
    try { return await res.json(); } catch { return null; }
  }
  JP.api = api;

  async function apiUpload(path, formData) {
    const headers = {};
    if (A.token) headers.Authorization = 'Bearer ' + A.token;
    let res;
    try {
      res = await fetch(JP.API + path, { method: 'POST', headers, body: formData });
    } catch {
      throw makeApiError({ network: true, method: 'POST' });
    }
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch {}
      if (res.status === 401) {
        clearSessionLocally();
        JP.toast(t('signedOutAgain'));
        if (JP.render) JP.render();
      }
      throw makeApiError({ status: res.status, data, method: 'POST' });
    }
    return await res.json();
  }
  JP.apiUpload = apiUpload;

  async function apiBlob(path) {
    const headers = {};
    if (A.token) headers.Authorization = 'Bearer ' + A.token;
    let res;
    try {
      res = await fetch(JP.API + path, { method: 'GET', headers });
    } catch {
      throw makeApiError({ network: true, method: 'GET' });
    }
    if (!res.ok) {
      let data = null;
      try { data = await res.json(); } catch {}
      throw makeApiError({ status: res.status, data, method: 'GET' });
    }
    return await res.blob();
  }
  JP.apiBlob = apiBlob;

  A.loadConfig = async () => {
    if (A.config) return A.config;
    try {
      A.config = await api('GET', '/config');
    } catch {
      A.config = { googleClientId: null, maxPhotosPerPrefecture: 6, maxPhotosPerUser: 300, maxPhotoBytesPerUser: 157286400 };
    }
    return A.config;
  };

  A.refreshMe = async () => {
    if (!A.token) return null;
    try {
      A.meInfo = await api('GET', '/me');
      return A.meInfo;
    } catch {
      return null;
    }
  };

  async function finishSignIn(res, recoveryCode) {
    setSession(res);
    let merged = null;
    try {
      merged = await JP.store.syncGuestOnSignIn();
    } catch (e) {
      JP.toast(JP.errText(e));
    }
    await A.refreshMe();
    if (JP.render) JP.render();
    if (merged && (merged.visitsAdded > 0 || merged.prefecturesUpdated > 0)) {
      JP.toast(t('guestMerged', { visits: merged.visitsAdded }));
    }
    if (recoveryCode) {
      showRecoveryCodeSheet(recoveryCode);
    } else {
      JP.closeSheet();
    }
  }

  function showRecoveryCodeSheet(code) {
    const codeBox = el('div', { class: 'recovery-code', text: code });
    const copyBtn = el('button', {
      type: 'button',
      class: 'btn',
      text: t('copyCode'),
      onclick: async () => {
        try {
          await navigator.clipboard.writeText(code);
          JP.toast(t('copied'));
        } catch {
          JP.toast(code);
        }
      },
    });
    const doneBtn = el('button', {
      type: 'button',
      class: 'btn primary',
      text: t('done'),
      onclick: () => JP.closeSheet(),
    });
    const box = el('div', { class: 'stack' },
      el('p', { class: 'muted', text: t('recoveryNote') }),
      codeBox,
      el('div', { class: 'btn-row' }, copyBtn, doneBtn),
    );
    JP.openSheet(t('recoveryHeading'), box);
  }

  function loadGoogleScript() {
    if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve(true);
    if (A.googleReady) return A.googleReady;
    A.googleReady = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      s.onload = () => resolve(Boolean(window.google && window.google.accounts && window.google.accounts.id));
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    return A.googleReady;
  }

  A.openSheet = async () => {
    await A.loadConfig();
    if (A.token && A.user) {
      await A.refreshMe();
      renderSignedInSheet();
    } else {
      renderAuthSheet('signin');
    }
  };

  function renderAuthSheet(mode) {
    const errBox = el('p', { class: 'form-err', role: 'alert' });
    const tabs = el('div', { class: 'seg-row' },
      el('button', { type: 'button', class: 'seg-btn' + (mode === 'signin' ? ' on' : ''), text: t('signInTab'), onclick: () => renderAuthSheet('signin') }),
      el('button', { type: 'button', class: 'seg-btn' + (mode === 'signup' ? ' on' : ''), text: t('signUpTab'), onclick: () => renderAuthSheet('signup') }),
      el('button', { type: 'button', class: 'seg-btn' + (mode === 'recover' ? ' on' : ''), text: t('recoverTab'), onclick: () => renderAuthSheet('recover') }),
    );

    const gWrap = el('div', { class: 'google-slot' });
    if (mode !== 'recover' && A.config && A.config.googleClientId) {
      loadGoogleScript().then((ok) => {
        if (!ok || !gWrap.isConnected) return;
        window.google.accounts.id.initialize({
          client_id: A.config.googleClientId,
          callback: async (resp) => {
            errBox.textContent = '';
            try {
              const res = await api('POST', '/auth/google', { credential: resp.credential });
              await finishSignIn(res, null);
            } catch (e) {
              errBox.textContent = JP.errText(e);
            }
          },
        });
        window.google.accounts.id.renderButton(gWrap, { theme: 'outline', size: 'large', width: 280 });
      });
    }

    const userIn = el('input', { type: 'text', name: 'username', autocomplete: 'username', required: true, maxlength: 30, class: 'input' });
    const passIn = el('input', {
      type: 'password',
      name: 'password',
      autocomplete: mode === 'signin' ? 'current-password' : 'new-password',
      required: true,
      maxlength: 256,
      class: 'input',
    });
    const recIn = el('input', { type: 'text', name: 'recoveryCode', autocomplete: 'off', required: true, maxlength: 40, placeholder: 'XXXX-XXXX-XXXX-XXXX-XXXX', class: 'input' });

    const submitBtn = el('button', {
      type: 'submit',
      class: 'btn primary full',
      text: mode === 'signin' ? t('signInBtn') : mode === 'signup' ? t('signUpBtn') : t('recoverBtn'),
    });

    const form = el('form', {
      class: 'stack',
      onsubmit: async (e) => {
        e.preventDefault();
        errBox.textContent = '';
        submitBtn.disabled = true;
        try {
          if (mode === 'signin') {
            const res = await api('POST', '/auth/login', { username: userIn.value, password: passIn.value });
            await finishSignIn(res, null);
          } else if (mode === 'signup') {
            const res = await api('POST', '/auth/signup', { username: userIn.value, password: passIn.value });
            await finishSignIn(res, res.recoveryCode);
          } else {
            const res = await api('POST', '/auth/recover', {
              username: userIn.value,
              recoveryCode: recIn.value,
              newPassword: passIn.value,
            });
            await finishSignIn(res, res.recoveryCode);
          }
        } catch (err) {
          errBox.textContent = JP.errText(err);
        } finally {
          submitBtn.disabled = false;
        }
      },
    },
      el('label', { class: 'field' }, el('span', { text: t('username') }), userIn),
      mode === 'recover' ? el('label', { class: 'field' }, el('span', { text: t('recoveryCode') }), recIn) : null,
      el('label', { class: 'field' }, el('span', { text: mode === 'recover' ? t('newPassword') : t('password') }), passIn),
      errBox,
      submitBtn,
    );

    const body = el('div', { class: 'stack' },
      tabs,
      mode !== 'recover' && A.config && A.config.googleClientId ? [gWrap, el('p', { class: 'muted center', text: t('orDivider') })] : null,
      form,
    );
    JP.openSheet(t('accountTitle'), body);
  }

  function renderSignedInSheet() {
    const info = A.meInfo;
    const c = info && info.counts ? info.counts : { photos: JP.store.state.photos.length, photoBytes: 0 };
    const maxP = (info && info.maxPhotosPerUser) || 300;
    const maxMb = Math.round(((info && info.maxPhotoBytesPerUser) || 157286400) / (1024 * 1024));
    const usedMb = (c.photoBytes / (1024 * 1024)).toFixed(1);

    const statusLine = el('div', { class: 'ledger-box' },
      el('div', { class: 'ledger-row' },
        el('span', { class: 'muted', text: t('signedInAs') }),
        el('strong', { text: A.user.email ? `${A.user.name} (${A.user.email})` : A.user.name }),
      ),
      el('div', { class: 'ledger-row' },
        el('span', { class: 'muted', text: t('photoUsage', { n: c.photos, max: maxP, mb: usedMb, maxMb }) }),
      ),
    );

    const actions = el('div', { class: 'btn-row' },
      el('button', {
        type: 'button',
        class: 'btn',
        text: t('syncNow'),
        onclick: async () => {
          try {
            await JP.store.refreshFromServer();
            await A.refreshMe();
            JP.toast(t('synced'));
            renderSignedInSheet();
          } catch (e) {
            JP.toast(JP.errText(e));
          }
        },
      }),
      el('button', {
        type: 'button',
        class: 'btn quiet',
        text: t('signOut'),
        onclick: async () => {
          try { await api('POST', '/auth/logout'); } catch {}
          clearSessionLocally();
          JP.closeSheet();
          JP.toast(t('signedOut'));
          if (JP.render) JP.render();
        },
      }),
    );

    const sections = [statusLine, actions];

    if (A.user.kind === 'password') {
      const pwErr = el('p', { class: 'form-err', role: 'alert' });
      const curPw = el('input', { type: 'password', autocomplete: 'current-password', required: true, class: 'input' });
      const newPw = el('input', { type: 'password', autocomplete: 'new-password', required: true, class: 'input' });
      const pwForm = el('form', {
        class: 'stack section-rule',
        onsubmit: async (e) => {
          e.preventDefault();
          pwErr.textContent = '';
          try {
            await api('POST', '/me/password', { currentPassword: curPw.value, newPassword: newPw.value });
            curPw.value = '';
            newPw.value = '';
            JP.toast(t('passwordChanged'));
          } catch (err) {
            pwErr.textContent = JP.errText(err);
          }
        },
      },
        el('h3', { class: 'subhead', text: t('changePasswordTitle') }),
        el('label', { class: 'field' }, el('span', { text: t('currentPassword') }), curPw),
        el('label', { class: 'field' }, el('span', { text: t('newPassword') }), newPw),
        pwErr,
        el('button', { type: 'submit', class: 'btn', text: t('changePasswordBtn') }),
      );

      const recErr = el('p', { class: 'form-err', role: 'alert' });
      const recPw = el('input', { type: 'password', autocomplete: 'current-password', required: true, class: 'input' });
      const recForm = el('form', {
        class: 'stack section-rule',
        onsubmit: async (e) => {
          e.preventDefault();
          recErr.textContent = '';
          try {
            const res = await api('POST', '/me/recovery-code', { password: recPw.value });
            recPw.value = '';
            showRecoveryCodeSheet(res.recoveryCode);
          } catch (err) {
            recErr.textContent = JP.errText(err);
          }
        },
      },
        el('h3', { class: 'subhead', text: t('renewRecoveryTitle') }),
        el('label', { class: 'field' }, el('span', { text: t('currentPassword') }), recPw),
        recErr,
        el('button', { type: 'submit', class: 'btn', text: t('renewRecoveryBtn') }),
      );

      sections.push(pwForm, recForm);
    }

    const delErr = el('p', { class: 'form-err', role: 'alert' });
    const delPw = el('input', { type: 'password', autocomplete: 'current-password', class: 'input', required: A.user.kind === 'password' });
    const delForm = el('form', {
      class: 'stack section-rule',
      onsubmit: async (e) => {
        e.preventDefault();
        delErr.textContent = '';
        try {
          await api('DELETE', '/me', A.user.kind === 'password' ? { password: delPw.value } : undefined);
          clearSessionLocally();
          JP.closeSheet();
          JP.toast(t('accountDeleted'));
          if (JP.render) JP.render();
        } catch (err) {
          delErr.textContent = JP.errText(err);
        }
      },
    },
      el('h3', { class: 'subhead danger-text', text: t('deleteAccountTitle') }),
      el('p', { class: 'muted', text: t('deleteAccountWarn') }),
      A.user.kind === 'password' ? el('label', { class: 'field' }, el('span', { text: t('currentPassword') }), delPw) : null,
      delErr,
      el('button', { type: 'submit', class: 'btn danger', text: t('deleteAccountBtn') }),
    );
    sections.push(delForm);

    JP.openSheet(t('accountTitle'), el('div', { class: 'stack' }, sections));
  }
})();
