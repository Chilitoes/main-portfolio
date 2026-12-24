/* Fetches and unpacks the shapes and pictures of the server scene away from the page's own thread, so nothing stutters while it loads (lab.js). */
(() => {
  async function shapes(url) {
    const r = await fetch(url); if (!r.ok) throw new Error('shapes'); const buf = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), parts = {}, move = []; let o = 4 + n;
    for (const [name, { v, i, w }] of Object.entries(head.parts)) {
      const s16 = (k) => { const a = new Int16Array(buf, o, v * k); o += v * k * 2; return a; }, weave = (a, k, d) => { const f = new Float32Array(v * k); for (let c = 0; c < k; c++) for (let q = 0, p = c, s = c * v; q < v; q++, p += k) f[p] = a[s + q] / d; return f; };
      const pos = weave(s16(3), 3, 250), tex = weave(s16(2), 2, 6000), light = weave(s16(2), 2, 32767); for (let q = 1; q < light.length; q += 2) light[q] = 1 - light[q];
      o += -o & 3; const ix = (w ? new Uint32Array(buf, o, i) : new Uint16Array(buf, o, i)).slice(); o += i * (w ? 4 : 2); const nor = weave(new Int8Array(buf, o, v * 3), 3, 120); o += v * 3; const m = Float32Array.from(new Uint8Array(buf, o, v)); o += v; o += -o & 3;
      parts[name] = { pos, tex, light, nor, m, ix }; move.push(pos.buffer, tex.buffer, light.buffer, nor.buffer, m.buffer, ix.buffer);
    }
    return { head: { pivot: head.pivot }, parts, move };
  }
  async function picture(url) { // rows from the top; no turning needed later
    const r = await fetch(url); if (!r.ok) throw new Error(url); return createImageBitmap(await r.blob());
  }
  self.labLoad = async (bin, pics) => { const [s, ...p] = await Promise.all([shapes(bin), ...pics.map(picture)]); return { ...s, pics: p }; };
  if (typeof document === 'undefined') self.onmessage = async (e) => { try { const d = await self.labLoad(e.data.bin, e.data.pics), move = d.move; delete d.move; self.postMessage(d, [...move, ...d.pics]); } catch (err) { self.postMessage({ error: String(err && err.message || err) }); } };
})();
