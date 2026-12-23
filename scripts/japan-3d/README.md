# Japan 47 in 3D

Makes the files in `japan/map3d/`. Work in an empty folder, not in this one.

1. `python tiles.py`: heights (Terrain Tiles on AWS; Mapzen/Tilezen, from USGS SRTM and GMTED2010 and NOAA ETOPO1; the page must keep this credit).
2. Put `ne_10m_admin_1_states_provinces-v5.1.2.geojson` there (Natural Earth, public domain), then `python geo.py`: the pieces.
3. `blender -b -P bake.py -- <pixels per unit> <samples>`: the light. Save as webp.

## Close-up pieces (`japan/map3d/d/`, folder `closeup/`)

One set per prefecture, loaded only when it is opened: ground colours and light (`JP-xx.webp`), distance to its own edge (`-d.webp`), shape and place names (`.bin.gz`).

1. `names.py`, `names2.py`: mountains, lakes, sights and towns with their positions (Wikipedia; checked against each article's coordinates), and Natural Earth places.
2. With `geo.py` copied beside them: `prep.py`, `capfix.py`, `capfix2.py`: finer outlines and the capitals (the main station of each).
3. `runall.sh`: for each prefecture `detail.py` (outline, ground, mesh), `relief.py` (Blender, light), `join.py` (files). It waits while the processor is hot.
4. Copy `w/JP-*` to `japan/map3d/d/`, then raise `V` in `japan/src/map3d.js`.

Sources, credited on the page: outlines geoBoundaries (OpenStreetMap, ODbL), ground cover ESA WorldCover 2021 (CC BY 4.0), heights as above. Paths at the top of the scripts point to `/mnt/hdd/cache/japan` and to this repo's work copy.
