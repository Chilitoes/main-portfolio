// tiny vector-tile reader
"use strict";
function mvt(buf, want) {
  const b = new Uint8Array(buf), dv = new DataView(b.buffer, b.byteOffset, b.byteLength), td = new TextDecoder();
  let p = 0;
  const vi = () => { let r = 0, s = 0, c; do { c = b[p++]; r += (c & 127) * 2 ** s; s += 7; } while (c > 127); return r; };
  const skip = (w) => { if (w === 0) vi(); else if (w === 1) p += 8; else if (w === 2) { const n = vi(); p += n; } else p += 4; };
  const val = (end) => { let v = null; while (p < end) { const t = vi(), f = t >> 3; 
    if (f === 1) { const n = vi(); v = td.decode(b.subarray(p, p + n)); p += n; } else if (f === 2) { v = dv.getFloat32(p, true); p += 4; }
    else if (f === 3) { v = dv.getFloat64(p, true); p += 8; } else if (f === 6) { const n = vi(); v = n % 2 ? -(n + 1) / 2 : n / 2; } else if (f === 7) v = !!vi(); else if (f === 4 || f === 5) v = vi(); else skip(t & 7); } return v; };
  const out = {};
  while (p < b.length) {
    const t = vi(); if (t >> 3 !== 3) { skip(t & 7); continue; }
    const end = vi() + p, feats = [], keys = [], vals = []; let name = "", extent = 4096;
    while (p < end) { const t = vi(), f = t >> 3;
      if (f === 1) { const n = vi(); name = td.decode(b.subarray(p, p + n)); p += n; if (want && !want[name]) { p = end; } }
      else if (f === 2) { const n = vi(); feats.push(p, p + n); p += n; }
      else if (f === 3) { const n = vi(); keys.push(td.decode(b.subarray(p, p + n))); p += n; }
      else if (f === 4) { const n = vi(), e = p + n; vals.push(val(e)); p = e; }
      else if (f === 5) extent = vi(); else skip(t & 7); }
    p = end; if (want && !want[name]) continue;
    const L = out[name] = { extent, features: [] };
    for (let i = 0; i < feats.length; i += 2) {
      p = feats[i]; const e = feats[i + 1], o = { type: 0, p: {}, g: [] };
      while (p < e) { const t = vi(), f = t >> 3;
        if (f === 2) { const e2 = vi() + p; while (p < e2) { const k = keys[vi()], v = vals[vi()]; if (k.length < 5 || k.slice(0, 5) !== "name:") o.p[k] = v; } }
        else if (f === 3) o.type = vi();
        else if (f === 4) { const e2 = vi() + p; let x = 0, y = 0, cur = null;
          while (p < e2) { const c = vi(), id = c & 7; let n = c >> 3;
            if (id === 7) continue;
            while (n--) { const a = vi(), d = vi(); x += a % 2 ? -(a + 1) / 2 : a / 2; y += d % 2 ? -(d + 1) / 2 : d / 2; if (id === 1) o.g.push(cur = []); cur.push(x, y); } } }
        else skip(t & 7); }
      L.features.push(o);
    }
    p = end;
  }
  return out;
}
if (typeof module !== "undefined") module.exports = mvt;
