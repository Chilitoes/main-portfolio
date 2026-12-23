import json,urllib.request,urllib.parse,time,re
C='/mnt/hdd/cache/japan/'
def get(u):
    for k in range(4):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'map-build/1.0'}),timeout=60).read())
        except Exception as e: print(str(e)[:100],flush=True); time.sleep(8*(k+1))
def ask(lang,T,ll):
    out={}
    for i in range(0,len(T),40):
        q={'action':'query','format':'json','redirects':1,'prop':'coordinates|langlinks','lllang':ll,'lllimit':'max','colimit':'max','coprimary':'all','titles':'|'.join(T[i:i+40])}; d=get(f'https://{lang}.wikipedia.org/w/api.php?'+urllib.parse.urlencode(q))['query']; mp={}
        for k in ('normalized','redirects'):
            for r in d.get(k,[]): mp[r['from']]=r['to']
        pg={p['title']:p for p in d['pages'].values()}
        for t in T[i:i+40]:
            z=t
            while z in mp: z=mp[z]
            p=pg.get(z,{}); c=p.get('coordinates'); l=p.get('langlinks'); out[t]=[z,c and [c[0]['lon'],c[0]['lat']],l and l[0]['*']]
        time.sleep(1.2)
    return out
P=json.load(open(C+'places.json'))
JA={'Aoshima (Miyazaki)':'青島 (宮崎県)','Arakura Fuji Sengen Shrine':'新倉富士浅間神社','Ashikaga Flower Park':'あしかがフラワーパーク','Gero Onsen':'下呂温泉','Ikaho Onsen':'伊香保温泉','Katsurahama':'桂浜','Kokusai-dōri':'国際通り (那覇市)','Kurokawa Onsen':'黒川温泉','Lake Koyama':'湖山池','Minō Waterfall':'箕面大滝','Misasa Onsen':'三朝温泉','Miyazaki Shrine':'宮崎神宮','Motonosumi Shrine':'元乃隅神社','Mount Hotaka':'穂高岳','Mount Kinpu (Yamanashi)':'金峰山 (山梨県・長野県)','Mount Kongō (Kongō Range)':'金剛山 (金剛山地)','Nabana no Sato':'なばなの里','Nanzoin':'南蔵院 (福岡県篠栗町)','Shirahige Shrine (Takashima)':'白鬚神社 (高島市)','Takachiho Gorge':'高千穂峡','Takeda Castle (Hyōgo)':'竹田城','Udo Shrine':'鵜戸神宮','Ōboke Gorge':'大歩危','Udo Shrine':'鵜戸神宮'}
miss=[p for p in P if not p[4] or not p[5]]
ja={p[2]:p[5] or JA.get(p[2]) for p in miss}; R=ask('ja',sorted({v for v in ja.values() if v}),'en')
for p in P:
    if p[2] in ja and ja[p[2]]:
        z,c,_=R[ja[p[2]]]; p[4]=p[4] or c; p[5]=p[5] or re.sub(r' \(.*\)$','',z)
