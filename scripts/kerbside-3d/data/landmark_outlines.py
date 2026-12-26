import pickle,json,math
o=pickle.load(open('src/osm.pkl','rb')); B=o['B']; K=111319.49
def loc(g,o): c=math.cos(math.radians(o[1])); return [[round((x-o[0])*K*c,2),round((y-o[1])*K,2)] for x,y in g]
P={}
def put(n,i,org=None):
    t,g,h=B[i]; org=org or (sum(p[0] for p in g)/len(g),sum(p[1] for p in g)/len(g)); q=loc(g,org); P[n]=dict(org=org,ring=q[:-1] if q[0]==q[-1] else q)
M=(103.86076,1.28370)
for n,i in dict(t1=4266,t2=16759,t3=16758,sky=4265).items(): put(n,i,M)
for n,i in dict(art=31227,esp1=29996,esp2=29997,flower=14905,cloud=14906,jewel=106735,stad=87688,stad0=22382,roofo=87671,roofa=87669,roofb=87670).items(): put(n,i)
put('khatib',19401,(103.8326519,1.4171539)); put('wisteria',49407,(103.8407877,1.4181277))
P['flyer']=dict(org=(103.86313,1.28941),ring=loc([(103.86363,1.28981),(103.86262,1.28902)],(103.86313,1.28941)))
S={}
for i,(t,g,h) in enumerate(B):
    if t.get('building:colour')=='#76c82e' or t.get('building:material')=='grass':
        cx=sum(p[0] for p in g)/len(g); cy=sum(p[1] for p in g)/len(g); r=(max(p[0] for p in g)-min(p[0] for p in g))*K/2
        for k,s in S.items():
            if math.hypot(k[0]-cx,k[1]-cy)*K<4: s['i'].append(i); s['h']=max(s['h'],float(t.get('height',0))); s['r']=max(s['r'],r); break
        else: S[(cx,cy)]=dict(i=[i],h=float(t.get('height',0)),r=r)
P['super']=[dict(org=k,**s) for k,s in S.items() if s['h']>15]
for k,s in S.items(): print('super %.5f %.5f h%.0f r%.1f'%(*k,s['h'],s['r']),s['i'])
json.dump(P,open('src/lm.json','w'))
for n in('t1','t2','t3','sky'): print(n,P[n]['ring'])
for n in('esp1','esp2','flower','cloud'): print(n,P[n]['ring'][::2])
print('flyer',P['flyer'])
for f in o['F']:
    g=f[0]; 
    if 103.8630<g[0][0]<103.8648 and 1.2810<g[0][1]<1.2828 and (f[4] or f[5]) : print('F',f[1:],len(g),[ (round(a,5),round(b,5)) for a,b in g[::3]])
