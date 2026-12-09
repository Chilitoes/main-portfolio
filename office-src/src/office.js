// Bot Office: the 3D scene. Loaded only after the office password is accepted (main.js).
// Shows only what the bots actually pushed to office-api: names, colours, rooms, hats and
// accessories come from /state (team sync + server-side team-layout.json), statuses from
// the bots. "Simulate Work" is an in-browser demo and is never written to the status data.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { boot } from './boot.js';

const params = new URLSearchParams(location.search);
const WIDE = innerWidth / innerHeight >= 1.0;
const NARROW = innerWidth < 600;           // phone UI: bottom sheet, initials on tags
const FONT = 'Lato, "Helvetica Neue", Helvetica, Arial, sans-serif';
const MONO = '"DejaVu Sans Mono", "SF Mono", Menlo, Consolas, monospace';
const hsl = (h, s = 70, l = 55) => `hsl(${h}, ${s}%, ${l}%)`;
const col = (s) => new THREE.Color().setStyle(s);
const PANEL_W = 248;

// ---------------------------------------------------------------- team (from /state)
let latest = boot.state;
const colorOf = (b) => (typeof b.color === 'number' ? hsl(b.color) : b.color);

// Rooms keyed by the department name used in team.json.
const ROOM_BY_DEPT = {
  'Lead office':     { key: 'lead', label: 'LEAD OFFICE', h: 32, s: 6, kind: 'office' },
  'Engineering':     { key: 'eng', label: 'ENGINEERING', h: 188, seat: 'pair' },
  'Review & QA':     { key: 'revqa', label: 'REVIEW & QA', h: 218, seat: 'facing' },
  'Design':          { key: 'design', label: 'DESIGN', h: 262, seat: 'back' },
  'Research & Docs': { key: 'research', label: 'RESEARCH & DOCS', h: 168, seat: 'back', kind: 'research' },
  'Messaging':       { key: 'messaging', label: 'MESSAGING', h: 322, seat: 'side' },
  'Personal':        { key: 'personal', label: 'PERSONAL', h: 18, seat: 'facing' },
};
const ZONES = {
  lounge: { label: 'LOUNGE', dept: 'Lounge', h: 35, s: 14, kind: 'lounge' },
  break: { label: 'BREAK ROOM', dept: 'Break room', h: 30, s: 12, kind: 'break' },
  servers: { label: 'SERVERS', dept: 'Servers', h: 215, s: 14, kind: 'servers' },
};
for (const [dept, r] of Object.entries(ROOM_BY_DEPT)) ZONES[r.key] = { ...r, dept };

// Agents missing from the server's layout come as department "Unassigned": a desk in the lounge.
const TEAM = latest.team.map((b) => ({
  ...b, color: colorOf(b), zone: ROOM_BY_DEPT[b.department]?.key || 'unassigned',
}));

// Two floor plans from the same rooms: wide screens and phones.
const LAYOUTS = {
  wide: { W: 38, rows: [
    { d: 7.0, zones: [['lead', 10], ['research', 12], ['servers', 5], ['break', 9]] },
    { d: 6.2, zones: [['eng', 8.5], ['revqa', 10], ['design', 10], ['personal', 8]] },
    { d: 6.2, zones: [['messaging', 13], ['lounge', 25]] },
  ], work: ['eng', 'revqa', 'design'] },
  tall: { W: 18, rows: [
    { d: 7.0, zones: [['lead', 8], ['research', 10]] },
    { d: 6.0, zones: [['eng', 7.5], ['personal', 7], ['servers', 3.5]] },
    { d: 6.0, zones: [['revqa', 10], ['break', 8]] },
    { d: 6.0, zones: [['design', 9.5], ['messaging', 8.5]] },
    { d: 5.9, zones: [['lounge', 18]] },
  ], work: ['eng', 'personal', 'revqa', 'design', 'messaging'] },
};

// ---------------------------------------------------------------- renderer
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
// Never render below the screen's own pixel density.
renderer.setPixelRatio(Math.max(1, window.devicePixelRatio || 1));
renderer.setSize(innerWidth, innerHeight, false);
renderer.setClearColor(0x0d0e12, 1);
const MAX_ANISO = renderer.capabilities.getMaxAnisotropy();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(22, innerWidth / innerHeight, 0.5, 400);

// Evening light: a cool, dim sky fill plus a soft warm key. No bloom, no shadow maps.
scene.add(new THREE.HemisphereLight(0xc8d0e6, 0x2a241e, 2.35));
const key = new THREE.DirectionalLight(0xffe2c2, 1.0);
key.position.set(-6, 14, 9);
scene.add(key);
const rim = new THREE.DirectionalLight(0x9fb4e0, 0.3);
rim.position.set(8, 6, -10);
scene.add(rim);

