// The way in: one camera from high above Japan down to the spot on the Dotonbori bridge where the photograph was taken.
// Everything is drawn live (no picture sequence), so every scroll position is an exact, sharp picture.
//   ground   maps of eight scales on one plane (a … h)          city     map outlines raised to their heights
//   canal    91,000 instanced boxes, 21,000 faces, lamps, people, lit from a grid of baked light
//   water    a mirrored drawing of the canal                    photo    laid over the street from where it was taken
import * as THREE from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ramp = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const K = .8224, RAD = Math.PI / 180, P0 = [-6, 0, 5.3], YAW = 1.75, PITCH = 2.17, HT = Math.tan(24.5 * RAD), PWT = 960 / 1760, PHT = 640 / 1760, F_ = 83;
const WID = [2.6e6, 1.1e6, 5.5e5, 1.4e5, 4.0e4, 1.2e4].map((w) => w * K);

/* ───────── the flight ───────── */
const S0 = [P0[0] + 17 * Math.cos(YAW * RAD), 17 * Math.sin(YAW * RAD), 5.3];
// height, pitch, and (low down) the place along the canal
const HI = [[1e8, -90], [16000, -90], [8000, -80], [4000, -68], [2000, -56.5], [1120, -49]], LOW = [[1120, -1010, -49], [830, -800, -46.5], [500, -545, -41.5], [262, -345, -33], [134, -212, -23.5], [64, -118, -13], [26, -56, -3.6], [5.3, -6, PITCH]];
const curve = (xs, ys, end = 1) => { const n = xs.length, s = [], m = []; for (let i = 0; i < n - 1; i++) s.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i])); for (let i = 0; i < n; i++) m.push(i === 0 ? s[0] : i === n - 1 ? s[n - 2] * end : s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]));
  return (x) => { let i = 0; while (i < n - 2 && x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i], t = clamp((x - xs[i]) / h); return (2 * t ** 3 - 3 * t * t + 1) * ys[i] + (t ** 3 - 2 * t * t + t) * h * m[i] + (3 * t * t - 2 * t ** 3) * ys[i + 1] + (t ** 3 - t * t) * h * m[i + 1]; }; };
export function flight(tall) {
  const hs = [...HI.slice(0, -1).map((q) => q[0]), ...LOW.map((q) => q[0])], ps = [...HI.slice(0, -1).map((q) => q[1]), ...LOW.map((q) => q[2])], pit = curve(hs.map((h) => -Math.log(h)), ps, .8), xs = curve(LOW.map((q) => -Math.log(q[0])), LOW.map((q) => q[1]), .8);
  const H0 = tall ? 1.75e6 : 1.15e6, N = 2400, raw = [];
  for (let i = 0; i <= N; i++) { const l = mix(Math.log(H0), Math.log(5.3), i / N), h = Math.exp(l), p = pit(-l); let x, y = 0, psi = YAW + (90 - YAW) * ramp(Math.log(3200), Math.log(5.5e5), l);
    if (h > 1120) { const D = p <= -89.999 ? 0 : h / Math.tan(-p * RAD), o = h * ramp(Math.log(1.5e5), Math.log(1.2e6), l); x = -37 - D * Math.cos(psi * RAD) + o * (tall ? .05 : .16); y = 29.7 - D * Math.sin(psi * RAD) + o * (tall ? .06 : .13); } else x = xs(-l);
    raw.push([x / h, y / h, p, psi, l]); }
  // the joint between the two halves is rounded off
  const out = raw.map((q, i) => { const r = Math.min(110, Math.floor((N - i) * .5), i); if (r < 2) return q; const s = [0, 0, 0, 0]; let w = 0; for (let k = -r; k <= r; k++) { const g = Math.exp(-4.5 * (k / r) ** 2), a = raw[i + k]; w += g; for (let c = 0; c < 4; c++) s[c] += a[c] * g; } return [...s.map((v) => v / w), q[4]]; }).map(([x, y, p, psi, l]) => { const h = Math.exp(l); return [x * h, y * h, h, p, psi]; });
  out[N] = [...P0, PITCH, YAW]; const ld = out.map((q) => Math.log(Math.hypot(q[0] - S0[0], q[1] - S0[1], q[2] - S0[2]))), at1120 = ld[out.findIndex((q) => q[2] <= 1120)];
  const L0 = ld[0], L1 = ld[N];
  return { L0, L1, f: (L) => (at1120 - L) / (at1120 - L1) * F_, L: (f) => at1120 - f / F_ * (at1120 - L1), at: (L) => { if (L <= L1) return [...out[N]]; let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (ld[m] > L) a = m; else b = m; } const t = clamp((ld[a] - L) / (ld[a] - ld[b])), p = out[Math.max(0, a - 1)], q = out[a], r = out[b], s = out[Math.min(N, b + 1)]; return q.map((_, c) => q[c] + .5 * t * (r[c] - p[c] + t * (2 * p[c] - 5 * q[c] + 4 * r[c] - s[c] + t * (3 * (q[c] - r[c]) + s[c] - p[c])))); } };
}

/* ───────── what things are made of: colour, kind, light of its own ───────── */
const KIND = { rooms: 1, rooms_hi: 1, signs: 2, sign: 2, pj: 3, pave: 4, deck: 5 };
const MAT = { w0: [.23, .22, .21], w1: [.16, .16, .17], w2: [.30, .26, .21], w3: [.045, .06, .12], w4: [.34, .34, .35], w5: [.17, .085, .06], w6: [.07, .07, .08], w7: [.21, .25, .25], frame: [.05, .05, .055], dark: [.02, .02, .022], steel: [.075, .075, .085], ac: [.38, .38, .37], tank: [.30, .31, .30], glass: [.01, .012, .016], awr: [.42, .03, .03], awb: [.04, .10, .34], awg: [.03, .22, .12], awy: [.50, .30, .04], c0: [.03, .032, .04], c1: [.10, .10, .11], c2: [.26, .20, .13], c3: [.07, .12, .24], c4: [.32, .31, .30], skin: [.36, .22, .15], hair: [.02, .015, .012], boat: [.55, .56, .58], boatd: [.16, .10, .06], mark: [.6, .6, .6], rooms: [.015, .017, .02], rooms_hi: [.015, .017, .02], signs: [.02, .02, .02], sign: [.02, .02, .02], pj: [.004, .004, .005], pave: [.07, .068, .066], deck: [.045, .045, .048], side: [.09, .09, .10], roofb: [.12, .12, .13] };
const EMI = { rooms: [1.5, 1.5, 1.5], rooms_hi: [2.3, 2.3, 2.3], signs: [1.28, 1.28, 1.28], sign: [1.35, 1.35, 1.35], rooms_c: [.9, .72, .47], strip: [2.6, 2.03, 1.3], white: [6, 5.7, 5.2], warm: [5, 3.6, 2], lred: [2.6, .26, .09], lwht: [3, 2.4, 1.56], head: [9, 8.5, 7.6], tail: [5, .15, .1], gold: [.85, .44, .05], goldb: [1.5, .99, .3], rail: [1.6, 1.28, .88], red: [9, .27, .18] };
const GLOSS = { w3: .5, w6: .5, frame: .5, steel: .4, glass: 1, boat: .5, dark: .3, rooms: .6, rooms_hi: .6, signs: .4 };

