const { chromium } = require('/home/alston/playwright-project/node_modules/playwright');
(async () => { const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--disable-vulkan-surface'] }), O = '/mnt/hdd/scratch/combo/shots/'; await new Promise((r) => setTimeout(r, 1500)); const [W, H] = (process.argv[3] || '1440x810').split('x').map(Number);
  const p = await (await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 600, hasTouch: W < 600 })).newPage(); await p.goto(process.argv[2]); await p.waitForFunction('window.__shot&&window.__shot.loaded', null, { timeout: 40000 }); const F = [];
  for (const k of [0, .3, .6, .9, 1.2, 1.6]) { await p.evaluate((k) => { const y = window.__shot.yOf(9); window.__shot.go(9); scrollTo(0, y + k * innerHeight); }, k); await p.waitForTimeout(700); const f = O + `j${k}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); F.push(f); }
  await p.evaluate(() => document.querySelector('#site [data-country=All]').click()); await p.waitForTimeout(1500); await p.screenshot({ path: O + 'jall.jpg', type: 'jpeg', quality: 85 }); F.push(O + 'jall.jpg'); await b.close();
  require('child_process').execFileSync('/mnt/hdd/scratch/combo/venv/bin/python', ['-c', `
import sys
from PIL import Image
F=sys.argv[2:]; I=[Image.open(f) for f in F]; w=480 if I[0].width>600 else 260; h=I[0].height*w//I[0].width; S=Image.new('RGB',(4*w if w==480 else 7*w,2*h if w==480 else h))
for i,m in enumerate(I): c=4 if w==480 else 7; S.paste(m.resize((w,h),3),(i%c*w,i//c*h))
S.save(sys.argv[1],quality=88)`, O + 'join.jpg', ...F]); })();
