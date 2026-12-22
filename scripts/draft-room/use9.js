// pictures of the things in the room.  usage: use9.js <tag> <WxH> "<js;js;..>" — each entry: wait ms | javascript
const { chromium } = require('/home/alston/playwright-project/node_modules/playwright');
(async () => { const [,, tag, size, list, url] = process.argv, [W, H] = size.split('x').map(Number), ph = W < 600, b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--disable-vulkan-surface'] }), p = await (await b.newContext({ bypassCSP: true, viewport: { width: W, height: H }, isMobile: ph, hasTouch: ph, deviceScaleFactor: ph ? 2 : 1 })).newPage();
  p.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && !/ReadPixels|cloudflare/i.test(m.text()) && console.log(m.type(), m.text().slice(0, 900))); p.on('pageerror', (e) => console.log('PAGE', e.stack.slice(0, 600))); await p.waitForTimeout(1000); await p.goto(url || 'http://127.0.0.1:18451/'); await p.waitForFunction('window.__shot&&window.__shot.loaded&&!__intro.playing', null, { timeout: 40000 }); const O = `/mnt/hdd/scratch/combo/shots/${tag}-`;
  await p.evaluate(() => window.__shot.go(9)); await p.waitForTimeout(1400); await p.click('#look'); await p.waitForFunction('window.__shot.roam.info().spots.length>=7', null, { timeout: 25000 }).catch(() => console.log('spots missing')); await p.waitForTimeout(1200); console.log(JSON.stringify(await p.evaluate(() => window.__shot.roam.info()))); const F = []; let i = 0;
  for (const q of list.split('@')) { const [ms, js] = q.split('|'); try { await p.evaluate(js); } catch (e) { console.log('ERR', js, e.message.slice(0, 200)); } await p.waitForTimeout(+ms); const f = O + i++ + '.jpg'; await p.screenshot({ path: f, type: 'jpeg', quality: 88 }); F.push(f); }
  console.log(JSON.stringify(await p.evaluate(() => window.__shot.roam.info()))); await b.close();
  require('child_process').execFileSync('/mnt/hdd/scratch/combo/venv/bin/python', ['-c', `
import sys
from PIL import Image
F=sys.argv[2:]; I=[Image.open(f) for f in F]; w=800 if I[0].width>I[0].height else 330; c=2 if w>400 else 5; h=int(I[0].height*w/I[0].width); S=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for k,i in enumerate(I): S.paste(i.resize((w,h),3),(k%c*w,k//c*h))
S.save(sys.argv[1],quality=86)`, O + 'sheet.jpg', ...F]); })();
