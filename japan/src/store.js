// State management for Japan 47: guest localStorage, server sync, idempotent guest->account merge,
// validated JSON export/import, authenticated photo blob cache, and exact badge/stats math.
(() => {
  'use strict';
  const JP = window.JP;
  const GUEST_KEY = 'japan47_guest_v1';
  const MAX_IMPORT_BYTES = 512 * 1024;
  const VALID_CODES = new Set((window.JAPAN_MAP && window.JAPAN_MAP.prefectures || []).map((p) => p.code));
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  function emptyState() {
    return { prefectures: {}, visits: [], photos: [] };
  }

  function loadGuest() {
    try {
      const raw = localStorage.getItem(GUEST_KEY);
      if (!raw) return emptyState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch {
      return emptyState();
    }
  }

  function saveGuest(st) {
    try {
      localStorage.setItem(GUEST_KEY, JSON.stringify({
        prefectures: st.prefectures,
        visits: st.visits,
      }));
    } catch {}
  }

  function clearGuest() {
    try { localStorage.removeItem(GUEST_KEY); } catch {}
  }

  function hasGuestData(st) {
    if (!st) return false;
    if ((st.visits || []).length > 0) return true;
    return Object.values(st.prefectures || {}).some((p) => p && (p.visited || p.wantToGo || (p.notes && p.notes.trim())));
  }

  function newClientId() {
    if (window.crypto && crypto.getRandomValues) {
      const b = new Uint8Array(10);
      crypto.getRandomValues(b);
      return 'v_' + Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
    }
    return 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
  }

  function normalizeState(raw) {
    const out = emptyState();
    if (!raw || typeof raw !== 'object') return out;
    if (raw.prefectures && typeof raw.prefectures === 'object') {
      for (const [code, p] of Object.entries(raw.prefectures)) {
        if (!VALID_CODES.has(code) || !p || typeof p !== 'object') continue;
        const visited = Boolean(p.visited);
        const wantToGo = visited ? false : Boolean(p.wantToGo);
        const notes = typeof p.notes === 'string' ? p.notes.slice(0, 1000) : '';
        if (visited || wantToGo || notes.trim()) {
          out.prefectures[code] = {
            visited,
            wantToGo,
            notes,
            updatedAt: Number(p.updatedAt) || Math.floor(Date.now() / 1000),
          };
        }
      }
    }
    if (Array.isArray(raw.visits)) {
      const seenId = new Set();
      const seenSig = new Set();
      for (const v of raw.visits) {
        if (!v || typeof v !== 'object') continue;
        if (!VALID_CODES.has(v.code) || typeof v.visitedOn !== 'string' || !DATE_RE.test(v.visitedOn)) continue;
        const note = typeof v.note === 'string' ? v.note.trim().slice(0, 400) : '';
        const clientId = typeof v.clientId === 'string' && /^[A-Za-z0-9._-]{1,64}$/.test(v.clientId)
          ? v.clientId
          : newClientId();
        const sig = `${v.code}|${v.visitedOn}|${note}`;
        if (seenId.has(clientId) || seenSig.has(sig)) continue;
        seenId.add(clientId);
        seenSig.add(sig);
        out.visits.push({
          id: v.id !== undefined ? v.id : clientId,
          clientId,
          code: v.code,
          visitedOn: v.visitedOn,
          note,
        });
        if (!out.prefectures[v.code]) {
          out.prefectures[v.code] = { visited: true, wantToGo: false, notes: '', updatedAt: Math.floor(Date.now() / 1000) };
        } else {
          out.prefectures[v.code].visited = true;
          out.prefectures[v.code].wantToGo = false;
        }
      }
      out.visits.sort((a, b) => (b.visitedOn.localeCompare(a.visitedOn)) || String(b.id).localeCompare(String(a.id)));
    }
    if (Array.isArray(raw.photos)) {
      out.photos = raw.photos.slice();
    }
    return out;
  }

  const blobCache = new Map();
  function revokeAllPhotoUrls() {
    for (const url of blobCache.values()) {
      try { URL.revokeObjectURL(url); } catch {}
    }
    blobCache.clear();
  }

  const S = (JP.store = {
    state: loadGuest(),
    listeners: [],
    onChange(fn) { S.listeners.push(fn); },
    emit() { for (const fn of S.listeners) fn(); },
    isSignedIn() { return Boolean(JP.account && JP.account.token); },

    pref(code) {
      return S.state.prefectures[code] || { visited: false, wantToGo: false, notes: '', updatedAt: 0 };
    },
    prefStatus(code) {
      const p = S.pref(code);
      if (p.visited) return 'visited';
      if (p.wantToGo) return 'want';
      return 'unvisited';
    },
    visitsFor(code) {
      return S.state.visits.filter((v) => v.code === code);
    },
    photosFor(code) {
      return S.state.photos.filter((p) => p.code === code);
    },

    loadGuestState() {
      revokeAllPhotoUrls();
      S.state = loadGuest();
      S.emit();
    },

    async refreshFromServer() {
      if (!S.isSignedIn()) return;
      const data = await JP.api('GET', '/state');
      S.state = normalizeState(data);
      S.emit();
    },

    async syncGuestOnSignIn() {
      if (!S.isSignedIn()) return null;
      const guest = loadGuest();
      if (hasGuestData(guest)) {
        const res = await JP.api('POST', '/merge', {
          prefectures: guest.prefectures,
          visits: guest.visits.map((v) => ({
            clientId: v.clientId,
            code: v.code,
            visitedOn: v.visitedOn,
            note: v.note,
          })),
          mode: 'merge',
        });
        clearGuest();
        S.state = normalizeState(res);
        S.emit();
        return res.merged || { prefecturesUpdated: 0, visitsAdded: 0 };
      }
      await S.refreshFromServer();
      return null;
    },

    async setPrefecture(code, { visited, wantToGo, notes }) {
      const clean = {
        visited: Boolean(visited),
        wantToGo: Boolean(visited) ? false : Boolean(wantToGo),
        notes: String(notes || '').slice(0, 1000),
      };
      if (S.isSignedIn()) {
        const res = await JP.api('PUT', `/prefectures/${encodeURIComponent(code)}`, clean);
        S.state.prefectures[code] = {
          visited: res.visited,
          wantToGo: res.wantToGo,
          notes: res.notes,
          updatedAt: res.updatedAt,
        };
      } else {
        S.state.prefectures[code] = { ...clean, updatedAt: Math.floor(Date.now() / 1000) };
        saveGuest(S.state);
      }
      S.emit();
    },

    async addVisit(code, visitedOn, note) {
      const cid = newClientId();
      const cleanNote = String(note || '').trim().slice(0, 400);
      if (S.isSignedIn()) {
        const row = await JP.api('POST', '/visits', {
          code,
          visitedOn,
          note: cleanNote,
          clientId: cid,
        });
        S.state.visits.unshift(row);
        S.state.visits.sort((a, b) => b.visitedOn.localeCompare(a.visitedOn) || Number(b.id) - Number(a.id));
        const cur = S.pref(code);
        S.state.prefectures[code] = { ...cur, visited: true, wantToGo: false, updatedAt: Math.floor(Date.now() / 1000) };
      } else {
        const row = { id: cid, clientId: cid, code, visitedOn, note: cleanNote };
        S.state.visits.unshift(row);
        S.state.visits.sort((a, b) => b.visitedOn.localeCompare(a.visitedOn));
        const cur = S.pref(code);
        S.state.prefectures[code] = { ...cur, visited: true, wantToGo: false, updatedAt: Math.floor(Date.now() / 1000) };
        saveGuest(S.state);
      }
      S.emit();
    },

    async updateVisit(visitId, visitedOn, note) {
      const cleanNote = String(note || '').trim().slice(0, 400);
      if (S.isSignedIn()) {
        const updated = await JP.api('PATCH', `/visits/${encodeURIComponent(visitId)}`, { visitedOn, note: cleanNote });
        S.state.visits = S.state.visits.map((v) => (v.id === visitId ? updated : v));
      } else {
        S.state.visits = S.state.visits.map((v) => (v.id === visitId ? { ...v, visitedOn, note: cleanNote } : v));
        saveGuest(S.state);
      }
      S.state.visits.sort((a, b) => b.visitedOn.localeCompare(a.visitedOn));
      S.emit();
    },

    async deleteVisit(visitId) {
      if (S.isSignedIn()) {
        await JP.api('DELETE', `/visits/${encodeURIComponent(visitId)}`);
      }
      S.state.visits = S.state.visits.filter((v) => v.id !== visitId);
      if (!S.isSignedIn()) saveGuest(S.state);
      S.emit();
    },

    async uploadPhoto(code, file, caption, takenOn) {
      if (!S.isSignedIn()) throw new Error(JP.t('guestPhotoNote'));
      const fd = new FormData();
      fd.append('file', file);
      if (caption) fd.append('caption', caption.trim().slice(0, 200));
      if (takenOn) fd.append('takenOn', takenOn.trim());
      const photo = await JP.apiUpload(`/prefectures/${encodeURIComponent(code)}/photos`, fd);
      S.state.photos.unshift(photo);
      S.emit();
      return photo;
    },

    async deletePhoto(photoId) {
      if (!S.isSignedIn()) return;
      await JP.api('DELETE', `/photos/${encodeURIComponent(photoId)}`);
      const url = blobCache.get(photoId);
      if (url) {
        try { URL.revokeObjectURL(url); } catch {}
        blobCache.delete(photoId);
      }
      S.state.photos = S.state.photos.filter((p) => p.id !== photoId);
      S.emit();
    },

    async getPhotoBlobUrl(photoId) {
      if (blobCache.has(photoId)) return blobCache.get(photoId);
      const blob = await JP.apiBlob(`/photos/${encodeURIComponent(photoId)}`);
      const url = URL.createObjectURL(blob);
      blobCache.set(photoId, url);
      return url;
    },

    revokeAllPhotoUrls,
    MAX_IMPORT_BYTES,

    async exportData() {
      if (S.isSignedIn()) {
        return await JP.api('GET', '/export');
      }
      return {
        version: 1,
        app: 'japan-47',
        exportedAt: Math.floor(Date.now() / 1000),
        prefectures: S.state.prefectures,
        visits: S.state.visits.map((v) => ({
          clientId: v.clientId,
          code: v.code,
          visitedOn: v.visitedOn,
          note: v.note,
        })),
      };
    },

    async importJsonText(text) {
      if (text.length > MAX_IMPORT_BYTES) throw new Error(JP.t('importTooLarge'));
      let parsed;
      try { parsed = JSON.parse(text); } catch { throw new Error(JP.t('importInvalid')); }
      if (!parsed || typeof parsed !== 'object' || (!parsed.prefectures && !parsed.visits)) {
        throw new Error(JP.t('importInvalid'));
      }
      const norm = normalizeState(parsed);
      if (S.isSignedIn()) {
        const res = await JP.api('POST', '/merge', {
          prefectures: norm.prefectures,
          visits: norm.visits.map((v) => ({
            clientId: v.clientId,
            code: v.code,
            visitedOn: v.visitedOn,
            note: v.note,
          })),
          mode: 'merge',
        });
        S.state = normalizeState(res);
        S.emit();
        return res.merged || { prefecturesUpdated: 0, visitsAdded: 0 };
      }
      // Client-side idempotent merge for guest
      let prefsUpdated = 0;
      let visitsAdded = 0;
      for (const [code, inc] of Object.entries(norm.prefectures)) {
        const cur = S.pref(code);
        const nv = Boolean(cur.visited || inc.visited);
        const nw = nv ? false : Boolean(cur.wantToGo || inc.wantToGo);
        let nn = cur.notes || '';
        if (inc.notes && inc.notes.trim()) {
          // Same rule as the server's _merge_notes: keep the longer note when one contains the other.
          if (!nn || inc.notes.includes(nn)) nn = inc.notes.slice(0, 1000);
          else if (!nn.includes(inc.notes)) nn = `${nn}\n${inc.notes}`.slice(0, 1000);
        }
        if (nv !== cur.visited || nw !== cur.wantToGo || nn !== cur.notes) {
          S.state.prefectures[code] = { visited: nv, wantToGo: nw, notes: nn, updatedAt: Math.floor(Date.now() / 1000) };
          prefsUpdated++;
        }
      }
      const seenCid = new Set(S.state.visits.map((v) => v.clientId));
      const seenSig = new Set(S.state.visits.map((v) => `${v.code}|${v.visitedOn}|${v.note}`));
      for (const v of norm.visits) {
        const sig = `${v.code}|${v.visitedOn}|${v.note}`;
        if (seenCid.has(v.clientId) || seenSig.has(sig)) continue;
        S.state.visits.push(v);
        seenCid.add(v.clientId);
        seenSig.add(sig);
        visitsAdded++;
      }
      S.state.visits.sort((a, b) => b.visitedOn.localeCompare(a.visitedOn));
      saveGuest(S.state);
      S.emit();
      return { prefecturesUpdated: prefsUpdated, visitsAdded };
    },

    computeStats() {
      const map = window.JAPAN_MAP;
      let visitedCount = 0;
      let wantCount = 0;
      const byRegion = {};
      for (const r of map.regions) {
        byRegion[r.id] = { ...r, visited: 0, total: r.count, complete: false };
      }
      for (const p of map.prefectures) {
        const st = S.pref(p.code);
        if (st.visited) {
          visitedCount++;
          byRegion[p.region].visited++;
        } else if (st.wantToGo) {
          wantCount++;
        }
      }
      const regions = map.regions.map((r) => {
        const b = byRegion[r.id];
        b.complete = b.visited === b.total;
        return b;
      });
      const milestones = [
        { target: 1, titleKey: 'm1Title', subKey: 'm1Sub', earned: visitedCount >= 1 },
        { target: 10, titleKey: 'm10Title', subKey: 'm10Sub', earned: visitedCount >= 10 },
        { target: 24, titleKey: 'm24Title', subKey: 'm24Sub', earned: visitedCount >= 24 },
        { target: 47, titleKey: 'm47Title', subKey: 'm47Sub', earned: visitedCount >= 47 },
      ];
      const dates = S.state.visits.map((v) => v.visitedOn).filter((d) => DATE_RE.test(d)).sort();
      const firstVisit = dates.length ? dates[0] : null;
      const latestVisit = dates.length ? dates[dates.length - 1] : null;
      const yearMap = {};
      for (const d of dates) {
        const y = d.slice(0, 4);
        yearMap[y] = (yearMap[y] || 0) + 1;
      }
      const visitsByYear = Object.entries(yearMap)
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([year, count]) => ({ year, count }));

      return {
        visitedCount,
        wantCount,
        totalVisits: S.state.visits.length,
        firstVisit,
        latestVisit,
        visitsByYear,
        regions,
        milestones,
      };
    },
  });
})();
