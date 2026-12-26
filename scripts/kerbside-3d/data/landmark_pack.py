"""Landmark meshes -> one chunk per map piece (out/lm/<x>-<y>.lmk, appended to the data piece by tiles.py)
and the list of map outlines they replace (src/lmhide.json)."""
import numpy as np,json,math,struct,glob,pickle,os
Z=16384; Q,OFF=20,400; P=json.load(open('src/lm.json')); out={}
for f in sorted(glob.glob('out/lm/*.npz')):
    d=np.load(f); lo,la=d['org']; X=(lo+180)/360*Z; Y=(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*Z; x,y=int(X),int(Y); S=40075016.686*math.cos(math.atan(math.sinh(math.pi*(1-2*(y+.5)/Z))))/Z
    cx,cy=(X-x)*S,(Y-y)*S; v=d['v']; n=d['n']; q=lambda a:np.clip(np.round((a+OFF)*Q),0,65535).astype('<u2'); b=bytearray(struct.pack('<IIHHH2x',len(v),d['t'].size,*q(np.array((cx,cy))).tolist(),int(d['H']*50)))
    px,py=cx+v[:,0],cy-v[:,1]; assert px.min()>-OFF and py.min()>-OFF and px.max()<S+OFF and py.max()<S+OFF,f
    for a in(q(px),q(py),np.clip(np.round(v[:,2]*50),0,65535).astype('<u2')): b+=a.tobytes()
    b+=np.round(np.c_[n[:,0],-n[:,1],n[:,2]]*127).astype('i1').T.tobytes()+d['m'].astype('u1').tobytes()+d['c'].astype('u1').T.tobytes()
    while len(b)%4: b+=b'\0'
    b+=d['t'].astype('<u4').tobytes(); out.setdefault((x,y),[]).append(bytes(b)); None
for (x,y),l in out.items(): open(f'out/lm/{x}-{y}.lmk','wb').write(struct.pack('<4sI',b'LMK1',len(l))+b''.join(l))
# outlines replaced by the models
B=pickle.load(open('src/osm.pkl','rb'))['B']; hide=set()
def near(o,r,test): 
    for i,(t,g,_) in enumerate(B):
        cx=sum(p[0] for p in g)/len(g); cy=sum(p[1] for p in g)/len(g)
        if math.hypot((cx-o[0]),(cy-o[1]))*111320<r and test(t,g): hide.add(i)
size=lambda g:max(max(p[0] for p in g)-min(p[0] for p in g),max(p[1] for p in g)-min(p[1] for p in g))*111320
hide|={4265,4266,16758,16759,31227,26426,29996,29997,14905,14906,106735,92664}; hide|=set(range(118971,119033))|set(range(86012,86041))|set(range(87669,87689))|{22382}|{19401,49407}
near(P['art']['org'],48,lambda t,g:t.get('height')=='3' and False)
for s in P['super']: hide|=set(s['i'])
near((103.98970,1.36024),95,lambda t,g:size(g)<60)
json.dump(sorted(hide),open('src/lmhide.json','w')); print('hidden',len(hide),'pieces',list(out))

# every piece that needs building again: models, replaced or lowered outlines, malls
import itertools
rd=lambda f:json.load(open(f)) if os.path.exists(f) else []
I=set(hide)|{int(i) for f in('src/sthide.json','src/cap.json','src/mallidx.json','src/seth.json') for i in rd(f)}; J=set(out)
for i in I: x,y=B[i][1][0]; J.add((int((x+180)/360*Z),int((1-math.asinh(math.tan(math.radians(y)))/math.pi)/2*Z)))
for i in I: q=B[i][1]; x=sum(a for a,_ in q)/len(q); y=sum(b for _,b in q)/len(q); J.add((int((x+180)/360*Z),int((1-math.asinh(math.tan(math.radians(y)))/math.pi)/2*Z)))
print(*('%d/%d'%j for j in sorted(J)),file=open('src/pieces.txt','w')); print(len(J),'pieces to build')
