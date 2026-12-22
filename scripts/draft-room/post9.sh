# all pictures of the flight (city8.py) for the web, one at a time on one core. wide: 0..40, then half steps up to 64 (numbers 41..88), then whole steps
cd /mnt/hdd/scratch/combo; S=/mnt/hdd/staging/wt/draft-room/draft/seq; export J=1; P="nice -n 19 taskset -c 3 venv/bin/python"; rm -f post8.done; rm -rf out/mw8; mkdir -p out/mw8
for n in $(seq 0 83); do k=$n; [ $n -gt 40 ] && k=$((2*n-40)); [ $n -gt 64 ] && k=$((n+24)); ln -s $PWD/out/c8w/f$(printf %03d $n).exr out/mw8/f$(printf %03d $k).exr; done
for n in $(seq 41 2 87); do ln -s $PWD/out/c8w2/f$(printf %03d $n).exr out/mw8/f$(printf %03d $n).exr; done; ls out/mw8 | wc -l
case $1 in
w1) $P post6.py out/mw8 $S/bw 1760 990 46 880 495 $(seq -s, 0 40);;
w2) $P post6.py out/mw8 $S/bw 1760 990 52 880 495 $(seq -s, 41 107);;
t1) $P post6.py out/c8t $S/bt 800 1600 40 400 800 $(seq -s, 0 40);;
t2) $P post6.py out/c8t $S/bt 800 1600 46 400 800 $(seq -s, 41 83);;
esac
