/* Kerbside — the 3D city: buildings, ground, roads and water.

   MapLibre draws the map's flat layers and labels as before. From zoom ~13.8
   this file paints over the flat layers with textured ground (sg-ground) and
   draws the buildings (sg-city) under the labels, trees and buses. Facades,
   roofs, ground surfaces and roof objects were modelled and rendered in
   Blender (scripts/kerbside-3d/city_*.py -> city/); city3d-worker-2.js turns
   the map's vector tiles into geometry. If anything here can't run, the old
   flat map with plain blocks stays. ?old3d=1 shows that version too.
   For Singapore, city/t/ holds data pieces of its own: real buildings, real
   trees and the colours of the ground (see the worker). */
(() => {
  // V: the worker, pictures and props; it moves only when one of those files changes
  const V = "1.9.0", MIN_Z = 13.55, Z = 14, NT = 1 << Z, ORIGIN = { lat: 1.3521, lng: 103.8198 }, RAD = Math.PI / 180, R = 6371000;
  let old = false; try { old = /[?&]old3d=1/.test(performance.getEntriesByType("navigation")[0]?.name || location.href); } catch {}
  const small = Math.min(screen.width, screen.height) < 600, weak = (navigator.deviceMemory || 8) < 4, MAX_TILES = weak ? 4 : small ? 7 : 14, SIZE = weak ? 256 : 512;
  const states = new WeakMap();
  let worker = null, jobs = new Map(), jobId = 0, tileUrl = null, propsP = null, piecesP = null;
  function ask(msg, on) { if (!worker) { worker = new Worker(`city3d-worker-2.js?v=${V}`); worker.onmessage = (e) => { const m = e.data; if (m.type === "pic" || m.type === "trees") { for (const f of picOn) f(m); } else if (m.type === "tile") { jobs.get(m.id)?.ok(m); jobs.delete(m.id); } else if (m.type === "error") { if (m.id) { jobs.get(m.id)?.no(new Error(m.message)); jobs.delete(m.id); } else for (const f of picBad) f(new Error(m.message)); } }; worker.onerror = (e) => { for (const f of picBad) f(new Error(e.message || "worker")); }; }
    if (on) { msg.id = ++jobId; jobs.set(msg.id, on); } worker.postMessage(msg); }
  const picOn = new Set(), picBad = new Set();

  // ------------------------------------------------------------------ shaders
  const HEAD = `#version 300 es
  precision highp float; precision highp int; precision highp sampler2DArray;
  uniform mat4 uM; uniform float uS, uNight, uRise, uTime, uMpp, uPhone; uniform vec3 uEye, uSun, uFogC; uniform vec4 uFog, uCut; uniform vec4 uFocus; uniform vec2 uIdx; uniform float uOwn;
  vec2 dec(vec2 q) { return q / 20. - 400.; }
  // buildings standing between the camera and what it follows sink out of the way, whole and gently
  float capped(float H, vec2 c) { if (uFocus.w <= 0.) return H; vec2 d = c - uFocus.xy, t = uCut.xy; float a = dot(d, t), l = abs(d.x * t.y - d.y * t.x), w = 26. + max(a, 0.) * .32;
    float k = uFocus.w * (1. - smoothstep(w, w * 1.5, l)) * smoothstep(-14., 6., a) * (1. - smoothstep(uCut.w * .8, uCut.w, a)); return mix(H, min(H, max(4.5, a * uCut.z * .62 - 2.)), k); }`;
  const SHADE = `
  uniform sampler2DArray uTex; uniform sampler2D uShadow, uShadowN; uniform vec4 uWin; uniform float uTx;
  vec2 shAt(vec2 p) { vec2 q = (p - uWin.xy) * uWin.z; if (uWin.z > 0. && q.x > .004 && q.y > .004 && q.x < .996 && q.y < .996) return textureLod(uShadowN, q, 0.).rg; return textureLod(uShadow, p / uS, 0.).rg; }
  // four looks around the spot: soft shadow edges
  float dark(vec2 p, float z) { bool n = uWin.z > 0. && all(greaterThan((p - uWin.xy) * uWin.z, vec2(.004))) && all(lessThan((p - uWin.xy) * uWin.z, vec2(.996))); float r = n ? uWin.w : uTx, h = z / 250. + .0015, s = 0.; for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -.33 : .85, (i & 1) == 0 ? -.85 : .33); if (i == 1) o = vec2(-.85, .33).yx; if (i == 0) o = vec2(-.85, -.33); s += smoothstep(h, h + .010, shAt(p + o * r).r); } return s * .25; }
  uniform vec3 AMB, SUNC, uSkyH, uSkyZ, uGlow; uniform vec2 uSunAz; uniform float uLit;   // the light of this hour (sky.js)
  float west(vec2 d) { float w = max(dot(d, uSunAz) / max(length(d), .0001), 0.); return w * w; }
  vec3 far(vec3 p) { return uFogC + uGlow * west(p.xy - uEye.xy); }
  vec3 haze(vec3 c, vec3 p) { float d = distance(p.xy, uEye.xy); return mix(c, far(p), uFog.z * smoothstep(uFog.x, uFog.y, d)); }
  // the same haze for buildings only, sooner and stronger: far blocks turn pale, while roads keep their colour
  vec3 pale(vec3 c, vec3 p) { float d = distance(p.xy, uEye.xy); return mix(c, far(p), uFog.w * .86 * smoothstep(uFog.x * .80, uFog.y * .62, d)); }
  vec3 sky(vec3 r) { float h = clamp(r.z, 0., 1.); vec3 day = mix(uSkyH, uSkyZ, pow(h, .55)); return mix(day, mix(vec3(.17, .19, .27), vec3(.05, .07, .13), h), uNight) + uGlow * west(r.xy) * (1. - h * .8); }
  // what glass sees: the sky with its clouds, and the skyline around
  float mh1(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
  vec3 mirror(vec3 r, float blur) { float z = max(r.z, 0.), l = max(length(r.xy), .001); vec4 t = textureLod(uTex, vec3(.5 + r.xy / l * (1. - z) * .5, 30.), blur); vec3 c = sky(vec3(r.xy, z)); c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, .62); vec3 lit = mix(uSkyH * 1.04, vec3(.13, .14, .19), uNight); c = mix(c, lit * (.62 + .46 * t.g), t.r * .85); c = mix(c, uFogC * vec3(.60, .66, .70), t.b * .75 * (1. - uNight * .6));
    // looking down at a wall of glass you see the town across the street, not the sky
    if (r.z < 0.) { float a = atan(r.y, r.x) * 14., d = -r.z / l, b = floor(a), h1 = mh1(vec2(b, 3.)), edge = smoothstep(.0, .12, h1 * .9 + .12 - d); vec3 g = mix(vec3(.30, .34, .33), vec3(.40, .44, .47) * (.75 + .5 * mh1(vec2(b, 9.))), edge); g = mix(g, vec3(.09, .10, .14), uNight); c = mix(c * .82, g * (AMB / vec3(.655, .69, .745)), smoothstep(0., .22, d)); }
    return c; }
  // colours as a camera sees them: a little more contrast, bright parts roll off softly
  vec3 tone(vec3 c) { c = max(c, 0.) * 1.03; float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, .97); vec3 k = c / (1. + max(c - .78, 0.) * .85); return mix(k, k * k * (3. - 2. * min(k, 1.)), .42 * (1. - uNight)); }
  vec3 env(vec3 r) { return r.z > 0. ? sky(r) : mix(mix(vec3(.80, .88, .94), vec3(.47, .55, .60), smoothstep(0., .5, -r.z)) * (AMB / vec3(.655, .69, .745)), vec3(.10, .11, .15), uNight); }
  float hash(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
  float noise(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }`;
  const WALL_V = HEAD + `
  layout(location=0) in vec4 a0; layout(location=1) in vec4 a1; layout(location=2) in vec4 aCol; layout(location=3) in uvec4 aL; layout(location=4) in vec4 aG;
  out vec3 vP; out vec2 vT; out vec4 vH; flat out vec3 vN; flat out vec4 vC; flat out uvec4 vL; flat out vec3 vX; flat out vec2 vR;
  void main() { float e = float(gl_VertexID & 1), u = float(gl_VertexID >> 1); vec2 p0 = dec(a0.xy), p1 = dec(a0.zw), c = dec(a1.zw), d = p1 - p0;
    float z0 = a1.x * .02, z1 = a1.y * .02, par = aG.w * .02, rf = capped(z1 - par, c), top = (rf + par) * uRise, lo = min(z0 * uRise, top); vec2 p = mix(p0, p1, e) + normalize(vec2(d.y, -d.x)) * (aG.z > .5 ? .3 : aCol.a * .25); float z = mix(lo, top, u);   // each building a hair apart: shared walls don't flicker
    if (aG.z > .5 && (distance(c, uEye.xy) > 1100. || top < z1 - .1)) { gl_Position = vec4(2., 2., 2., 1.); return; }
    vP = vec3(p, z); vN = vec3(normalize(vec2(d.y, -d.x)), 0.); vT = vec2(e, 0.); vH = vec4(z / max(uRise, .01), z0, z1, z1 - aG.w * .02); vC = aCol; vL = aL; vX = aG.xyz; vR = vec2(rf * uRise, z1 - par - rf); gl_Position = uM * vec4(vP, 1.); }`;
  const WALL_F = HEAD + SHADE + `
  uniform vec2 uTile[32];   // bays and floors in each picture
  in vec3 vP; in vec2 vT; in vec4 vH; flat in vec3 vN; flat in vec4 vC; flat in uvec4 vL; flat in vec3 vX; flat in vec2 vR; out vec4 o;
  void main() {
    if (uOwn < .5 && (vP.x < 0. || vP.y < 0. || vP.x > uS || vP.y > uS)) discard;
    float z = vH.x, gh = vX.y * .05, nf = float(vL.w), roof = vH.w, seed = vC.a; int lu = int(vL.x), lg = int(vL.y); bool curt = lu == 4; vec3 V = normalize(uEye - vP), N = vN;
    if (lu == 31) { int ch = int(seed * 255. + .5); vec2 q = vec2(1. - vT.x, 1. - (z - vH.y) / (vH.z - vH.y)), g = (vec2(ch & 3, ch >> 2) + clamp(q, .02, .98)) / 4.; float a = texture(uTex, vec3(g, 31.)).a; if (a < .4) discard; vec3 c = vC.rgb * mix(AMB * 1.15 + SUNC * .6 * max(dot(N, uSun), 0.), vec3(.34), uNight); o = vec4(haze(c, vP), 1.); return; }
    vec2 ua = vec2(vT.x * float(vL.z), (z - gh - vH.y) / max(.1, roof - gh - vH.y) * nf), ub = vec2(vT.x * vX.x, z / max(gh, .1));
    vec2 ta = uTile[lu], tb = uTile[lg > 31 ? 0 : lg], ax = dFdx(ua) / ta, ay = dFdy(ua) / ta, bx = dFdx(ub) / tb, by = dFdy(ub) / tb; bool gf = lg != 255 && z < gh, inner = !gl_FrontFacing, above = vP.z > vR.x + .02 && vH.w < vH.z - .01;
    vec2 off = floor(vec2(seed * 7., seed * 13.) * ta), cell; vec4 t; int L;
    if (gf) { L = lg; t = textureGrad(uTex, vec3((ub.x + off.x) / tb.x, -ub.y / tb.y, float(lg)), vec2(bx.x, -bx.y), vec2(by.x, -by.y)); cell = floor(ub * vec2(2., 1.)); }
    else { L = lu; t = textureGrad(uTex, vec3((ua.x + off.x) / ta.x, -(ua.y + off.y) / ta.y, float(lu)), vec2(ax.x, -ax.y), vec2(ay.x, -ay.y)); cell = floor(ua * vec2(L == 4 ? .5 : L == 6 ? 3. : L == 24 ? 4. : L == 25 || L == 26 ? 1. : 2., 1.)); }
    if (above) t = vec4(vec3(.87), 0.);
    if (inner) N = -N;
    float glass = smoothstep(.58, .95, t.a), paint = 1. - smoothstep(.02, .42, t.a), ndl = max(dot(N, uSun), 0.), fw = fwidth(ua.y);
    vec3 alb = t.rgb * vec3(1.05, 1.01, .965) * mix(vec3(1.), vC.rgb, paint); alb = mix(alb, vec3(dot(alb, vec3(.33))) * vec3(.97, 1., 1.03) * .86, glass * .45); if (!gf && L == 4) alb = t.rgb * vC.rgb * 1.42;
    // rain and years: streaks down the walls, darker under the edge of the roof
    float al = dot(vP.xy, vec2(-vN.y, vN.x)), clear = 1. - smoothstep(.12, .7, fw); if (paint > .01) { float s1 = noise(vec2(al * .9 + seed * 60., vP.z * .05)), s2 = noise(vec2(al * 3.7, vP.z * .22 + seed * 30.)); alb *= 1. - paint * (.17 * smoothstep(.42, .85, s1 * .62 + s2 * .38) + .13 * exp(-max(roof - z, 0.) / 1.4) * (.4 + .6 * s2)); }
    vec2 sh = shAt(vP.xy + vN.xy * 2.6); float lit = ndl > 0. ? 1. - dark(vP.xy + vN.xy * (uTx + .6), vP.z + 1. + (above ? vR.y : 0.)) : 1.; if (above && inner) lit = .75;
    float ao = mix(.62, 1., smoothstep(0., 7., vP.z)) * mix(1., .93, smoothstep(.2, .9, sh.g));
    vec3 day = alb * (AMB * ao + SUNC * ndl * 1.25 * lit + vec3(.10, .09, .07) * max(0., -N.z + .5) * ao);
    day *= 1.12; vec3 r = reflect(-V, N); vec2 pane = vec2(hash(cell + seed * 91.), hash(cell * 1.3 + seed * 17.)) - .5; r.xy += pane.x * .035; r.z += pane.y * .03; float fr = .07 + .70 * pow(1. - max(dot(V, N), 0.), 3.); if (L == 4 || L == 12) fr = min(.85, fr + .42); if (L == 25 || L == 26 || L == 28) fr = min(.7, fr + .16); r = normalize(r);
    day = mix(day, mirror(r, clamp(log2(max(fw * 60., 1.)), 0., 4.)) * (L == 4 ? mix(vec3(1.), vC.rgb * 1.25, .55) : vec3(1.)) * (.80 + .20 * lit), glass * fr) + glass * SUNC * 1.65 * pow(max(dot(normalize(r), uSun), 0.), 180.) * .8 * lit;
    // night: some rooms lit, corridors and ground floors lit
    float rnd = hash(cell + vec2(seed * 211., seed * 97.)), on = L == 4 ? .24 : L == 5 ? .32 : L == 8 ? .16 : .36, w = 0.; on *= uLit; w = smoothstep(1. - on, 1. - on + .01, rnd); float far = clamp(fw * 1.7 - .35, 0., 1.); w = mix(w, on * .9, far); if (L == 27) w = 0.; float gn = mix(glass, clamp(t.a - .06, 0., 1.) * .95, far);
    vec3 lampC = mix(vec3(1., .78, .46), vec3(.93, .95, 1.), step(.62, hash(cell * 1.7 + seed * 31.))); if (L == 4 || L == 5) lampC = mix(lampC, vec3(.95, .97, 1.), .6);
    lampC *= L == 4 ? .35 + .5 * hash(cell + 7.7) : .6 + .4 * hash(cell + 3.1);
    vec3 nt = alb * (vec3(.165, .19, .27) * (.75 + .45 * ndl) + vec3(.20, .14, .075) * exp(-vP.z / 5.)) + gn * w * lampC * (.42 + .75 * t.r) * (gf ? 1.15 : .92);
    float fv = fract(ua.y); if (!gf && (L == 1 || L == 27)) nt += t.rgb * vec3(.62, .56, .42) * mix(smoothstep(.40, .48, fv) * (1. - smoothstep(.90, .97, fv)), .42, far) * (1. - glass * .5);
    if (gf && (L == 10 || L == 11)) nt += t.rgb * vec3(.66, .58, .42) * smoothstep(.02, .3, ub.y) * (L == 11 ? 1. : .8);
    if (gf && L == 12) nt += t.rgb * vec3(.4, .4, .36);
    nt = mix(nt, sky(vec3(0., 0., .2)), glass * (1. - w) * .22);
    o = vec4(pale(tone(mix(day, nt, uNight)), vP), 1.); }`;
  const ROOF_V = HEAD + `
  layout(location=0) in vec4 a0; layout(location=1) in vec2 aC; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aN;
  out vec3 vP, vN; out vec4 vC; flat out float vL, vD;
  void main() { float H = a0.w * .02, z = a0.z * .02, h = capped(H, dec(aC)); vD = H - h; vP = vec3(dec(a0.xy), max(0., z - H + h) * uRise); vN = aN.xyz / 127.; vC = aCol; vL = aN.w; gl_Position = uM * vec4(vP, 1.); }`;
  const ROOF_F = HEAD + SHADE + `
  in vec3 vP, vN; in vec4 vC; flat in float vL, vD; out vec4 o;
  void main() { if (uOwn < .5 && (vP.x < 0. || vP.y < 0. || vP.x > uS || vP.y > uS)) discard; vec3 N = normalize(vN), V = normalize(uEye - vP); vec2 uv; int L = int(vL + .5);
    if (L >= 40) {
      if (dot(N, V) < 0. && L != 47) N = -N; vec3 alb = vC.rgb; float glass = 0., emit = 0., lit = 1. - .62 * dark(vP.xy + N.xy * 3., vP.z + vD + 9.), ndl = max(dot(N, uSun), 0.), fw = 0., al = dot(vP.xy, normalize(vec2(-N.y, N.x) + 1e-5)); vec3 r = reflect(-V, N);
      if (L == 42 || L == 43) { float ly = L == 42 ? 4. : 25.; vec2 u = L == 42 ? vec2(al / 1.7, vP.z / 3.5) : vec2(al / 3.4, vP.z / 3.5), s = L == 42 ? vec2(8., 4.) : vec2(4., 4.); vec4 t = texture(uTex, vec3(u.x / s.x, -u.y / s.y, ly)); fw = fwidth(u.y); glass = smoothstep(.55, .95, t.a) * (L == 42 ? 1. : .8); alb = t.rgb * vC.rgb * (L == 42 ? 1.75 : 1.3); vec2 cell = floor(u * vec2(L == 42 ? .5 : 1., 1.)); emit = glass * mix(smoothstep(.62, .63, hash(cell)), .38, clamp(fw * 1.7 - .35, 0., 1.)); r += vec3(hash(cell) - .5, hash(cell + 3.) - .5, hash(cell + 7.) - .5) * .05; }
      if (L == 40) { glass = 1.; alb = vC.rgb * .92; emit = .22; }
      if (L == 44) { vec4 t = texture(uTex, vec3(vec2(al, vP.z) / 5. + vP.xy * .07, 21.)); alb = vC.rgb * (.95 + 1.5 * dot(t.rgb, vec3(.33))); }
      if (L == 41) alb *= .97 + .05 * noise(vec2(al * .5, vP.z * .3));
      vec3 day = alb * (AMB * (L == 41 ? 1.16 + .14 * N.z : .92 + .18 * N.z) + SUNC * ndl * 1.24 * lit), nt = alb * (vec3(.17, .195, .27) + vec3(.30, .24, .16) * (L == 41 ? .75 : .35));
      if (L == 46) { day += alb * .10; nt += alb * .25; }
      if (L == 45) nt += alb * .95;   // signs and lamps
      if (L == 47) { vec3 n = normalize(N + vec3(noise(vP.xy * 1.3 + uTime * .4) - .5, noise(vP.yx * 1.1 - uTime * .3) - .5, 0.) * .10); r = reflect(-V, n); day = mix(day, sky(vec3(r.xy, abs(r.z))), .10 + .6 * pow(1. - max(dot(V, n), 0.), 4.)); }
      if (glass > 0.) { r = normalize(r); float fr = (L == 43 ? .16 : L == 42 ? .42 : .26) + .55 * pow(1. - max(dot(V, N), 0.), 3.); vec3 m = mirror(r, clamp(log2(max(fw * 60., 1.)), 0., 4.)); day = mix(day, m * mix(vec3(1.), vC.rgb * 1.25, .4) * (.8 + .2 * lit), glass * min(.85, fr)) + glass * SUNC * 1.3 * pow(max(dot(r, uSun), 0.), 160.) * lit; nt = mix(nt, sky(vec3(0., 0., .2)), glass * .2) + emit * vec3(.95, .80, .55) * (L == 40 ? .75 : .55); }
      o = vec4(pale(tone(mix(day, nt, uNight)), vP), 1.); return; }
    if (N.z < .98 && N.z > .1) { vec2 g = normalize(N.xy); uv = vec2(dot(vP.xy, vec2(-g.y, g.x)), dot(vP.xy, g) / N.z) / 4.; } else uv = (vP.xy + (L == 29 ? floor(vC.rg * 91.) * 1.7 : vec2(0.))) / (L == 16 ? 8. : L == 17 ? 6. : 12.);
    vec4 t = texture(uTex, vec3(uv, vL)); float y = dot(t.rgb, vec3(.3, .55, .15)); vec3 alb = mix(vec3(y * (L == 15 ? 1.7 : 1.)), t.rgb, vC.a) * vC.rgb; if (L == 15) { float s1 = noise(vP.xy * .21), s2 = noise(vP.xy * 1.3); float k = dot(alb, vec3(.3, .59, .11)); alb = mix(vec3(k), alb, .74); alb = mix(alb, k * vec3(1.42, .90, .70), .5 * smoothstep(.10, .22, vC.r - vC.b)) * 1.02 * (.80 + .30 * smoothstep(.2, .75, s1 * .55 + s2 * .45)); } if (L == 29) { alb = vC.rgb * mix(.72, y, .72) * 1.12; float s1 = noise(vP.xy * .13 + uIdx * 7.), s2 = noise(vP.xy * .75); float joint = 1. - .10 * (1. - smoothstep(.0, .05, min(abs(fract(vP.x / 9.) - .5), abs(fract(vP.y / 9.) - .5)))) * (1. - smoothstep(.05, .5, fwidth(vP.x))); alb *= (.93 + .08 * smoothstep(.15, .7, s1 * .6 + s2 * .4)) * joint; } if (L == 17) { float s1 = noise(vP.xy * .11), s2 = noise(vP.xy * .9); alb = mix(t.rgb, vec3(dot(t.rgb, vec3(.33))), .30) * mix(vec3(.80, .78, .72), vec3(1.02, .96, .82), s1 * .6 + s2 * .4); }
    alb = mix(alb, alb * .80 + vec3(.20, .19, .175), smoothstep(1.6, 7., uMpp)); float lit = 1. - dark(vP.xy, vP.z + vD + 1.8) * (1. - .5 * smoothstep(1.6, 7., uMpp)), ndl = max(dot(N, uSun), 0.);
    vec3 day = alb * (AMB * (.62 + .38 * N.z) + SUNC * ndl * 1.12 * lit), nt = alb * vec3(.15, .175, .255);
    if (L == 16) day += vec3(.10) * pow(max(dot(reflect(-V, N), uSun), 0.), 20.) * lit;
    o = vec4(pale(tone(mix(day, nt, uNight)), vP), 1.); }`;
  const PROP_V = HEAD + `
  layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aK; layout(location=3) in vec4 i0; layout(location=4) in vec2 i1; layout(location=5) in vec2 i2;
  out vec3 vP, vC; flat out vec3 vN; flat out float vD;
  void main() { float a = i2.x / 5000., s = i2.y / 1000., c = cos(a), q = sin(a), H = i0.w * .02, h = capped(H, dec(i1)); vec3 p = aP * .01 * s; p = vec3(p.x * c - p.y * q, p.x * q + p.y * c, p.z);
    vP = vec3(dec(i0.xy) + p.xy, (i0.z * .02 - H + h + p.z) * uRise); vD = H - h; vN = vec3(aN.x * c - aN.y * q, aN.x * q + aN.y * c, aN.z); vC = aK; gl_Position = uM * vec4(vP, 1.); }`;
  const PROP_F = HEAD + SHADE + `
  in vec3 vP, vC; flat in vec3 vN; flat in float vD; out vec4 o;
  void main() { vec3 N = normalize(vN), V = normalize(uEye - vP); float lit = 1. - dark(vP.xy, vP.z + vD + 2.8), ndl = max(dot(N, uSun), 0.), blue = smoothstep(.12, .2, vC.b - vC.r);
    vec3 day = vC * (AMB * (.7 + .3 * N.z) + SUNC * ndl * lit * 1.1); day = mix(day, sky(reflect(-V, N)), blue * (.12 + .5 * pow(1. - max(dot(V, N), 0.), 3.))); o = vec4(pale(tone(mix(day, vC * vec3(.10, .12, .18), uNight)), vP), 1.); }`;
  const GROUND_V = HEAD + `
  layout(location=0) in vec2 aP; layout(location=1) in vec4 aO; layout(location=2) in float aS; layout(location=3) in uvec4 aL; layout(location=4) in vec4 aCol;
  out vec2 vP; out vec3 vA; flat out uvec4 vL; out vec4 vC;
  void main() { float hw = float(aL.z) * .05, m = hw > 0. && aL.y < 7u ? max(1., (aL.y == 1u ? 1.05 : .8) * min(1., hw / 4.5) * uMpp / hw) : 1.; vP = dec(aP) + aO.xy * .005 * m; vA = vec3(aO.z * .001 * hw, aS * .1, hw); vL = aL; vC = aCol; gl_Position = uM * vec4(vP, 0., 1.); }`;
  const GROUND_F = HEAD + SHADE + `
  uniform sampler2D uUrban; uniform float uFade, uGnd; uniform vec4 uEdge, uCorner; in vec2 vP; in vec3 vA; flat in uvec4 vL; in vec4 vC; out vec4 o;
  // where the next piece is not there, the ground melts into the plain map (sides: W N E S, corners: NW NE SE SW)
  float rim() { float w = clamp(uMpp * 130., 60., 620.); vec4 s = smoothstep(0., w, vec4(vP, uS - vP)), c = smoothstep(0., w, vec4(length(vP), length(vP - vec2(uS, 0.)), length(vP - uS), length(vP - vec2(0., uS)))), a = mix(vec4(1.), s, uEdge) * mix(vec4(1.), c, uCorner); return a.x * a.y * a.z * a.w; }
  float ln(float d, float w) { float f = fwidth(vA.x) * .7, v = max(w, f * .8); return (1. - smoothstep(v - f, v + f, abs(d))) * min(1., w / f * 2.6); }
  void main() {
    if (vP.x < 0. || vP.y < 0. || vP.x > uS || vP.y > uS) discard; uint F = vL.y; int L = int(vL.x); float a = 1.; vec2 W = vP + mod(uIdx, 16.) * uS; vec3 p3 = vec3(vP, 0.), V = normalize(uEye - p3), c; float near = 1. - smoothstep(.25, .9, uMpp);
    vec2 sh = shAt(vP); float shade = dark(vP, 0.) * .92, prox = sh.g, gloss = 0.;
    if (vA.z > 0.) { float f = max(fwidth(vA.x), .001); a = clamp((vA.z - abs(vA.x)) / f + .5, 0., 1.); if (a <= 0.) discard; }
    if (F == 3u || F == 4u) {
      vec2 t = vec2(uTime, uTime * .6); vec3 n = texture(uTex, vec3(W / 24. + t * .012, 22.)).xyz + texture(uTex, vec3(W.yx / 71. - t * .006, 22.)).xyz - 1.; float k = (F == 4u ? .35 : .8) * (1. - .93 * smoothstep(.5, 3.5, uMpp)); n = normalize(vec3(n.xy * k, 1.));
      vec3 deep = vC.rgb * (F == 4u ? 1. : .96 + .07 * noise(W * .012)); if (F == 4u) deep *= .92 + .25 * smoothstep(.45, .7, noise(W * 1.1 + n.xy * 3. + uTime * .25));
      vec3 r = reflect(-V, n); float fr = .05 + .70 * pow(1. - max(dot(V, n), 0.), 4.); vec3 d = deep * (AMB + SUNC * (1. - shade * .7)) * .95, s = sky(vec3(r.xy, abs(r.z))); c = mix(mix(d, deep * vec3(.10, .15, .24), uNight), s, fr) + SUNC * 1.7 * pow(max(dot(r, uSun), 0.), 90.) * .55 * (1. - shade) * (1. - uNight);
      o = vec4(haze(c, p3), a * uFade * rim()); return; }
    float ts = L == 17 ? 6. : L == 18 ? 6. : L == 19 ? 4.8 : L == 21 ? 14. : 8.; vec4 t = texture(uTex, vec3(W / ts, float(L))); float big = noise(W * .021) * .6 + noise(W * .09) * .4;
    if (L == 17 || L == 21) { vec3 t2 = texture(uTex, vec3(W.yx / (ts * 3.7), float(L))).rgb; c = mix(t.rgb, t2, .4) * (L == 17 ? vec3(1.06, .95, 1.06) : vec3(.95, .92, .98)); c = mix(c, c * vec3(1.12, 1.03, .84), smoothstep(.45, .85, big) * .55); c *= .90 + .2 * big; }
    else c = t.rgb * (L == 18 ? .88 : .96);
    // the land as the satellite sees it: colour, how green, how much under trees, how built up
    vec3 sat = vec3(.5), inf = vec3(0.); if (uGnd > .5) { vec2 g = clamp(vP / uS, .002, .998); sat = texture(uUrban, vec2(g.x, g.y * .5)).rgb; inf = texture(uUrban, vec2(g.x, clamp(g.y * .5 + .5, .5025, 1.))).rgb; }
    if (F == 9u && uGnd > .5) { float gr = smoothstep(.17, .33, inf.r + (big - .5) * .10 - inf.b * .12), sl = dot(sat, vec3(.3, .59, .11)); vec3 pv = mix(texture(uTex, vec3(W / 4.8, 19.)).rgb, texture(uTex, vec3(W / 8., 20.)).rgb, smoothstep(.3, .7, noise(W * .035))) * mix(vec3(1.), sat / max(sl, .05), .6) * (.56 + .58 * sl); c = mix(pv, c, gr); }
    else if (F == 9u) { float u = texture(uUrban, vP / uS).r, w = clamp(smoothstep(.18, .75, prox + (big - .5) * .25) + smoothstep(.30, .62, u + (big - .5) * .35), 0., 1.); vec3 pv = texture(uTex, vec3(W / 4.8, 19.)).rgb * vec3(1.02, 1.05, 1.09); c = mix(c, mix(pv, texture(uTex, vec3(W / 8., 20.)).rgb * vec3(1.0, 1.02, 1.05), .45), w); }
    else c *= vC.rgb;
    if (uGnd > .5 && (L == 17 || L == 21)) { vec3 k = sat / vec3(.44, .50, .40); float w = smoothstep(.14, .30, inf.r); c *= mix(vec3(1.), clamp(k, .62, 1.55), .62 * w); c = mix(c, vec3(.53, .47, .37) * (.75 + .5 * big) * (.6 + .8 * sat.r), (1. - smoothstep(.10, .20, inf.r)) * .55); c *= 1. - .34 * inf.g * near; }
    if (uGnd > .5 && F != 1u && L != 18) { float w = smoothstep(.9, 5., uMpp) * .55; c = mix(c, sat * 1.18, w); }
    if (F == 5u) c *= .95 + .1 * step(.5, fract((W.x * .8 + W.y * .6) / 9.));
    if (F == 6u) c *= .98 + .04 * big;
    if (F == 1u || (L == 18 && F == 0u)) { float wear = noise(W * .37), pat = step(.80, noise(floor(W * vec2(.11, .07)) + 3.)); c *= (.90 + .14 * big) * (.95 + .09 * wear) * (1. - .07 * pat); }
    if (F == 1u) { float n = float(vL.w & 7u), hw = vA.z; bool two = (vL.w & 8u) != 0u, ex = (vL.w & 16u) != 0u; float vis = 1. - smoothstep(.10, .34, fwidth(vA.x) * .5 + 0.);
      if (n > 0. && vis > 0.) { float lw = 2. * (hw - .3) / n, x = vA.x + hw - .3, i = floor(x / lw + .5), d = x - i * lw, m = 0., ds = smoothstep(.0, .04, .36 - abs(fract(vA.y / (ex ? 12. : 8.)) - .5));
        if (i > .5 && i < n - .5) { bool mid = two && abs(i - n * .5) < .1; m = mid ? (n > 2.5 ? ln(abs(d) - .16, .06) : ln(d, .07) * ds) : ln(d, .065) * ds; }
        c = mix(c, vec3(.95, .95, .92), m * .88 * vis); float e = hw - abs(vA.x); if (ex) c = mix(c, vec3(.95), ln(e - .55, .08) * .85 * vis); else c = mix(c, vec3(.90, .74, .32), ln(e - .5, .05) * .55 * vis);
        c *= 1. - .05 * smoothstep(.55, .2, abs(abs(fract(x / lw) - .5) - .25) * 4.) * vis; }
      if (!ex && n > 0.) c = mix(c, vec3(.80, .79, .75), smoothstep(.26, .18, hw - abs(vA.x)) * near); }
    if (F == 2u) c *= 1. - .0 * near;
    if (F == 7u) { float x = abs(abs(vA.x) - .72); c = mix(c * (.85 + .2 * step(.45, fract(vA.y / .7)) * near), vec3(.42, .42, .45), ln(x, .07)); }
    if (F == 8u) c = mix(c, vec3(.88, .87, .84), smoothstep(.5, .3, vA.z - abs(vA.x)));
    if (F == 10u) { float s = fract(vA.y / 1.1), f = fwidth(vA.y) / 1.1; a *= smoothstep(-f, f, .27 - abs(s - .5)) * (1. - smoothstep(.12, .5, uMpp)); c = vec3(.94, .94, .91); }
    vec3 day = c * (AMB * (1. - .30 * prox * prox) + SUNC * (1. - shade) * .92), nt = c * (vec3(.175, .20, .28) + vec3(.20, .14, .07) * prox * .8 + (F == 1u ? vec3(.24, .175, .095) : F == 2u ? vec3(.16, .115, .06) : vec3(0.)));
    o = vec4(haze(tone(mix(day, nt, uNight)), p3), a * uFade * rim()); }`;
  // trees: photographed in Blender from five heights (trees-*.webp), turned towards the camera, lit by the sun of this hour
  const TREE_V = HEAD + `
  layout(location=0) in vec2 aP; layout(location=1) in vec2 aZ; layout(location=2) in vec2 aK; uniform vec2 uRight; uniform float uKeep; uniform vec4 uNear; uniform float uTx; uniform vec4 uWin;
  out vec2 vA, vB; out vec3 vP; flat out float vM, vSeed, vK, vH; flat out vec3 vR, vU, vF; flat out vec2 vC;
  const vec4 S[8] = vec4[8](vec4(28.03, 16.4, 11.5, 0.), vec4(22.32, 18.2, 8.6, 0.), vec4(21.01, 20.2, 7.2, 0.), vec4(20.33, 19.6, 7.0, 0.), vec4(16.11, 15.4, 4.2, 0.), vec4(11.5, 8.6, 4.6, 0.), vec4(13.07, 12.6, 4.1, 0.), vec4(8.15, 4.9, 3.2, 0.));
  void main() { int k = int(aK.x + .5); vec4 s = S[k]; float rk = fract(aK.y / 255. * 7.13 + float(gl_InstanceID) * .61803); vec2 c = aP / 65535. * uS; float h = aZ.x / 6., rr = aZ.y / 20., D = distance(vec3(c, h * .5), uEye);
    float keep = clamp(uKeep / (D * D) * h * h, .10, 1.); if (rk > keep) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float near = uNear.w * (1. - smoothstep(uNear.z * .85, uNear.z, distance(c, uEye.xy))); if (near > .99) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float sz = h / s.y, sx = clamp(rr / s.z, sz * .62, sz * 1.7) * min(1.45, inversesqrt(keep)), sink = capped(h, c) / h; sz *= sink * uRise * (1. - near); sx *= mix(.45, 1., sink) * mix(1., uRise, .5) * (1. - near);
    vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float el = atan(max(uEye.z - h * .5, .01), max(length(uEye.xy - c), .01)), cE = cos(el), sE = sin(el), f = el * 57.2958, i = f < 24. ? (f - 4.) / 20. : f < 46. ? 1. + (f - 24.) / 22. : f < 68. ? 2. + (f - 46.) / 22. : 3. + (f - 68.) / 22.; i = clamp(i, 0., 4.);
    float row = min(floor(i), 3.); vM = smoothstep(.12, .88, i - row); vec3 R3 = vec3(uRight, 0.), F = vec3(uRight.y, -uRight.x, 0.); float flip = fract(aK.y * .37) > .5 ? -1. : 1.;
    vec3 up = vec3(0., 0., cE * sz) + F * sE * sx; vP = vec3(c, s.y * .5 * sz) + (R3 * q.x * sx + up * q.y) * s.x * .5; vec2 t = vec2(q.x * flip, -q.y) * .5 + .5; vA = vec2((float(k) + t.x) / 8., (row + t.y) / 5.); vB = vA + vec2(0., .2);
    vR = R3 * flip; vU = normalize(vec3(0., 0., cE) + F * sE); vF = normalize(cross(R3, vU)); vF *= sign(dot(vF, uEye - vP)); vSeed = aK.y / 255.; vK = float(k); vH = h; vC = c; gl_Position = uM * vec4(vP, 1.); }`;
  const TREE_F = HEAD + SHADE + `
  uniform sampler2D uTree, uShape; in vec2 vA, vB; in vec3 vP; flat in float vM, vSeed, vK, vH; flat in vec3 vR, vU, vF; flat in vec2 vC; out vec4 o;
  void main() { vec4 t = mix(texture(uTree, vA), texture(uTree, vB), vM); if (t.a < .36) discard; vec3 s = mix(texture(uShape, vA).rgb, texture(uShape, vB).rgb, vM); vec2 n = s.xy * 2. - 1.; vec3 N = normalize(vR * n.x + vU * n.y + vF * sqrt(max(.05, 1. - dot(n, n)))), V = normalize(uEye - vP); float open = s.b;
    vec3 alb = t.rgb * mix(vec3(.88, .92, .92), vec3(1.12, 1.0, .90), vSeed) * (.88 + .24 * fract(vSeed * 7.7)); float lit = 1. - dark(vC, vH * .92 + 1.) * .85, w = dot(N, uSun), d = clamp(w * .72 + .28, 0., 1.), back = pow(max(dot(-V, uSun), 0.), 3.);
    vec3 day = alb * (AMB * (.34 + .78 * open) * vec3(.96, 1., .98) + SUNC * 1.45 * d * smoothstep(.02, .62, open) * lit) + alb * vec3(1.1, 1.15, .4) * SUNC * back * open * .30 * lit, nt = alb * (vec3(.17, .20, .28) * (.45 + .8 * open) + vec3(.22, .16, .08) * exp(-vP.z / 5.) * open);
    o = vec4(haze(tone(mix(mix(vec3(dot(day, vec3(.3, .59, .11))), day, .86) * .92, nt, uNight)), vP), 1.); }`;
  // their shade on the ground: a soft, holed patch away from the sun, and a dim spot around the trunk
  const SHT_V = `#version 300 es
  precision highp float; layout(location=0) in vec2 aP; layout(location=1) in vec2 aZ; uniform vec2 uOff; uniform vec3 uSun; uniform float uS, uS0; uniform int uMode; out vec2 vQ; flat out float vH; flat out vec2 vC;
  void main() { vec2 c = aP / 65535. * uS0, q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float h = aZ.x / 6., r = aZ.y / 20. * 1.08; vC = c; vQ = q; vec2 p; if (uMode == 2) { vec2 a = normalize(uSun.xy), b = vec2(-a.y, a.x); float l = length(uSun.xy) / uSun.z; vH = h * .55 / 250.; p = c - uSun.xy / uSun.z * h * .68 + a * q.x * (r + h * .16 * l) + b * q.y * r; } else { vH = -1.; p = c + q * r * 1.1; } gl_Position = vec4((p + uOff) / uS * 2. - 1., 0., 1.); }`;
  const SHT_F = `#version 300 es
  precision highp float; in vec2 vQ; flat in float vH; flat in vec2 vC; out vec4 o; float hh(vec2 p) { p = fract(p * vec2(.1031, .1130)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); } float ns(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + 1.), f.x), f.y); }
  void main() { float d = length(vQ); if (d > 1.) discard; if (vH < 0.) { o = vec4(0., .55 * (1. - d * d), 0., 1.); return; } float n = ns(vQ * 5. + vC * 3.) * .6 + ns(vQ * 11. + vC) * .4, e = 1. - smoothstep(.55, 1., d + (n - .5) * .5); o = vec4(vH * e * smoothstep(.16, .42, n + .16 * (1. - d)), 0., 0., 1.); }`;
  // ground shadow picture per tile: red = up to what height a spot is in shadow, green = how close a wall is
  const SH_V = `#version 300 es
  precision highp float; layout(location=0) in vec4 a0; layout(location=1) in vec4 a1; layout(location=4) in vec4 aG; uniform vec2 uOff; uniform vec3 uSun; uniform float uS; uniform int uMode; out vec2 vR;
  vec2 dec(vec2 q) { return q / 20. - 400.; }
  void main() { float e = float(gl_VertexID & 1), u = float(gl_VertexID >> 1); vec2 p0 = dec(a0.xy), p1 = dec(a0.zw), d = normalize(p1 - p0), n = vec2(d.y, -d.x), p = mix(p0, p1, e); float H = a1.y * .02, k = u;
    if (aG.z > .5) { gl_Position = vec4(3.); return; }
    if (uMode == 0) { p -= uSun.xy / uSun.z * H * k; vR = vec2(H / 250. * (1. - k), 0.); } else { if (a1.x > 200.) { gl_Position = vec4(3.); return; } p += n * 6. * k + d * (e * 2. - 1.) * 3. * k - n * .6; vR = vec2(0., 1. - k); }
    gl_Position = vec4((p + uOff) / uS * 2. - 1., 0., 1.); }`;
  const SHR_V = `#version 300 es
  precision highp float; layout(location=0) in vec4 a0; layout(location=3) in vec4 aN; uniform vec2 uOff; uniform float uS; out vec2 vR;
  void main() { vR = vec2((aN.w > 39. ? a0.z : a0.w) * .02 / 250., 1.); gl_Position = vec4((a0.xy / 20. - 400. + uOff) / uS * 2. - 1., 0., 1.); }`;
  const SH_F = `#version 300 es
  precision highp float; in vec2 vR; out vec4 o; void main() { o = vec4(vR, 0., 1.); }`;

  const mul = (a, b) => { const o = new Float64Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  function inv(m) { const a = Array.from(m), o = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; for (let c = 0; c < 4; c++) { let p = c; for (let r = c + 1; r < 4; r++) if (Math.abs(a[c * 4 + r]) > Math.abs(a[c * 4 + p])) p = r; if (p !== c) for (let k = 0; k < 4; k++) { [a[k * 4 + c], a[k * 4 + p]] = [a[k * 4 + p], a[k * 4 + c]]; [o[k * 4 + c], o[k * 4 + p]] = [o[k * 4 + p], o[k * 4 + c]]; } const d = a[c * 4 + c]; for (let k = 0; k < 4; k++) { a[k * 4 + c] /= d; o[k * 4 + c] /= d; } for (let r = 0; r < 4; r++) if (r !== c) { const f = a[c * 4 + r]; for (let k = 0; k < 4; k++) { a[k * 4 + r] -= f * a[k * 4 + c]; o[k * 4 + r] -= f * o[k * 4 + c]; } } } return o; }

  class City {
    constructor(glm) { this.glm = glm; this.map = glm._gl; this.tiles = new Map(); this.focus = null; this.fk = 0; this.gl = null; this.ready = false; this.dead = false; this.busy = 0; this.t = 0; this.fade = 0; this.cut = 0;
      const m = this.map; this.had = new Set(); this.onPic = (p) => { const k = p.type + (p.i ?? ""); if (this.had.has(k)) return; this.had.add(k); /* another map asked for them */ (this.pics ||= []).push(p); m.triggerRepaint(); }; this.onBad = (e) => this.fail(e); picOn.add(this.onPic); picBad.add(this.onBad);
      m.on("style.load", () => this.addLayers()); m.on("move", () => this.want()); m.on("moveend", () => this.want()); m.on("remove", () => this.stop());
      m.getCanvas().addEventListener("webglcontextrestored", () => { for (const t of this.tiles.values()) t.gone = true; this.tiles.clear(); this.gl = null; this.win = this.nsh = this.fbo = null; this.tex = this.leaf = null; this.full = false; this.got = 0; this.had.clear(); this.ready = false; this.pics = null; this.fade = 0; this.hid = false; this.begin(); });
      this.begin(); }
    stop() { this.dead = true; picOn.delete(this.onPic); picBad.delete(this.onBad); this.drop(); this.tiles.clear(); this.pics = null; }
    // give everything back to the graphics card
    drop() { const gl = this.gl; if (!gl || gl.isContextLost()) return; for (const t of this.tiles.values()) this.free(t); for (const x of [this.tex, ...(this.leaf || []), this.nsh?.sh]) if (x) gl.deleteTexture(x); if (this.fbo) gl.deleteFramebuffer(this.fbo); for (const k of this.kinds || []) { gl.deleteBuffer(k.vb); gl.deleteBuffer(k.ib); } for (const p of Object.values(this.P || {})) { gl.deleteProgram(p.p); for (const h of p.p.sh || []) gl.deleteShader(h); } this.tex = this.leaf = this.nsh = this.fbo = null; this.kinds = []; }
    fail(e) { if (this.dead) return; console.info("3D city off:", e && e.message || e); this.stop(); this.show(true); for (const [id, v] of this.lines || []) try { this.map.setPaintProperty(id, "line-opacity", v ?? null); } catch {} for (const l of ["sg-city", "sg-dusk", "sg-ground"]) try { if (this.map.getLayer(l)) this.map.removeLayer(l); } catch {} }
    async begin() { if (this.dead) return; if (this.map.getZoom() < MIN_Z) { this.map.once("moveend", () => this.begin()); return; }
      try { ask({ type: "pictures", url: `city/town-${SIZE}.webp?v=${V}`, mask: `city/town-mask.webp?v=${V}`, size: SIZE, trees: `city/trees-${small || weak ? 128 : 256}.webp?v=${V}`, cell: small || weak ? 128 : 256 }); piecesP ||= fetch(`city/t/list.json?v=${V}`).then((r) => r.ok ? r.json() : []).then((l) => new Set(l)).catch(() => new Set()); this.pieces = await piecesP; propsP ||= fetch(`city/props.json?v=${V}`).then((r) => { if (!r.ok) throw new Error("props " + r.status); return r.json(); }); this.propData = await propsP;
        tileUrl ||= fetch("https://tiles.openfreemap.org/planet").then((r) => r.json()).then((j) => j.tiles[0]); this.url = await tileUrl; } catch (e) { propsP = tileUrl = null; this.fail(e); return; }
      if (this.map.isStyleLoaded() || this.map.getLayer("background")) this.addLayers(); this.want(); }
    show(on) { const m = this.map, L = "building-3d"; if (!m.getLayer(L)) return; if (!on && !this.hid) { this.op ??= m.getPaintProperty(L, "fill-extrusion-opacity"); m.setPaintProperty(L, "fill-extrusion-opacity", 0); this.hid = true; } else if (!on && performance.now() - (this.chk || 0) > 500) { this.chk = performance.now(); if (m.getPaintProperty(L, "fill-extrusion-opacity") !== 0) m.setPaintProperty(L, "fill-extrusion-opacity", 0); } else if (on && this.hid) { m.setPaintProperty(L, "fill-extrusion-opacity", this.op ?? .6); this.hid = false; } }
    addLayers() { const m = this.map; if (this.dead || !this.propData || !m.getLayer("background")) return; this.hid = false; const at = m.getLayer("building-3d") ? "building-3d" : undefined, self = this, low = m.getStyle().layers.find((l) => /^tunnel_.*rail$/.test(l.id) || l.id === "building-3d")?.id;
      const mk = (id, mode, fn) => ({ id, type: "custom", renderingMode: mode, onAdd(_, gl) { if (self.gl !== gl) try { self.init(gl); } catch (e) { setTimeout(() => self.fail(e)); } }, render(gl, args) { if (self.dead) return; if (self.gl !== gl) try { self.init(gl); } catch (e) { setTimeout(() => self.fail(e)); return; } fn(gl, args?.defaultProjectionData?.mainMatrix || args); } });
      if (!m.getLayer("sg-ground")) m.addLayer(mk("sg-ground", "2d", (gl, M) => self.drawGround(gl, M)), low);
      if (!m.getLayer("sg-city")) m.addLayer(mk("sg-city", "3d", (gl, M) => self.drawCity(gl, M)), at);
      // names of streets and rivers lie on the ground: buildings stand in front of them
      for (const l of m.getStyle().layers) if (l.type === "symbol" && /^(transportation_name|waterway|water_name)$/.test(l["source-layer"] || "")) m.moveLayer(l.id, "sg-city");
      this.lines = [];
      for (const l of m.getStyle().layers) if (l.type === "line" && this.lines.push([l.id, l.paint?.["line-opacity"]]) && /^tunnel_.*rail$/.test(l.id)) m.setPaintProperty(l.id, "line-opacity", ["interpolate", ["linear"], ["zoom"], 14, .7, 15.5, .28]);
        else if (l.type === "line" && /^(tunnel|road|bridge)_|^sg_lane|^waterway_|^aeroway_/.test(l.id)) m.setPaintProperty(l.id, "line-opacity", /^sg_lane|^waterway|^aeroway/.test(l.id) ? 0 : ["interpolate", ["linear"], ["zoom"], 14.7, 1, 15.6, 0]);   // the drawn roads take over from the map's white ones
      if (!m.getLayer("sg-dusk")) m.addLayer({ id: "sg-dusk", type: "background", paint: { "background-color": "#2a3044", "background-opacity": 0, "background-opacity-transition": { duration: 0 }, "background-color-transition": { duration: 0 } } }, "sg-ground");   // evening light on the plain map around the city
      this.dusk();
      if (!this.glm._dark) m.setPaintProperty("background", "background-color", "#dfe2ca");   // land beyond the drawn part, close to its lawns
      if (this.ready) this.show(false); }
    // the plain map outside the drawn part takes the evening light too
    dusk() { const m = this.map; if (this.dead || !m.getLayer("sg-dusk")) return; const V = SgSky.view(), k = this.glm._dark ? 0 : Math.max(V.dusk * .16, Math.min(1, V.night * 1.35)), c = V.fog.map((v, i) => Math.round(255 * Math.min(1, v * (.55 + .3 * (1 - V.night)) + V.glow[i] * .35))); m.setPaintProperty("sg-dusk", "background-color", `rgb(${c})`); m.setPaintProperty("sg-dusk", "background-opacity", k); m.triggerRepaint(); }
    prog(v, f) { const gl = this.gl, p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); (p.sh ||= []).push(h); } gl.linkProgram(p); return { p, u: null }; }
    use(P) { const gl = this.gl; if (!P.u) { if (!gl.getProgramParameter(P.p, gl.LINK_STATUS)) { if (gl.isContextLost()) return null; throw new Error("shader " + P.p.sh.map((h) => gl.getShaderInfoLog(h)).join(" ") + gl.getProgramInfoLog(P.p)); } P.u = {}; const n = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(P.p, i); P.u[a.name.replace("[0]", "")] = gl.getUniformLocation(P.p, a.name); } } gl.useProgram(P.p); return P.u; }
    init(gl) { if (!(gl instanceof WebGL2RenderingContext)) throw new Error("needs WebGL2"); this.gl = gl; this.P = { wall: this.prog(WALL_V, WALL_F), roof: this.prog(ROOF_V, ROOF_F), prop: this.prog(PROP_V, PROP_F), ground: this.prog(GROUND_V, GROUND_F), sh: this.prog(SH_V, SH_F), shr: this.prog(SHR_V, SH_F), tree: this.prog(TREE_V, TREE_F), sht: this.prog(SHT_V, SHT_F) }; this.leaf = null; this.tex = null; this.got = 0;
      this.kinds = ["lift", "tank", "cool", "solar", "acs", "mast"].map((k) => { const d = this.propData[k], n = d.p.length / 3, b = new ArrayBuffer(n * 12), v = new DataView(b); for (let i = 0; i < n; i++) { v.setInt16(i * 12, d.p[i * 3], true); v.setInt16(i * 12 + 2, -d.p[i * 3 + 1], true); v.setInt16(i * 12 + 4, d.p[i * 3 + 2], true); v.setInt8(i * 12 + 6, d.n[i * 3]); v.setInt8(i * 12 + 7, -d.n[i * 3 + 1]); v.setInt8(i * 12 + 8, d.n[i * 3 + 2]); for (let j = 0; j < 3; j++) v.setUint8(i * 12 + 9 + j, d.c[i * 3 + j]); } return { vb: this.buf(gl.ARRAY_BUFFER, b), ib: this.buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(d.i)), n: d.i.length }; }); }
    buf(t, d) { const gl = this.gl, b = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; }
    // pictures arrive one by one; one upload per frame keeps the map smooth
    feed() { const gl = this.gl, p = this.pics?.shift(); if (!p) return; if (p.type === "trees") { const mk = (d) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, p.w, p.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(d)); gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAX_LEVEL, 3]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }; this.leaf = [mk(p.col), mk(p.shp)]; if (!this.pics.length) this.pics = null; this.map.triggerRepaint(); return; } const T = gl.TEXTURE_2D_ARRAY; gl.activeTexture(gl.TEXTURE0);
      if (!this.tex) { this.tex = gl.createTexture(); gl.bindTexture(T, this.tex); gl.texStorage3D(T, Math.log2(p.size) + 1, gl.RGBA8, p.size, p.size, p.n); gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const a = gl.getExtension("EXT_texture_filter_anisotropic"); if (a) gl.texParameterf(T, a.TEXTURE_MAX_ANISOTROPY_EXT, small ? 4 : 8); }
      gl.bindTexture(T, this.tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null); gl.texSubImage3D(T, 0, 0, 0, p.i, p.size, p.size, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(p.data));
      if (++this.got === p.n) { gl.generateMipmap(T); if (!this.pics.length) this.pics = null; this.full = true; } this.map.triggerRepaint(); }
    // which tiles to have: those in view, nearest first
    want() { if (this.dead || !this.url || this.map.getZoom() < MIN_Z) return; const m = this.map, c = m.getCenter(), mx = (c.lng + 180) / 360 * NT, my = (1 - Math.log(Math.tan(c.lat * RAD) + 1 / Math.cos(c.lat * RAD)) / Math.PI) / 2 * NT, b = m.getBearing() * RAD, reach = Math.min(3.2, .35 + 1500 * 2 ** (14 - m.getZoom()) * (innerHeight / 800) / 1000 * (1 + m.getPitch() / 40)), out = [];
      // look a little ahead: far things matter in the viewing direction
      const fx = mx + Math.sin(b) * reach * .28, fy = my - Math.cos(b) * reach * .28;
      // pieces outside the picture come last (judged by the last frame drawn)
      const seen = (x, y) => !this.M || this.inView(mul(this.M, Float64Array.from([1 / NT, 0, 0, 0, 0, 1 / NT, 0, 0, 0, 0, 0, 0, x / NT, y / NT, 0, 1])), 0, 0, 1, 1, 0);
      for (let x = Math.floor(fx - reach); x <= fx + reach; x++) for (let y = Math.floor(fy - reach); y <= fy + reach; y++) { const dx = Math.max(x - mx, 0, mx - x - 1), dy = Math.max(y - my, 0, my - y - 1), d = Math.hypot(dx, dy), ah = (x + .5 - mx) * Math.sin(b) - (y + .5 - my) * Math.cos(b); if (d > reach || (ah < -.9 && d > .25 && !(this.M && seen(x, y)))) continue; out.push([d - ah * .08 + (seen(x, y) ? 0 : 1.5), x, y]); }
      out.sort((p, q) => p[0] - q[0]); this.near = out.slice(0, this.level ? Math.min(4, MAX_TILES) : MAX_TILES).map(([, x, y]) => x + "/" + y); this.load(); }
    load() { const cap = small ? 1 : 2; for (const id of this.near) { if (this.busy >= cap) break; if (this.tiles.has(id)) continue; const [x, y] = id.split("/").map(Number), t = { id, x, y, state: "load" }; this.tiles.set(id, t); this.busy++;
        ask({ type: "tile", url: this.url.replace("{z}", Z).replace("{x}", x).replace("{y}", y), x, y, own: this.pieces?.has(id) ? new URL(`city/t/${x}-${y}.bin.gz?v=${V}`, location.href).href : null, gnd: this.pieces?.has(id) ? new URL(`city/t/${x}-${y}.webp?v=${V}`, location.href).href : null }, { ok: (d) => { this.busy--; if (this.dead || t.gone) return; t.d = d; t.state = "up"; this.map.triggerRepaint(); this.load(); }, no: () => { this.busy--; t.state = "bad"; setTimeout(() => { if (this.tiles.get(id) === t) this.tiles.delete(id); this.want(); }, 5000); this.load(); } }); }
      const keep = new Set(this.near); if (this.tiles.size > MAX_TILES + 4) for (const [id, t] of this.tiles) if (!keep.has(id) && (t.state === "on" || t.state === "up") && this.tiles.size > MAX_TILES + 3) { this.free(t); this.tiles.delete(id); } }
    free(t) { const gl = this.gl; t.gone = true; t.d = null; if (!gl || !t.b) return; for (const b of Object.values(t.b)) gl.deleteBuffer(b); for (const v of Object.values(t.v || {})) if (v) gl.deleteVertexArray(v); if (t.sh) gl.deleteTexture(t.sh); if (t.ur) gl.deleteTexture(t.ur); }
    // send one tile's buffers to the graphics card, one piece per frame
    upload() { const gl = this.gl; for (const id of this.near || []) { const t = this.tiles.get(id); if (!t || t.state !== "up") continue; const d = t.d, A = gl.ARRAY_BUFFER, E = gl.ELEMENT_ARRAY_BUFFER; t.step = (t.step || 0) + 1; t.b ||= {}; t.v ||= {};
        if (t.step === 1) { t.b.ground = this.buf(A, d.ground); t.b.gi = this.buf(E, new Uint8Array(d.gi)); }
        else if (t.step === 2) { t.b.walls = this.buf(A, d.walls); t.b.roofs = this.buf(A, d.roofs); }
        else { t.b.ri = this.buf(E, new Uint8Array(d.ri)); t.b.props = this.buf(A, d.props); t.S = d.S; t.maxH = d.maxH; t.cells = d.cells; t.ng = d.ng; t.r16 = d.r16; t.pr = d.pr; t.nw = d.nw; t.trees = new Float32Array(d.trees); t.own = d.own; t.nt = d.nt; if (d.nt) { t.b.tr = this.buf(A, d.tr); t.tr = new Uint8Array(d.tr); } t.nri = t.cells.reduce((s, v, i) => s + (i % 4 === 3 ? v : 0), 0);
          gl.activeTexture(gl.TEXTURE0); t.ur = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t.ur); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); t.gnd = !!d.gnd; if (d.gnd) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 512, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(d.gnd)); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 32, 32, 0, gl.RED, gl.UNSIGNED_BYTE, d.urban); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
          this.vaos(t); t.d = null; t.state = "on"; t.t0 = 0; for (const o of this.tiles.values()) if (Math.abs(o.x - t.x) < 2 && Math.abs(o.y - t.y) < 2) o.shOk = false; window.dispatchEvent(new CustomEvent("sgcity", { detail: this.map })); }
        this.map.triggerRepaint(); return true; } }
    vaos(t) { const gl = this.gl, A = gl.ARRAY_BUFFER, U = gl.UNSIGNED_SHORT, B = gl.UNSIGNED_BYTE, on = (i, n, ty, norm, st, off, div) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, ty, norm, st, off); if (div) gl.vertexAttribDivisor(i, 1); }, oni = (i, n, ty, st, off, div) => { gl.enableVertexAttribArray(i); gl.vertexAttribIPointer(i, n, ty, st, off); if (div) gl.vertexAttribDivisor(i, 1); };
      this.wallAt = (first) => { const s = 28, f = first * s; on(0, 4, U, false, s, f, 1); on(1, 4, U, false, s, f + 8, 1); on(2, 4, B, true, s, f + 16, 1); oni(3, 4, B, s, f + 20, 1); on(4, 4, B, false, s, f + 24, 1); };
      gl.bindVertexArray(t.v.wall = gl.createVertexArray()); gl.bindBuffer(A, t.b.walls); this.wallAt(0);
      gl.bindVertexArray(t.v.roof = gl.createVertexArray()); gl.bindBuffer(A, t.b.roofs); on(0, 4, U, false, 20, 0); on(1, 2, U, false, 20, 8); on(2, 4, B, true, 20, 12); on(3, 4, gl.BYTE, false, 20, 16); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, t.b.ri);
      gl.bindVertexArray(t.v.ground = gl.createVertexArray()); gl.bindBuffer(A, t.b.ground); on(0, 2, U, false, 20, 0); on(1, 4, gl.SHORT, false, 20, 4); on(2, 1, U, false, 20, 10); oni(3, 4, B, 20, 12); on(4, 4, B, true, 20, 16); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, t.b.gi);
      this.kinds.forEach((k, i) => { if (!t.pr[i * 2 + 1]) return; gl.bindVertexArray(t.v["p" + i] = gl.createVertexArray()); gl.bindBuffer(A, k.vb); on(0, 3, gl.SHORT, false, 12, 0); on(1, 3, gl.BYTE, true, 12, 6); on(2, 3, B, true, 12, 9); const o = t.pr[i * 2] * 16; gl.bindBuffer(A, t.b.props); on(3, 4, U, false, 16, o, 1); on(4, 2, U, false, 16, o + 8, 1); gl.enableVertexAttribArray(5); gl.vertexAttribPointer(5, 2, gl.SHORT, false, 16, o + 12); gl.vertexAttribDivisor(5, 1); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, k.ib); });
      if (t.nt) { gl.bindVertexArray(t.v.tree = gl.createVertexArray()); gl.bindBuffer(A, t.b.tr); on(0, 2, U, false, 8, 0, 1); on(1, 2, B, false, 8, 4, 1); on(2, 2, B, false, 8, 6, 1); }
      gl.bindVertexArray(null); }
    shadow(t, size, win) { const gl = this.gl, fb0 = gl.getParameter(gl.FRAMEBUFFER_BINDING), vp = gl.getParameter(gl.VIEWPORT); if (!t.sh || t.shSize !== size) { if (t.sh) gl.deleteTexture(t.sh); t.sh = gl.createTexture(); t.shSize = size; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.sh); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG8, size, size); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); }
      this.fbo ||= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.sh, 0); gl.viewport(0, 0, size, size); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.STENCIL_TEST); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.colorMask(true, true, true, true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE);
      const near = win ? win.near : [...this.tiles.values()].filter((o) => o.state === "on" && Math.abs(o.x - t.x) < 2 && Math.abs(o.y - t.y) < 2), S = win ? win.W : t.S, off = (o) => win ? [(o.x - win.x0) * o.S, (o.y - win.y0) * o.S] : [(o.x - t.x) * t.S, (o.y - t.y) * t.S]; let u = this.use(this.P.sh); if (u) { gl.uniform3fv(u.uSun, this.sun); gl.uniform1f(u.uS, S); for (const o of near) { gl.uniform2f(u.uOff, ...off(o)); gl.bindVertexArray(o.v.wall); for (const m of [0, 1]) { gl.uniform1i(u.uMode, m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, o.nw); } } }
      u = this.use(this.P.shr); if (u) { gl.uniform1f(u.uS, S); for (const o of near) { gl.uniform2f(u.uOff, ...off(o)); gl.bindVertexArray(o.v.roof); if (o.nri) gl.drawElements(gl.TRIANGLES, o.nri, o.r16 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, 0); } }
      u = this.use(this.P.sht); if (u) { gl.uniform3fv(u.uSun, this.sun); gl.uniform1f(u.uS, S); for (const o of near) { if (!o.nt) continue; gl.uniform2f(u.uOff, ...off(o)); gl.uniform1f(u.uS0, o.S); gl.bindVertexArray(o.v.tree); for (const m of [2, 3]) { gl.uniform1i(u.uMode, m); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, o.nt); } } }
      gl.bindVertexArray(null); gl.blendEquation(gl.FUNC_ADD); gl.bindFramebuffer(gl.FRAMEBUFFER, fb0); gl.viewport(...vp); t.shOk = true; }
    // a finer shadow picture of the ~700 m around the middle, for close views
    nearShadow() { const gl = this.gl, m = this.map, c = m.getCenter(), z = m.getZoom(), W = 720; if (z < 16 || weak || this.level > 1) { this.win = null; return; } const t0 = this.list[0]; if (!t0) return; const X = (c.lng + 180) / 360 * NT, Y = (1 - Math.log(Math.tan(c.lat * RAD) + 1 / Math.cos(c.lat * RAD)) / Math.PI) / 2 * NT, on = [...this.tiles.values()].filter((t) => t.state === "on").length, w = this.win;
      if (w && w.on === on && Math.hypot(X - w.X, Y - w.Y) * t0.S < 130) return; const x0 = X - W / 2 / t0.S, y0 = Y - W / 2 / t0.S; this.nsh ||= { sh: null }; const near = [...this.tiles.values()].filter((o) => o.state === "on" && o.x + 1.05 > x0 && o.x - .05 < x0 + W / t0.S && o.y + 1.05 > y0 && o.y - .05 < y0 + W / t0.S); if (!near.length) return;
      this.shadow(this.nsh, 2048, { near, x0, y0, W }); this.win = { X, Y, x0, y0, W, on }; }
    // Slow device: fewer pieces first, and if that is not enough back to the plain map (for this visit).
    pace(dt) { if (dt >= 100 && !this.slowRun) { this.slowRun = 1; return; } if (document.hidden || !this.map.isMoving()) { this.ema = 0; this.slowN = 0; return; } this.slowRun = dt >= 100 ? 1 : 0; this.ema = this.ema ? this.ema * .94 + dt * .06 : 40; this.slowN = this.ema > 78 ? (this.slowN || 0) + 1 : 0;
      if (this.slowN < 45) return; this.slowN = 0; this.ema = 0; this.level = (this.level || 0) + 1; if (this.level > 2) { try { sessionStorage.setItem("sg-city-off", "1"); } catch {} this.fail("too slow here"); } }
    frame(M) { const first = !this.M; this.M = M; if (first) this.want(); const m = this.map, now = performance.now(), dt = Math.min(100, now - (this.t || now)); this.t = now; this.pace(dt); const V = this.sky = SgSky.view(); this.night = V.night; this.sun = [V.sun[0], -V.sun[1], V.sun[2]]; if (this.sunNo !== V.no) { if (this.sunNo != null) for (const t of this.tiles.values()) t.shOk = false; this.sunNo = V.no; this.win = null; } const z = m.getZoom(), c = m.getCenter(); this.mpp = 40075016.686 * Math.cos(c.lat * RAD) / (512 * 2 ** z); this.zoomK = Math.max(0, Math.min(1, (z - MIN_Z) / .3)); this.time = (this.time || 0) + dt / 1000;
      const f = this.focus && z > 15.8 ? 1 : 0; if (this.fk !== f) { this.fk += Math.sign(f - this.fk) * Math.min(Math.abs(f - this.fk), dt / 700); m.triggerRepaint(); }
      const mPerMerc = 40075016.686 * Math.cos(c.lat * RAD); this.list = []; const px = m.getCanvas(), mx = (c.lng + 180) / 360, my = (1 - Math.log(Math.tan(c.lat * RAD) + 1 / Math.cos(c.lat * RAD)) / Math.PI) / 2;
      const D = 1.5 * (px.clientHeight || 800) * this.mpp; this.D = D;
      for (const t of this.tiles.values()) { if (t.state !== "on" || (this.level && !this.near.includes(t.id))) continue; const s = 1 / NT / t.S, X = t.x / NT, Y = t.y / NT, L = Float64Array.from([s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1 / mPerMerc, 0, X, Y, 0, 1]), T = mul(M, L); t.M = new Float32Array(T); const I = inv(T), w = I[11]; t.eye = [I[8] / w, I[9] / w, I[10] / w]; t.T = T; t.cx = (mx - X) / s; t.cy = (my - Y) / s;
        if (!this.inView(T, 0, 0, t.S, t.S, t.maxH + 6)) continue; t.dist = Math.hypot(Math.max(0, -t.cx, t.cx - t.S), Math.max(0, -t.cy, t.cy - t.S)); if (!t.t0) { t.t0 = now; } t.rise = this.first ? Math.min(1, (now - t.t0) / 650) : 1; t.rise = 1 - (1 - t.rise) ** 3; if (t.rise < 1) m.triggerRepaint();
        this.list.push(t); }
      this.list.sort((a, b) => a.dist - b.dist); const want = (t) => z > 15.6 && t.dist < 700 && !weak && !this.level ? 2048 : 1024; let n = 0; for (const t of this.list) if (!t.sh || !t.shOk || (t.shSize !== want(t) && !m.isMoving())) { if (n++ && t.sh) { m.triggerRepaint(); break; } this.shadow(t, want(t)); } this.nearShadow(); }
    // which neighbours are missing (0 = there, 1 = missing), changing gently
    rim(t) { const has = (x, y) => { const n = this.tiles.get(t.x + x + "/" + (t.y + y)); return n && n.state === "on" && (!this.level || this.near.includes(n.id)) ? 0 : 1; }, to = [has(-1, 0), has(0, -1), has(1, 0), has(0, 1), has(-1, -1), has(1, -1), has(1, 1), has(-1, 1)], k = Math.min(1, (this.t - (t.et || 0)) / 600); t.et = this.t;
      if (!t.e) t.e = to; else for (let i = 0; i < 8; i++) if (t.e[i] !== to[i]) { t.e[i] += Math.sign(to[i] - t.e[i]) * Math.min(k, Math.abs(to[i] - t.e[i])); this.map.triggerRepaint(); } }
    inView(T, x0, y0, x1, y1, h) { const out = [0, 0, 0, 0, 0]; for (let i = 0; i < 8; i++) { const x = i & 1 ? x1 : x0, y = i & 2 ? y1 : y0, z = i & 4 ? h : 0, X = T[0] * x + T[4] * y + T[8] * z + T[12], Y = T[1] * x + T[5] * y + T[9] * z + T[13], W = T[3] * x + T[7] * y + T[11] * z + T[15]; if (X < -W) out[0]++; if (X > W) out[1]++; if (Y < -W) out[2]++; if (Y > W) out[3]++; if (W <= 0) out[4]++; } return !out.some((n) => n === 8); }
    common(u, t) { const gl = this.gl, n = this.night; gl.uniformMatrix4fv(u.uM, false, t.M); gl.uniform1f(u.uS, t.S); gl.uniform1f(u.uNight, n); gl.uniform1f(u.uRise, Math.max(.02, t.rise * this.zoomK)); gl.uniform1f(u.uTime, this.time % 3000); gl.uniform1f(u.uMpp, this.mpp); gl.uniform3fv(u.uEye, t.eye); gl.uniform3fv(u.uSun, this.sun); const V = this.sky; gl.uniform3fv(u.uFogC, V.fog); gl.uniform3fv(u.AMB, V.amb); gl.uniform3fv(u.SUNC, V.sunC); gl.uniform3fv(u.uSkyH, V.h); gl.uniform3fv(u.uSkyZ, V.z); gl.uniform3fv(u.uGlow, V.glow); gl.uniform2f(u.uSunAz, V.az[0], -V.az[1]); gl.uniform1f(u.uLit, V.lit); const D = this.D; gl.uniform4f(u.uFog, Math.max(D * 1.5, 520), Math.max(D * 5.2, 2500), .78 + .02 * n, .8 - .02 * n); gl.uniform2f(u.uIdx, t.x % 64, t.y % 64); if (u.uOwn) gl.uniform1f(u.uOwn, t.own ? 1 : 0); if (u.uTex) gl.uniform1i(u.uTex, 0);
      const f = this.focus || this.lastF; if (f && this.fk > 0) { this.lastF = f; const s = 1 / NT / t.S, x = ((f[0] + 180) / 360 - t.x / NT) / s, y = ((1 - Math.log(Math.tan(f[1] * RAD) + 1 / Math.cos(f[1] * RAD)) / Math.PI) / 2 - t.y / NT) / s, dx = t.eye[0] - x, dy = t.eye[1] - y, l = Math.hypot(dx, dy) || 1; gl.uniform4f(u.uFocus, x, y, 0, this.fk * this.fk * (3 - 2 * this.fk) * (1 - Math.min(1, Math.max(0, (Math.hypot(t.cx - x, t.cy - y) - 260) / 200)))); gl.uniform4f(u.uCut, dx / l, dy / l, t.eye[2] / l, l); } else gl.uniform4f(u.uFocus, 0, 0, 0, 0);
      const w = this.win; if (w) gl.uniform4f(u.uWin, (w.x0 - t.x) * t.S, (w.y0 - t.y) * t.S, 1 / w.W, w.W / 2048); else gl.uniform4f(u.uWin, 0, 0, 0, 0); gl.uniform1f(u.uTx, t.S / t.shSize); gl.uniform1i(u.uShadowN, 3); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, w ? this.nsh.sh : t.sh); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t.sh); }
    drawGround(gl, M) { try { if (this.pics) this.feed(); else this.upload(); if (!this.full || this.map.getZoom() < MIN_Z) { this.list = []; if (this.first) this.show(true); return; } this.frame(M); if (!this.list.length) return;
        if (!this.ready) { this.ready = true; this.first = false; } this.show(false); this.fade = Math.min(1, this.fade + .06); if (this.fade < 1) this.map.triggerRepaint();
        const u = this.use(this.P.ground); if (!u) return; gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.STENCIL_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.colorMask(true, true, true, true);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tex); gl.uniform1i(u.uTex, 0); gl.uniform1i(u.uShadow, 1); gl.uniform1i(u.uUrban, 2);
        for (const t of this.list) { this.common(u, t); gl.uniform1f(u.uFade, Math.min(this.fade, this.zoomK * 1.2)); gl.uniform1f(u.uGnd, t.gnd ? 1 : 0); this.rim(t); gl.uniform4f(u.uEdge, t.e[0], t.e[1], t.e[2], t.e[3]); gl.uniform4f(u.uCorner, t.e[4], t.e[5], t.e[6], t.e[7]); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t.ur); gl.bindVertexArray(t.v.ground); gl.drawElements(gl.TRIANGLES, t.ng, gl.UNSIGNED_INT, 0); }
        gl.bindVertexArray(null); gl.activeTexture(gl.TEXTURE0); } catch (e) { setTimeout(() => this.fail(e)); } }
    drawCity(gl) { if (!this.ready || !this.list?.length) return; try {
        gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.disable(gl.STENCIL_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.colorMask(true, true, true, true); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tex);
        for (const t of this.list) { t.runs = []; const C = t.S / 4; for (let i = 0; i < 16; i++) { const cy = i >> 2, cx = cy % 2 ? 3 - i % 4 : i % 4; if (!this.inView(t.T, cx * C - 90, cy * C - 90, (cx + 1) * C + 90, (cy + 1) * C + 90, t.maxH + 6)) continue; const c = t.cells.slice(i * 4, i * 4 + 4), l = t.runs[t.runs.length - 1]; if (l && l.i === i - 1) { if (c[1]) { if (!l.nw) l.w = c[0]; l.nw = c[0] + c[1] - l.w; } if (c[3]) { if (!l.nr) l.r = c[2]; l.nr = c[2] + c[3] - l.r; } l.i = i; } else t.runs.push({ i, w: c[0], nw: c[1], r: c[2], nr: c[3] }); } }
        let u = this.use(this.P.wall); if (!u) return; gl.uniform1i(u.uTex, 0); gl.uniform1i(u.uShadow, 1); gl.uniform2fv(u.uTile, [2, 4, 2, 4, 1, 4, 2, 4, 8, 4, 2, 4, 1, 2, 1, 2, 2, 2, 4, 3, 3, 1, 3, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 4, 1, 4, 4, 4, 8, 4, 2, 4, 1, 2, 1, 1, 1, 1, 1, 1]);
        for (const t of this.list) { this.common(u, t); gl.bindVertexArray(t.v.wall); gl.bindBuffer(gl.ARRAY_BUFFER, t.b.walls); for (const r of t.runs) if (r.nw) { this.wallAt(r.w); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, r.nw); } this.wallAt(0); }
        u = this.use(this.P.roof); if (!u) return; gl.uniform1i(u.uTex, 0); gl.uniform1i(u.uShadow, 1); for (const t of this.list) { this.common(u, t); gl.bindVertexArray(t.v.roof); for (const r of t.runs) if (r.nr) gl.drawElements(gl.TRIANGLES, r.nr, t.r16 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, r.r * (t.r16 ? 2 : 4)); }
        if (this.mpp < 3.2 && !this.level) { u = this.use(this.P.prop); if (!u) return; gl.uniform1i(u.uShadow, 1); for (const t of this.list) { if (t.dist > 1500) continue; this.common(u, t); this.kinds.forEach((k, i) => { const n = t.pr[i * 2 + 1]; if (!n) return; gl.bindVertexArray(t.v["p" + i]); gl.drawElementsInstanced(gl.TRIANGLES, k.n, gl.UNSIGNED_SHORT, 0, n); }); } }
        this.drawTrees(gl); gl.bindVertexArray(null); if (!this.first) { this.first = true; } } catch (e) { setTimeout(() => this.fail(e)); } }
  }
  City.prototype.drawTrees = function (gl) { if (!this.leaf) return; const u = this.use(this.P.tree); if (!u) return; const b = this.map.getBearing() * RAD, L = this.glm._leaves, far = this.level || weak ? 900 : small ? 1500 : 2600; gl.uniform1i(u.uShadow, 1); gl.uniform1i(u.uTree, 4); gl.uniform1i(u.uShape, 5); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, this.leaf[0]); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, this.leaf[1]); gl.uniform2f(u.uRight, Math.cos(b), Math.sin(b));
    // a tree smaller than a few pixels is drawn for its neighbours too
    const px = (this.map.getCanvas().clientHeight || 800) * 1.5, keep = (px / (small ? 9 : 7)) ** 2; gl.uniform1f(u.uKeep, keep);
    for (const t of this.list) { if (!t.nt || t.dist > far * 1.6 + this.D) continue; this.common(u, t); gl.uniform4f(u.uNear, 0, 0, 46, L ? Math.min(1, L.k * 1.02) : 0); gl.bindVertexArray(t.v.tree); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, t.nt); }
    gl.activeTexture(gl.TEXTURE0); };
  window.City3D = { old,
    own: (map) => { const s = states.get(map); return !!(s?.ready && !s.dead && s.leaf); },
    state: (map) => states.get(map), active: (map) => !!(states.get(map)?.ready && !states.get(map).dead),
    // keep this spot (lng, lat) in sight: buildings in front of it sink; null = none
    focus(map, ll) { const s = states.get(map); if (s) s.focus = ll; },
    trees(map, cx, cy, far, full) { const s = states.get(map), out = []; if (!s?.ready) return null; const k = RAD * R, cos = Math.cos(ORIGIN.lat * RAD); for (const t of s.tiles.values()) { if (t.state !== "on") continue; const lng0 = t.x / NT * 360 - 180, lat0 = Math.atan(Math.sinh(Math.PI * (1 - 2 * t.y / NT))) / RAD, x0 = (lng0 - ORIGIN.lng) * k * cos, y0 = (lat0 - ORIGIN.lat) * k; if (cx < x0 - far || cx > x0 + t.S + far || cy > y0 + far || cy < y0 - t.S - far) continue; for (let i = 0; i < t.trees.length; i += 2) { const x = x0 + t.trees[i], y = y0 - t.trees[i + 1]; if (Math.abs(x - cx) < far && Math.abs(y - cy) < far) { if (full) { const v = t.tr; if (v) out.push(x, y, v[i * 4 + 4] / 6, v[i * 4 + 5] / 20, v[i * 4 + 6]); } else out.push(x, y); } } } return out; },
  };
  try { if (sessionStorage.getItem("sg-city-off")) return; } catch {}
  if (old || typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") return;
  setInterval(() => { if (typeof _sgGLMaps === "undefined") return; _sgGLMaps.forEach((m) => { if (!states.has(m._gl)) states.set(m._gl, new City(m)); }); }, 400);
})();
