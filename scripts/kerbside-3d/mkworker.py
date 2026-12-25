import re
s=open('worker.src.js').read(); m=open('mvt.js').read().split('"use strict";\n',1)[1].split('if (typeof module')[0]
e=open('earcut.min.js').read()
s=s.replace('/*MVT*/','// ---- small vector-tile reader\n'+m).replace('/*EARCUT*/','// ---- earcut 3.3.0, (c) 2026 Mapbox, ISC licence (github.com/mapbox/earcut)\n'+'const earcut = (() => { const exports = {}, module = { exports }; '+e.strip().replace('//# sourceMappingURL=earcut.min.js.map','')+' return exports.default; })();')
open('city3d-worker-2.js','w').write(s)
