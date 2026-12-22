# the whole flight, one picture at a time, cool. usage: run8.sh
cd /mnt/hdd/scratch/combo; B=/mnt/hdd/apps/blender/current/blender; rm -f run8.done
t(){ sensors | sed -n "s/.*Tctl: *+\([0-9]*\).*/\1/p"; }
hold(){ while kill -0 $1 2>/dev/null; do if [ "$(t)" -ge 76 ]; then kill -STOP $1; echo "$(date +%T) pause"; while [ "$(t)" -ge 67 ]; do sleep 2; done; kill -CONT $1; fi; sleep 2; done; }
r(){ systemd-run --user --scope -q -p CPUQuota=75% nice -n 15 taskset -c 0-1 $B -b --python-exit-code 3 -P city8.py -- $1 $2 44 $3 $4 $5 > $3.log 2>&1 & hold "$(sleep 3; pgrep -f '[b]lender -b --python-exit' | head -1)"; }
F=76,30; for n in $(seq 0 83); do case ,$F, in *,$n,*) ;; *) F=$F,$n;; esac; done
rm -f out/c8w/f00[0-7].exr out/c8t/f00[0-7].exr; mkdir -p out/c8w out/c8w2 out/c8t
r wide 100 out/c8w $F; r wide 100 out/c8w2 $(seq -s, 41 2 87) half; r tall 90 out/c8t $F; echo ALLDONE > run8.done
