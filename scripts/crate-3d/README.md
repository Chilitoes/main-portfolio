# Crate in 3D

Makes the files in `vinyl/crate3d/`. The shapes are our own. The woods (`oak_veneer_01`, `american_walnut_veneer`) and the room light (`small_empty_room_1`) are scans from Poly Haven, CC0. Work in an empty folder, not in this one; the scans live in `/mnt/hdd/cache/polyhaven`.

1. `python tex2.py`: the two woods, evened out.
2. `blender -b -t 4 -P model.py -- $PWD bake 2048 700`: crate, sideboard and turntable, with the light worked out in advance (`bake.py`).
3. `python enc.py . out 2.6 14`: light, woods and room reflection as webp.
4. Copy `out/{light,oak,walnut,room}.webp` and `scene.bin.gz` to `vinyl/crate3d/`, then raise `V` in `vinyl/dig3d.js`.

Evening light (lamps on, window dark): run step 2 with `EVE=1` in a second folder, then `python enc.py . out 1.5 8`, and copy `light.webp` and `room.webp` as `light-eve.webp` and `room-eve.webp`. The shapes stay the same, so `scene.bin.gz` is not copied again.