/* ───────── shaders ───────── */
const HEAD = `precision highp float;precision highp int;precision highp sampler3D;
  uniform vec3 cp,cf,cr,cu;uniform vec2 tn;uniform float ch,pm,pg,od,pe,pl,time;uniform int mode;
  vec3 tone(vec3 x){return mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}
  const vec3 FOG=vec3(.0165,.0145,.0275);
  vec3 haze(vec3 c,float d){return mix(mix(FOG,c,exp(-d/(2100.+3.*ch))),c,smoothstep(2500.,9000.,ch));}
  vec3 sky(float z){vec3 c=mix(vec3(.026,.020,.034),vec3(.0165,.0145,.0275),clamp(z/.10,0.,1.));c=mix(c,vec3(.0075,.0080,.0165),clamp((z-.10)/.18,0.,1.));return mix(c,vec3(.0032,.0040,.0085),clamp((z-.28)/.34,0.,1.));}`;
const PIC = `uniform sampler2D pa,dp;const vec2 YW=vec2(${Math.cos(YAW * RAD).toFixed(6)},${Math.sin(YAW * RAD).toFixed(6)}),PT=vec2(${Math.cos(PITCH * RAD).toFixed(6)},${Math.sin(PITCH * RAD).toFixed(6)});const vec3 P0=vec3(${P0.map((v) => v.toFixed(2)).join(',')});
  vec3 onp(vec3 p){vec3 q=p-P0;float f=dot(q.xy,YW),r=q.x*YW.y-q.y*YW.x,z=f*PT.x+q.z*PT.y;return vec3(.5+vec2(r,f*PT.y-q.z*PT.x)/max(z,.01)/vec2(${PWT.toFixed(6)},${PHT.toFixed(6)})*.5,z);}
  // the photograph at a point of the street, and how much of it belongs there
  vec4 pic(vec3 p,vec3 d){float m=pm;if(pm<=0.)return vec4(0.);if(pm<1.){bool bank=(p.y>5.3&&p.y<14.9)||(p.y<-7.9&&p.y>-15.2);
      if(p.z<2.6){m=pg>=1.?1.:1.-smoothstep(.07,.26,length(cp-P0)/max(dot(p-P0,vec3(YW,0.)),1.));if(bank&&d.z<-.004)p=cp+d*((.16-cp.z)/d.z);}
      if(od>0.&&!(bank&&p.z<2.6)){vec3 o=onp(p);vec2 e=min(o.xy,1.-o.xy);float w=textureLod(dp,vec2(o.x,1.-o.y),0.).r;if(min(e.x,e.y)>0.&&w<150.)m*=1.-(1.-smoothstep(.45,.85,pg))*smoothstep(.07,.20,log(max(o.z,.01)/w));}}
    vec3 o=onp(p);vec2 e=smoothstep(vec2(-.0001),vec2(pe),min(o.xy,1.-o.xy));return vec4(pow(textureLod(pa,clamp(o.xy,0.,1.),pl).rgb,vec3(2.2)),step(.5,o.z)*e.x*e.y*m);}`;
const LIGHT = `uniform sampler3D lg;uniform sampler2D mg;
  vec3 lt(vec3 q,float k){vec3 t=textureLod(lg,vec3(q.xy,(k*18.+.5+clamp(q.z,0.,17.))/108.),0.).rgb;return t*t*6.;}
  vec3 lit(vec3 p,vec3 n){vec3 a=p+n*.9,u=vec3((a.x+335.)/510.,(a.y+46.)/92.,17.*sqrt(max(a.z,0.)/40.)),w=n*n;vec2 s=vec2(204./205.,46./47.);u.xy=u.xy*s+.5*(1.-s);
    vec3 g=lt(u,n.x>0.?0.:1.)*w.x+lt(u,n.y>0.?2.:3.)*w.y+lt(u,n.z>0.?4.:5.)*w.z;
    vec2 e=min(u.xy,1.-u.xy);float k=smoothstep(0.,.03,e.x)*smoothstep(0.,.06,e.y)*(1.-smoothstep(34.,44.,p.z));
    vec2 q=vec2((p.x+n.x*7.+1500.)/4800.,(1600.-p.y-n.y*7.)/3200.);vec3 t=textureLod(mg,q,4.5).rgb;t=t*t*6.*exp(-p.z/14.)*(.55-.35*n.z)+vec3(.011,.0105,.016)*(.7+.5*n.z);return mix(t,g,k);}`;
const VCOM = `uniform mat4 vp;uniform float mir,pxa;uniform vec3 lo,sz;
  vec4 put(vec3 p,float bias){vec3 q=p;if(mir>0.)q.z=.26-q.z;vec3 r=q-cp;vec4 c=vp*vec4(r,1.);if(bias>0.){float l=length(r);vec4 b=vp*vec4(r*(1.-(.012+l*4e-4)*bias/l),1.);c.z=b.z/b.w*c.w;}return c;}`;
const INST = `in vec4 iP;in vec3 iH;in vec4 iQ;in uvec4 iM;uniform vec4 pal[128];
  out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
  void skin(int m){vA=pal[m*2];vE=pal[m*2+1];}`;