// ---------------------------------------------------------------- helpers
const matCache = new Map();
function mat(c) {
  if (!matCache.has(c)) matCache.set(c, new THREE.MeshLambertMaterial({ color: col(c) }));
  return matCache.get(c);
}
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const PLANE = new THREE.PlaneGeometry(1, 1);
function box(parent, w, h, d, c, x, y, z) {
  const m = new THREE.Mesh(BOX, typeof c === 'string' ? mat(c) : c);
  m.scale.set(w, h, d); m.position.set(x, y, z); parent.add(m); return m;
}
function cyl(parent, r, h, c, x, y, z, seg) {
  const g = seg ? new THREE.CylinderGeometry(r, r, h, seg) : CYL;
  const m = new THREE.Mesh(g, typeof c === 'string' ? mat(c) : c);
  if (!seg) m.scale.set(r, h, r);
  m.position.set(x, y, z); parent.add(m); return m;
}
function canvasTex(cv) {
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = MAX_ANISO;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  return t;
}
function radialTex(stops) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 4, 128, 128, 126);
  stops.forEach(([o, c]) => gr.addColorStop(o, c));
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// soft contact shadow
const shadowMat = new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(0,0,0,0.6)'], [0.6, 'rgba(0,0,0,0.3)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, opacity: 0.85 });
function shadow(parent, w, d, x, z, y = 0.02) {
  const m = new THREE.Mesh(PLANE, shadowMat);
  m.rotation.x = -Math.PI / 2; m.scale.set(w, d, 1); m.position.set(x, y, z); m.renderOrder = 1;
  parent.add(m); return m;
}
// Light pools: additive warm (or cool) decals instead of many real lights. Cheap, no glare.
const warmTex = radialTex([[0, 'rgba(255,200,130,1)'], [0.35, 'rgba(255,175,100,0.55)'], [1, 'rgba(255,160,90,0)']]);
const coolTex = radialTex([[0, 'rgba(120,170,255,1)'], [0.4, 'rgba(100,150,240,0.45)'], [1, 'rgba(90,140,230,0)']]);
const glowMats = new Map();
function glowMat(op, cool) {
  const k = `${op}${cool ? 'c' : 'w'}`;
  if (!glowMats.has(k)) glowMats.set(k, new THREE.MeshBasicMaterial({ map: cool ? coolTex : warmTex, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  return glowMats.get(k);
}
function glow(parent, size, x, y, z, op, cool = false) {
  const m = new THREE.Mesh(PLANE, glowMat(op, cool));
  m.rotation.x = -Math.PI / 2; m.scale.set(size, size, 1); m.position.set(x, y, z); m.renderOrder = 2;
  parent.add(m); return m;
}

// ---------------------------------------------------------------- floor plan
const LAY = WIDE ? LAYOUTS.wide : LAYOUTS.tall;
const W = LAY.W, C = 1.5, A = 2.1;
const zones = {};
const rows = [];
{
  let z = 0;
  LAY.rows.forEach((row, r) => {
    const total = row.zones.reduce((a, [, w]) => a + w, 0);
    let x = -W / 2;
    row.zones.forEach(([key, w], i) => {
      const ww = (w * W) / total;
      let x0 = x, x1 = x + ww;
      if (r === 0 && i === 0) x0 -= C;                       // back row reaches the side walls
      if (r === 0 && i === row.zones.length - 1) x1 += C;
      zones[key] = { key, ...ZONES[key], x0, x1, z0: z, z1: z + row.d, row: r };
      x += ww;
    });
    rows.push({ z0: z, z1: z + row.d });
    z += row.d + A;
  });
}
const R = rows.length;
// Walkers keep to the far side of each aisle, so a standing bot never covers the lettering
// on the carpet behind it.
const aisleZ = rows.map((r) => r.z1 + A - 0.5);
const FX0 = -W / 2 - C, FX1 = W / 2 + C, FZ0 = 0, FZ1 = rows[R - 1].z1 + A;
const corrX = [-W / 2 - C / 2, W / 2 + C / 2];
for (const z of Object.values(zones)) {
  z.cx = (z.x0 + z.x1) / 2; z.w = z.x1 - z.x0; z.d = z.z1 - z.z0;
  // Lettering on the front strip. In the glass office it sits far enough behind the glass
  // that the glass never crosses it on screen.
  z.band = z.kind === 'office' ? [z.z1 - 3.75, z.z1 - 2.9] : [z.z1 - 1.1, z.z1 - 0.15];
  z.laneZ = z.band[0] - 0.3;                                  // walkway just behind the lettering
  z.doorX = z.kind === 'office' ? z.x1 - 0.85 : null;
  z.lanes = z.kind === 'office' ? [z.doorX] : [z.x0 + 0.55, z.x1 - 0.55];  // side entries, clear of the lettering
  z.textMargin = z.kind === 'servers' ? 0.35 : 1.3;
}

const office = new THREE.Group();
scene.add(office);

box(office, FX1 - FX0, 0.1, FZ1 - FZ0, '#17171b', (FX0 + FX1) / 2, -0.05, (FZ0 + FZ1) / 2);
const WALL_H = 3.0;
box(office, FX1 - FX0 + 0.2, WALL_H, 0.2, '#1e1f25', (FX0 + FX1) / 2, WALL_H / 2, -0.1);
box(office, 0.2, WALL_H, FZ1 - FZ0, '#1b1c21', FX0 - 0.1, WALL_H / 2, (FZ0 + FZ1) / 2);
box(office, FX1 - FX0 + 0.2, 0.08, 0.06, '#141418', (FX0 + FX1) / 2, 0.04, 0.03);
box(office, 0.06, 0.08, FZ1 - FZ0, '#141418', FX0 + 0.03, 0.04, (FZ0 + FZ1) / 2);

// ---------------------------------------------------------------- city lights outside the windows
function cityTexture(wu, hu, seed) {
  const cw = 1024, ch = Math.round((1024 * hu) / wu);
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d');
  let s = seed * 7919 + 13;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const sky = g.createLinearGradient(0, 0, 0, ch);
  sky.addColorStop(0, '#0a0d1a'); sky.addColorStop(0.65, '#141a2d'); sky.addColorStop(1, '#2a2230');
  g.fillStyle = sky; g.fillRect(0, 0, cw, ch);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(220,225,240,${0.15 + rnd() * 0.25})`; g.fillRect(rnd() * cw, rnd() * ch * 0.4, 2, 2); }
  const layer = (base, hMin, hMax, wMin, wMax, lit, winA) => {
    let x = -rnd() * 40;
    while (x < cw) {
      const bw = wMin + rnd() * (wMax - wMin), bh = ch * (hMin + rnd() * (hMax - hMin));
      g.fillStyle = base; g.fillRect(x, ch - bh, bw, bh);
      for (let wy = ch - bh + 12; wy < ch - 8; wy += 18) {
        for (let wx = x + 8; wx < x + bw - 10; wx += 14) {
          const r = rnd();
          if (r < lit) { g.fillStyle = rnd() < 0.78 ? `rgba(240,190,120,${winA})` : `rgba(170,200,235,${winA * 0.8})`; g.fillRect(wx, wy, 7, 10); }
        }
      }
      if (rnd() < 0.25) { g.fillStyle = 'rgba(210,80,70,.75)'; g.fillRect(x + bw / 2 - 2, ch - bh - 5, 5, 5); }
      x += bw + 3 + rnd() * 12;
    }
  };
  layer('#151a2a', 0.3, 0.6, 40, 90, 0.16, 0.38);
  layer('#0b0e17', 0.35, 0.8, 70, 150, 0.3, 0.72);
  return canvasTex(cv);
}
let citySeed = 1;
function cityWindow(x, z, y0, w, h, side) {
  // side: 'back' (on the back wall, faces +z) or 'left' (on the left wall, faces +x)
  const g = new THREE.Group(); office.add(g);
  if (side === 'back') g.position.set(x, 0, 0.01); else { g.position.set(FX0 + 0.01, 0, z); g.rotation.y = Math.PI / 2; }
  const m = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({ map: cityTexture(w, h, citySeed++), toneMapped: false, color: 0xdddddd }));
  m.scale.set(w, h, 1); m.position.set(0, y0 + h / 2, 0.03); g.add(m);
  const fr = '#2c2e35', t = 0.07;
  box(g, w + t * 2, t, 0.08, fr, 0, y0 - t / 2, 0.05); box(g, w + t * 2, t, 0.08, fr, 0, y0 + h + t / 2, 0.05);
  box(g, t, h, 0.08, fr, -w / 2 - t / 2, y0 + h / 2, 0.05); box(g, t, h, 0.08, fr, w / 2 + t / 2, y0 + h / 2, 0.05);
  const panes = Math.max(2, Math.round(w / 1.3));
  for (let i = 1; i < panes; i++) box(g, 0.04, h, 0.06, fr, -w / 2 + (i * w) / panes, y0 + h / 2, 0.05);
  box(g, w + 0.2, 0.05, 0.18, '#25262c', 0, y0 - 0.1, 0.1);   // sill
}

// ---------------------------------------------------------------- carpets with lettering
const PPU = 128; // texture pixels per world unit
function carpet(z) {
  const inset = 0.12;
  const w = z.w - inset * 2, d = z.d - inset * 2;
  const cw = Math.round(w * PPU), ch = Math.round(d * PPU);
  const mk = () => { const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; return [cv, cv.getContext('2d')]; };
  const [cv, g] = mk();
  const [ecv, eg] = mk();
  const s = z.s ?? 24;
  g.fillStyle = hsl(z.h, s, 14.5); g.fillRect(0, 0, cw, ch);
  g.strokeStyle = hsl(z.h, s, 19); g.lineWidth = 0.05 * PPU;
  g.strokeRect(0.12 * PPU, 0.12 * PPU, cw - 0.24 * PPU, ch - 0.24 * PPU);
  eg.fillStyle = '#000'; eg.fillRect(0, 0, cw, ch);
  const [b0, b1] = z.band;
  const bandTop = (b0 - (z.z0 + inset)) * PPU, bandH = (b1 - b0) * PPU;
  const maxW = (z.w - z.textMargin * 2) * PPU;
  const fit = (ctx, lines, px) => {
    ctx.font = `800 ${px}px ${FONT}`;
    ctx.letterSpacing = `${Math.round(px * 0.14)}px`;
    return Math.max(...lines.map((l) => ctx.measureText(l).width));
  };
  let lines = [z.label];
  let px = bandH * 0.62;
  if (fit(g, lines, px) > maxW) {
    const one = px * (maxW / fit(g, lines, px));
    if (one < bandH * 0.42 && z.label.includes(' ')) {
      const words = z.label.split(' ');
      const half = Math.ceil(words.length / 2);
      lines = [words.slice(0, half).join(' '), words.slice(half).join(' ')];
      px = Math.min(bandH * 0.4, px * (maxW / fit(g, lines, px)));
    } else px = one;
  }
  const lh = px * 1.08;
  for (const [ctx, color] of [[g, hsl(z.h, s + 10, 35)], [eg, hsl(z.h, s + 14, 25)]]) {
    fit(ctx, lines, px);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, cw / 2, bandTop + bandH / 2 + (i - (lines.length - 1) / 2) * lh + px * 0.04));
  }
  // Lettering gets a faint glow of its own so it stays readable in the evening light.
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: canvasTex(cv), emissive: 0xffffff, emissiveMap: canvasTex(ecv), emissiveIntensity: 1 }));
  m.rotation.x = -Math.PI / 2; m.position.set(z.cx, 0.012, (z.z0 + z.z1) / 2);
  office.add(m);
}
Object.values(zones).forEach(carpet);

// ---------------------------------------------------------------- furniture
const DESK_TOP = 0.74;
const SCREEN_OFF = col('#1a2024'), SCREEN_ON = col('#6a8fa3');
const LAMP_OFF = new THREE.MeshLambertMaterial({ color: col('#3a3631') });
const LAMP_ON = new THREE.MeshBasicMaterial({ color: col('#f2c88c'), toneMapped: false });
const SHADE_GEO = new THREE.CylinderGeometry(0.05, 0.11, 0.11, 18);
function chair(parent, x, z, face = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = face; parent.add(g);
  box(g, 0.52, 0.07, 0.5, '#2b2a2e', 0, 0.44, 0);
  box(g, 0.5, 0.52, 0.06, '#2b2a2e', 0, 0.74, -0.26);
  cyl(g, 0.04, 0.38, '#1f1f22', 0, 0.22, 0, 10);
  box(g, 0.46, 0.04, 0.08, '#1f1f22', 0, 0.03, 0); box(g, 0.08, 0.04, 0.46, '#1f1f22', 0, 0.03, 0);
  shadow(g, 0.8, 0.8, 0, 0);
}
function deskLamp(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, DESK_TOP, z); parent.add(g);
  cyl(g, 0.07, 0.025, '#2a2826', 0, 0.012, 0, 14);
  box(g, 0.025, 0.36, 0.025, '#2a2826', 0, 0.19, 0);
  box(g, 0.025, 0.025, 0.2, '#2a2826', 0, 0.37, -0.09);
  const shade = new THREE.Mesh(SHADE_GEO, LAMP_OFF); shade.position.set(0, 0.33, -0.19); g.add(shade);
  const pools = [glow(parent, 1.25, x - 0.15, DESK_TOP + 0.004, z - 0.32, 0.5), glow(parent, 3.0, x - 0.3, 0.018, z - 0.6, 0.16)];
  const lamp = { on: false, set(on) { if (on === lamp.on) return; lamp.on = on; shade.material = on ? LAMP_ON : LAMP_OFF; pools.forEach((p) => { p.visible = on; }); } };
  pools.forEach((p) => { p.visible = false; });
  return lamp;
}
const stations = {};   // botId -> desk: chair position, facing, screen, lamp
// One desk. In its own frame the bot sits at (0,0) facing +z with the desk in front of it.
function station(zone, x, z, face, botId, opt = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = face; office.add(g);
  const lap = !!opt.laptop;
  const dx = lap ? 0 : -0.26, dz = 0.74;
  box(g, 1.55, 0.06, 0.78, '#4a3f33', dx, DESK_TOP - 0.03, dz);
  for (const sx of [-0.7, 0.7]) box(g, 0.06, DESK_TOP - 0.06, 0.66, '#2e2924', dx + sx, (DESK_TOP - 0.06) / 2, dz);
  shadow(g, 1.9, 1.1, dx, dz);
  chair(g, 0, 0, 0);
  const sm = new THREE.MeshBasicMaterial({ color: SCREEN_OFF.clone(), toneMapped: false });
  if (lap) {
    box(g, 0.38, 0.02, 0.26, '#3a3c40', dx - 0.05, DESK_TOP + 0.01, dz - 0.1);
    const lid = new THREE.Group(); lid.position.set(dx - 0.05, DESK_TOP + 0.02, dz + 0.03); lid.rotation.x = 0.3; g.add(lid);
    box(lid, 0.38, 0.25, 0.014, '#3a3c40', 0, 0.125, 0);
    const scr = new THREE.Mesh(PLANE, sm); scr.scale.set(0.34, 0.21, 1); scr.position.set(0, 0.125, -0.009); scr.rotation.y = Math.PI; lid.add(scr);
  } else {
    const mx = dx - 0.3, mz = dz + 0.24;
    box(g, 0.08, 0.2, 0.08, '#2b2b2d', mx, DESK_TOP + 0.1, mz + 0.05);
    box(g, 0.66, 0.42, 0.05, '#222326', mx, DESK_TOP + 0.38, mz + 0.06);
    const scr = new THREE.Mesh(PLANE, sm); scr.scale.set(0.6, 0.36, 1); scr.position.set(mx, DESK_TOP + 0.38, mz + 0.032); scr.rotation.y = Math.PI; g.add(scr);
    box(g, 0.46, 0.02, 0.16, '#2b2b2d', dx + 0.12, DESK_TOP + 0.01, dz - 0.2);
  }
  const ls = opt.lampSide ?? 1;
  const lamp = deskLamp(g, dx + ls * 0.6, dz + 0.22);
  if (!opt.noMug) cyl(g, 0.05, 0.1, '#b9b2a6', dx - ls * 0.6, DESK_TOP + 0.05, dz - 0.12, 12);
  const st = { x, z, face, screen: sm, lamp, zone, deskX: x + Math.sin(face) * dz + Math.cos(face) * dx, deskZ: z + Math.cos(face) * dz - Math.sin(face) * dx };
  stations[botId] = st;
  return st;
}
// Walking route from the aisle into a chair: side entry, the walkway behind the lettering,
// then round the desk if it stands between the walkway and the chair.
function stationVia(zone, st) {
  const lx = zone.lanes.reduce((b, l) => (Math.abs(l - st.x) < Math.abs(b - st.x) ? l : b), zone.lanes[0]);
  const fs = Math.sin(st.face), fc = Math.cos(st.face);
  const E = [st.x - fs * 0.8, st.z - fc * 0.8];
  const pts = [[lx, aisleZ[zone.row]], [lx, zone.laneZ]];
  if (fc > 0.5) {
    const sideX = st.deskX + (lx < st.deskX ? -1.15 : 1.15);
    pts.push([sideX, zone.laneZ], [sideX, E[1]], E);
  } else pts.push([E[0], zone.laneZ], E);
  pts.push([st.x, st.z]);
  return pts;
}
function plant(x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); office.add(g);
  cyl(g, 0.22, 0.42, '#38322c', 0, 0.21, 0, 14);
  cyl(g, 0.2, 0.03, '#26211c', 0, 0.43, 0, 14);
  const leaf = new THREE.MeshLambertMaterial({ color: col('#45704a'), flatShading: true });
  const leaf2 = new THREE.MeshLambertMaterial({ color: col('#558354'), flatShading: true });
  const ico = new THREE.IcosahedronGeometry(1, 0);
  [[0, 0.78, 0, 0.3, leaf], [0.14, 0.98, 0.05, 0.22, leaf2], [-0.12, 0.95, -0.06, 0.2, leaf2], [0.02, 1.16, 0, 0.16, leaf]].forEach(([lx, ly, lz, r, m]) => {
    const b = new THREE.Mesh(ico, m); b.position.set(lx, ly, lz); b.scale.setScalar(r); g.add(b);
  });
  shadow(office, 0.8 * s, 0.8 * s, x, z);
}
function shelf(x, z, w = 2.0, h = 1.6) {
  box(office, w, h, 0.38, '#3a3129', x, h / 2, z);
  const colors = ['#7d5a3c', '#5b6e7a', '#8a7b5a', '#6d4f5e', '#4f6b55', '#9a8a70'];
  const nShelves = Math.floor(h / 0.4);
  for (let r = 0; r < nShelves; r++) {
    box(office, w - 0.08, 0.03, 0.34, '#2c251f', x, 0.08 + r * 0.4, z + 0.02);
    let bx = x - w / 2 + 0.12, i = r * 3;
    while (bx < x + w / 2 - 0.2) {
      const bw = 0.07 + ((i * 37) % 5) * 0.015, bh = 0.24 + ((i * 53) % 4) * 0.025;
      box(office, bw, bh, 0.26, colors[i % colors.length], bx + bw / 2, 0.1 + r * 0.4 + bh / 2, z + 0.03);
      bx += bw + 0.012; i++;
    }
  }
  shadow(office, w + 0.3, 0.8, x, z);
}
function board(x, z, w, h, colors) {
  // freestanding pinboard / whiteboard at the back of a room
  box(office, w, h, 0.05, '#cfc8ba', x, 0.55 + h / 2, z);
  for (const sx of [-w / 2 + 0.08, w / 2 - 0.08]) box(office, 0.05, 0.55 + h, 0.05, '#2e2924', x + sx, (0.55 + h) / 2, z);
  (colors || []).forEach(([c, rx, ry, rw, rh]) => box(office, rw, rh, 0.02, c, x - w / 2 + rx + rw / 2, 0.55 + h - ry - rh / 2, z + 0.035));
  shadow(office, w + 0.3, 0.6, x, z);
}
function floorLamp(x, z) {
  cyl(office, 0.16, 0.04, '#2a2826', x, 0.02, z, 16);
  cyl(office, 0.025, 1.45, '#2a2826', x, 0.74, z, 8);
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.26, 20), LAMP_ON); s.position.set(x, 1.52, z); office.add(s);
  glow(office, 3.6, x, 0.018, z, 0.26);
}

// ---------------------------------------------------------------- animated screens (research room)
// Big wall screens tilted towards the camera so they read at desktop size.
const animScreens = [];
// Hung from the top edge with the bottom swung out, so the face points up towards the camera.
const SCREEN_TILT = 0.5;
function wallPanel(x, yTop, w, h, tilt) {
  const g = new THREE.Group(); g.position.set(x, yTop, 0.08); g.rotation.x = -tilt; office.add(g);
  box(g, w + 0.12, h + 0.12, 0.07, '#141518', 0, -h / 2, -0.04);
  for (const sx of [-w / 3, w / 3]) {   // arms holding the bottom edge out from the wall
    box(office, 0.06, 0.06, Math.sin(tilt) * h + 0.06, '#26272c', x + sx, yTop - Math.cos(tilt) * h + 0.05, (Math.sin(tilt) * h) / 2 + 0.04);
  }
  return { g, cy: -h / 2 };
}
function screen(x, yTop, w, h, draw) {
  const { g, cy } = wallPanel(x, yTop, w, h, SCREEN_TILT);
  const cv = document.createElement('canvas'); cv.width = 1536; cv.height = Math.round((1536 * h) / w);
  const tex = canvasTex(cv);
  const m = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0xe6e6e6 }));
  m.scale.set(w, h, 1); m.position.set(0, cy, 0.001); g.add(m);
  const s = { cv, g: cv.getContext('2d'), tex, draw, acc: 1 };
  animScreens.push(s); return s;
}
function screenFrame(g, cv, title) {
  g.fillStyle = '#0d1214'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = 'rgba(190, 205, 210, .66)'; g.font = `800 92px ${FONT}`; g.letterSpacing = '10px';
  g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(title, 52, 40);
  g.letterSpacing = '0px';
}
function drawChart(g, cv, t) {
  screenFrame(g, cv, 'TRENDS · DEMO');
  const x0 = 52, y0 = 190, w = cv.width - 104, h = cv.height - 240;
  g.strokeStyle = 'rgba(160, 180, 185, .12)'; g.lineWidth = 3;
  for (let i = 0; i <= 3; i++) { g.beginPath(); g.moveTo(x0, y0 + (h * i) / 3); g.lineTo(x0 + w, y0 + (h * i) / 3); g.stroke(); }
  [['#6fb3c2', 0], ['#d9a85b', 2.1]].forEach(([c, ph]) => {
    g.strokeStyle = c; g.lineWidth = 11; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i <= 48; i++) {
      const u = i / 48, k = u * 7 + t * 0.5 + ph;
      const v = 0.5 + 0.24 * Math.sin(k) + 0.1 * Math.sin(k * 2.3 + ph);
      const px = x0 + u * w, py = y0 + h * (1 - v);
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.stroke();
  });
}
// Simplified outline of the contiguous US (lon, lat).
const US = [[-124.7,48.4],[-123,49],[-117,49],[-110,49],[-104,49],[-97.2,49],[-95.2,49.4],[-94.8,48.8],[-89.6,48],[-84.8,46.5],[-84.4,46],[-82.5,45.3],[-82.4,43],[-83.1,42],[-82.7,41.7],[-79,42.8],[-79.2,43.4],[-76.8,43.6],[-75,44.9],[-71.5,45],[-70.7,45.4],[-70,46.7],[-69.2,47.4],[-67.8,47.1],[-67.8,45.7],[-67,44.8],[-68.8,44.3],[-70.2,43.6],[-70.6,42.6],[-70,41.7],[-71.8,41.3],[-73.9,40.6],[-74,40],[-74.9,38.9],[-75.5,38.4],[-75.9,37.1],[-76.3,36.9],[-75.5,35.2],[-76.7,34.7],[-77.9,33.9],[-79.2,33.2],[-80.9,32],[-81.4,30.4],[-81,29.2],[-80,26.7],[-80.4,25.2],[-81.1,25.1],[-81.8,26.5],[-82.7,28],[-82.6,28.9],[-83.4,29.6],[-84.3,30],[-85.4,29.7],[-86.5,30.4],[-87.6,30.3],[-89,30.3],[-89.4,29.2],[-90.5,29.1],[-92,29.6],[-93.8,29.7],[-94.8,29.3],[-96.4,28.3],[-97.2,27.7],[-97.4,26],[-99.2,26.5],[-100.3,28.2],[-101.4,29.8],[-102.5,29.8],[-103.2,29],[-104.5,29.6],[-106.5,31.8],[-108.2,31.8],[-108.2,31.3],[-111,31.3],[-114.8,32.5],[-117.1,32.5],[-118.4,33.8],[-120.6,34.6],[-121.9,36.6],[-122.5,37.7],[-123.8,39.8],[-124.2,41.8],[-124.5,42.8],[-124,46.2],[-124.7,48.4]];
const DOTS = [[-122.3,47.6],[-118.2,34],[-104.9,39.7],[-97.7,30.3],[-87.6,41.9],[-84.4,33.7],[-77,38.9],[-74,40.7],[-71.1,42.4],[-80.2,25.8],[-112,33.4],[-93.3,45]];
function drawMap(g, cv, t) {
  screenFrame(g, cv, 'US MAP · DEMO');
  const lon0 = -125.5, lon1 = -66, lat0 = 24, lat1 = 50;
  const k = Math.cos((37 * Math.PI) / 180);
  const sx = (cv.width - 120) / ((lon1 - lon0) * k), sy = (cv.height - 205) / (lat1 - lat0), s = Math.min(sx, sy);
  const ox = (cv.width - (lon1 - lon0) * k * s) / 2, oy = 175;
  const P = ([lo, la]) => [ox + (lo - lon0) * k * s, oy + (lat1 - la) * s];
  g.beginPath(); US.forEach((p, i) => { const [x, y] = P(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
  g.fillStyle = '#1c292d'; g.fill(); g.strokeStyle = 'rgba(140, 190, 200, .6)'; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke();
  DOTS.forEach((d, i) => {
    const [x, y] = P(d);
    const ph = (t * 0.45 + i * 0.37) % 1;
    g.fillStyle = 'rgba(217, 168, 91, .92)'; g.beginPath(); g.arc(x, y, 10, 0, Math.PI * 2); g.fill();
    g.strokeStyle = `rgba(217, 168, 91, ${0.5 * (1 - ph)})`; g.lineWidth = 5;
    g.beginPath(); g.arc(x, y, 10 + ph * 38, 0, Math.PI * 2); g.stroke();
  });
}
const TERM = ['> find sources', '  reading …', '  pages saved', '> compare', '  sources agree', '> summarise', '  writing …', '  done', '> next task'];
function drawTerm(g, cv, t) {
  screenFrame(g, cv, 'AI TERMINAL · DEMO');
  g.font = `600 140px ${MONO}`; g.textBaseline = 'top'; g.letterSpacing = '0px';
  const lineH = 168, maxLines = Math.floor((cv.height - 190) / lineH);
  const total = t * 0.9;
  const shown = Math.floor(total);
  const start = Math.max(0, shown - maxLines + 1);
  for (let i = start; i <= shown; i++) {
    const line = TERM[i % TERM.length];
    const isLast = i === shown;
    const txt = isLast ? line.slice(0, Math.floor((total - shown) * line.length * 1.6)) : line;
    g.fillStyle = line.startsWith('>') ? 'rgba(222, 194, 134, .95)' : 'rgba(170, 205, 192, .85)';
    g.fillText(txt, 52, 185 + (i - start) * lineH);
    if (isLast && Math.floor(t * 2) % 2 === 0) { g.fillStyle = 'rgba(222, 194, 134, .85)'; g.fillRect(52 + g.measureText(txt).width + 10, 195 + (i - start) * lineH, 70, 124); }
  }
}
// Weekly usage: only a reading that was pushed to /usage; "no reading" until one arrives.
const usage = { cv: null, tex: null, key: '' };
const fmtWhen = (iso) => new Date(iso).toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
function drawUsage(u) {
  const key = JSON.stringify(u || null);
  if (!usage.cv || key === usage.key) return;
  usage.key = key;
  const cv = usage.cv, c = cv.getContext('2d');
  c.fillStyle = '#101418'; c.fillRect(0, 0, cv.width, cv.height);
  c.textAlign = 'left'; c.textBaseline = 'top';
  c.fillStyle = 'rgba(190, 205, 210, .62)'; c.font = `800 64px ${FONT}`; c.letterSpacing = '8px';
  c.fillText('WEEKLY USAGE', 60, 54);
  c.letterSpacing = '0px';
  c.fillStyle = 'rgba(232, 226, 214, .86)'; c.font = `400 190px ${FONT}`;
  c.fillText(u ? `${Math.round(u.percentLeft)}% left` : 'no reading', 56, 170);
  c.fillStyle = 'rgba(190, 205, 210, .5)'; c.font = `400 56px ${FONT}`;
  c.fillText(u ? `Resets  ${fmtWhen(u.resetsAt)}` : 'Resets  —', 62, 410);
  c.fillStyle = 'rgba(190, 205, 210, .36)'; c.font = `400 44px ${FONT}`;
  c.fillText(u ? `${u.source} · read ${fmtWhen(u.at)}` : 'Nothing has reported usage yet', 62, cv.height - 92);
  usage.tex.needsUpdate = true;
}
function usageBoard(x, yTop, w, h) {
  const { g, cy } = wallPanel(x, yTop, w, h, SCREEN_TILT);
  const cv = document.createElement('canvas'); cv.width = 1536; cv.height = Math.round((1536 * h) / w);
  usage.cv = cv; usage.tex = canvasTex(cv);
  drawUsage(latest.usage);
  const m = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({ map: usage.tex, toneMapped: false, color: 0xe6e6e6 }));
  m.scale.set(w, h, 1); m.position.set(0, cy, 0.001); g.add(m);
}

// ---------------------------------------------------------------- server racks
const leds = [];
const LED_OFF = new THREE.MeshBasicMaterial({ color: col('#1a211d') });
const LED_G = new THREE.MeshBasicMaterial({ color: col('#4c9f72') });
const LED_A = new THREE.MeshBasicMaterial({ color: col('#bf9244') });
function rack(x, z) {
  box(office, 0.72, 2.0, 0.9, '#1c1e22', x, 1.0, z);
  box(office, 0.62, 1.86, 0.02, '#131416', x, 1.0, z + 0.451);
  shadow(office, 1.1, 1.3, x, z);
  for (let u = 0; u < 9; u++) {
    const y = 0.22 + u * 0.19;
    box(office, 0.56, 0.12, 0.01, '#24262a', x, y, z + 0.462);
    for (let k = 0; k < 3; k++) {
      const m = new THREE.Mesh(PLANE, LED_OFF); m.scale.set(0.035, 0.025, 1);
      m.position.set(x + 0.17 + k * 0.05, y, z + 0.469); office.add(m);
      const seed = Math.sin((x * 12.9898 + u * 78.233 + k * 37.719) * 43758.5453);
      const r = seed - Math.floor(seed);
      leds.push({ m, period: 0.6 + r * 2.4, phase: r * 7, duty: 0.35 + r * 0.5, on: k === 2 && u % 3 === 0 ? LED_A : LED_G });
    }
  }
}

// ---------------------------------------------------------------- build rooms
const locs = { desk: {}, seat: {}, coffee: [] };
let lead = null;
const spread = (z, n, i) => z.x0 + 1.3 + ((i + 0.5) * (z.w - 2.6)) / n;
for (const z of Object.values(zones)) {
  const members = TEAM.filter((b) => b.zone === z.key);
  const back = z.row === 0;   // only the back row has the wall behind it
  if (z.kind === 'office') {
    lead = z;
    const hl = members[0];
    const sx = Math.min(z.cx + 1.4, z.doorX - 2.2), sz = z.laneZ - 1.54;
    const st = station(z, sx, sz, 0, hl ? hl.id : 'lead', { laptop: true, lampSide: -1, noMug: true });
    box(office, 0.5, 0.06, 0.36, '#2d2a26', st.deskX + 0.5, DESK_TOP + 0.03, st.deskZ - 0.1);   // in-tray
    z.tray = { x: st.deskX + 0.5, y: DESK_TOP + 0.07, z: st.deskZ - 0.1 };
    if (hl) locs.desk[hl.id] = { x: st.x, z: st.z, face: 0, row: 0, sit: true, work: true, via: stationVia(z, st) };
    const hx = st.deskX + 1.25;
    locs.handoff = { x: hx, z: st.deskZ, face: -Math.PI / 2, row: 0, sit: false,
      via: [[z.doorX, aisleZ[0]], [z.doorX, z.laneZ], [hx, z.laneZ], [hx, st.deskZ]] };
    usageBoard(z.x0 + 2.6, 2.75, 3.0, 1.55);
    cityWindow(Math.min(st.x + 0.2, z.x1 - 2.2), 0, 1.15, 3.0, 1.5, 'back');
    plant(z.x0 + 0.6, z.z0 + 0.6, 1.05);
    plant(z.x1 - 0.6, z.z0 + 0.6, 0.9);
    // small meeting table under the usage board
    const mx = z.x0 + 2.6, mz = Math.min(z.laneZ - 1.2, st.z + 0.2);
    if (mx + 1.2 < st.deskX - 1.4) {
      cyl(office, 0.55, 0.05, '#56493a', mx, 0.72, mz, 24); cyl(office, 0.06, 0.7, '#2e2924', mx, 0.36, mz, 10); shadow(office, 1.6, 1.6, mx, mz);
      for (const a of [0.4, Math.PI - 0.4, -Math.PI / 2]) { cyl(office, 0.2, 0.05, '#48413b', mx + Math.cos(a) * 0.85, 0.46, mz - Math.sin(a) * 0.85, 16); cyl(office, 0.035, 0.44, '#2e2924', mx + Math.cos(a) * 0.85, 0.22, mz - Math.sin(a) * 0.85, 8); }
    }
    // glass walls: front (with a door gap) and the side facing the office floor
    const glass = new THREE.MeshLambertMaterial({ color: col('#9fb8c6'), transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide });
    const frame = '#3f4448', GH = 2.1;
    const pane = (x0, x1) => { const m = new THREE.Mesh(PLANE, glass); m.scale.set(x1 - x0, GH, 1); m.position.set((x0 + x1) / 2, GH / 2, z.z1); m.renderOrder = 3; office.add(m); };
    pane(z.x0 + 0.05, z.doorX - 0.55); pane(z.doorX + 0.55, z.x1);
    const side = new THREE.Mesh(PLANE, glass); side.scale.set(z.d, GH, 1); side.rotation.y = Math.PI / 2; side.position.set(z.x1, GH / 2, (z.z0 + z.z1) / 2); side.renderOrder = 3; office.add(side);
    box(office, z.w, 0.06, 0.07, frame, z.cx, GH, z.z1);
    box(office, 0.07, 0.06, z.d, frame, z.x1, GH, (z.z0 + z.z1) / 2);
    for (let x = z.x0 + 1.8; x < z.doorX - 0.9; x += 1.8) box(office, 0.04, GH, 0.05, frame, x, GH / 2, z.z1);
    for (const x of [z.doorX - 0.55, z.doorX + 0.55, z.x1]) box(office, 0.06, GH, 0.07, frame, x, GH / 2, z.z1);
    for (let zz = z.z0 + 1.65; zz < z.z1 - 0.5; zz += 1.65) box(office, 0.05, GH, 0.04, frame, z.x1, GH / 2, zz);
    box(office, z.w, 0.04, 0.06, frame, z.cx, 0.02, z.z1);
    continue;
  }
  if (z.kind === 'lounge') {
    // Two staggered rows of two-seat sofas, all facing the camera, so name tags never stack.
    const gz = z.z1 - 2.45;                    // front-row seat line is gz + 0.28
    const step = Math.min(3.6, (z.w - 2.6) / 4.6);
    const backC = [-1.5, -0.5, 0.5, 1.5].map((k) => z.cx + k * step);
    const frontC = [-2, -1, 1, 2].map((k) => z.cx + k * step);
    box(office, Math.min(z.w - 1.2, step * 5.4), 0.012, 3.4, '#2a241e', z.cx, 0.02, gz - 0.8);   // rug, behind the lettering
    const so = NARROW ? 0.62 : 0.78, sw = so * 2 + 1.16;
    const sofa = (cx, sz) => {
      box(office, sw, 0.42, 0.95, '#48413b', cx, 0.21, sz - 0.16);
      box(office, sw, 0.5, 0.25, '#3f3934', cx, 0.62, sz - 0.51);
      for (const sx of [-1, 1]) box(office, 0.22, 0.6, 1.0, '#3f3934', cx + sx * sw / 2, 0.3, sz - 0.18);
      shadow(office, sw + 0.6, 1.6, cx, sz - 0.2);
    };
    const entry = (x) => z.lanes.reduce((b, l) => (Math.abs(l - x) < Math.abs(b - x) ? l : b), z.lanes[0]);
    const backSeats = [], frontSeats = [];
    backC.forEach((c) => {
      sofa(c, gz - 1.62);
      for (const sx of [-so, so]) { const lx = entry(c); backSeats.push({ x: c + sx, z: gz - 1.62, face: 0, row: z.row, sit: true,
        via: [[lx, aisleZ[z.row]], [lx, z.laneZ], [c, z.laneZ], [c, gz - 0.82], [c + sx, gz - 0.82], [c + sx, gz - 1.62]] }); }
    });
    frontC.forEach((c) => {
      sofa(c, gz + 0.28);
      for (const sx of [-so, so]) { const lx = entry(c); frontSeats.push({ x: c + sx, z: gz + 0.28, face: 0, row: z.row, sit: true,
        via: [[lx, aisleZ[z.row]], [lx, z.laneZ], [c + sx, z.laneZ], [c + sx, gz + 0.28]] }); }
    });
    [-1, 0, 1].forEach((k) => { const tx = z.cx + k * step; box(office, 0.7, 0.42, 0.55, '#3a3129', tx, 0.21, gz - 1.75); box(office, 0.74, 0.04, 0.58, '#56493a', tx, 0.44, gz - 1.75); shadow(office, 1.0, 0.9, tx, gz - 1.75); });
    box(office, 1.6, 0.06, 0.8, '#56493a', z.cx, 0.4, gz + 0.15); box(office, 1.45, 0.36, 0.65, '#3a3129', z.cx, 0.19, gz + 0.15); shadow(office, 2.1, 1.2, z.cx, gz + 0.15);
    cyl(office, 0.06, 0.12, '#b9b2a6', z.cx - 0.35, 0.49, gz + 0.2, 12); box(office, 0.34, 0.04, 0.24, '#7d6b55', z.cx + 0.3, 0.45, gz + 0.1);
    const lampX = Math.min(step * 2.5, z.w / 2 - 1.0);
    floorLamp(z.cx - lampX, gz - 1.9); floorLamp(z.cx + lampX, gz - 1.9);
    plant(z.x1 - 0.55, z.z0 + 0.5, 1.1); plant(z.x0 + 0.55, z.z0 + 0.5, 1.0);
    // Each sofa pairs a long and a short tag name, so neighbouring tags never touch.
    const tagLen = (b) => (b.short || b.name).length;
    const byLen = TEAM.map((b, i) => [b, i]).sort((a, b) => tagLen(b[0]) - tagLen(a[0]) || a[1] - b[1]).map(([b]) => b);
    const sofas = [];
    for (let k = 0; k < 4; k++) sofas.push(backSeats.slice(2 * k, 2 * k + 2), frontSeats.slice(2 * k, 2 * k + 2));
    const all = sofas.flat();
    let s = 0;
    for (let i = 0, j = byLen.length - 1; i <= j; i++, j--, s++) {
      const pair = i === j ? [byLen[i]] : [byLen[i], byLen[j]];
      pair.forEach((b, k) => { locs.seat[b.id] = (sofas[s] || [])[k] || all[(s * 2 + k) % all.length]; });
    }
    // Agents the server layout doesn't know yet get one desk at the lounge's free end.
    // (More than one unassigned agent: the others work from their sofa.)
    const un = TEAM.find((b) => b.zone === 'unassigned');
    if (un) {
      const st = station(z, z.x1 - (WIDE ? 1.7 : 1.6), WIDE ? z.laneZ - 1.54 : gz - 1.62, 0, un.id, { laptop: true, lampSide: -1 });
      locs.desk[un.id] = { x: st.x, z: st.z, face: 0, row: z.row, sit: true, work: true, via: stationVia(z, st) };
    }
    continue;
  }
  if (z.kind === 'servers') {
    const n = z.w > 4.6 ? 3 : 2;
    const rz = z.band[0] - 1.4;
    for (let i = 0; i < n; i++) rack(z.cx + (i - (n - 1) / 2) * 0.95, rz);
    glow(office, 3.4, z.cx, 0.018, rz + 1.0, 0.18, true);
    continue;
  }
  if (z.kind === 'break') {
    const cz = z.z0 + 0.45;
    const kx = z.x0 + Math.min(1.75, z.w * 0.22);
    box(office, 2.6, 0.9, 0.6, '#3a3631', kx, 0.45, cz);
    box(office, 2.64, 0.05, 0.64, '#57514a', kx, 0.92, cz);
    box(office, 0.36, 0.42, 0.34, '#1f1f22', kx - 0.55, 1.15, cz);
    box(office, 0.12, 0.04, 0.08, '#c99a45', kx - 0.55, 1.22, cz + 0.17);
    cyl(office, 0.05, 0.1, '#b9b2a6', kx - 0.15, 1.0, cz + 0.05, 12);
    cyl(office, 0.05, 0.1, '#8a5a4a', kx, 1.0, cz + 0.12, 12);
    shadow(office, 3.0, 1.0, kx, cz);
    box(office, 0.8, 1.55, 0.7, '#77736c', kx + 1.9, 0.775, cz + 0.05);
    box(office, 0.04, 0.4, 0.04, '#5d5a56', kx + 2.2, 1.05, cz + 0.42);
    shadow(office, 1.1, 1.0, kx + 1.9, cz + 0.05);
    const tx = z.x1 - 2.1, tz = (z.band[0] + z.z0 + 1.0) / 2;
    cyl(office, 0.6, 0.05, '#56493a', tx, 0.72, tz, 24); cyl(office, 0.06, 0.7, '#2e2924', tx, 0.36, tz, 10);
    for (const sx of [-0.95, 0.95]) { cyl(office, 0.22, 0.05, '#48413b', tx + sx, 0.46, tz, 16); cyl(office, 0.04, 0.44, '#2e2924', tx + sx, 0.22, tz, 8); }
    shadow(office, 2.6, 1.6, tx, tz);
    // pendant light over the table
    cyl(office, 0.012, 0.9, '#2a2826', tx, 2.55, tz, 6);
    const pend = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.26, 0.2, 20), LAMP_ON); pend.position.set(tx, 2.05, tz); office.add(pend);
    glow(office, 1.6, tx, 0.752, tz, 0.4); glow(office, 4.0, tx, 0.018, tz, 0.2);
    cyl(office, 0.18, 1.0, '#7d8588', z.x1 - 0.5, 0.5, z.z0 + 0.45, 16);
    plant(z.x1 - 0.5, z.band[0] - 0.55, 0.85);
    if (back) cityWindow(Math.min(z.cx + 1.2, z.x1 - 2.2), 0, 1.4, 3.0, 1.3, 'back');
    const entry = z.lanes[0];
    locs.coffee = [0, 1].map((i) => { const x = kx - 0.6 + i * 0.85; return { x, z: cz + 0.78, face: Math.PI, row: z.row, sit: false,
      via: [[entry, aisleZ[z.row]], [entry, z.laneZ], [x, z.laneZ], [x, cz + 0.78]] }; });
    continue;
  }
  // department rooms: the seating style is chosen per room
  const n = Math.max(1, members.length);
  let seat = z.seat;
  const gap = (z.w - 2.6) / n;
  if (seat === 'side' && gap < 2.6) seat = 'back';
  if (seat === 'facing' && gap < 2.2) seat = 'back';
  const seatAt = (b, x, zz, face, opt) => {
    const st = station(z, x, zz, face, b.id, opt);
    locs.desk[b.id] = { x: st.x, z: st.z, face, row: z.row, sit: true, work: true, via: stationVia(z, st) };
  };
  if (seat === 'pair') {
    // desks back to back, the two bots face each other side-on
    const pairs = Math.ceil(n / 2);
    members.forEach((b, i) => {
      const p = Math.floor(i / 2), cx = z.x0 + ((p + 0.5) * z.w) / pairs;
      const left = i % 2 === 0;
      seatAt(b, cx + (left ? -1.13 : 1.13), z.laneZ - 1.25, left ? Math.PI / 2 : -Math.PI / 2, {});
    });
  } else if (seat === 'facing') {
    members.forEach((b, i) => seatAt(b, spread(z, n, i), z.laneZ - 1.54, 0, { laptop: true }));
  } else if (seat === 'side') {
    members.forEach((b, i) => seatAt(b, spread(z, n, i) + 0.35, z.laneZ - 1.25, -Math.PI / 2, {}));
  } else {
    members.forEach((b, i) => seatAt(b, spread(z, n, i) + 0.26, z.laneZ - 0.75, Math.PI, {}));
  }
  // back-strip props and decor (behind the desks, never on the lettering)
  const by = z.z0 + 0.45;
  ({
    eng: () => { board(z.cx, by, 1.8, 1.0, [['#6fa8c2', 0.15, 0.15, 0.5, 0.06], ['#6fa8c2', 0.15, 0.3, 0.8, 0.06], ['#d97a5b', 0.15, 0.45, 0.4, 0.06]]); plant(z.x0 + 0.6, by + 0.05, 0.95); },
    revqa: () => { box(office, 0.75, 0.75, 0.6, '#2a2d31', z.x0 + 1.4, 0.375, by); cyl(office, 0.1, 0.03, '#8d8a84', z.x0 + 1.4, 0.45, by + 0.31, 16).rotation.x = Math.PI / 2; shadow(office, 1.1, 1.0, z.x0 + 1.4, by);
      board(z.cx + 0.6, by, 1.6, 0.9, [['#5fae7a', 0.12, 0.12, 0.08, 0.08], ['#5fae7a', 0.12, 0.32, 0.08, 0.08], ['#dd6b5f', 0.12, 0.52, 0.08, 0.08], ['#8f8a80', 0.28, 0.12, 0.9, 0.06], ['#8f8a80', 0.28, 0.32, 0.7, 0.06], ['#8f8a80', 0.28, 0.52, 0.8, 0.06]]);
      plant(z.x1 - 0.6, by + 0.05, 0.9); },
    design: () => { board(z.cx - 1.4, by, 1.6, 1.0, [['#d97a5b', 0.12, 0.12, 0.32, 0.32], ['#6fa8c2', 0.52, 0.12, 0.32, 0.32], ['#e2c46a', 0.12, 0.52, 0.32, 0.32], ['#8f7bd0', 0.52, 0.52, 0.32, 0.32]]);
      box(office, 1.6, 0.9, 0.6, '#3a4040', z.cx + 1.3, 0.45, by); ['#7fc9b0', '#d9a85b', '#a98fd6'].forEach((c, i) => cyl(office, 0.08, 0.26, c, z.cx + 0.85 + i * 0.45, 1.03, by, 14)); shadow(office, 2.0, 1.0, z.cx + 1.3, by);
      plant(z.x1 - 0.6, by + 0.05, 1.0); },
    personal: () => { cyl(office, 0.05, 0.6, '#3a3129', z.x1 - 1.2, 0.3, by + 0.1, 10); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.34, 28, 18), mat('#3b6f86')); gl.position.set(z.x1 - 1.2, 0.95, by + 0.1); office.add(gl); shadow(office, 0.9, 0.9, z.x1 - 1.2, by + 0.1);
      board(z.x0 + 2.0, by, 1.3, 0.9, [['#d9c9a8', 0.1, 0.1, 1.1, 0.12], ['#8a6a5a', 0.1, 0.3, 0.3, 0.2], ['#8a6a5a', 0.5, 0.3, 0.3, 0.2], ['#8a6a5a', 0.1, 0.56, 0.3, 0.2]]); },
    messaging: () => { plant(z.x0 + 0.6, by + 0.05, 1.0); plant(z.x1 - 0.6, by + 0.05, 1.0); board(z.cx, by, 2.0, 0.8, [['#5fae7a', 0.12, 0.12, 0.5, 0.14], ['#6fa8c2', 0.7, 0.3, 0.5, 0.14], ['#d77aa8', 0.12, 0.5, 0.5, 0.14], ['#5fae7a', 0.7, 0.12, 0.3, 0.1]]); },
    research: () => {
      const sw = Math.min(4.2, (z.w - 1.0) / 3 - 0.2), sh = sw * 0.56;
      [drawChart, drawMap, drawTerm].forEach((fn, i) => screen(z.cx + (i - 1) * (sw + 0.22), 2.88, sw, sh, fn));
      plant(z.x1 - 0.55, z.z0 + 1.9, 1.0);
      box(office, 1.4, 0.06, 0.6, '#4a3f33', z.x0 + 1.3, 0.72, z.z0 + 2.1); box(office, 1.3, 0.68, 0.5, '#2e2924', z.x0 + 1.3, 0.34, z.z0 + 2.1);
      shadow(office, 1.7, 0.9, z.x0 + 1.3, z.z0 + 2.1);
      box(office, 0.3, 0.05, 0.22, '#7d5a3c', z.x0 + 1.1, 0.77, z.z0 + 2.05); box(office, 0.26, 0.04, 0.2, '#5b6e7a', z.x0 + 1.45, 0.77, z.z0 + 2.2);
    },
  }[z.key] || (() => {}))();
}
// windows on the left wall, one per row: city lights outside
rows.forEach((r) => { const d = r.z1 - r.z0; cityWindow(0, (r.z0 + r.z1) / 2, 1.05, Math.min(3.4, d - 1.6), 1.5, 'left'); });
plant(FX1 - 0.55, FZ1 - 0.6, 1.1);
plant(FX0 + 0.6, FZ1 - 0.6, 1.1);

// ---------------------------------------------------------------- bots
const tagLayer = document.getElementById('tags');
const botMeshes = [];
const HEAD_TOP = 1.03;
function makeBot(def) {
  const base = col(def.color);
  const m = new THREE.MeshLambertMaterial({ color: base });
  const mLeg = new THREE.MeshLambertMaterial({ color: base.clone().multiplyScalar(0.78) });
  const root = new THREE.Group(); root.userData.id = def.id; scene.add(root);
  const pelvis = new THREE.Group(); root.add(pelvis);
  const own = (mesh) => { mesh.userData.botId = def.id; botMeshes.push(mesh); return mesh; };
  const legs = [-1, 1].map((s) => {
    const hip = new THREE.Group(); hip.position.set(s * 0.12, 0, 0); pelvis.add(hip);
    own(box(hip, 0.19, 0.38, 0.21, mLeg, 0, -0.19, 0));
    const knee = new THREE.Group(); knee.position.set(0, -0.37, 0); hip.add(knee);
    own(box(knee, 0.19, 0.35, 0.21, mLeg, 0, -0.175, 0));
    box(knee, 0.2, 0.06, 0.27, '#24211d', 0, -0.34, 0.03);
    return { hip, knee };
  });
  own(box(pelvis, 0.5, 0.6, 0.3, m, 0, 0.3, 0));
  own(box(pelvis, 0.42, 0.4, 0.4, m, 0, 0.82, 0));
  for (const s of [-1, 1]) box(pelvis, 0.06, 0.07, 0.02, '#1c1a18', s * 0.095, 0.85, 0.205);
  const arms = [-1, 1].map((s) => {
    const sh = new THREE.Group(); sh.position.set(s * 0.32, 0.56, 0); pelvis.add(sh);
    own(box(sh, 0.14, 0.52, 0.16, m, 0, -0.25, 0));
    const hand = new THREE.Group(); hand.position.set(0, -0.52, 0.02); sh.add(hand);
    return { sh, hand };
  });
  shadow(root, 0.85, 0.85, 0, 0, 0.022);
  const bot = { def, root, pelvis, legs, arms, pose: 'sit', phase: 0, queue: [], cur: null, loc: null, hat: 0, hairTop: 0, acc: {}, carry: null, status: null, text: '', at: null };
  bot.hairTop = buildHat(bot);
  bot.hat = Math.max(bot.hat, bot.hairTop);
  buildAccessory(bot);
  // tag: a name when idle, a small status icon when busy; full details on hover or tap
  const el = document.createElement('div');
  el.className = 'tag';
  el.innerHTML = '<span class="ico"></span><span class="short"></span><span class="more"><span class="full"></span><span class="stat"></span><span class="txt"></span><span class="dept"></span></span>';
  el.querySelector('.short').textContent = NARROW ? def.initials : def.short;
  el.querySelector('.full').textContent = def.name;
  el.querySelector('.dept').textContent = def.department || '';
  el.dataset.id = def.id;
  tagLayer.appendChild(el);
  bot.tag = { el, w: 0, h: 0, x: NaN, y: NaN, open: false, pinned: false };
  el.addEventListener('mouseenter', () => setOpen(bot, true));
  el.addEventListener('mouseleave', () => { if (!bot.tag.pinned) setOpen(bot, false); });
  el.addEventListener('click', (e) => { e.stopPropagation(); togglePin(bot); });
  return bot;
}

// Hats and hairstyles. Returns the height they add above the head.
function buildHat(bot) {
  const P = bot.pelvis, T = HEAD_TOP;
  const H = (w, h, d, c, x, y, z) => box(P, w, h, d, c, x, y, z);
  switch (bot.def.hat) {
    case 'flattop': { const c = '#3b3835'; H(0.44, 0.12, 0.44, c, 0, T + 0.06, 0); H(0.44, 0.22, 0.05, c, 0, T - 0.1, -0.215); return 0.12; }
    case 'beanie': { const c = '#2f3a4a'; H(0.46, 0.16, 0.46, c, 0, T + 0.06, 0); H(0.47, 0.05, 0.47, '#45526a', 0, T - 0.01, 0); const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 1), mat('#d9d2c4')); p.position.set(0, T + 0.19, 0); P.add(p); return 0.24; }
    case 'bucket': { const c = '#8c8062'; cyl(P, 0.24, 0.14, c, 0, T + 0.07, 0, 20); cyl(P, 0.34, 0.025, '#7a6f54', 0, T + 0.005, 0, 24); return 0.15; }
    case 'sidepart': { const c = '#4a3222'; H(0.44, 0.09, 0.44, c, 0, T + 0.045, 0); H(0.2, 0.08, 0.44, c, 0.11, T + 0.12, 0); H(0.44, 0.22, 0.05, c, 0, T - 0.1, -0.215); return 0.16; }
    case 'cap': { const c = '#252a38'; H(0.45, 0.13, 0.45, c, 0, T + 0.065, 0); H(0.38, 0.03, 0.16, '#1b1e28', 0, T + 0.01, 0.28); H(0.07, 0.07, 0.01, '#c8a24a', 0, T + 0.07, 0.226); return 0.14; }
    case 'ponytail': { const c = '#2a1f18'; H(0.44, 0.08, 0.44, c, 0, T + 0.04, 0); H(0.44, 0.26, 0.05, c, 0, T - 0.1, -0.215); const t = H(0.11, 0.32, 0.11, c, 0, T - 0.12, -0.3); t.rotation.x = 0.35; H(0.13, 0.05, 0.13, '#c84a4a', 0, T + 0.01, -0.27); return 0.09; }
    case 'bob': { const c = '#1f1a17'; H(0.46, 0.09, 0.46, c, 0, T + 0.045, 0); for (const s of [-1, 1]) H(0.05, 0.3, 0.46, c, s * 0.235, T - 0.12, -0.005); H(0.46, 0.3, 0.05, c, 0, T - 0.12, -0.235); return 0.09; }
    case 'beard': { const c = '#5c3d24'; H(0.4, 0.13, 0.06, c, 0, 0.69, 0.215); for (const s of [-1, 1]) H(0.05, 0.2, 0.18, c, s * 0.215, 0.73, 0.13); H(0.16, 0.035, 0.03, c, 0, 0.775, 0.215); return 0; }
    case 'deerstalker': { const c = '#6f5b3e'; H(0.44, 0.14, 0.44, c, 0, T + 0.07, 0); for (const s of [-1, 1]) H(0.26, 0.03, 0.12, c, 0, T + 0.01, s * 0.27); for (const s of [-1, 1]) H(0.04, 0.16, 0.18, c, s * 0.23, T - 0.06, 0); H(0.06, 0.04, 0.06, '#5a4932', 0, T + 0.16, 0); return 0.18; }
    case 'bun': { const c = '#6b4a2e'; H(0.44, 0.08, 0.44, c, 0, T + 0.04, 0); H(0.44, 0.22, 0.05, c, 0, T - 0.09, -0.215); H(0.18, 0.15, 0.18, c, 0, T + 0.15, -0.04); return 0.23; }
    case 'wild': { const c = '#e9e6df'; [[-0.2, 0.05, 0.05, 0.4], [0.2, 0.05, 0.05, -0.4], [-0.12, 0.12, -0.05, 0.25], [0.12, 0.12, -0.05, -0.25], [0, 0.14, -0.1, 0], [-0.22, -0.05, -0.12, 0.6], [0.22, -0.05, -0.12, -0.6]].forEach(([x, y, z, r]) => { const b = H(0.14, 0.14, 0.18, c, x, T + y, z); b.rotation.z = r; }); return 0.2; }
    case 'topknot': { const c = '#1c1815'; H(0.44, 0.07, 0.44, c, 0, T + 0.035, 0); H(0.44, 0.2, 0.05, c, 0, T - 0.08, -0.215); cyl(P, 0.075, 0.16, c, 0, T + 0.15, 0, 14); cyl(P, 0.08, 0.03, '#c8a24a', 0, T + 0.09, 0, 14); return 0.23; }
    case 'mohawk': { const c = '#1c1815'; H(0.09, 0.2, 0.42, c, 0, T + 0.1, -0.01); H(0.44, 0.03, 0.44, '#2a2522', 0, T + 0.01, 0); return 0.2; }
    case 'afro': { const c = '#2b211b'; H(0.56, 0.32, 0.54, c, 0, T + 0.05, -0.04); return 0.21; }
    case 'aviator': { const c = '#5b3b25'; H(0.46, 0.14, 0.46, c, 0, T + 0.05, 0); for (const s of [-1, 1]) H(0.05, 0.22, 0.2, c, s * 0.235, T - 0.1, -0.01); H(0.46, 0.04, 0.03, '#2a2826', 0, T + 0.0, 0.225); for (const s of [-1, 1]) { const l = cyl(P, 0.06, 0.04, '#9fd0d8', s * 0.09, T + 0.0, 0.245, 14); l.rotation.x = Math.PI / 2; } return 0.12; }
    case 'panama': { cyl(P, 0.2, 0.13, '#d6c595', 0, T + 0.065, 0, 20); cyl(P, 0.205, 0.04, '#3a2c20', 0, T + 0.03, 0, 20); cyl(P, 0.38, 0.02, '#cdbb88', 0, T + 0.005, 0, 28); return 0.15; }
    default: return 0;
  }
}

function buildAccessory(bot) {
  const { def, pelvis, arms } = bot;
  const headY = 0.82, top = HEAD_TOP + bot.hairTop;
  const L = arms[0].hand, Rh = arms[1].hand;
  const dark = '#2a2928';
  switch (def.accessory) {
    case 'headset': {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.025, 8, 24, Math.PI), mat(dark));
      band.position.set(0, headY + 0.02, 0); band.scale.set(1, 1.18, 1); pelvis.add(band);
      for (const s of [-1, 1]) box(pelvis, 0.06, 0.14, 0.12, dark, s * 0.235, headY, 0);
      box(pelvis, 0.03, 0.03, 0.2, dark, -0.23, headY - 0.07, 0.1);
      break;
    }
    case 'beret': {
      const b = cyl(pelvis, 0.26, 0.08, '#262833', 0.02, top + 0.03, 0, 20); b.rotation.z = 0.18;
      cyl(pelvis, 0.02, 0.05, '#262833', 0.03, top + 0.09, 0, 8);
      bot.hat = Math.max(bot.hat, bot.hairTop + 0.12); break;
    }
    case 'hardhat': {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.235, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e9c13d'));
      d.position.set(0, top - 0.02, 0); pelvis.add(d);
      cyl(pelvis, 0.29, 0.03, '#e9c13d', 0, top - 0.01, 0.03, 20);
      bot.hat = Math.max(bot.hat, bot.hairTop + 0.22); break;
    }
    case 'goggles': {
      box(pelvis, 0.44, 0.07, 0.44, '#33302c', 0, headY + 0.07, 0);
      for (const s of [-1, 1]) { const l = cyl(pelvis, 0.07, 0.05, '#9fd0d8', s * 0.1, headY + 0.07, 0.225, 16); l.rotation.x = Math.PI / 2; }
      break;
    }
    case 'laptop': {
      const lp = new THREE.Group(); box(lp, 0.34, 0.025, 0.24, '#b7b9bc', 0, 0, 0); box(lp, 0.34, 0.012, 0.24, '#7f8286', 0, 0.018, 0);
      lp.rotation.set(0, 0, Math.PI / 2); lp.position.set(0.05, 0.08, 0.04); L.add(lp);
      bot.acc.laptop = lp; break;
    }
    case 'bugnet': {
      const net = new THREE.Group(); Rh.add(net); net.position.set(0, 0.02, 0.06); net.rotation.x = -0.25;
      cyl(net, 0.018, 0.95, '#8a6a46', 0, 0.42, 0, 8);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.015, 8, 20), mat('#8d8a84')); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.92, 0); net.add(ring);
      const mesh = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 16, 1, true), new THREE.MeshLambertMaterial({ color: col('#d8d3c8'), transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
      mesh.position.set(0, 0.8, 0); mesh.rotation.x = Math.PI; net.add(mesh);
      break;
    }
    case 'pen': { const p = cyl(Rh, 0.022, 0.26, '#d23a35', 0, 0, 0.08, 10); p.rotation.x = Math.PI / 2.3; break; }
    case 'padlock': {
      box(pelvis, 0.13, 0.11, 0.03, '#c8a24a', 0.12, 0.42, 0.165);
      const sh = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 6, 14, Math.PI), mat('#a88a45')); sh.position.set(0.12, 0.475, 0.165); pelvis.add(sh);
      break;
    }
    case 'tablet': {
      box(L, 0.22, 0.3, 0.025, '#1c1d1f', 0, 0.04, 0.1);
      box(L, 0.18, 0.25, 0.006, '#d8d3c8', 0, 0.04, 0.115);
      for (let i = 0; i < 3; i++) box(L, 0.11, 0.012, 0.004, '#3aa56a', 0.02, 0.12 - i * 0.06, 0.12);
      break;
    }
    case 'magnifier': {
      const g = new THREE.Group(); Rh.add(g); g.position.set(0, 0, 0.06); g.rotation.x = -0.4;
      cyl(g, 0.02, 0.18, '#3a3129', 0, 0.07, 0, 8);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 8, 20), mat('#c8a24a')); ring.position.set(0, 0.25, 0); g.add(ring);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 20), new THREE.MeshLambertMaterial({ color: col('#b9dbe2'), transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })); lens.position.set(0, 0.25, 0); g.add(lens);
      break;
    }
    case 'notebook': box(L, 0.05, 0.26, 0.2, '#6b4a2c', 0.04, 0.02, 0.06); break;
    case 'planner': { box(L, 0.07, 0.3, 0.24, '#7a2e2e', 0.05, 0.02, 0.06); box(L, 0.075, 0.04, 0.25, '#c8a24a', 0.05, 0.02, 0.06); break; }
    case 'phone': box(Rh, 0.02, 0.15, 0.08, '#161718', 0, 0.02, 0.07); break;
    case 'chatbadge': {
      box(pelvis, 0.15, 0.1, 0.025, '#eeebe4', -0.12, 0.43, 0.165);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 3), mat('#eeebe4')); tail.position.set(-0.16, 0.36, 0.165); tail.rotation.z = Math.PI; pelvis.add(tail);
      box(pelvis, 0.03, 0.03, 0.01, '#3aa56a', -0.12, 0.43, 0.18);
      break;
    }
    case 'planebadge': {
      const sh = new THREE.Shape(); sh.moveTo(-0.08, -0.03); sh.lineTo(0.09, 0.05); sh.lineTo(-0.02, -0.06); sh.lineTo(-0.03, -0.01); sh.closePath();
      const pm = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshLambertMaterial({ color: col('#f2f0ea'), side: THREE.DoubleSide }));
      pm.position.set(-0.11, 0.43, 0.157); pelvis.add(pm);
      break;
    }
    case 'suitcase': {
      const sc = new THREE.Group(); box(sc, 0.14, 0.34, 0.42, '#9a6a3a', 0, -0.17, 0); box(sc, 0.03, 0.05, 0.14, '#3a2c20', 0, 0.02, 0);
      box(sc, 0.145, 0.03, 0.42, '#6e4a29', 0, -0.25, 0);
      bot.acc.suitcase = sc; L.add(sc); sc.position.set(-0.02, -0.02, 0); break;
    }
  }
}

// Poses. Idle bots never bob: sitting and standing poses are fully static.
const SIT_Y = 0.47, STAND_Y = 0.73;
function setPose(bot, pose) {
  bot.pose = pose;
  const sit = pose === 'sit' || pose === 'work';
  bot.pelvis.position.y = sit ? SIT_Y : STAND_Y;
  bot.legs.forEach(({ hip, knee }) => { hip.rotation.x = sit ? -Math.PI / 2 : 0; knee.rotation.x = sit ? Math.PI / 2 : 0; });
  const armX = pose === 'work' ? -1.05 : pose === 'carry' ? -1.2 : sit ? -0.35 : 0;
  bot.arms.forEach(({ sh }) => { sh.rotation.x = armX; sh.rotation.z = 0; });
  if (bot.acc.suitcase) {
    const sc = bot.acc.suitcase;
    if (sit) { bot.root.add(sc); sc.position.set(-0.5, 0.34, 0.1); sc.rotation.set(0, 0, 0); }
    else { bot.arms[0].hand.add(sc); sc.position.set(-0.02, -0.02, 0); sc.rotation.set(0, 0, 0); }
  }
  if (bot.acc.laptop) {
    const lp = bot.acc.laptop;
    if (sit) { bot.pelvis.add(lp); lp.rotation.set(0, 0, 0); lp.position.set(0, 0.035, 0.28); lp.visible = pose !== 'work'; }
    else { bot.arms[0].hand.add(lp); lp.rotation.set(0, 0, Math.PI / 2); lp.position.set(0.05, 0.08, 0.04); lp.visible = true; }
  }
  bot.tagY = (sit ? SIT_Y : STAND_Y) + HEAD_TOP + bot.hat + 0.2;
}
function walkAnim(bot, dt, speed) {
  bot.phase += dt * speed * 3.1;
  const s = Math.sin(bot.phase);
  bot.legs[0].hip.rotation.x = s * 0.5; bot.legs[1].hip.rotation.x = -s * 0.5;
  bot.legs[0].knee.rotation.x = Math.max(0, -s) * 0.5; bot.legs[1].knee.rotation.x = Math.max(0, s) * 0.5;
  if (bot.pose !== 'carry') { bot.arms[0].sh.rotation.x = -s * 0.4; bot.arms[1].sh.rotation.x = s * 0.4; }
}

const bots = TEAM.map(makeBot);
const botById = Object.fromEntries(bots.map((b) => [b.def.id, b]));
function setDesk(id, on) { const st = stations[id]; if (!st) return; st.screen.color.copy(on ? SCREEN_ON : SCREEN_OFF); st.lamp.set(on); }
function place(bot, loc) {
  bot.loc = loc;
  bot.root.position.set(loc.x, 0, loc.z);
  bot.root.rotation.y = loc.face;
  setPose(bot, loc.sit ? (loc.work ? 'work' : 'sit') : 'stand');
}

// ---------------------------------------------------------------- routes
function route(a, b) {
  const pts = [...a.via].reverse();
  if (a.row !== b.row) {
    const ax = a.via[0][0], bx = b.via[0][0];
    const cx = corrX.reduce((best, c) => (Math.abs(ax - c) + Math.abs(bx - c) < Math.abs(ax - best) + Math.abs(bx - best) ? c : best), corrX[0]);
    pts.push([cx, aisleZ[a.row]], [cx, aisleZ[b.row]]);
  }
  pts.push(...b.via);
  return pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1e-3);
}

// ---------------------------------------------------------------- status, panel, notices
const ICON = {
  idle: '',
  working: '<svg viewBox="0 0 16 16"><circle cx="3.6" cy="8" r="1.7"/><circle cx="8" cy="8" r="1.7"/><circle cx="12.4" cy="8" r="1.7"/></svg>',
  waiting: '<svg viewBox="0 0 16 16"><path d="M4 2h8v1.6c0 1.6-1.2 2.9-2.6 4.4 1.4 1.5 2.6 2.8 2.6 4.4V14H4v-1.6c0-1.6 1.2-2.9 2.6-4.4C5.2 6.5 4 5.2 4 3.6z"/></svg>',
  error: '<svg viewBox="0 0 16 16"><rect x="6.8" y="2.6" width="2.4" height="7.2" rx="1.2"/><circle cx="8" cy="12.6" r="1.4"/></svg>',
  done: '<svg viewBox="0 0 16 16"><path d="M2.6 8.4l1.7-1.7 2.4 2.4 5-5 1.7 1.7-6.7 6.7z"/></svg>',
};
const ST_TEXT = { idle: 'Idle', working: 'Working', waiting: 'Waiting on you', error: 'Error', done: 'Done' };
const plist = document.getElementById('plist');
const psum = document.getElementById('psum');
const toastBox = document.getElementById('toasts');
const toastEls = new Map();
bots.forEach((b) => {
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'prow';
  btn.innerHTML = '<span class="sw"></span><span class="pid"><span class="pname"></span><span class="pdept"></span><span class="pnote"></span></span><span class="pst"><span class="ico"></span><span class="ptxt"></span></span>';
  btn.querySelector('.sw').style.background = b.def.color;
  btn.querySelector('.pname').textContent = b.def.name;
  btn.querySelector('.pdept').textContent = b.def.department || '';
  btn.addEventListener('click', () => { focusBot(b); if (NARROW) setSheet(false); });
  li.appendChild(btn); plist.appendChild(li);
  b.row = btn;
});
// "3 min ago", from the server's clock so a wrong phone clock doesn't matter
function ago(iso) {
  if (!iso || !latest?.now) return '';
  const s = Math.max(0, (Date.parse(latest.now) - Date.parse(iso)) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
}
// The words shown with a status: the bot's own text (real) or nothing (demo).
function setNote(b, text, at) {
  b.text = text || ''; b.at = at || null;
  const demo = sim.running;
  const when = demo ? '' : ago(b.at);
  const label = b.status === 'idle' ? 'Idle' : ST_TEXT[b.status];
  b.tag.el.querySelector('.stat').textContent = demo ? (b.status === 'idle' ? 'Idle' : `${label} · demo`) : [label, when].filter(Boolean).join(' · ');
  b.tag.el.querySelector('.txt').textContent = demo ? '' : b.text;
  const note = b.row.querySelector('.pnote');
  note.textContent = demo ? '' : b.text;
  b.row.title = b.text ? `${b.def.name}: ${b.text}` : '';
  if (b.tag.open) { b.tag.w = 0; b.tag.x = NaN; }
}
function setStatus(b, s) {
  if (b.status === s) return;
  const prev = b.status; b.status = s;
  const el = b.tag.el;
  el.classList.toggle('st', s !== 'idle');
  const ico = el.querySelector('.ico'); ico.className = `ico ${s}`; ico.innerHTML = ICON[s];
  el.querySelector('.stat').textContent = s === 'idle' ? 'Idle' : sim.running ? `${ST_TEXT[s]} · demo` : ST_TEXT[s];
  b.tag.w = 0; b.tag.x = NaN;
  b.row.classList.remove('idle', 'working', 'waiting', 'error', 'done'); b.row.classList.add(s);
  const rico = b.row.querySelector('.ico'); rico.className = `ico ${s}`; rico.innerHTML = ICON[s];
  b.row.querySelector('.ptxt').textContent = s === 'idle' ? 'Idle' : ST_TEXT[s];
  if (s === 'waiting') showToast(b);
  if (prev === 'waiting') hideToast(b);
  updateSummary();
}
function updateSummary() {
  if (!bots.length) { psum.textContent = 'No team data yet'; return; }
  const n = { working: 0, waiting: 0, error: 0, done: 0, idle: 0 };
  bots.forEach((b) => { n[b.status || 'idle']++; });
  if (n.idle === bots.length) { psum.textContent = `${bots.length} bots · all idle`; return; }
  const parts = [];
  if (n.working) parts.push(`${n.working} working`);
  if (n.waiting) parts.push(`${n.waiting} waiting on you`);
  if (n.error) parts.push(`${n.error} error`);
  if (n.done) parts.push(`${n.done} done`);
  if (n.idle) parts.push(`${n.idle} idle`);
  psum.textContent = parts.join(' · ');
}
// A dismissed notice stays dismissed until that bot pushes a new waiting status.
const dismissed = new Map();
function showToast(b) {
  if (toastEls.has(b.def.id)) return;
  if (!sim.running && dismissed.get(b.def.id) === b.pendingAt) return;
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span class="ico waiting">${ICON.waiting}</span><span class="tmsg"><b></b> is waiting on you</span>${sim.running ? '<span class="demo">demo</span>' : ''}<button type="button" class="tx" aria-label="Dismiss">×</button>`;
  t.querySelector('b').textContent = b.def.name;
  t.addEventListener('click', (e) => {
    if (e.target.closest('.tx')) { if (!sim.running) dismissed.set(b.def.id, b.pendingAt); hideToast(b); return; }
    focusBot(b);
  });
  toastBox.appendChild(t); toastEls.set(b.def.id, t);
}
function hideToast(b) { const t = toastEls.get(b.def.id); if (t) t.remove(); toastEls.delete(b.def.id); }

// bottom sheet on phones: tap or drag the handle
const panel = document.getElementById('panel');
const handle = document.getElementById('phead');
function setSheet(open) { panel.classList.toggle('open', open); handle.setAttribute('aria-expanded', String(open)); panel.style.transform = ''; }
if (NARROW) {
  let drag = null;
  handle.addEventListener('pointerdown', (e) => { drag = { y: e.clientY, open: panel.classList.contains('open'), h: panel.offsetHeight, moved: false }; handle.setPointerCapture(e.pointerId); panel.style.transition = 'none'; });
  handle.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dy = e.clientY - drag.y; if (Math.abs(dy) > 4) drag.moved = true;
    const closedY = drag.h - handle.offsetHeight;
    const y = Math.min(closedY, Math.max(0, (drag.open ? 0 : closedY) + dy));
    panel.style.transform = `translateY(${y}px)`;
  });
  const end = (e) => {
    if (!drag) return;
    panel.style.transition = '';
    const dy = e.clientY - drag.y;
    setSheet(drag.moved ? (drag.open ? dy < 60 : dy < -60) : !drag.open);
    drag = null;
  };
  handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', end);
  handle.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSheet(!panel.classList.contains('open')); } });
} else handle.removeAttribute('role');

