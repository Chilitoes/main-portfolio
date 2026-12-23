# Japan 47 in 3D

Makes the files in `draft/japan/map3d/`. Work in an empty folder, not in this one.

1. `python tiles.py`: heights (Terrain Tiles on AWS; Mapzen/Tilezen, from USGS SRTM and GMTED2010 and NOAA ETOPO1; the page must keep this credit).
2. Put `ne_10m_admin_1_states_provinces-v5.1.2.geojson` there (Natural Earth, public domain), then `python geo.py`: the pieces.
3. `blender -b -P bake.py -- <pixels per unit> <samples>`: the light. Save as webp.