const FRAG = `${HEAD}${LIGHT}${PIC}uniform sampler2D ts,tr,tf;uniform float mir,rise;
  #ifdef MAIN
  uniform sampler2D rt;uniform vec2 res;
  #endif
  in vec3 vP,vN;in vec2 vU;flat in vec4 vA,vE;flat in float vC;out vec4 o;
  void main(){if(vC<.02||(mir>0.&&vP.z<.13))discard;vec3 r=vP-cp,d=r;float l=length(r);if(mode==2){o=vec4(onp(vP).z);return;}
    if(mir>0.){vec3 c2=cp;c2.z=.26-cp.z;d=vP-c2;}d/=l;vec3 n=normalize(vN),al=vA.rgb,e=vE.rgb;int k=int(vA.a+.5);if(dot(n,d)>0.)n=-n;
    if(k==1){vec3 t=texture(tr,vU).rgb;e*=pow(t,vec3(2.2));}
    else if(k==2){vec3 t=texture(ts,vU).rgb;e*=pow(t,vec3(2.2));}
    else if(k==6){vec3 t=texture(tf,vU).rgb;e=pow(t,vec3(2.2))*3.1;}
    vec3 c;
    if(k==3){vec3 q=onp(vP);c=pow(textureLod(pa,clamp(q.xy,0.,1.),max(pl,0.)).rgb,vec3(2.2));}
    else{ if(k==5){vec3 t=texture(mg,vec2((vP.x+1500.)/4800.,(1600.-vP.y)/3200.)).rgb;e=t*t*6.*.72;}
      if(k==4){vec2 b=vP.xy*1.6;b.x+=.5*floor(mod(b.y*2.,2.));vec2 f=abs(fract(vec2(b.x,b.y*2.))-.5),w=fwidth(vP.xy)*vec2(1.6,3.2);float g=1.-smoothstep(.47-w.x,.47,f.x)*step(w.x,.4)*.75;g*=1.-smoothstep(.45-w.y,.45,f.y)*step(w.y,.4)*.75;al*=g;}
      c=al*lit(vP,n)+e;if(vE.a>0.){vec3 R=reflect(d,n);float f=.04+.96*pow(1.-clamp(-dot(n,d),0.,1.),5.);c+=vE.a*f*lit(vP+R*4.,R)*1.6;}
      
      #ifdef MAIN
      if(k==4&&ch<200.){vec2 w=gl_FragCoord.xy/res,z=vP.xy;float wt=.5+.5*sin(z.x*.37+sin(z.y*.61)*1.7)*sin(z.y*.53+sin(z.x*.23)*2.1);vec3 g=vec3(0.);for(int i=0;i<5;i++){float j=(float(i)-1.)/2.;g+=textureLod(rt,w+vec2(0.,j*.028),2.6+abs(j)*1.4).rgb*(1.-.3*abs(j));}g/=4.1;float f=.05+.95*pow(1.-clamp(-dot(n,d),0.,1.),5.);c+=pow(g,vec3(1.15))*f*(.35+1.25*wt)*2.2*(1.-smoothstep(120.,200.,ch));}
      #endif
      c=tone(haze(c,l)); }
    vec4 q=pic(vP,d);if(mir>0.)q.a=0.;c=mix(c,q.rgb,q.a);o=vec4(c,mode==1?1.:clamp(vC,0.,1.));}`;
// boxes and faces: thin things keep a width of about a pixel and get lighter instead, so that nothing flickers
const VBOX = `${HEAD}${VCOM}${INST}
  void main(){vec3 c=lo+iP.xyz*sz,h=iH*80.;float ds=max(length(c-cp)-max(h.x,max(h.y,h.z)),.6),px=ds*pxa;float hi=max(h.x,max(h.y,h.z)),lw=min(h.x,min(h.y,h.z)),md=h.x+h.y+h.z-hi-lw;
    vC=mode==2?1.:min(1.,md/(px*.42))*smoothstep(.35,.9,hi/px);
    #ifdef FACE
    vec3 g=vec3(max(h.x,px*.42),0.,max(h.z,px*.42)),q=vec3(position.x*g.x,0.,position.y*g.z);vN=rot(iQ,vec3(0.,-1.,0.));vec2 u=vec2(position.x,position.y)*.5+.5;if((iM.z&1u)>0u)u.x=1.-u.x;u=clamp(u,.006,.994);float cl=float(iM.y);vU=iM.y==255u?u:vec2(mod(cl,8.)+u.x,floor(cl/8.)+1.-u.y)/8.;
    #else
    vec3 q=position*max(h,vec3(px*.42));vN=rot(iQ,normal);vU=vec2(0.);
    #endif
    vP=c+rot(iQ,q);skin(int(iM.x));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,${'BIAS'});}`;
const VORB = `${HEAD}${VCOM}${INST}
  void main(){vec3 c=lo+iP.xyz*sz;vec2 h=iQ.xy*255./200.;float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,h.x/(px*.42));vP=c+position*max(h.xxy,vec3(px*.42));vN=position;vU=vec2(0.);skin(int(iQ.z*255.+.5));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`;
const VPPL = `${HEAD}${VCOM}${INST}in float part;
  void main(){vec3 c=lo+iP.xyz*sz;float H=iQ.x*2.55,a=iQ.w*6.283;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;vP=c+vec3(q,position.z*H);float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,.17/(px*.5));vN=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*normal.xy,normal.z);vU=vec2(0.);int m=part<.5?${'C0'}:part<1.5?int(iQ.y*255.+.5):int(iQ.z*255.+.5);skin(m);if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`;