// ---------------------------------------------------------------- simulation (browser only, demo data)
const sim = { running: false, t: 0, events: [], next: 0, items: [] };
const SPEED = 3.2;
function task(bot, t) { bot.queue.push(t); }
function goTo(bot, loc, extra) { if (loc) task(bot, { type: 'go', loc, ...extra }); }
function buildSchedule() {
  const ev = [];
  const at = (t, id, f) => { if (botById[id]) ev.push({ t, id, f }); };
  // Demo events pick bots by their place in the team list, never by name.
  const all = [...bots.filter((b) => b.def.lead), ...bots.filter((b) => !b.def.lead)].map((b) => b.def.id);
  const crew = all.filter((id) => !botById[id].def.lead);
  const P = (k) => crew[k % Math.max(1, crew.length)];
  all.forEach((id, i) => at(0.3 + i * 0.35, id, (b) => { setStatus(b, 'working'); goTo(b, locs.desk[id]); }));
  const fn = (b, f) => task(b, { type: 'fn', f });
  const handoff = (id, t) => at(t, id, (b) => {
    fn(b, () => { setStatus(b, 'done'); const it = box(scene, 0.32, 0.05, 0.25, '#c8a24a', 0, 0, 0); b.root.add(it); it.position.set(0, 1.08, 0.34); b.carry = it; });
    goTo(b, locs.handoff, { carry: true });
    fn(b, () => { const it = b.carry; b.carry = null; scene.attach(it); const n = sim.items.length; it.position.set(lead.tray.x, lead.tray.y + n * 0.055, lead.tray.z); it.rotation.set(0, ((n % 3) - 1) * 0.12, 0); sim.items.push(it); });
    task(b, { type: 'wait', d: 0.8 });
    fn(b, () => setStatus(b, 'working'));
    goTo(b, locs.desk[id]);
  });
  const state = (id, t, s, dur) => { at(t, id, (b) => setStatus(b, s)); if (dur) at(t + dur, id, (b) => setStatus(b, 'working')); };
  const coffee = (id, t, k) => at(t, id, (b) => { fn(b, () => setStatus(b, 'idle')); goTo(b, locs.coffee[k]); task(b, { type: 'wait', d: 4 }); fn(b, () => setStatus(b, 'working')); goTo(b, locs.desk[id]); });
  if (crew.length) {
    handoff(P(6), 12); state(P(9), 14, 'waiting', 16); state(P(3), 16, 'error', 10); handoff(P(0), 19);
    state(P(4), 20, 'done', 9); coffee(P(5), 24, 0); coffee(P(12), 25, 1);
    handoff(P(8), 31); state(P(11), 33, 'waiting', 11); handoff(P(9), 40); coffee(P(7), 42, 0);
    state(P(1), 44, 'error', 6); handoff(P(14), 47); state(P(2), 49, 'done', 7); handoff(P(11), 52);
  }
  all.forEach((id, i) => at(62 + i * 0.35, id, (b) => { fn(b, () => setStatus(b, 'idle')); goTo(b, locs.seat[id]); }));
  ev.sort((a, b) => a.t - b.t);
  return ev;
}
const simLabel = document.getElementById('simlabel');
const simClock = document.getElementById('simclock');
const simBtn = document.getElementById('simbtn');
function startSim() {
  resetIdle();
  sim.running = true; sim.t = 0; sim.next = 0; sim.events = buildSchedule();
  bots.forEach((b) => setNote(b, '', b.at));
  simLabel.hidden = false; simBtn.textContent = 'Stop simulation'; simBtn.classList.add('on');
}
function stopSim() {
  sim.running = false;
  simLabel.hidden = true; simClock.textContent = ''; simBtn.textContent = 'Simulate Work'; simBtn.classList.remove('on');
  resetIdle();
  applyAll(true);     // back to the real statuses
}
function resetIdle() {
  sim.items.forEach((it) => it.removeFromParent()); sim.items = [];
  bots.forEach((b) => {
    if (b.carry) { b.carry.removeFromParent(); b.carry = null; }
    b.queue = []; b.cur = null;
    place(b, locs.seat[b.def.id]);
    setStatus(b, 'idle');
  });
  Object.keys(stations).forEach((id) => setDesk(id, false));
  toastEls.forEach((t) => t.remove()); toastEls.clear();
  refreshTags();
}
simBtn.addEventListener('click', () => (sim.running ? stopSim() : startSim()));

