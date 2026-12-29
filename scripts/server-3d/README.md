# The open homelab (portfolio/lab.js)

An own design of a small server, made in Blender with its light baked, for the scroll scene on the portfolio page.

1. `blender -b -t 4 -P server.py -- <folder> view 1024 64`: pictures to look at.
2. `blender -b -t 4 -P server.py -- <folder> bake 2048 320`: light and shapes (about two minutes). `server.py` runs `light.py` and `bake.py`.
3. `python enc.py <folder> ../../portfolio/lab` (numpy, opencv, pillow), with the 1024 px copies `-s.webp` for phones. `python photos.py` makes the sheet of photographs.

`c0`/`c1` light the case with the parts in or out, `m0`/`m1` light the parts in the case or out in the open, `n0`/`n1` the network storage closed or open; `lab.js` blends them while a part moves. `GO` and `SUB` in `light.py` say roughly where each part goes and how its layers come apart, for the light only; the final poses, chapters, camera and labels are `GO`, `BURST`, `SUB` and `STORY` in `lab.js`. The list of materials (`SPEC`) is repeated in `lab.js`. Raise `V` in `lab.js` when a file changes. `still.webp` is the picture without 3D: `__lab.at(1)`, save the canvas, keep its right 60 %.

Parts: case, panel, cable, cooler, lid (processor), gpu/gfin/gboard/gback, ram/rcover, ssd/sspread, hdd/hlid/plat/arm, box (one container, copied 60 times on the page), nshell/ncore/nt0..nt3 (network storage: sleeve, cage, four trays; the picture is an own design with four drives).

`lab/load.js` unpacks everything in a worker. Movement: see the head of `lab.js`; views are in `STORY`, the way between them is one curve.
