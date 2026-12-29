Source of the 3D homepage (/): one move from Asia at night to Dotonbori, into the camera, and into the photo room. Files in room/. Up to the eighth round it was /draft/.

Build: NODE_PATH with three + esbuild, then `esbuild scripts/draft-room/app.src.js --bundle --minify --format=esm --outfile=room/app.js`.
Raise `V` in app.src.js and `?v=` in index.html with every publish: the host caches files for up to a year.

- `maps.py` + `reg.py`: night maps (m0, m1 NASA Black Marble; m2-m4 the same places redrawn with an image model over exact map renders, alignment checked) and clouds.
- `fetch.py`, `tex.py`, `signs.py`, `depth.py`, `ext.py`, `city4.py`: the descent. Real footprints, heights and streets (OpenStreetMap), path traced in Blender 5.2;
  the photograph is put up as relief from an estimated depth map, and the last frame is the photograph itself. Frames `draft/seq/cw` (16:9) and `ct` (1:2).
- `cam2.py`: the camera, modelled and path traced; the opening is see-through so the live room shows in the lens. Frames `draft/seq/kw` and `kt`.
- `post.py`, `enc2.py`: tone, glow and WebP. `room4.py`, `enc.py`: the room and its light, one bake per photo.
- Tests: `act.js`, `shots.js`, `perf.js`.
- `phone.py`: half-size copies (`-s.webp`) of the maps, rooms and facades for phones, which drew them at half size anyway. Run it again after any change to those files.
- `phone-avif.js`: the same half-size pictures as AVIF, about 40% lighter and closer to the originals. Phones take these when they can read AVIF, else the `-s.webp`. Run it after `phone.py`, and put the new sizes (KB) in `MAPS` and `fetchAll`.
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

Fifth round (2026-12-22): the page is only the home; Archive, About and Contact are the existing pages.
- `city8.py` (made from `city7.py` by `mk8.py`; that one from `city6.py` by `mk7.py`) with `near8.py`: detailed streets by the canal. There is no screen any more. The place, direction and lens of the photograph were found by laying
  real footprints over it (`pose.py`, `cast.py`): standing on Dotonboribashi, looking east, so the runner is on the right (south bank). `walls8.py` measures the buildings in the photograph and puts them up as boxes that carry the photograph,
  projected from that place. `path8.py` flies there. Render with `run8.sh`, then `post9.sh w1|w2|t1|t2` writes `draft/seq`.
- On the page (`cityS` in `app.src.js`) the sharp photograph is laid over the street in the same way, from picture 58 on: each ray finds its point in the depth picture, and that point its place in the photograph. At picture 83 the view is exactly the photograph;
  the lens narrows on the way (49 to 40 degrees), so it fills any window without stretching.
- All other signs and the rooms behind the windows are drawn by `signs7.py`.
- Loading: `draft/intro.js` is the opening of the site (`ApertureIris` in app.jsx, styles from `/intro.css`) without React. The lens opens when the first pictures are there. It sets `as-intro-seen`, so the other pages do not play it again.
- Photo details: `notes.json`. Camera, lens, settings and day come from the original files (Immich); places from phone photos taken at the same hour. No coordinates are published. The clock of the X100V was 15 hours behind, corrected.
- Right-hand wall: pictures of the existing pages (`draft/panels`, taken with `pages.js`; take them again when those pages change) lit by `ls{w,t}.webp` (`r5bake.py` makes the bake script from `room4.py`). The links lie exactly over the panels;
  a click flies into the panel and then opens the page. After the last photo the camera makes one turn to that wall.

Sixth round (2026-12-22): the way down is drawn live; no stored pictures of the flight any more.
- `city.js`: one camera from 1,150 km above Japan to the place of the photograph (`flight`: places by height, evenly in log distance, corners rounded off; `flown` in app.src.js is the speed). Ground: eight maps on one plane (`draft/map/a-h`, made by `maps8.py`: NASA night lights,
  OpenStreetMap streets, the lit ground of the Blender city). City: 28,000 outlines raised to their heights in the browser; along the canal 91,000 instanced boxes, 21,000 faces, lamps and people, with light baked in Blender on a grid of points in six directions.
  Water: the canal drawn a second time upside down. `rt_export.py` runs `city8.py` in Blender, records what it builds and bakes the light; `pack8.py <draft>` (`data`: only city.dat and light, `maps`: also the maps) writes `draft/city` and `draft/map`.