// ---------------------------------------------------------------- real statuses (from /state)
// working / waiting / error: at the desk. idle and done: on the lounge sofa. A bot that
// finishes at its desk first carries the handoff to the lead's in-tray.
const AT_DESK = new Set(['working', 'waiting', 'error']);
function realTarget(b, s) {
  const seat = locs.seat[b.def.id];
  if (!AT_DESK.has(s)) return seat;
  return locs.desk[b.def.id] || (b.sofaWork ||= { ...seat, work: true });
}
function finalLoc(b) {
  const goes = b.queue.filter((t) => t.type === 'go');
  if (goes.length) return goes[goes.length - 1].loc;
  return b.cur && b.cur.type === 'go' ? b.cur.loc : b.loc;
}
function applyStatus(b, st, instant) {
  const s = st.state;
  if (s !== b.status || st.at !== b.pendingAt) {
    b.pendingAt = st.at;
    const target = realTarget(b, s);
    if (instant) {
      if (b.carry) { b.carry.removeFromParent(); b.carry = null; }
      if (b.loc && b.loc.work) setDesk(b.def.id, false);
      b.queue = []; b.cur = null;
      place(b, target);
      if (target.work) setDesk(b.def.id, true);
    } else {
      const end = finalLoc(b);
      if (s === 'done' && b.status !== 'done' && end && end === locs.desk[b.def.id] && !b.def.lead && locs.handoff) {
        const fn = (f) => task(b, { type: 'fn', f });
        fn(() => { const it = box(scene, 0.32, 0.05, 0.25, '#c8a24a', 0, 0, 0); b.root.add(it); it.position.set(0, 1.08, 0.34); b.carry = it; });
        goTo(b, locs.handoff, { carry: true });
        fn(() => {
          const it = b.carry; b.carry = null;
          if (sim.items.length >= 8) { it.removeFromParent(); return; }
          scene.attach(it); const n = sim.items.length;
          it.position.set(lead.tray.x, lead.tray.y + n * 0.055, lead.tray.z); it.rotation.set(0, ((n % 3) - 1) * 0.12, 0); sim.items.push(it);
        });
        task(b, { type: 'wait', d: 0.8 });
        goTo(b, target);
      } else if (end !== target) goTo(b, target);
    }
    setStatus(b, s);
  }
  setNote(b, st.text, st.at);
}
function applyAll(instant) {
  bots.forEach((b) => applyStatus(b, latest.statuses[b.def.id] || { state: 'idle', text: '', at: null }, instant));
  updateSummary();
}
const hudSub = document.getElementById('hudsub');
const feedWarn = document.getElementById('feedwarn');
let lastOk = Date.now();
function setHud(ok) {
  if (ok) lastOk = Date.now();
  const t = new Date(lastOk).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  hudSub.textContent = ok ? `Live · updated ${t}` : `Offline · last update ${t}`;
  hudSub.classList.toggle('off', !ok);
  const f = latest.feed;
  feedWarn.hidden = !f || f.ok;
  if (f && !f.ok) feedWarn.textContent = `Status feed: ${f.warning}`;
  document.body.classList.toggle('feedwarn-on', !feedWarn.hidden);   // notices move below it
}
const teamKey = (t) => t.map((b) => `${b.id}|${b.name}|${b.department}|${JSON.stringify(b.color)}`).join(',');
const TEAM_KEY = teamKey(latest.team);
// Called by main.js after every poll: ok=false means the poll failed (keep the last state).
export function update(s, ok) {
  if (!ok) { setHud(false); return; }
  if (teamKey(s.team) !== TEAM_KEY && !sim.running) { location.reload(); return; }   // team changed: rebuild
  latest = s;
  drawUsage(s.usage);
  setHud(true);
  if (!sim.running) applyAll(false);
}
document.getElementById('logout').addEventListener('click', () => boot.hooks.logout());

