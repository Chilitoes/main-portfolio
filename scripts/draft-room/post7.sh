# all pictures of the flight for the web, one at a time on one core. wide: 0..40, then half steps up to 64 (numbers 41..88), then whole steps
cd /mnt/hdd/scratch/combo; S=/mnt/hdd/staging/wt/draft-room/draft/seq; export J=1; P="nice -n 19 taskset -c 0 venv/bin/python"; rm -f post7.done; rm -rf out/mw out/mt $S/bw $S/bt; mkdir -p out/mw
for n in $(seq 0 83); do k=$n; [ $n -gt 40 ] && k=$((2*n-40)); [ $n -gt 64 ] && k=$((n+24)); ln -s $PWD/out/c6w/f$(printf %03d $n).exr out/mw/f$(printf %03d $k).exr; done
for n in $(seq 41 2 87); do ln -s $PWD/out/c6w2/f$(printf %03d $n).exr out/mw/f$(printf %03d $n).exr; done; ls out/mw | wc -l
$P post6.py out/mw $S/bw 1760 990 44 880 495 $(seq -s, 0 40); $P post6.py out/mw $S/bw 1760 990 50 880 495 $(seq -s, 41 107)
$P post6.py out/c6t $S/bt 800 1600 38 400 800 $(seq -s, 0 40); $P post6.py out/c6t $S/bt 800 1600 44 400 800 $(seq -s, 41 83); touch post7.done
