Source of the /draft/ page: one move from Asia at night to Dotonbori, into the camera, and into the photo room. Not linked, noindex.

Build: NODE_PATH with three + esbuild, then `esbuild scripts/draft-room/app.src.js --bundle --minify --format=esm --outfile=draft/app.js`.
Raise `V` in app.src.js and `?v=` in draft/index.html with every publish: the host caches files for up to a year.

- `maps.py` + `reg.py`: night maps (m0, m1 NASA Black Marble; m2-m4 the same places redrawn with an image model over exact map renders, alignment checked) and clouds.
- `fetch.py`, `tex.py`, `signs.py`, `depth.py`, `ext.py`, `city4.py`: the descent. Real footprints, heights and streets (OpenStreetMap), path traced in Blender 5.2;
  the photograph is put up as relief from an estimated depth map, and the last frame is the photograph itself. Frames `draft/seq/cw` (16:9) and `ct` (1:2).
- `cam2.py`: the camera, modelled and path traced; the opening is see-through so the live room shows in the lens. Frames `draft/seq/kw` and `kt`.
- `post.py`, `enc2.py`: tone, glow and WebP. `room4.py`, `enc.py`: the room and its light, one bake per photo.
- Tests: `act.js`, `shots.js`, `perf.js`.
Large working files (EXR, map data) are only on the server in /mnt/hdd/scratch/combo and room4.

Second round (2026-12-22): `city5.py` (descent without the bent photo or motion blur; the lens loses focus), `post5.py` (crossfade while out of focus; the photo is only scaled and defocused),
`enc5.py` (files 27-84 of `cw`/`ct`; 0-26 are frames 0-52 of `city4.py`). Viewfinder and shutter: `#vf` in the page. `size.js` tests that the canvas is never stretched.

Third round (2026-12-22): nothing plays stored frames near the photo any more, so it cannot stop and go.
- City: 89 stored pictures (`draft/seq/aw` 16:9, `at` 1:2, made by `enc6.py`); the page blends the two nearest and moves each to the exact position in between.
- The Dotonbori photo is drawn live and focused with `draft/focus/0-11.webp`. Camera: `cam3.py` + `cam3x.py` export `draft/cam3.glb`, drawn live by `cam.js`; the whole body comes apart. Viewfinder and shutter are gone.
- Pixels: `prep6.py px` makes `draft/px` (96x96 cells, each one of 109 portfolio photos). The zoom ends on one cell, which is the first Japan photo of the room.
- `smooth.js <url> <from> <to> <px>` measures how even the picture moves per scroll step; `film.js` records the page at 60 fps. The old sequences `cw ct kw kt` are out of the repo (last in 7b45aab); the host still has them.

Fourth round (2026-12-22): no blur anywhere, and the text of the site.
- The flight (`city6.py`, places in `path6.py` / `path7.py`): the photograph stands over the canal as a lit screen and the camera flies up to it until it fills the window. 127 pictures per format in
  `draft/seq/bw` (16:9) and `bt` (1:2), each with a depth picture `d<n>.webp` (`post6.py`, `post7.sh`). For every place in between, the page follows each ray to the surface in the two nearest pictures (`find` in app.src.js).
  The city of the 3D scene already shows through the clouds while the map still zooms, so the view never goes blank. `pj.py` writes `path.json` for the page.
- Photos in the room dissolve in place. `draft/focus` and the sequences `aw at` are out of the repo (last in 558a95a); the host still has them.
- After the scroll: stories, archive (all 109, filter by country), about, contact form (same Formspree form as contact.jsx), footer. Text comes from the live site. `join.js`, `full.js`: pictures of these parts.
