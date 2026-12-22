# original shop signs and lit rooms for the streets by the canal (all drawn here, no real brands)
import math,random,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
R=random.Random(11); C=1024
SB='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'; MB='/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'
def font(p,s): return ImageFont.truetype(p,max(8,int(s)),index=0)
RED,YEL,BLU,CYA,GRN,PNK,WHT,BLK,ORG,NAV,CRM,PUR=(214,28,36),(255,205,26),(24,86,200),(52,190,226),(22,150,84),(240,72,138),(250,248,240),(22,20,22),(244,120,26),(18,28,78),(250,232,196),(98,52,168)
def grad(w,h,a,b,ang=90):
    y,x=np.mgrid[0:h,0:w]; t=(x/w*math.cos(math.radians(ang))+y/h*math.sin(math.radians(ang))); t=np.clip(t/(abs(math.cos(math.radians(ang)))+abs(math.sin(math.radians(ang)))),0,1)[...,None]; return Image.fromarray((np.array(a)*(1-t)+np.array(b)*t).astype(np.uint8))
def burst(im,cx,cy,c,n=18):
    d=ImageDraw.Draw(im,'RGBA'); r=im.width+im.height
    for i in range(n): a=i/n*math.tau; b=a+math.pi/n; d.polygon([(cx,cy),(cx+r*math.cos(a),cy+r*math.sin(a)),(cx+r*math.cos(b),cy+r*math.sin(b))],fill=c)
def waves(im,c,s,y0=0):
    d=ImageDraw.Draw(im,'RGBA'); j=0; y=y0
    while y<im.height+s:
        for x in range(-s,im.width+2*s,2*s):
            for k in (1,.7,.4): r=s*k; X=x+(s if j%2 else 0); d.arc([X-r,y-r,X+r,y+r],180,360,fill=c,width=max(2,int(s*.09)))
        y+=s*.5; j+=1
def stripes(im,c,s):
    d=ImageDraw.Draw(im,'RGBA')
    for x in range(-im.height,im.width,2*s): d.polygon([(x,im.height),(x+s,im.height),(x+s+im.height,0),(x+im.height,0)],fill=c)
