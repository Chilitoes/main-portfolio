// pictures of the page at given places.  usage: shots.js <tag> <WxH> <T,T,..> <columns> <tile width> [url]
const { chromium } = require('/home/alston/playwright-project/node_modules/playwright');
(async () => { const [,, tag, size, list, cols, w, url] = process.argv, [W, H] = size.split('x').map(Number), L = list.split(','), O = '/mnt/hdd/scratch/combo/shots/', err = [];
  const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--disable-vulkan-surface'] }), p = await (await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: W < 600 ? 2 : 1, isMobile: W < 600, hasTouch: W < 600 })).newPage();
  p.on('console', (m) => { if (m.type() === 'error' || /WARN|warn|LOST/.test(m.type() + m.text()) && !/ReadPixels/.test(m.text())) err.push(m.text().slice(0, 900)); }); p.on('pageerror', (e) => err.push('PAGE ' + e.stack.slice(0, 500))); await p.waitForTimeout(1200);
  const t0 = Date.now(); await p.goto(url || 'http://127.0.0.1:18451/draft/'); await p.waitForFunction('window.__shot||document.body.classList.contains("plain")', null, { timeout: 40000 }).catch(() => err.push('never ready')); console.log('ready ms', Date.now() - t0); await p.waitForFunction('(window.__shot&&window.__shot.loaded)||document.body.classList.contains("plain")', null, { timeout: 20000 }).catch(() => err.push('not all loaded')); console.log('loaded ms', Date.now() - t0); if (process.env.HIDE) await p.addStyleTag({ content: 'header,.cap,#jump,#label,#panels span,#credit,#vf,#pull{display:none!important}' }); const F = [];
  for (const t of L) { await p.evaluate((t) => window.__shot && window.__shot.go(+t), t); await p.waitForTimeout(120); await p.waitForFunction('!window.__shot||window.__shot.settled()', null, { timeout: 4000 }).catch(() => err.push('late at ' + t)); await p.waitForTimeout(150); const f = `${O}${tag}-${t}.jpg`; await p.screenshot({ path: f, quality: 88, type: 'jpeg' }); F.push(f); }
  console.log(JSON.stringify(await p.evaluate(() => window.__shot && window.__shot.info())), [...new Set(err)].slice(0, 5).join('\n')); await b.close();
  require('child_process').execFileSync('/mnt/hdd/scratch/combo/venv/bin/python', ['-c', `
import sys
from PIL import Image,ImageDraw
F=sys.argv[4:]; c=int(sys.argv[2]); w=int(sys.argv[3]); I=[Image.open(f) for f in F]; h=int(I[0].height*w/I[0].width); S=Image.new('RGB',(c*w,-(-len(F)//c)*h))
for k,(f,i) in enumerate(zip(F,I)): i=i.resize((w,h),3); ImageDraw.Draw(i).text((6,4),f.split('-')[-1][:-4],fill=(255,255,0)); S.paste(i,(k%c*w,k//c*h))
S.save(sys.argv[1],quality=88)`, `${O}${tag}-sheet.jpg`, cols, w, ...F]); })();
