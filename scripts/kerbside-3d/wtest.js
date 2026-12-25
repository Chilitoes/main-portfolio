const {build,mvt,WANT}=require("./city3d-worker-2.js"),z=14;
const pts={joochiat:[1.3100,103.9050],tampines:[1.3530,103.9450],cbd:[1.2830,103.8510],toapayoh:[1.3340,103.8500],west:[1.3200,103.6900],serangoonG:[1.3640,103.8650]};
(async()=>{for(const [n,[la,lo]] of Object.entries(pts)){const x=Math.floor((lo+180)/360*2**z),r=la*Math.PI/180,y=Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*2**z);
const b=await(await fetch(`https://tiles.openfreemap.org/planet/20261220_080001_pt/${z}/${x}/${y}.pbf`)).arrayBuffer();const t=performance.now(),o=build(mvt(b,WANT),x,y);
console.log(n,x,y,Math.round(performance.now()-t)+"ms",JSON.stringify(o.stats),"MB",((o.walls.byteLength+o.roofs.byteLength+o.ground.byteLength+o.gi.byteLength+o.ri.byteLength)/1e6).toFixed(1),"maxH",o.maxH.toFixed(0),"props",o.pr.filter((_,i)=>i%2).join());}})();