function stepBot(bot, dt) {
  if (!bot.cur) {
    bot.cur = bot.queue.shift() || null;
    if (!bot.cur) return;
    const c = bot.cur;
    if (c.type === 'go') {
      if (bot.loc && bot.loc.work) setDesk(bot.def.id, false);
      c.pts = route(bot.loc, c.loc); c.i = 1;
      setPose(bot, c.carry ? 'carry' : 'stand');
    } else if (c.type === 'fn') { c.f(); bot.cur = null; return; }
  }
  const c = bot.cur;
  if (c.type === 'wait') { c.d -= dt; if (c.d <= 0) bot.cur = null; return; }
  if (c.type === 'go') {
    let left = dt * SPEED;
    while (left > 0 && c.i < c.pts.length) {
      const [tx, tz] = c.pts[c.i];
      const p = bot.root.position;
      const dx = tx - p.x, dz = tz - p.z, dist = Math.hypot(dx, dz);
      if (dist < 1e-4) { c.i++; continue; }
      const stepLen = Math.min(left, dist);
      p.x += (dx / dist) * stepLen; p.z += (dz / dist) * stepLen;
      bot.root.rotation.y = Math.atan2(dx, dz);
      left -= stepLen;
      if (stepLen >= dist - 1e-6) c.i++;
    }
    walkAnim(bot, dt, SPEED);
    if (c.i >= c.pts.length) {
      bot.loc = c.loc;
      bot.root.position.set(c.loc.x, 0, c.loc.z);
      bot.root.rotation.y = c.loc.face;
      setPose(bot, c.loc.sit ? (c.loc.work ? 'work' : 'sit') : c.carry ? 'carry' : 'stand');
      if (c.loc.work) setDesk(bot.def.id, true);
      bot.cur = null;
    }
  }
}
function stepSim(dt) {
  if (!sim.running) return;
  sim.t += dt;
  while (sim.next < sim.events.length && sim.events[sim.next].t <= sim.t) {
    const e = sim.events[sim.next++]; e.f(botById[e.id]);
  }
  bots.forEach((b) => stepBot(b, dt));
  const mins = Math.min(510, Math.round((sim.t / 72) * 510));       // demo clock 09:00 → 17:30
  simClock.textContent = `demo ${String(9 + Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  const done = sim.next >= sim.events.length && bots.every((b) => !b.cur && !b.queue.length);
  if (done) stopSim();
}

// ---------------------------------------------------------------- camera: fit, preset views, smooth moves
function screenRect() {
  if (NARROW) return { l: 8, r: 8, t: 66, b: 132 };
  return { l: 14, r: PANEL_W + 14, t: 58, b: 80 };
}
const fitCam = camera.clone();
function fitTo(bx, pitchDeg) {
  const w = innerWidth, h = innerHeight, Rc = screenRect();
  const L = -1 + (2 * Rc.l) / w, Rr = 1 - (2 * Rc.r) / w, T = 1 - (2 * Rc.t) / h, B = -1 + (2 * Rc.b) / h;
  const cxN = (L + Rr) / 2, cyN = (T + B) / 2;
  fitCam.aspect = w / h; fitCam.updateProjectionMatrix();
  const pitch = (pitchDeg * Math.PI) / 180;
  const dir = new THREE.Vector3(0, Math.sin(pitch), Math.cos(pitch));
  const corners = [];
  // tall things (walls) stand only at the back; the front edge needs room for bots and tags only
  for (const x of [bx.x0, bx.x1]) { for (const y of [0, bx.y1]) corners.push(new THREE.Vector3(x, y, bx.z0)); for (const y of [0, Math.min(bx.y1, 2.0)]) corners.push(new THREE.Vector3(x, y, bx.z1)); }
  const target = new THREE.Vector3((bx.x0 + bx.x1) / 2, 0, (bx.z0 + bx.z1) / 2);
  let d = 60;
  const v = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  for (let it = 0; it < 70; it++) {
    fitCam.position.copy(target).addScaledVector(dir, d); fitCam.lookAt(target); fitCam.updateMatrixWorld();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    corners.forEach((c) => { v.copy(c).project(fitCam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); });
    const halfH = d * Math.tan((fitCam.fov * Math.PI) / 360), halfW = halfH * fitCam.aspect;
    right.setFromMatrixColumn(fitCam.matrixWorld, 0); up.setFromMatrixColumn(fitCam.matrixWorld, 1);
    target.addScaledVector(right, ((x0 + x1) / 2 - cxN) * halfW * 0.9);
    target.addScaledVector(up, ((y0 + y1) / 2 - cyN) * halfH * 0.9);
    const k = Math.max((x1 - x0) / (Rr - L), (y1 - y0) / (T - B));
    d *= 1 + (k - 1) * 0.6;
  }
  return { target: target.clone(), dist: d, pos: target.clone().addScaledVector(dir, d) };
}
const zoneBox = (keys, y1, pad = 0.3) => {
  const zs = keys.map((k) => zones[k]).filter(Boolean);
  return { x0: Math.min(...zs.map((z) => z.x0)) - pad, x1: Math.max(...zs.map((z) => z.x1)) + pad, z0: Math.min(...zs.map((z) => z.z0)) - pad, z1: Math.max(...zs.map((z) => z.z1)) + pad, y1 };
};
const VIEWS = [
  { id: 'overview', name: 'Overview', fit: () => {
    // The lowest angle (48–64°) that still shows the floor within 8% of full size: walls,
    // screens and faces read better, and 48° keeps walkers off the lettering behind them.
    const bx = { x0: FX0 - 0.3, x1: FX1 + 0.3, z0: FZ0 - 0.2, z1: FZ1 + 0.2, y1: WALL_H };
    const fits = [];
    for (let deg = 48; deg <= 64; deg += 2) fits.push(fitTo(bx, deg));
    const min = Math.min(...fits.map((f) => f.dist));
    return fits.find((f) => f.dist <= min * 1.08);
  } },
  { id: 'lead', name: 'Lead office', fit: () => fitTo({ ...zoneBox(['lead'], WALL_H, 0.2), z0: -0.1 }, 50) },
  { id: 'work', name: 'Work floor', fit: () => fitTo(zoneBox(LAY.work, 1.9, 0.2), 52) },
  { id: 'lounge', name: 'Lounge', fit: () => fitTo(zoneBox(['lounge'], 1.9, 0.1), 50) },
];
let viewIdx = 0;
const viewBtn = document.getElementById('viewbtn');
const viewName = document.getElementById('viewname');
let overview = VIEWS[0].fit();
camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
camera.position.copy(overview.pos); camera.lookAt(overview.target);
const controls = new OrbitControls(camera, canvas);
controls.target.copy(overview.target);
controls.enableRotate = false;
controls.enableDamping = false;
controls.screenSpacePanning = true;
const setLimits = () => { controls.minDistance = overview.dist * 0.14; controls.maxDistance = overview.dist * 1.12; };
setLimits();
controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN };
controls.update();
let anim = null;
controls.addEventListener('start', () => { anim = null; });
function moveTo(f, instant) {
  if (instant) { camera.position.copy(f.pos); controls.target.copy(f.target); camera.lookAt(f.target); controls.update(); anim = null; return; }
  anim = { p0: camera.position.clone(), t0: controls.target.clone(), p1: f.pos, t1: f.target, s: performance.now(), d: 950 };
}
function setView(i, instant) {
  viewIdx = (i + VIEWS.length) % VIEWS.length;
  viewName.textContent = VIEWS[viewIdx].name;
  moveTo(VIEWS[viewIdx].fit(), instant);
}
viewBtn.addEventListener('click', () => setView(viewIdx + 1));
function focusBot(b) {
  const p = b.root.position;
  moveTo(fitTo({ x0: p.x - 5, x1: p.x + 5, z0: p.z - 3.6, z1: p.z + 2.6, y1: 2.0 }, 50));
  bots.forEach((x) => { x.tag.pinned = false; setOpen(x, false); x.row.classList.remove('sel'); });
  b.tag.pinned = true; setOpen(b, true); b.row.classList.add('sel');
}

let layoutKey = WIDE, narrowKey = NARROW;
addEventListener('resize', () => {
  if ((innerWidth / innerHeight >= 1.0) !== layoutKey || (innerWidth < 600) !== narrowKey) { location.reload(); return; }
  renderer.setPixelRatio(Math.max(1, window.devicePixelRatio || 1));
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  overview = VIEWS[0].fit(); setLimits();
  setView(viewIdx, true);
});

// ---------------------------------------------------------------- tags, hover and tap
function setOpen(bot, open) {
  if (bot.tag.open === open) return;
  bot.tag.open = open; bot.tag.el.classList.toggle('open', open);
  bot.tag.w = 0; bot.tag.x = NaN;
}
function togglePin(bot) {
  const pin = !bot.tag.pinned;
  bots.forEach((b) => { b.tag.pinned = false; setOpen(b, false); b.row.classList.remove('sel'); });
  bot.tag.pinned = pin; setOpen(bot, pin); bot.row.classList.toggle('sel', pin);
}
function refreshTags() { bots.forEach((b) => { b.tag.w = 0; b.tag.x = NaN; }); }
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function pick(e) {
  ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(botMeshes, false)[0];
  return hit ? botById[hit.object.userData.botId] : null;
}
let hovered = null;
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || e.buttons) return;
  const b = pick(e);
  if (b === hovered) return;
  if (hovered && !hovered.tag.pinned) setOpen(hovered, false);
  hovered = b; if (b) setOpen(b, true);
  canvas.style.cursor = b ? 'pointer' : '';
});
let down = null;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
canvas.addEventListener('pointerup', (e) => {
  if (!down) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (moved > 6 || dt > 500) return;
  const b = pick(e);
  if (b) togglePin(b); else bots.forEach((x) => { x.tag.pinned = false; setOpen(x, false); x.row.classList.remove('sel'); });
});

const tmp = new THREE.Vector3();
function updateTags() {
  const w = innerWidth, h = innerHeight;
  bots.forEach((b) => {
    tmp.set(b.root.position.x, b.tagY, b.root.position.z).project(camera);
    const t = b.tag;
    if (!t.w) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
    // whole pixels only, so a still bot's tag never moves
    const x = Math.round(((tmp.x + 1) / 2) * w - t.w / 2);
    const y = Math.round(((1 - tmp.y) / 2) * h - t.h);
    if (x !== t.x || y !== t.y) { t.x = x; t.y = y; t.el.style.transform = `translate(${x}px, ${y}px)`; }
  });
}

// ---------------------------------------------------------------- loop
resetIdle();
applyAll(true);
setHud(true);
let last = performance.now(), clock = 0;
const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now; clock += dt;
  stepSim(dt);
  animScreens.forEach((s) => { s.acc += dt; if (s.acc >= 0.1) { s.acc = 0; s.draw(s.g, s.cv, clock); s.tex.needsUpdate = true; } });
  leds.forEach((l) => { const on = ((clock / l.period + l.phase) % 1) < l.duty; const m = on ? l.on : LED_OFF; if (l.m.material !== m) l.m.material = m; });
  if (anim) {
    const u = Math.min(1, (now - anim.s) / anim.d), e = ease(u);
    camera.position.lerpVectors(anim.p0, anim.p1, e);
    controls.target.lerpVectors(anim.t0, anim.t1, e);
    camera.lookAt(controls.target);
    if (u >= 1) { anim = null; controls.update(); }
  } else controls.update();
  renderer.render(scene, camera);
  updateTags();
  requestAnimationFrame(frame);
}
if (params.get('simulate') === '1') {
  startSim();
  const ff = parseFloat(params.get('t') || '0');
  for (let t = 0; t < ff; t += 1 / 30) stepSim(1 / 30);
}
const v0 = VIEWS.findIndex((v) => v.id === params.get('view'));
if (v0 > 0) setView(v0, true);
document.fonts && document.fonts.ready.then(refreshTags);
requestAnimationFrame((t) => { last = t; frame(t); window.__ready = true; });
window.__office = {
  bots, sim, camera, zones, locs, stations,
  view: () => VIEWS[viewIdx].id, animating: () => !!anim,
  tags: () => bots.map((b) => ({ id: b.def.id, x: b.tag.x, y: b.tag.y })),
};