print('still none:',[p[2] for p in P if not p[4]])
CT='''01 Hakodate Asahikawa Kushiro Obihiro Wakkanai Abashiri Otaru Tomakomai Muroran Kitami Nemuro Rumoi
02 Hachinohe Hirosaki Mutsu,_Aomori Goshogawara
03 Hanamaki Ichinoseki Miyako,_Iwate Kamaishi,_Iwate Kuji,_Iwate
04 Ishinomaki Kesennuma Shiogama,_Miyagi
05 Noshiro,_Akita Yokote,_Akita Ōdate Yurihonjō
06 Sakata,_Yamagata Tsuruoka,_Yamagata Yonezawa,_Yamagata Shinjō,_Yamagata
07 Aizuwakamatsu Kōriyama Iwaki,_Fukushima Sōma,_Fukushima
08 Tsukuba,_Ibaraki Hitachi,_Ibaraki Tsuchiura Kashima,_Ibaraki
09 Nikkō Ashikaga,_Tochigi Oyama,_Tochigi Nasushiobara
10 Takasaki,_Gunma Kiryū,_Gunma Numata,_Gunma Ōta,_Gunma
11 Kumagaya Chichibu,_Saitama Tokorozawa,_Saitama Kawaguchi,_Saitama
12 Narita,_Chiba Chōshi,_Chiba Tateyama,_Chiba Funabashi Kisarazu,_Chiba
13 Hachiōji,_Tokyo Shibuya Asakusa Shinjuku Ginza Tachikawa Akihabara Musashino,_Tokyo
14 Kamakura Kawasaki,_Kanagawa Odawara Yokosuka,_Kanagawa Sagamihara Fujisawa,_Kanagawa
15 Nagaoka,_Niigata Jōetsu,_Niigata Murakami,_Niigata Kashiwazaki,_Niigata
16 Takaoka,_Toyama Kurobe,_Toyama Himi,_Toyama Tonami,_Toyama
17 Komatsu,_Ishikawa Nanao,_Ishikawa Kaga,_Ishikawa Suzu,_Ishikawa
18 Tsuruga,_Fukui Obama,_Fukui Sakai,_Fukui Ōno,_Fukui
19 Fujiyoshida Fuefuki Hokuto,_Yamanashi
20 Matsumoto,_Nagano Ueda,_Nagano Iida,_Nagano Suwa,_Nagano Azumino
21 Ōgaki,_Gifu Tajimi,_Gifu Nakatsugawa Gujō
22 Hamamatsu Numazu Fuji,_Shizuoka Shimoda,_Shizuoka Fujinomiya
23 Toyota,_Aichi Toyohashi Okazaki,_Aichi Ichinomiya,_Aichi Tokoname,_Aichi
24 Yokkaichi Ise,_Mie Matsusaka,_Mie Toba,_Mie Owase,_Mie Iga,_Mie
25 Hikone,_Shiga Nagahama,_Shiga Kusatsu,_Shiga Takashima,_Shiga
26 Uji,_Kyoto Maizuru Miyazu,_Kyoto Fukuchiyama Kameoka,_Kyoto Kyōtango
27 Sakai Higashiōsaka Kishiwada,_Osaka Takatsuki,_Osaka Izumisano Kawachinagano
28 Himeji Akashi,_Hyōgo Nishinomiya Toyooka,_Hyōgo Asago,_Hyōgo Awaji,_Hyōgo Takarazuka
29 Kashihara,_Nara Ikoma,_Nara Yoshino,_Nara Tenri,_Nara Gojō,_Nara
30 Tanabe,_Wakayama Shingū,_Wakayama Kushimoto Gobō,_Wakayama
31 Yonago,_Tottori Kurayoshi,_Tottori Sakaiminato,_Tottori
32 Izumo,_Shimane Hamada,_Shimane Masuda,_Shimane Ōda,_Shimane
33 Tsuyama Niimi,_Okayama Bizen,_Okayama Takahashi,_Okayama
34 Fukuyama Kure,_Hiroshima Miyoshi,_Hiroshima Higashihiroshima
35 Shimonoseki Iwakuni Hagi,_Yamaguchi Ube,_Yamaguchi Hōfu Nagato,_Yamaguchi
36 Naruto,_Tokushima Anan,_Tokushima Mima,_Tokushima Miyoshi,_Tokushima
37 Marugame Sakaide,_Kagawa Kan'onji,_Kagawa Sanuki,_Kagawa
38 Imabari Niihama Uwajima,_Ehime Yawatahama,_Ehime Saijō,_Ehime
39 Shimanto,_Kōchi_(city) Aki,_Kōchi Tosashimizu Muroto,_Kōchi Nankoku
40 Kitakyushu Kurume Iizuka,_Fukuoka Ōmuta,_Fukuoka Munakata,_Fukuoka
41 Karatsu Imari,_Saga Tosu,_Saga Takeo,_Saga
42 Sasebo Isahaya Shimabara,_Nagasaki Tsushima,_Nagasaki Iki,_Nagasaki Gotō,_Nagasaki
43 Yatsushiro,_Kumamoto Hitoyoshi Minamata,_Kumamoto Aso,_Kumamoto Amakusa,_Kumamoto
44 Beppu Nakatsu,_Ōita Saiki,_Ōita Hita,_Ōita Taketa
45 Nobeoka Miyakonojō Nichinan,_Miyazaki Hyūga,_Miyazaki
46 Kirishima,_Kagoshima Satsumasendai Kanoya,_Kagoshima Amami,_Kagoshima Makurazaki
47 Okinawa_(city) Nago Itoman,_Okinawa Miyakojima,_Okinawa Ishigaki,_Okinawa Urasoe,_Okinawa'''
ct=[(l[:2],t.replace('_',' ')) for l in CT.split('\n') for t in l[3:].split(' ')]; S=ask('en',sorted({t for _,t in ct}),'ja')
bad=[t for _,t in ct if not S[t][1]]; print(len(ct),'city without place',bad,'no ja',[t for _,t in ct if not S[t][2]])
r2=ask('ja',[S[t][2] for t in bad if S[t][2]],'en') if bad else {}
for a,t in ct:
    z,c,j=S[t]; c=c or (r2.get(j) or [0,None])[1]
    if c: P.append([a,'c',t,z,c,j])
json.dump(P,open(C+'places2.json','w'),ensure_ascii=False); print(len(P))