- The photograph is laid over the street from where it was taken, as before; hidden places come from one depth picture made at the start. Things near the ground take it over from far to near, so nothing is seen double. At the last place the view is exactly the photograph.
- Thin things never get narrower than about half a pixel but lighter instead, so nothing flickers. The page measures the machine while loading and lowers the sharpness before opening if needed (`bench0`, `city.level`).
- Opening: percentage in the viewfinder (`#pct`, real bytes and preparation steps), then the first photograph in a viewfinder (`#vf`); scrolling goes into it, night falls, Japan lies below.
- `cam.js`: the camera turns once by 360 degrees while it comes apart and closes again, then through the lens. Materials are computed in the unturned camera.
- Scrolling: a spring without overshoot. Replay button with ten parts (`PARTS`, pictures `draft/jump` from `thumbs.sh`). At the end, keep pulling and let go: the archive opens (`pulling`, `letGo`).
- Tests: `act.js` and `act6.js` (behaviour), `bench.js` (time per picture), `perf.js`, `size.js`, `film.js`. The old sequence `bw bt` and maps `m0-m4` are out of the repo (last in ac4303d); the host still has them.

Seventh round (2026-12-22): an album instead of the walk through the room, red, green and blue pixels, one photograph per country.
- `book.js`: the album on the desk, drawn live (own scene, one lamp with shadow). The lens opens on the right page (`BOOK[1]`), the view goes back until the whole book lies there, one page turns (`bend`, by arc length, so nothing on it is stretched),
  then straight into the photograph below (`BOOK[3]`). The camera model from `cam.js` lies beside it (`copy`). Near a photograph the page shows the file itself, so page and pixels meet without a step.
- Pixels (`pxS`): the photograph becomes cells, every cell three bars (red, green, blue), and behind the bars appear the 109 photographs. `draft/px/map.png` is now made from `Japan/IMG_6090` (`prep6.py px` with that file).
- The room starts at the last pixel. Wall: `WALL`, one photograph each for Japan, China and Taiwan (`BAKED`: their light files l1, l4, l7). The other light files are not used at the moment.
- No viewfinder over the first photograph any more. While loading there is a link to simple mode (`#skip`), which is the existing homepage; the button in the header goes there too. The still page remains for Reduce Motion and browsers without WebGL.
- Tests: `act6.js` jobs 6 (skip) and 7 (album, seams, pixels), `stress.js` (repeated loads).

Eighth round (2026-12-22): more photographs behind the pixels, looking around the room, shorter country part.
- Pixels: all steps in `zoomPx` are relative to the size of a pixel at the start (`k_`). The photographs appear when about 19 stand side by side, and `zoomAt` is slower there.
- `RM` in `app.src.js`: at the end a second choice, `#look`, moves into the room. Scroll or drag turns the head, a click on the floor walks there (arrow keys too), photographs and panels open. The page itself does not scroll meanwhile.
- Back wall: `BACK`, three photographs with their own light `lbk.webp` (part `bk` of `room4.py`, made by `r8bake.py`). Loaded only at the end of the page.
- Tests: `act6.js` jobs 8 and 9, `look.js` (pictures of the free look).

Ninth round (2026-12-22): the page is the homepage now (`/`), the old homepage is simple mode (`/simple/`). Its files live in `room/` (were in `draft/`; the build line above writes to `room/app.js`).
- Swap: root `index.html` is the 3D page, `simple/index.html` the old site with all its routes (`/simple/#/archive` and so on). Old links `/#/...` are sent on by the first script in the root page, `/draft` by `.htaccess`.
  "Home" on the other pages opens the 3D page, except for visitors who chose simple mode (`as-simple` in sessionStorage, cleared when the 3D page opens).
