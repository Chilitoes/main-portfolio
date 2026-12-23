# Names for the close-up maps: towns from Natural Earth, places from a hand-made list; positions and Japanese names from Wikipedia.
import json,urllib.request,urllib.parse,time,os,re
C='/mnt/hdd/cache/japan/'
L='''01 m:Asahi-dake w:Lake Tōya w:Lake Mashū s:Shiretoko National Park m:Mount Yōtei t:Niseko, Hokkaido t:Furano, Hokkaido s:Noboribetsu, Hokkaido s:Goryōkaku s:Sapporo Clock Tower w:Cape Sōya w:Lake Akan s:Kushiro-shitsugen National Park w:Rishiri Island t:Biei, Hokkaido w:Lake Shikotsu w:Lake Kussharo m:Mount Tokachi (Daisetsuzan)
02 w:Lake Towada s:Hirosaki Castle m:Mount Iwaki m:Hakkōda Mountains s:Mount Osore s:Sannai-Maruyama Site
03 s:Chūson-ji m:Mount Iwate w:Geibikei w:Ryūsendō t:Tōno, Iwate w:Jōdogahama
04 w:Matsushima m:Mount Zaō s:Sendai Castle s:Naruko Onsen s:Zuihōden w:Kinkasan
05 w:Lake Tazawa t:Kakunodate, Akita s:Nyūtō Onsen w:Oga Peninsula m:Mount Chōkai
06 s:Yama-dera s:Ginzan Onsen m:Mount Haguro s:Zaō Onsen m:Mount Gassan
07 s:Aizuwakamatsu Castle m:Mount Bandai w:Lake Inawashiro s:Ōuchi-juku m:Mount Azuma-kofuji
08 s:Kairaku-en s:Hitachi Seaside Park m:Mount Tsukuba w:Lake Kasumigaura s:Kashima Shrine w:Fukuroda Falls
09 s:Nikkō Tōshō-gū w:Kegon Falls w:Lake Chūzenji s:Ashikaga Flower Park m:Mount Nasu m:Mount Nantai
10 s:Kusatsu Onsen m:Mount Haruna s:Ikaho Onsen s:Tomioka Silk Mill m:Mount Akagi m:Mount Tanigawa m:Mount Asama
11 t:Kawagoe, Saitama s:Chichibu Shrine t:Nagatoro, Saitama s:Railway Museum (Saitama) s:Hikawa Shrine (Saitama)
12 s:Narita-san s:Tokyo Disneyland m:Mount Nokogiri (Chiba) w:Inubōsaki Lighthouse s:Kamogawa Sea World s:Narita International Airport
13 s:Sensō-ji s:Tokyo Skytree s:Shibuya Crossing s:Meiji Shrine s:Tokyo Tower m:Mount Takao s:Ueno Park s:Tokyo Imperial Palace s:Shinjuku Gyo-en w:Lake Okutama s:Haneda Airport m:Mount Kumotori w:Izu Ōshima w:Hachijō-jima w:Miyake-jima
14 s:Kōtoku-in w:Enoshima w:Lake Ashi t:Hakone s:Yokohama Chinatown s:Yokohama Landmark Tower s:Tsurugaoka Hachimangū m:Mount Ōyama (Kanagawa)
15 w:Sado Island s:Yahiko Shrine s:Echigo-Yuzawa Station m:Mount Myōkō w:Kiyotsu Gorge m:Mount Naeba
16 w:Kurobe Dam s:Gokayama m:Mount Tate s:Zuiryū-ji (Takaoka) m:Mount Tsurugi (Toyama)
17 s:Kenroku-en s:Kanazawa Castle s:21st Century Museum of Contemporary Art, Kanazawa t:Wajima, Ishikawa m:Mount Haku w:Noto Peninsula
18 s:Eihei-ji w:Tōjinbō s:Maruoka Castle s:Fukui Prefectural Dinosaur Museum s:Ichijōdani Asakura Family Historic Ruins
19 m:Mount Fuji w:Lake Kawaguchi s:Arakura Fuji Sengen Shrine s:Fuji-Q Highland m:Mount Kita w:Lake Yamanaka s:Takeda Shrine m:Mount Kinpu (Yamanashi)
20 s:Matsumoto Castle s:Zenkō-ji s:Jigokudani Monkey Park w:Kamikōchi t:Karuizawa, Nagano w:Lake Suwa t:Hakuba, Nagano s:Narai-juku s:Togakushi Shrine m:Mount Hotaka m:Mount Ontake
21 s:Shirakawa, Gifu (village) t:Takayama, Gifu s:Gifu Castle s:Magome-juku s:Gero Onsen s:Gujō Hachiman Castle m:Mount Norikura
22 w:Izu Peninsula s:Shuzenji Onsen s:Kunōzan Tōshō-gū w:Lake Hamana t:Atami, Shizuoka w:Shiraito Falls w:Miho no Matsubara
23 s:Nagoya Castle s:Atsuta Shrine s:Inuyama Castle s:Ghibli Park s:Toyokawa Inari w:Atsumi Peninsula
24 s:Ise Grand Shrine s:Meoto Iwa s:Nabana no Sato s:Suzuka International Racing Course w:Ago Bay s:Iga Ueno Castle m:Mount Gozaisho
25 w:Lake Biwa s:Hikone Castle s:Enryaku-ji s:Miho Museum w:Chikubu Island m:Mount Ibuki s:Shirahige Shrine (Takashima)
26 s:Fushimi Inari-taisha s:Kinkaku-ji s:Kiyomizu-dera s:Arashiyama w:Amanohashidate t:Ine, Kyoto s:Byōdō-in s:Nijō Castle
27 s:Osaka Castle s:Dōtonbori s:Universal Studios Japan s:Tsūtenkaku w:Minō Waterfall s:Daisen Kofun s:Kishiwada Castle s:Kansai International Airport m:Mount Kongō (Kongō Range)
28 s:Himeji Castle s:Takeda Castle (Hyōgo) s:Arima Onsen s:Kinosaki Onsen s:Akashi Kaikyo Bridge m:Mount Rokkō w:Awaji Island
29 s:Tōdai-ji s:Nara Park s:Hōryū-ji m:Mount Yoshino s:Kasuga-taisha m:Mount Ōmine m:Mount Ōdaigahara
30 s:Kumano Nachi Taisha w:Nachi Falls s:Mount Kōya s:Wakayama Castle t:Shirahama, Wakayama s:Kumano Hongū Taisha w:Cape Shionomisaki
31 s:Tottori Sand Dunes m:Daisen (mountain) s:Sanbutsu-ji s:Misasa Onsen w:Lake Koyama
32 s:Izumo-taisha s:Matsue Castle s:Adachi Museum of Art s:Iwami Ginzan Silver Mine w:Oki Islands w:Lake Shinji m:Mount Sanbe
33 s:Okayama Castle s:Kōraku-en t:Kurashiki s:Bitchū Matsuyama Castle s:Great Seto Bridge s:Tsuyama Castle
34 s:Hiroshima Peace Memorial s:Itsukushima Shrine t:Onomichi s:Tomonoura w:Ōkunoshima s:Fukuyama Castle w:Sandan-kyō
35 s:Kintai Bridge s:Akiyoshidai w:Tsunoshima s:Motonosumi Shrine s:Hagi Castle s:Rurikō-ji
36 w:Naruto whirlpools w:Iya Valley m:Mount Tsurugi (Tokushima) w:Ōboke Gorge s:Ryōzen-ji (Naruto) s:Tokushima Castle
37 s:Ritsurin Garden w:Naoshima, Kagawa s:Kotohira-gū w:Shōdoshima s:Marugame Castle
38 s:Dōgo Onsen s:Matsuyama Castle (Iyo) m:Mount Ishizuchi s:Kurushima-Kaikyō Bridge s:Uwajima Castle w:Sadamisaki Peninsula s:Imabari Castle
39 s:Kōchi Castle w:Katsurahama w:Shimanto River w:Cape Ashizuri w:Cape Muroto
40 s:Dazaifu Tenmangū s:Fukuoka Castle s:Kokura Castle s:Mojikō Station t:Yanagawa, Fukuoka m:Mount Hiko s:Nanzoin
41 s:Yoshinogari site s:Karatsu Castle s:Yūtoku Inari Shrine t:Arita, Saga t:Ureshino, Saga s:Saga Castle
42 s:Glover Garden s:Huis Ten Bosch (theme park) m:Mount Unzen w:Hashima Island s:Shimabara Castle s:Nagasaki Peace Park w:Tsushima Island w:Gotō Islands w:Iki Island
43 s:Kumamoto Castle m:Mount Aso s:Kurokawa Onsen w:Amakusa s:Suizen-ji Jōju-en
44 s:Hells of Beppu t:Yufuin, Ōita s:Usa Jingū m:Mount Yufu m:Mount Kujū w:Harajiri Falls
45 w:Takachiho Gorge w:Aoshima (Miyazaki) s:Udo Shrine w:Cape Toi s:Miyazaki Shrine
46 m:Sakurajima w:Yakushima s:Kirishima-Jingū s:Sengan-en t:Ibusuki, Kagoshima w:Amami Ōshima m:Mount Kaimon w:Tanegashima
47 s:Shuri Castle s:Okinawa Churaumi Aquarium w:Kerama Islands w:Miyako-jima w:Ishigaki Island w:Iriomote Island s:Nakagusuku Castle s:Manzamo s:Kokusai-dōri s:Zakimi Castle'''
W=[]
for l in L.split('\n'):
    pf,rest=l.split(' ',1)
    for m in re.finditer(r'([mwst]):(.*?)(?= [mwst]:|$)',rest): W.append((pf,m[1],m[2]))
