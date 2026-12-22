var Dp=0,Vu=1,Fp=2;var Gr=1,Np=2,Ga=3,Vn=0,Nn=1,Mn=2,Vr=0,Va=1,Wr=2,Wu=3,qu=4,Up=5;var qr=100,Op=101,Bp=102,kp=103,zp=104,Hp=200,Gp=201,Vp=202,Wp=203,Ju=204,Xu=205,qp=206,Jp=207,Xp=208,Kp=209,jp=210,Yp=211,$p=212,Zp=213,Qp=214,ll=0,hl=1,ul=2,Sa=3,fl=4,dl=5,pl=6,ml=7,Ku=0,em=1,tm=2,Xi=0,ju=1,Yu=2,$u=3,Jr=4,vr=5,Zu=6,Qu=7,Au="attached",nm="detached",ef=300,Xr=301,Wa=302,zl=303,Hl=304,xi=1e3,Ti=1001,qi=1002,un=1003,Gl=1004;var Kr=1005;var fn=1006,qa=1007;var ai=1008;var pi=1009,tf=1010,nf=1011,Ja=1012,Xa=1013,cs=1014,yi=1015,Bi=1016,Vl=1017,Wl=1018,jr=1020,sf=35902,rf=35899,af=1021,of=1022,Pi=1023,ks=1026,js=1027,ql=1028,Jl=1029,br=1030,Xl=1031;var Kl=1033,tc=33776,nc=33777,ic=33778,sc=33779,jl=35840,Yl=35841,$l=35842,Zl=35843,Ql=36196,eh=37492,th=37496,nh=37488,ih=37489,rc=37490,sh=37491,rh=37808,ah=37809,oh=37810,ch=37811,lh=37812,hh=37813,uh=37814,fh=37815,dh=37816,ph=37817,mh=37818,gh=37819,vh=37820,bh=37821,xh=36492,_h=36494,yh=36495,Mh=36283,Sh=36284,ac=36285,wh=36286;var Pr=2300,Lr=2301,ol=2302,Ru=2303,Cu=2400,Iu=2401,Pu=2402,im=2500;var cf=0,oc=1,Ka=2,sm=3200;var Eh=0,rm=1,Ki="",en="srgb",ii="srgb-linear",Ao="linear",Yt="srgb";var cl=7680;var am=519,om=512,cm=513,lm=514,lf=515,hm=516,um=517,hf=518,uf=519,ff=35044;var cc="300 es",Wi=2e3,wa=2001;function i0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function s0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fm(){let i=Ea("canvas");return i.style.display="block",i}var kd={},Ta=null;function Ro(...i){let e="THREE."+i.shift();Ta?Ta("log",e,...i):console.log(e,...i)}function dm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=dm(i);let e="THREE."+i.shift();if(Ta)Ta("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=dm(i);let e="THREE."+i.shift();if(Ta)Ta("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ir(...i){let e=i.join(" ");e in kd||(kd[e]=!0,ct(...i))}function pm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mm={[ll]:ll,[ul]:pl,[fl]:fl,[Sa]:dl,[hl]:hl,[pl]:ul,[ml]:ml,[dl]:Sa},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,So=Math.PI/180,Dr=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function df(i,e){return(i%e+e)%e}function r0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function a0(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function o0(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function c0(i,e=1){return e-Math.abs(df(i,e*2)-e)}function l0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function u0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f0(i,e){return i+Math.random()*(e-i)}function d0(i){return i*(.5-Math.random())}function p0(i){i!==void 0&&(zd=i);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(i){return i*So}function g0(i){return i*Dr}function v0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(i,e){if(e.constructor===Float32Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gf(i,e){if(e.constructor===Float32Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ah={DEG2RAD:So,RAD2DEG:Dr,generateUUID:ys,clamp:Dt,euclideanModulo:df,mapLinear:r0,inverseLerp:a0,lerp:wo,damp:o0,pingpong:c0,smoothstep:l0,smootherstep:h0,randInt:u0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:v0,ceilPowerOfTwo:b0,floorPowerOfTwo:pf,setQuaternionFromProperEuler:x0,normalize:gf,denormalize:mf},Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);p=Math.sin(p*x)/S,o=Math.sin(o*x)/S,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+v*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+v*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new O,Hd=new _i,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],S=s[4],M=s[7],A=s[2],T=s[5],b=s[8];return r[0]=a*v+o*x+c*A,r[3]=a*m+o*S+c*T,r[6]=a*p+o*M+c*b,r[1]=l*v+h*x+u*A,r[4]=l*m+h*S+u*T,r[7]=l*p+h*M+u*b,r[2]=d*v+f*x+g*A,r[5]=d*m+f*S+g*T,r[8]=d*p+f*M+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tu.makeScale(e,t)),this}rotate(e){return Ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return Ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tu=new Mt,Gd=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Ma(s.r),s.g=Ma(s.g),s.b=Ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:e,whitePoint:n,transfer:Ao,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Lt=_0();function Bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ca===void 0&&(ca=Ea("canvas")),ca.width=e.width,ca.height=e.height;let s=ca.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bs(t[n]/255)*255):t[n]=Bs(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y0=0,Aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nu(s[a].image)):r.push(nu(s[a]))}else r=nu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var M0=0,iu=new O,In=class i extends vs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=fn,a=ai,o=Pi,c=pi,l=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ys(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case qi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case qi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=ef;In.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(f+1)/2,A=(p+1)/2,T=(h+d)/4,b=(u+v)/4,E=(g+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=b/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=b/r,s=E/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/la.setFromMatrixColumn(e,0).length(),r=1/la.setFromMatrixColumn(e,1).length(),a=1/la.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,w0)}lookAt(e,t,n){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),or.crossVectors(n,Ui),or.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),or.crossVectors(n,Ui)),or.normalize(),Fc.crossVectors(Ui,or),s[0]=or.x,s[4]=Fc.x,s[8]=Ui.x,s[1]=or.y,s[5]=Fc.y,s[9]=Ui.y,s[2]=or.z,s[6]=Fc.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],S=n[7],M=n[11],A=n[15],T=s[0],b=s[4],E=s[8],k=s[12],C=s[1],I=s[5],U=s[9],G=s[13],P=s[2],j=s[6],W=s[10],V=s[14],de=s[3],D=s[7],X=s[11],ne=s[15];return r[0]=a*T+o*C+c*P+l*de,r[4]=a*b+o*I+c*j+l*D,r[8]=a*E+o*U+c*W+l*X,r[12]=a*k+o*G+c*V+l*ne,r[1]=h*T+u*C+d*P+f*de,r[5]=h*b+u*I+d*j+f*D,r[9]=h*E+u*U+d*W+f*X,r[13]=h*k+u*G+d*V+f*ne,r[2]=g*T+v*C+m*P+p*de,r[6]=g*b+v*I+m*j+p*D,r[10]=g*E+v*U+m*W+p*X,r[14]=g*k+v*G+m*V+p*ne,r[3]=x*T+S*C+M*P+A*de,r[7]=x*b+S*I+M*j+A*D,r[11]=x*E+S*U+M*W+A*X,r[15]=x*k+S*G+M*V+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=c*f-l*d,S=o*f-l*u,M=o*d-c*u,A=a*f-l*h,T=a*d-c*h,b=a*u-o*h;return t*(v*x-m*S+p*M)-n*(g*x-m*A+p*T)+s*(g*S-v*A+p*b)-r*(g*M-v*T+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-n*a,S=t*c-s*a,M=t*l-r*a,A=n*c-s*o,T=n*l-r*o,b=s*l-r*c,E=h*v-u*g,k=h*m-d*g,C=h*p-f*g,I=u*m-d*v,U=u*p-f*v,G=d*p-f*m,P=x*G-S*U+M*I+A*C-T*k+b*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/P;return e[0]=(o*G-c*U+l*I)*j,e[1]=(s*U-n*G-r*I)*j,e[2]=(v*b-m*T+p*A)*j,e[3]=(d*T-u*b-f*A)*j,e[4]=(c*C-a*G-l*k)*j,e[5]=(t*G-s*C+r*k)*j,e[6]=(m*M-g*b-p*S)*j,e[7]=(h*b-d*M+f*S)*j,e[8]=(a*U-o*C+l*E)*j,e[9]=(n*C-t*U-r*E)*j,e[10]=(g*T-v*M+p*x)*j,e[11]=(u*M-h*T-f*x)*j,e[12]=(o*k-a*I-c*E)*j,e[13]=(t*I-n*k+s*E)*j,e[14]=(v*S-g*A-m*x)*j,e[15]=(h*A-u*S+d*x)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=c*l,S=c*h,M=c*u,A=n.x,T=n.y,b=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+S)*b,s[9]=(m-x)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=la.set(s[0],s[1],s[2]).length(),o=la.set(s[4],s[5],s[6]).length(),c=la.set(s[8],s[9],s[10]).length();r<0&&(a=-a),is.copy(this);let l=1/a,h=1/o,u=1/c;return is.elements[0]*=l,is.elements[1]*=l,is.elements[2]*=l,is.elements[4]*=h,is.elements[5]*=h,is.elements[6]*=h,is.elements[8]*=u,is.elements[9]*=u,is.elements[10]*=u,t.setFromRotationMatrix(is),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Wi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Wi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Wi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===wa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},la=new O,is=new pt,S0=new O(0,0,0),w0=new O(1,1,1),or=new O,Fc=new O,Ui=new O,Wd=new pt,qd=new _i,zs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zs.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E0=0,Jd=new O,ha=new _i,Ls=new pt,Nc=new O,fo=new O,T0=new O,A0=new _i,Xd=new O(1,0,0),Kd=new O(0,1,0),jd=new O(0,0,1),Yd={type:"added"},R0={type:"removed"},ua={type:"childadded",child:null},su={type:"childremoved",child:null},mn=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new zs,n=new _i,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Mt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nc.copy(e):Nc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(fo,Nc,this.up):Ls.lookAt(Nc,fo,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),ha.setFromRotationMatrix(Ls),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),ua.child=e,this.dispatchEvent(ua),ua.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),ua.child=e,this.dispatchEvent(ua),ua.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,T0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new O(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},Uc={h:0,s:0,l:0};function ru(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Lt.workingColorSpace){if(e=df(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ru(a,r,e+1/3),this.g=ru(a,r,e),this.b=ru(a,r,e-1/3)}return Lt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Lt.workingToColorSpace(fi.copy(this),e),Math.round(Dt(fi.r*255,0,255))*65536+Math.round(Dt(fi.g*255,0,255))*256+Math.round(Dt(fi.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(fi.copy(this),t);let n=fi.r,s=fi.g,r=fi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=en){Lt.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,s=fi.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(Uc);let n=wo(cr.h,Uc.h,t),s=wo(cr.s,Uc.s,t),r=wo(cr.l,Uc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new et;et.NAMES=gm;var si=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zs,this.environmentIntensity=1,this.environmentRotation=new zs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new O,Ds=new O,au=new O,Fs=new O,fa=new O,da=new O,$d=new O,ou=new O,cu=new O,lu=new O,hu=new kt,uu=new kt,fu=new kt,dr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ss.subVectors(e,t),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ss.subVectors(s,t),Ds.subVectors(n,t),au.subVectors(e,t);let a=ss.dot(ss),o=ss.dot(Ds),c=ss.dot(au),l=Ds.dot(Ds),h=Ds.dot(au),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fs.x),c.addScaledVector(a,Fs.y),c.addScaledVector(o,Fs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),fu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(fu,r.z),a}static isFrontFacing(e,t,n,s){return ss.subVectors(n,t),Ds.subVectors(e,t),ss.cross(Ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Ds.subVectors(this.a,this.b),ss.cross(Ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fa.subVectors(s,n),da.subVectors(r,n),ou.subVectors(e,n);let c=fa.dot(ou),l=da.dot(ou);if(c<=0&&l<=0)return t.copy(n);cu.subVectors(e,s);let h=fa.dot(cu),u=da.dot(cu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(fa,a);lu.subVectors(e,r);let f=fa.dot(lu),g=da.dot(lu);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(da,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return $d.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector($d,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(fa,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rs):rs.fromBufferAttribute(r,a),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oc.copy(n.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),Bc.subVectors(this.max,po),pa.subVectors(e.a,po),ma.subVectors(e.b,po),ga.subVectors(e.c,po),lr.subVectors(ma,pa),hr.subVectors(ga,ma),Tr.subVectors(pa,ga);let t=[0,-lr.z,lr.y,0,-hr.z,hr.y,0,-Tr.z,Tr.y,lr.z,0,-lr.x,hr.z,0,-hr.x,Tr.z,0,-Tr.x,-lr.y,lr.x,0,-hr.y,hr.x,0,-Tr.y,Tr.x,0];return!du(t,pa,ma,ga,Bc)||(t=[1,0,0,0,1,0,0,0,1],!du(t,pa,ma,ga,Bc))?!1:(kc.crossVectors(lr,hr),t=[kc.x,kc.y,kc.z],du(t,pa,ma,ga,Bc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ns=[new O,new O,new O,new O,new O,new O,new O,new O],rs=new O,Oc=new ri,pa=new O,ma=new O,ga=new O,lr=new O,hr=new O,Tr=new O,po=new O,Bc=new O,kc=new O,Ar=new O;function du(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ar.fromArray(i,r);let o=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),c=e.dot(Ar),l=t.dot(Ar),h=n.dot(Ar);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Hn=new O,zc=new Xe,I0=0,Tt=class extends vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?Th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix3(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.array)}};var Io=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Po=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},P0=new ri,mo=new O,pu=new O,Ai=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(pu)),this.expandByPoint(mo.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},L0=0,Vi=new pt,mu=new mn,va=new O,Oi=new ri,go=new ri,Yn=new O,Ht=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?Po:Io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,n){return Vi.makeTranslation(e,t,n),this.applyMatrix4(Vi),this}scale(e,t,n){return Vi.makeScale(e,t,n),this.applyMatrix4(Vi),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];go.setFromBufferAttribute(o),this.morphTargetsRelative?(Yn.addVectors(Oi.min,go.min),Oi.expandByPoint(Yn),Yn.addVectors(Oi.max,go.max),Oi.expandByPoint(Yn)):(Oi.expandByPoint(go.min),Oi.expandByPoint(go.max))}Oi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Yn.fromBufferAttribute(o,l),c&&(va.fromBufferAttribute(e,l),Yn.add(va)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new O,c[k]=new O;let h=new O,u=new O,d=new O,f=new Xe,g=new Xe,v=new Xe,m=new O,p=new O;function x(k,C,I){l[k]=l[C]=l[I]=1,h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,k),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(U),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(U),o[k].add(m),o[C].add(m),o[I].add(m),c[k].add(p),c[C].add(p),c[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let k=0,C=S.length;k<C;++k){let I=S[k],U=I.start,G=I.count;for(let P=U,j=U+G;P<j;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new O,A=new O,T=new O,b=new O;function E(k){T.fromBufferAttribute(s,k),b.copy(T);let C=o[k];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(b,C);let U=A.dot(c[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,U)}for(let k=0,C=n.count;k<C;++k)l[k]&&E(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Tt(d,h,u)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bi=new O,La=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Th(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix4(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyNormalMatrix(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.transformDirection(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.data.array)}},gu=new O,D0=new O,F0=new Mt,as=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gu.subVectors(n,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F0.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},N0=0,Ri=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Va,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Xu,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new as().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Us=new O,vu=new O,Hc=new O,Gc=new O,pr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),Gc.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hc),o=Gc.dot(this.direction),c=-Gc.dot(Hc),l=Gc.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(Hc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Us.subVectors(e.center,this.origin);let n=Us.dot(this.direction),s=Us.dot(Us)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,S=n.z-a.z,M=Math.abs(c),A=Math.abs(l),T=Math.abs(h),b,E,k,C,I,U,G,P,j,W,V,de;if(M>=A&&M>=T?(k=c,U=u,j=g,de=p,c>=0?(b=l,E=h,C=d,I=f,G=v,P=m,W=x,V=S):(b=h,E=l,C=f,I=d,G=m,P=v,W=S,V=x)):A>=T?(k=l,U=d,j=v,de=x,l>=0?(b=h,E=c,C=f,I=u,G=m,P=g,W=S,V=p):(b=c,E=h,C=u,I=f,G=g,P=m,W=p,V=S)):(k=h,U=f,j=m,de=S,h>=0?(b=c,E=l,C=u,I=d,G=g,P=v,W=p,V=x):(b=l,E=c,C=d,I=u,G=v,P=g,W=x,V=p)),k===0)return null;let D=b/k,X=E/k,ne=1/k,ye=C-D*U,De=I-X*U,H=G-D*j,ae=P-X*j,se=W-D*de,le=V-X*de,q=se*ae-le*H,ue=ye*le-De*se,Re=H*De-ae*ye;if(s){if(q<0||ue<0||Re<0)return null}else if((q<0||ue<0||Re<0)&&(q>0||ue>0||Re>0))return null;let Me=q+ue+Re;if(Me===0)return null;let Fe=ne*(q*U+ue*j+Re*de);return(Me>0?Fe<0:Fe>0)?null:this.at(Fe/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new pt,Rr=new pr,Vc=new Ai,ep=new O,Wc=new O,qc=new O,Jc=new O,bu=new O,Xc=new O,tp=new O,Kc=new O,ht=class extends mn{constructor(e=new Ht,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(bu.fromBufferAttribute(u,e),a?Xc.addScaledVector(bu,h):Xc.addScaledVector(bu.sub(t),h))}t.add(Xc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(r),Rr.copy(e.ray).recast(e.near),!(Vc.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Vc,ep)===null||Rr.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),Rr.copy(e.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,A=S;M<A;M+=3){let T=o.getX(M),b=o.getX(M+1),E=o.getX(M+2);s=jc(this,p,e,n,l,h,u,T,b,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=jc(this,a,e,n,l,h,u,x,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,A=S;M<A;M+=3){let T=M,b=M+1,E=M+2;s=jc(this,p,e,n,l,h,u,T,b,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,S=m+1,M=m+2;s=jc(this,a,e,n,l,h,u,x,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function U0(i,e,t,n,s,r,a,o){let c;if(e.side===Nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Vn,o),c===null)return null;Kc.copy(o),Kc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Kc);return l<t.near||l>t.far?null:{distance:l,point:Kc.clone(),object:i}}function jc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Wc),i.getVertexPosition(c,qc),i.getVertexPosition(l,Jc);let h=U0(i,e,t,n,Wc,qc,Jc,tp);if(h){let u=new O;dr.getBarycoord(tp,Wc,qc,Jc,u),s&&(h.uv=dr.getInterpolatedAttribute(s,o,c,l,u,new Xe)),r&&(h.uv1=dr.getInterpolatedAttribute(r,o,c,l,u,new Xe)),a&&(h.normal=dr.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};dr.getNormal(Wc,qc,Jc,d.normal),h.face=d,h.barycoord=u}return h}var vo=new kt,np=new kt,ip=new kt,O0=new kt,sp=new pt,Yc=new O,xu=new Ai,rp=new pt,_u=new pr,Lo=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yc),this.boundingBox.expandByPoint(Yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yc),this.boundingSphere.expandByPoint(Yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),e.ray.intersectsSphere(xu)!==!1&&(rp.copy(s).invert(),_u.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;np.fromBufferAttribute(s.attributes.skinIndex,e),ip.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(vo.copy(t),t.set(0,0,0,0)):(vo.set(t.x,t.y,t.z,1),t.set(0,0,0)),vo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ip.getComponent(r);if(a!==0){let o=np.getComponent(r);sp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(O0.copy(vo).applyMatrix4(sp),a)}}return t.isVector4&&(t.w=vo.w),t.applyMatrix4(this.bindMatrixInverse)}},Da=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},bs=class extends In{constructor(e=null,t=1,n=1,s,r,a,o,c,l=un,h=un,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ap=new pt,B0=new pt,Do=class i{constructor(e=[],t=[]){this.uuid=ys(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:B0;ap.multiplyMatrices(o,t[r]),ap.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bs(t,e,e,Pi,yi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ct("Skeleton: No bone found with UUID:",r),a=new Da),this.bones.push(a),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},di=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new pt,op=new pt,$c=[],cp=new ri,k0=new pt,bo=new ht,xo=new Ai,Fr=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),cp.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),xo.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ba),op.multiplyMatrices(n,ba),bo.matrixWorld=op,bo.raycast(e,$c);for(let a=0,o=$c.length;a<o;a++){let c=$c[a];c.instanceId=r,c.object=this,t.push(c)}$c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,ql,yi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cr=new Ai,z0=new Xe(.5,.5),Zc=new O,mr=class{constructor(e=new as,t=new as,n=new as,s=new as,r=new as,a=new as){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,p-g,A-x).normalize(),s[1].setComponents(l+a,f+h,p+g,A+x).normalize(),s[2].setComponents(l+o,f+u,p+v,A+S).normalize(),s[3].setComponents(l-o,f-u,p-v,A-S).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,A-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-M).normalize(),t===Wi)s[5].setComponents(l+c,f+d,p+m,A+M).normalize();else if(t===wa)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=z0.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zc.x=s.normal.x>0?e.max.x:e.min.x,Zc.y=s.normal.y>0?e.max.y:e.min.y,Zc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lp=new pt,bl=class i{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mr),n[s].setFromProjectionMatrix(lp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new O,_l=new O,hp=new pt,_o=new pr,Qc=new Ai,yu=new O,up=new O,Nr=class extends mn{constructor(e=new Ht,t=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xl.distanceTo(_l);e.setAttribute("lineDistance",new St(n,1))}else ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(s),Qc.radius+=r,e.ray.intersectsSphere(Qc)===!1)return;hp.copy(s).invert(),_o.copy(e.ray).applyMatrix4(hp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),x=h.getX(v+1),S=el(this,e,_o,c,p,x,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=el(this,e,_o,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=el(this,e,_o,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=el(this,e,_o,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function el(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(xl.fromBufferAttribute(o,s),_l.fromBufferAttribute(o,r),t.distanceSqToSegment(xl,_l,yu,up)>n)return;yu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yu);if(!(l<e.near||l>e.far))return{distance:l,point:up.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var fp=new O,dp=new O,Fo=class extends Nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fp.fromBufferAttribute(t,s),dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fp.distanceTo(dp);e.setAttribute("lineDistance",new St(n,1))}else ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},No=class extends Nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Na=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new pt,Lu=new pr,tl=new Ai,nl=new O,Uo=class extends mn{constructor(e=new Ht,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;pp.copy(s).invert(),Lu.copy(e.ray).applyMatrix4(pp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);nl.fromBufferAttribute(u,m),mp(nl,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)nl.fromBufferAttribute(u,g),mp(nl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mp(i,e,t,n,s,r,a){let o=Lu.distanceSqToPoint(i);if(o<t){let c=new O;Lu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oo=class extends In{constructor(e=[],t=Xr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends In{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends In{constructor(e,t,n=cs,s,r,a,o=un,c=un,l,h=ks,u=1){if(h!==ks&&h!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends Hs{constructor(e,t=cs,n=Xr,s,r,a=un,o=un,c,l=ks){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(v,m,p,x,S,M,A,T,b,E,k){let C=M/b,I=A/E,U=M/2,G=A/2,P=T/2,j=b+1,W=E+1,V=0,de=0,D=new O;for(let X=0;X<W;X++){let ne=X*I-G;for(let ye=0;ye<j;ye++){let De=ye*C-U;D[v]=De*x,D[m]=ne*S,D[p]=P,l.push(D.x,D.y,D.z),D[v]=0,D[m]=0,D[p]=T>0?1:-1,h.push(D.x,D.y,D.z),u.push(ye/b),u.push(1-X/E),V+=1}}for(let X=0;X<E;X++)for(let ne=0;ne<b;ne++){let ye=d+ne+j*X,De=d+ne+j*(X+1),H=d+(ne+1)+j*(X+1),ae=d+(ne+1)+j*X;c.push(ye,De,ae),c.push(De,H,ae),de+=6}o.addGroup(f,de,k),f+=de,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zo=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new O,h=new Xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ur=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function x(){let M=new O,A=new O,T=0,b=(t-e)/n;for(let E=0;E<=r;E++){let k=[],C=E/r,I=C*(t-e)+e;for(let U=0;U<=s;U++){let G=U/s,P=G*c+o,j=Math.sin(P),W=Math.cos(P);A.x=I*j,A.y=-C*n+m,A.z=I*W,u.push(A.x,A.y,A.z),M.set(j,b,W).normalize(),d.push(M.x,M.y,M.z),f.push(G,1-C),k.push(g++)}v.push(k)}for(let E=0;E<s;E++)for(let k=0;k<r;k++){let C=v[k][E],I=v[k+1][E],U=v[k+1][E+1],G=v[k][E+1];(e>0||k!==0)&&(h.push(C,I,G),T+=3),(t>0||k!==r-1)&&(h.push(I,U,G),T+=3)}l.addGroup(p,T,0),p+=T}function S(M){let A=g,T=new Xe,b=new O,E=0,k=M===!0?e:t,C=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let P=U/s*c+o,j=Math.cos(P),W=Math.sin(P);b.x=k*W,b.y=m*C,b.z=k*j,u.push(b.x,b.y,b.z),d.push(0,C,0),T.x=j*.5+.5,T.y=W*.5*C+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){let G=A+U,P=I+U;M===!0?h.push(P,P+1,G):h.push(P+1,P,G),E+=3}l.addGroup(p,E,M===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Xe:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ho=class extends Ji{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Ho{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gp=new O,vp=new O,Mu=new vf,Su=new vf,wu=new vf,Ml=class extends Ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(vp.subVectors(s[0],s[1]).add(s[0]),l=vp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Mu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Su.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),wu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Su.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),wu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Mu.calc(c),Su.calc(c),wu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function H0(i,e){let t=1-i;return t*t*e}function G0(i,e){return 2*(1-i)*i*e}function V0(i,e){return i*i*e}function Eo(i,e,t,n){return H0(i,e)+G0(i,t)+V0(i,n)}function W0(i,e){let t=1-i;return t*t*t*e}function q0(i,e){let t=1-i;return 3*t*t*i*e}function J0(i,e){return 3*(1-i)*i*i*e}function X0(i,e){return i*i*i*e}function To(i,e,t,n,s){return W0(i,e)+q0(i,t)+J0(i,n)+X0(i,s)}var Sl=class extends Ji{constructor(e=new Xe,t=new Xe,n=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(To(e,s.x,r.x,a.x,o.x),To(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends Ji{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(To(e,s.x,r.x,a.x,o.x),To(e,s.y,r.y,a.y,o.y),To(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends Ji{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Ji{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Ji{constructor(e=new Xe,t=new Xe,n=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Eo(e,s.x,r.x,a.x),Eo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends Ji{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Eo(e,s.x,r.x,a.x),Eo(e,s.y,r.y,a.y),Eo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(bp(o,c.x,l.x,h.x,u.x),bp(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}},K0=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Ml,CubicBezierCurve:Sl,CubicBezierCurve3:wl,EllipseCurve:Ho,LineCurve:El,LineCurve3:Tl,QuadraticBezierCurve:Al,QuadraticBezierCurve3:Or,SplineCurve:Rl});function j0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ev(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Go(r,a,t,o,c,l,0),a}function vm(i,e,t,n,s){let r;if(s===uv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xp(a/n|0,i[a],i[a+1],r);return r&&Ua(r,r.next)&&(Wo(r),r=r.next),r}function Br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ua(t,t.next)||yn(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?$0(i,n,s,r):Y0(i)){e.push(c.i,i.i,l.i),Wo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Z0(Br(i),e),Go(i,e,t,n,s,r,2)):a===2&&Q0(i,e,t,n,s,r):Go(Br(i),e,t,n,s,r,1);break}}}function Y0(i){let e=i.prev,t=i,n=i.next;if(yn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&yo(s,o,r,c,a,l,g.x,g.y)&&yn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(yn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),m=Math.max(h,u,d),p=Du(f,g,e,t,n),x=Du(v,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=x;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&yo(o,h,c,u,l,d,S.x,S.y)&&yn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&yo(o,h,c,u,l,d,M.x,M.y)&&yn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&yo(o,h,c,u,l,d,S.x,S.y)&&yn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&yo(o,h,c,u,l,d,M.x,M.y)&&yn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Z0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ua(n,s)&&xm(n,t,t.next,s)&&Vo(n,s)&&Vo(s,n)&&(e.push(n.i,t.i,s.i),Wo(t),Wo(t.next),t=i=s),t=t.next}while(t!==i);return Br(t)}function Q0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cv(a,o)){let c=_m(a,o);a=Br(a,a.next),c=Br(c,c.next),Go(a,e,t,n,s,r,0),Go(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ev(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=vm(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ov(l))}s.sort(tv);for(let r=0;r<s.length;r++)t=nv(s[r],t);return t}function tv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function nv(i,e){let t=iv(i,e);if(!t)return e;let n=_m(t,i);return Br(n,n.next),Br(t,t.next)}function iv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ua(i,t))return t;do{if(Ua(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Vo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&sv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function sv(i,e){return yn(i.prev,i,e.prev)<0&&yn(e.next,i,i.next)<0}function rv(i,e,t,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,av(s)}function av(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ov(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function yo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&bm(i,e,t,n,s,r,a,o)}function cv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lv(i,e)&&(Vo(i,e)&&Vo(e,i)&&hv(i,e)&&(yn(i.prev,i,e.prev)||yn(i,e.prev,e))||Ua(i,e)&&yn(i.prev,i,i.next)>0&&yn(e.prev,e,e.next)>0)}function yn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ua(i,e){return i.x===e.x&&i.y===e.y}function xm(i,e,t,n){let s=sl(yn(i,e,t)),r=sl(yn(i,e,n)),a=sl(yn(t,n,i)),o=sl(yn(t,n,e));return!!(s!==r&&a!==o||s===0&&il(i,t,e)||r===0&&il(i,n,e)||a===0&&il(t,i,n)||o===0&&il(t,e,n))}function il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sl(i){return i>0?1:i<0?-1:0}function lv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vo(i,e){return yn(i.prev,i,i.next)<0?yn(i,e,i.next)>=0&&yn(i,i.prev,e)>=0:yn(i,e,i.prev)<0||yn(i,i.next,e)<0}function hv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _m(i,e){let t=Fu(i.i,i.x,i.y),n=Fu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xp(i,e,t,n){let s=Fu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nu=class{static triangulate(e,t,n=2){return j0(e,t,n)}},Oa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_p(e),yp(n,e);let a=e.length;t.forEach(_p);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,yp(n,t[c]);let o=Nu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _p(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-a;for(let S=0;S<l;S++){let M=S*u-r;g.push(M,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let S=x+l*p,M=x+l*(p+1),A=x+1+l*(p+1),T=x+1+l*p;f.push(S,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qo=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new O,g=new Xe;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,S=x,M=x+n+1,A=x+n+2,T=x+1;o.push(S,M,T),o.push(M,A,T)}}this.setIndex(o),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gs=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],S=p/n,M=a+S*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let k=E/t,C=s+k*r;u.x=-T*Math.cos(C),u.y=A,u.z=T*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(k+b,1-S),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let S=h[p][x+1],M=h[p][x],A=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(S,M,T),(p!==n-1||c<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(v,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jo=class i extends Ht{constructor(e=new Or(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new Xe,h=new O,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function v(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),x(),p()}function m(S){h=e.getPointAt(S/t,h);let M=a.normals[S],A=a.binormals[S];for(let T=0;T<=s;T++){let b=T/s*Math.PI*2,E=Math.sin(b),k=-Math.cos(b);c.x=k*M.x+E*A.x,c.y=k*M.y+E*A.y,c.z=k*M.z+E*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let A=(s+1)*(S-1)+(M-1),T=(s+1)*S+(M-1),b=(s+1)*S+M,E=(s+1)*(S-1)+M;g.push(A,T,E),g.push(T,b,E)}}function x(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)l.x=S/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new K0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mp(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mi(i){let e={};for(let t=0;t<i.length;t++){let n=Yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var ym={clone:Yr,merge:mi},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=pv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cl=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ci=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends Ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Il=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function mv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Sp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function gv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=e,o=2*t-n;break;case Pu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Iu:a=e,c=2*n-t;break;case Pu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[l+A]+S*a[c+A]+M*a[u+A];return r}},Dl=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Fl=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends xs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[l+g],m=a[c+g],p=f*d+g*2,x=u[p],S=u[p+1],M=e*d+g*2,A=h[M],T=h[M+1],b=bv(n,t,x,A,s);r[g]=Mm(b,v,S,T,m)}return r}};function Mm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Mm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=vv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Mo(e.settings)&&(n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Lr:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case Ru:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Lr;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Mo(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Mo(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){yt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){yt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&s0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){yt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Lr;var Vs=class extends Ii{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Pr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var Ws=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}};Ws.prototype.ValueTypeName="number";var Ul=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)_i.slerpFlat(r,0,a,l-o,a,l,c);return r}},qs=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ii{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Pr;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}};gr.prototype.ValueTypeName="vector";var Ko=class{constructor(e="",t=-1,n=[],s=im){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ys(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(_v(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Ii.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=mv(c);c=Sp(c,1,h),l=Sp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ws(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ws;case"vector":case"vector2":case"vector3":case"vector4":return gr;case"color":return Xo;case"quaternion":return qs;case"bool":case"boolean":return Vs;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _v(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xv(i.type);if(i.times===void 0){let n=[],s=[];gv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Mo(i.settings)&&(t.settings={inTangents:fr(i.settings.inTangents,Float32Array),outTangents:fr(i.settings.outTangents,Float32Array)}),t}var gs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ol=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sm=new Ol,_s=class{constructor(e){this.manager=e!==void 0?e:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os={},Uu=class extends Error{constructor(e,t){super(e),this.response=t}},Ba=class extends _s{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Os[e]!==void 0){Os[e].push({onLoad:t,onProgress:n,onError:s});return}Os[e]=[],Os[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Os[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:S,value:M})=>{if(S)p.close();else{v+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,b=h.length;T<b;T++){let E=h[T];E.onProgress&&E.onProgress(A)}p.enqueue(M),x()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Uu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{gs.add(`file:${e}`,l);let h=Os[e];delete Os[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Os[e];if(h===void 0)throw this.manager.itemError(e),l;delete Os[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xa=new WeakMap,Bl=class extends _s{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=xa.get(a);u===void 0&&(u=[],xa.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ea("img");function c(){h(),t&&t(this);let u=xa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xa.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),gs.remove(`image:${e}`);let d=xa.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}xa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gs.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var jo=class extends _s{constructor(e){super(e)}load(e,t,n,s){let r=new In,a=new Bl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},kr=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eu=new pt,Ap=new O,Rp=new O,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===wa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rl=new O,al=new _i,ms=new O,zr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rl,al,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rl,al,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ur=new O,Cp=new Xe,Ip=new Xe,_n=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Ip),t.subVectors(Ip,Cp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ou=class extends ka{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Hr=class extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bu=class extends ka{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xs=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ku=class extends ka{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},za=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Tu=new WeakMap,Qo=class extends _s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gs.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Tu.has(a)===!0?(s&&s(Tu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gs.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Tu.set(c,l),gs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gs.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _a=-90,ya=1,Ha=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(_a,ya,e,t);s.layers=this.layers,this.add(s);let r=new _n(_a,ya,e,t);r.layers=this.layers,this.add(r);let a=new _n(_a,ya,e,t);a.layers=this.layers,this.add(a);let o=new _n(_a,ya,e,t);o.layers=this.layers,this.add(o);let c=new _n(_a,ya,e,t);c.layers=this.layers,this.add(c);let l=new _n(_a,ya,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xf="\\[\\]\\.:\\/",yv=new RegExp("["+xf+"]","g"),_f="[^"+xf+"]",Mv="[^"+xf.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",_f),wv=/(WCOD+)?/.source.replace("WCOD",Mv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),Tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),Av=new RegExp("^"+Sv+wv+Ev+Tv+"$"),Rv=["material","materials","bones","map"],zu=class{constructor(e,t,n){let s=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yv,"")}static parseTrackName(e){let t=Av.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=zu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var Pp=new pt,ec=class{constructor(e,t,n=0,s=1/0){this.ray=new pr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,n=[]){return Hu(e,this,n,t),n.sort(Lp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hu(e[s],this,n,t);return n.sort(Lp),n}};function Lp(i,e){return i.distance-e.distance}function Hu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hu(r[a],e,t,!0)}}var Gu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function yf(i,e,t,n){let s=Cv(n);switch(t){case af:return i*e;case ql:return i*e/s.components*s.byteLength;case Jl:return i*e/s.components*s.byteLength;case br:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case of:return i*e*3/s.components*s.byteLength;case Pi:return i*e*4/s.components*s.byteLength;case Kl:return i*e*4/s.components*s.byteLength;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case jl:case $l:return Math.max(i,8)*Math.max(e,8)/2;case Ql:case eh:case nh:case ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case th:case rc:case sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xh:case _h:case yh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ac:case wh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cv(i){switch(i){case pi:case tf:return{byteLength:1,components:1};case Ja:case nf:case Bi:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case cs:case Xa:case yi:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pv(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ob="gl_FragColor = linearToOutputTexel( gl_FragColor );",cb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,db=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Sb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ib=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Db=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,n_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wt={alphahash_fragment:Lv,alphahash_pars_fragment:Dv,alphamap_fragment:Fv,alphamap_pars_fragment:Nv,alphatest_fragment:Uv,alphatest_pars_fragment:Ov,aomap_fragment:Bv,aomap_pars_fragment:kv,batching_pars_vertex:zv,batching_vertex:Hv,begin_vertex:Gv,beginnormal_vertex:Vv,bsdfs:Wv,iridescence_fragment:qv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Yv,color_fragment:$v,color_pars_fragment:Zv,color_pars_vertex:Qv,color_vertex:eb,common:tb,defaultnormal_vertex:nb,displacementmap_pars_vertex:ib,displacementmap_vertex:sb,emissivemap_fragment:rb,emissivemap_pars_fragment:ab,colorspace_fragment:ob,colorspace_pars_fragment:cb,envmap_fragment:lb,envmap_common_pars_fragment:hb,envmap_pars_fragment:ub,envmap_pars_vertex:fb,envmap_physical_pars_fragment:Sb,envmap_vertex:db,fog_vertex:pb,fog_pars_vertex:mb,fog_fragment:gb,fog_pars_fragment:vb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:xb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:yb,lights_pars_begin:Mb,lights_toon_fragment:wb,lights_toon_pars_fragment:Eb,lights_phong_fragment:Tb,lights_phong_pars_fragment:Ab,lights_physical_fragment:Rb,lights_physical_pars_fragment:Cb,lights_fragment_begin:Ib,lights_fragment_maps:Pb,lights_fragment_end:Lb,lightprobes_pars_fragment:Db,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:Nb,logdepthbuf_pars_vertex:Ub,logdepthbuf_vertex:Ob,map_fragment:Bb,map_pars_fragment:kb,map_particle_fragment:zb,map_particle_pars_fragment:Hb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:Wb,morphcolor_vertex:qb,morphnormal_vertex:Jb,morphtarget_pars_vertex:Xb,morphtarget_vertex:Kb,normal_fragment_begin:jb,normal_fragment_maps:Yb,normal_pars_fragment:$b,normal_pars_vertex:Zb,normal_vertex:Qb,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ax,premultiplied_alpha_fragment:ox,project_vertex:cx,dithering_fragment:lx,dithering_pars_fragment:hx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:fx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:vx,skinning_pars_vertex:bx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:Mx,tonemapping_fragment:Sx,tonemapping_pars_fragment:wx,transmission_fragment:Ex,transmission_pars_fragment:Tx,uv_pars_fragment:Ax,uv_pars_vertex:Rx,uv_vertex:Cx,worldpos_vertex:Ix,background_vert:Px,background_frag:Lx,backgroundCube_vert:Dx,backgroundCube_frag:Fx,cube_vert:Nx,cube_frag:Ux,depth_vert:Ox,depth_frag:Bx,distance_vert:kx,distance_frag:zx,equirect_vert:Hx,equirect_frag:Gx,linedashed_vert:Vx,linedashed_frag:Wx,meshbasic_vert:qx,meshbasic_frag:Jx,meshlambert_vert:Xx,meshlambert_frag:Kx,meshmatcap_vert:jx,meshmatcap_frag:Yx,meshnormal_vert:$x,meshnormal_frag:Zx,meshphong_vert:Qx,meshphong_frag:e_,meshphysical_vert:t_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:a_,shadow_vert:o_,shadow_frag:c_,sprite_vert:l_,sprite_frag:h_},We={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ss={basic:{uniforms:mi([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:mi([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:mi([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:mi([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:mi([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new et(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:mi([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:mi([We.points,We.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:mi([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:mi([We.common,We.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:mi([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:mi([We.sprite,We.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:mi([We.common,We.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:mi([We.lights,We.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Ss.physical={uniforms:mi([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Rh={r:0,b:0,g:0},u_=new pt,Jm=new Mt;Jm.set(-1,0,0,0,1,0,0,0,1);function f_(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let M=x.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(x){let S=!1,M=f(x);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){let M=f(S);M&&M.isCubeTexture?(l===void 0&&(l=new ht(new Zn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Yr(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jm),l.material.toneMapped=Lt.getTransfer(M.colorSpace)!==Yt,(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ht(new gn(2,2),new tn({name:"BackgroundMaterial",uniforms:Yr(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(M.colorSpace)!==Yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB(Rh,bf(i)),t.buffers.color.setClear(Rh.r,Rh.g,Rh.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:v,dispose:p}}function d_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,U,G,P,j){let W=!1,V=u(I,P,G,U);r!==V&&(r=V,l(r.object)),W=f(I,P,G,j),W&&g(I,P,G,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(I,U,G,P),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,G,P){let j=P.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let V=I.isInstancedMesh===!0?I.id:0,de=W[V];de===void 0&&(de={},W[V]=de);let D=de[G.id];D===void 0&&(D={},de[G.id]=D);let X=D[j];return X===void 0&&(X=d(c()),D[j]=X),X}function d(I){let U=[],G=[],P=[];for(let j=0;j<t;j++)U[j]=0,G[j]=0,P[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,U,G,P){let j=r.attributes,W=U.attributes,V=0,de=G.getAttributes();for(let D in de)if(de[D].location>=0){let ne=j[D],ye=W[D];if(ye===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),ne===void 0||ne.attribute!==ye||ye&&ne.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(I,U,G,P){let j={},W=U.attributes,V=0,de=G.getAttributes();for(let D in de)if(de[D].location>=0){let ne=W[D];ne===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));let ye={};ye.attribute=ne,ne&&ne.data&&(ye.data=ne.data),j[D]=ye,V++}r.attributes=j,r.attributesNum=V,r.index=P}function v(){let I=r.newAttributes;for(let U=0,G=I.length;U<G;U++)I[U]=0}function m(I){p(I,0)}function p(I,U){let G=r.newAttributes,P=r.enabledAttributes,j=r.attributeDivisors;G[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),j[I]!==U&&(i.vertexAttribDivisor(I,U),j[I]=U)}function x(){let I=r.newAttributes,U=r.enabledAttributes;for(let G=0,P=U.length;G<P;G++)U[G]!==I[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function S(I,U,G,P,j,W,V){V===!0?i.vertexAttribIPointer(I,U,G,j,W):i.vertexAttribPointer(I,U,G,P,j,W)}function M(I,U,G,P){v();let j=P.attributes,W=G.getAttributes(),V=U.defaultAttributeValues;for(let de in W){let D=W[de];if(D.location>=0){let X=j[de];if(X===void 0&&(de==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),de==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let ne=X.normalized,ye=X.itemSize,De=e.get(X);if(De===void 0)continue;let H=De.buffer,ae=De.type,se=De.bytesPerElement,le=ae===i.INT||ae===i.UNSIGNED_INT||X.gpuType===Xa;if(X.isInterleavedBufferAttribute){let q=X.data,ue=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Re=X.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let Me=0;Me<D.locationSize;Me++)p(D.location+Me,q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Me=0;Me<D.locationSize;Me++)m(D.location+Me);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Me=0;Me<D.locationSize;Me++)S(D.location+Me,ye/D.locationSize,ae,ne,ue*se,(Re+ye/D.locationSize*Me)*se,le)}else{if(X.isInstancedBufferAttribute){for(let q=0;q<D.locationSize;q++)p(D.location+q,X.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let q=0;q<D.locationSize;q++)m(D.location+q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let q=0;q<D.locationSize;q++)S(D.location+q,ye/D.locationSize,ae,ne,ye*se,ye/D.locationSize*q*se,le)}}else if(V!==void 0){let ne=V[de];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(D.location,ne);break;case 3:i.vertexAttrib3fv(D.location,ne);break;case 4:i.vertexAttrib4fv(D.location,ne);break;default:i.vertexAttrib1fv(D.location,ne)}}}}x()}function A(){k();for(let I in n){let U=n[I];for(let G in U){let P=U[G];for(let j in P){let W=P[j];for(let V in W)h(W[V].object),delete W[V];delete P[j]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let G in U){let P=U[G];for(let j in P){let W=P[j];for(let V in W)h(W[V].object),delete W[V];delete P[j]}}delete n[I.id]}function b(I){for(let U in n){let G=n[U];for(let P in G){let j=G[P];if(j[I.id]===void 0)continue;let W=j[I.id];for(let V in W)h(W[V].object),delete W[V];delete j[I.id]}}}function E(I){for(let U in n){let G=n[U],P=I.isInstancedMesh===!0?I.id:0,j=G[P];if(j!==void 0){for(let W in j){let V=j[W];for(let de in V)h(V[de].object),delete V[de];delete j[W]}delete G[P],Object.keys(G).length===0&&delete n[U]}}}function k(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function p_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Pi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==pi&&b!==yi&&!E&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ct("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:T}}function g_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new as,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,S=x*4,M=p.clippingState||null;c.value=M,M=h(g,d,S,f);for(let A=0;A!==S;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==v;++S,M+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var uc=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Vr});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=fn),new Ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wm=256,v_=3,b_=20,Xm=256,Km=16,x_=3,__=new O,y_=new et,xr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ha(1,10,null),this._boxMesh=new ht(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=__}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(y_));let m=new Ha(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wm,pf(e))}_fromTexture(e,t){e.mapping===Xr||e.mapping===Wa?this._setSize(e.image.length===0?wm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Em(e,!1,!1),n=Math.log2(e)-v_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Em(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xr||e.mapping===Wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Am()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=S_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Km);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-x_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Xm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Em(i,e,t){return new uc(i,{minFilter:ai,generateMipmaps:e,type:Bi,colorSpace:ii,depthBuffer:t})}function fc(i,e,t){return new tn({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Nn,blending:Vr,depthTest:!1,depthWrite:!1})}function M_(){return fc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function S_(){return fc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Km}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function w_(){return fc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tm(){return fc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Am(){return fc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===zl||f===Hl)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new uc(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===zl||f===Hl,v=f===Xr||f===Wa;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new xr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new xr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===zl?d.mapping=Xr:f===Hl&&(d.mapping=Wa),d}function c(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function T_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ir("WebGLRenderer: "+n+" extension not supported."),s}}}function A_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Po:Io,M=new S(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){let b=v.array;p=v.version;for(let E=0,k=0;E<x;E+=3){let C=b[E+0],I=b[E+1],U=b[E+2];A[k++]=C,A[k++]=I,A[k++]=I,A[k++]=U,A[k++]=U,A[k++]=C}}else{p=m.version;for(let b=0,E=0;b<x;b+=3){let k=b+0,C=b+1,I=b+2;A[E++]=k,A[E++]=C,A[E++]=C,A[E++]=I,A[E++]=I,A[E++]=k}}M.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function R_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function C_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let k=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*u),b=new Co(T,M,A,u);b.type=yi,b.needsUpdate=!0;let E=S*4;for(let C=0;C<u;C++){let I=m[C],U=p[C],G=x[C],P=M*A*4*C;for(let j=0;j<I.count;j++){let W=j*E;f===!0&&(s.fromBufferAttribute(I,j),T[P+W+0]=s.x,T[P+W+1]=s.y,T[P+W+2]=s.z,T[P+W+3]=0),g===!0&&(s.fromBufferAttribute(U,j),T[P+W+4]=s.x,T[P+W+5]=s.y,T[P+W+6]=s.z,T[P+W+7]=0),v===!0&&(s.fromBufferAttribute(G,j),T[P+W+8]=s.x,T[P+W+9]=s.y,T[P+W+10]=s.z,T[P+W+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new Xe(M,A)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var L_={[ju]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[$u]:"CINEON_TONE_MAPPING",[Jr]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Qu]:"NEUTRAL_TONE_MAPPING",[vr]:"CUSTOM_TONE_MAPPING"};function D_(i,e,t,n,s,r){let a=new $n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ht;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,u),f=new Xs(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,S=[],M=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let b=0;b<S.length;b++){let E=S[b];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let T=a.width,b=a.height;S.length>0&&o===null&&(o=new $n(T,b,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),c=new $n(T,b,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(k=>k.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new Hs(T,b),r===!0&&(l.format=js,l.type=jr)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let k=0;k<S.length;k++){let C=S[k];C.setSize&&C.setSize(T,b),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(A,T){if(m||A.toneMapping===Xi&&S.length===0)return!1;if(x=T,T!==null){let b=T.width,E=T.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Xi,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=p,m=!0;let b=a,E=o;for(let k=0;k<S.length;k++){let C=S[k];C.enabled!==!1&&(C.render(A,E,b,T),C.needsSwap!==!1&&(b=E,E=E===o?c:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},Lt.getTransfer(g)===Yt&&(u.defines.SRGB_TRANSFER="");let k=L_[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,A.setRenderTarget(x),A.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jm=new In,Ym=new Hs(1,1),$m=new Bo(1),Zm=new Co,Qm=new Ra,eg=new Oo,Rm=[],Cm=[],Im=new Float32Array(16),Pm=new Float32Array(9),Lm=new Float32Array(4);function Ya(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ph(i,e){let t=Cm[e];t===void 0&&(t=new Int32Array(e),Cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;i.uniform2fv(this.addr,e),qn(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wn(t,e))return;i.uniform3fv(this.addr,e),qn(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;i.uniform4fv(this.addr,e),qn(t,e)}}function B_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,n))return;Lm.set(n),i.uniformMatrix2fv(this.addr,!1,Lm),qn(t,n)}}function k_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,n))return;Pm.set(n),i.uniformMatrix3fv(this.addr,!1,Pm),qn(t,n)}}function z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,n))return;Im.set(n),i.uniformMatrix4fv(this.addr,!1,Im),qn(t,n)}}function H_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;i.uniform2iv(this.addr,e),qn(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;i.uniform3iv(this.addr,e),qn(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;i.uniform4iv(this.addr,e),qn(t,e)}}function q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;i.uniform2uiv(this.addr,e),qn(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;i.uniform3uiv(this.addr,e),qn(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;i.uniform4uiv(this.addr,e),qn(t,e)}}function Lh(i){return i.version===0&&(i.compareFunction=uf,i.needsUpdate=!0),i}function j_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lh(Ym):r=jm,t.setTexture2D(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qm,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lh($m):r=eg,t.setTextureCube(e||r,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zm,s)}function Q_(i){switch(i){case 5126:return F_;case 35664:return N_;case 35665:return U_;case 35666:return O_;case 35674:return B_;case 35675:return k_;case 35676:return z_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return q_;case 36294:return J_;case 36295:return X_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}function ey(i,e){i.uniform1fv(this.addr,e)}function ty(i,e){let t=Ya(e,this.size,2);i.uniform2fv(this.addr,t)}function ny(i,e){let t=Ya(e,this.size,3);i.uniform3fv(this.addr,t)}function iy(i,e){let t=Ya(e,this.size,4);i.uniform4fv(this.addr,t)}function sy(i,e){let t=Ya(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ry(i,e){let t=Ya(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ay(i,e){let t=Ya(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function oy(i,e){i.uniform1iv(this.addr,e)}function cy(i,e){i.uniform2iv(this.addr,e)}function ly(i,e){i.uniform3iv(this.addr,e)}function hy(i,e){i.uniform4iv(this.addr,e)}function uy(i,e){i.uniform1uiv(this.addr,e)}function fy(i,e){i.uniform2uiv(this.addr,e)}function dy(i,e){i.uniform3uiv(this.addr,e)}function py(i,e){i.uniform4uiv(this.addr,e)}function my(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lh(Ym):a=jm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gy(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qm,r[a])}function vy(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lh($m):a=eg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function by(i,e,t){let n=this.cache,s=e.length,r=Ph(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zm,r[a])}function xy(i){switch(i){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return fy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return by}}var wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}},Ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},Tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function Dm(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){let n=i.name,s=n.length;for(Mf.lastIndex=0;;){let r=Mf.exec(n),a=Mf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Dm(t,l===void 0?new wf(o,i,e):new Ef(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Tf(o),Dm(t,u)),t=u}}}var ja=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);_y(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yy=37297,My=0;function Sy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nm=new Mt;function wy(i){Lt._getMatrix(Nm,Lt.workingColorSpace,i);let e=`mat3( ${Nm.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case Ao:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sy(i.getShaderSource(e),o)}else return r}function Ey(i,e){let t=wy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ty={[ju]:"Linear",[Yu]:"Reinhard",[$u]:"Cineon",[Jr]:"ACESFilmic",[Zu]:"AgX",[Qu]:"Neutral",[vr]:"Custom"};function Ay(i,e){let t=Ty[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ch=new O;function Ry(){Lt.getLuminanceCoefficients(Ch);let i=Ch.x.toFixed(4),e=Ch.y.toFixed(4),t=Ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function Iy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function hc(i){return i!==""}function Om(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(i){return i.replace(Ly,Dy)}function Dy(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Af(t)}var Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(i){return i.replace(Fy,Ny)}function Ny(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Uy={[Gr]:"SHADOWMAP_TYPE_PCF",[Ga]:"SHADOWMAP_TYPE_VSM"};function Oy(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var By={[Wa]:"ENVMAP_MODE_REFRACTION"};function ky(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":By[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[tm]:"ENVMAP_BLENDING_ADD"};function Hy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Gy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Oy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ky(t),u=Hy(t),d=Cy(t),f=Iy(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(hc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(hc).join(`
`),m.length>0&&(m+=`
`)):(v=[zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),m=[zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),a=Af(a),a=Om(a,t),a=Bm(a,t),o=Af(o),o=Om(o,t),o=Bm(o,t),a=km(a),o=km(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,S=p+m+o,M=Fm(s,s.VERTEX_SHADER,x),A=Fm(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(A)||"",P=I.trim(),j=U.trim(),W=G.trim(),V=!0,de=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let D=Um(s,M,"vertex"),X=Um(s,A,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+D+`
`+X)}else P!==""?ct("WebGLProgram: Program Info Log:",P):(j===""||W==="")&&(de=!1);de&&(C.diagnostics={runnable:V,programLog:P,vertexShader:{log:j,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(M),s.deleteShader(A),b=new ja(s,g),E=Py(s,g)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,yy)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Vy=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cf(e),t.set(e,n)),n}},Cf=class{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}};function Wy(i){return i===br||i===rc||i===ac}function qy(i,e,t,n,s,r){let a=new Ca,o=new Rf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,E,k,C,I,U){let G=C.fog,P=I.geometry,j=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||j,W),de=d[b.type],D=n.precision;b.precision!==null&&(D=n.getMaxPrecision(b.precision),D!==b.precision&&ct("WebGLProgram.getParameters:",b.precision,"not supported, using",D,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=X!==void 0?X.length:0,ye=0;P.morphAttributes.position!==void 0&&(ye=1),P.morphAttributes.normal!==void 0&&(ye=2),P.morphAttributes.color!==void 0&&(ye=3);let De,H,ae,se;if(de){let Ie=Ss[de];De=Ie.vertexShader,H=Ie.fragmentShader}else{De=b.vertexShader,H=b.fragmentShader;let Ie=o.getVertexShaderStage(b),dt=o.getFragmentShaderStage(b);o.update(b,Ie,dt),ae=Ie.id,se=dt.id}let le=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ue=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,Me=!!b.map,Fe=!!b.matcap,ze=!!V,He=ze&&V.isPMREMTexture===!0,ot=!!b.aoMap,ut=!!b.lightMap,Ce=!!b.bumpMap&&b.wireframe===!1,Te=!!b.normalMap,Ne=!!b.displacementMap,qe=!!b.emissiveMap,ke=!!b.metalnessMap,Ke=!!b.roughnessMap,vt=b.anisotropy>0,F=b.clearcoat>0,mt=b.diffuseRoughness>0,Ye=b.dispersion>0,$e=b.retroreflectivity>0,we=b.iridescence>0,ee=b.sheen>0,he=b.transmission>0,me=vt&&!!b.anisotropyMap,w=F&&!!b.clearcoatMap,_=F&&!!b.clearcoatNormalMap,N=F&&!!b.clearcoatRoughnessMap,ce=mt&&!!b.diffuseRoughnessMap,ie=we&&!!b.iridescenceMap,xe=we&&!!b.iridescenceThicknessMap,ve=ee&&!!b.sheenColorMap,$=ee&&!!b.sheenRoughnessMap,J=!!b.specularMap,pe=!!b.specularColorMap,L=!!b.specularIntensityMap,oe=he&&!!b.transmissionMap,K=he&&!!b.thicknessMap,be=!!b.gradientMap,Ee=!!b.alphaMap,Ae=b.alphaTest>0,Ve=!!b.alphaHash,rt=!!b.extensions,te=Xi;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(te=i.toneMapping);let Be=He?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,lt={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:H,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:D,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:ue,instancingColor:ue&&I.instanceColor!==null,instancingMorph:ue&&I.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:Fe,envMap:ze,envMapMode:ze&&V.mapping,envMapPMREM:He,envMapMaxLod:He?Be.length-1:null,envMapSize:He?Be[0].width:null,aoMap:ot,lightMap:ut,bumpMap:Ce,normalMap:Te,displacementMap:Ne,emissiveMap:qe,normalMapObjectSpace:Te&&b.normalMapType===rm,normalMapTangentSpace:Te&&b.normalMapType===Eh,packedNormalMap:Te&&b.normalMapType===Eh&&Wy(b.normalMap.format),metalnessMap:ke,roughnessMap:Ke,anisotropy:vt,anisotropyMap:me,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:mt,diffuseRoughnessMap:ce,dispersion:Ye,retroreflection:$e,iridescence:we,iridescenceMap:ie,iridescenceThicknessMap:xe,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:J,specularColorMap:pe,specularIntensityMap:L,transmission:he,transmissionMap:oe,thicknessMap:K,gradientMap:be,opaque:b.transparent===!1&&b.blending===Va&&b.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ae,alphaHash:Ve,combine:b.combine,mapUv:Me&&f(b.map.channel),aoMapUv:ot&&f(b.aoMap.channel),lightMapUv:ut&&f(b.lightMap.channel),bumpMapUv:Ce&&f(b.bumpMap.channel),normalMapUv:Te&&f(b.normalMap.channel),displacementMapUv:Ne&&f(b.displacementMap.channel),emissiveMapUv:qe&&f(b.emissiveMap.channel),metalnessMapUv:ke&&f(b.metalnessMap.channel),roughnessMapUv:Ke&&f(b.roughnessMap.channel),anisotropyMapUv:me&&f(b.anisotropyMap.channel),clearcoatMapUv:w&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(b.sheenRoughnessMap.channel),specularMapUv:J&&f(b.specularMap.channel),specularColorMapUv:pe&&f(b.specularColorMap.channel),specularIntensityMapUv:L&&f(b.specularIntensityMap.channel),transmissionMapUv:oe&&f(b.transmissionMap.channel),thicknessMapUv:K&&f(b.thicknessMap.channel),alphaMapUv:Ee&&f(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||vt),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Me||Ee),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&Lt.getTransfer(b.map.colorSpace)===Yt,decodeVideoTextureEmissive:qe&&b.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(b.emissiveMap.colorSpace)===Yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mn,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&b.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function v(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let k in b.defines)E.push(k),E.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(m(E,b),p(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function m(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function p(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let E=d[b.type],k;if(E){let C=Ss[E];k=ym.clone(C.uniforms)}else k=b.uniforms;return k}function S(b,E){let k=h.get(E);return k!==void 0?++k.usedTimes:(k=new Gy(i,E,b,s),l.push(k),h.set(E,k)),k}function M(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function A(b){o.remove(b)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:T}}function Jy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function c(d,f,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let S=o(d,f,g,v,m,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(d,f,g,v,m,p){let x=o(d,f,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||Xy),n.length>1&&n.sort(f||Hm),s.length>1&&s.sort(f||Hm)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gm,i.set(n,[a])):s>=r.length?(a=new Gm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new et};break;case"SpotLight":t={position:new O,direction:new O,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $y=0;function Zy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qy(i){let e=new jy,t=Yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new pt,a=new pt;function o(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,S=0,M=0,A=0,T=0,b=0,E=0,k=0,C=0;l.sort(Zy);for(let U=0,G=l.length;U<G;U++){let P=l[U],j=P.color,W=P.intensity,V=P.distance,de=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===br?de=P.shadow.map.texture:de=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=j.r*W,u+=j.g*W,d+=j.b*W;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],W);C++}else if(P.isSunLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=de;let ye=X.getViewportCount();for(let De=0;De<ye;De++)n.sunShadowMatrix[v+De]=X.getMatrix(De),n.sunShadowCascade[v+De]=X._cascadeData[De];v+=ye,g++}n.sun[f]=D,f++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=de,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=D,m++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(j).multiplyScalar(W),D.distance=V,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[x]=D;let X=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,X.updateMatrices(P),P.castShadow&&k++),n.spotLightMatrix[x]=X.matrix,P.castShadow){let ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=de,b++}x++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(j).multiplyScalar(W),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=D,S++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let X=P.shadow,ne=t.get(P);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,n.pointShadow[p]=ne,n.pointShadowMap[p]=de,n.pointShadowMatrix[p]=P.shadow.matrix,T++}n.point[p]=D,p++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(W),D.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[M]=D,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==A||I.numPointShadows!==T||I.numSpotShadows!==b||I.numSpotMaps!==E||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-k,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=C,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=A,I.numPointShadows=T,I.numSpotShadows=b,I.numSpotMaps=E,I.numLightProbes=C,n.version=$y++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let M=l[x];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Vm(i){let e=new Qy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function e1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vm(i),e.set(s,[o])):r>=a.length?(o=new Vm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],s1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Wm=new pt,lc=new O,Sf=new O;function r1(i,e,t){let n=new mr,s=new Xe,r=new Xe,a=new kt,o=new Il,c=new Pl,l={},h=t.maxTextureSize,u={[Vn]:Nn,[Nn]:Vn,[Mn]:Mn},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let p=this.type;this.render=function(T,b,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Np&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let k=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Vr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=p!==this.type;G&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(j=>j.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,j=T.length;P<j;P++){let W=T[P],V=W.shadow;if(V===void 0){ct("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let de=V.getFrameExtents();s.multiply(de),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,V.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=D,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ga){if(W.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new $n(s.x,s.y,{format:br,type:Bi,minFilter:fn,magFilter:fn,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Hs(s.x,s.y,yi),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=ks,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=un,V.map.depthTexture.magFilter=un}else W.isPointLight?(V.map=new uc(s.x),V.map.depthTexture=new Bo(s.x,cs)):(V.map=new $n(s.x,s.y),V.map.depthTexture=new Hs(s.x,s.y,cs)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=ks,this.type===Gr?(V.map.depthTexture.compareFunction=D?hf:lf,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=un,V.map.depthTexture.magFilter=un);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,E);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let ye=0;ye<X;ye++){let De=V.getCamera(ye);if(W.isPointLight){let H=V.camera,ae=V.matrix,se=W.distance||H.far;se!==H.far&&(H.far=se,H.updateProjectionMatrix()),lc.setFromMatrixPosition(W.matrixWorld),H.position.copy(lc),Sf.copy(H.position),Sf.add(i1[ye]),H.up.copy(s1[ye]),H.lookAt(Sf),H.updateMatrixWorld(),ae.makeTranslation(-lc.x,-lc.y,-lc.z),Wm.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Wm,H.coordinateSystem,H.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(V.map),i.clear());let H=V.getViewport(ye);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),U.viewport(a)}n=V.getFrustum(ye),M(b,E,De,W,ne,this.type)}V.isPointLightShadow!==!0&&this.type===Ga&&x(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(k,C,I)};function x(T,b){let E=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(s.x,s.y,{format:br,type:Bi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,E,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,E,f,v,null)}function S(T,b,E,k){let C=null,I=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=C.uuid,G=b.uuid,P=l[U];P===void 0&&(P={},l[U]=P);let j=P[G];j===void 0&&(j=C.clone(),P[G]=j,b.addEventListener("dispose",A)),C=j}if(C.visible=b.visible,C.wireframe=b.wireframe,k===Ga?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=E}return C}function M(T,b,E,k,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Ga)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let P=e.update(T),j=T.material;if(Array.isArray(j)){let W=P.groups;for(let V=0,de=W.length;V<de;V++){let D=W[V],X=j[D.materialIndex];if(X&&X.visible){let ne=S(T,X,k,I);T.onBeforeShadow(i,T,b,E,P,ne,D),i.renderBufferDirect(E,null,P,ne,T,D),T.onAfterShadow(i,T,b,E,P,ne,D)}}}else if(j.visible){let W=S(T,j,k,I);T.onBeforeShadow(i,T,b,E,P,W,null),i.renderBufferDirect(E,null,P,W,T,null),T.onAfterShadow(i,T,b,E,P,W,null)}}let G=T.children;for(let P=0,j=G.length;P<j;P++)M(G[P],b,E,k,C,I)}function A(T){T.target.removeEventListener("dispose",A);for(let E in l){let k=l[E],C=T.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function a1(i,e){function t(){let L=!1,oe=new kt,K=null,be=new kt(0,0,0,0);return{setMask:function(Ee){K!==Ee&&!L&&(i.colorMask(Ee,Ee,Ee,Ee),K=Ee)},setLocked:function(Ee){L=Ee},setClear:function(Ee,Ae,Ve,rt,te){te===!0&&(Ee*=rt,Ae*=rt,Ve*=rt),oe.set(Ee,Ae,Ve,rt),be.equals(oe)===!1&&(i.clearColor(Ee,Ae,Ve,rt),be.copy(oe))},reset:function(){L=!1,K=null,be.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,K=null,be=null,Ee=null;return{setReversed:function(Ae){if(oe!==Ae){let Ve=e.get("EXT_clip_control");Ae?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),oe=Ae;let rt=Ee;Ee=null,this.setClear(rt)}},getReversed:function(){return oe},setTest:function(Ae){Ae?q(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Ae){K!==Ae&&!L&&(i.depthMask(Ae),K=Ae)},setFunc:function(Ae){if(oe&&(Ae=mm[Ae]),be!==Ae){switch(Ae){case ll:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Sa:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){Ee!==Ae&&(Ee=Ae,oe&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){L=!1,K=null,be=null,Ee=null,oe=!1}}}function s(){let L=!1,oe=null,K=null,be=null,Ee=null,Ae=null,Ve=null,rt=null,te=null;return{setTest:function(Be){L||(Be?q(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Be){oe!==Be&&!L&&(i.stencilMask(Be),oe=Be)},setFunc:function(Be,lt,Ie){(K!==Be||be!==lt||Ee!==Ie)&&(i.stencilFunc(Be,lt,Ie),K=Be,be=lt,Ee=Ie)},setOp:function(Be,lt,Ie){(Ae!==Be||Ve!==lt||rt!==Ie)&&(i.stencilOp(Be,lt,Ie),Ae=Be,Ve=lt,rt=Ie)},setLocked:function(Be){L=Be},setClear:function(Be){te!==Be&&(i.clearStencil(Be),te=Be)},reset:function(){L=!1,oe=null,K=null,be=null,Ee=null,Ae=null,Ve=null,rt=null,te=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,S=null,M=null,A=null,T=null,b=null,E=new et(0,0,0),k=0,C=!1,I=null,U=null,G=null,P=null,j=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,de=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=de>=1):D.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=de>=2);let X=null,ne={},ye=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),H=new kt().fromArray(ye),ae=new kt().fromArray(De);function se(L,oe,K,be){let Ee=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(L,Ae),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<K;Ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(oe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ae}let le={};le[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Sa),Ce(!1),Te(Vu),q(i.CULL_FACE),ot(Vr);function q(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ue(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Re(L,oe){return d[L]!==oe?(i.bindFramebuffer(L,oe),d[L]=oe,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=oe),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Me(L,oe){let K=g,be=!1;if(L){K=f.get(oe),K===void 0&&(K=[],f.set(oe,K));let Ee=L.textures;if(K.length!==Ee.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++)K[Ae]=i.COLOR_ATTACHMENT0+Ae;K.length=Ee.length,be=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,be=!0);be&&i.drawBuffers(K)}function Fe(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let ze={[qr]:i.FUNC_ADD,[Op]:i.FUNC_SUBTRACT,[Bp]:i.FUNC_REVERSE_SUBTRACT};ze[kp]=i.MIN,ze[zp]=i.MAX;let He={[Hp]:i.ZERO,[Gp]:i.ONE,[Vp]:i.SRC_COLOR,[Ju]:i.SRC_ALPHA,[jp]:i.SRC_ALPHA_SATURATE,[Xp]:i.DST_COLOR,[qp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[Xu]:i.ONE_MINUS_SRC_ALPHA,[Kp]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[Yp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[Zp]:i.CONSTANT_ALPHA,[Qp]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(L,oe,K,be,Ee,Ae,Ve,rt,te,Be){if(L===Vr){m===!0&&(ue(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),L!==Up){if(L!==p||Be!==C){if((x!==qr||A!==qr)&&(i.blendEquation(i.FUNC_ADD),x=qr,A=qr),Be)switch(L){case Va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",L);break}else switch(L){case Va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",L);break}S=null,M=null,T=null,b=null,E.set(0,0,0),k=0,p=L,C=Be}return}Ee=Ee||oe,Ae=Ae||K,Ve=Ve||be,(oe!==x||Ee!==A)&&(i.blendEquationSeparate(ze[oe],ze[Ee]),x=oe,A=Ee),(K!==S||be!==M||Ae!==T||Ve!==b)&&(i.blendFuncSeparate(He[K],He[be],He[Ae],He[Ve]),S=K,M=be,T=Ae,b=Ve),(rt.equals(E)===!1||te!==k)&&(i.blendColor(rt.r,rt.g,rt.b,te),E.copy(rt),k=te),p=L,C=!1}function ut(L,oe){L.side===Mn?ue(i.CULL_FACE):q(i.CULL_FACE);let K=L.side===Nn;oe&&(K=!K),Ce(K),L.blending===Va&&L.transparent===!1?ot(Vr):ot(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;o.setTest(be),be&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Te(L){L!==Dp?(q(i.CULL_FACE),L!==U&&(L===Vu?i.cullFace(i.BACK):L===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),U=L}function Ne(L){L!==G&&(V&&i.lineWidth(L),G=L)}function qe(L,oe,K){L?(q(i.POLYGON_OFFSET_FILL),(P!==oe||j!==K)&&(P=oe,j=K,a.getReversed()&&(oe=-oe,K=-K),i.polygonOffset(oe,K))):ue(i.POLYGON_OFFSET_FILL)}function ke(L){L?q(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Ke(L){L===void 0&&(L=i.TEXTURE0+W-1),X!==L&&(i.activeTexture(L),X=L)}function vt(L,oe,K){K===void 0&&(X===null?K=i.TEXTURE0+W-1:K=X);let be=ne[K];be===void 0&&(be={type:void 0,texture:void 0},ne[K]=be),(be.type!==L||be.texture!==oe)&&(X!==K&&(i.activeTexture(K),X=K),i.bindTexture(L,oe||le[L]),be.type=L,be.texture=oe)}function F(){let L=ne[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function $e(){try{i.texSubImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function we(){try{i.texSubImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function me(){try{i.texStorage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function _(){try{i.texImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function N(){try{i.texImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function ce(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ie(L,oe){u[L]!==oe&&(i.pixelStorei(L,oe),u[L]=oe)}function xe(L){H.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function ve(L){ae.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function $(L,oe){let K=l.get(oe);K===void 0&&(K=new WeakMap,l.set(oe,K));let be=K.get(L);be===void 0&&(be=i.getUniformBlockIndex(oe,L.name),i.uniformBlockBinding(oe,be,be),K.set(L,be))}function J(L,oe,K){let Ee=l.get(oe).get(L);c[Ee]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,K),c[Ee]=K)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,ne={},d={},c={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,S=null,M=null,A=null,T=null,b=null,E=new et(0,0,0),k=0,C=!1,I=null,U=null,G=null,P=null,j=null,H.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:ue,bindFramebuffer:Re,drawBuffers:Me,useProgram:Fe,setBlending:ot,setMaterial:ut,setFlipSided:Ce,setCullFace:Te,setLineWidth:Ne,setPolygonOffset:qe,setScissorTest:ke,activeTexture:Ke,bindTexture:vt,unbindTexture:F,compressedTexImage2D:mt,compressedTexImage3D:Ye,texImage2D:_,texImage3D:N,pixelStorei:ie,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:me,texStorage3D:w,texSubImage2D:$e,texSubImage3D:we,compressedTexSubImage2D:ee,compressedTexSubImage3D:he,scissor:xe,viewport:ve,reset:pe}}function o1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,_){return m?new OffscreenCanvas(w,_):Ea("canvas")}function x(w,_,N){let ce=1,ie=me(w);if((ie.width>N||ie.height>N)&&(ce=N/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let xe=Math.floor(ce*ie.width),ve=Math.floor(ce*ie.height);d===void 0&&(d=p(xe,ve));let $=_?p(xe,ve):d;return $.width=xe,$.height=ve,$.getContext("2d").drawImage(w,0,0,xe,ve),ct("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+xe+"x"+ve+")."),$}else return"data"in w&&ct("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function S(w){return w.generateMipmaps}function M(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,_,N,ce,ie,xe=!1){if(w!==null){if(i[w]!==void 0)return i[w];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;ce&&(ve=e.get("EXT_texture_norm16"),ve||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(N===i.FLOAT&&($=i.R32F),N===i.HALF_FLOAT&&($=i.R16F),N===i.UNSIGNED_BYTE&&($=i.R8),N===i.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),N===i.SHORT&&ve&&($=ve.R16_SNORM_EXT)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.R8UI),N===i.UNSIGNED_SHORT&&($=i.R16UI),N===i.UNSIGNED_INT&&($=i.R32UI),N===i.BYTE&&($=i.R8I),N===i.SHORT&&($=i.R16I),N===i.INT&&($=i.R32I)),_===i.RG&&(N===i.FLOAT&&($=i.RG32F),N===i.HALF_FLOAT&&($=i.RG16F),N===i.UNSIGNED_BYTE&&($=i.RG8),N===i.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),N===i.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RG8UI),N===i.UNSIGNED_SHORT&&($=i.RG16UI),N===i.UNSIGNED_INT&&($=i.RG32UI),N===i.BYTE&&($=i.RG8I),N===i.SHORT&&($=i.RG16I),N===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGB8UI),N===i.UNSIGNED_SHORT&&($=i.RGB16UI),N===i.UNSIGNED_INT&&($=i.RGB32UI),N===i.BYTE&&($=i.RGB8I),N===i.SHORT&&($=i.RGB16I),N===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGBA8UI),N===i.UNSIGNED_SHORT&&($=i.RGBA16UI),N===i.UNSIGNED_INT&&($=i.RGBA32UI),N===i.BYTE&&($=i.RGBA8I),N===i.SHORT&&($=i.RGBA16I),N===i.INT&&($=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),N===i.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let J=xe?Ao:Lt.getTransfer(ie);N===i.FLOAT&&($=i.RGBA32F),N===i.HALF_FLOAT&&($=i.RGBA16F),N===i.UNSIGNED_BYTE&&($=J===Yt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),N===i.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(w,_){let N;return w?_===null||_===cs||_===jr?N=i.DEPTH24_STENCIL8:_===yi?N=i.DEPTH32F_STENCIL8:_===Ja&&(N=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===cs||_===jr?N=i.DEPTH_COMPONENT24:_===yi?N=i.DEPTH_COMPONENT32F:_===Ja&&(N=i.DEPTH_COMPONENT16),N}function E(w,_){return S(w)===!0||w.isFramebufferTexture&&w.minFilter!==un&&w.minFilter!==fn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function k(w){let _=new WeakRef(w);n.get(w).__ref=_,g.add(_),v.register(w,_,_)}function C(w){let _=n.get(w).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function I(w){G(w.target)}function U(w){P(w.target)}function G(w){w.removeEventListener("dispose",I),C(w),W(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function P(w){w.removeEventListener("dispose",U),C(w),de(w)}function j(){for(let w of g){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):G(_))}g.clear(),u.clear()}function W(w){let _=n.get(w);if(_.__webglInit===void 0)return;let N=w.source,ce=f.get(N);if(ce){let ie=ce[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(w),Object.keys(ce).length===0&&f.delete(N)}n.remove(w)}function V(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let N=w.source,ce=f.get(N);delete ce[_.__cacheKey],a.memory.textures--}function de(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let N=w.depthTexture;if(N&&N.renderTarget===w&&G(N),w.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let xe=0;xe<_.__webglFramebuffer[ie].length;xe++)i.deleteFramebuffer(_.__webglFramebuffer[ie][xe]);else i.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[ie]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=w.textures;for(let ie=0,xe=ce.length;ie<xe;ie++){let ve=n.get(ce[ie]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ce[ie])}n.remove(w)}let D=0;function X(){D=0}function ne(){return D}function ye(w){D=w}function De(){let w=D;return w>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function H(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function ae(w,_){let N=n.get(w);if(w.isVideoTexture&&ee(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let ce=w.image;if(ce===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(N,w,_);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function se(w,_){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){ut(N,w,_);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function le(w,_){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){ut(N,w,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function q(w,_){let N=n.get(w);if(w.version>0&&N.__version!==w.version){Ce(N,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let ue={[xi]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[qi]:i.MIRRORED_REPEAT},Re={[un]:i.NEAREST,[Gl]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Me={[om]:i.NEVER,[uf]:i.ALWAYS,[cm]:i.LESS,[lf]:i.LEQUAL,[lm]:i.EQUAL,[hf]:i.GEQUAL,[hm]:i.GREATER,[um]:i.NOTEQUAL};function Fe(w,_){if(_.type===yi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fn||_.magFilter===qa||_.magFilter===Kr||_.magFilter===ai||_.minFilter===fn||_.minFilter===qa||_.minFilter===Kr||_.minFilter===ai)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ue[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ue[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ue[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Re[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Re[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Me[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===un||_.minFilter!==Kr&&_.minFilter!==ai||_.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ze(w,_){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",I),k(_));let ce=_.source,ie=f.get(ce);ie===void 0&&(ie={},f.set(ce,ie));let xe=H(_);if(xe!==w.__cacheKey){ie[xe]===void 0&&(ie[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),ie[xe].usedTimes++;let ve=ie[w.__cacheKey];ve!==void 0&&(ie[w.__cacheKey].usedTimes--,ve.usedTimes===0&&V(_)),w.__cacheKey=xe,w.__webglTexture=ie[xe].texture}return N}function He(w,_,N){return Math.floor(Math.floor(w/N)/_)}function ot(w,_,N,ce){let xe=w.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,ce,_.data);else{xe.sort((L,oe)=>L.start-oe.start);let ve=0;for(let L=1;L<xe.length;L++){let oe=xe[ve],K=xe[L],be=oe.start+oe.count,Ee=He(K.start,_.width,4),Ae=He(oe.start,_.width,4);K.start<=be+1&&Ee===Ae&&He(K.start+K.count-1,_.width,4)===Ee?oe.count=Math.max(oe.count,K.start+K.count-oe.start):(++ve,xe[ve]=K)}xe.length=ve+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let L=0,oe=xe.length;L<oe;L++){let K=xe[L],be=Math.floor(K.start/4),Ee=Math.ceil(K.count/4),Ae=be%_.width,Ve=Math.floor(be/_.width),rt=Ee,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ve,rt,te,N,ce,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ut(w,_,N){let ce=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=i.TEXTURE_3D);let ie=ze(w,_),xe=_.source;t.bindTexture(ce,w.__webglTexture,i.TEXTURE0+N);let ve=n.get(xe);if(xe.version!==ve.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let te=Lt.getPrimaries(Lt.workingColorSpace),Be=_.colorSpace===Ki?null:Lt.getPrimaries(_.colorSpace),lt=_.colorSpace===Ki||te===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=x(_.image,!1,s.maxTextureSize);J=he(_,J);let pe=r.convert(_.format,_.colorSpace),L=r.convert(_.type),oe=T(_.internalFormat,pe,L,_.normalized,_.colorSpace,_.isVideoTexture);Fe(ce,_);let K,be=_.mipmaps,Ee=_.isVideoTexture!==!0,Ae=ve.__version===void 0||ie===!0,Ve=xe.dataReady,rt=E(_,J);if(_.isDepthTexture)oe=b(_.format===js,_.type),Ae&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,oe,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,oe,J.width,J.height,0,pe,L,null));else if(_.isDataTexture)if(be.length>0){Ee&&Ae&&t.texStorage2D(i.TEXTURE_2D,rt,oe,be[0].width,be[0].height);for(let te=0,Be=be.length;te<Be;te++)K=be[te],Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,pe,L,K.data):t.texImage2D(i.TEXTURE_2D,te,oe,K.width,K.height,0,pe,L,K.data);_.generateMipmaps=!1}else Ee?(Ae&&t.texStorage2D(i.TEXTURE_2D,rt,oe,J.width,J.height),Ve&&ot(_,J,pe,L)):t.texImage2D(i.TEXTURE_2D,0,oe,J.width,J.height,0,pe,L,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ee&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,oe,be[0].width,be[0].height,J.depth);for(let te=0,Be=be.length;te<Be;te++)if(K=be[te],_.format!==Pi)if(pe!==null)if(Ee){if(Ve)if(_.layerUpdates.size>0){let lt=yf(K.width,K.height,_.format,_.type);for(let Ie of _.layerUpdates){let dt=K.data.subarray(Ie*lt/K.data.BYTES_PER_ELEMENT,(Ie+1)*lt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ie,K.width,K.height,1,pe,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,K.width,K.height,J.depth,pe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,oe,K.width,K.height,J.depth,0,K.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,K.width,K.height,J.depth,pe,L,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,oe,K.width,K.height,J.depth,0,pe,L,K.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ee&&Ae&&t.texStorage2D(i.TEXTURE_2D,rt,oe,be[0].width,be[0].height);for(let te=0,Be=be.length;te<Be;te++)K=be[te],_.format!==Pi?pe!==null?Ee?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,te,oe,K.width,K.height,0,K.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,pe,L,K.data):t.texImage2D(i.TEXTURE_2D,te,oe,K.width,K.height,0,pe,L,K.data)}else if(_.isDataArrayTexture)if(Ee){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,oe,J.width,J.height,J.depth),Ve)if(_.layerUpdates.size>0){let te=yf(J.width,J.height,_.format,_.type);for(let Be of _.layerUpdates){let lt=J.data.subarray(Be*te/J.data.BYTES_PER_ELEMENT,(Be+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,J.width,J.height,1,pe,L,lt)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,L,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,J.width,J.height,J.depth,0,pe,L,J.data);else if(_.isData3DTexture)Ee?(Ae&&t.texStorage3D(i.TEXTURE_3D,rt,oe,J.width,J.height,J.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,L,J.data)):t.texImage3D(i.TEXTURE_3D,0,oe,J.width,J.height,J.depth,0,pe,L,J.data);else if(_.isFramebufferTexture){if(Ae)if(Ee)t.texStorage2D(i.TEXTURE_2D,rt,oe,J.width,J.height);else{let te=J.width,Be=J.height;for(let lt=0;lt<rt;lt++)t.texImage2D(i.TEXTURE_2D,lt,oe,te,Be,0,pe,L,null),te>>=1,Be>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),J.parentNode!==te){te.appendChild(J),u.add(_),te.onpaint=Be=>{let lt=Be.changedElements;for(let Ie of u)lt.includes(Ie.image)&&(Ie.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let lt=i.RGBA,Ie=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,lt,Ie,dt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ee&&Ae){let te=me(be[0]);t.texStorage2D(i.TEXTURE_2D,rt,oe,te.width,te.height)}for(let te=0,Be=be.length;te<Be;te++)K=be[te],Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe,L,K):t.texImage2D(i.TEXTURE_2D,te,oe,pe,L,K);_.generateMipmaps=!1}else if(Ee){if(Ae){let te=me(J);t.texStorage2D(i.TEXTURE_2D,rt,oe,te.width,te.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,L,J)}else t.texImage2D(i.TEXTURE_2D,0,oe,pe,L,J);S(_)&&_.mipmapsAutoUpdate===!0&&M(ce),ve.__version=xe.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Ce(w,_,N){if(_.image.length!==6)return;let ce=ze(w,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let xe=n.get(ie);if(ie.version!==xe.__version||ce===!0){t.activeTexture(i.TEXTURE0+N);let ve=Lt.getPrimaries(Lt.workingColorSpace),$=_.colorSpace===Ki?null:Lt.getPrimaries(_.colorSpace),J=_.colorSpace===Ki||ve===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,oe=[];for(let Ie=0;Ie<6;Ie++)!pe&&!L?oe[Ie]=x(_.image[Ie],!0,s.maxCubemapSize):oe[Ie]=L?_.image[Ie].image:_.image[Ie],oe[Ie]=he(_,oe[Ie]);let K=oe[0],be=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),Ae=T(_.internalFormat,be,Ee,_.normalized,_.colorSpace),Ve=_.isVideoTexture!==!0,rt=xe.__version===void 0||ce===!0,te=ie.dataReady,Be=E(_,K);Fe(i.TEXTURE_CUBE_MAP,_);let lt;if(_.isDepthTexture){if(Ae=b(_.format===js,_.type),rt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,K.width,K.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,K.width,K.height,0,be,Ee,null)}else if(pe){Ve&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Ae,K.width,K.height);for(let Ie=0;Ie<6;Ie++){lt=oe[Ie].mipmaps;for(let dt=0;dt<lt.length;dt++){let tt=lt[dt];_.format!==Pi?be!==null?Ve?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt,0,0,tt.width,tt.height,be,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt,Ae,tt.width,tt.height,0,tt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt,0,0,tt.width,tt.height,be,Ee,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt,Ae,tt.width,tt.height,0,be,Ee,tt.data)}}}else{if(lt=_.mipmaps,Ve&&rt){lt.length>0&&Be++;let Ie=me(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Ae,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(L){Ve?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,oe[Ie].width,oe[Ie].height,be,Ee,oe[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,oe[Ie].width,oe[Ie].height,0,be,Ee,oe[Ie].data);for(let dt=0;dt<lt.length;dt++){let Kt=lt[dt].image[Ie].image;Ve?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt+1,0,0,Kt.width,Kt.height,be,Ee,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt+1,Ae,Kt.width,Kt.height,0,be,Ee,Kt.data)}}else{Ve?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,be,Ee,oe[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,be,Ee,oe[Ie]);for(let dt=0;dt<lt.length;dt++){let tt=lt[dt];Ve?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt+1,0,0,be,Ee,tt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,dt+1,Ae,be,Ee,tt.image[Ie])}}}S(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xe.__version=ie.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Te(w,_,N,ce,ie,xe){let ve=r.convert(N.format,N.colorSpace),$=r.convert(N.type),J=T(N.internalFormat,ve,$,N.normalized,N.colorSpace),pe=n.get(_),L=n.get(N);if(L.__renderTarget=_,!pe.__hasExternalTextures){let oe=Math.max(1,_.width>>xe),K=Math.max(1,_.height>>xe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,xe,J,oe,K,_.depth,0,ve,$,null):t.texImage2D(ie,xe,J,oe,K,0,ve,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),we(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,L.__webglTexture,0,$e(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,L.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(w,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let ce=_.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,xe=b(_.stencilBuffer,ie),ve=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(_),xe,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(_),xe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,w)}else{let ce=_.textures;for(let ie=0;ie<ce.length;ie++){let xe=ce[ie],ve=r.convert(xe.format,xe.colorSpace),$=r.convert(xe.type),J=T(xe.internalFormat,ve,$,xe.normalized,xe.colorSpace);we(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(_),J,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(w,_,N){let ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(_.depthTexture);ie.__renderTarget=_;let xe=ce?_.depthTexture.image[0]:_.depthTexture.image;(!ie.__webglTexture||xe.width!==_.width||xe.height!==_.height)&&(xe.width=_.width,xe.height=_.height,_.depthTexture.needsUpdate=!0),ce?q(_.depthTexture,0):ae(_.depthTexture,0);let ve=ie.__webglTexture,$=$e(_),J=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,pe=_.depthTexture.format===js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ks)we(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,ve,0);else if(_.depthTexture.format===js)we(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(w){let _=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let ce=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=ce}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let ce=0;ce<6;ce++)qe(_.__webglFramebuffer[ce],w,ce);else w.texture.mipmaps.length>0?qe(_.__webglFramebuffer[0],w,0):qe(_.__webglFramebuffer,w,0);else if(N){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ne(_.__webglDepthbuffer[ce],w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=_.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,xe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ne(_.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(w,_,N){let ce=n.get(w);_!==void 0&&Te(ce.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ke(w)}function vt(w){let _=w.texture,N=n.get(w),ce=n.get(_);w.addEventListener("dispose",U),k(w);let ie=w.textures,xe=w.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=_.version,a.memory.textures++),xe){N.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){N.__webglFramebuffer[$]=[];for(let J=0;J<_.mipmaps.length;J++)N.__webglFramebuffer[$][J]=i.createFramebuffer()}else N.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)N.__webglFramebuffer[$]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ve)for(let $=0,J=ie.length;$<J;$++){let pe=n.get(ie[$]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&we(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let J=ie[$];N.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[$]);let pe=r.convert(J.format,J.colorSpace),L=r.convert(J.type),oe=T(J.internalFormat,pe,L,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),K=$e(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,N.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Te(N.__webglFramebuffer[$][J],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else Te(N.__webglFramebuffer[$],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,J=ie.length;$<J;$++){let pe=ie[$],L=n.get(pe),oe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,L.__webglTexture),Fe(oe,pe),Te(N.__webglFramebuffer,w,pe,i.COLOR_ATTACHMENT0+$,oe,0),S(pe)&&M(oe)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ce.__webglTexture),Fe($,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Te(N.__webglFramebuffer[J],w,_,i.COLOR_ATTACHMENT0,$,J);else Te(N.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,$,0);S(_)?M($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ke(w)}function F(w){let _=w.textures;for(let N=0,ce=_.length;N<ce;N++){let ie=_[N];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let xe=A(w),ve=n.get(ie).__webglTexture;t.bindTexture(xe,ve),M(xe),t.unbindTexture()}}}let mt=[];function Ye(w){if(w.samples>0){if(we(w)===!1){let _=w.textures,N=w.width,ce=w.height,ie=i.COLOR_BUFFER_BIT,xe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(w),$=_.length>1;if($)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let L=n.get(_[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,N,ce,0,0,N,ce,ie,i.NEAREST),c===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&mt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);let L=n.get(_[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function $e(w){return Math.min(s.maxSamples,w.samples)}function we(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ee(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function he(w,_){let N=w.colorSpace,ce=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==ii&&N!==Ki&&(Lt.getTransfer(N)===Yt?(ce!==Pi||ie!==pi)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",N)),_}function me(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=X,this.getTextureUnits=ne,this.setTextureUnits=ye,this.setTexture2D=ae,this.setTexture2DArray=se,this.setTexture3D=le,this.setTextureCube=q,this.rebindTextures=Ke,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=we,this.dispose=j}function c1(i,e){function t(n,s=Ki){let r,a=Lt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===nf)return i.SHORT;if(n===Ja)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===of)return i.RGB;if(n===Pi)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===br)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===tc||n===nc||n===ic||n===sc)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Yl||n===$l||n===Zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===eh||n===th||n===nh||n===ih||n===rc||n===sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===eh)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===th)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nh)return r.COMPRESSED_R11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rc)return r.COMPRESSED_RG11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rh||n===ah||n===oh||n===ch||n===lh||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===vh||n===bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bh)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xh||n===_h||n===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xh)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Sh||n===ac||n===wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:l1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pf=class extends vs{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new If,p={},x=t.getContextAttributes(),S=null,M=null,A=[],T=[],b=new Xe,E=null,k=null,C=new _n;C.viewport=new kt;let I=new _n;I.viewport=new kt;let U=[C,I],G=new kl,P=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=A[H];return ae===void 0&&(ae=new Ia,A[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=A[H];return ae===void 0&&(ae=new Ia,A[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=A[H];return ae===void 0&&(ae=new Ia,A[H]=ae),ae.getHandSpace()};function W(H){let ae=T.indexOf(H.inputSource);if(ae===-1)return;let se=A[ae];se!==void 0&&(se.update(H.inputSource,H.frame,l||a),se.dispatchEvent({type:H.type,data:H.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",de);for(let H=0;H<A.length;H++){let ae=T[H];ae!==null&&(T[H]=null,A[H].disconnect(ae))}P=null,j=null,m.reset();for(let H in p)delete p[H];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),k!==null){let H=k.camera;H.fov=k.fov,H.zoom=k.zoom,H.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",de),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,le=null,q=null;x.depth&&(q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=x.stencil?js:ks,le=x.stencil?jr:cs);let ue={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new $n(d.textureWidth,d.textureHeight,{format:Pi,type:pi,depthTexture:new Hs(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new $n(f.framebufferWidth,f.framebufferHeight,{format:Pi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(H){for(let ae=0;ae<H.removed.length;ae++){let se=H.removed[ae],le=T.indexOf(se);le>=0&&(T[le]=null,A[le].disconnect(se))}for(let ae=0;ae<H.added.length;ae++){let se=H.added[ae],le=T.indexOf(se);if(le===-1){for(let ue=0;ue<A.length;ue++)if(ue>=T.length){T.push(se),le=ue;break}else if(T[ue]===null){T[ue]=se,le=ue;break}if(le===-1)break}let q=A[le];q&&q.connect(se)}}function D(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ae=H.near,se=H.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(se=m.depthFar)),G.near=I.near=C.near=ae,G.far=I.far=C.far=se,(P!==G.near||j!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),P=G.near,j=G.far),G.layers.mask=H.layers.mask|6,C.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;let le=H.parent,q=G.cameras;D(G,le);for(let ue=0;ue<q.length;ue++)D(q[ue],le);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&H.isPerspectiveCamera&&(k={camera:H,fov:H.fov,zoom:H.zoom}),X(H,G,le)};function X(H,ae,se){se===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Dr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(H){return p[H]};let ne=null;function ye(H,ae){if(h=ae.getViewerPose(l||a),g=ae,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let le=!1;se.length!==G.cameras.length&&(G.cameras.length=0,le=!0);for(let Me=0;Me<se.length;Me++){let Fe=se[Me],ze=null;if(f!==null)ze=f.getViewport(Fe);else{let ot=u.getViewSubImage(d,Fe);ze=ot.viewport,Me===0&&(e.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(M))}let He=U[Me];He===void 0&&(He=new _n,He.layers.enable(Me),He.viewport=new kt,U[Me]=He),He.matrix.fromArray(Fe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Fe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ze.x,ze.y,ze.width,ze.height),Me===0&&(G.matrix.copy(He.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),le===!0&&G.cameras.push(He)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Me=u.getDepthInformation(se[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(q&&q.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Me=0;Me<se.length;Me++){let Fe=se[Me].camera;if(Fe){let ze=p[Fe];ze||(ze=new ko,p[Fe]=ze);let He=u.getCameraImage(Fe);ze.sourceTexture=He}}}}for(let se=0;se<A.length;se++){let le=T[se],q=A[se];le!==null&&q!==void 0&&q.update(le,ae,l||a)}ne&&ne(H,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let De=new qm;De.setAnimationLoop(ye),this.setAnimationLoop=function(H){ne=H},this.dispose=function(){}}},u1=new pt,tg=new Mt;tg.set(-1,0,0,0,1,0,0,0,1);function f1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,M=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d1(i,e,t,n){let s={},r={};function a(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(g(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let S=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,b=M.length;T<b;T++){let E=M[T];if(Array.isArray(E))for(let k=0,C=E.length;k<C;k++)h(E[k],T,k,A);else h(E,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,A){if(d(x,S,M,A)===!0){let T=x.__offset,b=x.value;if(Array.isArray(b)){let E=0;for(let k=0;k<b.length;k++){let C=b[k],I=v(C,!0);u(C,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function u(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,A){let T=x.value,b=S+"_"+M;if(Array.isArray(T)){A[b]===void 0&&(A[b]=[]);let E=A[b],k=!1;for(let C=0;C<T.length;C++)f(T[C],E,C)===!0&&(k=!0);return k}return f(T,A,b)}function f(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let A=S[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let S=x.uniforms,M=0,A=16;for(let b=0,E=S.length;b<E;b++){let k=Array.isArray(S[b])?S[b]:[S[b]];for(let C=0,I=k.length;C<I;C++){let U=k[C],G=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(S[b])||Array.isArray(U.value),j=M;for(let V=0,de=G.length;V<de;V++){let D=G[V],X=v(D,P),ne=M%A,ye=ne%X.boundary,De=ne+ye;M+=ye,De!==0&&A-De<X.storage&&(M+=A-De),V===0&&(j=M),M+=X.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((M-j)/Float32Array.BYTES_PER_ELEMENT),U.__offset=j}}let T=M%A;return T>0&&(M+=A-T),x.__size=M,x.__cache={},this}function v(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function m1(){return Ms===null&&(Ms=new bs(p1,16,16,br,Bi),Ms.name="DFG_LUT",Ms.minFilter=fn,Ms.magFilter=fn,Ms.wrapS=Ti,Ms.wrapT=Ti,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var Ih=class{constructor(e={}){let{canvas:t=fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,m=new Set([Kl,Xl,Jl]),p=new Set([pi,cs,Ja,jr,Vl,Wl]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,b=[],E=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,U=null,G=null,P=null,j=null;this._outputColorSpace=en;let W=0,V=0,de=null,D=-1,X=null,ne=new kt,ye=new kt,De=null,H=new et(0),ae=0,se=t.width,le=t.height,q=1,ue=null,Re=null,Me=new kt(0,0,se,le),Fe=new kt(0,0,se,le),ze=!1,He=new mr,ot=new bl,ut=!1,Ce=!1,Te=new pt,Ne=new O,qe=new kt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function vt(){return de===null?q:1}let F=n;function mt(y,z){return t.getContext(y,z)}let Ye,$e,we,ee,he,me,w,_,N,ce,ie,xe,ve,$,J,pe,L,oe,K,be,Ee,Ae,Ve;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),F===null){let z="webgl2";if(F=mt(z,y),F===null)throw mt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(y){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),yt("WebGLRenderer: "+y.message),y}function rt(){Ye=new T_(F),Ye.init(),Ee=new c1(F,Ye),$e=new m_(F,Ye,e,Ee),we=new a1(F,Ye),$e.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),G=F.createFramebuffer(),P=F.createFramebuffer(),j=F.createFramebuffer(),ee=new C_(F),he=new Jy,me=new o1(F,Ye,we,he,$e,Ee,ee),w=new E_(C),_=new Pv(F),Ae=new d_(F,_),N=new A_(F,_,ee,Ae),ce=new P_(F,N,_,Ae,ee),oe=new I_(F,$e,me),J=new g_(he),ie=new qy(C,w,Ye,$e,Ae,J),xe=new f1(C,he),ve=new Ky,$=new e1(Ye),L=new f_(C,w,we,ce,g,c),pe=new r1(C,ce,$e),Ve=new d1(F,ee,$e,we),K=new p_(F,Ye,ee),be=new R_(F,Ye,ee),ee.programs=ie.programs,C.capabilities=$e,C.extensions=Ye,C.properties=he,C.renderLists=ve,C.shadowMap=pe,C.state=we,C.info=ee}v!==pi&&(k=new D_(v,t.width,t.height,o,s,r));let te=new Pf(C,F);this.xr=te,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=Ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(y){y!==void 0&&(q=y,this.setSize(se,le,!1))},this.getSize=function(y){return y.set(se,le)},this.setSize=function(y,z,re=!0){if(te.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}se=y,le=z,t.width=Math.floor(y*q),t.height=Math.floor(z*q),re===!0&&(t.style.width=y+"px",t.style.height=z+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,y,z)},this.getDrawingBufferSize=function(y){return y.set(se*q,le*q).floor()},this.setDrawingBufferSize=function(y,z,re){se=y,le=z,q=re,t.width=Math.floor(y*re),t.height=Math.floor(z*re),this.setViewport(0,0,y,z)},this.setEffects=function(y){if(v===pi){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let z=0;z<y.length;z++)if(y[z].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ne)},this.getViewport=function(y){return y.copy(Me)},this.setViewport=function(y,z,re,Z){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,z,re,Z),we.viewport(ne.copy(Me).multiplyScalar(vt()).round())},this.getScissor=function(y){return y.copy(Fe)},this.setScissor=function(y,z,re,Z){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,z,re,Z),we.scissor(ye.copy(Fe).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){we.setScissorTest(ze=y)},this.setOpaqueSort=function(y){ue=y},this.setTransparentSort=function(y){Re=y},this.getClearColor=function(y){return y.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(y=!0,z=!0,re=!0){let Z=0;if(y){let Y=!1;if(de!==null){let Oe=de.texture.format;Y=m.has(Oe)}if(Y){let Oe=de.texture.type,Ge=p.has(Oe),Le=L.getClearColor(),Ue=L.getClearAlpha(),at=Le.r,bt=Le.g,At=Le.b;Ge?(x[0]=at,x[1]=bt,x[2]=At,x[3]=Ue,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=at,S[1]=bt,S[2]=At,S[3]=Ue,F.clearBufferiv(F.COLOR,0,S))}else Z|=F.COLOR_BUFFER_BIT}z&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),L.dispose(),ve.dispose(),$.dispose(),me.dispose(),he.dispose(),w.dispose(),ce.dispose(),N.dispose(),Ae.dispose(),Ve.dispose(),ie.dispose(),te.dispose(),te.removeEventListener("sessionstart",Dn),te.removeEventListener("sessionend",En),Gt.stop()};function Be(y){y.preventDefault(),Ro("WebGLRenderer: Context Lost."),I=!0}function lt(){Ro("WebGLRenderer: Context Restored."),I=!1;let y=ee.autoReset,z=pe.enabled,re=pe.autoUpdate,Z=pe.needsUpdate,Y=pe.type;rt(),ee.autoReset=y,pe.enabled=z,pe.autoUpdate=re,pe.needsUpdate=Z,pe.type=Y}function Ie(y){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function dt(y){let z=y.target;z.removeEventListener("dispose",dt),tt(z)}function tt(y){Kt(y),he.remove(y)}function Kt(y){let z=he.get(y).programs;z!==void 0&&(z.forEach(function(re){ie.releaseProgram(re)}),y.isShaderMaterial&&ie.releaseShaderCache(y))}this.renderBufferDirect=function(y,z,re,Z,Y,Oe){z===null&&(z=ke);let Ge=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Le=xt(y,z,re,Z,Y);we.setMaterial(Z,Ge);let Ue=re.index,at=1;if(Z.wireframe===!0){if(Ue=N.getWireframeAttribute(re),Ue===void 0)return;at=2}let bt=re.drawRange,At=re.attributes.position,nt=bt.start*at,Rt=(bt.start+bt.count)*at;Oe!==null&&(nt=Math.max(nt,Oe.start*at),Rt=Math.min(Rt,(Oe.start+Oe.count)*at)),Ue!==null?(nt=Math.max(nt,0),Rt=Math.min(Rt,Ue.count)):At!=null&&(nt=Math.max(nt,0),Rt=Math.min(Rt,At.count));let on=Rt-nt;if(on<0||on===1/0)return;Ae.setup(Y,Z,Le,re,Ue);let jt,Vt=K;if(Ue!==null&&(jt=_.get(Ue),Vt=be,Vt.setIndex(jt)),Y.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*vt()),Vt.setMode(F.LINES)):Vt.setMode(F.TRIANGLES);else if(Y.isLine){let ti=Z.linewidth;ti===void 0&&(ti=1),we.setLineWidth(ti*vt()),Y.isLineSegments?Vt.setMode(F.LINES):Y.isLineLoop?Vt.setMode(F.LINE_LOOP):Vt.setMode(F.LINE_STRIP)}else Y.isPoints?Vt.setMode(F.POINTS):Y.isSprite&&Vt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ti=Y._multiDrawStarts,Ze=Y._multiDrawCounts,Rn=Y._multiDrawCount,Nt=Ue?_.get(Ue).bytesPerElement:1,Ni=he.get(Z).currentProgram.getUniforms();for(let cn=0;cn<Rn;cn++)Ni.setValue(F,"_gl_DrawID",cn),Vt.render(ti[cn]/Nt,Ze[cn])}else if(Y.isInstancedMesh)Vt.renderInstances(nt,on,Y.count);else if(re.isInstancedBufferGeometry){let ti=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ze=Math.min(re.instanceCount,ti);Vt.renderInstances(nt,on,Ze)}else Vt.render(nt,on)};function nn(y,z,re,Z){U!==null&&y.isNodeMaterial&&U.setObject(Z,y),ut===!0&&J.setState(y,re,!1),y.transparent===!0&&y.side===Mn&&y.forceSinglePass===!1?(y.side=Nn,y.needsUpdate=!0,Tn(y,z,Z),y.side=Vn,y.needsUpdate=!0,Tn(y,z,Z),y.side=Mn):Tn(y,z,Z)}this.compile=function(y,z,re=null){re===null&&(re=y),U!==null&&U.renderStart(y,z,re),T=$.get(re),T.init(z),E.push(T),re.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),y!==re&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,ut=J.init(this.clippingPlanes,Ce),ut===!0&&J.setGlobalState(this.clippingPlanes,z),U!==null&&pe.render(T.state.shadowsArray,re,z);let Z=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Oe=Y.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){let Le=Oe[Ge];nn(Le,re,z,Y),Z.add(Le)}else nn(Oe,re,z,Y),Z.add(Oe)}),T=E.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(y,z,re=null){let Z=this.compile(y,z,re);return new Promise(Y=>{function Oe(){if(Z.forEach(function(Ge){let Ue=he.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(Ge)}),Z.size===0){Y(y);return}setTimeout(Oe,10)}Ye.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Ln=null;function Fi(y){Ln&&Ln(y)}function Dn(){Gt.stop()}function En(){Gt.start()}let Gt=new qm;Gt.setAnimationLoop(Fi),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(y){Ln=y,te.setAnimationLoop(y),y===null?Gt.stop():Gt.start()},te.addEventListener("sessionstart",Dn),te.addEventListener("sessionend",En),this.render=function(y,z){if(z!==void 0&&z.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(y,z);let re=te.enabled===!0&&te.isPresenting===!0,Z=k!==null&&(de===null||re)&&k.begin(C,de);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(z),z=te.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,z,de),T=$.get(y,E.length),T.init(z),T.state.textureUnits=me.getTextureUnits(),E.push(T),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ot.setFromArrayCamera(z):He.setFromProjectionMatrix(Te,Wi,z.reversedDepth),Ce=this.localClippingEnabled,ut=J.init(this.clippingPlanes,Ce),A=ve.get(y,b.length),A.init(),b.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ge=C.xr.getDepthSensingMesh();Ge!==null&&Xn(Ge,z,-1/0,C.sortObjects)}Xn(y,z,0,C.sortObjects),A.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(ue,Re),Ke=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ke&&L.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ut===!0&&J.beginShadows();let Y=T.state.shadowsArray;if(pe.render(Y,y,z),ut===!0&&J.endShadows(),(Z&&k.hasRenderPass())===!1){let Ge=A.opaque,Le=A.transmissive;if(T.setupLights(),z.isArrayCamera){let Ue=z.cameras;if(Le.length>0)for(let at=0,bt=Ue.length;at<bt;at++){let At=Ue[at];rn(Ge,Le,y,At)}Ke&&L.render(y);for(let at=0,bt=Ue.length;at<bt;at++){let At=Ue[at];As(A,y,At,At.viewport)}}else Le.length>0&&rn(Ge,Le,y,z),Ke&&L.render(y),As(A,y,z)}de!==null&&V===0&&(me.updateMultisampleRenderTarget(de),me.updateRenderTargetMipmap(de)),Z&&k.end(C),y.isScene===!0&&y.onAfterRender(C,y,z),Ae.resetDefaultState(),D=-1,X=null,E.pop(),E.length>0?(T=E[E.length-1],me.setTextureUnits(T.state.textureUnits),ut===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?A=b[b.length-1]:A=null,U!==null&&U.renderEnd()};function Xn(y,z,re,Z){if(y.visible===!1)return;if(y.layers.test(z.layers)){if(y.isGroup)re=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(z);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ge=z.isArrayCamera?ot:He;if(!y.frustumCulled||y.intersectsFrustum(Ge)){Z&&qe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Te);let Le=ce.update(y),Ue=y.material;Ue.visible&&A.push(y,Le,Ue,re,qe.z,null,z)}}else if(y.isMesh||y.isLine||y.isPoints){let Ge=z.isArrayCamera?ot:He;if(!y.frustumCulled||y.intersectsFrustum(Ge)){let Le=ce.update(y),Ue=y.material;if(Z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qe.copy(y.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),qe.copy(Le.boundingSphere.center)),qe.applyMatrix4(y.matrixWorld).applyMatrix4(Te)),Array.isArray(Ue)){let at=Le.groups;for(let bt=0,At=at.length;bt<At;bt++){let nt=at[bt],Rt=Ue[nt.materialIndex];Rt&&Rt.visible&&A.push(y,Le,Rt,re,qe.z,nt,z)}}else Ue.visible&&A.push(y,Le,Ue,re,qe.z,null,z)}}}let Oe=y.children;for(let Ge=0,Le=Oe.length;Ge<Le;Ge++)Xn(Oe[Ge],z,re,Z)}function As(y,z,re,Z){let{opaque:Y,transmissive:Oe,transparent:Ge}=y;T.setupLightsView(re),ut===!0&&J.setGlobalState(C.clippingPlanes,re),Z&&we.viewport(ne.copy(Z)),Y.length>0&&Ut(Y,z,re),Oe.length>0&&Ut(Oe,z,re),Ge.length>0&&Ut(Ge,z,re),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function rn(y,z,re,Z){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let nt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new $n(1,1,{generateMipmaps:!0,type:nt?Bi:pi,minFilter:ai,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Oe=T.state.transmissionRenderTarget[Z.id],Ge=Z.viewport||ne;Oe.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);let Le=C.getRenderTarget(),Ue=C.getActiveCubeFace(),at=C.getActiveMipmapLevel();C.setRenderTarget(Oe),C.getClearColor(H),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),Ke&&L.render(re);let bt=C.toneMapping;C.toneMapping=Xi;let At=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),ut===!0&&J.setGlobalState(C.clippingPlanes,Z),Ut(y,re,Z),me.updateMultisampleRenderTarget(Oe),me.updateRenderTargetMipmap(Oe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Rt=0,on=z.length;Rt<on;Rt++){let jt=z[Rt],{object:Vt,geometry:ti,material:Ze,group:Rn}=jt;if(Ze.side===Mn&&Vt.layers.test(Z.layers)){let Nt=Ze.side;Ze.side=Nn,Ze.needsUpdate=!0,Jt(Vt,re,Z,ti,Ze,Rn),Ze.side=Nt,Ze.needsUpdate=!0,nt=!0}}nt===!0&&(me.updateMultisampleRenderTarget(Oe),me.updateRenderTargetMipmap(Oe))}C.setRenderTarget(Le,Ue,at),C.setClearColor(H,ae),At!==void 0&&(Z.viewport=At),C.toneMapping=bt}function Ut(y,z,re){let Z=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Oe=y.length;Y<Oe;Y++){let Ge=y[Y],{object:Le,geometry:Ue,group:at}=Ge,bt=Ge.material;bt.allowOverride===!0&&Z!==null&&(bt=Z),Le.layers.test(re.layers)&&Jt(Le,z,re,Ue,bt,at)}}function Jt(y,z,re,Z,Y,Oe){U!==null&&Y.isNodeMaterial&&U.setObject(y,Y),y.onBeforeRender(C,z,re,Z,Y,Oe),y.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(C,z,re,Z,y,Oe),Y.transparent===!0&&Y.side===Mn&&Y.forceSinglePass===!1?(Y.side=Nn,Y.needsUpdate=!0,C.renderBufferDirect(re,z,Z,Y,y,Oe),Y.side=Vn,Y.needsUpdate=!0,C.renderBufferDirect(re,z,Z,Y,y,Oe),Y.side=Mn):C.renderBufferDirect(re,z,Z,Y,y,Oe),y.onAfterRender(C,z,re,Z,Y,Oe)}function Bn(y){let z=0;for(let re of y)re.texture!==null&&z++;return z}function Tn(y,z,re){z.isScene!==!0&&(z=ke);let Z=he.get(y),Y=T.state.lights,Oe=T.state.shadowsArray,Ge=Y.state.version,Le=ie.getParameters(y,Y.state,Oe,z,re,T.state.lightProbeGridArray),Ue=ie.getProgramCacheKey(Le),at=Z.programs;Z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let bt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Z.envMap=w.get(y.envMap||Z.environment,bt),Z.envMapRotation=Z.environment!==null&&y.envMap===null?z.environmentRotation:y.envMapRotation,at===void 0&&(y.addEventListener("dispose",dt),at=new Map,Z.programs=at,Z.programVariants=new Map);let At=at.get(Ue);if(At!==void 0){if(Z.currentProgram===At&&Z.lightsStateVersion===Ge)return Hi(y,Le),At}else Le.uniforms=ie.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,re,Le),y.onBeforeCompile(Le,C),At=ie.acquireProgram(Le,Ue),at.set(Ue,At),Z.uniforms=Le.uniforms;let nt=Z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(nt.clippingPlanes=J.uniform),Hi(y,Le),Z.needsLights=bn(y),Z.lightsStateVersion=Ge,Z.needsLights&&(nt.ambientLightColor.value=Y.state.ambient,nt.lightProbe.value=Y.state.probe,nt.sunLights.value=Y.state.sun,nt.sunLightShadows.value=Y.state.sunShadow,nt.directionalLights.value=Y.state.directional,nt.directionalLightShadows.value=Y.state.directionalShadow,nt.spotLights.value=Y.state.spot,nt.spotLightShadows.value=Y.state.spotShadow,nt.rectAreaLights.value=Y.state.rectArea,nt.ltc_1.value=Y.state.rectAreaLTC1,nt.ltc_2.value=Y.state.rectAreaLTC2,nt.pointLights.value=Y.state.point,nt.pointLightShadows.value=Y.state.pointShadow,nt.hemisphereLights.value=Y.state.hemi,nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,nt.sunShadowCascade.value=Y.state.sunShadowCascade,nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,nt.spotLightMatrix.value=Y.state.spotLightMatrix,nt.spotLightMap.value=Y.state.spotLightMap,nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.numLightProbeGrids=Bn(T.state.lightProbeGridArray),Z.currentProgram=At,Z.uniformsList=null,At}function Si(y,z,re,Z,Y){let Oe=he.get(y),Ge=Oe.currentProgram.id+","+Z+","+Y,Le=Oe.programVariants.get(Ge);return Le===void 0?(Le=Tn(y,z,re),Oe.programVariants.set(Ge,Le)):(Oe.currentProgram=Le,Oe.uniformsList=null,Oe.outputColorSpace=Z,Oe.toneMapping=Y),Le}function wi(y){if(y.uniformsList===null){let z=y.currentProgram.getUniforms();y.uniformsList=ja.seqWithValue(z.seq,y.uniforms)}return y.uniformsList}function Hi(y,z){let re=he.get(y);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function xt(y,z,re,Z,Y){z.isScene!==!0&&(z=ke),me.resetTextureUnits();let Oe=z.fog,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Le=de===null?C.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Lt.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,at=w.get(Z.envMap||Ge,Ue),bt=Z.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,At=!!re.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),nt=!!re.morphAttributes.position,Rt=!!re.morphAttributes.normal,on=!!re.morphAttributes.color,jt=Xi;Z.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(jt=C.toneMapping);let Vt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ti=Vt!==void 0?Vt.length:0,Ze=he.get(Z),Rn=T.state.lights;if(ut===!0&&(Ce===!0||y!==X)){let ln=y===X&&Z.id===D;J.setState(Z,y,ln)}let Nt=!1,Ni=!1;Z.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Rn.state.version||Y.isBatchedMesh&&Ze.batching===!1||!Y.isBatchedMesh&&Ze.batching===!0||Y.isBatchedMesh&&Ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ze.instancing===!1||!Y.isInstancedMesh&&Ze.instancing===!0||Y.isSkinnedMesh&&Ze.skinning===!1||!Y.isSkinnedMesh&&Ze.skinning===!0||Y.isInstancedMesh&&Ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ze.instancingMorph===!1&&Y.morphTexture!==null||Ze.envMap!==at||Z.fog===!0&&Ze.fog!==Oe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==J.numPlanes||Ze.numIntersection!==J.numIntersection)||Ze.vertexAlphas!==bt||Ze.vertexTangents!==At||Ze.morphTargets!==nt||Ze.morphNormals!==Rt||Ze.morphColors!==on||Ze.morphTargetsCount!==ti||Ze.numLightProbeGrids!==Bn(T.state.lightProbeGridArray)?Nt=!0:(Ze.outputColorSpace!==Le||Ze.toneMapping!==jt)&&(Ni=!0):(Nt=!0,Ze.__version=Z.version);let cn=Ze.currentProgram;(Nt===!0||Ni===!0)&&(cn=Ni===!0?Si(Z,z,Y,Le,jt):Tn(Z,z,Y),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,cn,Ze));let nr=!1,Qi=!1,fs=!1,Ot=cn.getUniforms(),Fn=Ze.uniforms;if(we.useProgram(cn.program)&&(nr=!0,Qi=!0,fs=!0),Z.id!==D&&(D=Z.id,Qi=!0),nr||X!==y){we.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ot.setValue(F,"projectionMatrix",y.projectionMatrix),Ot.setValue(F,"viewMatrix",y.matrixWorldInverse);let Cn=Ot.map.cameraPosition;Cn!==void 0&&Cn.setValue(F,Ne.setFromMatrixPosition(y.matrixWorld)),$e.logarithmicDepthBuffer&&Ot.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ot.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),X!==y&&(X=y,Qi=!0,fs=!0)}if(Ze.needsLights&&(Rn.state.sunShadowMap.length>0&&Ot.setValue(F,"sunShadowMap",Rn.state.sunShadowMap,me),Rn.state.directionalShadowMap.length>0&&Ot.setValue(F,"directionalShadowMap",Rn.state.directionalShadowMap,me),Rn.state.spotShadowMap.length>0&&Ot.setValue(F,"spotShadowMap",Rn.state.spotShadowMap,me),Rn.state.pointShadowMap.length>0&&Ot.setValue(F,"pointShadowMap",Rn.state.pointShadowMap,me)),Y.isSkinnedMesh){Ot.setOptional(F,Y,"bindMatrix"),Ot.setOptional(F,Y,"bindMatrixInverse");let ln=Y.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ot.setValue(F,"boneTexture",ln.boneTexture,me))}Y.isBatchedMesh&&(Ot.setOptional(F,Y,"batchingTexture"),Ot.setValue(F,"batchingTexture",Y._matricesTexture,me),Ot.setOptional(F,Y,"batchingIdTexture"),Ot.setValue(F,"batchingIdTexture",Y._indirectTexture,me),Ot.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ot.setValue(F,"batchingColorTexture",Y._colorsTexture,me));let ci=re.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&oe.update(Y,re,cn),(Qi||Ze.receiveShadow!==Y.receiveShadow)&&(Ze.receiveShadow=Y.receiveShadow,Ot.setValue(F,"receiveShadow",Y.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Fn.envMapIntensity.value=z.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=m1()),Qi){if(Ot.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&An(Fn,fs),Oe&&Z.fog===!0&&xe.refreshFogUniforms(Fn,Oe),xe.refreshMaterialUniforms(Fn,Z,q,le,T.state.transmissionRenderTarget[y.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let ln=M,Cn=0;for(let $t of T.state.lightProbeGridArray)$t.texture!==null&&(ln.textures[Cn]=$t.texture,ln.min[Cn]=$t.boundingBox.min,ln.max[Cn]=$t.boundingBox.max,ln.resolution[Cn]=$t.resolution,Cn++);for(let $t in ln)ln[$t].length=Cn;Fn.probesSH.value=ln.textures,Fn.probesMin.value=ln.min,Fn.probesMax.value=ln.max,Fn.probesResolution.value=ln.resolution}ja.upload(F,wi(Ze),Fn,me)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ja.upload(F,wi(Ze),Fn,me),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ot.setValue(F,"center",Y.center),Ot.setValue(F,"modelViewMatrix",Y.modelViewMatrix),Ot.setValue(F,"normalMatrix",Y.normalMatrix),Ot.setValue(F,"modelMatrix",Y.matrixWorld),Z.uniformsGroups!==void 0){let ln=Z.uniformsGroups;for(let Cn=0,$t=ln.length;Cn<$t;Cn++){let kn=ln[Cn];Ve.update(kn,cn),Ve.bind(kn,cn)}}return cn}function An(y,z){y.ambientLightColor.needsUpdate=z,y.lightProbe.needsUpdate=z,y.sunLights.needsUpdate=z,y.sunLightShadows.needsUpdate=z,y.directionalLights.needsUpdate=z,y.directionalLightShadows.needsUpdate=z,y.pointLights.needsUpdate=z,y.pointLightShadows.needsUpdate=z,y.spotLights.needsUpdate=z,y.spotLightShadows.needsUpdate=z,y.rectAreaLights.needsUpdate=z,y.hemisphereLights.needsUpdate=z}function bn(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(y,z,re){let Z=he.get(y);Z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),he.get(y.texture).__webglTexture=z,he.get(y.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:re,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,z){let re=he.get(y);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(y,z=0,re=0){de=y,W=z,V=re;let Z=null,Y=!1,Oe=!1;if(y){let Le=he.get(y);if(Le.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(F.FRAMEBUFFER,Le.__webglFramebuffer),ne.copy(y.viewport),ye.copy(y.scissor),De=y.scissorTest,we.viewport(ne),we.scissor(ye),we.setScissorTest(De),D=-1;return}else if(Le.__webglFramebuffer===void 0)me.setupRenderTarget(y);else if(Le.__hasExternalTextures)me.rebindTextures(y,he.get(y.texture).__webglTexture,he.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let bt=y.depthTexture;if(Le.__boundDepthTexture!==bt){if(bt!==null&&he.has(bt)&&(y.width!==bt.image.width||y.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(y)}}let Ue=y.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Oe=!0);let at=he.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(at[z])?Z=at[z][re]:Z=at[z],Y=!0):y.samples>0&&me.useMultisampledRTT(y)===!1?Z=he.get(y).__webglMultisampledFramebuffer:Array.isArray(at)?Z=at[re]:Z=at,ne.copy(y.viewport),ye.copy(y.scissor),De=y.scissorTest}else ne.copy(Me).multiplyScalar(q).floor(),ye.copy(Fe).multiplyScalar(q).floor(),De=ze;if(re!==0&&(Z=G),we.bindFramebuffer(F.FRAMEBUFFER,Z)&&we.drawBuffers(y,Z),we.viewport(ne),we.scissor(ye),we.setScissorTest(De),Y){let Le=he.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Le.__webglTexture,re)}else if(Oe){let Le=z;for(let Ue=0;Ue<y.textures.length;Ue++){let at=he.get(y.textures[Ue]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ue,at.__webglTexture,re,Le)}}else if(y!==null&&re!==0){let Le=he.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Le.__webglTexture,re)}D=-1};function dn(y){let z=he.get(y);return(z.__readFormat!==y.format||z.__readType!==y.type)&&(z.__readFormat=y.format,z.__readType=y.type,z.__formatReadable=$e.textureFormatReadable(y.format),z.__typeReadable=$e.textureTypeReadable(y.type)),z}this.readRenderTargetPixels=function(y,z,re,Z,Y,Oe,Ge,Le=0){if(!(y&&y.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=he.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){we.bindFramebuffer(F.FRAMEBUFFER,Ue);try{let at=y.textures[Le],bt=at.format,At=at.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Le);let nt=dn(at);if(nt.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=y.width-Z&&re>=0&&re<=y.height-Y&&F.readPixels(z,re,Z,Y,Ee.convert(bt),Ee.convert(At),Oe)}finally{let at=de!==null?he.get(de).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(y,z,re,Z,Y,Oe,Ge,Le=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=he.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(z>=0&&z<=y.width-Z&&re>=0&&re<=y.height-Y){we.bindFramebuffer(F.FRAMEBUFFER,Ue);let at=y.textures[Le],bt=at.format,At=at.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Le);let nt=dn(at);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,Oe.byteLength,F.STREAM_READ),F.readPixels(z,re,Z,Y,Ee.convert(bt),Ee.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let on=de!==null?he.get(de).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,on);let jt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pm(F,jt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Oe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Rt),F.deleteSync(jt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,z=null,re=0){let Z=Math.pow(2,-re),Y=Math.floor(y.image.width*Z),Oe=Math.floor(y.image.height*Z),Ge=z!==null?z.x:0,Le=z!==null?z.y:0;me.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,re,0,0,Ge,Le,Y,Oe),we.unbindTexture()},this.copyTextureToTexture=function(y,z,re=null,Z=null,Y=0,Oe=0){let Ge,Le,Ue,at,bt,At,nt,Rt,on,jt=y.isCompressedTexture?y.mipmaps[Oe]:y.image;if(re!==null)Ge=re.max.x-re.min.x,Le=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,at=re.min.x,bt=re.min.y,At=re.isBox3?re.min.z:0;else{let Ot=Math.pow(2,-Y);Ge=Math.floor(jt.width*Ot),Le=Math.floor(jt.height*Ot),y.isDataArrayTexture?Ue=jt.depth:y.isData3DTexture?Ue=Math.floor(jt.depth*Ot):Ue=1,at=0,bt=0,At=0}Z!==null?(nt=Z.x,Rt=Z.y,on=Z.z):(nt=0,Rt=0,on=0);let Vt=Ee.convert(z.format),ti=Ee.convert(z.type),Ze;z.isData3DTexture?(me.setTexture3D(z,0),Ze=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(me.setTexture2DArray(z,0),Ze=F.TEXTURE_2D_ARRAY):(me.setTexture2D(z,0),Ze=F.TEXTURE_2D),we.activeTexture(F.TEXTURE0),we.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),we.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),we.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Rn=we.getParameter(F.UNPACK_ROW_LENGTH),Nt=we.getParameter(F.UNPACK_IMAGE_HEIGHT),Ni=we.getParameter(F.UNPACK_SKIP_PIXELS),cn=we.getParameter(F.UNPACK_SKIP_ROWS),nr=we.getParameter(F.UNPACK_SKIP_IMAGES);we.pixelStorei(F.UNPACK_ROW_LENGTH,jt.width),we.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt.height),we.pixelStorei(F.UNPACK_SKIP_PIXELS,at),we.pixelStorei(F.UNPACK_SKIP_ROWS,bt),we.pixelStorei(F.UNPACK_SKIP_IMAGES,At);let Qi=y.isDataArrayTexture||y.isData3DTexture,fs=z.isDataArrayTexture||z.isData3DTexture;if(y.isDepthTexture){let Ot=he.get(y),Fn=he.get(z),ci=he.get(Ot.__renderTarget),ln=he.get(Fn.__renderTarget);we.bindFramebuffer(F.READ_FRAMEBUFFER,ci.__webglFramebuffer),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Cn=0;Cn<Ue;Cn++)Qi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,he.get(y).__webglTexture,Y,At+Cn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,he.get(z).__webglTexture,Oe,on+Cn)),F.blitFramebuffer(at,bt,at+Ge,bt+Le,nt,Rt,nt+Ge,Rt+Le,F.DEPTH_BUFFER_BIT,F.NEAREST);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||he.has(y)){let Ot=he.get(y),Fn=he.get(z);we.bindFramebuffer(F.READ_FRAMEBUFFER,P),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,j);for(let ci=0;ci<Ue;ci++)Qi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.__webglTexture,Y,At+ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,Y),fs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fn.__webglTexture,Oe,on+ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fn.__webglTexture,Oe),Y!==0?F.blitFramebuffer(at,bt,at+Ge,bt+Le,nt,Rt,nt+Ge,Rt+Le,F.COLOR_BUFFER_BIT,F.NEAREST):fs?F.copyTexSubImage3D(Ze,Oe,nt,Rt,on+ci,at,bt,Ge,Le):F.copyTexSubImage2D(Ze,Oe,nt,Rt,at,bt,Ge,Le);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fs?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Ze,Oe,nt,Rt,on,Ge,Le,Ue,Vt,ti,jt.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Ze,Oe,nt,Rt,on,Ge,Le,Ue,Vt,jt.data):F.texSubImage3D(Ze,Oe,nt,Rt,on,Ge,Le,Ue,Vt,ti,jt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Oe,nt,Rt,Ge,Le,Vt,ti,jt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Oe,nt,Rt,jt.width,jt.height,Vt,jt.data):F.texSubImage2D(F.TEXTURE_2D,Oe,nt,Rt,Ge,Le,Vt,ti,jt);we.pixelStorei(F.UNPACK_ROW_LENGTH,Rn),we.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nt),we.pixelStorei(F.UNPACK_SKIP_PIXELS,Ni),we.pixelStorei(F.UNPACK_SKIP_ROWS,cn),we.pixelStorei(F.UNPACK_SKIP_IMAGES,nr),Oe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Ze),we.unbindTexture()},this.initRenderTarget=function(y){he.get(y).__webglFramebuffer===void 0&&me.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?me.setTextureCube(y,0):y.isData3DTexture?me.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?me.setTexture2DArray(y,0):me.setTexture2D(y,0),we.unbindTexture()},this.resetState=function(){W=0,V=0,de=null,we.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};function Lf(i,e){if(e===cf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ka||e===oc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ka)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ng(i){let e=new Map,t=new Map,n=i.clone();return ig(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ig(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ig(i.children[n],e.children[n],t)}var Dh=class extends _s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Fh(t,Ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fh(t,Ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ks.extractUrlBase(e);a=Ks.resolveURL(l,this.path)}else a=Ks.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ba(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cg){try{a[Ft.KHR_BINARY_GLTF]=new ed(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new od(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ft.KHR_MATERIALS_UNLIT:a[u]=new Of;break;case Ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new td(r,this.dracoLoader);break;case Ft.KHR_TEXTURE_TRANSFORM:a[u]=new nd;break;case Ft.KHR_MESH_QUANTIZATION:a[u]=new id;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function g1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Sn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uf=class{constructor(e){this.parser=e,this.name=Ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new et(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ii);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zo(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $o(h),l.distance=u;break;case"spot":l=new Hr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ws(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Of=class{constructor(){this.name=Ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){let s=[];e.color=new et(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ii),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(r,r)}return Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ii)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,en)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(r[0],r[1],r[2],ii),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_IOR}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(r[0],r[1],r[2],ii),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,en)),Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=Ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Sn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Sn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=Ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},$f=class{constructor(e){this.parser=e,this.name=Ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zf=class{constructor(e){this.parser=e,this.name=Ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Fh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Qf=class{constructor(e){this.name=Ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ji.TRIANGLES&&l.mode!==ji.TRIANGLE_STRIP&&l.mode!==ji.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let v=new pt,m=new O,p=new _i,x=new O(1,1,1),S=new Fr(g.geometry,g.material,d);for(let A=0;A<d;A++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,A),c.SCALE&&x.fromBufferAttribute(c.SCALE,A),S.setMatrixAt(A,v.compose(m,p,x));let M=null;for(let A in c)if(A==="_COLOR_0"){let T=c[A];S.instanceColor=new di(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let b=S.geometry;M=new Ht,M.name=b.name;for(let E in b.attributes)M.setAttribute(E,b.attributes[E]);for(let E in b.morphAttributes)M.morphAttributes[E]=b.morphAttributes[E];b.index!==null&&M.setIndex(b.index),M.morphTargetsRelative=b.morphTargetsRelative;for(let E of b.groups)M.addGroup(E.start,E.count,E.materialIndex);b.boundingBox!==null&&(M.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(M.boundingSphere=b.boundingSphere.clone()),M.drawRange.start=b.drawRange.start,M.drawRange.count=b.drawRange.count,M.userData=Object.assign({},b.userData),S.geometry=M}let T=c[A];M.setAttribute(A,new di(T.array,T.itemSize,T.normalized))}mn.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},cg="glTF",dc=12,sg={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=Ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-dc,r=new DataView(e,dc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===sg.JSON){let l=new Uint8Array(e,dc+a,o);this.content=n.decode(l)}else if(c===sg.BIN){let l=dc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=rd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=rd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Za[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},o,l,ii,d)})})}},nd=class{constructor(){this.name=Ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},id=class{constructor(){this.name=Ft.KHR_MESH_QUANTIZATION}},Nh=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,x=1-m,S=p-d+u;for(let M=0;M!==o;M++){let A=a[v+M+o],T=a[v+M+c]*h,b=a[g+M+o],E=a[g+M]*h;r[M]=x*A+S*T+m*b+p*E}return r}},v1=new _i,sd=class extends Nh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return v1.fromArray(r).normalize().toArray(r),r}},ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Za={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rg={9728:un,9729:fn,9984:Gl,9985:qa,9986:Kr,9987:ai},ag={33071:Ti,33648:qi,10497:xi},Df={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_r={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b1={CUBICSPLINE:void 0,LINEAR:Lr,STEP:Pr},Ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ci({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),i.DefaultMaterial}function $r(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ws(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function y1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M1(i){let e,t=i.extensions&&i.extensions[Ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nf(t.attributes):e=i.indices+":"+Nf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Nf(i.targets[n]);return e}function Nf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ad(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w1=new pt,od=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new g1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ba(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $r(r,o,s),ws(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ks.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Df[s.type],o=Za[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Df[s.type],l=Za[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(x);S||(v=new l(o,p*f,s.count*f/h),S=new Pa(v,f/h),t.cache.add(x,S)),m=new La(S,c,d%f/h,g)}else o===null?v=new l(s.count*c):v=new l(o,d,s.count*c),m=new Tt(v,c,g);if(s.sparse!==void 0){let p=Df.SCALAR,x=Za[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(a[1],S,s.sparse.count*p),T=new l(a[2],M,s.sparse.count*c);o!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,E=A.length;b<E;b++){let k=A[b];if(m.setX(k,T[b*c]),c>=2&&m.setY(k,T[b*c+1]),c>=3&&m.setZ(k,T[b*c+2]),c>=4&&m.setW(k,T[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=rg[d.magFilter]||fn,h.minFilter=rg[d.minFilter]||ai,h.wrapS=ag[d.wrapS]||xi,h.wrapT=ag[d.wrapT]||xi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new In(m);p.needsUpdate=!0,f(p)}),t.load(Ks.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),ws(d,a),d.userData.mimeType=a.mimeType||S1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Na,Ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fa,Ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ci}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ft.KHR_MATERIALS_UNLIT]){let u=s[Ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new et(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ii),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,en)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Mn);let h=r.alphaMode||Ff.OPAQUE;if(h===Ff.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ff.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Pn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Pn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Pn){let u=r.emissiveFactor;o.emissive=new et().setRGB(u[0],u[1],u[2],ii)}return r.emissiveTexture!==void 0&&a!==Pn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ws(u,r),t.associations.set(u,{materials:e}),r.extensions&&$r(s,u,r),u})}createUniqueName(e){let t=an.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return og(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=M1(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ft.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=og(new Ht,l,t),l.mode===ji.TRIANGLE_STRIP?d=d.then(f=>Lf(f,oc)):l.mode===ji.TRIANGLE_FAN&&(d=d.then(f=>Lf(f,Ka))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?x1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,x=l[f];if(m.mode===ji.TRIANGLES||m.mode===ji.TRIANGLE_STRIP||m.mode===ji.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&M?new Lo(v,x):new ht(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ji.LINES)p=new Fo(v,x);else if(m.mode===ji.LINE_STRIP)p=new Nr(v,x);else if(m.mode===ji.LINE_LOOP)p=new No(v,x);else if(m.mode===ji.POINTS)p=new Uo(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&y1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ws(p,r),m.extensions&&$r(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&$r(s,u[0],r),u[0];let d=new qt;r.extensions&&$r(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(Ah.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Xs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ws(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new pt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Do(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let S=0,M=d.length;S<M;S++){let A=d[S],T=f[S],b=g[S],E=v[S],k=m[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,T,b,E,k);if(C)for(let I=0;I<C.length;I++)p.push(C[I])}let x=new Ko(r,void 0,p);return ws(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,w1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new O().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Da:l.length>1?h=new qt:l.length===1?h=l[0]:h=new mn,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ws(h,r),r.extensions&&$r(n,h,r),r.matrix!==void 0){let u=new pt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),ws(r,n),n.extensions&&$r(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(ng(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Ri||d instanceof In)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}_r[r.path]===_r.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(_r[r.path]){case _r.weights:h=Ws;break;case _r.rotation:h=qs;break;case _r.translation:case _r.scale:h=gr;break;default:n.itemSize===1?h=Ws:h=gr;break}let u=s.interpolation!==void 0?b1[s.interpolation]:Lr,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let v=new h(c[f]+"."+_r[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ad(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qs?sd:Nh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E1(i,e,t){let n=e.attributes,s=new ri;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=ad(Za[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=ad(Za[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Ai;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function og(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=rd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Lt.workingColorSpace!==ii&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Lt.workingColorSpace}" not supported.`),ws(i,e),E1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_1(i,e.targets,t):i})}var lg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),S=0;S<p.length;++S){var M=p.charCodeAt(S);x[S]=M>96?M-97:M>64?M-39:M+4}for(var A=0,S=0;S<p.length;++S)x[A++]=x[S]<60?n[x[S]]:(x[S]-60)*64+x[++S];return x.buffer.slice(0,A)}function c(p,x,S,M,A,T,b){var E=p.exports.sbrk,k=M+3&-4,C=E(k*A),I=E(T.length),U=new Uint8Array(p.exports.memory.buffer);U.set(T,I);var G=x(C,M,A,I,T.length);if(G==0&&b&&b(C,k,A),S.set(U.subarray(C,C+M*A)),E(C-E(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(S){var M=S.data;x.pending-=M.count,x.requests[M.id][M.action](M.value),delete x.requests[M.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([x],{type:"text/javascript"}),M=URL.createObjectURL(S),A=u.length;A<p;++A)u[A]=f(M);for(var A=p;A<u.length;++A)u[A].object.postMessage({});u.length=p,URL.revokeObjectURL(M)}function v(p,x,S,M,A){for(var T=u[0],b=1;b<u.length;++b)u[b].pending<T.pending&&(T=u[b]);return new Promise(function(E,k){var C=new Uint8Array(S),I=++d;T.pending+=p,T.requests[I]={resolve:E,reject:k},T.object.postMessage({id:I,count:p,size:x,source:C,mode:M,filter:A},[C.buffer])})}function m(p){var x=p.data;self.ready.then(function(S){if(!x.id)return self.close();try{var M=new Uint8Array(x.count*x.size);c(S,S.exports[x.mode],M,x.count,x.size,x.source,S.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:M},[M.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,S,M,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,S,M,r.exports[l[A]])},decodeIndexBuffer:function(p,x,S,M){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,S,M)},decodeIndexSequence:function(p,x,S,M){c(r,r.exports.meshopt_decodeIndexSequence,p,x,S,M)},decodeGltfBuffer:function(p,x,S,M,A,T){c(r,r.exports[h[A]],p,x,S,M,r.exports[l[T]])},decodeGltfBufferAsync:function(p,x,S,M,A){return u.length>0?v(p,x,S,h[M],l[A]):a.then(function(){var T=new Uint8Array(p*x);return c(r,r.exports[h[M]],T,p,x,S,r.exports[l[A]]),T})}}})();var pc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Es=(i,e,t)=>i+(e-i)*t,ei=(i,e,t)=>{let n=pc((t-i)/(e-i));return n*n*n*(n*(n*6-15)+10)},T1=(i,e,t)=>Math.exp(Es(Math.log(i),Math.log(e),t)),hg=[-13.4,-12.1,-10.9,-9.5,-8.3,-6.9,-5.7,-4.7,-3.6,-2.5,-1.5],ug=[-1.7,-1.52,-1.33,-1.3,-.96,-.92,-.74,-.91,-.52,-.37,-.1],fg=Array.from({length:11},(i,e)=>[.603*Math.cos(e/11*2*Math.PI),-.945+.0052*e,.603*Math.sin(e/11*2*Math.PI),e/11*2*Math.PI]),A1={lens0:["g1",-1.56],lens1:["g3",-1.3],lens2:["g6",-.74],lens3:["g9",-.38]},cd=2,dg={chrome:[.62,.61,.59,.27,1,.05],black:[.018,.018,.02,.36,0,.06,.25],anod:[.03,.03,.034,.3,.6,0,0,.55],alu:[.56,.57,.6,.24,1,0,0,.65],brass:[.78,.53,.22,.22,1,0,0,.55],gold:[.95,.66,.27,.2,1],rubber:[.014,.014,.015,.62,0,.16],leather:[.016,.015,.015,.5,0,-1],inner:[.006,.006,.007,.75,0],steel:[.42,.43,.45,.3,1,0,0,.7],red:[.3,.008,.012,.35,0,0,.3],white:[.75,.74,.7,.5,0],amber:[.9,.38,.04,.5,0],blade:[.2,.205,.22,.3,.95],screw:[.5,.5,.5,.25,1],pane:[.01,.012,.03,.05,0,0,1]};wt.tonemapping_pars_fragment=wt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { color=max(color*toneMappingExposure,0.); return mix(color,.6+.4*(1.-exp(-(color-.6)/.4)),step(.6,color)); }");function pg(i,e,t,n){let s=new si,r=new _n(30,1,.02,200);r.rotation.x=Math.PI/2;let a=new si,o=(D,X,ne,ye,De=[0,-5,0])=>{let H=new ht(new gn(1,1),new tn({side:Mn,uniforms:{c:{value:new O(...ne).multiplyScalar(ye)}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;void main(){vec2 e=1.-smoothstep(.12,.5,abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}"}));H.position.set(...D),H.up.set(0,0,1),H.scale.set(...X,1),H.lookAt(...De),a.add(H)};o([-2,-9,17],[30,16],[1,.95,.88],9),o([-20,-10,4],[9,26],[1,.28,.5],11),o([21,-7,3],[8,26],[.3,.52,1],13),o([6,-36,14],[26,7],[1,.93,.85],11),o([-16,-34,-2],[6,22],[1,.82,.7],6),o([0,-12,-16],[26,8],[.45,.5,.9],1.6);let c=new xr(i),l=i.toneMapping;i.toneMapping=Xi,s.environment=c.fromScene(a,0,.1,200,{size:256,position:new O(0,-4,0)}).texture,i.toneMapping=l,c.dispose();let h={value:new pt},u={value:new Mt};t.wrapS=t.wrapT=xi;let d=D=>{let[X,ne,ye,De,H,ae=0,se=0,le=0]=dg[D]||dg.black,q=new Qn({roughness:De,metalness:H,clearcoat:se,clearcoatRoughness:.12,vertexColors:!0,side:D==="blade"?Mn:Vn});return q.color.setRGB(X,ne,ye,ii),le&&(q.anisotropy=le),q.onBeforeCompile=ue=>{ue.uniforms.grain={value:t},ue.uniforms.iC=h,ue.uniforms.uR=u,ue.vertexShader=ue.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;uniform mat4 iC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{mat4 oM=iC*modelMatrix;oP=(oM*vec4(position,1.)).xyz-vec3(0.,oM[3].y,0.);oN=normal;}`);let Re=ue.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;uniform sampler2D grain;uniform mat3 uR;
        vec3 tri(float k){vec3 w=pow(abs(oN),vec3(6.));w/=w.x+w.y+w.z;vec3 q=oP*k;return texture2D(grain,q.yz).rgb*w.x+texture2D(grain,q.xz).rgb*w.y+texture2D(grain,q.xy).rgb*w.z;}`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=.88+.24*tri(.21).z;`).replace("#include <normal_fragment_maps>",ae?`#include <normal_fragment_maps>
{vec3 g=tri(${ae<0?"1.25":"5.3"})*2.-1.;vec3 d=${ae<0?"vec3(g.x,g.y,g.x*.6)*.40":`vec3(g.z,-g.z,g.z)*${ae.toFixed(3)}`};normal=normalize(normal+(viewMatrix*vec4(uR*(d-oN*dot(d,oN)),0.)).xyz);}`:"#include <normal_fragment_maps>").replace("#include <lights_fragment_begin>",`${le?`{vec3 q=normalize(vec3(oP.x,0.,oP.z)+1e-5);if(abs(oN.y)<.7)q=vec3(0.,1.,0.);vec3 T=(viewMatrix*vec4(uR*q,0.)).xyz;T=normalize(T-normal*dot(T,normal));material.anisotropyT=T;material.anisotropyB=normalize(cross(normal,T));material.anisotropy=${le.toFixed(2)};material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));}`:""}
#include <lights_fragment_begin>`).replace("#include <aomap_fragment>",`{float ao=max(.10,vColor.r),nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.indirectDiffuse*=ao;float so=saturate(pow(nv+ao,exp2(-12.*material.roughness-1.))-1.+ao);so=mix(so,ao*ao,.55);reflectedLight.indirectSpecular*=so;
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=so;
#endif
}`);ue.fragmentShader=Re},q.customProgramCacheKey=()=>D,q},f=new qt,g=new qt;s.add(f),f.add(g);let v={},m={},p=D=>m[D]||(g.add(m[D]=new qt),m[D]),x=[],S=[],M=[];e.scene.updateMatrixWorld(!0),e.scene.traverse(D=>{D.isMesh&&M.push(D)});for(let D of M){let X=D.name,ne=D;for(;!/[|]/.test(ne.userData.name||ne.name)&&ne.parent&&ne.parent!==e.scene;)ne=ne.parent;X=ne.userData.name||ne.name;let ye=D.matrixWorld.clone(),[De,H]=X.split("|");if(!H){let ae=X.match(/^(g\d+|b[a-z]+|blade\d+|lens\d)(chrome|black|anod|alu|brass|gold|rubber|leather|inner|steel|red|white|amber|blade|screw|pane|glass)/);[De,H]=ae?[ae[1],ae[2]]:["body","black"]}if(D.removeFromParent(),ye.decompose(D.position,D.quaternion,D.scale),H==="glass"){let[ae,se]=A1[De],le={lens0:[1.33,410],lens1:[1.33,340],lens2:[1.36,470],lens3:[1.33,380]}[De],q=new Qn({envMap:s.environment,color:0,roughness:.02,metalness:0,ior:1.52,iridescence:1,iridescenceIOR:le[0],iridescenceThicknessMinimum:le[1],iridescenceThicknessMaximum:le[1],transparent:!0,blending:Wr,depthWrite:!1,side:Mn,vertexColors:!1});q.defines={...q.defines},D.material=q,D.renderOrder=5,p(ae).add(D),x.push({o:D,par:ae,y:se,m:q})}else if(H==="blade"){let ae=+De.slice(5),se=new qt;se.position.set(...fg[ae].slice(0,3)),se.add(D),D.material=v.blade||=d("blade"),p("g5").add(se),S.push([se,fg[ae][3]])}else D.material=v[H]||=d(H),p(De).add(D)}let A={open:{value:0}},T=new ht(new gn(160,160),new tn({transparent:!0,toneMapped:!1,side:Mn,uniforms:A,vertexShader:"varying vec2 v;void main(){v=vec2(position.x,position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float open;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float r=length(v),k=1.-smoothstep(0.,1.,r/12.);vec3 c=mix(vec3(.030,.029,.036),vec3(.118,.113,.140),k);float a=mix(1.,smoothstep(.97,1.0,r),open);gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,a);}"}));T.rotation.x=Math.PI/2,T.position.y=cd,T.renderOrder=-2,s.add(T);let b=.672,E=-1.535,k={t:{value:n},s:{value:new Xe(1,1)},vg:{value:1},al:{value:1}},C=new ht(new zo(b,128),new tn({transparent:!0,toneMapped:!1,uniforms:k,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec2 s;uniform float vg,al;void main(){vec2 u=v*s+.5;u=1.-abs(1.-mod(vec2(u.x,1.-u.y),2.));vec3 c=pow(texture2D(t,u).rgb,vec3(2.2))*mix(1.,vg,smoothstep(${(b*.72).toFixed(4)},${b},length(v)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),al);}`}));C.rotation.x=Math.PI/2,C.position.y=E,C.renderOrder=1,p("g1").add(C);let I={},U=1,G=!1,P=D=>{U=D,G=D<1;let X=G?46:34,ne=Math.tan(X*Math.PI/360),ye=b/Math.hypot(1,D);I.F0=X,I.d0=ye/ne*.985,I.ph=2*ye*Math.max(1,D/1.5)*.985},j=(D,X=.16)=>{D=pc(D);let ne=1-X;return(D<X?D*D/(2*X):D<1-X?D-X/2:ne-(1-D)*(1-D)/(2*X))/ne},W=D=>2*Math.PI*j((D-.14)/.6),V=D=>{let X=ei(.17,.36,D)*(1-ei(.52,.72,D)),ne=pc((D-.73)/.27),ye=G?.52:1,De=.42*ei(.74,.9,D);for(let F=0;F<11;F++)p("g"+F).position.y=(hg[F]-ug[F])*(ye*ei(.17+.006*F,.31+.005*F,D)*(1-ei(.52+.005*(10-F),.67+.005*(10-F),D))+De);p("btop").position.z=.54*X,p("bknob").position.z=1*X,p("bbase").position.z=-.62*X,p("bback").position.y=1.02*ye*X,m.bback&&(m.bback.position.z=0);let H=Es(-.55,-6.1*ye,X),ae=W(D);f.position.set(0,H,0),f.rotation.z=ae,g.position.set(0,-H,0),f.updateMatrixWorld(!0),h.value.copy(g.matrixWorld).invert(),u.value.setFromMatrix4(g.matrixWorld);let se=G?11.5:5.6,le=ei(0,.15,D),q=ei(.12,.26,D),ue=new O(0,E-T1(I.d0,se,le),0),Re=G?[0,-21,3.2]:[0,-11.2,1.7],Me=G?[0,-37,9]:[0,-29.5,6.4],Fe=G?35:26.5,ze=Es(I.F0,Fe,q),He=Es(0,H,q),ot=[0,1,2].map(F=>Es(Re[F],Me[F],X));if(ue.lerp(new O(...ot),q),ne>0){let F=ei(0,.5,ne),mt=(ne<.2?ne*ne/.4:ne-.1)/.9;ue.set(0,Es(ot[1],cd+.1,mt),ot[2]*(1-F)),ze=Es(Fe,G?74:52,ei(.15,.8,ne))}let ut=q*(1-ei(0,.5,ne)),Ce=Math.tan(ze*Math.PI/360),Te=Math.max(.6,He-ue.y),Ne=0,qe=-ue.z/Te/(2*Ce)+(G?.05:.03)*ut;T.position.y=cd+7*X;let ke=9;for(let F of[...hg.map((mt,Ye)=>ug[Ye]-.15+m["g"+Ye].position.y),-.4])F+.5>ue.y&&(ke=Math.min(ke,Math.max(0,F-ue.y)));ke=ne>0||D<.14?pc(ke*.5,.012,6):1.2,r.position.copy(ue),r.fov=ze,r.aspect=U,r.near=ke,r.far=Math.max(60,ke*400),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=2*Ne/U,r.projectionMatrix.elements[9]=2*qe,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld();let Ke=.545*ei(.19,.33,D)*(1-ei(.8,.89,D));for(let[F,mt]of S)F.rotation.set(.012*Math.cos(mt),-mt-Ke,.012*Math.sin(mt));x.forEach((F,mt)=>{let Ye=F.y+m[F.par].position.y-ue.y,$e=ne>0?pc((Ye-.15)/1.5):1;(mt===0||F.o.parent===m.g1)&&($e=Math.min($e,Es(0,.07,ei(.04,.15,D))+.93*ei(.18,.3,D))),F.m.envMapIntensity=$e*1.1,F.o.visible=$e>.002}),k.al.value=1-ei(.17,.27,D),k.vg.value=Es(1,.1,ei(0,.1,D)),C.visible=D<.28;let vt=Es(I.ph,Math.max(I.ph,2*b*1.03),ei(0,.13,D));k.s.value.set(1/(vt*1.5),1/vt),A.open.value=ei(.8,.92,D)};return s.environmentIntensity=1,P(1.7),{sc:s,cam:r,size:P,pose:V,copy:()=>(V(.73),[g.clone(!0),h,u]),G:m,angle:W,open:()=>A.open.value}}var Zr=[{c:"Japan",t:"Torii Gate, Hakone",f:"Japan/IMG_0393",w:480,h:320},{c:"Japan",t:"Skytree & Sakura",f:"Japan/IMG_0496",w:480,h:320},{c:"Japan",t:"Canal Boat, Kyoto",f:"Japan/IMG_0544",w:480,h:720},{c:"Japan",t:"Osaka Castle",f:"Japan/IMG_0590",w:480,h:720},{c:"Japan",t:"Great Buddha, Kamakura",f:"Japan/IMG_0893",w:480,h:720},{c:"Japan",t:"Cherry Blossom Crossing",f:"Japan/IMG_1282",w:480,h:720},{c:"Japan",t:"Wedded Rocks, Ise",f:"Japan/IMG_2564",w:480,h:320},{c:"Japan",t:"Sakura Canal",f:"Japan/IMG_8970",w:480,h:300},{c:"Japan",t:"Daruma Dolls",f:"Japan/_MG_5886",w:480,h:720},{c:"China",t:"Golden Campfire",f:"China/DSCF6798",w:480,h:720},{c:"China",t:"Night Market Dumplings",f:"China/DSCF7118",w:480,h:720},{c:"China",t:"Hexagon Window",f:"China/DSCF8199",w:480,h:720},{c:"China",t:"Redhead Duck",f:"China/DSCF8409",w:480,h:720},{c:"China",t:"Garden Pavilion",f:"China/DSCF8511",w:480,h:691},{c:"China",t:"Old City, Shanghai",f:"China/IMG_3029",w:480,h:320},{c:"China",t:"Canal, Suzhou",f:"China/IMG_3181",w:480,h:320},{c:"China",t:"Shanghai Night",f:"China/IMG_7694",w:480,h:640},{c:"China",t:"Temple Incense",f:"China/IMG_9089",w:480,h:720},{c:"Japan",t:"Dotonbori, Osaka",f:"Japan/IMG_5583",w:480,h:320},{c:"Japan",t:"Rickshaw, Kyoto",f:"Japan/IMG_5305 2",w:480,h:715},{c:"Japan",t:"Kanoko Train",f:"Japan/IMG_5768 3",w:480,h:720},{c:"Japan",t:"Tsutenkaku, Osaka",f:"Japan/IMG_5931",w:480,h:720},{c:"Japan",t:"Neon Alley, Tsuruhashi",f:"Japan/IMG_5936",w:480,h:720},{c:"Japan",t:"Sakura After Dark",f:"Japan/IMG_6090",w:480,h:320},{c:"Japan",t:"Night Traffic",f:"Japan/IMG_6143",w:480,h:720},{c:"Japan",t:"Shibuya Crossing",f:"Japan/IMG_6229 2",w:480,h:720},{c:"Japan",t:"Late Night Corner",f:"Japan/IMG_6785",w:480,h:720},{c:"Japan",t:"Street Karts, Tokyo",f:"Japan/IMG_6819 2",w:480,h:720},{c:"China",t:"Night Market Vendor",f:"China/DSCF7231",w:480,h:720},{c:"China",t:"West Lake, Hangzhou",f:"China/IMG_3244",w:480,h:320},{c:"Malaysia",t:"Steel Arch Bridge",f:"Malaysia/DSCF1058",w:480,h:720},{c:"Malaysia",t:"KL Skyline",f:"Malaysia/DSCF1078",w:480,h:720},{c:"Singapore",t:"Tropical Garden",f:"Singapore/IMG_6462",w:480,h:640},{f:"Japan/IMG_5777",t:"Candy Shop Caf\xE9, Osaka",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5802",t:"Dotonbori Gate, Osaka",c:"Japan",w:1920,h:2560},{f:"Japan/_U5A5558",t:"Namba Yasaka Shrine, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5559",t:"Lion Head Stage, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5565",t:"Lion Head, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/IMG_7290",t:"Unit-01, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5994",t:"Unit-01 in Red Light, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5998",t:"Unit-01 Close Up, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_6389",t:"Framed Cel, Hirakata",c:"Japan",w:1920,h:1440},{f:"Japan/IMG_6390",t:"Exhibition Wall, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_6391",t:"Evangelion Exhibition, Hirakata",c:"Japan",w:1920,h:1440},{f:"Japan/_U5A5591",t:"Sandbar View, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5601",t:"Sandbar and Town, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5652",t:"Ferris Wheel, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5671",t:"Pine Sandbar, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5846",t:"Shop at Dusk, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5862",t:"Alone at Dusk, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5922",t:"Cable Car Line, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5923",t:"Under the Clouds, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A6006",t:"Coffee with a View, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6049",t:"Walking the Beach, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6111",t:"Winter Beach, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6154",t:"Stone Seat, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_0358",t:"Torii by the Water, Miyazu",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A6191",t:"Facing the Torii, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/DSCF9690",t:"Lantern by the Sea, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_6101",t:"Ine Bay, Ine",c:"Japan",w:1920,h:1440},{f:"Japan/_U5A6285",t:"Boathouses, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6288",t:"Row of Boathouses, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6297",t:"Last Light on the Bay, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6370",t:"Village on the Water, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6414",t:"Boathouse Caf\xE9, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_0544 2",t:"Rough Sea, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6449",t:"Cliffs, Ine",c:"Japan",w:1920,h:2880},{f:"Japan/IMG_6265",t:"Caf\xE9 Counter, Toyooka",c:"Japan",w:1920,h:2560},{f:"Japan/_U5A6727",t:"Castle in the Clouds, Asago",c:"Japan",w:1920,h:2880},{f:"Hong Kong/_U5A9384",t:"Skyline from the Peak, Hong Kong",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9469",t:"Lion Pavilion, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9489",t:"Peak Tram, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_4973",t:"South Side, Hong Kong",c:"Hong Kong",w:1920,h:1440},{f:"Hong Kong/_U5A9537",t:"Road Through the Trees, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9619",t:"Tram on the Curve, Central",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9674",t:"Red Ferry, Victoria Harbour",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9676",t:"Kowloon Skyline, Hong Kong",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9712",t:"Harbour Railing, Sai Ying Pun",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9817",t:"Red Light, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9879",t:"Street from Above, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9921",t:"Minibus Queue, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9924",t:"Red Minibuses, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9954",t:"Night Market, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_1126",t:"Peak Tram Postcard, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_1127",t:"Harbour in Four, Hong Kong",c:"Hong Kong",w:1920,h:2400},{f:"China/_U5A9977",t:"Stacked Curves, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A9994",t:"White Pebbles, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0013",t:"Window in the Curve, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0085",t:"Winding Path, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0119",t:"Tunnel Light, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0134",t:"Man at the Window, Shenzhen",c:"China",w:1920,h:1280},{f:"China/_U5A0201",t:"Oval Windows, Shenzhen",c:"China",w:1920,h:2880},{f:"Korea/IMG_6327",t:"Stone Coffee Bar, Jeju",c:"Korea",w:1920,h:2560},{f:"Korea/IMG_6333",t:"Coffee Counter, Jeju",c:"Korea",w:1920,h:2560},{c:"Japan",t:"Japan",f:"Japan/DSC_0516",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_0546",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_0597",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_0911",w:480,h:360},{c:"Japan",t:"Japan",f:"Japan/IMG_1324",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_1338",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_1913",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2010",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2218 2",w:480,h:640},{c:"Japan",t:"Japan",f:"Japan/IMG_2253",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2269",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2341",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2557",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2558",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2571",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5317",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5336 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5365",w:480,h:654},{c:"Japan",t:"Japan",f:"Japan/IMG_5385 2",w:480,h:714},{c:"Japan",t:"Japan",f:"Japan/IMG_5708 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5804 3",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_5876 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5953",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5959",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6130 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6248 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6838 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6845 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6862 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6969 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/_MG_4298 3",w:480,h:720},{c:"China",t:"China",f:"China/DSCF7305",w:480,h:320},{c:"China",t:"China",f:"China/DSCF8280",w:480,h:720},{c:"China",t:"China",f:"China/DSCF8518",w:480,h:720},{c:"China",t:"China",f:"China/DSCF8952",w:480,h:720},{c:"China",t:"China",f:"China/IMG_2960",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3228",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3246",w:480,h:720},{c:"China",t:"China",f:"China/IMG_3297",w:480,h:720},{c:"China",t:"China",f:"China/IMG_3331",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3335",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3336",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3338",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3342",w:480,h:319},{c:"China",t:"China",f:"China/IMG_6010",w:480,h:320},{c:"China",t:"China",f:"China/IMG_6956",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7111",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7145",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7212",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7705",w:480,h:341},{c:"China",t:"China",f:"China/IMG_8614",w:480,h:720},{c:"China",t:"China",f:"China/IMG_8660",w:480,h:568},{c:"China",t:"China",f:"China/IMG_8661",w:480,h:320},{c:"China",t:"China",f:"China/IMG_8662",w:480,h:320},{c:"China",t:"China",f:"China/IMG_9090",w:480,h:720},{c:"China",t:"China",f:"China/IMG_9091",w:480,h:720},{c:"Malaysia",t:"Malaysia",f:"Malaysia/IMG_6274",w:480,h:640},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF3878",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF3903",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF4191",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF4224",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3876",w:480,h:240},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3883",w:480,h:600},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3924",w:480,h:600},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3935",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4057",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4112",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4169",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4211",w:480,h:270},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4289",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4412",w:480,h:720},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7949",w:480,h:641},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7966",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7968",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7969",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_8029",w:480,h:640}];var ld=[{f:"Japan/IMG_5583",t:"Dotonbori, Osaka",p:"Dotonbori canal, Osaka, Japan",d:"2 April 2024",c:"Canon EOS R8",l:"RF 24-105mm F4-7.1 IS STM",s:["33 mm","f/4.5","1/160 s","ISO 2000"]},{f:"Japan/DSC_0516",t:"Mount Fuji and Chureito Pagoda",p:"Arakurayama Sengen Park, Fujiyoshida, Japan",d:"4 April 2023",c:"Nikon D3500",l:"AF-P DX 18-55mm f/3.5-5.6G",s:["18 mm","f/18","1/30 s","ISO 140"]},{f:"Japan/IMG_0393",t:"Torii Gate, Hakone",p:"Lake Ashi, Hakone, Japan",d:"2 April 2025",c:"Canon EOS R8",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/200 s","ISO 400"]},{f:"Japan/IMG_6090",t:"Sakura After Dark",p:"Meguro River, Tokyo, Japan",d:"4 April 2024",c:"Canon EOS R8",l:"RF 50mm F1.8 STM",s:["50 mm","f/13","30 s","ISO 100"]},{f:"China/IMG_6010",t:"Nanjing Road at dusk",p:"Huangpu, Shanghai, China",d:"5 January 2025",c:"Fujifilm X-T30",l:"XC 15-45mm F3.5-5.6 OIS PZ",s:["28 mm","f/5","1/30 s","ISO 2000"]},{f:"China/IMG_3228",t:"Boat on West Lake",p:"West Lake, Hangzhou, China",d:"12 September 2025",c:"Canon EOS R8",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/2000 s","ISO 800"]},{f:"China/IMG_8661",t:"Huanxiu Shanzhuang",p:"Garden hall, Suzhou, China",d:"1 January 2025",c:"Fujifilm X-T30",l:"XC 15-45mm F3.5-5.6 OIS PZ",s:["15 mm","f/3.5","1/60 s","ISO 800"]},{f:"Taiwan/DSCF4224",t:"Taipei 101, late sun",p:"Elephant Mountain, Taipei, Taiwan",d:"10 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/2","1/750 s","ISO 800"]},{f:"Taiwan/DSCF3903",t:"Ningxia Night Market",p:"Datong, Taipei, Taiwan",d:"9 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/2","1/1000 s","ISO 6400"]},{f:"Taiwan/DSCF4191",t:"A seat above the city",p:"Elephant Mountain, Taipei, Taiwan",d:"10 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/7.1","1/50 s","ISO 800"]},{f:"Japan/IMG_5777",t:"Candy Shop Caf\xE9",p:"Osaka, Japan",d:"11 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/500 s","ISO 32"]},{f:"Japan/IMG_5802",t:"Dotonbori Gate",p:"Osaka, Japan",d:"11 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/1100 s","ISO 64"]},{f:"Japan/_U5A5558",t:"Namba Yasaka Shrine",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["56 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5559",t:"Lion Head Stage",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["56 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5565",t:"Lion Head",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/IMG_7290",t:"Unit-01",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/30 s","ISO 500"]},{f:"Japan/IMG_5994",t:"Unit-01 in Red Light",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/35 s","ISO 500"]},{f:"Japan/IMG_5998",t:"Unit-01 Close Up",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/2.2",s:["f/2.2","1/17 s","ISO 500"]},{f:"Japan/IMG_6389",t:"Framed Cel",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/35 s","ISO 320"]},{f:"Japan/IMG_6390",t:"Exhibition Wall",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/18 s","ISO 640"]},{f:"Japan/IMG_6391",t:"Evangelion Exhibition",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/20 s","ISO 640"]},{f:"Japan/_U5A5591",t:"Sandbar View",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5601",t:"Sandbar and Town",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["45 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5652",t:"Ferris Wheel",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/11","1/30 s","ISO 800"]},{f:"Japan/_U5A5671",t:"Pine Sandbar",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/11","1/30 s","ISO 800"]},{f:"Japan/_U5A5846",t:"Shop at Dusk",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/125 s","ISO 16000"]},{f:"Japan/_U5A5862",t:"Alone at Dusk",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/50 s","ISO 3200"]},{f:"Japan/_U5A5922",t:"Cable Car Line",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/800 s","ISO 800"]},{f:"Japan/_U5A5923",t:"Under the Clouds",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/800 s","ISO 800"]},{f:"Japan/_U5A6006",t:"Coffee with a View",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["53 mm","f/7.1","1/160 s","ISO 800"]},{f:"Japan/_U5A6049",t:"Walking the Beach",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/2.8","1/160 s","ISO 800"]},{f:"Japan/_U5A6111",t:"Winter Beach",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/160 s","ISO 800"]},{f:"Japan/_U5A6154",t:"Stone Seat",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["38 mm","f/9","1/80 s","ISO 800"]},{f:"Japan/IMG_0358",t:"Torii by the Water",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"EF 24-70mm f/4L IS USM",s:["70 mm","f/4","1/200 s","ISO 800"]},{f:"Japan/_U5A6191",t:"Facing the Torii",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["33 mm","f/4","1/200 s","ISO 800"]},{f:"Japan/DSCF9690",t:"Lantern by the Sea",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Fujifilm X100S",l:"23mm f/2, built in",s:["23 mm","f/4","1/350 s","ISO 800"]},{f:"Japan/IMG_6101",t:"Ine Bay",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/170 s","ISO 32"]},{f:"Japan/_U5A6285",t:"Boathouses",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6288",t:"Row of Boathouses",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6297",t:"Last Light on the Bay",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6370",t:"Village on the Water",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["40 mm","f/2.8","1/320 s","ISO 800"]},{f:"Japan/_U5A6414",t:"Boathouse Caf\xE9",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/9","1/100 s","ISO 3200"]},{f:"Japan/IMG_0544 2",t:"Rough Sea",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"EF 24-70mm f/4L IS USM",s:["24 mm","f/9","1/60 s","ISO 6400"]},{f:"Japan/_U5A6449",t:"Cliffs",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/60 s","ISO 800"]},{f:"Japan/IMG_6265",t:"Caf\xE9 Counter",p:"Toyooka, Hyogo, Japan",d:"15 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/90 s","ISO 80"]},{f:"Japan/_U5A6727",t:"Castle in the Clouds",p:"Asago, Hyogo, Japan",d:"15 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/500 s","ISO 640"]},{f:"Hong Kong/_U5A9384",t:"Skyline from the Peak",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["49 mm","f/8","1/400 s","ISO 800"]},{f:"Hong Kong/_U5A9469",t:"Lion Pavilion",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/640 s","ISO 800"]},{f:"Hong Kong/_U5A9489",t:"Peak Tram",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/640 s","ISO 800"]},{f:"Hong Kong/IMG_4973",t:"South Side",p:"Hong Kong",d:"25 November 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/5300 s","ISO 32"]},{f:"Hong Kong/_U5A9537",t:"Road Through the Trees",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/2500 s","ISO 800"]},{f:"Hong Kong/_U5A9619",t:"Tram on the Curve",p:"Central, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/640 s","ISO 1000"]},{f:"Hong Kong/_U5A9674",t:"Red Ferry",p:"Victoria Harbour, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["66 mm","f/10","1/60 s","ISO 800"]},{f:"Hong Kong/_U5A9676",t:"Kowloon Skyline",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["51 mm","f/10","1/30 s","ISO 800"]},{f:"Hong Kong/_U5A9712",t:"Harbour Railing",p:"Sai Ying Pun, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/10","1/30 s","ISO 800"]},{f:"Hong Kong/_U5A9817",t:"Red Light",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9879",t:"Street from Above",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["52 mm","f/2.8","1/100 s","ISO 6400"]},{f:"Hong Kong/_U5A9921",t:"Minibus Queue",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["36 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9924",t:"Red Minibuses",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9954",t:"Night Market",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/100 s","ISO 6400"]},{f:"Hong Kong/IMG_1126",t:"Peak Tram Postcard",p:"Hong Kong",d:"26 November 2026",c:"",l:"",s:[]},{f:"Hong Kong/IMG_1127",t:"Harbour in Four",p:"Hong Kong",d:"27 November 2026",c:"",l:"",s:[]},{f:"China/_U5A9977",t:"Stacked Curves",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["67 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A9994",t:"White Pebbles",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["38 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0013",t:"Window in the Curve",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["46 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0085",t:"Winding Path",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0119",t:"Tunnel Light",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["42 mm","f/2.8","1/80 s","ISO 1600"]},{f:"China/_U5A0134",t:"Man at the Window",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/125 s","ISO 1600"]},{f:"China/_U5A0201",t:"Oval Windows",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/100 s","ISO 1600"]},{f:"Korea/IMG_6327",t:"Stone Coffee Bar",p:"Jeju, South Korea",d:"16 December 2026",c:"iPhone Duo",l:"Back camera, f/2.2",s:["f/2.2","1/30 s","ISO 250"]},{f:"Korea/IMG_6333",t:"Coffee Counter",p:"Jeju, South Korea",d:"16 December 2026",c:"iPhone Duo",l:"Back camera, f/2.2",s:["f/2.2","1/20 s","ISO 400"]}];var ki=Uint8Array,Qa=Uint16Array,I1=Int32Array,mg=new ki([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gg=new ki([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),P1=new ki([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vg=function(i,e){for(var t=new Qa(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new I1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},bg=vg(mg,2),xg=bg.b,L1=bg.r;xg[28]=258,L1[258]=28;var _g=vg(gg,0),D1=_g.b,dE=_g.r,fd=new Qa(32768);for(Xt=0;Xt<32768;++Xt)Ys=(Xt&43690)>>1|(Xt&21845)<<1,Ys=(Ys&52428)>>2|(Ys&13107)<<2,Ys=(Ys&61680)>>4|(Ys&3855)<<4,fd[Xt]=((Ys&65280)>>8|(Ys&255)<<8)>>1;var Ys,Xt,mc=(function(i,e,t){for(var n=i.length,s=0,r=new Qa(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Qa(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Qa(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[fd[u]>>c]=l}else for(o=new Qa(n),s=0;s<n;++s)i[s]&&(o[s]=fd[a[i[s]-1]++]>>15-i[s]);return o}),gc=new ki(288);for(Xt=0;Xt<144;++Xt)gc[Xt]=8;var Xt;for(Xt=144;Xt<256;++Xt)gc[Xt]=9;var Xt;for(Xt=256;Xt<280;++Xt)gc[Xt]=7;var Xt;for(Xt=280;Xt<288;++Xt)gc[Xt]=8;var Xt,yg=new ki(32);for(Xt=0;Xt<32;++Xt)yg[Xt]=5;var Xt;var F1=mc(gc,9,1);var N1=mc(yg,5,1),hd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ls=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ud=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},U1=function(i){return(i+7)/8|0},O1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ki(i.subarray(e,t))};var B1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],hs=function(i,e,t){var n=new Error(e||B1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,hs),!t)throw n;return n},k1=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new ki(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new ki(s*3));var l=function(Me){var Fe=t.length;if(Me>Fe){var ze=new ki(Math.max(Fe*2,Me));ze.set(t),t=ze}},h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!f){h=ls(i,u,1);var x=ls(i,u+1,3);if(u+=3,x)if(x==1)f=F1,g=N1,v=9,m=5;else if(x==2){var T=ls(i,u,31)+257,b=ls(i,u+10,15)+4,E=T+ls(i,u+5,31)+1;u+=14;for(var k=new ki(E),C=new ki(19),I=0;I<b;++I)C[P1[I]]=ls(i,u+I*3,7);u+=b*3;for(var U=hd(C),G=(1<<U)-1,P=mc(C,U,1),I=0;I<E;){var j=P[ls(i,u,G)];u+=j&15;var S=j>>4;if(S<16)k[I++]=S;else{var W=0,V=0;for(S==16?(V=3+ls(i,u,3),u+=2,W=k[I-1]):S==17?(V=3+ls(i,u,7),u+=3):S==18&&(V=11+ls(i,u,127),u+=7);V--;)k[I++]=W}}var de=k.subarray(0,T),D=k.subarray(T);v=hd(de),m=hd(D),f=mc(de,v,1),g=mc(D,m,1)}else hs(1);else{var S=U1(u)+4,M=i[S-4]|i[S-3]<<8,A=S+M;if(A>s){c&&hs(0);break}o&&l(d+M),t.set(i.subarray(S,A),d),e.b=d+=M,e.p=u=A*8,e.f=h;continue}if(u>p){c&&hs(0);break}}o&&l(d+131072);for(var X=(1<<v)-1,ne=(1<<m)-1,ye=u;;ye=u){var W=f[ud(i,u)&X],De=W>>4;if(u+=W&15,u>p){c&&hs(0);break}if(W||hs(2),De<256)t[d++]=De;else if(De==256){ye=u,f=null;break}else{var H=De-254;if(De>264){var I=De-257,ae=mg[I];H=ls(i,u,(1<<ae)-1)+xg[I],u+=ae}var se=g[ud(i,u)&ne],le=se>>4;se||hs(3),u+=se&15;var D=D1[le];if(le>3){var ae=gg[le];D+=ud(i,u)&(1<<ae)-1,u+=ae}if(u>p){c&&hs(0);break}o&&l(d+131072);var q=d+H;if(d<D){var ue=r-D,Re=Math.min(D,q);for(ue+d<0&&hs(3);d<Re;++d)t[d]=n[ue+d]}for(;d<q;++d)t[d]=t[d-D]}}e.l=f,e.p=ye,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return d!=t.length&&a?O1(t,0,d):t.subarray(0,d)};var z1=new ki(0);var H1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&hs(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},G1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Mg(i,e){var t=H1(i);return t+8>i.length&&hs(6,"invalid gzip data"),k1(i.subarray(t,-8),{i:2},e&&e.out||new ki(G1(i)),e&&e.dictionary)}var V1=typeof TextDecoder<"u"&&new TextDecoder,W1=0;try{V1.decode(z1,{stream:!0}),W1=1}catch{}var pd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),q1=(i,e,t)=>i+(e-i)*t,$s=(i,e,t)=>{let n=pd((t-i)/(e-i));return n*n*(3-2*n)},J1=.8224,Yi=Math.PI/180,Bh=[-6,0,5.3],yr=1.75,_c=2.17,Sg=Math.tan(24.5*Yi),vc=960/1760,bc=640/1760,xc=83,Uh=[26e5,11e5,55e4,14e4,4e4,12e3].map(i=>i*J1),dd=[Bh[0]+17*Math.cos(yr*Yi),17*Math.sin(yr*Yi),5.3],wg=[[1e8,-90],[16e3,-90],[8e3,-80],[4e3,-68],[2e3,-56.5],[1120,-49]],Oh=[[1120,-1010,-49],[830,-800,-46.5],[500,-545,-41.5],[262,-345,-33],[134,-212,-23.5],[64,-118,-13],[26,-56,-3.6],[5.3,-6,_c]],Eg=(i,e,t=1)=>{let n=i.length,s=[],r=[];for(let a=0;a<n-1;a++)s.push((e[a+1]-e[a])/(i[a+1]-i[a]));for(let a=0;a<n;a++)r.push(a===0?s[0]:a===n-1?s[n-2]*t:s[a-1]*s[a]<=0?0:2*s[a-1]*s[a]/(s[a-1]+s[a]));return a=>{let o=0;for(;o<n-2&&a>i[o+1];)o++;let c=i[o+1]-i[o],l=pd((a-i[o])/c);return(2*l**3-3*l*l+1)*e[o]+(l**3-2*l*l+l)*c*r[o]+(3*l*l-2*l**3)*e[o+1]+(l**3-l*l)*c*r[o+1]}};function Tg(i){let e=[...wg.slice(0,-1).map(f=>f[0]),...Oh.map(f=>f[0])],t=[...wg.slice(0,-1).map(f=>f[1]),...Oh.map(f=>f[2])],n=Eg(e.map(f=>-Math.log(f)),t,.8),s=Eg(Oh.map(f=>-Math.log(f[0])),Oh.map(f=>f[1]),.8),r=i?175e4:115e4,a=2400,o=[];for(let f=0;f<=a;f++){let g=q1(Math.log(r),Math.log(5.3),f/a),v=Math.exp(g),m=n(-g),p,x=0,S=yr+(90-yr)*$s(Math.log(3200),Math.log(55e4),g);if(v>1120){let M=m<=-89.999?0:v/Math.tan(-m*Yi),A=v*$s(Math.log(15e4),Math.log(12e5),g);p=-37-M*Math.cos(S*Yi)+A*(i?.05:.16),x=29.7-M*Math.sin(S*Yi)+A*(i?.06:.13)}else p=s(-g);o.push([p/v,x/v,m,S,g])}let c=o.map((f,g)=>{let v=Math.min(110,Math.floor((a-g)*.5),g);if(v<2)return f;let m=[0,0,0,0],p=0;for(let x=-v;x<=v;x++){let S=Math.exp(-4.5*(x/v)**2),M=o[g+x];p+=S;for(let A=0;A<4;A++)m[A]+=M[A]*S}return[...m.map(x=>x/p),f[4]]}).map(([f,g,v,m,p])=>{let x=Math.exp(p);return[f*x,g*x,x,v,m]});c[a]=[...Bh,_c,yr];let l=c.map(f=>Math.log(Math.hypot(f[0]-dd[0],f[1]-dd[1],f[2]-dd[2]))),h=l[c.findIndex(f=>f[2]<=1120)],u=l[0],d=l[a];return{L0:u,L1:d,f:f=>(h-f)/(h-d)*xc,L:f=>h-f/xc*(h-d),at:f=>{if(f<=d)return[...c[a]];let g=0,v=a;for(;v-g>1;){let A=g+v>>1;l[A]>f?g=A:v=A}let m=pd((l[g]-f)/(l[g]-l[v])),p=c[Math.max(0,g-1)],x=c[g],S=c[v],M=c[Math.min(a,v+1)];return x.map((A,T)=>x[T]+.5*m*(S[T]-p[T]+m*(2*p[T]-5*x[T]+4*S[T]-M[T]+m*(3*(x[T]-S[T])+M[T]-p[T]))))}}}var X1={rooms:1,rooms_hi:1,signs:2,sign:2,pj:3,pave:4,deck:5},K1={w0:[.23,.22,.21],w1:[.16,.16,.17],w2:[.3,.26,.21],w3:[.045,.06,.12],w4:[.34,.34,.35],w5:[.17,.085,.06],w6:[.07,.07,.08],w7:[.21,.25,.25],frame:[.05,.05,.055],dark:[.02,.02,.022],steel:[.075,.075,.085],ac:[.38,.38,.37],tank:[.3,.31,.3],glass:[.01,.012,.016],awr:[.42,.03,.03],awb:[.04,.1,.34],awg:[.03,.22,.12],awy:[.5,.3,.04],c0:[.03,.032,.04],c1:[.1,.1,.11],c2:[.26,.2,.13],c3:[.07,.12,.24],c4:[.32,.31,.3],skin:[.36,.22,.15],hair:[.02,.015,.012],boat:[.55,.56,.58],boatd:[.16,.1,.06],mark:[.6,.6,.6],rooms:[.015,.017,.02],rooms_hi:[.015,.017,.02],signs:[.02,.02,.02],sign:[.02,.02,.02],pj:[.004,.004,.005],pave:[.07,.068,.066],deck:[.045,.045,.048],side:[.09,.09,.1],roofb:[.12,.12,.13]},j1={rooms:[1.5,1.5,1.5],rooms_hi:[2.3,2.3,2.3],signs:[1.28,1.28,1.28],sign:[1.35,1.35,1.35],rooms_c:[.9,.72,.47],strip:[2.6,2.03,1.3],white:[6,5.7,5.2],warm:[5,3.6,2],lred:[2.6,.26,.09],lwht:[3,2.4,1.56],head:[9,8.5,7.6],tail:[5,.15,.1],gold:[.85,.44,.05],goldb:[1.5,.99,.3],rail:[1.6,1.28,.88],red:[9,.27,.18]},Y1={w3:.5,w6:.5,frame:.5,steel:.4,glass:1,boat:.5,dark:.3,rooms:.6,rooms_hi:.6,signs:.4},Zs=`precision highp float;precision highp int;precision highp sampler3D;
  uniform vec3 cp,cf,cr,cu;uniform vec2 tn;uniform float ch,pm,pg,od,pe,pl,time;uniform int mode;
  vec3 tone(vec3 x){return mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}
  const vec3 FOG=vec3(.0165,.0145,.0275);
  vec3 haze(vec3 c,float d){return mix(mix(FOG,c,exp(-d/(2100.+3.*ch))),c,smoothstep(2500.,9000.,ch));}
  vec3 sky(float z){vec3 c=mix(vec3(.026,.020,.034),vec3(.0165,.0145,.0275),clamp(z/.10,0.,1.));c=mix(c,vec3(.0075,.0080,.0165),clamp((z-.10)/.18,0.,1.));return mix(c,vec3(.0032,.0040,.0085),clamp((z-.28)/.34,0.,1.));}`,md=`uniform sampler2D pa,dp;const vec2 YW=vec2(${Math.cos(yr*Yi).toFixed(6)},${Math.sin(yr*Yi).toFixed(6)}),PT=vec2(${Math.cos(_c*Yi).toFixed(6)},${Math.sin(_c*Yi).toFixed(6)});const vec3 P0=vec3(${Bh.map(i=>i.toFixed(2)).join(",")});
  vec3 onp(vec3 p){vec3 q=p-P0;float f=dot(q.xy,YW),r=q.x*YW.y-q.y*YW.x,z=f*PT.x+q.z*PT.y;return vec3(.5+vec2(r,f*PT.y-q.z*PT.x)/max(z,.01)/vec2(${vc.toFixed(6)},${bc.toFixed(6)})*.5,z);}
  // the photograph at a point of the street, and how much of it belongs there
  vec4 pic(vec3 p,vec3 d){float m=pm;if(pm<=0.)return vec4(0.);if(pm<1.){bool bank=(p.y>5.3&&p.y<14.9)||(p.y<-7.9&&p.y>-15.2);
      if(p.z<2.6){m=pg>=1.?1.:1.-smoothstep(.07,.26,length(cp-P0)/max(dot(p-P0,vec3(YW,0.)),1.));if(bank&&d.z<-.004)p=cp+d*((.16-cp.z)/d.z);}
      if(od>0.&&!(bank&&p.z<2.6)){vec3 o=onp(p);vec2 e=min(o.xy,1.-o.xy);float w=textureLod(dp,vec2(o.x,1.-o.y),0.).r;if(min(e.x,e.y)>0.&&w<150.)m*=1.-(1.-smoothstep(.45,.85,pg))*smoothstep(.07,.20,log(max(o.z,.01)/w));}}
    vec3 o=onp(p);vec2 e=smoothstep(vec2(-.0001),vec2(pe),min(o.xy,1.-o.xy));return vec4(pow(textureLod(pa,clamp(o.xy,0.,1.),pl).rgb,vec3(2.2)),step(.5,o.z)*e.x*e.y*m);}`,$1=`uniform sampler3D lg;uniform sampler2D mg;
  vec3 lt(vec3 q,float k){vec3 t=textureLod(lg,vec3(q.xy,(k*18.+.5+clamp(q.z,0.,17.))/108.),0.).rgb;return t*t*6.;}
  vec3 lit(vec3 p,vec3 n){vec3 a=p+n*.9,u=vec3((a.x+335.)/510.,(a.y+46.)/92.,17.*sqrt(max(a.z,0.)/40.)),w=n*n;vec2 s=vec2(204./205.,46./47.);u.xy=u.xy*s+.5*(1.-s);
    vec3 g=lt(u,n.x>0.?0.:1.)*w.x+lt(u,n.y>0.?2.:3.)*w.y+lt(u,n.z>0.?4.:5.)*w.z;
    vec2 e=min(u.xy,1.-u.xy);float k=smoothstep(0.,.03,e.x)*smoothstep(0.,.06,e.y)*(1.-smoothstep(34.,44.,p.z));
    vec2 q=vec2((p.x+n.x*7.+1500.)/4800.,(1600.-p.y-n.y*7.)/3200.);vec3 t=textureLod(mg,q,4.5).rgb;t=t*t*6.*exp(-p.z/14.)*(.55-.35*n.z)+vec3(.011,.0105,.016)*(.7+.5*n.z);return mix(t,g,k);}`,eo=`uniform mat4 vp;uniform float mir,pxa;uniform vec3 lo,sz;
  vec4 put(vec3 p,float bias){vec3 q=p;if(mir>0.)q.z=.26-q.z;vec3 r=q-cp;vec4 c=vp*vec4(r,1.);if(bias>0.){float l=length(r);vec4 b=vp*vec4(r*(1.-(.012+l*4e-4)*bias/l),1.);c.z=b.z/b.w*c.w;}return c;}`,gd=`in vec4 iP;in vec3 iH;in vec4 iQ;in uvec4 iM;uniform vec4 pal[128];
  out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
  void skin(int m){vA=pal[m*2];vE=pal[m*2+1];}`,Z1=`${Zs}${$1}${md}uniform sampler2D ts,tr,tf;uniform float mir,rise;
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
    vec4 q=pic(vP,d);if(mir>0.)q.a=0.;c=mix(c,q.rgb,q.a);o=vec4(c,mode==1?1.:clamp(vC,0.,1.));}`,Ag=`${Zs}${eo}${gd}
  void main(){vec3 c=lo+iP.xyz*sz,h=iH*80.;float ds=max(length(c-cp)-max(h.x,max(h.y,h.z)),.6),px=ds*pxa;float hi=max(h.x,max(h.y,h.z)),lw=min(h.x,min(h.y,h.z)),md=h.x+h.y+h.z-hi-lw;
    vC=mode==2?1.:min(1.,md/(px*.42))*smoothstep(.35,.9,hi/px);
    #ifdef FACE
    vec3 g=vec3(max(h.x,px*.42),0.,max(h.z,px*.42)),q=vec3(position.x*g.x,0.,position.y*g.z);vN=rot(iQ,vec3(0.,-1.,0.));vec2 u=vec2(position.x,position.y)*.5+.5;if((iM.z&1u)>0u)u.x=1.-u.x;u=clamp(u,.006,.994);float cl=float(iM.y);vU=iM.y==255u?u:vec2(mod(cl,8.)+u.x,floor(cl/8.)+1.-u.y)/8.;
    #else
    vec3 q=position*max(h,vec3(px*.42));vN=rot(iQ,normal);vU=vec2(0.);
    #endif
    vP=c+rot(iQ,q);skin(int(iM.x));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,BIAS);}`,Q1=`${Zs}${eo}${gd}
  void main(){vec3 c=lo+iP.xyz*sz;vec2 h=iQ.xy*255./200.;float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,h.x/(px*.42));vP=c+position*max(h.xxy,vec3(px*.42));vN=position;vU=vec2(0.);skin(int(iQ.z*255.+.5));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`,eM=`${Zs}${eo}${gd}in float part;
  void main(){vec3 c=lo+iP.xyz*sz;float H=iQ.x*2.55,a=iQ.w*6.283;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;vP=c+vec3(q,position.z*H);float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,.17/(px*.5));vN=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*normal.xy,normal.z);vU=vec2(0.);int m=part<.5?C0:part<1.5?int(iQ.y*255.+.5):int(iQ.z*255.+.5);skin(m);if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`,tM=`${Zs}${eo}uniform vec4 pal[128];in float mat;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vP=lo+position*sz;vN=normal;vU=vec2(uv.x,1.-uv.y);vC=1.;int m=int(mat+.5);vA=pal[m*2];vE=pal[m*2+1];gl_Position=put(vP,vA.a>1.5&&vA.a<2.5?1.:0.);}`,nM=`${Zs}${eo}uniform vec3 walls[16];uniform float rise;in vec4 nrm;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vec2 ed=min(position.xy-vec2(-1500.,-1600.),vec2(3300.,1600.)-position.xy);float gr=smoothstep(0.,1.,clamp(rise*1.7-.7*(1.-smoothstep(0.,500.,min(ed.x,ed.y)))-.35*length(position.xy)/3000.,0.,1.));vP=vec3(position.xy,position.z*gr);vN=nrm.xyz;vU=uv;vC=1.;int s=int(nrm.w*127.+.5);vA=s==0||s==17?vec4(.12,.12,.13,0.):vec4(walls[s-1],6.);vE=s==17?vec4(9.,.27,.18,0.):vec4(0.,0.,0.,s==0?0.:.25);gl_Position=put(vP,0.);}`,iM="out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",Rg=`${Zs}${md}uniform sampler2D ma,mb,mc,md,me,mf,mg,mh;uniform float mir;in vec2 v;out vec4 o;
  vec3 P(vec3 t){return pow(t,vec3(2.2));}
  void lay(inout vec3 c,sampler2D m,vec2 p,float w,float vw,bool first){vec2 u=p/w;vec2 e=abs(u)*2.;float q=max(e.x,e.y),k=vw/w,f=first?1.:(1.-smoothstep(.62,.985,q))*smoothstep(3.4,1.5,k);if(f>0.)c=mix(c,P(texture(m,vec2(.5+u.x,.5-u.y)).rgb),f);}
  void main(){vec3 d=cf+cr*v.x*tn.x+cu*v.y*tn.y;vec3 dn=normalize(d);if(mir>0.){d.z=-d.z;dn.z=-dn.z;}vec3 c=sky(max(dn.z,0.));vec3 far=cp+dn*4000.;
    if(mir<=0.){float t=d.z<-1e-5?-cp.z/d.z:1e9;vec2 p=cp.xy+d.xy*t;float l=t*length(d),vw=2.*max(tn.x,tn.y)*ch/max(.35,-cf.z);vec3 g=vec3(0.);
      ${["ma","mb","mc","md","me","mf"].map((i,e)=>`if(${e===0?"vw>1.4e5":e<4?`vw<${(Uh[e]*3.5).toExponential(3)}&&vw>${(Uh[e]*.02).toExponential(3)}`:`vw<${(Uh[e]*3.5).toExponential(3)}`})lay(g,${i},p,${Uh[e].toFixed(1)},vw,${e===0});`).join(`
      `)}
      vec2 e=min(p-vec2(-1500.,-1600.),vec2(3300.,1600.)-p);float w=smoothstep(0.,420.,min(e.x,e.y))*smoothstep(3300.,1500.,ch);g*=mix(vec3(.56,.47,.39),vec3(1.),smoothstep(1500.,6500.,ch));
      if(w>0.){vec3 a=texture(mg,vec2((p.x+1500.)/4800.,(1600.-p.y)/3200.)).rgb;a=a*a*6.;e=min(p-vec2(-900.,-400.),vec2(300.,400.)-p);float h=smoothstep(0.,60.,min(e.x,e.y))*smoothstep(1500.,900.,ch);if(h>0.){vec3 b=texture(mh,vec2((p.x+900.)/1200.,(400.-p.y)/800.)).rgb;a=mix(a,b*b*6.,h);}g=mix(g,tone(a*.72),w);}
      g=haze(g,l);if(d.z<-1e-5&&l<6e4+30.*ch){c=mix(g,c,smoothstep(.5,1.,l/(6e4+30.*ch)));far=vec3(p,0.);}
      vec4 q=pic(far,dn);c=mix(c,q.rgb,q.a);}
    o=vec4(c,1.);}`,sM=`${Zs}${md}uniform sampler2D rt;uniform vec2 res;in vec3 vP;out vec4 o;
  float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    #define H(a) fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453)
    return mix(mix(H(i),H(i+vec2(1.,0.)),f.x),mix(H(i+vec2(0.,1.)),H(i+vec2(1.,1.)),f.x),f.y);}
  float w(vec2 p){float t=time;return n1(p*vec2(.55,1.3)+vec2(t*.10,t*.05))*.42+n1(p*vec2(1.5,3.1)+vec2(-t*.2,t*.16))*.26+n1(p*vec2(3.9,6.8)+t*.26)*.17;}
  void main(){if(mode==2){o=vec4(onp(vP).z);return;}vec3 r=vP-cp;float l=length(r);vec3 d=r/l;float a=.115*exp(-l/160.)+.012;float e=.05+l*.0022;vec2 g=vec2(w(vP.xy+vec2(e,0.))-w(vP.xy-vec2(e,0.)),w(vP.xy+vec2(0.,e))-w(vP.xy-vec2(0.,e)))/(2.*e)*a;
    vec3 n=normalize(vec3(-g*1.3,1.));float f=.155+.845*pow(1.-clamp(-dot(d,n),0.,1.),5.);vec2 u=gl_FragCoord.xy/res;float s=clamp(-d.z,.02,1.);u+=vec2(dot(n,cr),dot(n.xy,normalize(cf.xy+1e-6))*1.2)*vec2(.55,.8)*mix(.35,1.,s);
    vec3 c=vec3(0.);for(int i=0;i<7;i++){float k=(float(i)-3.)/3.;c+=textureLod(rt,u+vec2(0.,k*.022),1.1+abs(k)).rgb*(1.-.55*k*k);}c/=5.28;c=mix(c,.6-.4*log(max(1.-(min(c,.985)-.6)/.4,.02)),step(.6,c));
    c=tone(haze(vec3(.004,.006,.010)*.6+c*f*1.25*mix(1.,.0,smoothstep(120.,200.,ch))+mix(vec3(0.),vec3(.006,.008,.014),smoothstep(100.,200.,ch)),l));vec4 q=pic(vP,d);o=vec4(mix(c,q.rgb,q.a),1.);}`;function Cg(i,{phone:e,ani:t,stop:n}){let s=new zr,r={glslVersion:cc,toneMapped:!1},a=Ce=>({value:Ce}),o=new bs(new Uint8Array([0,0,0,255]),1,1);o.needsUpdate=!0;let c={cp:a(new O),cf:a(new O),cr:a(new O),cu:a(new O),tn:a(new Xe),ch:a(1),pm:a(0),pg:a(0),od:a(0),pe:a(.05),pl:a(0),time:a(0),mode:a(0),vp:a(new pt),pxa:a(.001),lo:a(new O),sz:a(new O),pal:a(Array.from({length:128},()=>new kt)),walls:a(Array.from({length:16},()=>new O(.05,.05,.05))),rise:a(1),pa:a(o),dp:a(o),lg:a(null),ts:a(o),tr:a(o),tf:a(o),rt:a(o),res:a(new Xe),...Object.fromEntries([..."abcdefgh"].map(Ce=>["m"+Ce,a(o)]))},l={mir:a(0)},h={mir:a(1)},u=(Ce,Te,Ne={})=>{let qe=new si,ke=new ht(new gn(2,2),new tn({...r,depthTest:!1,depthWrite:!1,uniforms:Te,vertexShader:iM,fragmentShader:Ce,...Ne}));return ke.frustumCulled=!1,qe.add(ke),qe},d=u(Rg,{...c,...l}),f=u(Rg,{...c,...h}),g=new si,v=[],m=[],p=null,x=!1,S=!1,M=Tg(!1),A=Tg(!0),T=(Ce,Te={})=>[l,h].map(Ne=>new tn({...r,defines:Ne===l?{...Te,MAIN:1}:Te,uniforms:{...c,...Ne},vertexShader:Ce,fragmentShader:Z1,side:Mn,alphaToCoverage:Ne===l})),b=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),E=b?Bi:pi,k=(Ce,Te,Ne={})=>new $n(Ce,Te,{type:E,depthBuffer:!1,minFilter:fn,magFilter:fn,generateMipmaps:!1,...Ne}),C=k(8,8,{depthBuffer:!0,samples:4}),I=k(8,8,{depthBuffer:!0,generateMipmaps:!0,minFilter:ai}),U=[0,1,2,3].map(()=>k(8,8));c.rt.value=I.texture;let G=(Ce,Te,Ne,qe,ke={})=>{let Ke=new ht(Ce,Te[0]);Ke.frustumCulled=!1,Ke.matrixAutoUpdate=!1,Ke.visible=!1,g.add(Ke);let vt={m:Ke,mats:Te,x0:Ne,x1:qe,...ke};return v.push(vt),vt},P=()=>new Promise(Ce=>setTimeout(Ce,0));async function j(Ce){let Te=new DataView(Ce.buffer,Ce.byteOffset).getUint32(0,!0),Ne=JSON.parse(new TextDecoder().decode(Ce.subarray(4,4+Te))),qe=Ce.slice(4+Te),ke={u1:Uint8Array,u2:Uint16Array,i2:Int16Array},Ke=ee=>{let[he,me,w]=Ne.v[ee];return new ke[me](qe.buffer,he,w.reduce((_,N)=>_*N,1))};c.lo.value.set(...Ne.lo),c.sz.value.set(...Ne.sz),Ne.walls.forEach((ee,he)=>c.walls.value[he].set(...ee)),Ne.mats.forEach((ee,he)=>{c.pal.value[he*2].set(...K1[ee]||[.02,.02,.02],X1[ee]||0),c.pal.value[he*2+1].set(...j1[ee]||[0,0,0],Y1[ee]||0)});let vt=ee=>Ne.lo[0]+ee/65535*Ne.sz[0],F=new Zn(2,2,2),mt=new gn(2,2);for(let[ee,he,me]of[["box",F,T(Ag.replace("BIAS","0."))],["face",mt,T(Ag.replace("BIAS","1."),{FACE:1})]]){let w=Ke(ee+"P"),_=Ke(ee+"H"),N=Ke(ee+"Q"),ce=Ke(ee+"M"),ie=w.length/3,xe=$=>Math.max(_[$*3],_[$*3+1],_[$*3+2]),ve=new Map;for(let $=0;$<ie;$++){let J=Math.floor((vt(w[$*3])+340)/25);ve.has(J)||ve.set(J,[]),ve.get(J).push($)}for(let[$,J]of ve){J.sort((rt,te)=>xe(te)-xe(rt));let pe=J.length,L=new Uint16Array(pe*4),oe=new Uint16Array(pe*4),K=new Int16Array(pe*4),be=new Uint8Array(pe*4),Ee=new Float32Array(pe);J.forEach((rt,te)=>{for(let Be=0;Be<3;Be++)L[te*4+Be]=w[rt*3+Be],oe[te*4+Be]=_[rt*3+Be];for(let Be=0;Be<4;Be++)K[te*4+Be]=N[rt*4+Be],be[te*4+Be]=ce[rt*4+Be];Ee[te]=xe(rt)/65535*80});let Ae=new za;Ae.index=he.index,Ae.setAttribute("position",he.attributes.position),Ae.setAttribute("normal",he.attributes.normal),Ae.setAttribute("iP",new di(L,4,!0)),Ae.setAttribute("iH",new di(oe,4,!0)),Ae.setAttribute("iQ",new di(K,4,!0));let Ve=new di(be,4);Ve.gpuType=Xa,Ae.setAttribute("iM",Ve),Ae.instanceCount=pe,G(Ae,me,$*25-340,$*25-315,{r:Ee,face:ee==="face"})}await P()}let Ye=new Gs(1,10,7),$e=(ee,he,me,w)=>{let _=he.length/3,N=new Uint16Array(_*4);for(let ie=0;ie<_;ie++)N.set(he.subarray(ie*3,ie*3+3),ie*4);let ce=new za;ce.index=ee.index;for(let ie in ee.attributes)ce.setAttribute(ie,ee.attributes[ie]);return ce.setAttribute("iP",new di(N,4,!0)),ce.setAttribute("iQ",new di(new Uint8Array(me),4,!0)),ce.instanceCount=_,G(ce,w,-340,660)},we=T(Q1);$e(Ye,Ke("orbP"),Ke("orbR"),we);{let ee=[],he=[],me=[],w=[],_=(ce,ie,xe,ve,$)=>{let J=ee.length/3,pe=10;for(let L=0;L<=pe;L++){let oe=L/pe*6.2832,K=Math.cos(oe),be=Math.sin(oe);for(let[Ee,Ae]of[[ce,xe],[ie,ve]]){ee.push(Ae*K,Ae*be*.7,Ee);let Ve=Math.hypot(K,be/.7)||1;he.push(K/Ve,be/.7/Ve,.15),me.push($)}L<pe&&w.push(J+L*2,J+L*2+2,J+L*2+1,J+L*2+1,J+L*2+2,J+L*2+3)}};_(0,.48,.1,.15,0),_(.46,.62,.175,.185,1),_(.62,.8,.185,.215,1),_(.8,.855,.215,.09,1),_(.855,.9,.06,.085,2),_(.9,.96,.085,.085,2),_(.96,1,.085,.02,2);let N=new Ht;N.setAttribute("position",new St(ee,3)),N.setAttribute("normal",new St(he,3)),N.setAttribute("part",new St(me,1)),N.setIndex(w),$e(N,Ke("pplP"),Ke("pplR"),T(eM.replace("C0",Ne.mats.indexOf("c0"))))}{let ee=Ke("mP"),he=Ke("mU"),me=Ke("mM"),w=ee.length/3,_=new Int8Array(w*4),N=new Uint16Array(w*4),ce=new O,ie=new O,xe=new O,ve=(J,pe)=>pe.set(ee[J*3]/65535*Ne.sz[0],ee[J*3+1]/65535*Ne.sz[1],ee[J*3+2]/65535*Ne.sz[2]);for(let J=0;J<w;J++)N.set(ee.subarray(J*3,J*3+3),J*4);for(let J=0;J<w;J+=3){ve(J,ce),ve(J+1,ie).sub(ce),ve(J+2,xe).sub(ce),ie.cross(xe).normalize();for(let pe=0;pe<3;pe++)_.set([ie.x*127,ie.y*127,ie.z*127,0],(J+pe)*4)}let $=new Ht;$.setAttribute("position",new Tt(N,4,!0)),$.setAttribute("normal",new Tt(_,4,!0)),$.setAttribute("uv",new Tt(he.slice(),2,!0)),$.setAttribute("mat",new Tt(new Uint8Array([...me,...new Array((-w&3)>>>0).fill(0)]),1)),$.setDrawRange(0,w),G($,T(tM),-340,660,{max:2600})}{let ee=[],he=[];for(let w of Ne.water){let _=w.map(ce=>new Xe(...ce)),N=ee.length/3;for(let ce of w)ee.push(ce[0],ce[1],.12);for(let ce of Oa.triangulateShape(_,[]))he.push(...ce.map(ie=>ie+N))}let me=new Ht;me.setAttribute("position",new St(ee,3)),me.setIndex(he),p=new ht(me,new tn({...r,side:Mn,uniforms:{...c,...l},vertexShader:`${Zs}${eo}out vec3 vP;void main(){vP=position;gl_Position=put(vP,0.);}`,fragmentShader:sM})),p.frustumCulled=!1,p.visible=!1,g.add(p)}await P();{let ee=Ke("farP"),he=Ke("farN"),me=Ke("farH"),[w,_]=Ne.far,N=new Map,ce=0;for(let J=0;J<he.length;J++){let pe=w+ee[ce*2]/65535*_,L=w+ee[ce*2+1]/65535*_,oe=Math.floor(pe/700)*1e3+Math.floor(L/700);N.has(oe)||N.set(oe,[]),N.get(oe).push([J,ce]),ce+=he[J]}let ie=T(nM),xe=1,ve=()=>(xe=xe*16807%2147483647,xe/2147483647),$=performance.now();for(let J of N.values()){let pe=[],L=[],oe=[],K=[],be=(tt,Kt,nn,Ln,Fi,Dn,En,Gt,Xn)=>{pe.push(tt,Kt,nn),L.push(Ln*127,Fi*127,Dn*127,En),oe.push(Gt*65535,Xn*65535)},Ee=(tt,Kt,nn,Ln,Fi,Dn,En)=>{let Gt=Math.hypot(Kt[0]-tt[0],Kt[1]-tt[1]);if(Gt<.3)return;let Xn=Math.max(1,Math.ceil(Gt/60)),As=(Kt[1]-tt[1])/Gt,rn=-(Kt[0]-tt[0])/Gt,Ut=Dn%4,Jt=Dn>>2;for(let Bn=0;Bn<Xn;Bn++)for(let Tn=nn;Tn<Ln;Tn+=63){let Si=Bn/Xn,wi=(Bn+1)/Xn,Hi=Math.min(Ln,Tn+63),xt=pe.length/3,An=En*(1-Math.min(1,Gt/Xn/64)),bn=Math.min(.996,An+Gt/Xn/64),dn=Tn===0?.002:.08,y=Math.min(.996,dn+(Hi-Tn)/64),z=(Ut+Math.max(.004,An))/4,re=(Ut+bn)/4,Z=Y=>(Jt+1-Y)/4;for(let[Y,Oe,Ge,Le]of[[Si,Tn,z,dn],[wi,Tn,re,dn],[wi,Hi,re,y],[Si,Hi,z,y]])be(tt[0]+(Kt[0]-tt[0])*Y,tt[1]+(Kt[1]-tt[1])*Y,Oe,As,rn,0,Dn+1,Ge,Z(Le));K.push(xt,xt+1,xt+2,xt,xt+2,xt+3)}},Ae=1e9,Ve=-1e9,rt=1e9,te=-1e9;for(let[tt,Kt]of J){let nn=he[tt],Ln=me[tt]/100,Fi=[],Dn=0,En=0,Gt=0;for(let rn=0;rn<nn;rn++){let Ut=w+ee[(Kt+rn)*2]/65535*_,Jt=w+ee[(Kt+rn)*2+1]/65535*_;Fi.push([Ut,Jt]),Dn+=Ut/nn,En+=Jt/nn}xe=tt*7919+13,ve(),ve();let Xn=Math.floor(ve()*16);for(let rn=0;rn<nn;rn++){let Ut=Fi[rn],Jt=Fi[(rn+1)%nn];Gt+=(Ut[0]*Jt[1]-Jt[0]*Ut[1])/2,Ee(Ut,Jt,0,Ln,Ln,Xn,ve())}Ae=Math.min(Ae,Dn),Ve=Math.max(Ve,Dn),rt=Math.min(rt,En),te=Math.max(te,En);let As=pe.length/3;for(let rn of Fi)be(rn[0],rn[1],Ln,0,0,1,0,0,0);for(let rn of nn===4?[[0,1,2],[0,2,3]]:Oa.triangulateShape(Fi.map(Ut=>new Xe(...Ut)),[]))K.push(...rn.map(Ut=>Ut+As));if(Ln>48){let rn=Ln+1.2,Ut=pe.length/3,Jt=.8;for(let[Bn,Tn,Si]of[[-Jt,-Jt,0],[Jt,-Jt,0],[Jt,Jt,0],[-Jt,Jt,0],[0,0,1.3]])be(Dn+Bn,En+Tn,rn+Si,0,0,1,17,0,0);K.push(Ut,Ut+1,Ut+4,Ut+1,Ut+2,Ut+4,Ut+2,Ut+3,Ut+4,Ut+3,Ut,Ut+4)}if(Gt>70)for(let rn=0;rn<Math.min(5,1+Math.floor(Gt/200));rn++){let Ut=Fi[Math.floor(ve()*nn)],Jt=.2+ve()*.4,Bn=Dn+(Ut[0]-Dn)*Jt,Tn=En+(Ut[1]-En)*Jt,Si=1+ve()*2.2,wi=1+ve()*1.5,Hi=Ln+1+ve()*2.2,xt=[[Bn-Si,Tn-wi],[Bn+Si,Tn-wi],[Bn+Si,Tn+wi],[Bn-Si,Tn+wi]],An=pe.length/3;xt.forEach(bn=>be(bn[0],bn[1],Hi,0,0,1,0,0,0)),K.push(An,An+1,An+2,An,An+2,An+3),xt.forEach((bn,dn)=>{let y=xt[(dn+1)%4],z=Math.hypot(y[0]-bn[0],y[1]-bn[1]),re=(y[1]-bn[1])/z,Z=-(y[0]-bn[0])/z,Y=pe.length/3;be(...bn,Ln,re,Z,0,0,0,0),be(...y,Ln,re,Z,0,0,0,0),be(...y,Hi,re,Z,0,0,0,0),be(...bn,Hi,re,Z,0,0,0,0),K.push(Y,Y+1,Y+2,Y,Y+2,Y+3)})}}let Be=new Ht;Be.setAttribute("position",new Tt(new Float32Array(pe),3)),Be.setAttribute("nrm",new Tt(new Int8Array(L),4,!0)),Be.setAttribute("uv",new Tt(new Uint16Array(oe),2,!0)),Be.setIndex(new Tt(new Uint32Array(K),1));let lt=new ht(Be,ie[0]);lt.frustumCulled=!1,lt.visible=!1,lt.matrixAutoUpdate=!1,g.add(lt);let Ie=(Ae+Ve)/2,dt=(rt+te)/2;m.push({m:lt,mats:ie,c:[Ie,dt,20],r:Math.hypot(Ve-Ae,te-rt)/2+70}),performance.now()-$>24&&(await P(),$=performance.now())}}x=!0}let W=Ce=>{let[Te,Ne,qe]=[205,47,108],ke=document.createElement("canvas");ke.width=Ce.width,ke.height=Ce.height;let Ke=ke.getContext("2d",{willReadFrequently:!0});Ke.drawImage(Ce,0,0);let vt=Ke.getImageData(0,0,ke.width,ke.height).data,F=new Uint8Array(Te*Ne*qe*4);for(let Ye=0;Ye<qe;Ye++){let $e=Math.floor(Ye/9),we=Ye%9;for(let ee=0;ee<Ne;ee++){let he=(($e*Ne+ee)*ke.width+we*Te)*4;F.set(vt.subarray(he,he+Te*4),(Ye*Ne+ee)*Te*4)}}let mt=new Ra(F,Te,Ne,qe);mt.minFilter=mt.magFilter=fn,mt.wrapS=mt.wrapT=mt.wrapR=Ti,mt.unpackAlignment=1,mt.needsUpdate=!0,c.lg.value=mt,i.initTexture(mt)},V=()=>new Xe,de={t:a(null),d:a(V())},D="vec3 un(vec3 c){return mix(c,.6-.4*log(max(1.-(c-.6)/.4,.0012)),step(.6,c));}",X=u(`precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;${D}void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(max(un(texture(t,u+d*vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)).rgb)-.9,0.),4.);o=vec4(c*.25,1.);}`,de),ne=u("precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){vec2 u=v*.5+.5;vec3 c=texture(t,u).rgb*.1964826;c+=(texture(t,u+d*1.4117647).rgb+texture(t,u-d*1.4117647).rgb)*.2969069;c+=(texture(t,u+d*3.2941176).rgb+texture(t,u-d*3.2941176).rgb)*.0944704;c+=(texture(t,u+d*5.1764706).rgb+texture(t,u-d*5.1764706).rgb)*.0103814;o=vec4(c,1.);}",de),ye={t:a(C.texture),b0:a(U[0].texture),b1:a(U[2].texture),bk:a(0),fade:a(1),hero:a(o),hk:a(0),hs:a(new kt(1,1,0,0)),hd:a(0),as:a(1)},De=u(`precision highp float;uniform sampler2D t,b0,b1,hero;uniform float bk,fade,hk,hd,as;uniform vec4 hs;in vec2 v;out vec4 o;${D}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);if(fade>0.){c=texture(t,u).rgb;if(bk>0.){vec3 x=un(c)+(texture(b0,u).rgb*.20+texture(b1,u).rgb*.12)*bk;c=mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}float g=length(v*vec2(.5,.4));c*=1.-.30*smoothstep(.3,.8,g)*bk;c*=fade;}
      vec3 e=pow(c,vec3(1./2.2));
      if(hk>0.){vec2 q=vec2(u.x,1.-u.y);vec3 a=texture(hero,clamp((q-.5)*hs.xy+.5+hs.zw,0.,1.)).rgb;float y=dot(a,vec3(.3,.55,.15));vec3 n=pow(a,vec3(1.+1.5*hd))*mix(vec3(1.),vec3(.40,.52,.86),hd)*(1.-.45*hd);float th=(1.-hk)*1.35,m=smoothstep(th-.35,th,y);e=e*(1.-m)+n*m;}
      o=vec4(e+(h(gl_FragCoord.xy)-.5)/255.,1.);}`,ye),H=8,ae=8,se=.35,le=1,q=Ce=>{se=[.35,.5,.8,1,1.2][Ce]||1.2,le=Ce>1?1.5:1,Ce>2&&(C.samples=2)},ue=(Ce,Te,Ne)=>{H=Math.max(8,Ce),ae=Math.max(8,Te),S=Ne<1,ye.as.value=Ne,C.setSize(H,ae),I.setSize(Math.ceil(H/2/le),Math.ceil(ae/2/le)),U[0].setSize(H>>2,ae>>2),U[1].setSize(H>>2,ae>>2),U[2].setSize(H>>4,ae>>4),U[3].setSize(H>>4,ae>>4)},Re=(Ce,Te,Ne,qe,ke)=>{de.t.value=Ne,de.d.value.set(qe,ke),i.setRenderTarget(Te),i.render(Ce,s)},Me=(Ce,Te,Ne,qe,ke)=>{let Ke=Ce[3]*Yi,vt=Ce[4]*Yi,F=Math.cos(Ke),mt=Math.sin(Ke),Ye=Math.cos(vt),$e=Math.sin(vt),we=[F*Ye,F*$e,mt],ee=[$e,-Ye,0],he=[-mt*Ye,-mt*$e,F];c.cp.value.set(Ce[0],Ce[1],Ce[2]),c.cf.value.set(...we),c.cr.value.set(...ee),c.cu.value.set(...he),c.tn.value.set(Te,Ne),c.ch.value=Ce[2],c.vp.value.set(ee[0]/Te,ee[1]/Te,ee[2]/Te,0,he[0]/Ne,he[1]/Ne,he[2]/Ne,0,(ke+qe)/(ke-qe)*we[0],(ke+qe)/(ke-qe)*we[1],(ke+qe)/(ke-qe)*we[2],-2*ke*qe/(ke-qe),we[0],we[1],we[2],0)},Fe=(Ce,Te)=>Ce[0]*Te[0]+Ce[1]*Te[1]+Ce[2]*Te[2],ze=(Ce,Te,Ne,qe,ke)=>{let Ke=Ce[2]<1700,vt=[c.cf.value.toArray(),c.cr.value.toArray(),c.cu.value.toArray()],F=Math.hypot(1,Te),mt=Math.hypot(1,Ne),Ye=(ee,he)=>{let me=[ee[0]-Ce[0],ee[1]-Ce[1],ee[2]-(ke?.26-Ce[2]:Ce[2])],w=Fe(me,vt[0]);return w>-he&&Math.abs(Fe(me,vt[1]))<w*Te+he*F&&Math.abs(Fe(me,vt[2]))<Math.max(w,0)*Ne*(ke?1.6:1)+he*mt*1.4},$e=0;v.forEach(ee=>{let he=Math.hypot(Math.max(ee.x0-Ce[0],Ce[0]-ee.x1,0),Math.max(Math.abs(Ce[1])-60,0),Math.max(0,Ce[2]-25)),me=x&&Ke&&he<(ee.max||1700)&&ee.x1>Ce[0]-1;if(me&&ee.r){let w=Math.max(se*Math.max(he,1)*qe,ke?.35:0),_=0,N=ee.r.length;for(;_<N;){let ce=_+N>>1;ee.r[ce]>=w?_=ce+1:N=ce}ee.m.geometry.instanceCount=_,me=_>0}ee.m.visible=me,ee.m.material=ee.mats[ke?1:0],me&&$e++});let we=c.rise.value>.002;return m.forEach(ee=>{let he=x&&we&&Ye(ee.c,ee.r)&&(!ke||ee.c[0]<1500);ee.m.visible=he,ee.m.material=ee.mats[ke?1:0]}),p&&(p.visible=!ke&&x&&Ce[2]<3e3),$e},He=!1,ot=()=>{let Ce=new $n(1500,1e3,{type:E,minFilter:un,magFilter:un,generateMipmaps:!1}),Te=[...Bh,_c,yr];Me(Te,vc,bc,.5,9e3),c.mode.value=2,c.pxa.value=2*bc/1e3,c.rise.value=1,ze(Te,vc,bc,0,!1);let Ne=i.getClearColor(new et),qe=i.getClearAlpha();i.setRenderTarget(Ce),i.setClearColor(new et(4e3,4e3,4e3),1),i.clear(),i.render(g,s),i.setClearColor(Ne,qe),i.setRenderTarget(null),c.mode.value=0,c.dp.value=Ce.texture,c.od.value=b?1:0,He=!0},ut={U:c,out:ye,get way(){return S?A:M},get have(){return x},build:j,lightGrid:W,size:ue,level:q,F_:xc,near:!1,set:(Ce,Te)=>{c[Ce].value=Te},unzip:async Ce=>{if(typeof DecompressionStream<"u")try{return new Uint8Array(await new Response(Ce.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch{}return Mg(new Uint8Array(await Ce.arrayBuffer()))},draw(Ce,Te,Ne,qe){let ke=ut.way,Ke=ke.f(Ce),vt=ke.at(Ce),F=vt[2],mt=S?.5:16/9,Ye=S?Sg:Sg*1.5/mt,$e=Ye*mt,we=$e*Math.min(1,Te/mt),ee=Ye*Math.min(1,mt/Te),he=Math.min(vc/we,bc/ee)**$s(38,xc,Ke),me=we*he,w=ee*he,_=Ce<=ke.L1+1e-6;ut.f=Ke,ut.pos=vt,c.rise.value=$s(Math.log(3300),Math.log(1500),Math.log(F)),x&&!He&&c.lg.value&&ot(),c.pm.value=_?1:.999*$s(56,79,Ke),c.pg.value=_?1:.999*$s(66,82,Ke),c.pe.value=1e-4+.06*(1-$s(74,xc,Ke)),c.pl.value=Math.max(0,Math.log2(qe/vc*me/H)),c.time.value=Ne,c.pxa.value=2*w/ae;let N=Math.max(.35,F*(F>60?.08:.05)),ce=14e3+4*F;Me(vt,me,w,N,ce),x&&F<200&&Ke<82&&(c.pxa.value=4*w/ae,ze(vt,me,w,c.pxa.value,!0),i.setRenderTarget(I),i.clear(),i.render(f,s),i.render(g,s),c.pxa.value=2*w/ae),c.res.value.set(H,ae),ze(vt,me,w,c.pxa.value,!1),i.setRenderTarget(C),i.clear(),i.render(d,s),_||i.render(g,s);let xe=(1-$s(58,80,Ke))*$s(9e3,1500,F);ye.bk.value=xe,xe>0&&(Re(X,U[0],C.texture,1/H,1/ae),Re(ne,U[1],U[0].texture,4/H,0),Re(ne,U[0],U[1].texture,0,4/ae),Re(ne,U[3],U[0].texture,14/H,0),Re(ne,U[2],U[3].texture,0,14/ae),Re(ne,U[3],U[2].texture,24/H,0),Re(ne,U[2],U[3].texture,0,24/ae)),i.setRenderTarget(null),i.render(De,s)},show:()=>{i.setRenderTarget(null),i.render(De,s)}};return ut}var yc=new O;function $i(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;yc.copy(e),yc[n]=0,yc.normalize();let l=.5*a/(a+o),h=1-yc.angleTo(i)/c;return Math.sign(yc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var kh=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new O,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[x+0]=$i(v,l,"z","y",r,n),f[x+1]=1-$i(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-$i(v,l,"z","y",r,n),f[x+1]=1-$i(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-$i(v,l,"x","z",r,e),f[x+1]=$i(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-$i(v,l,"x","z",r,e),f[x+1]=1-$i(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-$i(v,l,"x","y",r,e),f[x+1]=1-$i(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=$i(v,l,"x","y",r,e),f[x+1]=1-$i(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var zh=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vd=(i,e,t)=>i+(e-i)*t,Ig=(i,e,t)=>{let n=zh((t-i)/(e-i));return n*n*(3-2*n)},oi=3,Mr=2.3,Ts=2.25,Qr=1.5,Qs=.5,er=-.6,rM=.42,Jn=56,ea=10,to=.2,bd=i=>{let e=zh(1-i/rM);return .95*e*e},Mc=0,Lg=0;for(let i=0;i<400;i++){let e=bd((i+.5)/400*oi);Mc+=(1-Math.cos(e))*oi/400,Lg+=Math.sin(e)*oi/400}var Pg=to-Lg;function Dg(i,e){let t=new si,n=new _n(30,1,.05,60),s=se=>({value:se});i.shadowMap.enabled=!0,i.shadowMap.type=Gr,t.background=new et(328708);let r=new Hr(16769725,560,0,.52,.95,2);r.position.set(-5.6,6.2,10.5),r.target.position.set(-.3,-.1,0),r.castShadow=!0,r.shadow.mapSize.set(e.phone?1024:2048,e.phone?1024:2048),r.shadow.radius=e.phone?5:8,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.camera.near=6,r.shadow.camera.far=22,t.add(r,r.target),t.add(new Yo(13621503,5455916,.62)),t.environment=e.env||null,t.environmentIntensity=.16,e.desk.wrapS=e.desk.wrapT=qi,e.grain.wrapS=e.grain.wrapT=xi;let a=new Ci({color:16777215,roughness:.5,map:e.desk});a.onBeforeCompile=se=>{se.uniforms.grain=s(e.grain),se.vertexShader=se.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=position.xy;`),se.fragmentShader=se.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vD;uniform sampler2D grain;`).replace("#include <map_fragment>",`vec3 tx=texture2D(map,vD/vec2(7.2,4.8)+vec2(.46,.30)).rgb;float g=texture2D(grain,vD*vec2(.35,2.6)).z;tx*=.86+.28*g;
      vec2 b=abs(vD-vec2(0.,-.02))-vec2(3.13,1.26);float d=length(max(b,0.))+min(max(b.x,b.y),0.);float ao=mix(.28,1.,smoothstep(-.06,.42,d))*mix(.80,1.,smoothstep(0.,1.6,d));diffuseColor.rgb=pow(tx,vec3(1.08))*vec3(.92,.86,.82)*ao;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=.40+.35*(1.-smoothstep(.02,.25,tx.r));")};let o=new ht(new gn(34,26),a);o.receiveShadow=!0,t.add(o);let c=new Ci({color:new et(.03,.019,.014),roughness:.55,bumpMap:e.grain,bumpScale:1.2}),l=new ht(new kh(oi*2+.22,Mr+.2,.055,3,.027),c);l.position.z=.03,l.castShadow=l.receiveShadow=!0,t.add(l);let h=(()=>{let se=document.createElement("canvas");se.width=8,se.height=128;let le=se.getContext("2d");for(let ue=0;ue<128;ue++){let Re=ue%6<1?118:196+ue*37%23;le.fillStyle=`rgb(${Re},${Re*.95|0},${Re*.86|0})`,le.fillRect(0,ue,8,1)}let q=new os(se);return q.colorSpace=en,q.wrapS=q.wrapT=xi,q.anisotropy=e.ani,q})(),u=new Ci({map:h,roughness:.9}),d=[];{let se=0,le=Pg;for(let q=0;q<=Jn;q++){d.push([se,le]);let ue=bd((q+.5)/Jn*oi);se+=Math.cos(ue)*oi/Jn,le+=Math.sin(ue)*oi/Jn}}for(let se of[1,-1]){let le=[],q=[],ue=(Te,Ne,qe,ke)=>{for(let Ke of se>0?[Te,Ne,qe,Te,qe,ke]:[Te,qe,Ne,Te,ke,qe])le.push(Ke[0]*se,Ke[1],Ke[2]),q.push(Ke[3]||0,Ke[2]*5.2)},Me=-Mr/2,Fe=Mr/2,ze=.05;for(let Te=0;Te<Jn;Te++){let[Ne,qe]=d[Te],[ke,Ke]=d[Te+1],vt=qe-.006,F=Ke-.006;ue([Ne,Me-ze*.6,.055],[ke,Me-ze*.6,.055],[ke,Me,F],[Ne,Me,vt]),ue([ke,Fe+ze*.6,.055],[Ne,Fe+ze*.6,.055],[Ne,Fe,vt],[ke,Fe,F])}let[He,ot]=d[Jn];ue([He+ze,Me-ze*.6,.055],[He+ze,Fe+ze*.6,.055],[He,Fe,ot-.006],[He,Me,ot-.006]);let ut=new Ht;ut.setAttribute("position",new St(le,3)),ut.setAttribute("uv",new St(q,2)),ut.computeVertexNormals();let Ce=new ht(ut,u);Ce.castShadow=Ce.receiveShadow=!0,t.add(Ce)}let f=(se,le)=>{let q=e.phone?300:400,ue=document.createElement("canvas");ue.width=oi*q,ue.height=Mr*q;let Re=ue.getContext("2d"),Me=(le?oi-Qs-Ts:Qs)*q,Fe=(Mr/2-er)*q;Re.fillStyle="#efe9dc",Re.fillRect(0,0,ue.width,ue.height),Re.strokeStyle="rgba(60,48,36,.20)",Re.lineWidth=q*.004,Re.strokeRect(Me-q*.012,Fe-Qr*q-q*.012,Ts*q+q*.024,Qr*q+q*.024),Re.fillStyle="#2b241c",Re.font=`400 ${q*.125}px "Cormorant Garamond",Georgia,serif`,Re.textBaseline="alphabetic",Re.fillText(se.t,Me,Fe+q*.185),Re.fillStyle="#74685a",Re.font=`400 ${q*.062}px Inter,Arial,sans-serif`,Re.fillText(`${se.p}, ${se.d.split(" ").slice(-1)[0]}`,Me,Fe+q*.31);let ze=new os(ue);return ze.colorSpace=en,ze.anisotropy=e.ani,ze.flipY=!1,ze},g=s(0),v=(se,le,q)=>{let ue={pht:s(e.photos[se]),raw:s(0),thru:g},Re=new Ci({side:q,roughness:.8,map:f(e.notes[se],le)});return(se===0||se===3)&&(ue.thru=s(0)),Re.customProgramCacheKey=()=>"page"+le,Re.onBeforeCompile=Me=>{Object.assign(Me.uniforms,ue),Me.uniforms.grain=s(e.grain),Me.vertexShader=Me.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 sy;varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=sy;`),Me.fragmentShader=Me.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS;uniform sampler2D pht,grain;uniform float raw,thru;`).replace("#include <map_fragment>",`vec2 pq=vec2(${le?`${oi.toFixed(1)}-vS.x`:"vS.x"},vS.y);diffuseColor.rgb=texture2D(map,vec2(pq.x/${oi.toFixed(1)},.5-pq.y/${Mr.toFixed(2)})).rgb*(.965+.07*texture2D(grain,pq*1.7).z);
          vec2 fq=(pq-vec2(${(le?oi-Qs-Ts:Qs).toFixed(3)},${er.toFixed(3)}))/vec2(${Ts.toFixed(3)},${Qr.toFixed(3)});fq.y=1.-fq.y;vec2 fd=min(fq,1.-fq)/max(fwidth(fq),vec2(1e-6));float fi=clamp(min(fd.x,fd.y)+.5,0.,1.);vec3 ph=texture2D(pht,fq).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,pow(ph,vec3(2.2)),fi);diffuseColor.rgb*=mix(.42,1.,smoothstep(0.,.46,vS.x));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.88,.46,fi);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.34,.25,.16)*thru;").replace("#include <dithering_fragment>","gl_FragColor.rgb=mix(gl_FragColor.rgb,ph,raw*fi);")},Re.userData.u=ue,Re},m=se=>{let le=(Jn+1)*(ea+1),q=new Ht,ue=new Float32Array(le*3),Re=new Float32Array(le*2),Me=[];for(let He=0;He<=ea;He++)for(let ot=0;ot<=Jn;ot++){let ut=He*(Jn+1)+ot;Re[ut*2]=ot/Jn*oi,Re[ut*2+1]=(He/ea-.5)*Mr,ot<Jn&&He<ea&&Me.push(ut,ut+1,ut+Jn+2,ut,ut+Jn+2,ut+Jn+1)}q.setAttribute("position",new Tt(ue,3)),q.setAttribute("sy",new Tt(Re,2)),q.setAttribute("uv",new Tt(Re,2)),q.setIndex(Me);let Fe=-1;return{g:q,bend:He=>{if(He===Fe)return;Fe=He;let ot=.3,ut=.1;for(let Ce=0;Ce<=ea;Ce++){let Te=0,Ne=Pg+se,qe=1-Ce/ea;for(let ke=0;ke<=Jn;ke++){let Ke=(Ce*(Jn+1)+ke)*3;ue[Ke]=Te,ue[Ke+1]=(Ce/ea-.5)*Mr,ue[Ke+2]=Ne;let vt=(ke+.5)/Jn,F=zh(He*(1+ot+ut)-ot*(1-vt)-ut*(1-qe)),mt=F*F*(3-2*F),Ye=bd(vt*oi),$e=vd(Ye,Math.PI-Ye,mt);Te+=Math.cos($e)*oi/Jn,Ne+=Math.sin($e)*oi/Jn}}q.attributes.position.needsUpdate=!0,q.computeVertexNormals(),q.computeBoundingSphere()}}},p=(se,le)=>{let q=new ht(se,le);return q.castShadow=q.receiveShadow=!0,t.add(q),q},x=m(0),S=m(0),M=m(.0045);x.bend(0),S.bend(1),M.bend(0);let A=v(0,!0,Nn),T=v(1,!1,Vn),b=v(2,!0,Nn),E=v(3,!1,Vn);p(x.g,E),p(S.g,A),p(M.g,T),p(M.g,b).castShadow=!1;let k=null,C=(se,le,q)=>{let ue=new ri().setFromObject(se),Re=ue.getCenter(new O),Me=ue.getSize(new O),Fe=1.72/Me.x,ze=new qt,He=new qt;He.add(se),se.position.set(-Re.x,-ue.max.y,-Re.z),ze.add(He),He.rotation.x=-Math.PI/2,ze.scale.setScalar(Fe),k={h:ze,iC:le,uR:q},se.traverse(ot=>{ot.isMesh&&(ot.castShadow=!ot.material.transparent,ot.receiveShadow=!1)}),t.add(ze),W(I)},I=1.7,U={w:10,x:0,y:0,tilt:.5},G=2,P=30*Math.PI/180,j=oi/2,W=se=>{I=se;let le=se<1;G=Ts/1.1*Math.min(1,se/1.5),U=le?{w:Math.max(4.7,7.2*se),x:.98,y:.42,tilt:.4}:{w:Math.max(9.2,5.9*se),x:-1.42*zh((se-1)/.6),y:-.62,tilt:.56},n.aspect=se,k&&(k.h.position.set(...le?[1.45,2.95,.02]:[-4.72,.92,.02]),k.h.rotation.z=le?-.1:.24,k.h.updateMatrixWorld(!0))},V=Qs+Ts/2-Mc,de=er+Qr/2,D=(se,le=to)=>{let q=G*Math.exp(se*Math.log(U.w/G)),ue=Math.max(0,(q-G)/(U.w-G))**1.7,Re=U.tilt*Ig(.1,1,se),Me=vd(V,U.x,ue),Fe=vd(de,U.y,ue),ze=q/(2*Math.tan(P/2)*I);n.fov=30,n.position.set(Me,Fe-Math.sin(Re)*ze,le+Math.cos(Re)*ze),n.up.set(0,1,0),n.lookAt(Me,Fe,le),n.near=Math.max(.02,ze*.2),n.far=ze+26,n.updateProjectionMatrix(),n.updateMatrixWorld()},X=0,ne=(se,le,q)=>{X=le,M.bend(le),D(se,le>.5?to:to+.0045);let ue=1-Ig(0,.42,se);if(T.userData.u.raw.value=le<.5?ue:0,E.userData.u.raw.value=le>.5?ue:0,g.value=4*le*(1-le),k&&(k.h.visible=q,q)){let Re=k.h.children[0].children[0];k.iC.value.copy(Re.matrixWorld).invert(),k.uR.value.setFromMatrix4(new pt().extractRotation(Re.matrixWorld))}i.render(t,n)},ye=new O,De=(se,le,q,ue)=>(ye.set(se,le,to).project(n),[(ye.x+1)/2*q,(1-ye.y)/2*ue]),H=(se,le,q)=>{let ue=se?-(Qs+Ts-Mc):Qs-Mc,Re=[[ue,er],[ue+Ts,er],[ue,er+Qr],[ue+Ts,er+Qr]].map(([ot,ut])=>De(ot,ut,le,q)),Me=Re.map(ot=>ot[0]),Fe=Re.map(ot=>ot[1]),ze=Math.min(...Me),He=Math.min(...Fe);return{x:ze,y:He,w:Math.max(...Me)-ze,h:Math.max(...Fe)-He}},ae=(se,le,q,ue)=>{ye.set(se,le,.5).unproject(n).sub(n.position);let Re=(to-n.position.z)/ye.z,Me=n.position.x+ye.x*Re,Fe=n.position.y+ye.y*Re,ze=Math.abs(Me)+Mc,He=Me<0;return Re<0||ze<Qs||ze>Qs+Ts||Fe<er||Fe>er+Qr||X>.02&&X<.98?null:{n:He?X>.5?2:0:X>.5?3:1,rect:()=>H(He,q,ue)}};return W(I),{sc:t,cam:n,draw:ne,size:W,hit:ae,place:C,at:H,get zr(){return Math.log(U.w/G)}}}var Zi=[{n:"x100v",t:"Fujifilm X100V",s:"X100V",p:"Fixed 23mm f/2 lens, small enough to take everywhere.",f:"Taiwan/DSCF4224"},{n:"r6",t:"Canon EOS R6 Mark III",s:"EOS R6 Mark III",p:"Full frame, 32.5 megapixels. It took most of the Japan and Hong Kong trip.",f:"Japan/_U5A6285"},{n:"pocket3",t:"DJI Osmo Pocket 3",s:"Osmo Pocket 3",p:"A 1-inch sensor on a gimbal, for video on the move."},{n:"ef70300",t:"Canon EF 70-300mm f/4-5.6L IS USM",s:"EF 70-300mm L",p:"The long lens, for whatever is too far to walk to."},{n:"tamron",t:"Tamron SP 24-70mm f/2.8 Di VC USD G2",s:"Tamron 24-70mm G2",p:"Wide to portrait at f/2.8. It took most of the Japan and Hong Kong trip, on the R6.",f:"Hong Kong/_U5A9674"},{n:"duo",t:"iPhone Duo",s:"iPhone Duo",p:"For the pictures between the pictures.",f:"Hong Kong/IMG_4973"}],aM=8;function Fg(i){let e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,new DataView(i).getUint32(0,!0)))),t=4+new DataView(i).getUint32(0,!0),n=(s,r,a)=>(t+r)%s.BYTES_PER_ELEMENT?new s(i.slice(t+r,t+r+a*s.BYTES_PER_ELEMENT)):new s(i,t+r,a);return e.items=e.items.map(s=>{let r=n(Int16Array,s.p,s.nv*4),a=new Float32Array(s.nv*3),o=[0,1,2].map(h=>(s.lo[h]+s.hi[h])/2),c=[0,1,2].map(h=>(s.hi[h]-s.lo[h])/65534);for(let h=0;h<s.nv;h++)for(let u=0;u<3;u++)a[h*3+u]=o[u]+r[h*4+u]*c[u];let l=new Ht;if(l.setAttribute("position",new Tt(a,3)),l.setAttribute("normal",new Tt(n(Int8Array,s.o,s.nv*4),4,!0)),l.setIndex(new Tt(s.nv>65535?n(Uint32Array,s.i,s.ni):n(Uint16Array,s.i,s.ni),1)),s.c!==void 0){let h=n(Uint8Array,s.c,s.nv*4),u=new Uint8Array(s.nv*4),d=new Float32Array(s.nv);for(let f=0;f<s.nv;f++)u.set([h[f*4],h[f*4+1],h[f*4+2],255],f*4),d[f]=h[f*4+3];l.setAttribute("lit",new Tt(u,4,!0)),l.setAttribute("mi",new Tt(d,1))}if(s.u!==void 0){let h=n(Float32Array,s.u,s.nv*5),u=new Float32Array(s.nv*2),d=new Float32Array(s.nv*3);for(let f=0;f<s.nv;f++)u.set([h[f*5],h[f*5+1]],f*2),d.set([h[f*5+2],h[f*5+3],h[f*5+4]],f*3);l.setAttribute("wood",new Tt(u,2)),l.setAttribute("lm",new Tt(d,3))}return l.computeBoundingBox(),l.computeBoundingSphere(),{n:s.n,g:l}}),e}function oM(i){let e=new si,t=(r,a,o,c,l,h,u,d)=>{let f=new ht(new Zn(r,a,o),new Pn({color:new et(...u).multiplyScalar(d)}));f.position.set(c,l,h),e.add(f)};e.background=new et(.012,.012,.014),t(6,.1,.22,0,1.5,1,[1,.74,.48],17),t(6,.5,.1,0,2.3,2.6,[1,.8,.58],1.6),t(3.2,2,.1,4.2,.6,3.4,[.72,.84,1],2.2),t(1,2.4,.1,-4.4,.3,2,[1,.86,.7],.9),t(12,.1,12,0,-2.2,0,[.5,.36,.24],.1);let n=new xr(i),s=n.fromScene(e,.012).texture;return n.dispose(),s}function Ng(i,e,t){let n=v=>({value:v}),s=new qt,r=oM(i),a=e.mats.length,o=new Float32Array(a*8);e.mats.forEach((v,m)=>{o.set([...v.c,v.r],m*4),o.set([v.m,v.b,v.k,0],(a+m)*4)});let c=new bs(o,a,2,Pi,yi);c.needsUpdate=!0,t.grain.wrapS=t.grain.wrapT=xi;let l=(v,m=0)=>{let p=new Ci({envMap:r,envMapIntensity:1});return p.userData.hv=v,p.customProgramCacheKey=()=>"gear",p.onBeforeCompile=x=>{Object.assign(x.uniforms,{mt:n(c),grain:n(t.grain),hv:v,mn:n(m)}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 lit;attribute float mi;varying vec3 vLt,vO,vNo;flat varying float vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLt=lit.rgb;vM=mi;vO=position;vNo=normal;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLt,vO,vNo;flat varying float vM;uniform sampler2D mt,grain;uniform float hv,mn;vec4 A_,B_;vec3 li_;`).replace("#include <map_fragment>",`A_=texelFetch(mt,ivec2(int(vM+.5),0),0);B_=texelFetch(mt,ivec2(int(vM+.5),1),0);li_=max(vLt*vLt*${aM.toFixed(1)},mn*vec3(1.,.86,.70));diffuseColor.rgb=A_.rgb;if(B_.z>1.5&&B_.z<2.5)diffuseColor.rgb*=.55+.9*smoothstep(-.5,.5,sin(vO.y*700.));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=A_.a;").replace("#include <metalnessmap_fragment>","float metalnessFactor=B_.x;").replace("#include <normal_fragment_maps>","if(abs(B_.y)>.001){vec3 a=abs(vNo);vec2 q=a.z>a.x&&a.z>a.y?vO.xy:a.x>a.y?vO.zy:vO.xz;float le=step(B_.y,0.);vec3 g=texture2D(grain,q*mix(9.,5.2,le)).xyz-.5;vec2 e=le>.5?g.xy:vec2(g.z,-g.z);vec3 T=normalize(dFdx(vViewPosition)),B=cross(normal,T);normal=normalize(normal+(T*e.x+B*e.y)*abs(B_.y)*mix(3.,5.,le));}").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
irradiance=vec3(0.);iblIrradiance=vec3(0.);float oc_=clamp(dot(li_,vec3(.33))*1.5+.05,0.,1.);if(B_.z>.5&&B_.z<1.5){float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.5);radiance*=mix(vec3(.9,.55,1.25),vec3(.5,1.2,.8),f)*1.3;oc_=max(oc_,.5);}radiance*=oc_;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=li_*diffuseColor.rgb*(1.-.85*B_.x)*(1.+.22*hv);")},p},h={};for(let v of e.items)if(v.n!=="shelf"){let m=new ht(v.g,l(n(0)));m.name=v.n,h[v.n]=m,s.add(m)}t.desk.wrapS=t.desk.wrapT=qi;let u=e.items.find(v=>v.n==="shelf"),d=new ht(u.g,new tn({uniforms:{map:n(t.desk),lm:n(t.light)},vertexShader:"attribute vec2 wood;attribute vec3 lm;varying vec2 u;varying vec3 l;void main(){u=wood;l=lm;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map,lm;varying vec2 u;varying vec3 l;void main(){vec3 v=texture2D(lm,l.xy).rgb;vec3 c=texture2D(map,u*vec2(.6,.9)).rgb*vec3(1.25,1.2,1.15)*v*v*v*8.;if(l.z>.5)c=vec3(2.6,1.95,1.2);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.name="shelf",s.add(d);{let{a:v,b:m}=e.screen,p=Math.hypot(m[0]-v[0],m[2]-v[2]),x=m[1]-v[1],S=new ht(new gn(p*.97,x*.985),new tn({uniforms:{map:n(t.screen),k:n(p*.97/(x*.985))},vertexShader:"varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",toneMapped:!1,fragmentShader:`uniform sampler2D map;uniform float k;varying vec2 v;void main(){vec2 u=v;vec2 z=vec2(textureSize(map,0));float a=z.x/z.y;u=a>k?vec2(.5+(v.x-.5)*k/a,v.y):vec2(v.x,.5+(v.y-.5)*a/k);vec2 d=abs(v-.5)*vec2(k,1.);float r=.045,e=length(max(d-vec2(k*.5-r,.5-r),0.))-r;if(e>0.)discard;gl_FragColor=vec4(texture2D(map,u).rgb*.82,1.);
#include <colorspace_fragment>
}`}));S.position.set((v[0]+m[0])/2,(v[1]+m[1])/2,(v[2]+m[2])/2),S.rotation.y=Math.atan2(v[2]-m[2],m[0]-v[0]),S.translateZ(.0022),s.add(S)}let f=new qt;{s.add(f);let v=document.createElement("canvas"),m=1024;v.width=m*2,v.height=384;let p=v.getContext("2d");p.clearRect(0,0,v.width,v.height),p.fillStyle="#EBDCC2",p.textAlign="center",p.textBaseline="middle",p.font="500 76px Inter,Arial,sans-serif",Zi.forEach((A,T)=>p.fillText(A.s,m*(T%2)+m/2,128*(T>>1)+66));let x=new os(v);x.colorSpace=en,x.anisotropy=t.ani;let S=new Pn({map:x,transparent:!0,depthWrite:!1,color:new et(.62,.62,.62)}),M=[-.9,-.02,.88];Zi.forEach((A,T)=>{let b=new gn(.6,.075),E=b.attributes.uv,k=T%2/2,C=1-((T>>1)+1)/3;for(let U=0;U<4;U++)E.setXY(U,k+E.getX(U)/2,C+E.getY(U)/3);let I=new ht(b,S);I.position.set(M[T%3],T<3?-.0225:-.9415,.4835),f.add(I)})}let g=Object.fromEntries(Object.entries(h).map(([v,m])=>{let p=m.geometry.boundingBox;return[v,{c:p.getCenter(new O),s:p.getSize(new O)}]}));return{G:s,plates:f,items:h,wood:d,centre:g,env:r,mat:l}}var no=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Hh=(i,e,t)=>i+(e-i)*t,Gh=i=>({value:i}),io=["Japan/DSC_0516","China/IMG_6010","Taiwan/DSCF4224","Japan/_U5A6285","Hong Kong/_U5A9674","China/_U5A0134"],Og=[1,4,7,5,6,9],Vh=["Hong Kong/_U5A9384","Hong Kong/_U5A9619","Hong Kong/_U5A9674","Hong Kong/_U5A9924","China/_U5A0085","China/_U5A0134","Japan/_U5A5558","Japan/_U5A5671","Japan/_U5A6191","Japan/_U5A6285","Japan/_U5A6414","Japan/IMG_0544 2","Japan/_U5A6727","Korea/IMG_6327"],Ug=["Hong Kong/_U5A9817","Japan/_U5A6006","China/_U5A0201","Japan/_U5A6111","Hong Kong/_U5A9879","Japan/_U5A5846","Japan/_U5A6449"],cM=[["Japan",35.6,137.6],["Korea",33.4,126.5],["China",30.6,117.5],["Taiwan",23.8,121],["Hong Kong",22.3,114.2],["Brunei",4.9,114.9],["Singapore",1.35,103.8],["Malaysia",4.2,102]];function Bg(i){let{scene:e,ready:t,src:n,image:s,tex:r,note:a,title:o,LIB:c,calm:l}=i,{parts:h,U:u,room:d}=t,f=[],g=[],v=(C,I,U)=>new O(C,I,U),m=C=>c.filter(I=>I.c===C).length,p=C=>{let I=c.find(U=>U.f===C);return I?I.w/I.h:1.5},x=(C,I,U,G,P=0)=>{let j=i.tan(),W=i.asp(),V=W<1,de=Math.max(U/(2*j*W)*(V?1.1:1),G/(2*j)*(V?1.9:1.62)),D=I.clone().normalize();return{p:C.clone().addScaledVector(D,de),yaw:Math.atan2(D.x,D.z),pit:Math.asin(no(-D.y,-1,1))-Math.atan(j*(V?.24:.16))+P}},S=(C={})=>new tn({side:C.side||Vn,uniforms:{...u,map:Gh(C.map||null),tint:Gh(new et(...C.tint||[1,1,1])),hv:Gh(0),wa:Gh(new O(...C.warm||[.2,.15,.1]))},defines:{...C.map&&{MAP:1},GL:(C.gloss||0).toFixed(2)},vertexShader:`varying vec3 vP,vN;varying vec2 vU;
#ifdef USE_INSTANCING
#define IM instanceMatrix
#else
#define IM mat4(1.)
#endif
void main(){mat4 m=modelMatrix*IM;vec4 w=m*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(m)*normal);vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`${t.common} uniform sampler2D map;uniform vec3 tint,wa;uniform float hv;varying vec3 vP,vN;varying vec2 vU;void main(){vec3 al=tint;
      #ifdef MAP
      al*=texture2D(map,vU).rgb;
      #endif
      vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(vP-cameraPosition),D=PC-vP;float r=length(D);D/=r;vec3 g=pad(vec2(.5),7.);vec3 c=al*(wa*(.55+.45*N.y)*2.+g*(.12+1.1*max(0.,dot(N,D)))*clamp(26./(r*r),0.,1.6)*.55)*(1.+.35*hv);
      if(GL>0.){vec3 Q=reflect(V,N);float f=.04+.96*pow(1.-clamp(-dot(V,N),0.,1.),5.);c+=GL*f*(wa*6.*smoothstep(.75,.98,Q.y)+g*2.*smoothstep(.55,.95,dot(Q,D)));}
      gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});h.brass.material=S({tint:[.62,.45,.23],gloss:2.6,warm:[.3,.23,.16]});let M=(C,I,U,G,P,j,W=0)=>{let V=new ht(new Zn(C,I,U));return V.position.set(G,P,j),V.rotation.y=W,V.updateMatrixWorld(!0),V},A=(()=>{let P=new qt;P.position.set(-1,.79,-4.88),P.rotation.y=.1,e.add(P),P.updateMatrixWorld(!0);let j=Vh.length+2,W=j/2-1,V=i.phone?1e3:1400,de=Array(j).fill(null),D=Array(j).fill(null),X=ee=>{let he=ee.geometry.attributes,me={};for(let w=0;w<he.position.count;w++)me[`${Math.round(he.uv.getX(w))}${Math.round(he.uv.getY(w))}`]=[he.uv1.getX(w),he.uv1.getY(w)];return(w,_)=>{let N=.025+.95*w,ce=.025+.95*_;return[0,1].map(ie=>Hh(Hh(me["00"][ie],me[10][ie],N),Hh(me["01"][ie],me[11][ie],N),ce))}},ne=X(h.pagel),ye=X(h.pager);h.pagel.visible=h.pager.visible=!1;let De=(ee,he)=>{let me=document.createElement("canvas"),w=me.width=V,_=me.height=Math.round(V*.5/.66),N=me.getContext("2d"),ce=ee%2===0;if(N.fillStyle="#efe9dc",N.fillRect(0,0,w,_),N.textBaseline="alphabetic",he){let ve=Vh[ee-1],$=a(ve),J=he.width/he.height,pe=J>1?Math.min(_*.72,w*.84/J):_*.84,L=pe*J,oe,K,be=(Ee,Ae,Ve)=>{N.textAlign="left",N.fillStyle=N.strokeStyle="#120b05",N.lineWidth=w*.0011,N.font=`400 ${w*.04}px "Cormorant Garamond",Georgia,serif`;let rt=$.t.split(" "),te="",Be=Ae;for(let lt of rt)te&&N.measureText(te+" "+lt).width>Ve?(N.strokeText(te,Ee,Be),N.fillText(te,Ee,Be),Be+=w*.042,te=lt):te=te?te+" "+lt:lt;N.strokeText(te,Ee,Be),N.fillText(te,Ee,Be),N.fillStyle="#33291f",N.font=`400 ${w*.019}px Inter,Arial,sans-serif`,N.fillText($.p.split(", ").slice(-2).join(", "),Ee,Be+w*.034),N.fillText($.d,Ee,Be+w*.062)};if(J>1)oe=(w-L)/2,K=_*.085,N.drawImage(he,oe,K,L,pe),be(oe,K+pe+_*.085,L);else{oe=ce?w*.09:w*.91-L,K=_*.08,N.drawImage(he,oe,K,L,pe);let Ee=ce?oe+L+w*.045:w*.09;be(Ee,_*.7,ce?w*.92-Ee:oe-w*.04-Ee)}N.strokeStyle="rgba(60,48,36,.25)",N.lineWidth=w*.0015,N.strokeRect(oe,K,L,pe)}else{N.textAlign="center",N.fillStyle=N.strokeStyle="#120b05",N.lineWidth=w*.0011;let ve=ee?["The rest is in the archive.","More to come."]:["Winter, on the road","Hong Kong, Shenzhen, Kansai, Jeju. November to December 2026"];N.font=`400 ${w*(ee?.05:.072)}px "Cormorant Garamond",Georgia,serif`,N.strokeText(ve[0],w/2,_*.48),N.fillText(ve[0],w/2,_*.48),N.fillStyle="#33291f",N.font=`400 ${w*.021}px Inter,Arial,sans-serif`,N.fillText(ve[1],w/2,_*.57)}let ie=N.createLinearGradient(ce?w:0,0,ce?w*.8:w*.2,0);ie.addColorStop(0,"rgba(24,16,10,.62)"),ie.addColorStop(.18,"rgba(24,16,10,.30)"),ie.addColorStop(.5,"rgba(24,16,10,.08)"),ie.addColorStop(1,"rgba(24,16,10,0)"),N.fillStyle=ie,N.fillRect(0,0,w,_);let xe=new os(me);return xe.flipY=!1,xe.colorSpace=en,xe.anisotropy=i.ani,i.R.initTexture(xe),xe},H=ee=>ee<0||ee>=j?Promise.resolve(null):D[ee]||(D[ee]=(ee===0||ee===j-1?Promise.resolve(null):s(n(Vh[ee-1],960))).then(async he=>(await l(),de[ee]=De(ee,he),he&&he.close&&he.close(),vt(),de[ee])).catch(()=>{D[ee]=null})),ae=ee=>{let he=d({map:se,tint:[.86,.84,.8],page:!0});return he.side=ee,he},se=(()=>{let ee=document.createElement("canvas");ee.width=ee.height=4;let he=ee.getContext("2d");he.fillStyle="#efe9dc",he.fillRect(0,0,4,4);let me=new os(ee);return me.colorSpace=en,me})(),le=ee=>ee<.26?.27*Math.cos(Math.PI*ee/.26):0,q=ee=>{let me=new Ht,w=new Float32Array(315*3),_=new Float32Array(315*2),N=new Float32Array(315*2),ce=[];for(let ve=0;ve<=6;ve++)for(let $=0;$<=44;$++){let J=ve*45+$;_[J*2]=$/44,_[J*2+1]=1-ve/6,$<44&&ve<6&&ce.push(J,J+1,J+44+2,J,J+44+2,J+44+1)}me.setAttribute("position",new Tt(w,3)),me.setAttribute("uv",new Tt(_,2)),me.setAttribute("uv1",new Tt(N,2)),me.setIndex(ce);let ie=-1;return{q:me,bend:ve=>{if(ve===ie)return;let $=ve>.5;ie=ve;let J=.3,pe=.1,L=Math.cos,oe=Math.sin;for(let K=0;K<=6;K++){let be=0,Ee=.0425+ee,Ae=1-K/6;for(let Ve=0;Ve<=44;Ve++){let rt=K*45+Ve,te=(Ve+.5)/44;w[rt*3]=be,w[rt*3+1]=Ee,w[rt*3+2]=(.5-K/6)*.5;let Be=no(Math.abs(be)/.66),lt=$?ne(1-Be,K/6):ye(Be,K/6);N[rt*2]=lt[0],N[rt*2+1]=lt[1];let Ie=no(ve*(1+J+pe)-J*(1-te)-pe*(1-Ae)),dt=Ie*Ie*(3-2*Ie),tt=le(te*.66),Kt=Hh(tt,Math.PI-tt,dt);be+=L(Kt)*.66/44,Ee+=oe(Kt)*.66/44}}me.attributes.position.needsUpdate=me.attributes.uv1.needsUpdate=!0,me.computeVertexNormals(),me.computeBoundingSphere(),me.computeBoundingBox()}}},ue=q(0),Re=q(0),Me=q(.0012),Fe={r:ae(Vn),l:ae(Nn),a:ae(Vn),b:ae(Nn)},ze=(ee,he)=>{let me=new ht(ee.q,he);return P.add(me),me},He=ze(ue,Fe.r),ot=ze(Re,Fe.l),ut=ze(Me,Fe.a),Ce=ze(Me,Fe.b);Fe.l.uniforms.fl.value=Fe.b.uniforms.fl.value=1,ue.bend(0),Re.bend(1),ut.visible=Ce.visible=!1;{let ee=[],he=[],me=[],w=d({tint:[.46,.43,.38]});w.side=Mn;for(let N of[ue,Re]){let ce=N.q.attributes.position,ie=N.q.attributes.uv1;for(let xe of[0,6])for(let ve=0;ve<44;ve++){let $=xe*45+ve,J=[[$,0],[$+1,0],[$+1,1],[$,0],[$+1,1],[$,1]];for(let[pe,L]of J)ee.push(ce.getX(pe),L?.036:ce.getY(pe),ce.getZ(pe)),he.push(0,.4,xe?-1:1),me.push(ie.getX(pe),ie.getY(pe))}}let _=new Ht;_.setAttribute("position",new St(ee,3)),_.setAttribute("normal",new St(he,3)),_.setAttribute("uv",new St(new Float32Array(ee.length/3*2),2)),_.setAttribute("uv1",new St(me,2)),P.add(new ht(_,w))}let Te=0,Ne=0,qe=null,ke=0,Ke=(ee,he)=>{ee.uniforms.map.value=de[he]||se},vt=()=>{let ee=ke?ke>0?Te:Te-1:Te;Ke(Fe.l,2*ee),ke?(Ke(Fe.a,2*ee+1),Ke(Fe.b,2*ee+2),Ke(Fe.r,2*ee+3)):Ke(Fe.r,2*ee+1)},F=()=>{for(let ee of[2*Te,2*Te+1,2*Te+2,2*Te+3,2*Te-1,2*Te-2])H(ee)},mt=ee=>ke||(ee>0?Te>=W:Te<=0)?!1:(ke=ee,Ne=ee>0?0:1,ut.visible=Ce.visible=!0,Me.bend(Ne),vt(),F(),!0),Ye={g:P,near:F,get sp(){return Te},last:W,get busy(){return!!ke},get t(){return Ne},on:null,flip(ee){return ke?(qe=qe===null?null:qe,!1):mt(ee)?(qe=ee>0?1:0,!0):!1},drag(ee){!ke&&(Math.abs(ee)<.02||!mt(ee<0?1:-1))||(qe=null,Ne=no((ke>0?0:1)-ee))},drop(ee){ke&&(qe=Math.abs(ee)>6e-4?ee<0?1:0:Ne>.5?1:0)},caps:()=>[2*Te-1,2*Te].map(ee=>Vh[ee]).filter(Boolean)};g.push(ee=>{if(!ke)return;qe!==null&&(Ne=no(Ne+(qe?1:-1)*ee/950));let he=qe===null?Ne:Ne*Ne*(3-2*Ne);Me.bend(Ye.drag_?Ne:he),qe!==null&&Ne===qe&&(Te+=ke>0?Ne:Ne-1,ke=0,qe=null,ut.visible=Ce.visible=!1,vt(),F(),Ye.on&&Ye.on())});let $e=v(-1,.84,-4.88),we=M(1.4,.1,.58,-1,.83,-4.88,.1);return f.push({id:"album",name:"Photo album",dot:v(-1,.93,-4.88),hit:[we],pose:()=>x($e,v(.05,1,i.asp()<1?.55:.8),1.42,i.asp()<1?.5:.56),enter:()=>{F(),i.lamp(!0)},tap:ee=>{let he=P.worldToLocal(ee.point.clone()).x;Ye.flip(he>0?1:-1)||he>0&&Te>=W&&Ye.flip(-1)},card:()=>{let ee=Ye.caps();return{t:Te?ee.map(o).join("  /  ")||"The end":"Winter, on the road",p:`Pages ${Te*2+1} and ${Te*2+2} of ${j}. ${i.phone?"Swipe or tap a page to turn it.":"Drag or click a page to turn it."}`,b:[["Previous page",()=>Ye.flip(-1),Te===0],["Next page",()=>Ye.flip(1),Te===W],...ee.map(he=>[`Open \u201C${o(he)}\u201D`,()=>i.open(he,p(he),()=>null),!1,!0])]}},album:Ye}),H(0),H(1),H(2),H(3),Ye})();{let C=new qt,I=S({tint:[.05,.05,.052],gloss:1.5}),U=40,G=new Fr(new Zn(.034,.03,.0035),S({tint:[.62,.6,.56]}),U),P=new pt,j=new _i,W=v(0,1,0),V=new ht(new Ur(.088,.088,.03,48),I),de=new ht(new Ur(.132,.132,.014,64),I),D=new ht(new Ur(.02,.024,.02,32),S({tint:[.55,.4,.22],gloss:2}));for(let H=0;H<U;H++){let ae=H/U*Math.PI*2;P.compose(v(Math.cos(ae)*.11,.021,Math.sin(ae)*.11),j.setFromAxisAngle(W,-ae),v(1,H%9===4?.75:1,1)),G.setMatrixAt(H,P)}V.position.y=.018,de.position.y=.007,D.position.y=.043,C.add(V,de,D,G),C.position.set(1.55,1.083,-6.3),e.add(C),G.computeBoundingSphere();let X=0,ne=0;g.push(H=>{Math.abs(X-ne)>1e-4&&(ne+=(X-ne)*(1-Math.exp(-H/110)),C.rotation.y=ne)});let ye=H=>{X+=H*Math.PI*2/U,i.slide.go(H)},De=v(0,2,-15.4);f.push({id:"projector",name:"Slide projector",dot:v(1.55,1.24,-6.3),hit:[M(.52,.34,.52,1.55,1.05,-6.3),M(.5,.92,.5,1.55,.46,-6.3)],tap:()=>ye(1),pose:()=>i.asp()<1?{p:v(1,1.74,-4.4),yaw:.055,pit:-.02}:{p:v(.72,1.72,-5.35),yaw:.06,pit:0},enter:()=>{},card:()=>{let H=io[i.slide.at],ae=a(H);return{t:ae.t,p:`${ae.p}. ${ae.d}. ${ae.c}, ${ae.s.join(", ")}.`,b:[["Previous slide",()=>ye(-1)],["Next slide",()=>ye(1)],["Open photo",()=>i.open(H,1.5,i.slide.rect),!1,!0]]}}})}{let C=new ht(new Gs(.045,24,16),new Pn({color:"#3a3026"})),I=new et(6,4.4,2.6),U=new et("#3a3026");C.position.set(-1.72,1.66,-5.1),e.add(C);let G=0,P=0;i.lamp=j=>{G=j===void 0?1-G:+j},g.push(j=>{if(P!==G){P=no(P+Math.sign(G-P)*j/380);let W=P*P*(3-2*P);u.ml.value=W*.85,C.material.color.lerpColors(U,I,W)}}),i.lampOn=()=>G,f.push({id:"lamp",name:"Lamp",dot:v(-1.72,1.93,-5.1),hit:[M(.36,.32,.36,-1.72,1.7,-5.1),M(.1,1.75,.1,-2.35,.87,-5.45)],act:()=>i.lamp()})}let T=s(`${i.root}globe.webp${i.V}`).then(async C=>{await l();let I=v(-4,1.02,-12),U=.33,G=new qt,P=new qt,j=new Gs(U,i.phone?64:96,i.phone?40:64),W=j.attributes.uv;for(let q=0;q<W.count;q++)W.setY(q,1-W.getY(q));let V=r(C),de=S({map:V,gloss:.7,tint:[1.5,1.45,1.4],warm:[.3,.24,.18]});i.R.initTexture(V),P.add(new ht(j,de)),G.add(P),G.position.copy(I),G.rotation.z=-23.4*Math.PI/180,e.add(G);let D=(q,ue)=>{let Re=q*Math.PI/180,Me=ue*Math.PI/180;return v(Math.cos(Re)*Math.cos(Me),Math.sin(Re),-Math.cos(Re)*Math.sin(Me))},X=cM.filter(q=>m(q[0])).map(([q,ue,Re])=>{let Me=new ht(new Gs(.0052,16,12),new Pn({color:"#C8A265"}));return Me.position.copy(D(ue,Re)).multiplyScalar(U+.003),P.add(Me),{c:q,lo:Re,e:Me}}),ne=0,ye=null,De=-1.9,H=0;P.rotation.y=De;let ae=v(.72,.16,.62),se=()=>{let q=ae.clone().normalize().applyQuaternion(G.quaternion.clone().invert()),ue=Math.atan2(-q.z,q.x);ye=De+((ue-X[ne].lo*Math.PI/180-De+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,X.forEach((Re,Me)=>{Re.e.scale.setScalar(Me===ne?2.1:1),Re.e.material.color.set(Me===ne?"#ff8a4a":"#C8A265")})};g.push(q=>{if(ye===null)return;let ue=5,Re=q/1e3,Me=De-ye,Fe=(H+ue*Me)*Re,ze=Math.exp(-ue*Re);De=ye+(Me+Fe)*ze,H=(H-ue*Fe)*ze,Math.abs(De-ye)+Math.abs(H)<1e-4&&(De=ye,ye=null,H=0),P.rotation.y=De});let le=q=>{ne=(ne+q+X.length)%X.length,se()};f.push({id:"globe",name:"Globe",dot:v(-4,1.5,-12),hit:[M(.74,.8,.74,-4,1.02,-12),M(.4,.62,.4,-4,.31,-12)],enter:se,tap:()=>le(1),pose:()=>x(I,ae,.8,.74),card:()=>{let q=X[ne].c,ue=m(q);return{t:q,p:`${ue} photograph${ue>1?"s":""} from here.`,b:[["Previous place",()=>le(-1)],["Next place",()=>le(1)],[`Open ${q} in the archive`,()=>i.leave(`${i.pages}#/archive?country=${encodeURIComponent(q)}`),!1,!0]]}}})}).catch(()=>{}),b=Promise.all(Ug.map(C=>s(n(C,480)))).then(async C=>{await l();let I=-i.W+.33,U=v(I,2.52,-1.7),G=v(I,2.52,-6.05),P=v(I,2.3,-3.88),j=new Or(U,P,G),W=new ht(new Jo(j,48,.0035,6),S({tint:[.42,.36,.28]}));e.add(W);let V=S({tint:[.52,.36,.2],gloss:.4}),de=[];C.forEach((D,X)=>{let ne=D.width/D.height,ye=ne>1?.4:.56,De=ye*ne,H=.022,ae=document.createElement("canvas"),se=640/Math.max(De+H*2,ye+H*3),le=(ae.width=Math.round((De+H*2)*se),ae.height=Math.round((ye+H*3)*se),ae.getContext("2d"));le.fillStyle="#ece6da",le.fillRect(0,0,ae.width,ae.height),le.drawImage(D,H*se,H*se,De*se,ye*se);let q=r(ae),ue=De+H*2,Re=ye+H*3,Me=new gn(ue,Re,1,8),Fe=Me.attributes.position,ze=Me.attributes.uv;i.R.initTexture(q);for(let Ce=0;Ce<Fe.count;Ce++){let Te=.5-Fe.getY(Ce)/Re;Fe.setZ(Ce,.02*Te*Te+.012*Math.sin(X*2.1)*Te),ze.setY(Ce,1-ze.getY(Ce))}Me.computeVertexNormals();let He=new ht(Me,S({map:q,side:Mn,warm:[.42,.33,.24],gloss:.5})),ot=j.getPoint((X+.5)/C.length);He.position.set(ot.x+.006,ot.y-Re/2+.012,ot.z),He.rotation.set(0,Math.PI/2,0),He.rotateZ(Math.sin(X*7.3)*.035),He.updateMatrixWorld(!0),e.add(He);let ut=new ht(new Zn(.011,.052,.014),V);ut.position.set(ot.x+.01,ot.y-.006,ot.z),e.add(ut),He.userData={f:Ug[X],a:ne,w:ue,h:Re},de.push(He)}),f.push({id:"prints",free:!0,name:"Fresh prints",dot:v(I+.05,2.66,-3.88),hit:de,pose:()=>x(v(I,2.12,-3.88),v(1,-.1,0),i.asp()<1?2.1:4.3,.8,.02),tap:D=>{let X=D.object.userData;i.open(X.f,X.a,i.rect(D.object,X.w,X.h))},card:()=>({t:"Fresh prints",p:"From the latest trip, still on the line. Pick one to see it large.",b:[]}),hover:D=>de.forEach(X=>{X.material.uniforms.hv.value=X===D?1:0})})}).catch(()=>{}),E=i.gear().then(C=>{C.G.position.set(-i.W+.415,2.05,-8.2),C.G.rotation.y=Math.PI/2,e.add(C.G),C.G.updateMatrixWorld(!0),h.box.visible=!1;let I=-1,U=W=>{let V=C.centre[Zi[W].n];return{p:V.c.clone().applyMatrix4(C.G.matrixWorld),s:V.s}},G=()=>(C.plates.visible=I<0)|Zi.forEach((W,V)=>{C.items[W.n].material.userData.hv.value=V===I?1:0}),P={id:"gear",name:"Camera gear",dot:v(-i.W+.95,3.22,-8.2),hit:[...Object.values(C.items),C.wood],leave:()=>{I=-1,G()},enter:W=>{I=W?Zi.findIndex(V=>V.n===W.object.name):-1,G()},tap:W=>{let V=Zi.findIndex(de=>de.n===W.object.name);V<0||(I=V,G(),i.again())},pose:()=>{if(I<0)return x(v(-i.W+.7,2.05,-8.2),v(1,0,0),3,2.05,i.asp()<1?.02:.06);let W=U(I);return x(W.p,v(1,.1,(I%3-1)*-.12),Math.max(.62,W.s.x*1.25),Math.max(.42,W.s.y*1.36),i.asp()<1?.02:.06)},hover:W=>{let V=W?W.name:null;Zi.forEach((de,D)=>{C.items[de.n].material.userData.hv.value=D===I||de.n===V?1:0})},card:()=>{let W=de=>()=>{I=I<0?de>0?0:Zi.length-1:(I+de+Zi.length)%Zi.length,G(),i.again()};if(I<0)return{t:"Camera gear",p:"What the photographs are taken with. Pick one for a closer look.",b:[["Take a closer look",W(1)]]};let V=Zi[I];return{t:V.t,p:V.p,b:[["Previous",W(-1)],["Next",W(1)],...V.f?[["A photo taken with it",()=>i.open(V.f,p(V.f),()=>null),!1,!0]]:[],["Whole shelf",()=>{I=-1,G(),i.again()},!1,!0]]}}};f.push(P);{let W=i.body(),V=new ri().setFromObject(W),de=V.getCenter(v(0,0,0)),D=V.getSize(v(0,0,0)),X=new qt,ne=new qt,ye=.2/D.x;W.position.sub(v(de.x,de.y,V.min.z)),ne.add(W),ne.rotation.x=-Math.PI/2,X.add(ne),X.scale.setScalar(ye),X.position.set(3.6,1.4,-11.7),X.rotation.y=-2.32,e.add(X);let De=new Map;W.traverse(H=>{if(!H.isMesh)return;let ae=H.material;if(!De.has(ae)){let se=ae.clone();se.onBeforeCompile=ae.onBeforeCompile,se.customProgramCacheKey=ae.customProgramCacheKey,se.envMap=C.env,se.envMapIntensity=1.5,De.set(ae,se)}H.material=De.get(ae)}),X.updateMatrixWorld(!0)}let j=()=>i.shot({p:v(3.6,1.62,-11.7),to:v(-.25,2,-15.4)});return f.push({id:"tripod",name:"Take a picture",dot:v(3.6,1.8,-11.7),hit:[M(.42,.42,.5,3.6,1.55,-11.75),M(.55,1.35,.55,3.6,.66,-11.7)],pose:()=>x(v(3.6,1.55,-11.7),v(.6,.1,.8),1,.72),tap:j,card:()=>({t:"Take a picture",p:"The camera is pointed at the big picture. Change the slide first, if you like.",b:[["Press the shutter",j],["Next slide",()=>i.slide.go(1)]]})}),C}).catch(C=>{console.warn("gear",C)});return{spots:f,step:C=>{for(let I of g)I(C)},AL:A,all:Promise.all([T,b,E])}}var gt=(i,e=document)=>e.querySelector(i),tr=(i,e=document)=>[...e.querySelectorAll(i)],wn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Li=(i,e,t)=>i+(e-i)*t,Mi=(i,e,t)=>{let n=wn((t-i)/(e-i));return n*n*(3-2*n)},Ad=matchMedia("(prefers-reduced-motion: reduce)").matches,us=matchMedia("(max-width: 760px)").matches,Un="?v=20261222l",On="/room/",xd="/simple/",zi=(i,e)=>`/images/${i}-${e}.webp`,Md=i=>{let e=Zr.find(t=>t.f===i);return e?e.t===e.c?e.c:`${e.t}`:""},vn=gt("#view"),ta=gt("#big"),Di=window.__intro,Sr=null,Sd=null,lM=i=>{let e=innerWidth,t=innerHeight,n=us?0:56,s=us?120:76,r=e-n*2,a=r/i;return a>t-s*2&&(a=t-s*2,r=a*i),{x:(e-r)/2,y:(t-a)/2,w:r,h:a}},Wh=(i,e)=>`translate(${i.x}px,${i.y}px) scale(${i.w/e.w},${i.h/e.h})`;function _d(i,e,t){let n=lM(e),s=t()||{x:n.x+n.w*.3,y:n.y+n.h*.3,w:n.w*.4,h:n.h*.4};Sd=t,Sr=document.activeElement,vn.hidden=!1,vn._a=e,vn._to=n,Object.assign(ta.style,{width:n.w+"px",height:n.h+"px"}),ta.src=zi(i,960);let r=ld.find(o=>o.f===i);ta.alt=r?r.t:Md(i),gt("#cap").textContent=r?`${r.t}, ${r.d}. ${r.c}, ${r.s.join(", ")}`:Md(i);let a=new Image;a.src=zi(i,1920),a.decode().then(()=>{!vn.hidden&&ta.src.includes(encodeURI(i.split("/")[1]))&&(ta.src=a.src)}).catch(()=>{}),ta.animate([{transform:Wh(s,n)},{transform:Wh(n,n)}],{duration:Ad?1:700,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"}),requestAnimationFrame(()=>vn.classList.add("in")),document.body.classList.add("lock"),gt(".x",vn).focus({preventScroll:!0}),history.pushState({v:1},"")}function hM(){if(vn.hidden)return;let i=vn._to,e=Sd&&Sd()||i;vn.classList.remove("in");let t=ta.animate([{transform:Wh(i,i)},{transform:Wh(e,i)}],{duration:Ad?1:520,easing:"cubic-bezier(.65,0,.35,1)",fill:"both"});t.onfinish=()=>{vn.hidden=!0,document.body.classList.remove("lock"),Sr&&Sr.focus&&Sr.focus({preventScroll:!0})}}addEventListener("popstate",()=>{vn.hidden||hM()});gt(".x").onclick=()=>history.back();addEventListener("keydown",i=>{i.key==="Escape"&&!vn.hidden&&history.back()});var qh="Japan/IMG_5583",yd=["China/IMG_3228","China/IMG_8661","Japan/IMG_0393","Japan/IMG_6090"],Sc=["Japan/DSC_0516","China/IMG_6010","Taiwan/DSCF4224"],uM=Og,kg=["Taiwan/DSCF4191","Japan/IMG_5583","Taiwan/DSCF3903"],so=i=>ld.find(e=>e.f===i),Hg=Sc.map(so),wd="room-at",Gg=()=>0,Ed=i=>{try{sessionStorage[wd]=Gg()}catch{}location.assign(i)},Vg=i=>i.button||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey;tr("a[data-page]").forEach(i=>i.addEventListener("click",e=>{Vg(e)||(e.preventDefault(),Di.close(()=>Ed(i.href)))}));var Rd=(i,e)=>{i.replaceChildren(...[e.d,e.c,e.l].map(t=>{let n=document.createElement("p");return n.textContent=t,n}),(()=>{let t=document.createElement("ul");return t.append(...e.s.map(n=>{let s=document.createElement("li");return s.textContent=n,s})),t})())};tr(".exif[data-of]").forEach(i=>Rd(i,so(qh)));var Jh=gt("#menu"),Cd=i=>{document.body.classList.toggle("menu",i),Jh.setAttribute("aria-expanded",i),Jh.setAttribute("aria-label",i?"Close menu":"Open menu")};Jh.onclick=()=>Cd(!document.body.classList.contains("menu"));tr("#nav a").forEach(i=>i.addEventListener("click",()=>Cd(!1)));addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("menu")&&(Cd(!1),Jh.focus())});var zg=()=>{document.body.classList.add("plain","ready"),Di.reset(),gt("#label").remove(),[so(qh),...Hg].forEach((i,e)=>{let t=document.createElement("figure"),n=new Image,s=document.createElement("figcaption"),r=document.createElement("h2"),a=document.createElement("p"),o=document.createElement("div");n.src=zi(i.f,960),n.alt=i.t,n.width=960,n.height=640,n.loading=e?"lazy":"eager",r.textContent=i.t,a.textContent=i.p,o.className="exif",Rd(o,i),s.append(r,a,o),t.append(n,s),gt("#end").append(t)})},Td=!1;Ad||new URLSearchParams(location.search).has("simple")?zg():fM().catch(i=>{console.error(i),Td=!0,zg()});async function fM(){let i=gt("#gl"),e=new Ih({canvas:i,antialias:!0,powerPreference:"high-performance"});e.autoClear=!1,i.addEventListener("webglcontextrestored",()=>{try{let R="room-gl",B=Date.now();if(B-(+sessionStorage[R]||0)<2e4)return;sessionStorage[R]=B}catch{}location.reload()}),e.toneMapping=Jr,e.setClearColor("#050505");let t=new si,n=new _n(47,1,.05,40),s=Math.min(8,e.capabilities.getMaxAnisotropy());n.rotation.order="YXZ";let r=15.5,a=5.4,o=8.2,c=5.625,l=3.75,h=2.55,u=us?960:1920,d=Sc.length,f=["floor","wall","desk"],g=0,v=0,m=performance.now(),p=R=>(v++,R.then(B=>(g++,m=performance.now(),B))),x=(R,B)=>fetch(R,{signal:AbortSignal.timeout(2e4)}).then(Q=>{if(!Q.ok)throw new Error("missing "+R);return Q.blob()}).then(Q=>createImageBitmap(Q,{colorSpaceConversion:"none",premultiplyAlpha:"none",...B})),S=(R,B={})=>{let Q=new In(R);return Q.flipY=!1,Q.colorSpace=B.data?Ki:en,Q.generateMipmaps=!B.data,Q.minFilter=B.data?fn:ai,B.tile&&(Q.wrapS=Q.wrapT=qi),Q.anisotropy=B.data?1:s,Q.needsUpdate=!0,Q},M=(R,B,Q)=>{let ge=document.createElement("canvas");return ge.width=R,ge.height=B,Q(ge.getContext("2d")),S(ge)},A=R=>x(`${On}l${R}.webp${Un}`,us?{resizeWidth:1024,resizeHeight:1024,resizeQuality:"high"}:{}).then(B=>S(B,{data:!0})),T=new ht(new gn(2,2),new Pn({toneMapped:!1})),b=new si,E=new Xs(-1,1,1,-1,-1,1),k=new $n(8,8);b.add(T);let C=R=>{e.initTexture(R),T.material.map=R,T.material.needsUpdate=!0,e.setRenderTarget(k),e.render(b,E),e.setRenderTarget(null)},I=[],U=[],G=[],P=0,j=R=>Promise.all([A(uM[R]),x(zi(io[R],960))]).then(([B,Q])=>{I[R]=B,U[R]=S(Q),G[R]=M(512,512,ge=>{ge.fillStyle="#000",ge.fillRect(0,0,512,512),ge.drawImage(Q,128,128,256,256)}),[B,U[R],G[R]].forEach(C)}),W=new Dh;W.setMeshoptDecoder(lg);let V,de=new Promise((R,B)=>{V=setInterval(()=>{performance.now()-m>2e4&&B(new Error("loading stalled"))},1e3)}),D=(R,B=!0)=>{let Q=new In(R);return Q.flipY=!1,Q.colorSpace=Ki,Q.generateMipmaps=B,Q.minFilter=B?ai:fn,Q.anisotropy=B?s:1,Q.needsUpdate=!0,Q},X=innerWidth<innerHeight,ne=[],ye=[],De=()=>{let R=ye.reduce((B,Q)=>B+Q,0);return ne.reduce((B,Q)=>B+Q,0)/R},H=(R,B)=>{let Q=ye.push(B)-1;ne[Q]=0;let ge=async()=>{let _e=await fetch(R,{signal:AbortSignal.timeout(6e4)});if(!_e.ok)throw new Error("missing "+R);if(!_e.body)return _e.blob();let Pe=_e.body.getReader(),je=[],Ct=0;for(;;){let{done:it,value:st}=await Pe.read();if(it)break;je.push(st),Ct+=st.length,ne[Q]=Math.min(B,Ct/1024),m=performance.now(),Di.load(De()*.86)}return ne[Q]=B,Di.load(De()*.86),new Blob(je,{type:_e.headers.get("content-type")||""})};return ge().catch(()=>new Promise(_e=>setTimeout(_e,900)).then(ge))},ae=(R,B=1)=>us&&B!==1?createImageBitmap(R).then(Q=>{let ge=Math.round(Q.width*B),_e=Math.round(Q.height*B);return Q.close(),createImageBitmap(R,{colorSpaceConversion:"none",premultiplyAlpha:"none",resizeWidth:ge,resizeHeight:_e,resizeQuality:"high"})}):createImageBitmap(R,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),se="Japan/IMG_2564",le=Cg(e,{phone:us,ani:s}),q=()=>new Promise(R=>setTimeout(R,0)),ue={a:215,b:162,c:377,d:973,e:1358,f:1605,g:947,h:187},Re={hero:H(zi(se,u),300),full:H(zi(qh,u),300),...Object.fromEntries(Object.entries(ue).map(([R,B])=>[R,H(`${On}map/${R}.webp${Un}`,B)])),city:H(`${On}city/city.dat${Un}`,1206),light:H(`${On}city/light.webp${Un}`,249),signs:H(`${On}city/signs${us?"-s":""}.webp${Un}`,us?544:1229),rooms:H(`${On}city/rooms.webp${Un}`,122),facade:H(`${On}city/facade.webp${Un}`,381)},Me=Re.full.then(R=>ae(R)).then(R=>D(R)),Fe,ze,He=1.5;await Promise.race([de,(async()=>{let B=0,Q=ge=>(ge&&e.initTexture(ge),m=performance.now(),Di.load(.86+.13*Math.min(1,++B/14)),q());await Promise.all(Object.values(Re)),Fe=await Me,await Q(Fe);{let ge=await ae(await Re.hero);He=ge.width/ge.height,ze=D(ge),le.out.hero.value=ze,await Q(ze)}le.set("pa",Fe);for(let ge in ue){let _e=D(await ae(await Re[ge],.5));le.set("m"+ge,_e),await Q(_e)}for(let[ge,_e]of[["ts","signs"],["tr","rooms"],["tf","facade"]]){let Pe=D(await ae(await Re[_e],_e==="signs"?1:.5));le.set(ge,Pe),e.initTexture(Pe)}await Q(),le.lightGrid(await ae(await Re.light)),await le.build(await le.unzip(await Re.city)),await Q()})()]);let ot=+gt("#top").dataset.h,ut=+gt("#osaka").dataset.h,Ce=1.82,Te=.6,Ne=R=>wn((R-2)/1),qe=R=>{let B=wn((R<1?(R-Te)*ot:(1-Te)*ot+(R-1)*ut)/((1-Te)*ot+(Ce-1)*ut)),Q=.2,ge=.46,_e=1-Q/2-ge/2;return(B<Q?B*B/(2*Q):B<1-ge?B-Q/2:_e-(1-B)*(1-B)/(2*ge))/_e},ke=R=>{let B=le.way,Q=qe(R);return Q>=1?B.L1:Li(B.L0,B.L1,Q)},Ke=R=>le.way.f(ke(R)),vt=-1;function F(R,B=performance.now()){let Q=le.out,ge=1-Mi(.46,.74,R),_e=Math.exp(1.05*Mi(0,.74,R*(1.6-.6*R/.74))),Pe=tt/He;Q.hk.value=ge,Q.hd.value=Mi(.3,.58,R),Q.fade.value=Mi(.44,.66,R),Q.hs.value.set(Math.min(1,Pe)/_e,Math.min(1,1/Pe)/_e,0,-.02*(1-1/_e)),ge<1?le.draw(ke(R),tt,vt>=0?vt:B/1e3%3600,Fe.image.width):le.show()}let mt=(R,B,Q={})=>{let ge=new si,_e=new ht(new gn(2,2),new tn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:B,vertexShader:"varying vec2 v;void main(){v=vec2(position.x*.5+.5,.5-position.y*.5);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:R,...Q}));return _e.frustumCulled=!1,ge.add(_e),ge},Ye={N:96,tx:47,ty:41,near:[[135,62,162,50,155],[69,106,63,130,136],[77,76,94,153,163],[41,138,75,154,152],[72,134,64,43,146]]},$e=Ye.N,we={p:{value:Fe},m:{value:null},at:{value:null},nr:{value:null},one:{value:null},r:{value:new kt},c:{value:1},g:{value:0},th:{value:0},tr:{value:0},rgb:{value:0},hv:{value:new Xe(-9,-9)}},ee=!1,he=null,me=null,w=mt(`varying vec2 v;uniform sampler2D p,m,at,nr,one;uniform vec4 r;uniform vec2 hv;uniform float c,g,th,tr,rgb;const float N=${$e}.;const vec2 TG=vec2(${Ye.tx}.,${Ye.ty}.);
    void main(){vec2 u=r.xy+v*r.zw,q=u*N,id=floor(q),f=q-id;vec3 k=pow(texture2D(p,u).rgb,vec3(2.2));
      if(g>0.){vec3 a=pow(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))),0).rgb,vec3(2.2));vec3 o=a;
        if(th>0.){int n=int(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))+vec2(N,0.)),0).r*255.+.5);vec3 av=pow(texelFetch(m,ivec2(n,int(N)),0).rgb,vec3(2.2));
          float l=max(0.,log2(240./c));vec2 e=vec2(.5)/vec2(240.,160.)*exp2(min(l,4.)),s=clamp(f,e,1.-e);vec3 t=textureLod(at,(vec2(mod(float(n),11.),floor(float(n)/11.))+s)/vec2(11.,${Math.ceil(Zr.length/11)}.),min(l,4.)).rgb;
          vec2 b=id-TG;if(abs(b.x)<2.5&&abs(b.y)<2.5){vec2 du=vec2(1.)/(c*5.);vec3 h=textureLod(nr,(b+2.+clamp(f,.004,.996))/5.,max(0.,log2(480./c))).rgb;t=mix(t,h,smoothstep(150.,240.,c));if(abs(b.x)+abs(b.y)<.5)t=mix(t,textureLod(one,f,max(0.,log2(1920./c))).rgb,smoothstep(300.,460.,c));}
          t=pow(t,vec3(2.2));vec3 x=t*mix(a/(av+.004),vec3(1.),.25);x=mix(a,x,.5+.35*th);o=mix(a,mix(x,t,tr),th);if(distance(id,hv)<.5)o*=1.25;}
        if(rgb>0.){vec3 bx=vec3(f.x,f.x-1./3.,f.x-2./3.)*3.,aw=vec3(3./c),in_=smoothstep(.09-aw,.09+aw,bx)*smoothstep(.09-aw,.09+aw,1.-bx);float hy=smoothstep(.07-2./c,.07+2./c,min(f.y,1.-f.y));vec3 gl=exp(-pow(abs(bx-.5)*1.25,vec3(2.)))*.10;vec3 led=o*(in_*hy*(2.75-.7*pow(abs(bx-.5)*2.,vec3(2.)))+gl)+vec3(.0016);o=mix(o,led,rgb);}
        float w=clamp(c*.02,.6,7.);vec2 d=min(f,1.-f)*vec2(c,c/1.5);float edge=smoothstep(w*.5-.6,w*.5+.6,min(d.x,d.y));o*=mix(1.,edge,smoothstep(16.,40.,c));k=mix(k,o,g);}
      gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`,we,{glslVersion:null}),_=R=>{let B=Math.min(.9090909090909091,.9090909090909091*tt/1.5),Q=B*1.5/tt,ge=$e**-R,_e=B*ge,Pe=Q*ge,je=(ge-1/$e)/(1-1/$e),Ct=Li((Ye.tx+.5)/$e,.5,je),it=Li((Ye.ty+.5)/$e,.5,je),st=Ie*Kt/(_e*$e),Zt=Ie/(_e*$e);me={x:Ct-_e/2,y:it-Pe/2,w:_e,h:Pe,css:Zt},we.r.value.set(me.x,me.y,_e,Pe),we.c.value=st;let Et=Ie/(B*$e),xn=Zt/Et;we.g.value=ee?Mi(1.02,1.35,xn):0,we.rgb.value=Mi(1.12,1.6,xn)*(1-Mi(2.7,4.3,xn)),we.th.value=Mi(2.3,3.5,xn),we.tr.value=Mi(2.9,5.2,xn),e.render(w,n)},N=[3.84,+gt("#room").dataset.h,+gt("#pixels").dataset.h],ce=R=>R<4?(R-N[0])*N[1]:(4-N[0])*N[1]+(R-4)*N[2],ie=R=>{let B=ce(5),Q=wn(ce(R)/B),ge=Q+.56*Math.sin(2*Math.PI*Q)/(2*Math.PI),_e=.32,Pe=.26,je=1-_e/2-Pe/2,Ct=st=>st*st*st*(1-st/2);return(ge<_e?_e*Ct(ge/_e):ge<1-Pe?ge-_e/2:je-Pe*Ct((1-ge)/Pe))/je*(xe+Math.log($e))},xe=1,ve=["archive","about","contact"],$=()=>innerWidth<innerHeight?"t":"w",J=()=>Promise.all(ve.map(R=>x(`${On}panels/${R}-${$()}.webp${Un}`))),pe=()=>Promise.all([W.loadAsync(On+"room.glb"+Un),A(10),Promise.all(f.map(R=>x(`${On}tex/${R}.webp${Un}`))),j(0),j(1),A(`s${$()}`),J()]),L=pe();L.catch(()=>{});let oe=async()=>{},K=null,be=null,Ee=()=>Promise.all([W.loadAsync(On+"cam3.glb"+Un),x(`${On}tex/grain.webp${Un}`)]),Ae=Ee().catch(()=>new Promise(R=>setTimeout(R,1500)).then(Ee)).then(async R=>(await oe(),R)).then(([R,B])=>{let Q=D(B);return K=pg(e,R,Q,Fe),K.size(tt),e.compileAsync?(e.toneMapping=vr,K.pose(.5),e.compileAsync(K.sc,K.cam).then(()=>(e.toneMapping=Jr,Q))):Q}),Ve=Promise.all([Ae,x(`${On}tex/desk.webp${Un}`),Promise.all(yd.map((R,B)=>x(zi(R,B%2?u:960)))),document.fonts?Promise.all(['400 40px "Cormorant Garamond"',"400 20px Inter"].map(R=>document.fonts.load(R))).catch(()=>{}):0]).then(async([R,B,Q])=>{await oe();let ge=Q.map(je=>D(je));for(let je of ge)e.initTexture(je),await q();let _e=Dg(e,{desk:S(B),grain:R,photos:ge,notes:yd.map(so),ani:s,phone:us,env:K.sc.environment});_e.place(...K.copy()),_e.size(tt),await q();let Pe=e.toneMapping;e.toneMapping=vr;for(let je of[[0,0,!1],[1,0,!0],[1,.5,!0],[.5,1,!0]])_e.draw(...je),await q();e.toneMapping=Pe,we.p.value=ge[3],be=_e,xe=_e.zr}),rt=async()=>{let[R,B,Q,ge]=await Promise.all([x(`${On}px/map.png${Un}`),x(`${On}px/atlas.webp${Un}`),x(zi(Sc[0],u)),Promise.all(Ye.near.flat().map(st=>x(zi(Zr[st].f,480))))]),_e=D(R,!1);_e.minFilter=_e.magFilter=un;let Pe=document.createElement("canvas");Pe.width=2400,Pe.height=1600;let je=Pe.getContext("2d");ge.forEach((st,Zt)=>{let Et=Math.max(480/st.width,320/st.height),xn=st.width*Et,Er=st.height*Et;je.save(),je.beginPath(),je.rect(Zt%5*480,Math.floor(Zt/5)*320,480,320),je.clip(),je.drawImage(st,Zt%5*480+(480-xn)/2,Math.floor(Zt/5)*320+(320-Er)/2,xn,Er),je.restore()}),we.m.value=_e,we.at.value=D(B),we.nr.value=D(Pe),we.one.value=D(Q),[_e,we.at.value,we.nr.value,we.one.value].forEach(st=>e.initTexture(st));let Ct=document.createElement("canvas");Ct.width=R.width,Ct.height=R.height;let it=Ct.getContext("2d",{willReadFrequently:!0});it.drawImage(R,0,0),he=it.getImageData(0,0,Ct.width,Ct.height),ee=!0};clearInterval(V);let te=null,Be=(R,B,Q,ge,_e,Pe,je)=>{P=1;let Ct=Object.fromEntries(f.map((It,_t)=>[It,S(Q[_t],{tile:!0})])),it=It=>({value:It}),st={A:it(U[0]),B:it(U[1]),PA:it(G[0]),PB:it(G[1]),LA:it(I[0]),LB:it(I[1]),LP:it(B),LS:it(Pe),m:it(0),wl:it(.7),sl:it(0),LK:it(M(1,1,It=>It.fillRect(0,0,1,1))),kl:it(0),LM:it(M(1,1,It=>It.fillRect(0,0,1,1))),ml:it(0),PT:it(null),pg:it(new kt)},Zt=`uniform sampler2D PA,PB,LA,LB,LP,LS,LK,LM,PT; uniform float m,wl,sl,kl,ml; uniform vec4 pg; const float PX_=${(a-.4).toFixed(2)}; const vec3 PC=vec3(0.,${h},${-r+.02}); const vec2 PS=vec2(${c},${l});
    vec3 dec(vec3 v){ return v*v*v*8.; } vec3 pad(vec2 u,float l){ u=.5+(vec2(u.x,1.-u.y)-.5)*.5; return mix(textureLod(PA,u,l).rgb,textureLod(PB,u,l).rgb,m); }`,Et=It=>new tn({uniforms:{...st,map:it(It.map||null),tint:it(new et(...It.tint||[1,1,1])),sc:it(new Xe(...It.sc||[1,1])),fl:it(0)},defines:{...It.page&&{PAGE:1},...It.map&&{MAP:1},...It.gloss&&{GLOSS:It.gloss.toFixed(3),ROUGH:It.rough.toFixed(3)}},vertexShader:"attribute vec2 uv1; varying vec3 vP,vN; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${Zt} uniform sampler2D map; uniform vec3 tint; uniform vec2 sc; uniform float fl; varying vec3 vP,vN; varying vec2 vU,vL;
    void main(){ vec3 al=tint;
      #ifdef MAP
      vec3 tx=texture2D(map,vec2(mix(vU.x,1.-vU.x,fl),vU.y)*sc).rgb; al*=tx;
      #endif
      vec3 c=al*(mix(dec(texture2D(LA,vL).rgb),dec(texture2D(LB,vL).rgb),m)+wl*dec(texture2D(LP,vL).rgb)+sl*dec(texture2D(LS,vL).rgb)+kl*dec(texture2D(LK,vL).rgb)+ml*dec(texture2D(LM,vL).rgb));
      #ifdef PAGE
      c*=.62+.38*abs(normalize(vN).y);
      #endif
      #ifdef GLOSS
      { vec3 V=normalize(vP-cameraPosition),N=normalize(vN); float g=1.;
        #ifdef MAP
        g=.55+1.6*smoothstep(.02,.22,dot(tx,vec3(.33)));
        #endif
        vec3 Q=reflect(V,N); if(Q.z<-.03){ float t=(PC.z-vP.z)/Q.z; vec3 h=vP+Q*t; vec2 u=(h.xy-PC.xy)/PS+.5; float s=t*ROUGH, l=clamp(log2(s*115.),0.,7.); vec3 r=vec3(0.); for(int i=-3;i<=3;i++){ float k=float(i)/3.; r+=pad(u+vec2(0.,k*s*1.5),l)*(1.-.75*k*k); } r/=4.67;
          float f=.05+.95*pow(1.-clamp(-dot(V,N),0.,1.),5.); c+=r*f*g*GLOSS; }
        if(sl>0.&&Q.x>.03){ float t=(PX_-vP.x)/Q.x; vec3 h=vP+Q*t; float s=t*ROUGH,l=clamp(log2(s*90.),0.,6.); vec3 r=vec3(0.); for(int i=-2;i<=2;i++){ float k=float(i)/2.; vec2 u=vec2((h.z-pg.x)/pg.y,(h.y+k*s*1.5-pg.z)/pg.w)+.5; r+=textureLod(PT,u,l).rgb*step(abs(u.x-.5),.5)*step(abs(u.y-.5),.5)*(1.-.6*k*k); } r/=3.5; r=pow(r,vec3(2.2)); float f=.05+.95*pow(1.-clamp(-dot(V,N),0.,1.),5.); c+=r*f*g*GLOSS*sl; } }
      #endif
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),xn={floor:Et({map:Ct.floor,sc:[.42,.42],tint:[1.5,1.45,1.4],gloss:6.5,rough:.017}),wall:Et({map:Ct.wall,sc:[.55,.55],tint:[1.6,1.6,1.6],gloss:.8,rough:.1}),rib:Et({tint:[.05,.047,.045],gloss:1.5,rough:.06}),desk:Et({map:Ct.desk,sc:[.6,.9],tint:[1.25,1.2,1.15],gloss:1.1,rough:.05}),dark:Et({tint:[.02,.02,.021],gloss:.8,rough:.08}),paper:Et({tint:[.6,.57,.52]}),box:Et({map:Ct.desk,sc:[.6,.9],tint:[1.1,1.05,1]}),seat:Et({tint:[.055,.052,.05],gloss:.9,rough:.1}),steel:Et({tint:[.42,.41,.39],gloss:1.6,rough:.05}),ring:Et({tint:[.03,.03,.031],gloss:1.2,rough:.07}),brass:Et({tint:[.46,.33,.17],gloss:2.4,rough:.05}),lamp:Et({tint:[.8,.7,.56]}),shade:Et({tint:[.1,.115,.1],gloss:2,rough:.05}),leather:Et({tint:[.03,.022,.018],gloss:.6,rough:.1}),cloth1:Et({tint:[.16,.19,.24]}),cloth2:Et({tint:[.24,.15,.09]})},Er={};R.scene.updateMatrixWorld(!0),R.scene.traverse(It=>{if(It.isMesh){let _t=It.material.name;It.material=xn[_t]||xn.dark,Er[_t]=It}}),t.add(R.scene);let gi=new tn({uniforms:st,toneMapped:!1,vertexShader:"varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D A,B; uniform float m; varying vec2 vU;
    void main(){ gl_FragColor=vec4(mix(texture2D(A,vU).rgb,texture2D(B,vU).rgb,m),1.);
#include <colorspace_fragment>
}`}),Wt=new ht(new gn(c,l),gi);Wt.position.set(0,h,-r+.02),t.add(Wt);let zn=new ht(new gn(c*1.9,l*1.9),new tn({transparent:!0,depthWrite:!1,blending:Wr,toneMapped:!1,uniforms:st,vertexShader:"varying vec2 vU; void main(){ vU=.5+(uv-.5)*1.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Zt} varying vec2 vU; void main(){ vec2 d=max(abs(vU-.5)-.5,0.); float o=step(1e-6,d.x+d.y); vec3 c=pad(vU,4.5)*.5+pad(vU,5.8)*.5; vec2 e=smoothstep(.95,.6,abs(vU-.5)); gl_FragColor=vec4(pow(c,vec3(.6))*.20*o*e.x*e.y,1.); }`}));zn.position.set(0,h,-r+.1),t.add(zn);let ni=a-.4,li=new qt,ia=new Pn({color:"#0d0c0b"}),Qt=new Pn({color:"#2b2621"}),rr=new Pn({color:new et(2.2,1.65,1.05)});t.add(li);let sa=[],Cs=(It,_t)=>{let Kn=S(It),es=new qt,Gi=new tn({toneMapped:!1,uniforms:{map:it(Kn),k:it(1)},vertexShader:"varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float k; varying vec2 vU; void main(){ gl_FragColor=vec4(texture2D(map,vU).rgb*k,1.);
#include <colorspace_fragment>
}`}),ts=new ht(new gn(_t.w,_t.h),Gi),Gn=(ra,aa,co,oa,Ps,Ic,jh)=>{let ar=new ht(new Zn(ra,aa,co),jh);return ar.position.set(oa,Ps,Ic),es.add(ar),ar},jn=.035;ts.position.z=.012,es.add(ts),Gn(_t.w+jn*2,_t.h+jn*2,.1,0,0,-.055,ia);for(let[ra,aa,co,oa]of[[_t.w+jn*2,jn,0,_t.h/2+jn/2],[_t.w+jn*2,jn,0,-_t.h/2-jn/2],[jn,_t.h,_t.w/2+jn/2,0],[jn,_t.h,-_t.w/2-jn/2,0]])Gn(ra,aa,.03,co,oa,.01,Qt);return Gn(_t.w*.46,.045,.045,0,_t.h/2+.2,.17,Qt),Gn(_t.w*.43,.012,.028,0,_t.h/2+.173,.175,rr),Gn(.02,.02,.22,0,_t.h/2+.19,.06,Qt),es.userData={pic:ts,M:Gi,t:Kn,w:_t.w,h:_t.h},e.initTexture(Kn),es},Is=It=>{li.clear();let _t=lt();sa=It.map((Gi,ts)=>{let Gn=Cs(Gi,_t);return Gn.position.set(ni,_t.y,_t.z[ts]),Gn.rotation.y=-Math.PI/2,li.add(Gn),Gn});let Kn=_t.z[2]-_t.z[0]+_t.w,es=M(1024,Math.max(64,Math.round(1024*_t.h/Kn)),Gi=>{Gi.fillStyle="#000",Gi.fillRect(0,0,1024,1024),It.forEach((ts,Gn)=>{let jn=1024/Kn;Gi.drawImage(ts,(_t.z[Gn]-_t.z[0])*jn,0,_t.w*jn,_t.h*jn)})});es.flipY=!1,st.PT.value=es,st.pg.value.set((_t.z[0]+_t.z[2])/2,Kn,_t.y,-_t.h),li.updateMatrixWorld(!0)};Is(je),[B,Pe,...Object.values(Ct)].forEach(It=>e.initTexture(It));let ps=new ht(new qo(.17,.2,56),new Pn({color:"#E8E0D0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));ps.rotation.x=-Math.PI/2,ps.position.y=.012,ps.visible=!1,t.add(ps);let vi=[];return{U:st,room:Et,common:Zt,wallP:Wt,parts:Er,hang:Is,behind:(It,_t)=>{let Kn=Cs(It,{w:2.2,h:1.4666666666666668});Kn.position.set((_t-1)*2.58,2.55,-.06),Kn.rotation.y=Math.PI,t.add(Kn),Kn.updateMatrixWorld(!0),vi[_t]=Kn,C(Kn.userData.t)},glow:It=>{C(It),st.LK.value=It},ring:ps,backs:vi,get panels(){return sa}}},lt=()=>{let R=tt<1,B=R?1.02:2.45,Q=R?B*844/390:B*900/1440,ge=R?.2:.34,_e=-o;return{w:B,h:Q,y:R?2.48:2.55,z:[-1,0,1].map(Pe=>_e+Pe*(B+ge)),span:B*3+ge*2}},Ie,dt,tt,Kt=1,nn=[],Ln=[],Fi=R=>B=>{let Q=0;for(;Q<R.length-2&&B>R[Q+1][0];)Q++;let ge=R[Q],_e=R[Q+1],Pe=wn((B-ge[0])/(_e[0]-ge[0])),je=Pe*Pe*Pe*(Pe*(Pe*6-15)+10);return ge.map((Ct,it)=>Li(Ct,_e[it],je))},Dn=()=>{Ie=i.clientWidth,dt=i.clientHeight,tt=Ie/dt,e.setPixelRatio(Kt),e.setSize(Ie,dt,!1);let R=tt<1?60:47,B=Math.tan(R*Math.PI/360),Q=r-.02,ge=Q-Math.min(l/1.1,c/1.1/tt)/(2*B),_e=Math.max(7.9,c*(tt<1?1.41:1.05)/(2*B*tt)),Pe=tt<1?_e:Math.max(_e,c/Math.max(.3,1-2*Math.min(330,Ie*.3)/Ie)/(2*B*tt)),je=Math.max(.35,r-Pe),Ct=_e>r-.37?2*Math.atan(c*(tt<1?1.41:1.05)/(2*tt*(r-.37)))*180/Math.PI:R,it=tt<1?1.45:2.2;le.size(i.width,i.height,tt),K&&K.size(tt),tt<1!==X&&(X=tt<1,te&&Promise.all([J(),A(`s${$()}`)]).then(([Wt,zn])=>{te.hang(Wt),te.U.LS.value=zn}).catch(()=>{}));let st=lt(),Zt=-3.9,Et=a-.4-Zt,xn=Math.max(st.span*1.1/2/(Et*tt),st.h*(tt<1?1.5:1.75)/2/Et),Er=2*Math.atan(xn)*180/Math.PI;Ln=Wt=>{let zn=gi(Wt),ni=wn((Wt-Z[0])/(Z[1]-Z[0])),li=ni*ni*ni*(ni*(ni*6-15)+10);return li<=0?zn:[Wt,Li(zn[1],o,li),Li(zn[2],st.y-(tt<1?.3:.12),li),2*Math.atan(Li(Math.tan(zn[3]*Math.PI/360),xn,li))*180/Math.PI,Zt*li,-Math.PI/2*li]};let gi=Fi([[5,ge,h,R],[5.56,je,it,Ct],[9,je,it,Ct]]);be&&(be.size(tt),xe=be.zr),nn=tr("main section").map(Wt=>(Wt.style.height=Wt.dataset.h+"vh",{e:Wt,caps:tr(".cap",Wt).map(zn=>({c:zn,a:+(zn.dataset.in||0),b:+(zn.dataset.out||1),o:-1}))})),nn.forEach(Wt=>{Wt.y=Wt.e.offsetTop,Wt.h=Wt.e.offsetHeight})},En=[Math.min(devicePixelRatio||1,us?2:1.75),1.4,1.15,.95,.78].filter((R,B,Q)=>!B||R<Q[0]),Gt=0,Xn=0,As=0;Kt=En[0],Dn();let rn=new URLSearchParams(location.search).has("full"),Ut=R=>{rn||(Xn=wn(Xn+(R>21?R/16:-1.2),0,200),Xn>90&&Gt<En.length-1&&(Kt=En[++Gt],Xn=0,le.level(Gt),Dn()))};addEventListener("resize",()=>{(i.clientWidth!==Ie||i.clientHeight!==dt)&&Dn()});let Jt=R=>{let B=nn.length-1;for(let Q=B;Q>=0;Q--)if(R>=nn[Q].y)return Q+wn((R-nn[Q].y)/(Q===B?Math.max(1,nn[Q].h-innerHeight):nn[Q].h));return 0},Bn=R=>{let B=Math.min(nn.length-1,Math.floor(R));return nn[B].y+(R-B)*(B===nn.length-1?nn[B].h-innerHeight:nn[B].h)},Tn=+gt("#camera").dataset.h,Si=+gt("#room").dataset.h,wi=[3.42,3.8],Hi=R=>{let B=R<3?(R-3)*Tn:(R-3)*Si,Q=wn((B+34)/(34+.37*Si)),ge=Q*Q*Q*(Q*(Q*6-15)+10),_e=wn((R-wi[0])/(wi[1]-wi[0])),Pe=Li(-.06,1,ge),je=R>N[0]?1-ie(R)/xe:1;return[R>N[0]?je:Pe,Li(_e,_e*_e*(3-2*_e),.5)]},xt=0,An=0,bn=0,dn=null,y={u:0,on:!1},z=.3,re=[6,7],Z=[8.16,8.86],Y=R=>re.reduce((B,Q)=>B+wn((R-Q)/z),0),Oe=()=>Math.round(Math.min(Y(xt),P))%d,Ge={on:!1,a:2,b:2,t0:0,at:2,busy:!1,now(){let R=wn((performance.now()-this.t0)/650);return R>=1&&(this.a=this.b),{a:this.a,b:this.b,m:this.a===this.b?0:R*R*(3-2*R)}},async go(R){if(this.busy)return;this.busy=!0;let B=(this.at+R+io.length)%io.length;try{U[B]||await j(B),this.a=this.b,this.b=B,this.t0=performance.now(),this.at=B,this.on=!0,Le()}catch{}setTimeout(()=>{this.busy=!1},660)}},Le=()=>{};function Ue(R){e.clear();let B=te&&te.U,Q=R>=N[0]&&R<5?ie(R)-xe:-1,ge=Q>0;if(R>2.79&&R<5&&be&&!ge){let Pe=e.toneMapping;e.toneMapping=vr,be.draw(...Hi(R),R>=3),e.toneMapping=Pe}if(R>=5&&te){let Pe=Y(R);Pe=Math.min(Pe,P);let je=Math.min(d-1,Math.floor(Pe)),Ct=(je+1)%d,it=U[Ct]?Ct:je,st=Pe-je;if(B.A.value=U[je],B.B.value=U[it],B.PA.value=G[je],B.PB.value=G[it],B.LA.value=I[je],B.LB.value=I[it],B.m.value=st*st*(3-2*st),Ge.on){let Et=Ge.now();B.A.value=U[Et.a],B.B.value=U[Et.b],B.PA.value=G[Et.a],B.PB.value=G[Et.b],B.LA.value=I[Et.a],B.LB.value=I[Et.b],B.m.value=Et.m}let Zt=Ln(R);if(B.sl.value=Mi(8,8.7,R)*2.2,n.position.set(Zt[4]||0,Zt[2],-Zt[1]),n.rotation.set(0,Zt[5]||0,0),n.fov=Zt[3],n.aspect=tt,dn||$t>.001){let Et=dn?dn.at():{p:Fn(0),e:.2*$t*$t*(3-2*$t)};n.position.lerp(Et.p,Et.e),n.fov=2*Math.atan(Math.tan(Zt[3]*Math.PI/360))*180/Math.PI}y.u>0&&y.pose(),n.updateProjectionMatrix(),n.updateMatrixWorld(),e.render(t,n)}ge?_(Math.min(1,Q/Math.log($e))):me=null,R<2?F(R):R<3&&(K?(K.pose(Ne(R)),e.toneMapping=vr,e.clearDepth(),e.render(K.sc,K.cam),e.toneMapping=Jr):F(1.999));let _e=R>=5&&!te||R>2.86&&R<5&&!be||R>2.02&&R<3&&!K;_e!==at&&(at=_e,document.body.classList.toggle("wait",_e))}let at=!1,bt=new ec,At=new O,nt=()=>{let R=At.set(-c/2,l/2,0).applyMatrix4(te.wallP.matrixWorld).project(n).clone(),B=At.set(c/2,-l/2,0).applyMatrix4(te.wallP.matrixWorld).project(n),Q=(R.x+1)/2*Ie,ge=(1-R.y)/2*dt;return{x:Q,y:ge,w:(B.x+1)/2*Ie-Q,h:(1-B.y)/2*dt-ge}};function Rt(R,B){if(xt>=Ce-.01&&xt<2.03)return{f:qh,a:1.5,rect:()=>{let Pe=Math.max(Ie/1.5,dt);return{x:(Ie-Pe*1.5)/2,y:(dt-Pe)/2,w:Pe*1.5,h:Pe}}};if(me){if(me.css<38||!he)return null;let Pe=Math.floor((me.x+(R+1)/2*me.w)*$e),je=Math.floor((me.y+(1-B)/2*me.h)*$e);if(Pe<0||je<0||Pe>=$e||je>=$e)return null;let Ct=he.data[(je*he.width+Pe+$e)*4],it=Zr[Ct];return{f:it.f,a:it.w/it.h,cell:[Pe,je],rect:()=>me?{x:(Pe/$e-me.x)/me.w*Ie,y:(je/$e-me.y)/me.h*dt,w:me.css,h:me.css/1.5}:null}}if(xt>=3.2&&xt<5&&be){let Pe=be.hit(R,B,Ie,dt);return Pe&&{f:yd[Pe.n],a:1.5,rect:Pe.rect}}if(xt<5||xt>8.2||!te)return null;let{wallP:Q,parts:ge}=te;bt.setFromCamera(At.set(R,B,0),n);let _e=bt.intersectObjects([Q,...Object.values(ge)],!1)[0];return _e&&_e.object===Q?{f:Sc[Oe()],a:1.5,rect:nt}:null}let on=new Xe,jt=!1,Vt=null;addEventListener("pointermove",R=>{on.set(R.clientX/Ie*2-1,1-R.clientY/dt*2),jt=R.pointerType==="mouse"},{passive:!0}),addEventListener("pointerdown",R=>{Vt=[R.clientX,R.clientY]}),addEventListener("click",R=>{if(R.target.closest("a,button,#view,#label,#credit,#panels,#jump")||Td||!Vt||Math.hypot(R.clientX-Vt[0],R.clientY-Vt[1])>8||R.target.closest("#dots,#card,#tour,#print"))return;let B=Rt(R.clientX/Ie*2-1,1-R.clientY/dt*2);if(y.on)return y.tap(R);B&&(cn(),_d(B.f,B.a,B.rect))});let ti={top:0,end:9},Ze=gt("#play"),Rn=!1,Nt=0,Ni=R=>{y.drop&&y.drop(),scrollTo(0,R),An=scrollY,bn=0,xt=Jt(An)},cn=()=>{Rn&&(Rn=!1,Ze.textContent="Play")};Ze.onclick=()=>{if(Rn)return cn();Rn=!0,Ze.textContent="Pause",Nt=scrollY,Jt(Nt)>8.95&&(Ni(0),Nt=0)};for(let R of["wheel","touchstart"])addEventListener(R,cn,{passive:!0});addEventListener("keydown",R=>{/Arrow|Page|Home|End/.test(R.key)&&cn()}),tr('a[href="#top"]').forEach(R=>R.addEventListener("click",B=>{B.preventDefault(),cn(),Di.wipe(()=>Ni(0))}));let nr=tr("#panels a"),Qi=new O,fs=R=>{let{w:B,h:Q}=R.userData,ge=Qi.set(-B/2,Q/2,.012).applyMatrix4(R.matrixWorld).project(n).clone(),_e=Qi.set(B/2,-Q/2,.012).applyMatrix4(R.matrixWorld).project(n);return{x:(ge.x+1)/2*Ie,y:(1-ge.y)/2*dt,w:(_e.x-ge.x)/2*Ie,h:(ge.y-_e.y)/2*dt}},Ot=()=>{let R=te&&xt>8.74,B=R?Mi(8.74,8.88,xt)*(dn?0:wn(1-y.u*4)):0,Q=gt("#panels");Q.style.opacity=B,Q.classList.toggle("live",B>.02),gt("#credit").style.opacity=B,gt("#credit").classList.toggle("live",B>.02);{let ge=B*(1-wn($t*6)),_e=gt("#look");_e.style.opacity=ge,_e.classList.toggle("live",ge>.3)}B>0&&te.panels.forEach((ge,_e)=>{let Pe=fs(ge),je=nr[_e];je.style.transform=`translate(${Pe.x.toFixed(1)}px,${Pe.y.toFixed(1)}px)`,je.style.width=Pe.w.toFixed(1)+"px",je.style.height=Pe.h.toFixed(1)+"px"})},Fn=R=>{let B=te.panels[R],{w:Q,h:ge}=B.userData,_e=Math.tan(Ln(9)[3]*Math.PI/360),Pe=Math.min(Q/(2*_e*tt),ge/(2*_e))*.998;return new O(a-.412-Pe,B.position.y+ge/2-_e*Pe,B.position.z)},ci=R=>R*R*R*(R*(R*6-15)+10),ln=(R,B,Q,ge=0)=>{let _e=te.panels[R],Pe=performance.now(),je=950,Ct=Fn(R),it=!1;dn={at:()=>{let st=wn((performance.now()-Pe)/je),Zt=B>0?st:1-st,Et=ge?Li(ge,1,st*st*(3-2*st)):ci(Zt);return _e.userData.M.uniforms.k.value=1,st>=1&&!it&&(it=!0,B<0&&(dn=null),Q&&Q()),{p:Ct,e:Et}}}},Cn=(R,B)=>{dn||!te||(cn(),ln(R,1,()=>{try{sessionStorage["room-in"]=R}catch{}setTimeout(()=>Ed(nr[R].href),30)},B))};nr.forEach((R,B)=>{R.addEventListener("click",ge=>{Vg(ge)||(ge.preventDefault(),Cn(B))});let Q=ge=>()=>{te&&te.panels[B]&&!dn&&(te.panels[B].userData.M.uniforms.k.value=ge)};R.addEventListener("pointerenter",Q(1.25)),R.addEventListener("focus",Q(1.25)),R.addEventListener("pointerleave",Q(1)),R.addEventListener("blur",Q(1))}),addEventListener("pageshow",R=>{R.persisted&&(Di.reset(),dn&&ln(+(sessionStorage["room-in"]||0),-1))});let $t=0,kn=0,ds=!1,ro=0,wc=0,wr=null,Rs=gt("#pull"),Id=gt("span",Rs),Wg=gt(".v",Rs),na=()=>!y.on&&y.u===0&&Jt(scrollY)>8.998&&xt>8.97;addEventListener("wheel",R=>{let B=performance.now(),Q=B-ro;if(ro=B,!na()||!vn.hidden||dn||R.ctrlKey){kn=0,ds=!1;return}if(R.deltaY<0){kn=Math.max(0,kn+R.deltaY/500);return}if(!ds&&Q<140&&B-wc<900)return;ds=!0;let ge=R.deltaMode===1?33:R.deltaMode===2?innerHeight:1;kn=Math.min(1,kn+Math.min(110,R.deltaY*ge)/1e3)},{passive:!0}),addEventListener("touchstart",R=>{wr=null,kn=0,ds=R.touches.length===1&&!R.target.closest("#parts,#view")},{passive:!0}),addEventListener("touchmove",R=>{if(!ds||dn||!vn.hidden)return;if(!na()){wr=null,kn=0;return}let B=R.touches[0].clientY;wr===null&&(wr=B),kn=wn((wr-B-12)/(innerHeight*.3))},{passive:!0});let Xh=()=>{let R=$t>.97&&kn>=1;ds=!1,wr=null,kn=0,R&&Cn(0,.2)};addEventListener("touchend",()=>{ds&&Xh()},{passive:!0}),addEventListener("touchcancel",()=>{ds=!1,kn=0});let Ec=!1;addEventListener("keydown",R=>{!/^(ArrowDown|PageDown| )$/.test(R.key)||!na()||!vn.hidden||R.target.closest("a,button")||performance.now()-wc<500||(Ec=ds=!0,kn=Math.min(1,kn+(R.repeat?.045:.2)))}),addEventListener("keyup",()=>{Ec&&(Ec=!1,Xh())});let qg=R=>{let B=performance.now();if(na()||(wc=B),ds&&!Ec&&wr===null&&ro&&B-ro>240&&(ro=0,Xh()),dn){Rs.style.opacity=0,$t=0;return}$t+=wn((kn-$t)*(1-Math.exp(-R/110)),-.05,R/480),$t<.001&&!kn&&($t=0),kn>=1&&$t>.985&&($t=1);let Q=na()&&!$t&&B-wc>700?1:0;Rs._o=(Rs._o||0)+(($t?1:Q*.85)-(Rs._o||0))*(1-Math.exp(-R/120)),Rs.style.opacity=Rs._o.toFixed(3),Wg.style.strokeDashoffset=(1-$t).toFixed(4);let ge=$t>.97;Rs.classList.toggle("full",ge);let _e=ge?"Let go to open the Archive":"Keep scrolling for the Archive";Id.textContent!==_e&&(Id.textContent=_e)};{let B=[-1.5,1.7,-o],Q=-Math.PI/2,ge=gt("#look"),_e=gt("#roam"),Pe=gt("span",_e),je=gt("#roam > button"),Ct=matchMedia("(hover: none)").matches;Pe.textContent=Ct?"Drag to look around. Tap the floor to walk, tap things to use them.":"Scroll or drag to look around. Click the floor to walk, click things to use them.";let it=new O,st=new O,Zt=new O,Et=new O,xn=[a-1.25,-(r-1.6),-1],Er=fe=>fe*fe*(3-2*fe),gi=Q,Wt=Q,zn=0,ni=0,li=0,ia=0,Qt=null,rr=null,sa=null,Cs=0,Is=0,ps=0,vi=null,ft=null,hn=null,It=null,_t=3.4,Kn=null,es=(fe,Se,Je,Qe,Pt)=>{let zt=fe-Se,Bt=(Je+Qe*zt)*Pt,sn=Math.exp(-Qe*Pt);return[Se+(zt+Bt)*sn,(Je-Qe*Bt)*sn]},Gi=()=>Math.tan((tt<1?72:56)*Math.PI/360),ts=fe=>gi+((fe-gi+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,Gn=async()=>{for(let fe=0;fe<250;fe++){if(performance.now()-Kh>350&&Math.abs(bn)<4&&!dn&&(y.on?y.u===1&&!Qt&&Math.abs(li)+Math.abs(ia)+Zt.length()<.03:!y.u))return;await new Promise(Je=>setTimeout(Je,60))}},jn=[[-1.35,-4.75,1.05],[-.35,-5.15,1],[1.55,-6.3,.75],[-4,-12,.85],[3.6,-11.7,.85],[-.6,-12.55,.75],[.6,-12.55,.75]],ra=(fe,Se)=>{for(let Je=0;Je<3;Je++)for(let[Qe,Pt,zt]of jn){let Bt=fe-Qe,sn=Se-Pt,Ei=Math.hypot(Bt,sn)||.001;Ei<zt&&(fe=Qe+Bt/Ei*zt,Se=Pt+sn/Ei*zt)}return[wn(fe,-xn[0],xn[0]),wn(Se,xn[1],xn[2])]},aa=(fe,Se)=>{let[Je,Qe]=ra(fe,Se);ft&&lo(),st.set(Je,1.7,Qe),_t=3.4},co=()=>(hn||(hn=Bg({R:e,scene:t,ready:te,src:zi,image:x,tex:S,note:so,title:Se=>{let Je=so(Se);return Je?Je.t:Md(Se)},LIB:Zr,ani:s,phone:us,calm:Gn,W:a,root:On,V:Un,pages:xd,open:(Se,Je,Qe)=>_d(Se,Je,Qe||(()=>null)),rect:(Se,Je,Qe)=>Lc(Se,Je,Qe),asp:()=>tt,tan:Gi,slide:{go:Se=>Ge.go(Se),get at(){return Ge.at},rect:()=>Lc(te.wallP,c,l)()},again:()=>ft&&ar(ft),leave:Se=>Di.close(()=>Ed(Se)),shot:t0,gear:async()=>{let[Se,Je,Qe,Pt,zt]=await Promise.all([fetch(`${On}gear.bin${Un}`,{signal:AbortSignal.timeout(6e4)}).then(sn=>{if(!sn.ok)throw new Error("gear");return sn.arrayBuffer()}),x(`${On}lshelf.webp${Un}`),x(zi("Japan/IMG_5931",480)),x(`${On}tex/desk.webp${Un}`),x(`${On}tex/grain.webp${Un}`)]);await Gn();let Bt=Fg(Se);return await q(),Ng(e,Bt,{desk:S(Pt),grain:D(zt),light:S(Je,{data:!0}),screen:S(Qe),ani:s})},body:()=>K.copy()[0]}),hn.AL.on=Le,hn.all.then(async()=>{await Gn(),e.compileAsync&&await e.compileAsync(t,n).catch(()=>{}),Bd()})),hn.all);y.load=()=>sa||!te||(sa=Gn().then(()=>Promise.all([A("bk"),A("lp"),...kg.map(fe=>x(zi(fe,960)))])).then(async([fe,Se,...Je])=>{C(Se),te.U.LM.value=Se;for(let Qe=0;Qe<Je.length;Qe++)await Gn(),te.behind(Je[Qe],Qe),await new Promise(Pt=>setTimeout(Pt,60));await Gn(),te.glow(fe),Cs=.001,await co()}).catch(fe=>{console.warn(fe),sa=null})),y.enter=()=>{y.on||dn||!te||!na()||(cn(),y.load(),rr=null,y.on=!0,y.sy=scrollY,Ge.a=Ge.b=Ge.at=Oe(),gi=Wt=Q,zn=ni=li=ia=0,it.set(...B),st.copy(it),Zt.set(0,0,0),Is=0,_e.classList.add("on"),Pe.style.opacity="",document.body.classList.add("roam"),je.focus({preventScroll:!0}),Bd())};let oa=()=>{y.on=!1,Qt=null,ft=null,Le(),_e.classList.remove("on"),document.body.classList.remove("roam"),document.documentElement.style.cursor="",te&&(te.ring.visible=!1)};y.leave=fe=>{y.on&&(ft&&ft.leave&&ft.leave(),oa(),rr=fe||null,gi-=2*Math.PI*Math.round((gi-Q)/(2*Math.PI)),Wt=gi,ni=0,st.copy(it),fe||ge.focus({preventScroll:!0}))},y.drop=()=>{y.on&&(ft&&ft.leave&&ft.leave(),oa()),y.u=0,rr=null,Ge.on=!1},y.pose=()=>{let fe=ci(y.u);n.position.lerp(it,fe),n.rotation.set(zn*fe,Li(n.rotation.y,gi,fe),0),n.fov=2*Math.atan(Li(Math.tan(n.fov*Math.PI/360),Gi(),fe))*180/Math.PI},y.step=fe=>{let Se=fe/1e3;if(Cs>0&&Cs<1&&(Cs=Math.min(1,Cs+Se*1.4)),te&&(te.U.kl.value=Cs*2.2*ci(y.u)),!y.on&&!y.u)return;if(hn&&hn.step(fe),y.on&&Jt(scrollY)<8.97&&y.leave(),y.u=wn(y.u+(y.on?Se:-Se)/.95),!y.u&&(Ge.on=!1,rr)){let Qe=rr;rr=null,Qe()}let Je=Qt?30:ft?5:9;[gi,li]=es(gi,Wt,li,Je,Se),[zn,ia]=es(zn,ni,ia,Je,Se);for(let Qe of["x","y","z"])[it[Qe],Zt[Qe]]=es(it[Qe],st[Qe],Zt[Qe],_t,Se);if(te){let Qe=te.ring,Pt=!ft&&Math.hypot(it.x-st.x,it.z-st.z)>.25,zt=y.on&&y.u>.9&&!ft&&(Pt||vi&&vi.floor)?1:0;ps+=(zt-ps)*(1-Math.exp(-fe/90)),Qe.visible=ps>.01,Qe.material.opacity=ps*.75,Pt?Qe.position.set(st.x,.012,st.z):vi&&vi.floor&&Qe.position.set(vi.x,.012,vi.z)}Zg()};let Ps=gt("#card"),Ic=gt("#dots"),jh=gt("#tour");Le=()=>{let fe=y.on&&ft&&ft.card;if(Ps.classList.toggle("on",!!fe),_e.classList.toggle("busy",!!fe),!fe)return;let Se=ft.card(),Je=Ps.contains(document.activeElement)?document.activeElement.textContent:null;gt("h2",Ps).textContent=Se.t,gt("p",Ps).textContent=Se.p;let Qe=([Bt,sn,Ei,pn])=>{let ns=document.createElement("button");return ns.type="button",ns.textContent=Bt,ns.disabled=!!Ei,pn&&(ns.className="soft"),ns.onclick=()=>{sn(),setTimeout(Le,0)},ns},Pt=Se.b.map(Qe),zt=Qe(["Step back",()=>lo()]);zt.className="back",gt(".row",Ps).replaceChildren(...Pt,zt),Je&&([...Pt,zt].find(sn=>sn.textContent===Je&&!sn.disabled)||zt).focus({preventScroll:!0})};let ar=fe=>{let Se=fe.pose();st.copy(Se.p),Wt=ts(Se.yaw),ni=Se.pit,_t=3.8},Pc=(fe,Se)=>{if(fe.act){ft&&lo(),fe.act();return}if(ft===fe){fe.tap&&Se&&fe.tap(Se),setTimeout(Le,0);return}ft&&ft.leave&&ft.leave(),ft||(It=[st.x,st.z,Wt]),ft=fe,fe.enter&&fe.enter(Se),ar(fe),Is=3,Pe.style.opacity=0,Le()},lo=()=>{if(!ft)return;ft.leave&&ft.leave();let fe=[st.x,st.z];ft=null,ni=0,_t=3.4;let[Se,Je]=ra(...It||fe);st.set(Se,1.7,Je),It&&(Wt=ts(It[2])),It=null,Le(),Ps.contains(document.activeElement)&&je.focus({preventScroll:!0})},Yh=0,Bd=()=>{if(!hn||Yh===hn.spots.length)return;Yh=hn.spots.length;let fe=["gear","album","projector","lamp","globe","tripod","prints"],Se=hn.spots.slice().sort((Je,Qe)=>fe.indexOf(Je.id)-fe.indexOf(Qe.id));Ic.replaceChildren(...Se.map(Je=>{let Qe=document.createElement("button");return Qe.type="button",Qe.tabIndex=-1,Qe.innerHTML="<i></i><span></span>",Qe.lastChild.textContent=Je.name,Qe.onclick=()=>Je.act?Je.act():Pc(Je),Je.el=Qe,Qe})),jh.replaceChildren(...Se.map(Je=>{let Qe=document.createElement("button");return Qe.type="button",Qe.textContent=Je.name,Qe.onclick=()=>{if(!Je.act)return Pc(Je);Je.act();let Pt=Je.dot,zt=it.x-Pt.x,Bt=it.z-Pt.z;Wt=ts(Math.atan2(zt,Bt)),ni=0},Qe}))},Zg=()=>{if(!hn||!Yh)return;let fe=y.on&&y.u>.9&&!ft&&vn.hidden?1:0;if(Ic.classList.toggle("on",!!fe),!!fe)for(let Se of hn.spots){if(!Se.el)continue;let Je=Et.copy(Se.dot).project(n),Qe=Se.dot.distanceTo(n.position),Pt=Je.z<1&&Math.abs(Je.x)<1.02&&Math.abs(Je.y)<1.02,zt=Math.abs(Je.x)<.55&&Qe<9?1:0;Se.el.style.opacity=Pt?1:0,Se.el.style.pointerEvents=Pt?"auto":"none",Se.el.classList.toggle("near",!!zt),Pt&&(Se.el.style.transform=`translate(${((Je.x+1)/2*Ie).toFixed(1)}px,${Math.max(118,(1-Je.y)/2*dt).toFixed(1)}px)`)}},Lc=(fe,Se,Je)=>()=>{let Qe=[],Pt=[];for(let[sn,Ei]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let pn=Et.set(sn*Se/2,Ei*Je/2,0).applyMatrix4(fe.matrixWorld).applyMatrix4(n.matrixWorldInverse);if(pn.z>-.05)return null;pn.applyMatrix4(n.projectionMatrix),Qe.push((pn.x+1)/2*Ie),Pt.push((1-pn.y)/2*dt)}let zt=Math.min(...Qe),Bt=Math.min(...Pt);return{x:zt,y:Bt,w:Math.max(...Qe)-zt,h:Math.max(...Pt)-Bt}},$h=(fe,Se)=>{bt.setFromCamera(Et.set(fe,Se,0),n);let Je=new Map,Qe=[];if(hn)for(let pn of hn.spots)for(let ns of pn.hit)Je.set(ns,pn),Qe.push(ns);let Pt=[te.wallP,...te.panels.map(pn=>pn.userData.pic),...te.backs.map(pn=>pn.userData.pic),...Object.values(te.parts).filter(pn=>pn.visible),...Qe],zt=bt.intersectObjects(Pt,!1).find(pn=>Je.has(pn.object)||!hn||!["lamp","shade","brass","steel","ring","seat","leather","paper"].some(ns=>te.parts[ns]===pn.object));if(!zt)return null;let Bt=zt.object,sn=Pt.indexOf(Bt),Ei=te.panels.length;if(Je.has(Bt))return{spot:Je.get(Bt),object:Bt,point:zt.point};if(!sn)return{f:io[Ge.at],a:1.5,rect:Lc(Bt,c,l)};if(sn<=Ei)return{panel:sn-1};if(sn<=Ei+te.backs.length){let pn=te.backs[sn-Ei-1].userData;return{f:kg[sn-Ei-1],a:1.5,rect:Lc(Bt,pn.w,pn.h)}}return Bt===te.parts.floor?{floor:!0,x:wn(zt.point.x,-xn[0],xn[0]),z:wn(zt.point.z,xn[1],xn[2])}:null},ho=null;y.find=$h,y.hover=()=>{if(Qt||!vn.hidden||++Nd%4)return;vi=$h(on.x,on.y);let fe=vi&&vi.spot;if(ho&&ho!==fe&&ho.hover&&ho.hover(null),fe&&fe.hover&&fe.hover(vi.object),ho=fe,document.documentElement.style.cursor=vi?"pointer":"grab",hn)for(let Se of hn.spots)Se.el&&Se.el.classList.toggle("hot",Se===fe)},y.tap=fe=>{if(!vn.hidden||y.u<.6)return;let Se=$h(fe.clientX/Ie*2-1,1-fe.clientY/dt*2);if(Se){if(Se.spot)return Se.spot.id==="prints"&&!ft&&Se.spot.hit.includes(Se.object)&&it.distanceTo(Se.point)<3.2?Se.spot.tap(Se):Pc(Se.spot,Se);Se.floor?(aa(Se.x,Se.z),Is|=1,Zh()):Se.panel>=0?y.leave(()=>Cn(Se.panel)):_d(Se.f,Se.a,Se.rect)}};let hi=gt("#print"),Qg=gt("img",hi),e0=gt("a",hi),Dc=()=>{hi.hidden=!0,document.body.classList.remove("lock"),hi._u&&(URL.revokeObjectURL(hi._u),hi._u=null),Sr&&Sr.isConnected&&Sr.focus({preventScroll:!0})},t0=fe=>{if(Kn)return;let Se=gt("#flash");Sr=document.activeElement,Se.classList.add("on"),Kn=setTimeout(()=>{requestAnimationFrame(()=>{let Pt=[n.position.clone(),n.rotation.clone(),n.fov,n.aspect];e.setPixelRatio(1),e.setSize(1500,1e3,!1),n.position.copy(fe.p);{let sn=fe.p.x-fe.to.x,Ei=fe.p.y-fe.to.y,pn=fe.p.z-fe.to.z;n.rotation.set(-Math.atan2(Ei,Math.hypot(sn,pn)),Math.atan2(sn,pn),0)}n.fov=44,n.aspect=1.5,n.updateProjectionMatrix(),n.updateMatrixWorld(),e.clear(),e.render(t,n);let zt=document.createElement("canvas");zt.width=1680,zt.height=1330;let Bt=zt.getContext("2d");Bt.fillStyle="#f1ece1",Bt.fillRect(0,0,1680,1330),Bt.drawImage(i,90,90,1500,1e3),Bt.fillStyle="#2b241c",Bt.textBaseline="middle",Bt.font='400 58px "Cormorant Garamond",Georgia,serif',Bt.fillText("A visit to the room",90,1210),Bt.textAlign="right",Bt.fillStyle="#74685a",Bt.font="400 28px Inter,Arial,sans-serif",Bt.fillText("alstonshi.com",1590,1212),n.position.copy(Pt[0]),n.rotation.copy(Pt[1]),n.fov=Pt[2],n.aspect=Pt[3],Dn(),Ue(xt),Se.classList.remove("on"),zt.toBlob(sn=>{Kn=null,!(!sn||!y.on)&&(hi._u=URL.createObjectURL(sn),Qg.src=e0.href=hi._u,hi.hidden=!1,document.body.classList.add("lock"),gt("button",hi).focus({preventScroll:!0}))},"image/jpeg",.92)})},110)};gt("button",hi).onclick=Dc,hi.addEventListener("click",fe=>{fe.target===hi&&Dc()}),y.shut=Dc;let Zh=()=>{Is===3&&(Pe.style.opacity=0)},uo=(fe,Se=0)=>{Wt+=fe;let Je=ft?1.35:.75;ni=wn(ni+Se,-Je,.75),Math.abs(Wt-Q)>.8&&(Is|=2,Zh())},n0=fe=>y.on&&vn.hidden&&hi.hidden&&!fe.target.closest("header,#roam,#jump,#view,#card,#print");addEventListener("wheel",fe=>{if(!y.on||fe.ctrlKey||fe.target.closest("#parts,#tour")||(fe.preventDefault(),!vn.hidden||!hi.hidden))return;let Se=fe.deltaMode===1?33:fe.deltaMode===2?innerHeight:1,Je=Math.abs(fe.deltaX)>Math.abs(fe.deltaY)?fe.deltaX:fe.deltaY;if(ft){ft.album&&Math.abs(Je*Se)>12&&!ft.album.busy&&ft.album.flip(Je>0?1:-1);return}uo(-Math.max(-160,Math.min(160,Je*Se))*.0021)},{passive:!1}),addEventListener("touchmove",fe=>{y.on&&vn.hidden&&!fe.target.closest("#parts,#tour,#card")&&fe.cancelable&&fe.preventDefault()},{passive:!1}),addEventListener("pointerdown",fe=>{!fe.isPrimary||!n0(fe)||(Qt={x:fe.clientX,y:fe.clientY,x0:fe.clientX,t:performance.now(),a:0,book:ft&&ft.album&&!ft.album.busy?ft.album:null},vi=null,document.documentElement.style.cursor="grabbing")}),addEventListener("pointermove",fe=>{if(!Qt||!fe.isPrimary)return;let Se=2*Gi()/dt,Je=(fe.clientX-Qt.x)*Se,Qe=(fe.clientY-Qt.y)*Se,Pt=performance.now();if(Qt.a=Li(Qt.a,(Qt.book?fe.clientX-Qt.x:Je)/Math.max(4,Pt-Qt.t),.4),Qt.x=fe.clientX,Qt.y=fe.clientY,Qt.t=Pt,Qt.book){Qt.book.drag((Qt.x-Qt.x0)/(Math.min(Ie,1100)*.62));return}!ft||ft.free?uo(Je,Qe):uo(Je*.35,Qe*.35)});let Qh=()=>{if(!Qt)return;let fe=performance.now()-Qt.t<60?Qt.a:0,Se=Qt.book;if(Qt=null,Se){Se.busy&&Se.drop(fe/Ie*60);return}y.on&&!ft?(uo(Math.max(-.9,Math.min(.9,fe*190))),document.documentElement.style.cursor="grab"):ft&&!ft.free&&ar(ft)};addEventListener("pointerup",Qh),addEventListener("pointercancel",Qh),addEventListener("blur",Qh),addEventListener("keydown",fe=>{if(!hi.hidden){fe.key==="Escape"&&(fe.preventDefault(),Dc());return}if(!y.on||!vn.hidden||!ir.hidden||fe.ctrlKey||fe.metaKey||fe.altKey)return;if(fe.key==="Escape"){ft?lo():y.leave();return}if(fe.key===" "&&fe.target.closest("a,button"))return;let Se={ArrowLeft:[.4,0],ArrowRight:[-.4,0],ArrowUp:[0,1.1],ArrowDown:[0,-1.1]}[fe.key];if(!(!Se&&!/^(PageDown|PageUp|Home|End| )$/.test(fe.key))&&(fe.preventDefault(),!!Se)){if(ft){if(ft.album&&Se[0])ft.album.flip(Se[0]>0?-1:1);else if(Se[0]){let Qe=tr(".row button",Ps).filter(Pt=>/^(Previous|Next)/.test(Pt.textContent))[Se[0]>0?0:1];Qe&&!Qe.disabled&&Qe.click()}else lo();return}Se[0]?uo(Se[0]):(aa(st.x-Math.sin(Wt)*Se[1],st.z-Math.cos(Wt)*Se[1]),Is|=1,Zh())}}),ge.onclick=y.enter,je.onclick=()=>y.leave(),addEventListener("resize",()=>{y.on&&(scrollTo(0,Bn(9)),An=scrollY,bn=0,ft&&requestAnimationFrame(()=>ft&&ar(ft)))}),y.info=()=>({yaw:gi,pit:zn,p:it.toArray(),u:y.u,on:y.on,backs:te?te.backs.length:0,spots:hn?hn.spots.map(fe=>fe.id):[],focus:ft&&ft.id,album:hn&&[hn.AL.sp,hn.AL.busy],slide:Ge.at,lamp:te&&te.U.ml.value}),y.set=(fe,Se,Je)=>{Wt=gi=fe,ni=zn=Se,Je&&(it.set(...Je),st.copy(it),Zt.set(0,0,0))},y.use=fe=>Pc(hn.spots.find(Se=>Se.id===fe))}let Tc=[["Opening",0],["Japan at night",.76],["Dotonbori",1.84],["Camera",2.16],["Photo album",3.38],["Pixels",4.2],["Japan",5.7],["China",6.4],["Taiwan",7.4],["Other pages",9]],Ac=gt("#again"),ir=gt("#parts"),ao=R=>{ir.hidden=!R,Ac.setAttribute("aria-expanded",R)};Tc.forEach(([R,B],Q)=>{let ge=document.createElement("li"),_e=document.createElement("button"),Pe=new Image;_e.type="button",Pe.width=240,Pe.height=160,Pe.alt="",Pe.loading="lazy",Pe.src=`${On}jump/${Q}.webp${Un}`,_e.append(Pe,R),_e.onclick=()=>{ao(!1),Ac.focus({preventScroll:!0}),cn(),Di.wipe(()=>Ni(Bn(B)))},ge.append(_e),gt("ol",ir).append(ge)}),Ac.onclick=()=>{ao(ir.hidden),ir.hidden||tr("button",ir).forEach((R,B)=>{Tc[B][1]<=xt+.02&&(B===Tc.length-1||Tc[B+1][1]>xt+.02)?R.setAttribute("aria-current","true"):R.removeAttribute("aria-current")})},addEventListener("keydown",R=>{R.key==="Escape"&&!ir.hidden&&(ao(!1),Ac.focus({preventScroll:!0}))}),addEventListener("pointerdown",R=>{!ir.hidden&&!R.target.closest("#jump")&&ao(!1)});let Pd=!1,Jg=()=>{if(!Pd){Pd=!0;for(let R of[xd,"/styles.css"]){let B=document.createElement("link");B.rel="prefetch",B.href=R,document.head.append(B)}}},Ld=-1,sr=gt("#label"),Xg=R=>R.split("/")[0],Kg=R=>{if(R===Ld)return;Ld=R;let B=Hg[R],Q=Xg(B.f),ge=gt("a",sr);gt("h2",sr).textContent=B.t,gt(".place",sr).textContent=B.p,Rd(gt(".exif",sr),B),ge.href=`${xd}#/archive?country=${encodeURIComponent(Q)}`,ge.textContent=`All ${Zr.filter(_e=>_e.c===Q).length} from ${Q}`};function jg(R){nn.forEach((_e,Pe)=>_e.caps.forEach(je=>{let Ct=R-Pe,it=.06,st=Math.min(je.a<=0?Ct>=-.02?1:0:Mi(je.a,je.a+it,Ct),1-Mi(je.b-it,je.b,Ct));je.o!==st&&(je.o=st,je.c.style.opacity=st,je.c.classList.toggle("live",st>.02))}));let B=Math.min(Y(R),P),Q=B-Math.floor(B);Kg(Oe());let ge=Mi(5.46,5.56,R)*(1-Mi(8.1,8.18,R))*(Q>0&&Q<1?Math.abs(1-2*Q):1);sr._o!==ge&&(sr._o=ge,sr.style.opacity=ge,sr.classList.toggle("live",ge>.02)),Ot();{let _e=R>.62;_e!==gt("#jump")._on&&(gt("#jump")._on=_e,gt("#jump").classList.toggle("on",_e),_e||ao(!1))}R>7.4&&(Jg(),R>8.6&&y.load())}history.scrollRestoration="manual";try{let R=+sessionStorage[wd];Di.back&&R>0?scrollTo(0,Bn(R)):scrollTo(0,0),delete sessionStorage[wd]}catch{}Gg=()=>xt.toFixed(3),An=scrollY,xt=Jt(An);for(let R of[0,.55,.8,1.1,1.3,1.5,1.7,1.8,1.85])Ue(R),await q();Di.load(.99);{let R=e.getContext(),B=new Uint8Array(4),Q=_e=>{Ue(_e),R.readPixels(0,0,1,1,R.RGBA,R.UNSIGNED_BYTE,B)};for(let _e=performance.now()+140;performance.now()<_e;)Q(1.35);let ge=0;for(let _e of[1.3,1.45,1.62]){let Pe=1e9;for(let je=0;je<3;je++){let Ct=performance.now();Q(_e),Pe=Math.min(Pe,performance.now()-Ct)}ge=Math.max(ge,Pe)}for(As=ge;!rn&&ge>12.5&&Gt<En.length-1&&(En[Gt+1]>.9||ge>26);)ge*=(En[Gt+1]/En[Gt])**1.6,Kt=En[++Gt];Gt&&(le.level(Gt),Dn())}Ue(xt);let oo=performance.now(),Dd=oo,Fd=!1,Nd=0,Rc=window.__shot={get T(){return xt},yOf:Bn,go:R=>{Ni(Bn(R)),xt=R},jump:Ni,get pull(){return $t},set pull(R){kn=$t=R},set clock(R){vt=R},info:()=>({T:xt,ratio:Kt,qi:Gt,bench:+As.toFixed(1),ms:Rc.ms,calls:e.info.render.calls,tri:e.info.render.triangles,have:P,at:le.pos&&le.pos.map(R=>+R.toFixed(1)),f:le.f,camera:!!K,pixels:ee,room:!!te,px:me&&me.css}),hit:Rt,city:le,turned:()=>K?K.angle(Ne(xt)):0,bench:(R,B=12)=>{let Q=e.getContext(),ge=new Uint8Array(4);Ue(R),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,ge);let _e=performance.now();for(let Pe=0;Pe<B;Pe++)Ue(R),Q.readPixels(0,0,1,1,Q.RGBA,Q.UNSIGNED_BYTE,ge);return(performance.now()-_e)/B},wall:()=>te?nt():null,get zr(){return xe},get book(){return be},roam:y,settled:()=>xt<2?le.have:xt<3?!!K&&(xt<2.8||!!be):xt<5?!!be&&(xt<4||ee):!0,cityAt:Ke,zoomAt:ie,u:Ne,panel:R=>te?fs(te.panels[R]):null,get flying(){return!!dn},zoomTo:(R,B)=>{dn=B>0?{at:()=>({p:Fn(R),e:ci(B)})}:null},cam:()=>[...n.position.toArray(),n.rotation.x,n.rotation.y,n.rotation.z,n.fov],shown:Oe,ms:0,size:()=>[i.width,i.height,i.clientWidth,i.clientHeight]},Yg=matchMedia("(hover: none)").matches;function Ud(R){if(Td){e.dispose();return}if(requestAnimationFrame(Ud),document.hidden){oo=R;return}let B=Math.min(120,R-oo);oo=R,Rc.ms=Li(Rc.ms,B,.05),R-Dd>4e3&&Ut(B),Rn&&vn.hidden&&(Nt+=B/1e3*dt*(xt<2?.4:.55),scrollTo(0,Nt),Jt(Nt)>=9&&cn());{let Q=Rn?20:Yg?26:8,ge=B/1e3,_e=An-scrollY,Pe=(bn+Q*_e)*ge,je=Math.exp(-Q*ge);bn=(bn-Q*Pe)*je,An=scrollY+(_e+Pe)*je,Math.abs(An-scrollY)<.05&&Math.abs(bn)<2&&(An=scrollY,bn=0),xt=Jt(An)}if(qg(B),y.step(B),jt&&y.on)y.hover();else if(jt&&vn.hidden&&++Nd%5===0){let Q=!!Rt(on.x,on.y);Q!==Fd&&(Fd=Q,document.documentElement.style.cursor=Q?"pointer":"")}Ue(xt),jg(xt)}document.body.classList.add("ready"),Dd=oo=performance.now(),requestAnimationFrame(Ud);let Kh=performance.now(),Cc=async()=>{if(!Di.playing)for(let R=0;R<200;R++){if(xt>1.72||Math.abs(bn)<4&&performance.now()-Kh>260)return;await new Promise(B=>setTimeout(B,60))}};addEventListener("scroll",()=>{Kh=performance.now()},{passive:!0});let Od=(async()=>{{let R=await L.catch(()=>new Promise(B=>setTimeout(B,1500)).then(()=>pe()));await Cc(),te=Be(...R)}{let R=xt;for(let B of[5.2,5.7,8.9])Ue(B);Ue(R)}await Ae,await Cc();{let R=xt;for(let B of[2.1,2.4,2.6])Ue(B),await q();Ue(R)}await Ve,await Cc();{let R=xt;for(let B of[2.95,3.3,3.6,3.9])Ue(B),await q();Ue(R)}})();oe=Cc,await Promise.race([Od,new Promise(R=>setTimeout(R,1600))]),Di.ready(),await Di.opened,await Od,await rt().catch(()=>new Promise(R=>setTimeout(R,1500)).then(rt).catch(()=>{}));{let R=xt;for(let B of[4.3,4.7])Ue(B);Ue(R)}let $g=R=>R().catch(()=>new Promise(B=>setTimeout(B,1500)).then(R));for(let R=2;R<d;R+=2)await Promise.all([R,R+1].filter(B=>B<d).map(B=>$g(()=>j(B)))),P=Math.min(d-1,R+1);if(u>960)for(let R=0;R<d;R++)await x(zi(Sc[R],u)).then(B=>{let Q=S(B),ge=U[R];C(Q),U[R]=Q,setTimeout(()=>ge.dispose(),200)}).catch(()=>{});Rc.loaded=!0}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