- Room: `room9.py` (made from `room4.py` and `r8bake.py` by `mkroom9.py`): 10.8 m wide, 15.5 m deep, the picture further back. Light files are packed again with it.
- `gear.py` models the six pieces on the left shelf, `gearbake.py` and `shelfenc.py` their light; `gear.js` draws them from `room/gear.bin`. Change the list in `GEAR` (gear.js) and in data.jsx (About page).
- `things.js`: what can be used in the room: album with pages to turn (`ALBUM`), slide projector (`SLIDES`), lamp, globe (`globe.py`), tripod camera (saves a picture of the room), prints on a line (`LINE`). `RM` in `app.src.js`: walking, standing in front of a thing, card, dots, keys. All of it is fetched only at the end of the page.
- Photos from Hong Kong, Shenzhen, Kansai and Jeju: `photos.py` (sizes, no place data in the files), `slim.py`, `notes.py`. After new photos: `prep6.py px`, `notes.json`, `photos.json`, `pages.js`.
- Tests: `act9.js` (everything in the room by mouse, keys and finger), `spa9.js` (simple mode, old links), `csp9.js` (with the real security rules), `slow9.js` (slow frames), `use9.js` (pictures).

Folding phones (2026-12-22): Safari there can lay out fixed elements 84 px narrower than the page, beside its own floating buttons (owner screenshot, 461 x 678). `lib/edge.js` measures that strip and sets `--gap`; pictures, header and covers use it.
Tests: `strip.js` (imitates the strip in Chrome), `duo.js` (pictures at both sizes), `pill.js` (gold marker of the country bar, also in WebKit).

Tenth round (2026-12-22): Home from another page opens the room, not the whole opening.
- Links to home say `/#room` (chrome.jsx, core.jsx). The small script at the top of index.html sets `window.__room`; links to `/` from other pages (portfolio, apps) count once this page was seen in the tab. A first visit still plays the opening; a reload in the room stays in the room.
- `direct` in app.src.js: only the room and its things load. The flight, the camera part, the album part and the pixels load when somebody scrolls back up (`scrolledUp`).
- Looking around: `GAIN` (drag), the wheel factor in the `wheel` handler and `WALK` (walking speed). Test: `home10.js <base url> d|m`.

Eleventh round (2026-12-23): sit on the bench and go through all the photographs; limits for walking.
- `bench` in `things.js` and `DECK` in `app.src.js`: every photograph of `photos.json`, by country, landscape before portrait, starting with the one on the wall. A photograph is laid on a 3:2 canvas; the room is lit by the baked light of the most similar slide in the colours of this one (`QA`, `QB`). `lensF` frames the photograph above the card; the head never moves while photographs change.
- `room9.py`: the bench stands closer to the middle of the room (depth 9.15), from there the whole picture fits. Compress: `gltfpack -cc -km -kv -vtf -vp 16 -vn 12`.
- `fit` / `free_` in `app.src.js`: how close you can walk to each wall, so that no picture is cut off by the edge of the screen.
- Tests: `seat10.js <url> [0|1|2]`, `act9.js` (nine things now; its last page check needs the built site).

Twelfth round (2026-12-24): the darkroom bench. A blank sheet goes into the first tray and one of the photographs develops on it under red light; then the white light comes on.
- `darkroom.py` (Blender: `blender -b -P darkroom.py`, then `darkenc.py`): bench, trays, tongs, enlarger, lamp, bottles, clock, and two baked lights: quiet (`room/ldk.webp`) and red (`room/ldr.webp`); model `room/dark.glb`. Baked again: copy the new `UV` numbers from `dark.json` into `darkroom.js`.
- `darkroom.js`: photo list (`DARK`: landscapes, nobody in front), red light (`RED`), liquid, paper, developing (`TIME`). `things.js` darkens the rest of the room (`dm`) and adds the red (`rd`). It loads after the room, only when the room is open; nothing moves while nobody uses it.
- Test: `dark.js <base url> d|m <folder> [quick]`. Run the room tests one or two at a time: four browsers on one graphics card give false errors.

2026-12-25: every pixel of the zoom opens its photograph as soon as the pixels part (before: only from 38 px on); until then a click opens the photograph they are made of.
`lib/keep.js` + `lib/keep.css` (home and /simple/): no save menu when a photo is held down or right-clicked, no dragging. `V` stays when only `app.js` changes; raise the `?v=` of `app.js` in index.html.
