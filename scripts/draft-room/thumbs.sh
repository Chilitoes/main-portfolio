cd /mnt/hdd/scratch/combo; HIDE=1 timeout 70 node shots.js j 960x640 0,.76,1.84,2.34,3.5,4.62,5.5,6.12,7.12,9 5 384 | cut -c1-200
venv/bin/python -c "
from PIL import Image
O='/mnt/hdd/staging/wt/draft-room/draft/jump/'
for i,t in enumerate('0 .76 1.84 2.34 3.5 4.62 5.5 6.12 7.12 9'.split()):
    a=Image.open(f'shots/j-{t}.jpg'); a.crop((60,40,900,600)).resize((300,200),1).save(O+f'{i}.webp',quality=82)"