def dots(im,c,s):
    d=ImageDraw.Draw(im,'RGBA')
    for j,y in enumerate(range(0,im.height+s,s)):
        for x in range((j%2)*s//2,im.width+s,s): d.ellipse([x-s*.16,y-s*.16,x+s*.16,y+s*.16],fill=c)
def mask(size,t,box,f,vert,pad=.06):
    x,y,w,h=box; m=Image.new('L',size,0); d=ImageDraw.Draw(m)
    if vert:
        n=len(t); s=min(w*(1-pad)/1.0,h*(1-pad)/n/1.02); ft=font(f,s); st=h/n
        for i,c in enumerate(t):
            if c in 'ーｰ~':      # the long mark stands upright in a column
                q=Image.new('L',(int(s*1.2),int(s*1.2)),0); ImageDraw.Draw(q).text((s*.6,s*.6),c,font=ft,fill=255,anchor='mm'); q=q.rotate(90).transpose(Image.FLIP_LEFT_RIGHT); m.paste(q,(int(x+w/2-q.width/2),int(y+st*(i+.5)-q.height/2)),q)
            else: d.text((x+w/2,y+st*(i+.5)),c,font=ft,fill=255,anchor='mm')
    else:
        s=h*(1-pad); ft=font(f,s); L=d.textlength(t,font=ft)
        if L>w*(1-pad): s*=w*(1-pad)/L; ft=font(f,s)
        d.text((x+w/2,y+h/2),t,font=ft,fill=255,anchor='mm')
    return m
def put(im,t,box,c,f=SB,vert=False,edge=None,ew=.02,shadow=None):
    m=mask(im.size,t,box,f,vert); s=max(3,int(min(im.size)*ew)|1)
    if shadow: q=ImageChops.offset(m,s,s); im.paste(shadow,(0,0),q)
    if edge: im.paste(edge,(0,0),m.filter(ImageFilter.MaxFilter(min(31,s*2+1))))
    im.paste(c,(0,0),m)
def neon(im,m,c,core=(255,250,240)):
    a=np.asarray(im).astype(np.float32); k=min(im.size)
    e=ImageChops.subtract(m.filter(ImageFilter.MaxFilter(9)),m.filter(ImageFilter.MinFilter(9)))
    for r,g in ((k*.05,.9),(k*.016,1.0)): a+=np.asarray(e.filter(ImageFilter.GaussianBlur(r))).astype(np.float32)[...,None]/255*np.array(c)*g*1.4
    q=np.asarray(e.filter(ImageFilter.GaussianBlur(2))).astype(np.float32)[...,None]/255; a=a*(1-q)+(np.array(c)*.45+np.array(core)*.55)*q; im.paste(Image.fromarray(np.clip(a,0,255).astype(np.uint8)))
# little drawings, centred at x,y with size s
def ball(im,x,y,s):
    d=ImageDraw.Draw(im,'RGBA'); d.polygon([(x-s,y+s*.25),(x+s,y+s*.25),(x+s*.8,y+s*.6),(x-s*.8,y+s*.6)],fill=(214,176,112))
    for i in (-1,0,1):
        X=x+i*s*.58; r=s*.32; d.ellipse([X-r,y-r,X+r,y+r],fill=(196,120,44)); d.pieslice([X-r,y-r,X+r,y+r*.7],180,360,fill=(92,40,18)); d.ellipse([X-r*.5,y-r*.75,X-r*.1,y-r*.5],fill=(255,240,210,190))
        for k in range(5): a=R.uniform(-.7,.7)*r; b=y+R.uniform(-.7,-.1)*r; d.ellipse([X+a-s*.03,b-s*.02,X+a+s*.03,b+s*.02],fill=(70,170,60))
def bowl(im,x,y,s,c=RED):
    d=ImageDraw.Draw(im,'RGBA')
    for k in (-.35,0,.35): d.line([(x+k*s,y-s*.75),(x+k*s+s*.08,y-s*.55),(x+k*s-s*.05,y-s*.38)],fill=(255,255,255,190),width=int(s*.05),joint='curve')
    d.pieslice([x-s,y-s*.95,x+s,y+s*.75],0,180,fill=c); d.ellipse([x-s,y-s*.32,x+s,y+s*.12],fill=(255,250,240)); d.ellipse([x-s*.9,y-s*.27,x+s*.9,y+s*.06],fill=(226,150,56)); d.ellipse([x-s*.15,y-s*.24,x+s*.35,y-s*.02],fill=(255,244,220)); d.ellipse([x+s*.02,y-s*.18,x+s*.2,y-s*.07],fill=(244,150,40))
    for k in range(6): d.line([(x-s*.75+k*s*.1,y-s*.2),(x-s*.55+k*s*.1,y+s*.0)],fill=(250,214,120),width=int(s*.035))
    d.rectangle([x-s*.42,y+s*.68,x+s*.42,y+s*.82],fill=c); d.line([(x+s*.35,y-s*.2),(x+s*1.05,y-s*.95)],fill=(120,66,30),width=int(s*.06)); d.line([(x+s*.5,y-s*.18),(x+s*1.2,y-s*.86)],fill=(120,66,30),width=int(s*.06))
def crab(im,x,y,s,c=RED):
    d=ImageDraw.Draw(im,'RGBA')
    for q in (-1,1):
        for k in range(4): a=.15+k*.28; d.line([(x+q*s*.5,y+s*.1),(x+q*s*(.95),y+s*(-.25+a)),(x+q*s*(1.08),y+s*(.15+a))],fill=c,width=int(s*.11),joint='curve')
        d.line([(x+q*s*.45,y-s*.1),(x+q*s*.8,y-s*.5)],fill=c,width=int(s*.14)); d.ellipse([x+q*s*.8-s*.24,y-s*.92,x+q*s*.8+s*.24,y-s*.42],fill=c); d.polygon([(x+q*s*.8-s*.08,y-s*.95),(x+q*s*.8+s*.1,y-s*.95),(x+q*s*.8,y-s*.62)],fill=(255,255,255,235)); d.ellipse([x+q*s*.18-s*.07,y-s*.52,x+q*s*.18+s*.07,y-s*.38],fill=BLK)
    d.ellipse([x-s*.68,y-s*.4,x+s*.68,y+s*.45],fill=c); d.arc([x-s*.3,y-s*.05,x+s*.3,y+s*.28],10,170,fill=(120,8,14),width=int(s*.05))
def fish(im,x,y,s,c=BLU):
    d=ImageDraw.Draw(im,'RGBA'); d.ellipse([x-s,y-s*.42,x+s*.55,y+s*.42],fill=c); d.polygon([(x+s*.4,y),(x+s*1.05,y-s*.48),(x+s*.9,y),(x+s*1.05,y+s*.48)],fill=c); d.ellipse([x-s*.75,y-s*.18,x-s*.55,y+s*.02],fill=WHT); d.ellipse([x-s*.70,y-s*.13,x-s*.60,y-s*.03],fill=BLK)
    for k in range(3): d.arc([x-s*.35+k*s*.22,y-s*.25,x-s*.05+k*s*.22,y+s*.25],-80,80,fill=(255,255,255,200),width=int(s*.05))
def mug(im,x,y,s):
    d=ImageDraw.Draw(im,'RGBA'); d.arc([x+s*.3,y-s*.35,x+s*.95,y+s*.45],-100,100,fill=(250,250,250),width=int(s*.13)); d.rounded_rectangle([x-s*.5,y-s*.55,x+s*.5,y+s*.75],int(s*.1),fill=(250,176,24)); d.rectangle([x-s*.34,y-s*.2,x-s*.2,y+s*.6],fill=(255,222,130)); d.rectangle([x+s*.05,y-s*.2,x+s*.19,y+s*.6],fill=(255,222,130))
    for k in range(5): d.ellipse([x-s*.62+k*s*.24,y-s*.86,x-s*.28+k*s*.24,y-s*.42],fill=(255,253,246))
def skew(im,x,y,s):
    d=ImageDraw.Draw(im,'RGBA')
    for q in (-.5,0,.5):
        d.line([(x+q*s,y-s*.9),(x+q*s,y+s)],fill=(224,190,130),width=int(s*.05))
        for k in range(4): d.rounded_rectangle([x+q*s-s*.18,y-s*.78+k*s*.36,x+q*s+s*.18,y-s*.50+k*s*.36],int(s*.08),fill=(168,84,30) if k%2 else (206,118,42))
def cup(im,x,y,s,c=(96,52,30)):
    d=ImageDraw.Draw(im,'RGBA'); d.arc([x+s*.25,y-s*.3,x+s*.9,y+s*.3],-90,90,fill=c,width=int(s*.12)); d.pieslice([x-s*.6,y-s*1.0,x+s*.6,y+s*.65],0,180,fill=c); d.ellipse([x-s*.85,y+s*.55,x+s*.85,y+s*.78],fill=c)
    for k in (-.2,.15): d.arc([x+k*s-s*.12,y-s*.75,x+k*s+s*.12,y-s*.3],90,270,fill=c,width=int(s*.06))
def sushi(im,x,y,s):
    d=ImageDraw.Draw(im,'RGBA')
    for q,c in ((-.55,(240,92,52)),(.55,(232,44,60))):
        X=x+q*s; d.rounded_rectangle([X-s*.46,y-s*.02,X+s*.46,y+s*.38],int(s*.16),fill=(255,253,246)); d.pieslice([X-s*.52,y-s*.42,X+s*.52,y+s*.4],180,360,fill=c)
        for k in (-.25,0,.25): d.line([(X+k*s-s*.06,y-s*.02),(X+k*s+s*.06,y-s*.33)],fill=(255,210,190),width=int(s*.04))
def moon(im,x,y,s,c=YEL): d=ImageDraw.Draw(im,'RGBA'); d.ellipse([x-s,y-s,x+s,y+s],fill=c)
def note(im,x,y,s,c=WHT): d=ImageDraw.Draw(im,'RGBA'); d.ellipse([x-s*.7,y+s*.3,x-s*.1,y+s*.75],fill=c); d.ellipse([x+s*.25,y+s*.1,x+s*.85,y+s*.55],fill=c); d.polygon([(x-s*.2,y+s*.5),(x-s*.2,y-s*.7),(x+s*.85,y-s*.9),(x+s*.85,y+s*.3),(x+s*.72,y+s*.3),(x+s*.72,y-s*.5),(x-s*.07,y-s*.3),(x-s*.07,y+s*.5)],fill=c)
def capsule(im,x,y,s): d=ImageDraw.Draw(im,'RGBA'); d.rounded_rectangle([x-s*.9,y-s*.35,x+s*.9,y+s*.35],int(s*.35),fill=RED); d.rounded_rectangle([x,y-s*.35,x+s*.9,y+s*.35],int(s*.35),fill=WHT); d.rectangle([x,y-s*.35,x+s*.3,y+s*.35],fill=WHT)
cells=[]
def cell(i,im,frame=None):
    w,h=im.size; d=ImageDraw.Draw(im); b=max(4,int(min(w,h)*.018)); d.rectangle([0,0,w-1,h-1],outline=frame or (16,16,18),width=b); cells.append((i,im.resize((C-16,C-16),Image.LANCZOS)))
# 0-15 tall blades 1:4
w,h=440,1760
T=[('居酒屋',RED,WHT,mug),('らーめん',YEL,RED,bowl),('お好み焼き',(28,26,30),YEL,None),('たこ焼き',RED,YEL,ball),('カラオケ',PNK,WHT,note),('串かつ',ORG,WHT,skew),('喫茶みなみ',CRM,(86,42,24),cup),('寿司',WHT,NAV,sushi),('焼肉',BLK,ORG,None),('焼鳥',(120,18,22),CRM,skew),('くすり',WHT,GRN,capsule),('酒場',NAV,YEL,mug),('うどん',BLU,WHT,bowl),('かに料理',WHT,RED,crab),('ゲーム',PUR,CYA,None),('ホテル月',(12,20,46),CRM,moon)]
for i,(t,bg,fg,ic) in enumerate(T):
    im=grad(w,h,tuple(min(255,int(c*1.12+8)) for c in bg),tuple(int(c*.78) for c in bg)); k=i%4
    if k==1: burst(im,w/2,h*.16,(*fg,38),20)
    if k==2: waves(im,(*fg,46),56,int(h*.62))
    if k==3: stripes(im,(255,255,255,20),40)
    if t in ('ゲーム','焼肉','お好み焼き'):
        im=grad(w,h,(16,14,22),(8,8,12)); neon(im,mask(im.size,t,(30,80,w-60,h-160),SB,True),fg); q=Image.new('L',im.size,0); ImageDraw.Draw(q).rounded_rectangle([26,26,w-27,h-27],40,outline=255,width=9); neon(im,q,fg)
    else:
        y0=360 if ic else 60; ic and ic(im,w/2,200,150); put(im,t,(26,y0,w-52,h-y0-60),fg,MB if i%3==0 else SB,True,edge=None if i%2 else (tuple(int(c*.45) for c in bg) if sum(bg)>380 else BLK),ew=.018)
        ImageDraw.Draw(im).rectangle([22,22,w-23,h-23],outline=fg,width=8)
    cell(i,im)
# 16-31 portrait .62
w,h=1000,1612
P=[('ラーメン','深夜まで営業',bowl,(150,14,20),YEL),('たこ焼','外はカリッ 中はとろっ',ball,YEL,RED),('かに','本日の生かに',crab,CRM,RED),('生ビール','冷えてます',mug,(18,96,190),WHT),('海鮮','港から毎日',fish,CYA,WHT),('珈琲','深煎り 自家焙煎',cup,(236,214,176),(80,40,24)),('寿司','にぎりたて',sushi,(18,40,92),WHT),('串カツ','二度づけお断り',skew,ORG,WHT),
 ('月夜市','川べりの夜市',moon,(26,18,66),(250,196,120)),('歌','朝まで歌える',note,PNK,WHT),('薬','免税 TAX FREE',capsule,GRN,WHT),('祭','道頓堀の夏',None,RED,WHT),('花火','川開き',None,(12,14,44),(255,190,90)),('温泉','都会のまんなか',None,(20,120,140),WHT),('猫','ねこ喫茶 二階',None,(250,180,60),BLK),('旅','次の電車にのろう',None,(40,150,210),WHT)]
for i,(t,sub,ic,bg,fg) in enumerate(P):
    im=grad(w,h,tuple(min(255,int(c*1.18+14)) for c in bg),tuple(int(c*.72) for c in bg),70+i*9%60)
    if i%3==0: burst(im,w/2,h*.40,(255,255,255,26),22)
    elif i%3==1: dots(im,(255,255,255,34),70)
    else: waves(im,(255,255,255,46),92,int(h*.70))
    d=ImageDraw.Draw(im,'RGBA')
    if t=='花火':
        for x,y,r,c in ((300,420,230,(255,120,90)),(690,330,270,(255,214,110)),(560,690,170,(120,210,255))):
            for a in range(28):
                for q in (.35,.6,.8,1): u=a/28*math.tau; d.ellipse([x+r*q*math.cos(u)-7*q,y+r*q*math.sin(u)-7*q,x+r*q*math.cos(u)+7*q,y+r*q*math.sin(u)+7*q],fill=(*c,int(255*q)))
    if t=='旅': d.polygon([(0,h*.62),(w*.36,h*.30),(w*.62,h*.55),(w*.78,h*.44),(w,h*.62)],fill=(24,70,120)); d.polygon([(w*.25,h*.40),(w*.36,h*.30),(w*.45,h*.385),(w*.38,h*.41),(w*.33,h*.39)],fill=WHT); d.rounded_rectangle([60,h*.60,w+60,h*.70],50,fill=WHT); d.rectangle([60,h*.665,w,h*.68],fill=RED); [d.rounded_rectangle([200+k*150,h*.62,300+k*150,h*.65],10,fill=NAV) for k in range(6)]
    if t=='猫': d.ellipse([260,360,740,820],fill=BLK); d.polygon([(280,470),(300,250),(450,390)],fill=BLK); d.polygon([(720,470),(700,250),(550,390)],fill=BLK); [d.ellipse([x-46,530,x+46,640],fill=YEL) or d.ellipse([x-14,545,x+14,625],fill=BLK) for x in (400,600)]; d.polygon([(470,680),(530,680),(500,715)],fill=PNK)
    if t=='祭': d.ellipse([w*.14,h*.12,w*.86,h*.12+w*.72],fill=WHT); put(im,t,(w*.14,h*.12,w*.72,w*.72),RED,MB)
    if t=='温泉':
        for x in (-150,0,150): d.line([(w/2+x,300),(w/2+x+50,400),(w/2+x-40,520),(w/2+x+30,640)],fill=WHT,width=44,joint='curve')
        d.arc([w/2-330,460,w/2+330,860],-10,190,fill=WHT,width=52)
    if ic: ic(im,w/2,h*.33,w*(.30 if ic!=moon else .24),*([fg] if ic in(note,) else []))
    if t!='祭': put(im,t,(50,h*.60,w-100,h*.24),fg,MB if i%2 else SB,edge=(tuple(int(c*.35) for c in bg) if sum(fg)>400 else WHT),ew=.012)
    d=ImageDraw.Draw(im); d.rectangle([0,h*.88,w,h],fill=tuple(int(c*.35) for c in bg) if sum(bg)>300 else fg); put(im,sub,(40,h*.885,w-80,h*.105),WHT if sum(bg)>300 else (NAV if sum(fg)>500 else WHT)); cell(16+i,im)
# 32-47 landscape 1.6
w,h=1600,1000
Q=[('大阪','OSAKA NIGHT',(230,60,40),(255,190,60)),('本日開店','GRAND OPEN',RED,WHT),('なにわ','たべてのんでわらって',YEL,RED),('KARAOKE','24 HOURS',PUR,CYA),('川の灯','レストラン 三階',(14,44,60),CRM),('免税店','TAX FREE',WHT,RED),('NAMBA','なんば',(20,20,28),PNK),('たのしい','道頓堀',CYA,WHT),('麺','つるつる もちもち',(240,236,224),RED),('夜空','ルーフトップバー',(22,24,70),(180,200,255)),('ゆ','天然温泉',(26,110,150),WHT),('OPEN','あいています',(14,14,16),GRN),('肉','にく の 日',(110,10,20),WHT),('水の都','船のりば',BLU,WHT),('SALE','さいごの三日',ORG,WHT),('映画','ごご九時から',(16,14,18),YEL)]
for i,(t,sub,bg,fg) in enumerate(Q):
    im=grad(w,h,tuple(min(255,int(c*1.15+10)) for c in bg),tuple(int(c*.7) for c in bg),20+i*17%70); dark=sum(bg)<90
    if dark:
        neon(im,mask(im.size,t,(90,120,w-180,h*.50),SB,False),fg); neon(im,mask(im.size,sub,(200,h*.68,w-400,h*.17),SB,False),(255,150,60) if fg!=YEL else CYA); q=Image.new('L',im.size,0); ImageDraw.Draw(q).rounded_rectangle([34,34,w-35,h-35],60,outline=255,width=12); neon(im,q,fg)
    else:
        [burst(im,w*.5,h*.45,(255,255,255,30),26),waves(im,(255,255,255,54),110,int(h*.66)),dots(im,(255,255,255,40),90),stripes(im,(255,255,255,24),70)][i%4] if True else 0
        if t=='大阪': ImageDraw.Draw(im).ellipse([w*.5-330,h*.40-330,w*.5+330,h*.40+330],fill=(200,24,30))
        put(im,t,(70,h*.08,w-140,h*.58),fg,MB if i%3==1 else SB,edge=tuple(int(c*.4) for c in bg) if sum(fg)>420 else WHT,ew=.014,shadow=tuple(int(c*.3) for c in bg)); put(im,sub,(160,h*.73,w-320,h*.17),fg)
    cell(32+i,im)
# 48-63 banner 4:1
w,h=2000,500
S=[('らーめん横丁',RED,WHT),('たこ焼き たこ焼き',YEL,RED),('居酒屋 川ばた',(30,18,14),ORG),('ドラッグストア',GRN,WHT),('お土産 OSAKA',WHT,RED),('喫茶 ボート',CRM,(90,44,26)),('カラオケ 二階へどうぞ',PNK,WHT),('寿司 鮨 すし',NAV,WHT),('GAME CENTER',(18,10,34),CYA),('両替 EXCHANGE',BLU,YEL),('串カツ 酒',ORG,WHT),('本 BOOKS 深夜',(20,54,50),CRM),('くつ と かばん',CYA,NAV),('焼肉 ホルモン',(20,10,10),RED),('チケット',WHT,BLU),('コンビニ 24',WHT,GRN)]
for i,(t,bg,fg) in enumerate(S):
    im=grad(w,h,tuple(min(255,int(c*1.1+8)) for c in bg),tuple(int(c*.8) for c in bg)); d=ImageDraw.Draw(im)
    if sum(bg)<70: neon(im,mask(im.size,t,(60,60,w-120,h-120),SB,False),fg)
    else:
        if i%2: d.rectangle([0,h*.86,w,h],fill=fg)
        put(im,t,(60,h*.06,w-120,h*.80 if i%2 else h*.88),fg,MB if i%3==2 else SB,edge=tuple(int(c*.5) for c in bg) if sum(fg)>500 else None,ew=.02)
    cell(48+i,im)
A=Image.new('RGB',(C*8,C*8))
for i,im in cells: A.paste(im,(i%8*C+8,i//8*C+8))
A.save('t_sign2.png'); A.resize((1600,1600),Image.LANCZOS).save('shots/sign2.jpg',quality=88)
# rooms behind the windows: 8x8, 256 px
c=256; B=Image.new('RGB',(c*8,c*8)); rr=random.Random(5)
for i in range(64):
    k=i//8; warm=rr.choice([(255,196,120),(255,214,150),(255,180,96)]); cool=rr.choice([(214,232,255),(236,242,250),(200,238,240)]); W2=c*2
    if k<=1: base,lum=warm,.62      # restaurants
    elif k<=3: base,lum=cool,.60    # offices
    elif k<=4: base,lum=rr.choice([warm,cool]),.85     # shops
    elif k==5: base,lum=warm,.55    # curtains
    else: base,lum=(70,84,110),.10  # dark
    y,x=np.mgrid[0:W2,0:W2]/W2; f=lum*(.55+.6*np.exp(-((x-rr.uniform(.2,.8))**2+(y-.15)**2)/.22))*(1-.45*np.clip((y-.55)/.45,0,1)); im=Image.fromarray(np.clip(f[...,None]*np.array(base),0,255).astype(np.uint8)); d=ImageDraw.Draw(im,'RGBA'); s=W2
    if k<=1:
        d.rectangle([0,s*.72,s,s],fill=(60,30,16,190))
        for q in range(rr.randint(2,4)): X=rr.uniform(.1,.9)*s; d.line([(X,0),(X,s*.2)],fill=(30,20,12),width=3); d.ellipse([X-26,s*.18,X+26,s*.28],fill=(255,246,214)); 
        for q in range(rr.randint(2,6)): X=rr.uniform(.05,.95)*s; hh=rr.uniform(.18,.3)*s; col=(rr.randint(14,60),)*3; d.ellipse([X-17,s*.80-hh-34,X+17,s*.80-hh],fill=(46,30,24)); d.rounded_rectangle([X-32,s*.80-hh,X+32,s*.88],14,fill=col)
        for q in range(5): d.rectangle([q*s*.2+8,s*.34,q*s*.2+s*.2-14,s*.42],fill=(120,60,26,130))
    elif k<=3:
        for q in range(3): Y=s*(.05+q*.085); d.polygon([(s*(.08+q*.06),Y),(s*(.92-q*.06),Y),(s*(.90-q*.06),Y+12),(s*(.10+q*.06),Y+12)],fill=(255,255,255,235))
        d.rectangle([0,s*.78,s,s],fill=(40,48,58,170))
        for q in range(rr.randint(2,5)): X=rr.uniform(.05,.85)*s; d.rectangle([X,s*.60,X+60,s*.72],fill=(30,40,60)); d.rectangle([X+4,s*.61,X+56,s*.71],fill=(130,180,230)); d.rectangle([X-10,s*.76,X+80,s*.80],fill=(90,80,70))
    elif k==4:
        for r_ in range(4):
            Y=s*(.22+r_*.19); d.rectangle([0,Y+s*.11,s,Y+s*.125],fill=(250,250,250)); X=0
            while X<s: ww=rr.uniform(14,40); d.rectangle([X,Y+s*rr.uniform(.0,.05),X+ww-3,Y+s*.11],fill=tuple(rr.choice([RED,YEL,BLU,CYA,GRN,PNK,ORG,WHT]))); X+=ww
    elif k==5:
        n=rr.randint(9,16)
        for q in range(n): X=q*s/n; d.rectangle([X,0,X+s/n*.45,s],fill=(120,70,40,60)); 
        g=rr.uniform(.0,.3)*s; d.rectangle([s/2-g/2,0,s/2+g/2,s],fill=(255,226,170,150))
    else:
        d.polygon([(0,s*rr.uniform(.2,.6)),(s,s*rr.uniform(.0,.4)),(s,s*.55),(0,s*.9)],fill=(120,140,180,26))
        if rr.random()<.4: 
            for q in range(14): d.rectangle([0,q*s/14,s,q*s/14+s/30],fill=(110,120,135,60))
    B.paste(im.resize((c,c),Image.LANCZOS),(i%8*c,i//8*c))
B.save('t_room.png'); B.resize((1024,1024)).save('shots/rooms.jpg',quality=88)
