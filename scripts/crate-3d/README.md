# Crate in 3D

Makes the files in `draft/crate/crate3d/`. Shapes and wood are our own. Work in an empty folder.

1. `blender -b -P wood.py -- $PWD`: the two woods.
2. `blender -b -P model.py -- $PWD 2048 700`: crate, sideboard and turntable, with baked light.
3. `python light.py`: evens the light. Save the pictures as webp, quality 90.