const VTRI = `${HEAD}${VCOM}uniform vec4 pal[128];in float mat;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vP=lo+position*sz;vN=normal;vU=vec2(uv.x,1.-uv.y);vC=1.;int m=int(mat+.5);vA=pal[m*2];vE=pal[m*2+1];gl_Position=put(vP,vA.a>1.5&&vA.a<2.5?1.:0.);}`;
const VFAR = `${HEAD}${VCOM}uniform vec3 walls[16];uniform float rise;in vec4 nrm;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vec2 ed=min(position.xy-vec2(-1500.,-1600.),vec2(3300.,1600.)-position.xy);float gr=smoothstep(0.,1.,clamp(rise*1.7-.7*(1.-smoothstep(0.,500.,min(ed.x,ed.y)))-.35*length(position.xy)/3000.,0.,1.));vP=vec3(position.xy,position.z*gr);vN=nrm.xyz;vU=uv;vC=1.;int s=int(nrm.w*127.+.5);vA=s==0||s==17?vec4(.12,.12,.13,0.):vec4(walls[s-1],6.);vE=s==17?vec4(9.,.27,.18,0.):vec4(0.,0.,0.,s==0?0.:.25);gl_Position=put(vP,0.);}`;
const QUAD = 'out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}';
const GROUND = `${HEAD}${PIC}uniform sampler2D ma,mb,mc,md,me,mf,mg,mh;uniform float mir;in vec2 v;out vec4 o;
  vec3 P(vec3 t){return pow(t,vec3(2.2));}
  void lay(inout vec3 c,sampler2D m,vec2 p,float w,float vw,bool first){vec2 u=p/w;vec2 e=abs(u)*2.;float q=max(e.x,e.y),k=vw/w,f=first?1.:(1.-smoothstep(.62,.985,q))*smoothstep(3.4,1.5,k);if(f>0.)c=mix(c,P(texture(m,vec2(.5+u.x,.5-u.y)).rgb),f);}
  void main(){vec3 d=cf+cr*v.x*tn.x+cu*v.y*tn.y;vec3 dn=normalize(d);if(mir>0.){d.z=-d.z;dn.z=-dn.z;}vec3 c=sky(max(dn.z,0.));vec3 far=cp+dn*4000.;
    if(mir<=0.){float t=d.z<-1e-5?-cp.z/d.z:1e9;vec2 p=cp.xy+d.xy*t;float l=t*length(d),vw=2.*max(tn.x,tn.y)*ch/max(.35,-cf.z);vec3 g=vec3(0.);
      ${['ma', 'mb', 'mc', 'md', 'me', 'mf'].map((m, i) => `if(${i === 0 ? 'vw>1.4e5' : i < 4 ? `vw<${(WID[i] * 3.5).toExponential(3)}&&vw>${(WID[i] * .02).toExponential(3)}` : `vw<${(WID[i] * 3.5).toExponential(3)}`})lay(g,${m},p,${WID[i].toFixed(1)},vw,${i === 0});`).join('\n      ')}
      vec2 e=min(p-vec2(-1500.,-1600.),vec2(3300.,1600.)-p);float w=smoothstep(0.,420.,min(e.x,e.y))*smoothstep(3300.,1500.,ch);g*=mix(vec3(.56,.47,.39),vec3(1.),smoothstep(1500.,6500.,ch));
      if(w>0.){vec3 a=texture(mg,vec2((p.x+1500.)/4800.,(1600.-p.y)/3200.)).rgb;a=a*a*6.;e=min(p-vec2(-900.,-400.),vec2(300.,400.)-p);float h=smoothstep(0.,60.,min(e.x,e.y))*smoothstep(1500.,900.,ch);if(h>0.){vec3 b=texture(mh,vec2((p.x+900.)/1200.,(400.-p.y)/800.)).rgb;a=mix(a,b*b*6.,h);}g=mix(g,tone(a*.72),w);}
      g=haze(g,l);if(d.z<-1e-5&&l<6e4+30.*ch){c=mix(g,c,smoothstep(.5,1.,l/(6e4+30.*ch)));far=vec3(p,0.);}
      vec4 q=pic(far,dn);c=mix(c,q.rgb,q.a);}
    o=vec4(c,1.);}`;
const WATER = `${HEAD}${PIC}uniform sampler2D rt;uniform vec2 res;in vec3 vP;out vec4 o;
  float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    #define H(a) fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453)
    return mix(mix(H(i),H(i+vec2(1.,0.)),f.x),mix(H(i+vec2(0.,1.)),H(i+vec2(1.,1.)),f.x),f.y);}
  float w(vec2 p){float t=time;return n1(p*vec2(.55,1.3)+vec2(t*.10,t*.05))*.42+n1(p*vec2(1.5,3.1)+vec2(-t*.2,t*.16))*.26+n1(p*vec2(3.9,6.8)+t*.26)*.17;}
  void main(){if(mode==2){o=vec4(onp(vP).z);return;}vec3 r=vP-cp;float l=length(r);vec3 d=r/l;float a=.115*exp(-l/160.)+.012;float e=.05+l*.0022;vec2 g=vec2(w(vP.xy+vec2(e,0.))-w(vP.xy-vec2(e,0.)),w(vP.xy+vec2(0.,e))-w(vP.xy-vec2(0.,e)))/(2.*e)*a;
    vec3 n=normalize(vec3(-g*1.3,1.));float f=.155+.845*pow(1.-clamp(-dot(d,n),0.,1.),5.);vec2 u=gl_FragCoord.xy/res;float s=clamp(-d.z,.02,1.);u+=vec2(dot(n,cr),dot(n.xy,normalize(cf.xy+1e-6))*1.2)*vec2(.55,.8)*mix(.35,1.,s);
    vec3 c=vec3(0.);for(int i=0;i<7;i++){float k=(float(i)-3.)/3.;c+=textureLod(rt,u+vec2(0.,k*.022),1.1+abs(k)).rgb*(1.-.55*k*k);}c/=5.28;c=mix(c,.6-.4*log(max(1.-(min(c,.985)-.6)/.4,.02)),step(.6,c));
    c=tone(haze(vec3(.004,.006,.010)*.6+c*f*1.25*mix(1.,.0,smoothstep(120.,200.,ch))+mix(vec3(0.),vec3(.006,.008,.014),smoothstep(100.,200.,ch)),l));vec4 q=pic(vP,d);o=vec4(mix(c,q.rgb,q.a),1.);}`;

