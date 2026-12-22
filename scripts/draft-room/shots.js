const { chromium } = require('/home/alston/playwright-project/node_modules/playwright'), fs = require('fs');
const [,, tag, size, list, cols = '4', w = '640', base = 'http://127.0.0.1:18451/draft/'] = process.argv;
(async () => { const [W, H] = size.split('x').map(Number), O = '/mnt/hdd/scratch/combo/shots/'; fs.mkdirSync(O, { recursive: true });
  const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--disable-vulkan-surface'] }), L = list.split(',').map(Number), files = L.map((t) => `${O}${tag}-${t}.jpg`), err = [];
  await Promise.all([0, 1].map(async (n) => { const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: W < 600 ? 2 : 1, isMobile: W < 600, hasTouch: W < 600 }), p = await c.newPage(); p.on('console', (m) => { if (m.type() === 'error') err.push(m.text().slice(0, 700)); }); p.on('pageerror', (e) => err.push('PAGE ' + e.stack.slice(0, 500)));
    const t0 = Date.now(); await p.goto(base); await p.waitForFunction('window.__shot||document.body.classList.contains("plain")', null, { timeout: 40000 }).catch(() => err.push('never ready')); if (!n) console.log('ready ms', Date.now() - t0); await p.waitForFunction('window.__shot&&window.__shot.info().room', null, { timeout: 30000 }).catch(() => err.push('no room')); await p.waitForFunction('window.__shot&&window.__shot.info().got[1]>=132', null, { timeout: 30000 }).catch(() => err.push('frames missing'));
    for (let i = n; i < L.length; i += 2) { await p.evaluate((t) => window.__shot && window.__shot.go(t), L[i]); await p.waitForFunction(() => { const s = window.__shot, i = s.info(), w = s.want(); return s.T >= 3 || s.T < 1 || (s.T < 2 ? i.city === w[0] : i.lens === w[1]); }, null, { timeout: 4000 }).catch(() => err.push('frame late at ' + L[i])); await p.waitForTimeout(200); await p.screenshot({ path: files[i], quality: 85, type: 'jpeg' }); }
    if (!n) console.log(JSON.stringify(await p.evaluate(() => window.__shot && window.__shot.info()))); }));
  console.log([...new Set(err)].slice(0, 6).join('\n')); await b.close();
  require('child_process').execFileSync('/mnt/hdd/scratch/combo/venv/bin/python', ['-c', `
import sys
from PIL import Image,ImageDraw
F=sys.argv[4:]; c=int(sys.argv[2]); w=int(sys.argv[3]); I=[Image.open(f) for f in F]; h=int(I[0].height*w/I[0].width); S=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for k,(f,i) in enumerate(zip(F,I)): i=i.resize((w,h),3); ImageDraw.Draw(i).text((6,4),f.split('-')[-1][:-4],fill=(255,255,0)); S.paste(i,(k%c*w,k//c*h))
S.save(sys.argv[1],quality=88)`, `${O}${tag}-sheet.jpg`, cols, w, ...files]);
})();
