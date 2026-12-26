3D models of Kerbside (/bus): made in Blender 5.2, drawn by bus/kerbside-3d.js.

- `bus.py` (single-decker, double-decker, bendy; each also as a simple version for far away) and `scenery.py` (three trees, street lamp, bus stop):
  `blender -b -P bus.py -- <outdir>` writes `models3d.bin`; `gzip -9n` it to `bus/buses3d.bin.gz`. Shading (how much sky each corner sees) is worked out in the script and stored per corner.
- `live-buses.js`: `glide`/`settle` soft start and stop, `animate` wheels, doors, brake lights, indicators, `stance` both axles on the road, `stopScene` the shelter. `trees.js` uses the same file.
- If the file can't be read, the old box models are used. `?old3d=1` shows them on purpose.
- Test: `serve.py` (private preview with live data, read only), `cam.js` (pictures, frame rate), `film.js` (clip), `view.html` + `shot.js` (models alone).
- On release: raise the version everywhere it stands (APP_VERSION, sw.js, all `?v=`), also in `kerbside-3d.js` (`URL_`).

The 3D city (buildings, ground, roads, water, elevated tracks), drawn by bus/city3d.js:

- `city_tex.py`: facades, roofs and ground surfaces modelled in Blender and rendered straight on as repeating tiles (`<name>.png` + `<name>_m.png`: black = takes the building's own colour, grey = fixed colour, white = glass). `city_props.py`: roof objects (lift room, tank, cooling units, solar rows, condensers, mast) -> `props.json`. `pack.py <tiles> <trees> <out>`: packs them (and the tree pictures) into `town-512.webp`, `town-256.webp`, `town-mask.webp`, `trees-256.webp`, `trees-128.webp` (order = `LAYER` in the worker). All go to `bus/city/`.
  `blender -b -P city_tex.py -- tex [only,these]`, `blender -b -P city_props.py -- city/props.json`, `python pack.py tex trees city`.
- `mkworker.py` puts `mvt.js` (tile reader), earcut (ISC licence, npm `earcut` 3.3.0 `dist/earcut.min.js`) and `worker.src.js` together into `bus/city3d-worker-2.js`. When the format of its replies changes, the file gets a new number in its name (also `street-2.js`), so a page that is still open never pairs an old file with a new one. Change `worker.src.js`, not the result.
- The worker reads the same OpenFreeMap tiles as the map. Footprints, heights, wall colours (where mapped), block numbers, pools, courts, crossings are OpenStreetMap's. Window pattern, roof shape and roof objects are chosen from size, height and surroundings: an illustration, not a survey.
- `city3d.js`: `sg-ground` (from zoom 13.6; the map's white roads fade out between 14.7 and 15.6) and `sg-city`. Shadows: a picture per tile holding the height up to which each spot is in shadow, plus a finer one around the middle. `City3D.focus(map, [lng, lat])`: buildings in front of the followed bus or the open stop sink. A hidden part of a bus shines through faintly (`ghost` in live-buses.js).
- Anything missing or failing: the old flat map comes back by itself. Slow device: fewer pieces, then the old map for that visit (`sg-city-off` in sessionStorage). `?old3d=1` shows the old map and old models.
- Tests: `city.js` (pictures and frame rate of given places, no buses needed), `robust.js` (theme | 2d | nopics | noworker | notiles | old | zoom | slowphone), `cityfilm.js` (clip), `wtest.js` (worker alone).
- On release also raise `V` in `city3d.js`. Put new files online in a first push, then the page that uses them (the upload takes minutes).
- Where a map piece is missing its neighbours melt into the plain map (`rim`); pieces in view load first (`want`, `seen`).

## Three designs per bus, and the people on board
- `bus.py` `STYLES`: 1 rounded, 2 square with separate windows, 3 swept electric (solar roof; the single-decker has three doors). Built as `SD`, `SD2`, `SD3`, `SDlo`, ... LTA doesn't say which model is coming, so `lookFor` in `live-buses.js` picks the design least on show; a bus keeps it (matched by service and place) when you refresh or open another stop.
- `person()` in `bus.py` makes eight figures; the header of the model file lists the seats and standing places. `crowd()` in `kerbside-3d.js` puts a dressed figure on each place; drawing the first n of a shuffled list fills the bus, seats first.
- How many (`aboard`): LTA's crowd level, three steps, no count. SEA 30-65% of the seats, SDA all seats and a quarter to half of the standing places, LSD everything, unknown nobody (only the driver).
- `outline()` in `live-buses.js`: depth first, so that the see-through pass (bus behind a building) doesn't show the inside through the roof.
- Pack: `gzip -9 -c out/models3d.bin > bus/buses3d.bin.gz` (format "KB3E", see `pack()`).
- Tests: `crowd.js` (picture with a given type and crowd level), `people.js` (time to make the people, level changes, designs stay), `cp.js` (car park zoom).

## The real city (1.7.0): `data/`, `trees.py`, `landmarks.py`
`bus/city/t/<x>-<y>.bin.gz` + `.webp`: one piece per zoom-14 map tile (207 for the island), `list.json` says which exist. Outside them the old way from the map tiles still works.
1. `data/osm.py`: reads a Singapore OpenStreetMap extract (.osm.pbf) into `src/osm.pkl`: buildings with type, storeys, roof shape, colours, year; walkways, footbridges.
2. `data/s2.py`: cloud-free middle value of ten Sentinel-2 scenes. `data/gbh.py`, `gbh2.py`: Google Open Buildings 2.5D heights. HDB table: `src/hdb/hdb.csv` (data.gov.sg, HDB Property Information). Canopy height map: Meta/WRI, 1 m.
3. `data/landmark_outlines.py` -> `src/lm.json`; `blender -b -P landmarks.py -- src/lm.json out/lm` models Marina Bay Sands, ArtScience Museum, Esplanade, Singapore Flyer, Supertrees, Flower Dome, Cloud Forest, National Stadium, Jewel (shade per corner baked in Cycles); `data/landmark_pack.py` places them and lists the outlines they replace.
   Stations and malls: `data/rail.py <extract.osm.pbf>` -> `src/rail.pkl` (tracks, platforms, station and mall outlines); `data/places.py` -> `src/stations.json` (axis, platforms and tracks of the 83 stations above ground, roof looks from `data/station_style.json`), the outlines they replace and the halls that stay low under them; `data/malls.py list`, then `MALLS=1 python data/tiles.py out/x $(cat src/malltiles.txt)` (heights), then `data/malls.py signs bus/city/places.json` (names on the map, the wall for each sign, fronts of VivoCity, ION Orchard and Bugis+). `landmarks.py -- src/lm.json out/lm only=stations,signs,khatib,wisteria,vivocity,ion,bugisplus part=0/2` builds them (parts can run side by side). `landmark_pack.py` also writes `src/pieces.txt`, the pieces to build again.
4. `data/tiles.py <out> [x/y ...]` writes the pieces (format "KCT1", landmarks appended as "LMK1"; places in 1/20 m, 400 m margin).
- `trees.py`: eight kinds of trees modelled leaf by leaf in Blender, seen from five heights, colour + shape -> `trees-*.webp`; drawn as flat pictures that turn to the camera. At street level the nearest ones are the mesh trees.
- Real: outlines, storeys and heights where known, roof tint, where trees stand and how tall they are, ground colour, covered walkways, footbridges, HDB block numbers. Drawn: house fronts, kinds of trees, roof objects, landmark details.
- Licences: OpenStreetMap ODbL (the pieces are a derived database and stay under ODbL), HDB Singapore Open Data Licence, Meta/WRI CC BY 4.0, Google Open Buildings CC BY 4.0, "contains modified Copernicus Sentinel data 2023-2026". Shown in Settings.
- `st.js <WxH> <light|dark>`: test ride and street level, with pictures and frame times.
