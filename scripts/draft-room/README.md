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