export function makeCity(R, { phone, ani, stop }) {
  const cam = new THREE.Camera(), g3 = { glslVersion: THREE.GLSL3, toneMapped: false }, v = (value) => ({ value }), black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); black.needsUpdate = true;
  const U = { cp: v(new THREE.Vector3()), cf: v(new THREE.Vector3()), cr: v(new THREE.Vector3()), cu: v(new THREE.Vector3()), tn: v(new THREE.Vector2()), ch: v(1), pm: v(0), pg: v(0), od: v(0), pe: v(.05), pl: v(0), time: v(0), mode: v(0), vp: v(new THREE.Matrix4()), pxa: v(.001), lo: v(new THREE.Vector3()), sz: v(new THREE.Vector3()), pal: v(Array.from({ length: 128 }, () => new THREE.Vector4())), walls: v(Array.from({ length: 16 }, () => new THREE.Vector3(.05, .05, .05))), rise: v(1), pa: v(black), dp: v(black), lg: v(null), ts: v(black), tr: v(black), tf: v(black), rt: v(black), res: v(new THREE.Vector2()), ...Object.fromEntries([...'abcdefgh'].map((k) => ['m' + k, v(black)])) }, M0 = { mir: v(0) }, M1 = { mir: v(1) };
  const quad = (fragmentShader, uniforms, o = {}) => { const s = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...g3, depthTest: false, depthWrite: false, uniforms, vertexShader: QUAD, fragmentShader, ...o })); m.frustumCulled = false; s.add(m); return s; };
  const gS = quad(GROUND, { ...U, ...M0 }), gM = quad(GROUND, { ...U, ...M1 }), scene = new THREE.Scene(), chunks = [], fars = []; let water = null, have = false, tall = false, way = flight(false), wayT = flight(true);
  const pair = (vs, defines = {}) => [M0, M1].map((m) => new THREE.ShaderMaterial({ ...g3, defines: m === M0 ? { ...defines, MAIN: 1 } : defines, uniforms: { ...U, ...m }, vertexShader: vs, fragmentShader: FRAG, side: THREE.DoubleSide, alphaToCoverage: m === M0 }));
  const half = R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float'), type = half ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const target = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o });
  const main = target(8, 8, { depthBuffer: true, samples: 4 }), refl = target(8, 8, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), bl = [0, 1, 2, 3].map(() => target(8, 8)); U.rt.value = refl.texture;

  // ── building the city from its lists
  const add = (geo, mats, x0, x1, o = {}) => { const m = new THREE.Mesh(geo, mats[0]); m.frustumCulled = false; m.matrixAutoUpdate = false; m.visible = false; scene.add(m); const c = { m, mats, x0, x1, ...o }; chunks.push(c); return c; };
  const breathe = () => new Promise((r) => setTimeout(r, 0));
  async function build(buf) {
    const n = new DataView(buf.buffer, buf.byteOffset).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + n))), body = buf.slice(4 + n), T = { u1: Uint8Array, u2: Uint16Array, i2: Int16Array }, A = (k) => { const [at, t, s] = J.v[k]; return new T[t](body.buffer, at, s.reduce((a, b) => a * b, 1)); };
    U.lo.value.set(...J.lo); U.sz.value.set(...J.sz); J.walls.forEach((c, i) => U.walls.value[i].set(...c)); J.mats.forEach((m, i) => { U.pal.value[i * 2].set(...(MAT[m] || [.02, .02, .02]), KIND[m] || 0); U.pal.value[i * 2 + 1].set(...(EMI[m] || [0, 0, 0]), GLOSS[m] || 0); });
    const X = (u) => J.lo[0] + u / 65535 * J.sz[0], cube = new THREE.BoxGeometry(2, 2, 2), pl = new THREE.PlaneGeometry(2, 2);
    // boxes and faces: cut along the canal into slices, the big ones first, so that far slices draw only what can be seen
    for (const [k, g, mats] of [['box', cube, pair(VBOX.replace('BIAS', '0.'))], ['face', pl, pair(VBOX.replace('BIAS', '1.'), { FACE: 1 })]]) {
      const P = A(k + 'P'), H = A(k + 'H'), Q = A(k + 'Q'), M = A(k + 'M'), cnt = P.length / 3, big = (i) => Math.max(H[i * 3], H[i * 3 + 1], H[i * 3 + 2]), cell = new Map(); for (let i = 0; i < cnt; i++) { const c = Math.floor((X(P[i * 3]) + 340) / 25); if (!cell.has(c)) cell.set(c, []); cell.get(c).push(i); }
      for (const [c, L] of cell) { L.sort((a, b) => big(b) - big(a)); const m = L.length, p = new Uint16Array(m * 4), h = new Uint16Array(m * 4), q = new Int16Array(m * 4), a = new Uint8Array(m * 4), r = new Float32Array(m); L.forEach((i, j) => { for (let e = 0; e < 3; e++) { p[j * 4 + e] = P[i * 3 + e]; h[j * 4 + e] = H[i * 3 + e]; } for (let e = 0; e < 4; e++) { q[j * 4 + e] = Q[i * 4 + e]; a[j * 4 + e] = M[i * 4 + e]; } r[j] = big(i) / 65535 * 80; });
        const G = new THREE.InstancedBufferGeometry(); G.index = g.index; G.setAttribute('position', g.attributes.position); G.setAttribute('normal', g.attributes.normal); G.setAttribute('iP', new THREE.InstancedBufferAttribute(p, 4, true)); G.setAttribute('iH', new THREE.InstancedBufferAttribute(h, 4, true)); G.setAttribute('iQ', new THREE.InstancedBufferAttribute(q, 4, true)); const at = new THREE.InstancedBufferAttribute(a, 4); at.gpuType = THREE.IntType; G.setAttribute('iM', at); G.instanceCount = m; add(G, mats, c * 25 - 340, c * 25 - 315, { r, face: k === 'face' }); }
      await breathe();
    }
    const ball = new THREE.SphereGeometry(1, 10, 7), inst = (g, p, q, mats) => { const m = p.length / 3, P4 = new Uint16Array(m * 4); for (let i = 0; i < m; i++) P4.set(p.subarray(i * 3, i * 3 + 3), i * 4); const G = new THREE.InstancedBufferGeometry(); G.index = g.index; for (const k in g.attributes) G.setAttribute(k, g.attributes[k]); G.setAttribute('iP', new THREE.InstancedBufferAttribute(P4, 4, true)); G.setAttribute('iQ', new THREE.InstancedBufferAttribute(new Uint8Array(q), 4, true)); G.instanceCount = m; return add(G, mats, -340, 660); };
    const orbs = pair(VORB); inst(ball, A('orbP'), A('orbR'), orbs);
    // a person: legs, coat, shoulders, head
    { const pos = [], nor = [], part = [], idx = [], ring = (z0, z1, r0, r1, p) => { const b = pos.length / 3, n = 10; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, c = Math.cos(a), s = Math.sin(a); for (const [z, r] of [[z0, r0], [z1, r1]]) { pos.push(r * c, r * s * .7, z); const q = Math.hypot(c, s / .7) || 1; nor.push(c / q, s / .7 / q, .15); part.push(p); } if (i < n) idx.push(b + i * 2, b + i * 2 + 2, b + i * 2 + 1, b + i * 2 + 1, b + i * 2 + 2, b + i * 2 + 3); } };
      ring(0, .48, .10, .15, 0); ring(.46, .62, .175, .185, 1); ring(.62, .80, .185, .215, 1); ring(.80, .855, .215, .09, 1); ring(.855, .90, .06, .085, 2); ring(.90, .96, .085, .085, 2); ring(.96, 1, .085, .02, 2);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(part, 1)); g.setIndex(idx); inst(g, A('pplP'), A('pplR'), pair(VPPL.replace('C0', J.mats.indexOf('c0')))); }
    { const P = A('mP'), Uv = A('mU'), M = A('mM'), m = P.length / 3, nor = new Int8Array(m * 4), p4 = new Uint16Array(m * 4), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), rd = (i, o) => o.set(P[i * 3] / 65535 * J.sz[0], P[i * 3 + 1] / 65535 * J.sz[1], P[i * 3 + 2] / 65535 * J.sz[2]);
      for (let i = 0; i < m; i++) p4.set(P.subarray(i * 3, i * 3 + 3), i * 4); for (let i = 0; i < m; i += 3) { rd(i, a); rd(i + 1, b).sub(a); rd(i + 2, c).sub(a); b.cross(c).normalize(); for (let k = 0; k < 3; k++) nor.set([b.x * 127, b.y * 127, b.z * 127, 0], (i + k) * 4); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p4, 4, true)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(Uv.slice(), 2, true)); g.setAttribute('mat', new THREE.BufferAttribute(new Uint8Array([...M, ...new Array((-m & 3) >>> 0).fill(0)]), 1)); g.setDrawRange(0, m); add(g, pair(VTRI), -340, 660, { max: 2600 }); }
    // water, just above the ground
    { const pos = [], idx = []; for (const poly of J.water) { const pts = poly.map((q) => new THREE.Vector2(...q)), o = pos.length / 3; for (const q of poly) pos.push(q[0], q[1], .12); for (const t of THREE.ShapeUtils.triangulateShape(pts, [])) idx.push(...t.map((i) => i + o)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
      water = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...g3, side: THREE.DoubleSide, uniforms: { ...U, ...M0 }, vertexShader: `${HEAD}${VCOM}out vec3 vP;void main(){vP=position;gl_Position=put(vP,0.);}`, fragmentShader: WATER })); water.frustumCulled = false; water.visible = false; scene.add(water); }
    await breathe();
    // the other 28,000 buildings: outline, height, one of 16 fronts, a little plant on the roof
    { const P = A('farP'), N = A('farN'), H = A('farH'), [F0, FS] = J.far, tile = new Map(); let at = 0; for (let i = 0; i < N.length; i++) { const x = F0 + P[at * 2] / 65535 * FS, y = F0 + P[at * 2 + 1] / 65535 * FS, k = Math.floor(x / 700) * 1000 + Math.floor(y / 700); if (!tile.has(k)) tile.set(k, []); tile.get(k).push([i, at]); at += N[i]; }
      const mats = pair(VFAR); let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; let q = performance.now();
      for (const L of tile.values()) { const pos = [], nor = [], uv = [], idx = [], push = (x, y, z, a, b, c, s, u, w) => { pos.push(x, y, z); nor.push(a * 127, b * 127, c * 127, s); uv.push(u * 65535, w * 65535); };
        const wall = (p, q, z0, z1, h0, st, u0) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < .3) return; const n = Math.max(1, Math.ceil(l / 60)), nx = (q[1] - p[1]) / l, ny = -(q[0] - p[0]) / l, cx = st % 4, cy = st >> 2; for (let k = 0; k < n; k++) for (let z = z0; z < z1; z += 63) { const a = k / n, b = (k + 1) / n, zt = Math.min(z1, z + 63), o = pos.length / 3, ul = u0 * (1 - Math.min(1, l / n / 64)), ur = Math.min(.996, ul + l / n / 64), vb = z === 0 ? .002 : .08, vt = Math.min(.996, vb + (zt - z) / 64), U0 = (cx + Math.max(.004, ul)) / 4, U1 = (cx + ur) / 4;
            const V = (w) => (cy + 1 - w) / 4; for (const [t, zz, uu, ww] of [[a, z, U0, vb], [b, z, U1, vb], [b, zt, U1, vt], [a, zt, U0, vt]]) push(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, zz, nx, ny, 0, st + 1, uu, V(ww)); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); } };
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (const [i, s] of L) { const n = N[i], h = H[i] / 100, pts = []; let cx = 0, cy = 0, ar = 0; for (let k = 0; k < n; k++) { const x = F0 + P[(s + k) * 2] / 65535 * FS, y = F0 + P[(s + k) * 2 + 1] / 65535 * FS; pts.push([x, y]); cx += x / n; cy += y / n; } seed = i * 7919 + 13; rnd(); rnd(); const st = Math.floor(rnd() * 16); for (let k = 0; k < n; k++) { const a = pts[k], b = pts[(k + 1) % n]; ar += (a[0] * b[1] - b[0] * a[1]) / 2; wall(a, b, 0, h, h, st, rnd()); }
          x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); y0 = Math.min(y0, cy); y1 = Math.max(y1, cy); const o = pos.length / 3; for (const p of pts) push(p[0], p[1], h, 0, 0, 1, 0, 0, 0); for (const t of n === 4 ? [[0, 1, 2], [0, 2, 3]] : THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(...p)), [])) idx.push(...t.map((k) => k + o));
          if (h > 48) { const z = h + 1.2, o = pos.length / 3, e = .8; for (const [a, b, d] of [[-e, -e, 0], [e, -e, 0], [e, e, 0], [-e, e, 0], [0, 0, 1.3]]) push(cx + a, cy + b, z + d, 0, 0, 1, 17, 0, 0); idx.push(o, o + 1, o + 4, o + 1, o + 2, o + 4, o + 2, o + 3, o + 4, o + 3, o, o + 4); }
          if (ar > 70) for (let j = 0; j < Math.min(5, 1 + Math.floor(ar / 200)); j++) { const p = pts[Math.floor(rnd() * n)], t = .2 + rnd() * .4, x = cx + (p[0] - cx) * t, y = cy + (p[1] - cy) * t, sx = 1 + rnd() * 2.2, sy = 1 + rnd() * 1.5, z = h + 1 + rnd() * 2.2, c = [[x - sx, y - sy], [x + sx, y - sy], [x + sx, y + sy], [x - sx, y + sy]], b = pos.length / 3; c.forEach((a) => push(a[0], a[1], z, 0, 0, 1, 0, 0, 0)); idx.push(b, b + 1, b + 2, b, b + 2, b + 3); c.forEach((a, k) => { const e = c[(k + 1) % 4], l = Math.hypot(e[0] - a[0], e[1] - a[1]), nx = (e[1] - a[1]) / l, ny = -(e[0] - a[0]) / l, o = pos.length / 3; push(...a, h, nx, ny, 0, 0, 0, 0); push(...e, h, nx, ny, 0, 0, 0, 0); push(...e, z, nx, ny, 0, 0, 0, 0); push(...a, z, nx, ny, 0, 0, 0, 0); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }); } }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('nrm', new THREE.BufferAttribute(new Int8Array(nor), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(uv), 2, true)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1)); const m = new THREE.Mesh(g, mats[0]); m.frustumCulled = false; m.visible = false; m.matrixAutoUpdate = false; scene.add(m); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; fars.push({ m, mats, c: [cx, cy, 20], r: Math.hypot(x1 - x0, y1 - y0) / 2 + 70 });
        if (performance.now() - q > 24) { await breathe(); q = performance.now(); } } }
    have = true;
  }
  const lightGrid = (img) => { const [nx, ny, nz] = [205, 47, 108], c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data, o = new Uint8Array(nx * ny * nz * 4); for (let n = 0; n < nz; n++) { const r = Math.floor(n / 9), k = n % 9; for (let y = 0; y < ny; y++) { const s = ((r * ny + y) * c.width + k * nx) * 4; o.set(d.subarray(s, s + nx * 4), (n * ny + y) * nx * 4); } } const t = new THREE.Data3DTexture(o, nx, ny, nz); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping; t.unpackAlignment = 1; t.needsUpdate = true; U.lg.value = t; R.initTexture(t); };

  // ── bloom, and the way to the screen
  const V2 = () => new THREE.Vector2(), bU = { t: v(null), d: v(V2()) }, UN = 'vec3 un(vec3 c){return mix(c,.6-.4*log(max(1.-(c-.6)/.4,.0012)),step(.6,c));}';
  const bright = quad(`precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;${UN}void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(max(un(texture(t,u+d*vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)).rgb)-.9,0.),4.);o=vec4(c*.25,1.);}`, bU);
  const blur = quad('precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){vec2 u=v*.5+.5;vec3 c=texture(t,u).rgb*.1964826;c+=(texture(t,u+d*1.4117647).rgb+texture(t,u-d*1.4117647).rgb)*.2969069;c+=(texture(t,u+d*3.2941176).rgb+texture(t,u-d*3.2941176).rgb)*.0944704;c+=(texture(t,u+d*5.1764706).rgb+texture(t,u-d*5.1764706).rgb)*.0103814;o=vec4(c,1.);}', bU);
  const oU = { t: v(main.texture), b0: v(bl[0].texture), b1: v(bl[2].texture), bk: v(0), fade: v(1), hero: v(black), hk: v(0), hs: v(new THREE.Vector4(1, 1, 0, 0)), hd: v(0), as: v(1) };
  const last = quad(`precision highp float;uniform sampler2D t,b0,b1,hero;uniform float bk,fade,hk,hd,as;uniform vec4 hs;in vec2 v;out vec4 o;${UN}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);if(fade>0.){c=texture(t,u).rgb;if(bk>0.){vec3 x=un(c)+(texture(b0,u).rgb*.20+texture(b1,u).rgb*.12)*bk;c=mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}float g=length(v*vec2(.5,.4));c*=1.-.30*smoothstep(.3,.8,g)*bk;c*=fade;}
      vec3 e=pow(c,vec3(1./2.2));
      if(hk>0.){vec2 q=vec2(u.x,1.-u.y);vec3 a=texture(hero,clamp((q-.5)*hs.xy+.5+hs.zw,0.,1.)).rgb;float y=dot(a,vec3(.3,.55,.15));vec3 n=pow(a,vec3(1.+1.5*hd))*mix(vec3(1.),vec3(.40,.52,.86),hd)*(1.-.45*hd);float th=(1.-hk)*1.35,m=smoothstep(th-.35,th,y);e=e*(1.-m)+n*m;}
      o=vec4(e+(h(gl_FragCoord.xy)-.5)/255.,1.);}`, oU);
  let W = 8, H = 8, fine = .35, wetK = 1; const level = (q) => { fine = [.35, .5, .8, 1, 1.2][q] || 1.2; wetK = q > 1 ? 1.5 : 1; if (q > 2) main.samples = 2; }, size = (w, h, asp) => { W = Math.max(8, w); H = Math.max(8, h); tall = asp < 1; oU.as.value = asp; main.setSize(W, H); refl.setSize(Math.ceil(W / 2 / wetK), Math.ceil(H / 2 / wetK)); bl[0].setSize(W >> 2, H >> 2); bl[1].setSize(W >> 2, H >> 2); bl[2].setSize(W >> 4, H >> 4); bl[3].setSize(W >> 4, H >> 4); };
  const pass = (s, to, t, dx, dy) => { bU.t.value = t; bU.d.value.set(dx, dy); R.setRenderTarget(to); R.render(s, cam); };

  const basis = (q, tx, ty, near, far) => { const p = q[3] * RAD, a = q[4] * RAD, cp = Math.cos(p), sp = Math.sin(p), ca = Math.cos(a), sa = Math.sin(a), f = [cp * ca, cp * sa, sp], r = [sa, -ca, 0], u = [-sp * ca, -sp * sa, cp]; U.cp.value.set(q[0], q[1], q[2]); U.cf.value.set(...f); U.cr.value.set(...r); U.cu.value.set(...u); U.tn.value.set(tx, ty); U.ch.value = q[2];
    U.vp.value.set(r[0] / tx, r[1] / tx, r[2] / tx, 0, u[0] / ty, u[1] / ty, u[2] / ty, 0, (far + near) / (far - near) * f[0], (far + near) / (far - near) * f[1], (far + near) / (far - near) * f[2], -2 * far * near / (far - near), f[0], f[1], f[2], 0); };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const show = (q, tx, ty, k, mirror) => { const near = q[2] < 1700, pf = [U.cf.value.toArray(), U.cr.value.toArray(), U.cu.value.toArray()], sx = Math.hypot(1, tx), sy = Math.hypot(1, ty), sees = (c, r) => { const d = [c[0] - q[0], c[1] - q[1], c[2] - (mirror ? .26 - q[2] : q[2])]; const z = dot(d, pf[0]); return z > -r && Math.abs(dot(d, pf[1])) < z * tx + r * sx && Math.abs(dot(d, pf[2])) < Math.max(z, 0) * ty * (mirror ? 1.6 : 1) + r * sy * 1.4; }; let n = 0;
    chunks.forEach((c) => { const far = Math.hypot(Math.max(c.x0 - q[0], q[0] - c.x1, 0), Math.max(Math.abs(q[1]) - 60, 0), Math.max(0, q[2] - 25)); let on = have && near && far < (c.max || 1700) && c.x1 > q[0] - 1; if (on && c.r) { const lim = Math.max(fine * Math.max(far, 1) * k, mirror ? .35 : 0); let a = 0, b = c.r.length; while (a < b) { const m = (a + b) >> 1; if (c.r[m] >= lim) a = m + 1; else b = m; } c.m.geometry.instanceCount = a; on = a > 0; } c.m.visible = on; c.m.material = c.mats[mirror ? 1 : 0]; if (on) n++; });
    const grow = U.rise.value > .002; fars.forEach((c) => { const on = have && grow && sees(c.c, c.r) && (!mirror || c.c[0] < 1500); c.m.visible = on; c.m.material = c.mats[mirror ? 1 : 0]; }); if (water) water.visible = !mirror && have && q[2] < 3000; return n; };
  let seen = false; // how far away everything is from the photographer's place: what is hidden from there must not get the photograph
  const depths = () => { const t = new THREE.WebGLRenderTarget(1500, 1000, { type, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }), q = [...P0, PITCH, YAW]; basis(q, PWT, PHT, .5, 9000); U.mode.value = 2; U.pxa.value = 2 * PHT / 1000; U.rise.value = 1; show(q, PWT, PHT, 0, false); const c = R.getClearColor(new THREE.Color()), a = R.getClearAlpha(); R.setRenderTarget(t); R.setClearColor(new THREE.Color(4000, 4000, 4000), 1); R.clear(); R.render(scene, cam); R.setClearColor(c, a); R.setRenderTarget(null); U.mode.value = 0; U.dp.value = t.texture; U.od.value = half ? 1 : 0; seen = true; };
  const E = { U, out: oU, get way() { return tall ? wayT : way; }, get have() { return have; }, build, lightGrid, size, level, F_, near: false,
    set: (k, t) => { U[k].value = t; }, unzip: async (b) => { if (typeof DecompressionStream !== 'undefined') try { return new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); } catch {} return gunzipSync(new Uint8Array(await b.arrayBuffer())); },
    // one picture: log distance L, window shape asp, seconds t
    draw(L, asp, t, photoW) {
      const w = E.way, f = w.f(L), q = w.at(L), h = q[2], fa = tall ? .5 : 16 / 9, ty0 = tall ? HT : HT * 1.5 / fa, tx0 = ty0 * fa, nx = tx0 * Math.min(1, asp / fa), ny = ty0 * Math.min(1, fa / asp), zoom = Math.min(PWT / nx, PHT / ny) ** ramp(38, F_, f), tx = nx * zoom, ty = ny * zoom, end = L <= w.L1 + 1e-6; E.f = f; E.pos = q;
      U.rise.value = ramp(Math.log(3300), Math.log(1500), Math.log(h)); if (have && !seen && U.lg.value) depths();
      U.pm.value = end ? 1 : .999 * ramp(56, 79, f); U.pg.value = end ? 1 : .999 * ramp(66, 82, f); U.pe.value = .0001 + .06 * (1 - ramp(74, F_, f)); U.pl.value = Math.max(0, Math.log2(photoW / PWT * tx / W)); U.time.value = t; U.pxa.value = 2 * ty / H;
      const near = Math.max(.35, h * (h > 60 ? .08 : .05)), far = 14000 + 4 * h; basis(q, tx, ty, near, far);
      const wet = have && h < 200 && f < 82; if (wet) { U.pxa.value = 4 * ty / H; show(q, tx, ty, U.pxa.value, true); R.setRenderTarget(refl); R.clear(); R.render(gM, cam); R.render(scene, cam); U.pxa.value = 2 * ty / H; }
      U.res.value.set(W, H); show(q, tx, ty, U.pxa.value, false); R.setRenderTarget(main); R.clear(); R.render(gS, cam); if (!end) R.render(scene, cam);
      const bk = (1 - ramp(58, 80, f)) * ramp(9000, 1500, h); oU.bk.value = bk; if (bk > 0) { pass(bright, bl[0], main.texture, 1 / W, 1 / H); pass(blur, bl[1], bl[0].texture, 4 / W, 0); pass(blur, bl[0], bl[1].texture, 0, 4 / H); pass(blur, bl[3], bl[0].texture, 14 / W, 0); pass(blur, bl[2], bl[3].texture, 0, 14 / H); pass(blur, bl[3], bl[2].texture, 24 / W, 0); pass(blur, bl[2], bl[3].texture, 0, 24 / H); }
      R.setRenderTarget(null); R.render(last, cam); },
    show: () => { R.setRenderTarget(null); R.render(last, cam); } };
  return E;
}
