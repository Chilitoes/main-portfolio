// the pages on a folding phone.  usage: duo.js <base> <w> <h> <tag>
const { chromium } = require('/home/alston/playwright-project/node_modules/playwright');
(async () => { const [,, B, W, H, tag] = process.argv, b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--disable-vulkan-surface'] }), c = await b.newContext({ bypassCSP: true, viewport: { width: +W, height: +H }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), F = [], S = async (p, n) => { const f = `shots/duo-${tag}-${n}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 84 }); F.push(f); };
  const p = await c.newPage(); p.on('pageerror', (e) => console.log('PAGE', e.message)); await p.waitForTimeout(800); await p.goto(B + '/'); await p.waitForFunction('window.__shot&&window.__shot.loaded&&!__intro.playing', null, { timeout: 40000 }); let i = 0; for (const t of [0, 1.94, 2.3, 3.4, 4.3, 5.7, 7.5, 9]) { await p.evaluate((t) => window.__shot.go(t), t); await p.waitForTimeout(t === 9 ? 1400 : 500); await S(p, 'h' + i++); }
  await p.tap('#look'); await p.waitForFunction('window.__shot.roam.info().spots.length>=7', null, { timeout: 25000 }); await p.waitForTimeout(1300); await S(p, 'r0'); for (const id of ['gear', 'album', 'globe', 'tripod']) { await p.evaluate((i) => window.__shot.roam.use(i), id); await p.waitForTimeout(1500); await S(p, 'r-' + id); }
  const q = await c.newPage(); for (const u of ['archive?country=Korea', 'archive', 'about', 'contact', 'home']) { await q.goto('about:blank'); await q.goto(B + '/simple/#/' + u); await q.waitForTimeout(u === 'home' ? 4500 : 1500); await S(q, 's-' + u.slice(0, 9).replace('?', '')); } await q.goto('about:blank'); await q.goto(B + '/simple/#/archive?country=Korea'); await q.waitForTimeout(1200); await q.tap('.nav-hamburger'); await q.waitForTimeout(700); await S(q, 'menu');
  await b.close(); require('child_process').execFileSync('/mnt/hdd/scratch/combo/venv/bin/python', ['-c', `
import sys
from PIL import Image
F=sys.argv[2:]; w=330; I=[Image.open(f) for f in F]; h=int(I[0].height*w/I[0].width); c=7; S=Image.new('RGB',(c*w,-(-len(I)//c)*h))
for k,i in enumerate(I): S.paste(i.resize((w,h),3),(k%c*w,k//c*h))
S.save(sys.argv[1],quality=86)`, `shots/duo-${tag}.jpg`, ...F]); })();
