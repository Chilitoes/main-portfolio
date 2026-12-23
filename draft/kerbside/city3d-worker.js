/* Kerbside — builds the 3D city off the main thread.

   Reads the same OpenFreeMap vector tiles as the map (zoom 14, about 2.4 km
   wide), and turns building outlines, roads, rails, grass, water and courts
   into compact buffers for city3d.js. Footprints, heights, colours and block
   numbers are OpenStreetMap's; window patterns, roofs and roof objects are
   picked to suit the size and surroundings of each building, so they are an
   illustration, not a survey. */
"use strict";
// ---- small vector-tile reader
function mvt(buf, want) {
  const b = new Uint8Array(buf), dv = new DataView(b.buffer, b.byteOffset, b.byteLength), td = new TextDecoder();
  let p = 0;
  const vi = () => { let r = 0, s = 0, c; do { c = b[p++]; r += (c & 127) * 2 ** s; s += 7; } while (c > 127); return r; };
  const skip = (w) => { if (w === 0) vi(); else if (w === 1) p += 8; else if (w === 2) { const n = vi(); p += n; } else p += 4; };
  const val = (end) => { let v = null; while (p < end) { const t = vi(), f = t >> 3; 
    if (f === 1) { const n = vi(); v = td.decode(b.subarray(p, p + n)); p += n; } else if (f === 2) { v = dv.getFloat32(p, true); p += 4; }
    else if (f === 3) { v = dv.getFloat64(p, true); p += 8; } else if (f === 6) { const n = vi(); v = n % 2 ? -(n + 1) / 2 : n / 2; } else if (f === 7) v = !!vi(); else if (f === 4 || f === 5) v = vi(); else skip(t & 7); } return v; };
  const out = {};
  while (p < b.length) {
    const t = vi(); if (t >> 3 !== 3) { skip(t & 7); continue; }
    const end = vi() + p, feats = [], keys = [], vals = []; let name = "", extent = 4096;
    while (p < end) { const t = vi(), f = t >> 3;
      if (f === 1) { const n = vi(); name = td.decode(b.subarray(p, p + n)); p += n; if (want && !want[name]) { p = end; } }
      else if (f === 2) { const n = vi(); feats.push(p, p + n); p += n; }
      else if (f === 3) { const n = vi(); keys.push(td.decode(b.subarray(p, p + n))); p += n; }
      else if (f === 4) { const n = vi(), e = p + n; vals.push(val(e)); p = e; }
      else if (f === 5) extent = vi(); else skip(t & 7); }
    p = end; if (want && !want[name]) continue;
    const L = out[name] = { extent, features: [] };
    for (let i = 0; i < feats.length; i += 2) {
      p = feats[i]; const e = feats[i + 1], o = { type: 0, p: {}, g: [] };
      while (p < e) { const t = vi(), f = t >> 3;
        if (f === 2) { const e2 = vi() + p; while (p < e2) { const k = keys[vi()], v = vals[vi()]; if (k.length < 5 || k.slice(0, 5) !== "name:") o.p[k] = v; } }
        else if (f === 3) o.type = vi();
        else if (f === 4) { const e2 = vi() + p; let x = 0, y = 0, cur = null;
          while (p < e2) { const c = vi(), id = c & 7; let n = c >> 3;
            if (id === 7) continue;
            while (n--) { const a = vi(), d = vi(); x += a % 2 ? -(a + 1) / 2 : a / 2; y += d % 2 ? -(d + 1) / 2 : d / 2; if (id === 1) o.g.push(cur = []); cur.push(x, y); } } }
        else skip(t & 7); }
      L.features.push(o);
    }
    p = end;
  }
  return out;
}

