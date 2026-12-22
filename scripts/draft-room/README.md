Source of the /draft/ page (private preview of the camera room homepage, not linked, noindex).
Build: NODE_PATH with three + esbuild, then: esbuild scripts/draft-room/app.src.js --bundle --minify --format=esm --outfile=draft/app.js
Light: Blender 5.2, room4.py (one bake per photo), then enc.py. Raise V in app.src.js and in draft/index.html with every publish.
