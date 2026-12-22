s=open('/mnt/hdd/scratch/room4/room5.py').read()
a="k=99 if PART in('sw','st') else int(PART)\n"; assert s.count(a)==1
s=s.replace(a,"k=99 if PART in('sw','st','bk') else int(PART)\nif PART=='bk':\n    w=2.2; h=w/1.5; g=.38; y0=2.46\n    for i,c in zip((-1,0,1),((1,.80,.62),(.86,.80,1),(1,.84,.60))): area((i*(w+g),.56,y0+h/2+.17),(math.radians(-38),0,0),w*.6,.10,(1,.80,.56),30,math.radians(160)); area((i*(w+g),.05,y0),(math.pi/2,0,0),w*.9,h*.9,c,9)\n")
s=s.replace("if k==99:\n    t=PART=='st'","if PART in('sw','st'):\n    t=PART=='st'"); assert "if PART in('sw','st'):" in s
open('/mnt/hdd/scratch/room4/room8.py','w').write(s)