// ---- earcut 3.3.0, (c) 2026 Mapbox, ISC licence (github.com/mapbox/earcut)
const earcut = (() => { const exports = {}, module = { exports }; !function(t,n){"object"==typeof exports&&"undefined"!=typeof module?n(exports):"function"==typeof define&&define.amd?define(["exports"],n):n((t="undefined"!=typeof globalThis?globalThis:t||self).earcut={})}(this,function(t){"use strict";const n=new Set,e=[];let r=!1,x=0,o=0;function i(t,n,e,r,o){let i=null;const l=H(t,n,e,r);if(x+=o?Math.abs(l):-Math.abs(l),o===l>0)for(let x=n;x<e;x+=r)i=B(x/r|0,t[x],t[x+1],i);else for(let x=e-r;x>=n;x-=r)i=B(x/r|0,t[x],t[x+1],i);return i&&_(i,i.next)&&(C(i),i=i.next),i}function l(t,e=t){const x=e===t;let o,i=t;do{o=!1,i===i.next||0!==n.size&&n.has(i)||!_(i,i.next)&&0!==T(i.prev,i,i.next)?(x||i!==e)&&(i=i.next,o=!x):((x||i===e)&&(e=i.prev),r=!0,C(i),i=i.prev,o=!0)}while(o||i!==e);return e}function f(t,n,e,x,i){i&&function(t,n,e,r){let x=t,o=0;do{x.z=N(x.x,x.y,n,e,r),z[o++]=x,x=x.next}while(x!==t);!function(t){if(t<=32){for(let n=1;n<t;n++){const t=z[n],e=t.z;let r=n-1;for(;r>=0&&z[r].z>e;)z[r+1]=z[r],r--;z[r+1]=t}return}I.length<t&&(I=new Uint32Array(t),j=new Uint32Array(t),U=new Array(t));for(let n=0;n<t;n++)I[n]=z[n].z;F(t,z,I,U,j,0),F(t,U,j,z,I,8),F(t,z,I,U,j,16),F(t,U,j,z,I,24)}(o);let i=null;for(let t=0;t<o;t++){const n=z[t];n.prevZ=i,i&&(i.nextZ=n),i=n}i.nextZ=null,z.fill(null,0,o),U.fill(null,0,o)}(t,e,x,i);let f=t,a=!1,h=!!i&&function(t){let n=t;do{if(T(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==t);return!0}(t),p=0;for(;t.prev!==t.next;){const o=t.prev,v=t.next,M=T(o,t,v);if(M<0&&(h||(i?c(t,e,x,i):u(t))))n.push(o.i,t.i,v.i),p-=M,C(t),t=v,f=v;else if(h=!1,(t=v)===f){if(r=!1,t=l(t),r){f=t;continue}if(!a){f=t=y(t,n),a=!0;continue}s(t);break}}o+=p}function u(t){const n=t.prev,e=t,r=t.next,x=n.x,o=e.x,i=r.x,l=n.y,f=e.y,u=r.y,c=Math.min(x,o,i),y=Math.min(l,f,u),s=Math.max(x,o,i),a=Math.max(l,f,u);let h=r.next;for(;h!==n;){if(h.x>=c&&h.x<=s&&h.y>=y&&h.y<=a&&(x!==h.x||l!==h.y)&&P(x,l,o,f,i,u,h.x,h.y)&&T(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function c(t,n,e,r){const x=t.prev,o=t,i=t.next,l=x.x,f=o.x,u=i.x,c=x.y,y=o.y,s=i.y,a=Math.min(l,f,u),h=Math.min(c,y,s),p=Math.max(l,f,u),v=Math.max(c,y,s),M=N(a,h,n,e,r),d=N(p,v,n,e,r);let g=t.prevZ;for(;g&&g.z>=M;){if(g.x>=a&&g.x<=p&&g.y>=h&&g.y<=v&&g!==i&&(l!==g.x||c!==g.y)&&P(l,c,f,y,u,s,g.x,g.y)&&T(g.prev,g,g.next)>=0)return!1;g=g.prevZ}let m=t.nextZ;for(;m&&m.z<=d;){if(m.x>=a&&m.x<=p&&m.y>=h&&m.y<=v&&m!==i&&(l!==m.x||c!==m.y)&&P(l,c,f,y,u,s,m.x,m.y)&&T(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function y(t,n){let e=t,r=!1;do{const x=e.prev,i=e.next.next;D(x,e,e.next,i,!1)&&L(x,i)&&L(i,x)&&(n.push(x.i,e.i,i.i),o+=Math.abs(T(x,e,i)),C(e),C(e.next),e=t=i,r=!0),e=e.next}while(e!==t);return r?l(e):e}function s(t){let n=t;do{let t=n.next.next;for(;t!==n.prev;){if(n.i!==t.i&&S(n,t)){let r=q(n,t);return n=l(n,n.next),r=l(r,r.next),void e.push(r,n)}t=t.next}n=n.next}while(n!==t)}let a=!1;function h(t,n){return t.x-n.x||t.y-n.y||(t.next.y-t.y)/(t.next.x-t.x)-(n.next.y-n.y)/(n.next.x-n.x)}function p(t,n){const e=function(t,n){let e=n;const r=t.x,x=t.y;let o,i=-1/0;if(_(t,e))return e;for(let n=0,l=0;n<d;n++,l+=4){if(x<M[l+1]||x>M[l+3]||M[l]>r||M[l+2]<=i)continue;const f=b(n);e=Z(n);do{if(_(t,e.next))return e.next;if(x<=e.y&&x>=e.next.y&&e.next.y!==e.y){const t=e.x+(x-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(t<=r&&t>i&&(i=t,o=e.x<e.next.x?e:e.next,t===r))return o}e=e.next}while(e!==f)}if(!o)return null;const l=o.x,f=o.y,u=Math.min(x,f),c=Math.max(x,f);let y=1/0;for(let n=0,s=0;n<d;n++,s+=4){if(M[s+2]<l||M[s]>r||M[s+3]<u||M[s+1]>c)continue;const a=b(n);e=Z(n);do{if(r>=e.x&&e.x>=l&&r!==e.x&&P(x<f?r:i,x,l,f,x<f?i:r,x,e.x,e.y)){const n=Math.abs(x-e.y)/(r-e.x);(L(e,t)||e.y===x&&e.next.y===x&&e.next.x>r)&&(n<y||n===y&&(e.x>o.x||e.x===o.x&&A(o,e)))&&(o=e,y=n)}e=e.next}while(e!==a)}return o}(t,n);if(!e)return n;const r=q(e,t);w(e,r.next.next),l(r.prev,r);const x=e.prev;return 0===T(x,e,t)&&(x.x-e.x)*(t.x-e.x)+(x.y-e.y)*(t.y-e.y)<0?e:l(e,e.next)}const v=16;let M=new Float64Array(0),d=0;const g=[],m=[];function w(t,n){let e=t;do{const t=d++;g[t]=e;let r=e.x,x=e.y,o=e.x,i=e.y,l=0;do{const n=e.next;e.z=t,n.x<r&&(r=n.x),n.x>o&&(o=n.x),n.y<x&&(x=n.y),n.y>i&&(i=n.y),e=n}while(++l<v&&e!==n);m[t]=e;const f=4*t;M[f]=r,M[f+1]=x,M[f+2]=o,M[f+3]=i}while(e!==n)}function b(t){let n=m[t];for(;n.prev.next!==n;)n=n.next;return m[t]=n,n}function Z(t){let n=g[t];for(;n.prev.next!==n;)n=n.next;return g[t]=n,n}function A(t,n){return T(t.prev,t,n.prev)<0&&T(n.next,t,t.next)<0}const z=[];let U=[],I=new Uint32Array(0),j=new Uint32Array(0);const k=new Uint32Array(256);function F(t,n,e,r,x,o){k.fill(0);for(let n=0;n<t;n++)k[e[n]>>>o&255]++;let i=0;for(let t=0;t<256;t++){const n=k[t];k[t]=i,i+=n}for(let i=0;i<t;i++){const t=e[i],l=k[t>>>o&255]++;r[l]=n[i],x[l]=t}}function N(t,n,e,r,x){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-e)*x|0)|t<<8))|t<<4))|t<<2))|t<<1))|(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-r)*x|0)|n<<8))|n<<4))|n<<2))|n<<1))<<1}function O(t){let n=t,e=t;do{(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next}while(n!==t);return e}function P(t,n,e,r,x,o,i,l){return(x-i)*(n-l)>=(t-i)*(o-l)&&(t-i)*(r-l)>=(e-i)*(n-l)&&(e-i)*(o-l)>=(x-i)*(r-l)}function S(t,n){const e=_(t,n)&&T(t.prev,t,t.next)>0&&T(n.prev,n,n.next)>0;return t.next.i!==n.i&&(e||L(t,n)&&L(n,t)&&(0!==T(t.prev,t,n.prev)||0!==T(t,n.prev,n)))&&!function(t,n){const e=Math.min(t.x,n.x),r=Math.max(t.x,n.x),x=Math.min(t.y,n.y),o=Math.max(t.y,n.y);let i=t;do{const l=i.next;if(i.x>r&&l.x>r||i.x<e&&l.x<e||i.y>o&&l.y>o||i.y<x&&l.y<x)i=l;else{if(i.i!==t.i&&l.i!==t.i&&i.i!==n.i&&l.i!==n.i&&D(i,l,t,n))return!0;i=l}}while(i!==t);return!1}(t,n)&&(e||function(t,n){let e=t,r=!1;const x=(t.x+n.x)/2,o=(t.y+n.y)/2;do{const t=e.next;e.y>o!=t.y>o&&x<(t.x-e.x)*(o-e.y)/(t.y-e.y)+e.x&&(r=!r),e=t}while(e!==t);return r}(t,n))}function T(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function _(t,n){return t.x===n.x&&t.y===n.y}function D(t,n,e,r,x=!0){const o=T(t,n,e),i=T(t,n,r),l=T(e,r,t),f=T(e,r,n);return(o>0&&i<0||o<0&&i>0)&&(l>0&&f<0||l<0&&f>0)||!!x&&(!(0!==o||!E(t,e,n))||(!(0!==i||!E(t,r,n))||(!(0!==l||!E(e,t,r))||!(0!==f||!E(e,n,r)))))}function E(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function L(t,n){return T(t.prev,t,t.next)<0?T(t,n,t.next)>=0&&T(t,t.prev,n)>=0:T(t,n,t.prev)<0||T(t,t.next,n)<0}function q(t,n){const e=G(t.i,t.x,t.y),r=G(n.i,n.x,n.y),x=t.next,o=n.prev;return t.next=n,n.prev=t,e.next=x,x.prev=e,r.next=e,e.prev=r,o.next=r,r.prev=o,r}function B(t,n,e,r){const x=G(t,n,e);return r?(x.next=r.next,x.prev=r,r.next.prev=x,r.next=x):(x.prev=x,x.next=x),x}function C(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),a&&function(t,n){const e=4*t.z;n.x<M[e]&&(M[e]=n.x),n.y<M[e+1]&&(M[e+1]=n.y),n.x>M[e+2]&&(M[e+2]=n.x),n.y>M[e+3]&&(M[e+3]=n.y)}(t.prev,t.next)}function G(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function H(t,n,e,r){const x=t[n+1];let o=0;for(let i=n,l=e-r;i<e;i+=r)o+=(t[l]-t[i])*(t[i+1]-x+(t[l+1]-x)),l=i;return o}let J,K,Q,R,V,W=0,X=0;function Y(t,n,e,r,x,o){return(e-t)*(o-n)-(r-n)*(x-t)}function $(t,n,e,r,x,o,i,l){const f=t-i,u=n-l,c=e-i,y=r-l,s=x-i,a=o-l,h=f*f+u*u,p=c*c+y*y,v=s*s+a*a,M=h+p+v;return f*(y*v-p*a)-u*(c*v-p*s)+h*(c*a-y*s)<=1e-13*M*M}function tt(t){return t-t%3+(t+1)%3}t.default=function(t,r,u=2){const c=r&&r.length,y=c?r[0]*u:t.length;n.size&&n.clear(),x=o=0;let s=i(t,0,y,u,!0);const g=[];if(!s||s.next===s.prev)return g;let m=0,b=0,Z=0;if(c&&(s=function(t,e,r,x){const o=[];for(let r=0,l=e.length;r<l;r++){const f=i(t,e[r]*x,r<l-1?e[r+1]*x:t.length,x,!1);f===f.next&&n.add(f),o.push(O(f))}o.sort(h),function(t,n){const e=Math.ceil((t+2*n)/v)+n+2;M.length<4*e&&(M=new Float64Array(4*e));d=0}(t.length/x,e.length),w(r,r),a=!0;for(let t=0;t<o.length;t++)r=p(o[t],r);return a=!1,l(r)}(t,r,s,u)),t.length>80*u){m=t[0],b=t[1];let n=m,e=b;for(let r=u;r<y;r+=u){const x=t[r],o=t[r+1];x<m&&(m=x),o<b&&(b=o),x>n&&(n=x),o>e&&(e=o)}Z=Math.max(n-m,e-b),Z=0!==Z?32767/Z:0}for(f(s,g,m,b,Z);e.length;)f(e.pop(),g,m,b,Z);return g},t.deviation=function(t,n,e,r){const x=n&&n.length,o=x?n[0]*e:t.length;let i=Math.abs(H(t,0,o,e));if(x)for(let r=0,x=n.length;r<x;r++){const o=n[r]*e,l=r<x-1?n[r+1]*e:t.length;i-=Math.abs(H(t,o,l,e))}let l=0;for(let n=0;n<r.length;n+=3){const x=r[n]*e,o=r[n+1]*e,i=r[n+2]*e;l+=Math.abs((t[x]-t[i])*(t[o+1]-t[x+1])-(t[x]-t[o])*(t[i+1]-t[x+1]))}if(0===l){let n=0;for(let r=0;r<t.length;r+=e)n=Math.max(n,Math.abs(t[r]),Math.abs(t[r+1]));return Math.abs(i)<=t.length*n*n*Number.EPSILON?0:1}return Math.abs((l-i)/i)},t.flatten=function(t){const n=[],e=[],r=t[0][0].length;let x=0;for(const o of t){for(const t of o)for(let e=0;e<r;e++)n.push(t[e]);x&&o.length&&e.push(x),x+=o.length}return{vertices:n,holes:e,dimensions:r}},t.lastDeviation=function(){return o===x?0:Math.abs((o-x)/x)},t.refine=function(t,n,e=2){const r=t,x=r.length;if(x<6)return;let o=!1;for(let t=0,i=0;0===i&&t<x;t+=3){const x=r[t]*e,l=r[t+1]*e,f=r[t+2]*e;i=Y(n[x],n[x+1],n[l],n[l+1],n[f],n[f+1]),o=i<0}!function(t){(!J||J.length<t)&&(J=new Int32Array(t));(!K||K.length<t)&&(K=new Int32Array(t));(!V||V.length<t)&&(V=new Uint8Array(t));let n=1;for(;n<4*t;)n<<=1;(!Q||Q.length<n)&&(Q=new Int32Array(n),R=new Uint32Array(n));W=n-1}(x),X++,K.fill(-1,0,x);let i=0;for(let t=0;t<x;t++){const n=r[t],e=r[tt(t)],x=n<e?n:e,o=n<e?e:n;let l=(Math.imul(x,2654435761)^Math.imul(o,2246822507))&W;for(;R[l]===X;){const n=Q[l];if(-1!==n){const e=r[n],f=r[tt(n)];if(e===x&&f===o||e===o&&f===x){K[t]=n,K[n]=t,Q[l]=-1,V[n]=1,J[i++]=n;break}}l=l+1&W}R[l]!==X&&(Q[l]=t,R[l]=X)}for(;i>0;){const t=J[--i];V[t]=0;const x=K[t];if(-1===x)continue;const l=t-t%3,f=x-x%3,u=l+(t+2)%3,c=l+(t+1)%3,y=f+(x+2)%3,s=f+(x+1)%3,a=r[u],h=r[o?c:t],p=r[o?t:c],v=r[y],M=n[a*e],d=n[a*e+1],g=n[h*e],m=n[h*e+1],w=n[p*e],b=n[p*e+1],Z=n[v*e],A=n[v*e+1];if(!$(M,d,g,m,w,b,Z,A)&&Y(M,d,g,m,Z,A)>0&&Y(M,d,Z,A,w,b)>0){r[t]=v,r[x]=a;const n=K[y],e=K[u];K[t]=n,-1!==n&&(K[n]=t),K[x]=e,-1!==e&&(K[e]=x),K[u]=y,K[y]=u,-1!==n&&0===V[t]&&(V[t]=1,J[i++]=t),-1!==e&&0===V[x]&&(V[x]=1,J[i++]=x),-1!==K[c]&&0===V[c]&&(V[c]=1,J[i++]=c),-1!==K[s]&&0===V[s]&&(V[s]=1,J[i++]=s)}}},Object.defineProperty(t,"__esModule",{value:!0})}); return exports.default; })();
const Q = 24;                                  // 1/24 m steps in the position buffers (offset 64 m)
const LAYER = { hdbwin: 0, hdbcorr: 1, gable: 2, condo: 3, office: 4, ribbon: 5, landed: 6, shophouse: 7, factory: 8, school: 9, voiddeck: 10, shops: 11, lobby: 12, base: 13, roof: 14, clay: 15, metal: 16, grass: 17, asphalt: 18, paving: 19, plain: 20, scrub: 21, water: 22, digits: 23 };
const BAY = [6, 6, 8, 6, 1.5, 6, 10, 6, 6, 3, 4, 4, 6, 12, 6, 6, 6, 6, 6, 6, 6];      // m per bay, by layer
const WANT = { building: 1, transportation: 1, landcover: 1, landuse: 1, park: 1, water: 1, waterway: 1, aeroway: 1, poi: 1, housenumber: 1 };
const h2 = (x, y) => { let h = (Math.round(x) * 374761393 + Math.round(y) * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const NAMED = { white: "#ffffff", grey: "#9a9a9a", gray: "#9a9a9a", lightgrey: "#d0d0d0", lightgray: "#d0d0d0", darkgrey: "#6f6f6f", brown: "#8a5a3c", teal: "#2f8080", black: "#33363a", red: "#b04a40", beige: "#ece3cc", burlywood: "#d8b98c", navy: "#33456b", blue: "#4a6fa5", green: "#5f8f62", yellow: "#e3cd76", orange: "#d98b4a", silver: "#c4c6c8", cream: "#f3ead2", pink: "#e0b7b7", maroon: "#7a3b3a", tan: "#d2b48c", ivory: "#f4f1e2" };
const hex = (c) => { c = NAMED[c] || c; if (/^#[0-9a-f]{3}$/i.test(c)) c = "#" + [...c.slice(1)].map((q) => q + q).join(""); return /^#[0-9a-f]{6}$/i.test(c || "") ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : null; };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

class Buf { // growing byte buffer
  constructor(stride) { this.s = stride; this.n = 0; this.b = new ArrayBuffer(stride * 4096); this.v = new DataView(this.b); }
  next() { if ((this.n + 1) * this.s > this.b.byteLength) { const b = new ArrayBuffer(this.b.byteLength * 2); new Uint8Array(b).set(new Uint8Array(this.b)); this.b = b; this.v = new DataView(b); } return this.n++ * this.s; }
  done() { return this.b.slice(0, this.n * this.s); }
}
const area = (r) => { let a = 0; for (let i = 0, n = r.length; i < n; i += 2) { const j = (i + 2) % n; a += r[i] * r[j + 1] - r[j] * r[i + 1]; } return a / 2; };
const inside = (x, y, r) => { let c = false; for (let i = 0, n = r.length, j = n - 2; i < n; j = i, i += 2) if ((r[i + 1] > y) !== (r[j + 1] > y) && x < (r[j] - r[i]) * (y - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
const bbox = (r) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); c = Math.max(c, r[i]); b = Math.min(b, r[i + 1]); d = Math.max(d, r[i + 1]); } return [a, b, c, d]; };
function clean(r, tol) { // drop doubled points and points on a straight line
  let p = [];
  for (let i = 0; i < r.length; i += 2) { const n = p.length; if (!n || Math.hypot(r[i] - p[n - 2], r[i + 1] - p[n - 1]) > .25) p.push(r[i], r[i + 1]); }
  if (p.length > 2 && Math.hypot(p[0] - p[p.length - 2], p[1] - p[p.length - 1]) < .25) p.length -= 2;
  for (let again = true; again && p.length > 6;) { again = false;
    for (let i = 0; i < p.length && p.length > 6; i += 2) { const n = p.length, a = (i + n - 2) % n, c = (i + 2) % n, dx = p[c] - p[a], dy = p[c + 1] - p[a + 1], L = Math.hypot(dx, dy) || 1;
      if (Math.abs((p[i] - p[a]) * dy - (p[i + 1] - p[a + 1]) * dx) / L < tol && (p[i] - p[a]) * dx + (p[i + 1] - p[a + 1]) * dy > 0) { p.splice(i, 2); i -= 2; again = true; } } }
  return p;
}
function obb(r) { // smallest box around an outline: centre, long axis, half sizes
  let best = null;
  for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, dx = r[j] - r[i], dy = r[j + 1] - r[i + 1], L = Math.hypot(dx, dy); if (L < 1.5) continue;
    const ux = dx / L, uy = dy / L; let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    for (let k = 0; k < r.length; k += 2) { const s = r[k] * ux + r[k + 1] * uy, t = -r[k] * uy + r[k + 1] * ux; a = Math.min(a, s); b = Math.max(b, s); c = Math.min(c, t); d = Math.max(d, t); }
    const A = (b - a) * (d - c); if (!best || A < best.A) best = { A, ux, uy, a, b, c, d }; }
  if (!best) return null;
  let { ux, uy, a, b, c, d } = best; if (d - c > b - a) { [ux, uy, a, b, c, d] = [-uy, ux, c, d, -b, -a]; }
  const s = (a + b) / 2, t = (c + d) / 2;
  return { ux, uy, x: s * ux - t * uy, y: s * uy + t * ux, hl: (b - a) / 2, hw: (d - c) / 2 };
}
// polygon feature -> [[outer, hole, …], …] in metres
function polys(f, k, tol = .3) { const out = []; for (const g of f.g) { const r = clean(g.map((v) => v * k), tol); if (r.length < 6) continue; const a = area(r); if (a > .5) out.push([r]); else if (a < -.5 && out.length) out[out.length - 1].push(r); } return out; }

const HDB = [["#f1ece1", "#c98f6b"], ["#efeeea", "#7fa3bf"], ["#f3e9d6", "#b5665a"], ["#eceff0", "#e0b45f"], ["#f2eee6", "#87a987"], ["#eee8e4", "#a585a0"], ["#f0ece0", "#5d87a8"], ["#f4efe4", "#d98a63"], ["#e9ebe6", "#6f9c98"]].map((p) => p.map(hex));
const LOW = ["#f3eee3", "#efe6d6", "#f5f3ee", "#e8dfd0", "#f1e3cd", "#e7e4de", "#dfe3e2", "#f0d9c4"].map(hex);
const SHOP = ["#f2e2c0", "#cfe0dc", "#f0cfc0", "#dbe4c8", "#f4efe2", "#c9d8e6", "#ecd3d8", "#efdca2"].map(hex);
const TOWER = ["#e9e7e2", "#dcdad4", "#d3d7d9", "#e6ddcf", "#cfd4d6"].map(hex);
const GLASS = ["#a9c6d8", "#93b7c4", "#b7ccd2", "#8fb0c9", "#a3bdb4", "#c2c6c4", "#b9b3a4"].map(hex);
const TILES_ = [[255, 255, 255, 255], [255, 236, 226, 255], [232, 208, 200, 255], [186, 160, 152, 230], [196, 202, 208, 60], [150, 156, 166, 40], [235, 205, 180, 255]];   // roof tint, 4th = how much of the clay colour stays
const HALF = { motorway: 7.2, trunk: 6.6, primary: 6.2, secondary: 5.4, tertiary: 4.8, minor: 3.4, service: 2.3, raceway: 4, busway: 3.6 };
const LANES = { motorway: 4, trunk: 4, primary: 3, secondary: 3, tertiary: 2, minor: 2 };

function build(t, tx, ty) {
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (ty + .5) / 16384))), S = 40075016.686 * Math.cos(lat) / 16384, k = S / 4096;
  const feats = (n) => t[n] ? t[n].features : [], C = S / 4, cellOf = (x, y) => { const cx = Math.max(0, Math.min(3, x / C | 0)), cy = Math.max(0, Math.min(3, y / C | 0)); return cy * 4 + (cy % 2 ? 3 - cx : cx); };
  const q = (v) => Math.max(0, Math.min(65535, Math.round((v + 64) * Q)));
  // ---- what surrounds a building
  const zones = [], pools = [], shops = new Map(), G = 80, key = (x, y) => (x / G | 0) + (y / G | 0) * 1000;
  for (const f of feats("landuse")) if (/^(commercial|retail|industrial|school|college|university|kindergarten|hospital|military|garages|railway|bus_station)$/.test(f.p.class)) for (const p of polys(f, k)) zones.push({ c: f.p.class, r: p[0], b: bbox(p[0]), a: area(p[0]) });
  zones.sort((a, b) => a.a - b.a);
  for (const f of feats("water")) if (f.p.class === "swimming_pool") for (const p of polys(f, k)) { const b = bbox(p[0]); pools.push([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, area(p[0])]); }
  for (const f of feats("poi")) if (/^(shop|restaurant|office|bank|cafe|fast_food|clothing_store|lodging|bar|grocery|hairdresser|art_gallery|bakery|beer|atm)$/.test(f.p.class)) for (const g of f.g) { const id = key(g[0] * k, g[1] * k); shops.set(id, (shops.get(id) || 0) + 1); }
  const zone = (x, y) => { for (const z of zones) if (x > z.b[0] && x < z.b[2] && y > z.b[1] && y < z.b[3] && inside(x, y, z.r)) return z.c; return ""; };
  const busy = (x, y) => { let n = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) n += (shops.get(key(x + i * G, y + j * G)) || 0); return n; };

  // ---- buildings
  const walls = [], roofs = [], props = [[], [], [], [], [], []], blocks = [], foot = new Map(); let maxH = 0;
  const wall = (cell, x0, y0, x1, y1, z0, z1, b, col, up, gr, nb, nf, ng, gh, flag, seed) => walls.push([cell, x0, y0, x1, y1, z0, z1, b.x, b.y, col, up, gr, nb, nf, ng, gh, flag, seed ?? b.seed]);
  const tri = (cell, pts, idx, b, n, layer, col) => roofs.push([cell, pts, idx, b, n, layer, col]);
  for (const f of feats("building")) {
    if (f.p.hide_3d) continue;
    const mh = +f.p.render_min_height || 0; let H0 = +f.p.render_height || 5; if (H0 - mh < .5) { if (mh) continue; H0 = 4; }
    const own = hex(f.p.colour);
    for (const p of polys(f, k)) {
      const r = p[0], A = area(r), box = obb(r); if (!box || A < 7) continue;
      const cx = box.x, cy = box.y, L = box.hl * 2, W = box.hw * 2, rect = A / (L * W), cell = cellOf(cx, cy);
      if (cx < -70 || cy < -70 || cx > S + 70 || cy > S + 70) continue;
      const seed = h2(cx / 3, cy / 3), estate = h2(Math.floor(cx / 330) + tx * 31, Math.floor(cy / 330) + ty * 17), z = zone(cx, cy), n = busy(cx, cy), pool = pools.some((o) => Math.hypot(o[0] - cx, o[1] - cy) < 75);
      let H = H0, up, gr = 255, fh, gh = 0, tint, end = null, pitched = false, kind;
      const levels = Math.round(H0 / 3.66), counted = !mh && Math.abs(H0 - levels * 3.66) < .8, central = n >= 14;
      if (z === "industrial" || z === "garages" || z === "railway") { kind = H0 > 34 ? "ribbon" : "factory"; }
      else if (/school|college|university|kindergarten/.test(z)) kind = "school";
      else if (z === "hospital") kind = "ribbon";
      else if ((H0 > 155 && !pool) || (H0 > 42 && (z === "commercial" || z === "retail" || (n >= 20 && !pool)))) kind = seed < .62 || H0 > 150 ? "office" : "ribbon";
      else if (z === "commercial" || z === "retail") kind = H0 < 15 && A < 330 ? "shophouse" : "ribbon";
      else if (H0 > 17) kind = pool ? "condo" : (A < 240 && central) ? "ribbon" : central && H0 > 30 && L / W < 1.8 ? "ribbon" : "hdb";
      else if (A > 900) kind = pool ? "condo" : n > 3 ? "ribbon" : L / W > 3 ? "hdb" : "school";
      else kind = n >= 8 && A < 420 && H0 > 6 ? "shophouse" : "landed";
      if (kind === "hdb") { up = 0; fh = 2.95; gr = LAYER.voiddeck; if (counted) H = levels * 2.95 + 1.2; [tint, end] = HDB[Math.floor(estate * HDB.length)]; tint = mix(tint, [255, 255, 255], .25 * seed); if (n >= 7 && A > 300) gr = LAYER.shops; }
      else if (kind === "condo") { up = LAYER.condo; fh = 3.15; gr = LAYER.lobby; if (counted) H = levels * 3.15 + 1.4; tint = TOWER[Math.floor(estate * 5)]; }
      else if (kind === "office") { up = LAYER.office; fh = 4; gr = LAYER.lobby; tint = GLASS[Math.floor(seed * 97 % 1 * 7)]; }
      else if (kind === "ribbon") { up = LAYER.ribbon; fh = 3.8; gr = n > 3 ? LAYER.shops : LAYER.lobby; tint = TOWER[Math.floor(seed * 5)]; }
      else if (kind === "factory") { up = LAYER.factory; fh = 4.5; gr = LAYER.base; tint = mix([232, 234, 235], [188, 204, 216], seed); }
      else if (kind === "school") { up = LAYER.school; fh = 3.6; tint = mix(LOW[Math.floor(seed * 8)], [255, 255, 255], .3); }
      else if (kind === "shophouse") { up = LAYER.shophouse; fh = 3.6; gr = LAYER.shops; tint = SHOP[Math.floor(seed * 8)]; pitched = H0 < 17; }
      else { up = LAYER.landed; fh = 3.2; tint = LOW[Math.floor(seed * 8)]; pitched = H0 < 14; if (counted && levels < 5) H = levels * 3.2 + .3; if (H < 4) up = LAYER.base; }
      if (own) { const lum = (own[0] * .3 + own[1] * .59 + own[2] * .11), soft = mix(own, [lum, lum, lum], .28); tint = mix(soft, [236, 233, 226], lum < 90 ? .42 : .22); end = null; if (kind === "office") tint = mix(tint, [170, 190, 202], .5); }
      if (mh) gr = 255;
      if (gr !== 255) gh = Math.min(H * .6, kind === "hdb" ? 3.5 : gr === LAYER.lobby ? 4.6 : gr === LAYER.base ? 3.4 : 3.9);
      pitched = pitched && rect > .8 && A > 30 && A < 700 && W < 19 && r.length <= 20 && p.length === 1 && seed < .93;
      const b = { x: Math.max(-60, Math.min(S + 60, cx)), y: Math.max(-60, Math.min(S + 60, cy)), seed, H }; maxH = Math.max(maxH, H);
      const nf = Math.max(1, Math.round((H - mh - gh) / fh)), flat = !pitched, top = flat ? H + (A > 90 ? .95 : .3) : H, slab = L / W > 2.1 && kind === "hdb", ends = [];
      for (const ring of p) for (let i = 0; i < ring.length; i += 2) {
        const j = (i + 2) % ring.length, x0 = ring[i], y0 = ring[i + 1], x1 = ring[j], y1 = ring[j + 1], dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy); if (len < .3) continue;
        const along = Math.abs((dx * box.ux + dy * box.uy) / len), side = (dy * -box.uy - dx * box.ux) >= 0; let u = up, col = tint, g = gr;
        if (kind === "hdb") {
          if (len < 3.4) u = LAYER.plain;
          else if (slab && along < .5 && len < 26) { u = LAYER.gable; if (end) col = end; ends.push([x0, y0, x1, y1, len]); }
          else if (slab && side === (seed < .5) && H < 62) u = LAYER.hdbcorr;
          else ends.push([x0, y0, x1, y1, len - 1000]);
        } else if (len < (u === LAYER.office ? 1 : 2.6)) { if (u !== LAYER.office && u !== LAYER.base) u = LAYER.plain; if (len < 2 && g !== 255) g = LAYER.plain; }
        else if (kind === "landed" && len < 5) u = LAYER.gable;
        wall(cell, x0, y0, x1, y1, mh, top, b, col, u, g, Math.max(1, Math.min(255, Math.round(len / BAY[u]))), nf, Math.max(1, Math.round(len / BAY[g === 255 ? 0 : g])), gh, 0);
        if (flat) walls[walls.length - 1].push(H);
      }
      if (kind === "hdb" && H > 14) blocks.push({ r, b, H, ends, cell, bb: bbox(r) });
      // roofs
      const T = seed * 977 % 1;
      if (pitched) {
        const o = kind === "shophouse" ? .25 : .6, hl = box.hl + o, hw = box.hw + o, ax = box.ux, ay = box.uy, P = (s, u, z) => [cx + ax * s - ay * u, cy + ay * s + ax * u, z], z0 = H - .12;
        const col = TILES_[kind === "shophouse" ? (T < .8 ? 1 : 2) : Math.floor(T * 7)], row = W < 8.6 && L / W > 1.25, rise = Math.min(4, (row ? hl : hw) * .52);
        const face = (pts) => { const e = [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1], pts[1][2] - pts[0][2]], g = [pts[2][0] - pts[0][0], pts[2][1] - pts[0][1], pts[2][2] - pts[0][2]]; let n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l * (n[2] < 0 ? -1 : 1)); tri(cell, pts, pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2], b, n, LAYER.clay, col); };
        const a = P(-hl, -hw, z0), c = P(hl, -hw, z0), d = P(hl, hw, z0), e = P(-hl, hw, z0);
        if (row) { const m = P(0, -hw, z0 + rise), g = P(0, hw, z0 + rise); face([a, m, g, e]); face([c, d, g, m]);
          const ge = (s) => { const i0 = P(-box.hl, s * box.hw, z0), i1 = P(box.hl, s * box.hw, z0), i2 = P(0, s * box.hw, z0 + rise * .95); tri(cell, [i0, i1, i2], [0, 1, 2], b, [-ay * s, ax * s, 0], LAYER.plain, [...tint.map(Math.round), 255]); }; ge(1); ge(-1); }
        else { const s = Math.max(0, hl - hw), m = P(-s, 0, z0 + rise), g = P(s, 0, z0 + rise); if (s < .3) { face([a, c, m]); face([c, d, m]); face([d, e, m]); face([e, a, m]); } else { face([a, c, g, m]); face([c, d, g]); face([d, e, m, g]); face([e, a, m]); } }
        maxH = Math.max(maxH, H + rise);
      } else {
        const fl = [], hs = []; p.forEach((g, i) => { if (i) hs.push(fl.length / 2); for (const v of g) fl.push(v); });
        const id = earcut(fl, hs, 2), pts = []; for (let i = 0; i < fl.length; i += 2) pts.push([fl[i], fl[i + 1], H]);
        const metal = kind === "factory", v = 226 + 26 * T; tri(cell, pts, id, b, [0, 0, 1], metal ? LAYER.metal : LAYER.roof, metal ? [v - 8, v - 2, v, 255] : [v, v - 3, v - 9, 255]);
        // objects on the roof
        const put = (kd, s, u, turn = 0, sc = 1) => { const x = cx + box.ux * s - box.uy * u, y = cy + box.uy * s + box.ux * u, c2 = .5 * sc * [7, 9, 9, 12, 6, 2][kd], d2 = .5 * sc * [5, 6, 5, 9, 2, 2][kd];
          for (const [e, g] of [[-c2, -d2], [c2, -d2], [c2, d2], [-c2, d2], [0, 0]]) { const E = turn ? -g : e, F = turn ? e : g, X = x + box.ux * E - box.uy * F, Y = y + box.uy * E + box.ux * F; if (!inside(X, Y, r) || p.slice(1).some((h) => inside(X, Y, h))) return false; }
          props[kd].push([x, y, H, b, Math.atan2(box.uy, box.ux) + (turn ? Math.PI / 2 : 0), sc]); return true; };
        if (A > 130 && mh < H - 6) {
          if (kind === "hdb") { const every = slab ? 34 : 60; for (let s = -box.hl + 15, i = 0; s < box.hl - 5; s += every, i++) { put(0, s, box.hw * .15) || put(0, s, 0, 1) || put(0, s, 0, 0, .7); if (i % 2 === 0) put(1, s + 9, 0) || put(1, s + 9, 0, 1, .8); if (estate < .62) { put(3, s + 20, 0, 0, .9) || put(3, s + 20, 0, 1, .8); } } if (!slab) put(1, 0, 0); if (T < .08) put(5, 4, 0); }
          else if (kind === "office" || kind === "ribbon" || kind === "condo") { const cc = Math.min(1.5, Math.max(.7, Math.sqrt(A) / 28)); put(2, 0, box.hw * .28, 0, cc) || put(2, 0, 0, 0, .7 * cc); put(0, -box.hl * .5, -box.hw * .2, 0, cc) || put(0, 0, 0, 0, .7); put(4, box.hl * .5, -box.hw * .3); if (A > 900) { put(2, box.hl * .55, box.hw * .2, 1, cc); put(1, -box.hl * .2, -box.hw * .45); } if (H > 90 && T < .5) put(5, 0, 0, 0, 1.6); }
          else if (kind === "factory") for (let s = -box.hl + 14; s < box.hl - 8; s += 30) { if (T < .45) { for (let u = -box.hw + 8; u < box.hw - 6; u += 13) put(3, s, u); } else put(s * 7 % 2 < 1 ? 4 : 2, s, box.hw * .4, 0, .9); }
          else if (kind === "school") { put(1, box.hl * .3, 0, 0, .8); if (T < .5) put(3, -box.hl * .3, 0, 0, .9); }
        } else if (A > 60 && T < .5) put(4, 0, 0, 0, .8);
      }
      // where buildings stand, for trees and paths
      const bb = bbox(r); for (let i = Math.floor(bb[0] / 40); i <= bb[2] / 40; i++) for (let j = Math.floor(bb[1] / 40); j <= bb[3] / 40; j++) { const id = i + j * 1000; let l = foot.get(id); if (!l) foot.set(id, l = []); l.push(r, bb); }
    }
  }
  // block numbers, high up on the end walls as on real estates
  for (const f of feats("housenumber")) { const s = String(f.p.housenumber || "").toUpperCase(); if (!/^\d{1,4}[A-F]?$/.test(s)) continue;
    for (const g of f.g) { const x = g[0] * k, y = g[1] * k, o = blocks.find((o) => !o.no && x > o.bb[0] - 1 && x < o.bb[2] + 1 && y > o.bb[1] - 1 && y < o.bb[3] + 1 && inside(x, y, o.r)); if (!o) continue;
      o.no = s; const e = o.ends.sort((a, b) => b[4] - a[4]).slice(0, 2), h = 3.1, w = 2.0;
      for (const [x0, y0, x1, y1] of e) { const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len, tw = s.length * w * .86; if (tw > len - .8) continue;
        const a0 = Math.min(len * .42, len - .5 - tw), ox = uy * .14, oy = -ux * .14; for (let i = 0; i < s.length; i++) { const a = Math.max(.4, a0) + i * w * .86; wall(o.cell, x0 + ux * a + ox, y0 + uy * a + oy, x0 + ux * (a + w) + ox, y0 + uy * (a + w) + oy, o.H - 1.6 - h, o.H - 1.6, o.b, [52, 62, 74], LAYER.digits, 255, 1, 1, 1, 0, 1, "0123456789ABCDEF".indexOf(s[s.length - 1 - i]) / 255); } } } }

  // ---- ground: painted in order, later on top
  const lay = Array.from({ length: 14 }, () => []);
  const poly = (o, p, layer, col, flag = 0) => { const fl = [], hs = []; p.forEach((g, i) => { if (i) hs.push(fl.length / 2); for (const v of g) fl.push(v); }); lay[o].push({ fl, id: earcut(fl, hs, 2), layer, col, flag }); };
  const fields = [], each = (n, fn) => { for (const f of feats(n)) if (f.type === 3) for (const p of polys(f, k, .15)) fn(f.p, p); };
  lay[0].push({ fl: [-40, -40, S + 40, -40, S + 40, S + 40, -40, S + 40], id: [0, 1, 2, 0, 2, 3], layer: LAYER.grass, col: [0, 0, 0, 0], flag: 9 });
  each("landuse", (p, r) => { const c = p.class;
    if (/^(commercial|retail|garages|bus_station|railway)$/.test(c)) poly(1, r, LAYER.paving, [232, 234, 236, 255]); else if (c === "industrial") poly(1, r, LAYER.plain, [226, 226, 222, 255]);
    else if (/^(school|college|university|kindergarten|hospital)$/.test(c)) poly(1, r, LAYER.paving, [240, 236, 226, 255]);
    else if (c === "cemetery") poly(2, r, LAYER.grass, [236, 240, 220, 255]);
    else if (c === "pitch") { const b = obb(r[0]), A = area(r[0]); if (!b) return; fields.push([r[0], bbox(r[0])]); A > 1500 ? poly(4, r, LAYER.grass, [225, 250, 200, 255], 5) : poly(4, r, LAYER.plain, [[96, 142, 118, 255], [88, 124, 156, 255], [172, 104, 84, 255]][Math.floor(h2(b.x, b.y) * 3)], 6); }
    else if (c === "track") fields.push([r[0], bbox(r[0])]), poly(4, r, LAYER.plain, [190, 108, 84, 255]); else if (c === "playground") fields.push([r[0], bbox(r[0])]), poly(4, r, LAYER.plain, [[206, 150, 104, 255], [120, 158, 176, 255], [196, 178, 132, 255]][Math.floor(h2(r[0][0], r[0][1]) * 3)]); });
  each("landcover", (p, r) => { if (p.class === "grass") { p.subclass === "park" ? poly(2, r, LAYER.grass, [244, 255, 232, 255]) : poly(2, r, LAYER.grass, [255, 255, 246, 255]); if (p.subclass === "scrub") poly(3, r, LAYER.scrub, [255, 255, 250, 255]); }
    else if (p.class === "wood") poly(3, r, LAYER.scrub, [235, 240, 230, 255]); else if (p.class === "sand") poly(3, r, LAYER.plain, [255, 240, 206, 255]); else if (p.class === "wetland") poly(2, r, LAYER.grass, [215, 225, 200, 255]); else if (p.class === "farmland") poly(2, r, LAYER.grass, [240, 235, 200, 255]); });
  const seas = [];
  each("water", (p, r) => { if (p.brunnel === "tunnel") return; if (p.class === "swimming_pool") poly(6, r, LAYER.water, [98, 206, 222, 255], 4); else { poly(5, r, LAYER.water, [70, 128, 150, 255], 3); seas.push([r[0], bbox(r[0])]); } });
  each("aeroway", (p, r) => poly(3, r, LAYER.plain, [176, 178, 180, 255]));
  each("transportation", (p, r) => poly(p.brunnel === "bridge" ? 12 : 8, r, LAYER.paving, [240, 238, 232, 255]));

  // roads
  const nodes = new Map(), nk = (x, y) => Math.round(x) + Math.round(y) * 8192, lines = [];
  for (const f of feats("transportation")) { if (f.type !== 2) continue; const p = f.p, rail = /^(rail|transit)$/.test(p.class);
    if (p.brunnel === "tunnel" || (+p.layer < 0 && p.class === "service" && p.oneway !== 1) || /construction|ferry|aerialway/.test(p.class)) continue;
    let hw = HALF[p.class] || 0, foot_ = /^(path|track|pier)$/.test(p.class); if (p.ramp && hw) hw = Math.min(hw, 3.9); if (p.oneway !== 1 && p.class === "minor") hw = 3.6; if (!hw && !foot_ && !rail) continue; if (foot_) hw = p.class === "pier" ? 2.4 : p.subclass === "steps" ? 1.2 : p.subclass === "pedestrian" ? 2.6 : 1.25;
    for (const g of f.g) { const r = g.map((v) => v * k), pts = []; for (let i = 0; i < r.length; i += 2) { const n = pts.length; if (!n || Math.hypot(r[i] - pts[n - 2], r[i + 1] - pts[n - 1]) > .4) pts.push(r[i], r[i + 1]); } if (pts.length < 4) continue;
      const l = { p, hw, pts, foot: foot_, rail, bridge: p.brunnel === "bridge", lanes: foot_ || rail ? 0 : p.ramp ? 1 : LANES[p.class] || 0, one: p.oneway === 1 };
      if (l.lanes && !l.one && l.lanes > 2) l.lanes = 4; lines.push(l);
      if (!foot_ && !rail && p.class !== "service") for (let i = 0; i < g.length; i += 2) { const id = g[i] + g[i + 1] * 8192; let o = nodes.get(id); if (!o) nodes.set(id, o = { x: g[i] * k, y: g[i + 1] * k, d: 0, hw: 0 }); o.d += i === 0 || i === g.length - 2 ? 1 : 2; o.hw = Math.max(o.hw, hw); } } }
  const jg = new Map(); for (const n of nodes.values()) if (n.d > 2) { const id = (n.x / 60 | 0) + (n.y / 60 | 0) * 1000; let l = jg.get(id); if (!l) jg.set(id, l = []); l.push(n); }
  const nearJ = (x, y) => { let best = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const n of jg.get((x / 60 | 0) + i + ((y / 60 | 0) + j) * 1000) || []) { const d = Math.hypot(n.x - x, n.y - y) - (n.hw + 3.5); if (d < best) best = d; } return best < 0; };
  // a strip along a line; flags change where markings stop
  const strip = (o, l, hw, layer, col, flag, lanes = 0, caps = true, split = false) => { let pts = l.pts;
    if (split) { const n = []; for (let i = 0; i < pts.length - 2; i += 2) { const L = Math.hypot(pts[i + 2] - pts[i], pts[i + 3] - pts[i + 1]), m = Math.max(1, Math.ceil(L / 7)); for (let j = 0; j < m; j++) n.push(pts[i] + (pts[i + 2] - pts[i]) * j / m, pts[i + 1] + (pts[i + 3] - pts[i + 1]) * j / m); } n.push(pts[pts.length - 2], pts[pts.length - 1]); pts = n; }
    lay[o].push({ pts, hw, layer, col, flag, lanes, caps, split }); };
  const grey = [255, 255, 255, 255], pave = [240, 241, 242, 255];
  const rank = { service: 9, minor: 10, tertiary: 10, secondary: 11, primary: 11, trunk: 11, motorway: 11 };
  const roadSeg = new Map();
  for (const l of lines) { const c = l.p.class, B = l.bridge ? 12 : 0;
    if (l.rail) { if (l.bridge || +l.p.layer > 0) viaduct(l); else strip(9, l, 1.9, LAYER.plain, [150, 142, 132, 255], 7, 0, false); continue; }
    if (l.foot) { strip(B || 7, l, l.hw, LAYER.paving, l.bridge ? [255, 255, 255, 255] : [246, 242, 234, 255], l.bridge ? 8 : 0); continue; }
    if (!l.bridge) { if (/minor|tertiary|secondary|primary|trunk/.test(c) && !l.p.ramp) strip(8, l, l.hw + (c === "minor" ? 1.7 : 2.4), LAYER.paving, pave, 2); else if (c === "motorway") strip(8, l, l.hw + .8, LAYER.plain, [214, 212, 206, 255], 2); }
    else strip(12, l, l.hw + .7, LAYER.plain, [214, 212, 206, 255], 8);
    strip(B ? 13 : rank[c] || 9, l, l.hw, LAYER.asphalt, c === "service" ? [250, 249, 246, 255] : c === "motorway" || c === "trunk" ? [236, 237, 240, 255] : grey, l.lanes ? 1 : 0, l.lanes ? l.lanes + (l.one ? 0 : 8) + (c === "motorway" || c === "trunk" ? 16 : 0) : 0, true, !!l.lanes);
    if (!l.bridge && c !== "service") for (let i = 0; i < l.pts.length - 2; i += 2) { const s = [l.pts[i], l.pts[i + 1], l.pts[i + 2], l.pts[i + 3], l.hw]; const L = Math.hypot(s[2] - s[0], s[3] - s[1]); for (let d = 0; d <= L; d += 30) { const x = s[0] + (s[2] - s[0]) * d / (L || 1), y = s[1] + (s[3] - s[1]) * d / (L || 1), id = Math.floor(x / 40) + Math.floor(y / 40) * 1000; let a = roadSeg.get(id); if (!a) roadSeg.set(id, a = new Set()); a.add(s); } }
  }
  // where a footpath crosses a road: zebra stripes
  for (const l of lines) if (l.foot && !l.bridge && l.p.class === "path") for (let i = 0; i < l.pts.length - 2; i += 2) { const [ax, ay, bx, by] = l.pts.slice(i, i + 4), seen = new Set(), L = Math.hypot(bx - ax, by - ay); if (L > 200) continue;
    for (let d = 0; d <= L + 30; d += 30) { const e = Math.min(1, d / (L || 1)), id = Math.floor((ax + (bx - ax) * e) / 40) + Math.floor((ay + (by - ay) * e) / 40) * 1000; for (const s of roadSeg.get(id) || []) { if (seen.has(s)) continue; seen.add(s);
      const rx = bx - ax, ry = by - ay, sx = s[2] - s[0], sy = s[3] - s[1], D = rx * sy - ry * sx; if (Math.abs(D) < 1e-6) continue; const u = ((s[0] - ax) * sy - (s[1] - ay) * sx) / D, v = ((s[0] - ax) * ry - (s[1] - ay) * rx) / D; if (u < 0 || u > 1 || v < 0 || v > 1) continue;
      const SL = Math.hypot(sx, sy), x = ax + rx * u, y = ay + ry * u, nx = -sy / SL, ny = sx / SL; if (Math.abs(D) / (SL * L) < .5) continue; lay[11].push({ pts: [x - nx * s[4], y - ny * s[4], x + nx * s[4], y + ny * s[4]], hw: 1.7, layer: LAYER.asphalt, col: grey, flag: 10, lanes: 0, caps: false }); } } }
  // elevated MRT/LRT: deck on pillars
  function viaduct(l) { const z0 = 8.6, z1 = 10.4, hw = 2.4, col = [214, 211, 203];
    let run = 0; for (let i = 0; i < l.pts.length - 2; i += 2) { const [ax, ay, bx, by] = l.pts.slice(i, i + 4), L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy * hw, ny = ux * hw, m = Math.max(1, Math.ceil(L / 60));
      for (let j = 0; j < m; j++) { const x0 = ax + (bx - ax) * j / m, y0 = ay + (by - ay) * j / m, x1 = ax + (bx - ax) * (j + 1) / m, y1 = ay + (by - ay) * (j + 1) / m, cell = cellOf(x0, y0), b = { x: x0, y: y0, seed: .5, H: z1 };
        wall(cell, x0 - nx, y0 - ny, x1 - nx, y1 - ny, z0, z1, b, col, LAYER.plain, 255, Math.max(1, Math.round(L / m / 6)), 1, 1, 0, 0); wall(cell, x1 + nx, y1 + ny, x0 + nx, y0 + ny, z0, z1, b, col, LAYER.plain, 255, Math.max(1, Math.round(L / m / 6)), 1, 1, 0, 0);
        tri(cell, [[x0 - nx, y0 - ny, z1 - .7], [x1 - nx, y1 - ny, z1 - .7], [x1 + nx, y1 + ny, z1 - .7], [x0 + nx, y0 + ny, z1 - .7]], [0, 1, 2, 0, 2, 3], b, [0, 0, 1], LAYER.plain, [150, 146, 140, 255]);
        for (const w of [-1.45, -.75, .75, 1.45].map((v) => v)) { const X = -uy, Y = ux; tri(cell, [[x0 + X * (w - .06), y0 + Y * (w - .06), z1 - .55], [x1 + X * (w - .06), y1 + Y * (w - .06), z1 - .55], [x1 + X * (w + .06), y1 + Y * (w + .06), z1 - .55], [x0 + X * (w + .06), y0 + Y * (w + .06), z1 - .55]], [0, 1, 2, 0, 2, 3], b, [0, 0, 1], LAYER.plain, [96, 98, 104, 255]); } }
      for (; run < L; run += 32) { const x = ax + ux * run, y = ay + uy * run, w = .8, c = [[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => [x + ux * a - uy * b, y + uy * a + ux * b]), b = { x, y, seed: .5, H: z0 }; for (let i = 0; i < 4; i++) { const e = c[i], f = c[(i + 1) % 4]; wall(cellOf(x, y), e[0], e[1], f[0], f[1], 0, z0, b, col, LAYER.plain, 255, 1, 2, 1, 0, 0); } } run -= L; } }

  // ---- pack
  const by = (a, b) => a[0] - b[0], cells = Array.from({ length: 16 }, () => [0, 0, 0, 0]);
  walls.sort(by); const wb = new Buf(28);
  for (const [cell, x0, y0, x1, y1, z0, z1, bx, by_, col, up, gr, nb, nf, ng, gh, flag, seed, roofH] of walls) { const o = wb.next(), v = wb.v, c = cells[cell]; if (!c[1]) c[0] = wb.n - 1; c[1]++;
    [x0, y0, x1, y1].forEach((q_, i) => v.setUint16(o + i * 2, q(q_), true)); v.setUint16(o + 8, Math.min(65535, z0 * 50), true); v.setUint16(o + 10, Math.min(65535, z1 * 50), true); v.setUint16(o + 12, q(bx), true); v.setUint16(o + 14, q(by_), true);
    for (let i = 0; i < 3; i++) v.setUint8(o + 16 + i, Math.max(0, Math.min(255, Math.round(col[i])))); v.setUint8(o + 19, Math.round(seed * 255)); v.setUint8(o + 20, up); v.setUint8(o + 21, gr); v.setUint8(o + 22, nb); v.setUint8(o + 23, Math.min(255, nf)); v.setUint8(o + 24, Math.min(255, ng)); v.setUint8(o + 25, Math.min(255, Math.round(gh * 20))); v.setUint8(o + 26, flag); v.setUint8(o + 27, roofH ? Math.min(255, Math.round((z1 - roofH) * 50)) : 0); }
  roofs.sort(by); const rb = new Buf(20), ri = [];
  for (const [cell, pts, id, b, n, layer, col] of roofs) { const c = cells[cell], base = rb.n; if (!c[3]) c[2] = ri.length; for (const i of id) ri.push(base + i); c[3] += id.length;
    for (const p of pts) { const o = rb.next(), v = rb.v; v.setUint16(o, q(p[0]), true); v.setUint16(o + 2, q(p[1]), true); v.setUint16(o + 4, Math.min(65535, p[2] * 50), true); v.setUint16(o + 6, Math.min(65535, b.H * 50), true); v.setUint16(o + 8, q(b.x), true); v.setUint16(o + 10, q(b.y), true); for (let i = 0; i < 4; i++) v.setUint8(o + 12 + i, Math.max(0, Math.min(255, col[i]))); for (let i = 0; i < 3; i++) v.setInt8(o + 16 + i, Math.round(n[i] * 127)); v.setInt8(o + 19, layer); } }
  const pb = new Buf(16), pr = props.map((l) => { const s = pb.n; for (const [x, y, z, b, a, sc] of l) { const o = pb.next(), v = pb.v; v.setUint16(o, q(x), true); v.setUint16(o + 2, q(y), true); v.setUint16(o + 4, z * 50, true); v.setUint16(o + 6, b.H * 50, true); v.setUint16(o + 8, q(b.x), true); v.setUint16(o + 10, q(b.y), true); v.setInt16(o + 12, Math.round(a * 5000), true); v.setUint16(o + 14, Math.round(sc * 1000), true); } return [s, l.length]; });
  const gb = new Buf(20), gi = [];
  const gv = (x, y, ox, oy, a, s, layer, flag, hw, lanes, col) => { const o = gb.next(), v = gb.v; v.setUint16(o, q(x), true); v.setUint16(o + 2, q(y), true); v.setInt16(o + 4, Math.round(ox * 200), true); v.setInt16(o + 6, Math.round(oy * 200), true); v.setInt16(o + 8, Math.round(a * 1000), true); v.setUint16(o + 10, Math.round(s * 10) % 65536, true); v.setUint8(o + 12, layer); v.setUint8(o + 13, flag); v.setUint8(o + 14, Math.min(255, Math.round(hw * 20))); v.setUint8(o + 15, lanes); for (let i = 0; i < 4; i++) v.setUint8(o + 16 + i, col[i]); return gb.n - 1; };
  for (const L of lay) for (const g of L) {
    if (g.fl) { const base = gb.n; let cxy = 0; for (let i = 0; i < g.fl.length; i += 2) gv(g.fl[i], g.fl[i + 1], 0, 0, 0, 0, g.layer, g.flag, 0, 0, g.col); for (const i of g.id) gi.push(base + i); continue; }
    const P = g.pts, n = P.length / 2, hw = g.hw, H = hw + .35; let s = 0, prev = null;   // .35 m extra: soft edge
    const dir = (i) => { const dx = P[i * 2 + 2] - P[i * 2], dy = P[i * 2 + 3] - P[i * 2 + 1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l, l]; };
    for (let i = 0; i < n; i++) { const d0 = i ? dir(i - 1) : null, d1 = i < n - 1 ? dir(i) : null, x = P[i * 2], y = P[i * 2 + 1]; if (d0) s += d0[2];
      let nx, ny; if (d0 && d1) { let mx = -(d0[1] + d1[1]), my = d0[0] + d1[0]; const l = Math.hypot(mx, my) || 1; mx /= l; my /= l; const c = Math.max(.45, mx * -d1[1] + my * d1[0]); nx = mx / c; ny = my / c; } else { const d = d0 || d1; nx = -d[1]; ny = d[0]; }
      const off = g.split && nearJ(x, y), lanes = off ? 0 : g.lanes, a = gv(x, y, nx * H, ny * H, H / hw, s, g.layer, g.flag, hw, lanes, g.col), b = gv(x, y, -nx * H, -ny * H, -H / hw, s, g.layer, g.flag, hw, lanes, g.col);
      if (prev) gi.push(prev[0], prev[1], a, a, prev[1], b); prev = [a, b];
      if (g.caps && (i === 0 || i === n - 1)) { const d = i ? [d0[0], d0[1]] : [-d1[0], -d1[1]], m = gv(x, y, 0, 0, 0, s, g.layer, g.flag, hw, 0, g.col); let q0 = null; for (let j = 0; j <= 6; j++) { const t = -Math.PI / 2 + Math.PI * j / 6, c = Math.cos(t), z = Math.sin(t), e = gv(x, y, (d[0] * c - d[1] * z) * H, (d[1] * c + d[0] * z) * H, H / hw, s, g.layer, g.flag, hw, 0, g.col); if (q0 !== null) gi.push(m, q0, e); q0 = e; } } } }

  // ---- spots for trees: lawns between blocks and gardens, clear of buildings, roads and water
  const trees = [], hit = (x, y, m) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of roadSeg.get(Math.floor(x / 40) + i + (Math.floor(y / 40) + j) * 1000) || []) { const dx = s[2] - s[0], dy = s[3] - s[1], t_ = Math.max(0, Math.min(1, ((x - s[0]) * dx + (y - s[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(x - s[0] - dx * t_, y - s[1] - dy * t_) < s[4] + m) return true; } return false; };
  const svc = new Map(); for (const l of lines) if (!l.rail) for (let i = 0; i < l.pts.length - 2; i += 2) { const L = Math.hypot(l.pts[i + 2] - l.pts[i], l.pts[i + 3] - l.pts[i + 1]); for (let d = 0; d <= L; d += 4) svc.set(((l.pts[i] + (l.pts[i + 2] - l.pts[i]) * d / L) / 6 | 0) + ((l.pts[i + 1] + (l.pts[i + 3] - l.pts[i + 1]) * d / L) / 6 | 0) * 1000, 1); }
  const near = (x, y, m) => { const a = foot.get(Math.floor(x / 40) + Math.floor(y / 40) * 1000); if (!a) return false; for (let i = 0; i < a.length; i += 2) { const b = a[i + 1]; if (x > b[0] - m && x < b[2] + m && y > b[1] - m && y < b[3] + m) { const r = a[i]; if (inside(x, y, r)) return true; for (let j = 0; j < r.length; j += 2) { const e = (j + 2) % r.length, dx = r[e] - r[j], dy = r[e + 1] - r[j + 1], t_ = Math.max(0, Math.min(1, ((x - r[j]) * dx + (y - r[j + 1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(x - r[j] - dx * t_, y - r[j + 1] - dy * t_) < m) return true; } } } return false; };
  for (let gx = 0; gx * 15 < S; gx++) for (let gy = 0; gy * 15 < S; gy++) { const a = h2(gx + tx * 163, gy + ty * 163), b = h2(gy * 7 + 3, gx * 13 + 1); if (a < .42) continue; const x = (gx + b) * 15, y = (gy + (a * 37 % 1)) * 15; if (x > S || y > S) continue;
    if (svc.has((x / 6 | 0) + (y / 6 | 0) * 1000) || hit(x, y, 3.4) || near(x, y, 4.2)) continue; const z = zone(x, y); if (/industrial|commercial|retail|railway|bus/.test(z) && a < .85) continue; if (fields.some(([r, c]) => x > c[0] - 3 && x < c[2] + 3 && y > c[1] - 3 && y < c[3] + 3 && inside(x, y, r)) || seas.some(([r, c]) => x > c[0] && x < c[2] && y > c[1] && y < c[3] && inside(x, y, r)) || pools.some((o) => Math.hypot(o[0] - x, o[1] - y) < 9)) continue; trees.push(x, y); }

  const N = 32, urban = new Uint8Array(N * N), cov = new Float32Array(N * N);
  for (const l of foot.values()) for (let i = 0; i < l.length; i += 2) { const b = l[i + 1], a = area(l[i]), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, c = Math.max(0, Math.min(N - 1, cx / S * N | 0)) + N * Math.max(0, Math.min(N - 1, cy / S * N | 0)); if (l[i].seen) continue; l[i].seen = 1; cov[c] += a / (S / N) ** 2; }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let c = 0, n = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; c += cov[X + Y * N]; n++; } urban[x + y * N] = 255 * Math.max(0, Math.min(1, c / n * 1.7 - .22 + busy((x + .5) * S / N, (y + .5) * S / N) / 22)); }
  const gidx = new Uint32Array(gi), ridx = rb.n < 65536 ? new Uint16Array(ri) : new Uint32Array(ri);
  return { S, maxH, cells: cells.flat(), walls: wb.done(), nw: wb.n, roofs: rb.done(), ri: ridx.buffer, r16: rb.n < 65536, props: pb.done(), pr: pr.flat(), ground: gb.done(), gi: gidx.buffer, ng: gidx.length, trees: new Float32Array(trees).buffer, urban, stats: { walls: wb.n, roofV: rb.n, groundV: gb.n, tri: gidx.length / 3, trees: trees.length / 2, props: pb.n } };
}

// pictures: colour + "what is it" strip -> one RGBA slice per layer
async function pictures(url, mask, size) {
  const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return createImageBitmap(await r.blob()); };
  const [c, m] = await Promise.all([get(url), get(mask)]), n = Math.round(c.height / c.width), cv = new OffscreenCanvas(size, size), x = cv.getContext("2d", { willReadFrequently: true });
  for (let i = 0; i < n; i++) {
    x.drawImage(m, 0, i * m.width, m.width, m.width, 0, 0, size, size); const a = x.getImageData(0, 0, size, size).data;
    x.drawImage(c, 0, i * c.width, c.width, c.width, 0, 0, size, size); const d = x.getImageData(0, 0, size, size).data;
    for (let p = 0; p < d.length; p += 4) d[p + 3] = a[p]; postMessage({ type: "pic", i, n: n + 1, size, data: d.buffer }, [d.buffer]);
  }
  // block-number characters, 4 x 4
  x.fillStyle = "#000"; x.fillRect(0, 0, size, size); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `700 ${size / 4 * .92}px system-ui, "Helvetica Neue", Arial, sans-serif`;
  [..."0123456789ABCDEF"].forEach((ch, i) => { x.save(); x.translate((i % 4 + .5) * size / 4, ((i >> 2) + .53) * size / 4); x.scale(1.18, 1); x.fillText(ch, 0, 0); x.restore(); }); const d = x.getImageData(0, 0, size, size).data; for (let p = 0; p < d.length; p += 4) d[p + 3] = d[p]; postMessage({ type: "pic", i: n, n: n + 1, size, data: d.buffer }, [d.buffer]);
}
if (typeof module === "undefined") onmessage = async (e) => { const m = e.data;
  try {
    if (m.type === "pictures") await pictures(m.url, m.mask, m.size);
    else { const r = await fetch(m.url); if (!r.ok) throw new Error("tile " + r.status); const b = await r.arrayBuffer(), t0 = performance.now(), o = build(b.byteLength ? mvt(b, WANT) : {}, m.x, m.y); o.stats.ms = Math.round(performance.now() - t0); postMessage({ type: "tile", id: m.id, ...o }, [o.walls, o.roofs, o.ri, o.props, o.ground, o.gi, o.trees]); }
  } catch (err) { postMessage({ type: "error", what: m.type, id: m.id, message: String(err && err.message || err) }); } };
else module.exports = { build, mvt, WANT };
