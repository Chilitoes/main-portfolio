cd /mnt/hdd/scratch/jpdet; PY=/mnt/hdd/scratch/jp3d/v/bin/python; export OMP_NUM_THREADS=2
cool() { while [ "$(sensors | awk '/Tctl/{print int(substr($2,2))}')" -gt 75 ]; do sleep 4; done; }
for c in ${@:-$(seq -f JP-%02g 1 47)}; do [ -f w/$c.bin.gz ] && continue; cool; nice -n 15 $PY -W ignore detail.py o /mnt/hdd/staging/wt/apps3d/japan/src/map-data.js $c || continue; cool
nice -n 15 /mnt/hdd/apps/blender/current/blender -b -t 4 -P relief.py -- o 48 $c </dev/null 2>&1 | grep "LIT\|rror"; nice -n 15 $PY join.py o w $c && rm -f o/$c-h.npz; done; echo ALLDONE
