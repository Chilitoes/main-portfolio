// node crowd.js <out> <stop> <type> <load> <light|dark> <pitch> <zoom>
const { chromium } = require('/home/alston/playwright-project/node_modules/playwright');
(async()=>{ const [,,out,stop,type,load,theme,pitch,zoom]=process.argv, b=await chromium.launch({channel:'chromium',args:['--use-angle=vulkan','--enable-features=Vulkan','--ignore-gpu-blocklist','--enable-gpu','--disable-vulkan-surface']}), p=await (await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,colorScheme:theme})).newPage();
 p.on('pageerror',e=>console.log('ERR',e.message)); let L=load.split(','); globalThis.set=(x)=>L=x;
 await p.route('**/api/arrivals/*',async r=>{const q=await r.fetch(),j=await q.json();let n=0;for(const s of j.services||[])for(const u of s.buses||[]){u.type=type.split(',')[n%type.split(',').length];u.load=L[n%L.length];n++;}await r.fulfill({response:q,json:j});});
 await p.goto((process.env.BASE)+'?stop='+stop); await p.waitForFunction(()=>window.LiveBuses?._state.buses.some(x=>x.pos&&!x.hidden),null,{timeout:20000}); await p.waitForTimeout(2500);
 await p.evaluate(()=>{const B=LiveBuses._state.buses.filter(x=>x.pos&&!x.hidden);LiveBuses.focusBus((B[1]||B[0]).id)}); await p.waitForTimeout(3500);
 if(+pitch) await p.evaluate(([a,z])=>void _arrMap._gl.jumpTo({pitch:a,zoom:z}),[+pitch,+zoom]); await p.waitForTimeout(1500);
 console.log(out, await p.evaluate(()=>LiveBuses._state.buses.filter(b=>b.obj).map(b=>`${b.svc} ${b.obj.userData.key} ${b.load} n=${b.obj.userData.n}${b.obj.userData.lo.visible?' far':''}${b.id===LiveBuses._state.follow?' *':''}`).join(' | ')), await p.evaluate(()=>[_arrMap._gl.getPitch(),_arrMap._gl.getZoom()].join()));
 await p.screenshot({path:`shots/${out}.jpg`,type:'jpeg',quality:90}); await b.close(); })().catch(e=>console.log('FAIL',e.message.slice(0,200)));