print(len(W))
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'map-build/1.0'}),timeout=60).read()
        except Exception as e: print(str(e)[:100],flush=True); time.sleep(8*(k+1))
if not os.path.exists(C+'ne_places.json'):
    open(C+'ne_places.json','wb').write(get('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_populated_places.geojson'))
out={}; T=sorted({t for _,_,t in W})
for i in range(0,len(T),40):
    q={'action':'query','format':'json','redirects':1,'prop':'coordinates|langlinks','lllang':'ja','lllimit':'max','colimit':'max','titles':'|'.join(T[i:i+40])}
    d=json.loads(get('https://en.wikipedia.org/w/api.php?'+urllib.parse.urlencode(q)))['query']; mp={}
    for k in ('normalized','redirects'):
        for r in d.get(k,[]): mp[r['from']]=r['to']
    pg={p['title']:p for p in d['pages'].values()}
    for t in T[i:i+40]:
        z=t
        while z in mp: z=mp[z]
        p=pg.get(z,{}); c=p.get('coordinates'); ll=p.get('langlinks'); out[t]=[z,c and [c[0]['lon'],c[0]['lat']],ll and ll[0]['*']]
    time.sleep(1.5)
json.dump([[a,b,t,*out[t]] for a,b,t in W],open(C+'places.json','w'),ensure_ascii=False)
print('no place:',[t for t in T if not out[t][1]]); print('no ja:',[t for t in T if not out[t][2]])
ne=json.load(open(C+'ne_places.json'))['features']; J=[f for f in ne if f['properties']['ADM0NAME']=='Japan']; print(len(J),J[0]['properties'].get('NAME_JA'),sorted([(-f['properties']['POP_MAX'],f['properties']['NAME']) for f in J])[:5])
