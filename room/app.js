var jp=0,ef=1,Yp=2;var $r=1,$p=2,Ya=3,Vn=0,Nn=1,An=2,Zr=0,$a=1,Qr=2,tf=3,nf=4,Zp=5;var ea=100,Qp=101,em=102,tm=103,nm=104,im=200,sm=201,rm=202,am=203,sf=204,rf=205,om=206,cm=207,lm=208,hm=209,um=210,fm=211,dm=212,pm=213,mm=214,bl=0,xl=1,_l=2,Pa=3,yl=4,Ml=5,Sl=6,wl=7,af=0,gm=1,vm=2,ns=0,of=1,cf=2,lf=3,ta=4,Er=5,hf=6,uf=7,Bu="attached",bm="detached",ff=300,na=301,Za=302,jl=303,Yl=304,Ii=1e3,Oi=1001,es=1002,mn=1003,$l=1004;var ia=1005;var gn=1006,Qa=1007;var ci=1008;var xi=1009,df=1010,pf=1011,eo=1012,to=1013,bs=1014,Li=1015,Ki=1016,Zl=1017,Ql=1018,sa=1020,mf=35902,gf=35899,vf=1021,bf=1022,Gi=1023,Js=1026,nr=1027,eh=1028,th=1029,Tr=1030,nh=1031;var ih=1033,oc=33776,cc=33777,lc=33778,hc=33779,sh=35840,rh=35841,ah=35842,oh=35843,ch=36196,lh=37492,hh=37496,uh=37488,fh=37489,uc=37490,dh=37491,ph=37808,mh=37809,gh=37810,vh=37811,bh=37812,xh=37813,_h=37814,yh=37815,Mh=37816,Sh=37817,wh=37818,Eh=37819,Th=37820,Ah=37821,Rh=36492,Ch=36494,Ih=36495,Ph=36283,Lh=36284,fc=36285,Dh=36286;var zr=2300,Hr=2301,gl=2302,ku=2303,zu=2400,Hu=2401,Gu=2402,xm=2500;var xf=0,dc=1,no=2,_m=3200;var Fh=0,ym=1,is="",on="srgb",ri="srgb-linear",Do="linear",rn="srgb";var vl=7680;var Mm=519,Sm=512,wm=513,Em=514,_f=515,Tm=516,Am=517,yf=518,Mf=519,Sf=35044;var pc="300 es",Qi=2e3,La=2001;function M0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rm(){let i=Da("canvas");return i.style.display="block",i}var tp={},Fa=null;function Fo(...i){let e="THREE."+i.shift();Fa?Fa("log",e,...i):console.log(e,...i)}function Cm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=Cm(i);let e="THREE."+i.shift();if(Fa)Fa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function St(...i){i=Cm(i);let e="THREE."+i.shift();if(Fa)Fa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kr(...i){let e=i.join(" ");e in tp||(tp[e]=!0,lt(...i))}function Im(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pm={[bl]:bl,[_l]:Sl,[yl]:yl,[Pa]:Ml,[xl]:xl,[Sl]:_l,[wl]:wl,[Ml]:Pa},ws=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],np=1234567,Co=Math.PI/180,Gr=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]+"-"+gi[e&255]+gi[e>>8&255]+"-"+gi[e>>16&15|64]+gi[e>>24&255]+"-"+gi[t&63|128]+gi[t>>8&255]+"-"+gi[t>>16&255]+gi[t>>24&255]+gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function wf(i,e){return(i%e+e)%e}function w0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function E0(i,e,t){return i!==e?(t-i)/(e-i):0}function Io(i,e,t){return(1-t)*i+t*e}function T0(i,e,t,n){return Io(i,e,1-Math.exp(-t*n))}function A0(i,e=1){return e-Math.abs(wf(i,e*2)-e)}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function I0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function P0(i,e){return i+Math.random()*(e-i)}function L0(i){return i*(.5-Math.random())}function D0(i){i!==void 0&&(np=i);let e=np+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(i){return i*Co}function N0(i){return i*Gr}function U0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function O0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function B0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,e){if(e.constructor===Float32Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Af(i,e){if(e.constructor===Float32Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Uh={DEG2RAD:Co,RAD2DEG:Gr,generateUUID:Rs,clamp:zt,euclideanModulo:wf,mapLinear:w0,inverseLerp:E0,lerp:Io,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:I0,randFloat:P0,randFloatSpread:L0,seededRandom:D0,degToRad:F0,radToDeg:N0,isPowerOfTwo:U0,ceilPowerOfTwo:O0,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:B0,normalize:Af,denormalize:Tf},tt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);p=Math.sin(p*x)/M,o=Math.sin(o*x)/M,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+v*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+v*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uu.copy(this).projectOnVector(e),this.sub(uu)}reflect(e){return this.sub(uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new O,ip=new Pi,wt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],M=s[4],y=s[7],R=s[2],A=s[5],b=s[8];return r[0]=a*v+o*x+c*R,r[3]=a*m+o*M+c*A,r[6]=a*p+o*y+c*b,r[1]=l*v+h*x+u*R,r[4]=l*m+h*M+u*A,r[7]=l*p+h*y+u*b,r[2]=d*v+f*x+g*R,r[5]=d*m+f*M+g*A,r[8]=d*p+f*y+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fu.makeScale(e,t)),this}rotate(e){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fu=new wt,sp=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let i={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rn&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rn&&(s.r=Ia(s.r),s.g=Ia(s.g),s.b=Ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ri]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var kt=k0();function qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ga,El=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ga===void 0&&(ga=Da("canvas")),ga.width=e.width,ga.height=e.height;let s=ga.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ga}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qs(t[n]/255)*255):t[n]=qs(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,Na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var H0=0,pu=new O,Pn=class i extends ws{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=gn,a=ci,o=Gi,c=xi,l=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Rs(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case es:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case es:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=ff;Pn.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,R=(p+1)/2,A=(h+d)/4,b=(u+v)/4,T=(g+m)/4;return M>y&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=b/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=b/r,s=T/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends ws{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Na(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},No=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/va.setFromMatrixColumn(e,0).length(),r=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,V0)}lookAt(e,t,n){let s=this.elements;return Ji.subVectors(e,t),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),mr.crossVectors(n,Ji),mr.lengthSq()===0&&(Math.abs(n.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),mr.crossVectors(n,Ji)),mr.normalize(),Vc.crossVectors(Ji,mr),s[0]=mr.x,s[4]=Vc.x,s[8]=Ji.x,s[1]=mr.y,s[5]=Vc.y,s[9]=Ji.y,s[2]=mr.z,s[6]=Vc.z,s[10]=Ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],y=n[11],R=n[15],A=s[0],b=s[4],T=s[8],k=s[12],C=s[1],I=s[5],N=s[9],H=s[13],P=s[2],K=s[6],X=s[10],q=s[14],le=s[3],F=s[7],j=s[11],ne=s[15];return r[0]=a*A+o*C+c*P+l*le,r[4]=a*b+o*I+c*K+l*F,r[8]=a*T+o*N+c*X+l*j,r[12]=a*k+o*H+c*q+l*ne,r[1]=h*A+u*C+d*P+f*le,r[5]=h*b+u*I+d*K+f*F,r[9]=h*T+u*N+d*X+f*j,r[13]=h*k+u*H+d*q+f*ne,r[2]=g*A+v*C+m*P+p*le,r[6]=g*b+v*I+m*K+p*F,r[10]=g*T+v*N+m*X+p*j,r[14]=g*k+v*H+m*q+p*ne,r[3]=x*A+M*C+y*P+R*le,r[7]=x*b+M*I+y*K+R*F,r[11]=x*T+M*N+y*X+R*j,r[15]=x*k+M*H+y*q+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],x=c*f-l*d,M=o*f-l*u,y=o*d-c*u,R=a*f-l*h,A=a*d-c*h,b=a*u-o*h;return t*(v*x-m*M+p*y)-n*(g*x-m*R+p*A)+s*(g*M-v*R+p*b)-r*(g*y-v*A+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=t*o-n*a,M=t*c-s*a,y=t*l-r*a,R=n*c-s*o,A=n*l-r*o,b=s*l-r*c,T=h*v-u*g,k=h*m-d*g,C=h*p-f*g,I=u*m-d*v,N=u*p-f*v,H=d*p-f*m,P=x*H-M*N+y*I+R*C-A*k+b*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/P;return e[0]=(o*H-c*N+l*I)*K,e[1]=(s*N-n*H-r*I)*K,e[2]=(v*b-m*A+p*R)*K,e[3]=(d*A-u*b-f*R)*K,e[4]=(c*C-a*H-l*k)*K,e[5]=(t*H-s*C+r*k)*K,e[6]=(m*y-g*b-p*M)*K,e[7]=(h*b-d*y+f*M)*K,e[8]=(a*N-o*C+l*T)*K,e[9]=(n*C-t*N-r*T)*K,e[10]=(g*A-v*y+p*x)*K,e[11]=(u*y-h*A-f*x)*K,e[12]=(o*k-a*I-c*T)*K,e[13]=(t*I-n*k+s*T)*K,e[14]=(v*M-g*R-m*x)*K,e[15]=(h*R-u*M+d*x)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=c*l,M=c*h,y=c*u,R=n.x,A=n.y,b=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+y)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+M)*b,s[9]=(m-x)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=va.set(s[0],s[1],s[2]).length(),o=va.set(s[4],s[5],s[6]).length(),c=va.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ds.copy(this);let l=1/a,h=1/o,u=1/c;return ds.elements[0]*=l,ds.elements[1]*=l,ds.elements[2]*=l,ds.elements[4]*=h,ds.elements[5]*=h,ds.elements[6]*=h,ds.elements[8]*=u,ds.elements[9]*=u,ds.elements[10]*=u,t.setFromRotationMatrix(ds),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Qi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===La)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Qi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===La)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new O,ds=new dt,G0=new O(0,0,0),V0=new O(1,1,1),mr=new O,Vc=new O,Ji=new O,ap=new dt,op=new Pi,Xs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W0=0,cp=new O,ba=new Pi,ks=new dt,Wc=new O,xo=new O,q0=new O,J0=new Pi,lp=new O(1,0,0),hp=new O(0,1,0),up=new O(0,0,1),fp={type:"added"},X0={type:"removed"},xa={type:"childadded",child:null},mu={type:"childremoved",child:null},Mn=class i extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Xs,n=new Pi,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new wt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(up,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wc.copy(e):Wc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(xo,Wc,this.up):ks.lookAt(Wc,xo,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(ks),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fp),xa.child=e,this.dispatchEvent(xa),xa.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fp),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new O(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},qc={h:0,s:0,l:0};function gu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=kt.workingColorSpace){if(e=wf(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gu(a,r,e+1/3),this.g=gu(a,r,e),this.b=gu(a,r,e-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return kt.workingToColorSpace(vi.copy(this),e),Math.round(zt(vi.r*255,0,255))*65536+Math.round(zt(vi.g*255,0,255))*256+Math.round(zt(vi.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(vi.copy(this),t);let n=vi.r,s=vi.g,r=vi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=on){kt.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,s=vi.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(qc);let n=Io(gr.h,qc.h,t),s=Io(gr.s,qc.s,t),r=Io(gr.l,qc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new it;it.NAMES=Lm;var ai=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ps=new O,zs=new O,vu=new O,Hs=new O,_a=new O,ya=new O,dp=new O,bu=new O,xu=new O,_u=new O,yu=new Xt,Mu=new Xt,Su=new Xt,yr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ps.subVectors(e,t),s.cross(ps);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ps.subVectors(s,t),zs.subVectors(n,t),vu.subVectors(e,t);let a=ps.dot(ps),o=ps.dot(zs),c=ps.dot(vu),l=zs.dot(zs),h=zs.dot(vu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hs.x),c.addScaledVector(a,Hs.y),c.addScaledVector(o,Hs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yu.setScalar(0),Mu.setScalar(0),Su.setScalar(0),yu.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),Su.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yu,r.x),a.addScaledVector(Mu,r.y),a.addScaledVector(Su,r.z),a}static isFrontFacing(e,t,n,s){return ps.subVectors(n,t),zs.subVectors(e,t),ps.cross(zs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ps.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),ps.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_a.subVectors(s,n),ya.subVectors(r,n),bu.subVectors(e,n);let c=_a.dot(bu),l=ya.dot(bu);if(c<=0&&l<=0)return t.copy(n);xu.subVectors(e,s);let h=_a.dot(xu),u=ya.dot(xu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(_a,a);_u.subVectors(e,r);let f=_a.dot(_u),g=ya.dot(_u);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ya,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return dp.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(dp,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(_a,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ms):ms.fromBufferAttribute(r,a),ms.applyMatrix4(e.matrixWorld),this.expandByPoint(ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jc.copy(n.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ms),ms.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Xc.subVectors(this.max,_o),Ma.subVectors(e.a,_o),Sa.subVectors(e.b,_o),wa.subVectors(e.c,_o),vr.subVectors(Sa,Ma),br.subVectors(wa,Sa),Nr.subVectors(Ma,wa);let t=[0,-vr.z,vr.y,0,-br.z,br.y,0,-Nr.z,Nr.y,vr.z,0,-vr.x,br.z,0,-br.x,Nr.z,0,-Nr.x,-vr.y,vr.x,0,-br.y,br.x,0,-Nr.y,Nr.x,0];return!wu(t,Ma,Sa,wa,Xc)||(t=[1,0,0,0,1,0,0,0,1],!wu(t,Ma,Sa,wa,Xc))?!1:(Kc.crossVectors(vr,br),t=[Kc.x,Kc.y,Kc.z],wu(t,Ma,Sa,wa,Xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gs=[new O,new O,new O,new O,new O,new O,new O,new O],ms=new O,Jc=new oi,Ma=new O,Sa=new O,wa=new O,vr=new O,br=new O,Nr=new O,_o=new O,Xc=new O,Kc=new O,Ur=new O;function wu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ur.fromArray(i,r);let o=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),c=e.dot(Ur),l=t.dot(Ur),h=n.dot(Ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var zn=new O,jc=new tt,j0=0,Dt=class extends ws{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jc.fromBufferAttribute(this,t),jc.applyMatrix3(e),this.setXY(t,jc.x,jc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var Uo=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y0=new oi,yo=new O,Eu=new O,Bi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Eu)),this.expandByPoint(yo.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$0=0,Zi=new dt,Tu=new Mn,Ea=new O,Xi=new oi,Mo=new oi,Yn=new O,Zt=class i extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?Oo:Uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new wt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zi.makeRotationFromQuaternion(e),this.applyMatrix4(Zi),this}rotateX(e){return Zi.makeRotationX(e),this.applyMatrix4(Zi),this}rotateY(e){return Zi.makeRotationY(e),this.applyMatrix4(Zi),this}rotateZ(e){return Zi.makeRotationZ(e),this.applyMatrix4(Zi),this}translate(e,t,n){return Zi.makeTranslation(e,t,n),this.applyMatrix4(Zi),this}scale(e,t,n){return Zi.makeScale(e,t,n),this.applyMatrix4(Zi),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Mo.setFromBufferAttribute(o),this.morphTargetsRelative?(Yn.addVectors(Xi.min,Mo.min),Xi.expandByPoint(Yn),Yn.addVectors(Xi.max,Mo.max),Xi.expandByPoint(Yn)):(Xi.expandByPoint(Mo.min),Xi.expandByPoint(Mo.max))}Xi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Yn.fromBufferAttribute(o,l),c&&(Ea.fromBufferAttribute(e,l),Yn.add(Ea)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new O,c[k]=new O;let h=new O,u=new O,d=new O,f=new tt,g=new tt,v=new tt,m=new O,p=new O;function x(k,C,I){l[k]=l[C]=l[I]=1,h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,k),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let N=1/(g.x*v.y-v.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(N),o[k].add(m),o[C].add(m),o[I].add(m),c[k].add(p),c[C].add(p),c[I].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let k=0,C=M.length;k<C;++k){let I=M[k],N=I.start,H=I.count;for(let P=N,K=N+H;P<K;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new O,R=new O,A=new O,b=new O;function T(k){A.fromBufferAttribute(s,k),b.copy(A);let C=o[k];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),R.crossVectors(b,C);let N=R.dot(c[k])<0?-1:1;a.setXYZW(k,y.x,y.y,y.z,N)}for(let k=0,C=n.count;k<C;++k)l[k]&&T(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Dt(d,h,u)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sf,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ci=new O,za=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix4(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyNormalMatrix(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.transformDirection(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.data.array)}},Au=new O,Z0=new O,Q0=new wt,gs=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Au.subVectors(n,t).cross(Z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q0.getNormalMatrix(e),s=this.coplanarPoint(Au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ev=0,ki=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=$a,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sf,this.blendDst=rf,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vs=new O,Ru=new O,Yc=new O,$c=new O,Mr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ru.copy(e).add(t).multiplyScalar(.5),Yc.copy(t).sub(e).normalize(),$c.copy(this.origin).sub(Ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yc),o=$c.dot(this.direction),c=-$c.dot(Yc),l=$c.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ru).addScaledVector(Yc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Vs.subVectors(e.center,this.origin);let n=Vs.dot(this.direction),s=Vs.dot(Vs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,M=n.z-a.z,y=Math.abs(c),R=Math.abs(l),A=Math.abs(h),b,T,k,C,I,N,H,P,K,X,q,le;if(y>=R&&y>=A?(k=c,N=u,K=g,le=p,c>=0?(b=l,T=h,C=d,I=f,H=v,P=m,X=x,q=M):(b=h,T=l,C=f,I=d,H=m,P=v,X=M,q=x)):R>=A?(k=l,N=d,K=v,le=x,l>=0?(b=h,T=c,C=f,I=u,H=m,P=g,X=M,q=p):(b=c,T=h,C=u,I=f,H=g,P=m,X=p,q=M)):(k=h,N=f,K=m,le=M,h>=0?(b=c,T=l,C=u,I=d,H=g,P=v,X=p,q=x):(b=l,T=c,C=d,I=u,H=v,P=g,X=x,q=p)),k===0)return null;let F=b/k,j=T/k,ne=1/k,we=C-F*N,Ne=I-j*N,G=H-F*K,oe=P-j*K,ie=X-F*le,be=q-j*le,J=ie*oe-be*G,ue=we*be-Ne*ie,Pe=G*Ne-oe*we;if(s){if(J<0||ue<0||Pe<0)return null}else if((J<0||ue<0||Pe<0)&&(J>0||ue>0||Pe>0))return null;let Ee=J+ue+Pe;if(Ee===0)return null;let He=ne*(J*N+ue*K+Pe*le);return(Ee>0?He<0:He>0)?null:this.at(He/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mp=new dt,Or=new Mr,Zc=new Bi,gp=new O,Qc=new O,el=new O,tl=new O,Cu=new O,nl=new O,vp=new O,il=new O,ft=class extends Mn{constructor(e=new Zt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Cu.fromBufferAttribute(u,e),a?nl.addScaledVector(Cu,h):nl.addScaledVector(Cu.sub(t),h))}t.add(nl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(r),Or.copy(e.ray).recast(e.near),!(Zc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Zc,gp)===null||Or.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(r).invert(),Or.copy(e.ray).applyMatrix4(mp),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,R=M;y<R;y+=3){let A=o.getX(y),b=o.getX(y+1),T=o.getX(y+2);s=sl(this,p,e,n,l,h,u,A,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=sl(this,a,e,n,l,h,u,x,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,R=M;y<R;y+=3){let A=y,b=y+1,T=y+2;s=sl(this,p,e,n,l,h,u,A,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,M=m+1,y=m+2;s=sl(this,a,e,n,l,h,u,x,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function tv(i,e,t,n,s,r,a,o){let c;if(e.side===Nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Vn,o),c===null)return null;il.copy(o),il.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(il);return l<t.near||l>t.far?null:{distance:l,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Qc),i.getVertexPosition(c,el),i.getVertexPosition(l,tl);let h=tv(i,e,t,n,Qc,el,tl,vp);if(h){let u=new O;yr.getBarycoord(vp,Qc,el,tl,u),s&&(h.uv=yr.getInterpolatedAttribute(s,o,c,l,u,new tt)),r&&(h.uv1=yr.getInterpolatedAttribute(r,o,c,l,u,new tt)),a&&(h.normal=yr.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};yr.getNormal(Qc,el,tl,d.normal),h.face=d,h.barycoord=u}return h}var So=new Xt,bp=new Xt,xp=new Xt,nv=new Xt,_p=new dt,rl=new O,Iu=new Bi,yp=new dt,Pu=new Mr,Bo=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bu,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Iu.copy(this.boundingSphere),Iu.applyMatrix4(s),e.ray.intersectsSphere(Iu)!==!1&&(yp.copy(s).invert(),Pu.copy(e.ray).applyMatrix4(yp),!(this.boundingBox!==null&&Pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;bp.fromBufferAttribute(s.attributes.skinIndex,e),xp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(So.copy(t),t.set(0,0,0,0)):(So.set(t.x,t.y,t.z,1),t.set(0,0,0)),So.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=xp.getComponent(r);if(a!==0){let o=bp.getComponent(r);_p.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(nv.copy(So).applyMatrix4(_p),a)}}return t.isVector4&&(t.w=So.w),t.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Es=class extends Pn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=mn,h=mn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mp=new dt,iv=new dt,ko=class i{constructor(e=[],t=[]){this.uuid=Rs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:iv;Mp.multiplyMatrices(o,t[r]),Mp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Es(t,e,e,Gi,Li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(lt("Skeleton: No bone found with UUID:",r),a=new Ha),this.bones.push(a),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},bi=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ta=new dt,Sp=new dt,al=[],wp=new oi,sv=new dt,wo=new ft,Eo=new Bi,Vr=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ta),wp.copy(e.boundingBox).applyMatrix4(Ta),this.boundingBox.union(wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ta),Eo.copy(e.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ta),Sp.multiplyMatrices(n,Ta),wo.matrixWorld=Sp,wo.raycast(e,al);for(let a=0,o=al.length;a<o;a++){let c=al[a];c.instanceId=r,c.object=this,t.push(c)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,eh,Li));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Br=new Bi,rv=new tt(.5,.5),ol=new O,Sr=class{constructor(e=new gs,t=new gs,n=new gs,s=new gs,r=new gs,a=new gs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],M=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-g,R-x).normalize(),s[1].setComponents(l+a,f+h,p+g,R+x).normalize(),s[2].setComponents(l+o,f+u,p+v,R+M).normalize(),s[3].setComponents(l-o,f-u,p-v,R-M).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,R-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-y).normalize(),t===Qi)s[5].setComponents(l+c,f+d,p+m,R+y).normalize();else if(t===La)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=rv.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ep=new dt,Al=class i{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Sr),n[s].setFromProjectionMatrix(Ep,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Sr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ga=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rl=new O,Cl=new O,Tp=new dt,To=new Mr,cl=new Bi,Lu=new O,Ap=new O,Wr=class extends Mn{constructor(e=new Zt,t=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Rl.fromBufferAttribute(t,s-1),Cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Rl.distanceTo(Cl);e.setAttribute("lineDistance",new Pt(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;Tp.copy(s).invert(),To.copy(e.ray).applyMatrix4(Tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),x=h.getX(v+1),M=ll(this,e,To,c,p,x,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=ll(this,e,To,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=ll(this,e,To,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ll(this,e,To,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ll(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Rl.fromBufferAttribute(o,s),Cl.fromBufferAttribute(o,r),t.distanceSqToSegment(Rl,Cl,Lu,Ap)>n)return;Lu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lu);if(!(l<e.near||l>e.far))return{distance:l,point:Ap.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rp=new O,Cp=new O,zo=class extends Wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rp.fromBufferAttribute(t,s),Cp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rp.distanceTo(Cp);e.setAttribute("lineDistance",new Pt(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends Wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Va=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ip=new dt,Vu=new Mr,hl=new Bi,ul=new O,Go=class extends Mn{constructor(e=new Zt,t=new Va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Ip.copy(s).invert(),Vu.copy(e.ray).applyMatrix4(Ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);ul.fromBufferAttribute(u,m),Pp(ul,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)ul.fromBufferAttribute(u,g),Pp(ul,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pp(i,e,t,n,s,r,a){let o=Vu.distanceSqToPoint(i);if(o<t){let c=new O;Vu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vo=class extends Pn{constructor(e=[],t=na,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Pn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends Pn{constructor(e,t,n=bs,s,r,a,o=mn,c=mn,l,h=Js,u=1){if(h!==Js&&h!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wo=class extends Ks{constructor(e,t=bs,n=na,s,r,a=mn,o=mn,c,l=Js){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qo=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function g(v,m,p,x,M,y,R,A,b,T,k){let C=y/b,I=R/T,N=y/2,H=R/2,P=A/2,K=b+1,X=T+1,q=0,le=0,F=new O;for(let j=0;j<X;j++){let ne=j*I-H;for(let we=0;we<K;we++){let Ne=we*C-N;F[v]=Ne*x,F[m]=ne*M,F[p]=P,l.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[p]=A>0?1:-1,h.push(F.x,F.y,F.z),u.push(we/b),u.push(1-j/T),q+=1}}for(let j=0;j<T;j++)for(let ne=0;ne<b;ne++){let we=d+ne+K*j,Ne=d+ne+K*(j+1),G=d+(ne+1)+K*(j+1),oe=d+(ne+1)+K*j;c.push(we,Ne,oe),c.push(Ne,G,oe),le+=6}o.addGroup(f,le,k),f+=le,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jo=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new O,h=new tt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qr=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function x(){let y=new O,R=new O,A=0,b=(t-e)/n;for(let T=0;T<=r;T++){let k=[],C=T/r,I=C*(t-e)+e;for(let N=0;N<=s;N++){let H=N/s,P=H*c+o,K=Math.sin(P),X=Math.cos(P);R.x=I*K,R.y=-C*n+m,R.z=I*X,u.push(R.x,R.y,R.z),y.set(K,b,X).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-C),k.push(g++)}v.push(k)}for(let T=0;T<s;T++)for(let k=0;k<r;k++){let C=v[k][T],I=v[k+1][T],N=v[k+1][T+1],H=v[k][T+1];(e>0||k!==0)&&(h.push(C,I,H),A+=3),(t>0||k!==r-1)&&(h.push(I,N,H),A+=3)}l.addGroup(p,A,0),p+=A}function M(y){let R=g,A=new tt,b=new O,T=0,k=y===!0?e:t,C=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let P=N/s*c+o,K=Math.cos(P),X=Math.sin(P);b.x=k*X,b.y=m*C,b.z=k*K,u.push(b.x,b.y,b.z),d.push(0,C,0),A.x=K*.5+.5,A.y=X*.5*C+.5,f.push(A.x,A.y),g++}for(let N=0;N<s;N++){let H=R+N,P=I+N;y===!0?h.push(P,P+1,H):h.push(P+1,P,H),T+=3}l.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ts=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new tt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new dt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(zt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xo=class extends ts{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new tt){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends Xo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Lp=new O,Dp=new O,Du=new Rf,Fu=new Rf,Nu=new Rf,Pl=class extends ts{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Dp.subVectors(s[0],s[1]).add(s[0]),l=Dp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Du.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Fu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Nu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Fu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Nu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Du.calc(c),Fu.calc(c),Nu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function av(i,e){let t=1-i;return t*t*e}function ov(i,e){return 2*(1-i)*i*e}function cv(i,e){return i*i*e}function Po(i,e,t,n){return av(i,e)+ov(i,t)+cv(i,n)}function lv(i,e){let t=1-i;return t*t*t*e}function hv(i,e){let t=1-i;return 3*t*t*i*e}function uv(i,e){return 3*(1-i)*i*i*e}function fv(i,e){return i*i*i*e}function Lo(i,e,t,n,s){return lv(i,e)+hv(i,t)+uv(i,n)+fv(i,s)}var Ll=class extends ts{constructor(e=new tt,t=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new tt){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(e,s.x,r.x,a.x,o.x),Lo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends ts{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(e,s.x,r.x,a.x,o.x),Lo(e,s.y,r.y,a.y,o.y),Lo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends ts{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends ts{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends ts{constructor(e=new tt,t=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new tt){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends ts{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y),Po(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fp(o,c.x,l.x,h.x,u.x),Fp(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new tt().fromArray(s))}return this}},dv=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Pl,CubicBezierCurve:Ll,CubicBezierCurve3:Dl,EllipseCurve:Xo,LineCurve:Fl,LineCurve3:Nl,QuadraticBezierCurve:Ul,QuadraticBezierCurve3:Jr,SplineCurve:Ol});function pv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Dm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=xv(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ko(r,a,t,o,c,l,0),a}function Dm(i,e,t,n,s){let r;if(s===Iv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Np(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Np(a/n|0,i[a],i[a+1],r);return r&&Wa(r,r.next)&&(Yo(r),r=r.next),r}function Xr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wa(t,t.next)||Tn(t.prev,t,t.next)===0)){if(Yo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?gv(i,n,s,r):mv(i)){e.push(c.i,i.i,l.i),Yo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=vv(Xr(i),e),Ko(i,e,t,n,s,r,2)):a===2&&bv(i,e,t,n,s,r):Ko(Xr(i),e,t,n,s,r,1);break}}}function mv(i){let e=i.prev,t=i,n=i.next;if(Tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ao(s,o,r,c,a,l,g.x,g.y)&&Tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),m=Math.max(h,u,d),p=Wu(f,g,e,t,n),x=Wu(v,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ao(o,h,c,u,l,d,M.x,M.y)&&Tn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ao(o,h,c,u,l,d,y.x,y.y)&&Tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ao(o,h,c,u,l,d,M.x,M.y)&&Tn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ao(o,h,c,u,l,d,y.x,y.y)&&Tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Wa(n,s)&&Nm(n,t,t.next,s)&&jo(n,s)&&jo(s,n)&&(e.push(n.i,t.i,s.i),Yo(t),Yo(t.next),t=i=s),t=t.next}while(t!==i);return Xr(t)}function bv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Av(a,o)){let c=Um(a,o);a=Xr(a,a.next),c=Xr(c,c.next),Ko(a,e,t,n,s,r,0),Ko(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function xv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Dm(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Tv(l))}s.sort(_v);for(let r=0;r<s.length;r++)t=yv(s[r],t);return t}function _v(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function yv(i,e){let t=Mv(i,e);if(!t)return e;let n=Um(t,i);return Xr(n,n.next),Xr(t,t.next)}function Mv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Wa(i,t))return t;do{if(Wa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Fm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);jo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Sv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Sv(i,e){return Tn(i.prev,i,e.prev)<0&&Tn(e.next,i,i.next)<0}function wv(i,e,t,n){let s=i;do s.z===0&&(s.z=Wu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ev(s)}function Ev(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Wu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Tv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ao(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Fm(i,e,t,n,s,r,a,o)}function Av(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rv(i,e)&&(jo(i,e)&&jo(e,i)&&Cv(i,e)&&(Tn(i.prev,i,e.prev)||Tn(i,e.prev,e))||Wa(i,e)&&Tn(i.prev,i,i.next)>0&&Tn(e.prev,e,e.next)>0)}function Tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wa(i,e){return i.x===e.x&&i.y===e.y}function Nm(i,e,t,n){let s=dl(Tn(i,e,t)),r=dl(Tn(i,e,n)),a=dl(Tn(t,n,i)),o=dl(Tn(t,n,e));return!!(s!==r&&a!==o||s===0&&fl(i,t,e)||r===0&&fl(i,n,e)||a===0&&fl(t,i,n)||o===0&&fl(t,e,n))}function fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function dl(i){return i>0?1:i<0?-1:0}function Rv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jo(i,e){return Tn(i.prev,i,i.next)<0?Tn(i,e,i.next)>=0&&Tn(i,i.prev,e)>=0:Tn(i,e,i.prev)<0||Tn(i,i.next,e)<0}function Cv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Um(i,e){let t=qu(i.i,i.x,i.y),n=qu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Np(i,e,t,n){let s=qu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Iv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ju=class{static triangulate(e,t,n=2){return pv(e,t,n)}},qa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Up(e),Op(n,e);let a=e.length;t.forEach(Up);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Op(n,t[c]);let o=Ju.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Up(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Op(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sn=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-a;for(let M=0;M<l;M++){let y=M*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let M=x+l*p,y=x+l*(p+1),R=x+1+l*(p+1),A=x+1+l*p;f.push(M,y,A),f.push(y,R,A)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$o=class i extends Zt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new O,g=new tt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,M=x,y=x+n+1,R=x+n+2,A=x+1;o.push(M,y,A),o.push(y,R,A)}}this.setIndex(o),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var js=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,y=a+M*o,R=e*Math.cos(y),A=Math.sqrt(e*e-R*R),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let k=T/t,C=s+k*r;u.x=-A*Math.cos(C),u.y=R,u.z=A*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(k+b,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],y=h[p][x],R=h[p+1][x],A=h[p+1][x+1];(p!==0||a>0)&&f.push(M,y,A),(p!==n-1||c<Math.PI)&&f.push(y,R,A)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zo=class i extends Zt{constructor(e=new Jr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new tt,h=new O,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),p()}function m(M){h=e.getPointAt(M/t,h);let y=a.normals[M],R=a.binormals[M];for(let A=0;A<=s;A++){let b=A/s*Math.PI*2,T=Math.sin(b),k=-Math.cos(b);c.x=k*y.x+T*R.x,c.y=k*y.y+T*R.y,c.z=k*y.z+T*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let R=(s+1)*(M-1)+(y-1),A=(s+1)*M+(y-1),b=(s+1)*M+y,T=(s+1)*(M-1)+y;g.push(R,A,T),g.push(A,b,T)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)l.x=M/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ra(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bp(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _i(i){let e={};for(let t=0;t<i.length;t++){let n=ra(i[t]);for(let s in n)e[s]=n[s]}return e}function Bp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Om={clone:ra,merge:_i},Lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lv,this.fragmentShader=Dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=Pv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zi=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends zi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var kl=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _r(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Fv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Nv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hu:r=e,o=2*t-n;break;case Gu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hu:a=e,c=2*n-t;break;case Gu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+x*a[l+R]+M*a[c+R]+y*a[u+R];return r}},Gl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Vl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wl=class extends Ts{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[l+g],m=a[c+g],p=f*d+g*2,x=u[p],M=u[p+1],y=e*d+g*2,R=h[y],A=h[y+1],b=Ov(n,t,x,R,s);r[g]=Bm(b,v,M,A,m)}return r}};function Bm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Uv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ov(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Bm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Uv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_r(t,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_r(e.times,Array),values:_r(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ro(e.settings)&&(n.settings={inTangents:_r(e.settings.inTangents,Array),outTangents:_r(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break;case ku:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ro(this.settings)&&(zp(this.settings.inTangents,e),zp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ro(this.settings)&&(Hp(this.settings.inTangents,e),Hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(St("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(St("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){St("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){St("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&S0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){St("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Hr;var Ys=class extends Hi{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=zr;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="color";var $s=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}};$s.prototype.ValueTypeName="number";var ql=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zs=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Hi{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=zr;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}};wr.prototype.ValueTypeName="vector";var ec=class{constructor(e="",t=-1,n=[],s=xm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Rs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(kv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Hi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Fv(c);c=kp(c,1,h),l=kp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new $s(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Bv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $s;case"vector":case"vector2":case"vector3":case"vector4":return wr;case"color":return Qo;case"quaternion":return Zs;case"bool":case"boolean":return Ys;case"string":return Qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bv(i.type);if(i.times===void 0){let n=[],s=[];Nv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ro(i.settings)&&(t.settings={inTangents:_r(i.settings.inTangents,Float32Array),outTangents:_r(i.settings.outTangents,Float32Array)}),t}var Ss={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},km=new Jl,As=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws={},Xu=class extends Error{constructor(e,t){super(e),this.response=t}},Ja=class extends As{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ss.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ws[e]!==void 0){Ws[e].push({onLoad:t,onProgress:n,onError:s});return}Ws[e]=[],Ws[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&lt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ws[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let A=0,b=h.length;A<b;A++){let T=h[A];T.onProgress&&T.onProgress(R)}p.enqueue(y),x()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Xu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ss.add(`file:${e}`,l);let h=Ws[e];delete Ws[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ws[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ws[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Aa=new WeakMap,Xl=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ss.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Aa.get(a);u===void 0&&(u=[],Aa.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Da("img");function c(){h(),t&&t(this);let u=Aa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Aa.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ss.remove(`image:${e}`);let d=Aa.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Aa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ss.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var tc=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new Pn,a=new Xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Kr=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nc=class extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uu=new dt,Vp=new O,Wp=new O,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vp),Wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===La||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new O,ml=new Pi,Ms=new O,jr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pl,ml,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xr=new O,qp=new tt,Jp=new tt,En=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,qp,Jp),t.subVectors(Jp,qp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ku=class extends Xa{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Yr=class extends Kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ju=class extends Xa{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ic=class extends Kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},er=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends Xa{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sc=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Yu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ka=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ou=new WeakMap,rc=class extends As{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&lt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&lt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ss.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Ou.has(a)===!0?(s&&s(Ou.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ss.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ou.set(c,l),Ss.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ss.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ra=-90,Ca=1,ja=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Ra,Ca,e,t);s.layers=this.layers,this.add(s);let r=new En(Ra,Ca,e,t);r.layers=this.layers,this.add(r);let a=new En(Ra,Ca,e,t);a.layers=this.layers,this.add(a);let o=new En(Ra,Ca,e,t);o.layers=this.layers,this.add(o);let c=new En(Ra,Ca,e,t);c.layers=this.layers,this.add(c);let l=new En(Ra,Ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var If="\\[\\]\\.:\\/",zv=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",Hv="[^"+If.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",Pf),Vv=/(WCOD+)?/.source.replace("WCOD",Hv),Wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),Jv=new RegExp("^"+Gv+Vv+Wv+qv+"$"),Xv=["material","materials","bones","map"],$u=class{constructor(e,t,n){let s=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zv,"")}static parseTrackName(e){let t=Jv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){St("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){St("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){St("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){St("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){St("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){St("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){St("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;St("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){St("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){St("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=$u;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var Xp=new dt,ac=class{constructor(e,t,n=0,s=1/0){this.ray=new Mr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):St("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xp),this}intersectObject(e,t=!0,n=[]){return Zu(e,this,n,t),n.sort(Kp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zu(e[s],this,n,t);return n.sort(Kp),n}};function Kp(i,e){return i.distance-e.distance}function Zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zu(r[a],e,t,!0)}}var Qu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Lf(i,e,t,n){let s=Kv(n);switch(t){case vf:return i*e;case eh:return i*e/s.components*s.byteLength;case th:return i*e/s.components*s.byteLength;case Tr:return i*e*2/s.components*s.byteLength;case nh:return i*e*2/s.components*s.byteLength;case bf:return i*e*3/s.components*s.byteLength;case Gi:return i*e*4/s.components*s.byteLength;case ih:return i*e*4/s.components*s.byteLength;case oc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(i,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(i,8)*Math.max(e,8)/2;case ch:case lh:case uh:case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:case uc:case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rh:case Ch:case Ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fc:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kv(i){switch(i){case xi:case df:return{byteLength:1,components:1};case eo:case pf:case Ki:return{byteLength:2,components:1};case Zl:case Ql:return{byteLength:2,components:4};case bs:case to:case Li:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function og(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yv(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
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
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ib=`#ifdef USE_AOMAP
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
#endif`,sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rb=`#ifdef USE_BATCHING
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
#endif`,ab=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hb=`#ifdef USE_IRIDESCENCE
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
#endif`,ub=`#ifdef USE_BUMPMAP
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_b=`#define PI 3.141592653589793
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
} // validated`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ob=`#ifdef USE_GRADIENTMAP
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
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xb=`PhysicalMaterial material;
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
#endif`,Kb=`uniform sampler2D dfgLUT;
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
}`,jb=`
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,$b=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,M_=`#define TOON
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
}`,S_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:$v,alphahash_pars_fragment:Zv,alphamap_fragment:Qv,alphamap_pars_fragment:eb,alphatest_fragment:tb,alphatest_pars_fragment:nb,aomap_fragment:ib,aomap_pars_fragment:sb,batching_pars_vertex:rb,batching_vertex:ab,begin_vertex:ob,beginnormal_vertex:cb,bsdfs:lb,iridescence_fragment:hb,bumpmap_pars_fragment:ub,clipping_planes_fragment:fb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:pb,clipping_planes_vertex:mb,color_fragment:gb,color_pars_fragment:vb,color_pars_vertex:bb,color_vertex:xb,common:_b,defaultnormal_vertex:yb,displacementmap_pars_vertex:Mb,displacementmap_vertex:Sb,emissivemap_fragment:wb,emissivemap_pars_fragment:Eb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Rb,envmap_common_pars_fragment:Cb,envmap_pars_fragment:Ib,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:Gb,envmap_vertex:Lb,fog_vertex:Db,fog_pars_vertex:Fb,fog_fragment:Nb,fog_pars_fragment:Ub,gradientmap_pars_fragment:Ob,lightmap_pars_fragment:Bb,lights_lambert_fragment:kb,lights_lambert_pars_fragment:zb,lights_pars_begin:Hb,lights_toon_fragment:Vb,lights_toon_pars_fragment:Wb,lights_phong_fragment:qb,lights_phong_pars_fragment:Jb,lights_physical_fragment:Xb,lights_physical_pars_fragment:Kb,lights_fragment_begin:jb,lights_fragment_maps:Yb,lights_fragment_end:$b,lightprobes_pars_fragment:Zb,logdepthbuf_fragment:Qb,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:vx,normal_vertex:bx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:kx,specularmap_fragment:zx,specularmap_pars_fragment:Hx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:qx,uv_pars_fragment:Jx,uv_pars_vertex:Xx,uv_vertex:Kx,worldpos_vertex:jx,background_vert:Yx,background_frag:$x,backgroundCube_vert:Zx,backgroundCube_frag:Qx,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:a_,equirect_frag:o_,linedashed_vert:c_,linedashed_frag:l_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:f_,meshlambert_frag:d_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:v_,meshphong_vert:b_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:y_,meshtoon_vert:M_,meshtoon_frag:S_,points_vert:w_,points_frag:E_,shadow_vert:T_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},Ye={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Is={basic:{uniforms:_i([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:_i([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:_i([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:_i([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:_i([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new it(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:_i([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:_i([Ye.points,Ye.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:_i([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:_i([Ye.common,Ye.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:_i([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:_i([Ye.sprite,Ye.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:_i([Ye.common,Ye.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:_i([Ye.lights,Ye.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Is.physical={uniforms:_i([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Oh={r:0,b:0,g:0},I_=new dt,cg=new wt;cg.set(-1,0,0,0,1,0,0,0,1);function P_(i,e,t,n,s,r){let a=new it(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(x){let M=!1,y=f(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,M){let y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new ft(new Zn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ra(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cg),l.material.toneMapped=kt.getTransfer(y.colorSpace)!==rn,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ft(new Sn(2,2),new cn({name:"BackgroundMaterial",uniforms:ra(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=kt.getTransfer(y.colorSpace)!==rn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,M){x.getRGB(Oh,Cf(i)),t.buffers.color.setClear(Oh.r,Oh.g,Oh.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:v,dispose:p}}function L_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,N,H,P,K){let X=!1,q=u(I,P,H,N);r!==q&&(r=q,l(r.object)),X=f(I,P,H,K),X&&g(I,P,H,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,N,H,P),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,N,H,P){let K=P.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let q=I.isInstancedMesh===!0?I.id:0,le=X[q];le===void 0&&(le={},X[q]=le);let F=le[H.id];F===void 0&&(F={},le[H.id]=F);let j=F[K];return j===void 0&&(j=d(c()),F[K]=j),j}function d(I){let N=[],H=[],P=[];for(let K=0;K<t;K++)N[K]=0,H[K]=0,P[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,N,H,P){let K=r.attributes,X=N.attributes,q=0,le=H.getAttributes();for(let F in le)if(le[F].location>=0){let ne=K[F],we=X[F];if(we===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(we=I.instanceColor)),ne===void 0||ne.attribute!==we||we&&ne.data!==we.data)return!0;q++}return r.attributesNum!==q||r.index!==P}function g(I,N,H,P){let K={},X=N.attributes,q=0,le=H.getAttributes();for(let F in le)if(le[F].location>=0){let ne=X[F];ne===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));let we={};we.attribute=ne,ne&&ne.data&&(we.data=ne.data),K[F]=we,q++}r.attributes=K,r.attributesNum=q,r.index=P}function v(){let I=r.newAttributes;for(let N=0,H=I.length;N<H;N++)I[N]=0}function m(I){p(I,0)}function p(I,N){let H=r.newAttributes,P=r.enabledAttributes,K=r.attributeDivisors;H[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),K[I]!==N&&(i.vertexAttribDivisor(I,N),K[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let H=0,P=N.length;H<P;H++)N[H]!==I[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function M(I,N,H,P,K,X,q){q===!0?i.vertexAttribIPointer(I,N,H,K,X):i.vertexAttribPointer(I,N,H,P,K,X)}function y(I,N,H,P){v();let K=P.attributes,X=H.getAttributes(),q=N.defaultAttributeValues;for(let le in X){let F=X[le];if(F.location>=0){let j=K[le];if(j===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let ne=j.normalized,we=j.itemSize,Ne=e.get(j);if(Ne===void 0)continue;let G=Ne.buffer,oe=Ne.type,ie=Ne.bytesPerElement,be=oe===i.INT||oe===i.UNSIGNED_INT||j.gpuType===to;if(j.isInterleavedBufferAttribute){let J=j.data,ue=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Pe=j.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Ee=0;Ee<F.locationSize;Ee++)p(F.location+Ee,J.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ee=0;Ee<F.locationSize;Ee++)m(F.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ee=0;Ee<F.locationSize;Ee++)M(F.location+Ee,we/F.locationSize,oe,ne,ue*ie,(Pe+we/F.locationSize*Ee)*ie,be)}else{if(j.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)p(F.location+J,j.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<F.locationSize;J++)m(F.location+J);i.bindBuffer(i.ARRAY_BUFFER,G);for(let J=0;J<F.locationSize;J++)M(F.location+J,we/F.locationSize,oe,ne,we*ie,we/F.locationSize*J*ie,be)}}else if(q!==void 0){let ne=q[le];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(F.location,ne);break;case 3:i.vertexAttrib3fv(F.location,ne);break;case 4:i.vertexAttrib4fv(F.location,ne);break;default:i.vertexAttrib1fv(F.location,ne)}}}}x()}function R(){k();for(let I in n){let N=n[I];for(let H in N){let P=N[H];for(let K in P){let X=P[K];for(let q in X)h(X[q].object),delete X[q];delete P[K]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let H in N){let P=N[H];for(let K in P){let X=P[K];for(let q in X)h(X[q].object),delete X[q];delete P[K]}}delete n[I.id]}function b(I){for(let N in n){let H=n[N];for(let P in H){let K=H[P];if(K[I.id]===void 0)continue;let X=K[I.id];for(let q in X)h(X[q].object),delete X[q];delete K[I.id]}}}function T(I){for(let N in n){let H=n[N],P=I.isInstancedMesh===!0?I.id:0,K=H[P];if(K!==void 0){for(let X in K){let q=K[X];for(let le in q)h(q[le].object),delete q[le];delete K[X]}delete H[P],Object.keys(H).length===0&&delete n[N]}}}function k(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function D_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Gi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==xi&&b!==Li&&!T&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:A}}function N_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gs,o=new wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,M=x*4,y=p.clippingState||null;c.value=y,y=h(g,d,M,f);for(let R=0;R!==M;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var vc=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Zr});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=gn),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zm=256,U_=3,O_=20,lg=256,hg=16,B_=3,k_=new O,z_=new it,Ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ja(1,10,null),this._boxMesh=new ft(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=k_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(z_));let m=new ja(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zm,Ef(e))}_fromTexture(e,t){e.mapping===na||e.mapping===Za?this._setSize(e.image.length===0?zm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hm(e,!1,!1),n=Math.log2(e)-U_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===na||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H_(),this._integrationMaterial=G_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-B_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Hm(i,e,t){return new vc(i,{minFilter:ci,generateMipmaps:e,type:Ki,colorSpace:ri,depthBuffer:t})}function bc(i,e,t){return new cn({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Nn,blending:Zr,depthTest:!1,depthWrite:!1})}function H_(){return bc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function G_(){return bc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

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
	`)}function V_(){return bc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O_}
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
	`)}function Gm(){return bc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vm(){return bc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===jl||f===Yl)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new vc(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===jl||f===Yl,v=f===na||f===Za;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ar(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Ar(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===jl?d.mapping=na:f===Yl&&(d.mapping=Za),d}function c(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function q_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kr("WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Oo:Uo,y=new M(Math.ceil(x/3)*6,1),R=y.array;if(v!==null){let b=v.array;p=v.version;for(let T=0,k=0;T<x;T+=3){let C=b[T+0],I=b[T+1],N=b[T+2];R[k++]=C,R[k++]=I,R[k++]=I,R[k++]=N,R[k++]=N,R[k++]=C}}else{p=m.version;for(let b=0,T=0;b<x;b+=3){let k=b+0,C=b+1,I=b+2;R[T++]=k,R[T++]=C,R[T++]=C,R[T++]=I,R[T++]=I,R[T++]=k}}y.version=p;let A=r.get(g);A&&e.remove(A),r.set(g,y)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function X_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function K_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:St("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function j_(i,e,t){let n=new WeakMap,s=new Xt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let k=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*R*4*u),b=new No(A,y,R,u);b.type=Li,b.needsUpdate=!0;let T=M*4;for(let C=0;C<u;C++){let I=m[C],N=p[C],H=x[C],P=y*R*4*C;for(let K=0;K<I.count;K++){let X=K*T;f===!0&&(s.fromBufferAttribute(I,K),A[P+X+0]=s.x,A[P+X+1]=s.y,A[P+X+2]=s.z,A[P+X+3]=0),g===!0&&(s.fromBufferAttribute(N,K),A[P+X+4]=s.x,A[P+X+5]=s.y,A[P+X+6]=s.z,A[P+X+7]=0),v===!0&&(s.fromBufferAttribute(H,K),A[P+X+8]=s.x,A[P+X+9]=s.y,A[P+X+10]=s.z,A[P+X+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new tt(y,R)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y_(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var $_={[of]:"LINEAR_TONE_MAPPING",[cf]:"REINHARD_TONE_MAPPING",[lf]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[Er]:"CUSTOM_TONE_MAPPING"};function Z_(i,e,t,n,s,r){let a=new $n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Zt;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(h,u),f=new er(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,M=[],y=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),c!==null&&c.setSize(R,A);for(let b=0;b<M.length;b++){let T=M[b];T.setSize&&T.setSize(R,A)}},this.setEffects=function(R){M=R,y=M.length>0&&M[0].isRenderPass===!0;let A=a.width,b=a.height;M.length>0&&o===null&&(o=new $n(A,b,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),c=new $n(A,b,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(k=>k.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ks(A,b),r===!0&&(l.format=nr,l.type=sa)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let k=0;k<M.length;k++){let C=M[k];C.setSize&&C.setSize(A,b),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(R,A){if(m||R.toneMapping===ns&&M.length===0)return!1;if(x=A,A!==null){let b=A.width,T=A.height;(a.width!==b||a.height!==T)&&this.setSize(b,T)}return y===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=ns,!0},this.hasRenderPass=function(){return y},this.end=function(R,A){R.toneMapping=p,m=!0;let b=a,T=o;for(let k=0;k<M.length;k++){let C=M[k];C.enabled!==!1&&(C.render(R,T,b,A),C.needsSwap!==!1&&(b=T,T=T===o?c:o))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,u.defines={},kt.getTransfer(g)===rn&&(u.defines.SRGB_TRANSFER="");let k=$_[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,R.setRenderTarget(x),R.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ug=new Pn,fg=new Ks(1,1),dg=new Wo(1),pg=new No,mg=new Ua,gg=new Vo,Wm=[],qm=[],Jm=new Float32Array(16),Xm=new Float32Array(9),Km=new Float32Array(4);function so(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wm[s];if(r===void 0&&(r=new Float32Array(s),Wm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zh(i,e){let t=qm[e];t===void 0&&(t=new Int32Array(e),qm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;i.uniform2fv(this.addr,e),qn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wn(t,e))return;i.uniform3fv(this.addr,e),qn(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;i.uniform4fv(this.addr,e),qn(t,e)}}function iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,n))return;Km.set(n),i.uniformMatrix2fv(this.addr,!1,Km),qn(t,n)}}function sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,n))return;Xm.set(n),i.uniformMatrix3fv(this.addr,!1,Xm),qn(t,n)}}function ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,n))return;Jm.set(n),i.uniformMatrix4fv(this.addr,!1,Jm),qn(t,n)}}function ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;i.uniform2iv(this.addr,e),qn(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;i.uniform3iv(this.addr,e),qn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;i.uniform4iv(this.addr,e),qn(t,e)}}function hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;i.uniform2uiv(this.addr,e),qn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;i.uniform3uiv(this.addr,e),qn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;i.uniform4uiv(this.addr,e),qn(t,e)}}function Hh(i){return i.version===0&&(i.compareFunction=Mf,i.needsUpdate=!0),i}function py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hh(fg):r=ug,t.setTexture2D(e||r,s)}function my(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mg,s)}function gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hh(dg):r=gg,t.setTextureCube(e||r,s)}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pg,s)}function by(i){switch(i){case 5126:return Q_;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return vy}}function xy(i,e){i.uniform1fv(this.addr,e)}function _y(i,e){let t=so(e,this.size,2);i.uniform2fv(this.addr,t)}function yy(i,e){let t=so(e,this.size,3);i.uniform3fv(this.addr,t)}function My(i,e){let t=so(e,this.size,4);i.uniform4fv(this.addr,t)}function Sy(i,e){let t=so(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wy(i,e){let t=so(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ey(i,e){let t=so(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ty(i,e){i.uniform1iv(this.addr,e)}function Ay(i,e){i.uniform2iv(this.addr,e)}function Ry(i,e){i.uniform3iv(this.addr,e)}function Cy(i,e){i.uniform4iv(this.addr,e)}function Iy(i,e){i.uniform1uiv(this.addr,e)}function Py(i,e){i.uniform2uiv(this.addr,e)}function Ly(i,e){i.uniform3uiv(this.addr,e)}function Dy(i,e){i.uniform4uiv(this.addr,e)}function Fy(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hh(fg):a=ug;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ny(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mg,r[a])}function Uy(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hh(dg):a=gg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Oy(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);Wn(n,r)||(i.uniform1iv(this.addr,r),qn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pg,r[a])}function By(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return My;case 35674:return Sy;case 35675:return wy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Oy}}var Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=by(t.type)}},Uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=By(t.type)}},Of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Df=/(\w+)(\])?(\[|\.)?/g;function jm(i,e){i.seq.push(e),i.map[e.id]=e}function ky(i,e,t){let n=i.name,s=n.length;for(Df.lastIndex=0;;){let r=Df.exec(n),a=Df.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){jm(t,l===void 0?new Nf(o,i,e):new Uf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Of(o),jm(t,u)),t=u}}}var io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ky(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ym(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zy=37297,Hy=0;function Gy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $m=new wt;function Vy(i){kt._getMatrix($m,kt.workingColorSpace,i);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case Do:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gy(i.getShaderSource(e),o)}else return r}function Wy(i,e){let t=Vy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qy={[of]:"Linear",[cf]:"Reinhard",[lf]:"Cineon",[ta]:"ACESFilmic",[hf]:"AgX",[uf]:"Neutral",[Er]:"Custom"};function Jy(i,e){let t=qy[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bh=new O;function Xy(){kt.getLuminanceCoefficients(Bh);let i=Bh.x.toFixed(4),e=Bh.y.toFixed(4),t=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function jy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gc(i){return i!==""}function Qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(i){return i.replace($y,Zy)}function Zy(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bf(t)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(i){return i.replace(Qy,e1)}function e1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ng(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var t1={[$r]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function n1(i){return t1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i1={[Za]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r1={[af]:"ENVMAP_BLENDING_MULTIPLY",[gm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function o1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=n1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s1(t),u=a1(t),d=Ky(t),f=jy(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gc).join(`
`),m.length>0&&(m+=`
`)):(v=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),m=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Lt.tonemapping_pars_fragment:"",t.toneMapping!==ns?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Wy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),a=Bf(a),a=Qm(a,t),a=eg(a,t),o=Bf(o),o=Qm(o,t),o=eg(o,t),a=tg(a),o=tg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,M=p+m+o,y=Ym(s,s.VERTEX_SHADER,x),R=Ym(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(R)||"",P=I.trim(),K=N.trim(),X=H.trim(),q=!0,le=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,R);else{let F=Zm(s,y,"vertex"),j=Zm(s,R,"fragment");St("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+F+`
`+j)}else P!==""?lt("WebGLProgram: Program Info Log:",P):(K===""||X==="")&&(le=!1);le&&(C.diagnostics={runnable:q,programLog:P,vertexShader:{log:K,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(R),b=new io(s,g),T=Yy(s,g)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,zy)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=R,this}var c1=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zf(e),t.set(e,n)),n}},zf=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function l1(i){return i===Tr||i===uc||i===fc}function h1(i,e,t,n,s,r){let a=new Oa,o=new kf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,T,k,C,I,N){let H=C.fog,P=I.geometry,K=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=e.get(b.envMap||K,X),le=d[b.type],F=n.precision;b.precision!==null&&(F=n.getMaxPrecision(b.precision),F!==b.precision&&lt("WebGLProgram.getParameters:",b.precision,"not supported, using",F,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=j!==void 0?j.length:0,we=0;P.morphAttributes.position!==void 0&&(we=1),P.morphAttributes.normal!==void 0&&(we=2),P.morphAttributes.color!==void 0&&(we=3);let Ne,G,oe,ie;if(le){let De=Is[le];Ne=De.vertexShader,G=De.fragmentShader}else{Ne=b.vertexShader,G=b.fragmentShader;let De=o.getVertexShaderStage(b),Et=o.getFragmentShaderStage(b);o.update(b,De,Et),oe=De.id,ie=Et.id}let be=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ue=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,Ee=!!b.map,He=!!b.matcap,Oe=!!q,Ve=Oe&&q.isPMREMTexture===!0,ut=!!b.aoMap,Ze=!!b.lightMap,Te=!!b.bumpMap&&b.wireframe===!1,Ae=!!b.normalMap,ke=!!b.displacementMap,Xe=!!b.emissiveMap,ze=!!b.metalnessMap,et=!!b.roughnessMap,xt=b.anisotropy>0,U=b.clearcoat>0,pt=b.diffuseRoughness>0,at=b.dispersion>0,mt=b.retroreflectivity>0,Le=b.iridescence>0,ee=b.sheen>0,he=b.transmission>0,Ce=xt&&!!b.anisotropyMap,w=U&&!!b.clearcoatMap,_=U&&!!b.clearcoatNormalMap,B=U&&!!b.clearcoatRoughnessMap,ce=pt&&!!b.diffuseRoughnessMap,Y=Le&&!!b.iridescenceMap,ge=Le&&!!b.iridescenceThicknessMap,ve=ee&&!!b.sheenColorMap,$=ee&&!!b.sheenRoughnessMap,V=!!b.specularMap,xe=!!b.specularColorMap,L=!!b.specularIntensityMap,re=he&&!!b.transmissionMap,te=he&&!!b.thicknessMap,Re=!!b.gradientMap,Se=!!b.alphaMap,Ie=b.alphaTest>0,Ke=!!b.alphaHash,rt=!!b.extensions,_e=ns;b.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Be=Ve?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ct={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:Ne,fragmentShader:G,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:F,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:ue,instancingColor:ue&&I.instanceColor!==null,instancingMorph:ue&&I.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ee,matcap:He,envMap:Oe,envMapMode:Oe&&q.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Be.length-1:null,envMapSize:Ve?Be[0].width:null,aoMap:ut,lightMap:Ze,bumpMap:Te,normalMap:Ae,displacementMap:ke,emissiveMap:Xe,normalMapObjectSpace:Ae&&b.normalMapType===ym,normalMapTangentSpace:Ae&&b.normalMapType===Fh,packedNormalMap:Ae&&b.normalMapType===Fh&&l1(b.normalMap.format),metalnessMap:ze,roughnessMap:et,anisotropy:xt,anisotropyMap:Ce,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:pt,diffuseRoughnessMap:ce,dispersion:at,retroreflection:mt,iridescence:Le,iridescenceMap:Y,iridescenceThicknessMap:ge,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:V,specularColorMap:xe,specularIntensityMap:L,transmission:he,transmissionMap:re,thicknessMap:te,gradientMap:Re,opaque:b.transparent===!1&&b.blending===$a&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ie,alphaHash:Ke,combine:b.combine,mapUv:Ee&&f(b.map.channel),aoMapUv:ut&&f(b.aoMap.channel),lightMapUv:Ze&&f(b.lightMap.channel),bumpMapUv:Te&&f(b.bumpMap.channel),normalMapUv:Ae&&f(b.normalMap.channel),displacementMapUv:ke&&f(b.displacementMap.channel),emissiveMapUv:Xe&&f(b.emissiveMap.channel),metalnessMapUv:ze&&f(b.metalnessMap.channel),roughnessMapUv:et&&f(b.roughnessMap.channel),anisotropyMapUv:Ce&&f(b.anisotropyMap.channel),clearcoatMapUv:w&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(b.sheenRoughnessMap.channel),specularMapUv:V&&f(b.specularMap.channel),specularColorMapUv:xe&&f(b.specularColorMap.channel),specularIntensityMapUv:L&&f(b.specularIntensityMap.channel),transmissionMapUv:re&&f(b.transmissionMap.channel),thicknessMapUv:te&&f(b.thicknessMap.channel),alphaMapUv:Se&&f(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ae||xt),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Ee||Se),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&Ae===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:we,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ee&&b.map.isVideoTexture===!0&&kt.getTransfer(b.map.colorSpace)===rn,decodeVideoTextureEmissive:Xe&&b.emissiveMap.isVideoTexture===!0&&kt.getTransfer(b.emissiveMap.colorSpace)===rn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&b.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function v(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let k in b.defines)T.push(k),T.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(m(T,b),p(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function m(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function p(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let T=d[b.type],k;if(T){let C=Is[T];k=Om.clone(C.uniforms)}else k=b.uniforms;return k}function M(b,T){let k=h.get(T);return k!==void 0?++k.usedTimes:(k=new o1(i,T,b,s),l.push(k),h.set(T,k)),k}function y(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:l,dispose:A}}function u1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function c(d,f,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let M=o(d,f,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function l(d,f,g,v,m,p){let x=o(d,f,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||f1),n.length>1&&n.sort(f||ig),s.length>1&&s.sort(f||ig)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function d1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sg,i.set(n,[a])):s>=r.length?(a=new sg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new it};break;case"SpotLight":t={position:new O,direction:new O,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function m1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g1=0;function v1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b1(i){let e=new p1,t=m1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new dt,a=new dt;function o(l){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,M=0,y=0,R=0,A=0,b=0,T=0,k=0,C=0;l.sort(v1);for(let N=0,H=l.length;N<H;N++){let P=l[N],K=P.color,X=P.intensity,q=P.distance,le=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Tr?le=P.shadow.map.texture:le=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=K.r*X,u+=K.g*X,d+=K.b*X;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],X);C++}else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=le;let we=j.getViewportCount();for(let Ne=0;Ne<we;Ne++)n.sunShadowMatrix[v+Ne]=j.getMatrix(Ne),n.sunShadowCascade[v+Ne]=j._cascadeData[Ne];v+=we,g++}n.sun[f]=F,f++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=P.shadow.matrix,R++}n.directional[m]=F,m++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(K).multiplyScalar(X),F.distance=q,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[x]=F;let j=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,j.updateMatrices(P),P.castShadow&&k++),n.spotLightMatrix[x]=j.matrix,P.castShadow){let ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=le,b++}x++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(K).multiplyScalar(X),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=F,M++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let j=P.shadow,ne=t.get(P);ne.shadowIntensity=j.intensity,ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,n.pointShadow[p]=ne,n.pointShadowMap[p]=le,n.pointShadowMatrix[p]=P.shadow.matrix,A++}n.point[p]=F,p++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(X),F.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[y]=F,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==b||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+T-k,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=C,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=b,I.numSpotMaps=T,I.numLightProbes=C,n.version=g1++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){let y=l[x];if(y.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(y.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function rg(i){let e=new b1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function x1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rg(i),e.set(s,[o])):r>=a.length?(o=new rg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`,M1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],S1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ag=new dt,mc=new O,Ff=new O;function w1(i,e,t){let n=new Sr,s=new tt,r=new tt,a=new Xt,o=new kl,c=new zl,l={},h=t.maxTextureSize,u={[Vn]:Nn,[Nn]:Vn,[An]:An},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let p=this.type;this.render=function(A,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===$p&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let k=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Zr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==this.type;H&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(K=>K.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,K=A.length;P<K;P++){let X=A[P],q=X.shadow;if(q===void 0){lt("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let le=q.getFrameExtents();s.multiply(le),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,q.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=F,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ya){if(X.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new $n(s.x,s.y,{format:Tr,type:Ki,minFilter:gn,magFilter:gn,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new Ks(s.x,s.y,Li),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=Js,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn}else X.isPointLight?(q.map=new vc(s.x),q.map.depthTexture=new Wo(s.x,bs)):(q.map=new $n(s.x,s.y),q.map.depthTexture=new Ks(s.x,s.y,bs)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=Js,this.type===$r?(q.map.depthTexture.compareFunction=F?yf:_f,q.map.depthTexture.minFilter=gn,q.map.depthTexture.magFilter=gn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let j=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,T);let ne=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let we=0;we<j;we++){let Ne=q.getCamera(we);if(X.isPointLight){let G=q.camera,oe=q.matrix,ie=X.distance||G.far;ie!==G.far&&(G.far=ie,G.updateProjectionMatrix()),mc.setFromMatrixPosition(X.matrixWorld),G.position.copy(mc),Ff.copy(G.position),Ff.add(M1[we]),G.up.copy(S1[we]),G.lookAt(Ff),G.updateMatrixWorld(),oe.makeTranslation(-mc.x,-mc.y,-mc.z),ag.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ag,G.coordinateSystem,G.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,we),i.clear();else{we===0&&(i.setRenderTarget(q.map),i.clear());let G=q.getViewport(we);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),N.viewport(a)}n=q.getFrustum(we),y(b,T,Ne,X,ne,this.type)}q.isPointLightShadow!==!0&&this.type===Ya&&x(q,T),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(k,C,I)};function x(A,b){let T=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new $n(s.x,s.y,{format:Tr,type:Ki}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,T,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,T,f,v,null)}function M(A,b,T,k){let C=null,I=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)C=I;else if(C=T.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=C.uuid,H=b.uuid,P=l[N];P===void 0&&(P={},l[N]=P);let K=P[H];K===void 0&&(K=C.clone(),P[H]=K,b.addEventListener("dispose",R)),C=K}if(C.visible=b.visible,C.wireframe=b.wireframe,k===Ya?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=i.properties.get(C);N.light=T}return C}function y(A,b,T,k,C,I){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Ya)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let P=e.update(A),K=A.material;if(Array.isArray(K)){let X=P.groups;for(let q=0,le=X.length;q<le;q++){let F=X[q],j=K[F.materialIndex];if(j&&j.visible){let ne=M(A,j,k,I);A.onBeforeShadow(i,A,b,T,P,ne,F),i.renderBufferDirect(T,null,P,ne,A,F),A.onAfterShadow(i,A,b,T,P,ne,F)}}}else if(K.visible){let X=M(A,K,k,I);A.onBeforeShadow(i,A,b,T,P,X,null),i.renderBufferDirect(T,null,P,X,A,null),A.onAfterShadow(i,A,b,T,P,X,null)}}let H=A.children;for(let P=0,K=H.length;P<K;P++)y(H[P],b,T,k,C,I)}function R(A){A.target.removeEventListener("dispose",R);for(let T in l){let k=l[T],C=A.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function E1(i,e){function t(){let L=!1,re=new Xt,te=null,Re=new Xt(0,0,0,0);return{setMask:function(Se){te!==Se&&!L&&(i.colorMask(Se,Se,Se,Se),te=Se)},setLocked:function(Se){L=Se},setClear:function(Se,Ie,Ke,rt,_e){_e===!0&&(Se*=rt,Ie*=rt,Ke*=rt),re.set(Se,Ie,Ke,rt),Re.equals(re)===!1&&(i.clearColor(Se,Ie,Ke,rt),Re.copy(re))},reset:function(){L=!1,te=null,Re.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,te=null,Re=null,Se=null;return{setReversed:function(Ie){if(re!==Ie){let Ke=e.get("EXT_clip_control");Ie?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),re=Ie;let rt=Se;Se=null,this.setClear(rt)}},getReversed:function(){return re},setTest:function(Ie){Ie?J(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Ie){te!==Ie&&!L&&(i.depthMask(Ie),te=Ie)},setFunc:function(Ie){if(re&&(Ie=Pm[Ie]),Re!==Ie){switch(Ie){case bl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Pa:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ie}},setLocked:function(Ie){L=Ie},setClear:function(Ie){Se!==Ie&&(Se=Ie,re&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){L=!1,te=null,Re=null,Se=null,re=!1}}}function s(){let L=!1,re=null,te=null,Re=null,Se=null,Ie=null,Ke=null,rt=null,_e=null;return{setTest:function(Be){L||(Be?J(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Be){re!==Be&&!L&&(i.stencilMask(Be),re=Be)},setFunc:function(Be,ct,De){(te!==Be||Re!==ct||Se!==De)&&(i.stencilFunc(Be,ct,De),te=Be,Re=ct,Se=De)},setOp:function(Be,ct,De){(Ie!==Be||Ke!==ct||rt!==De)&&(i.stencilOp(Be,ct,De),Ie=Be,Ke=ct,rt=De)},setLocked:function(Be){L=Be},setClear:function(Be){_e!==Be&&(i.clearStencil(Be),_e=Be)},reset:function(){L=!1,re=null,te=null,Re=null,Se=null,Ie=null,Ke=null,rt=null,_e=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,M=null,y=null,R=null,A=null,b=null,T=new it(0,0,0),k=0,C=!1,I=null,N=null,H=null,P=null,K=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,le=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=le>=1):F.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=le>=2);let j=null,ne={},we=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),G=new Xt().fromArray(we),oe=new Xt().fromArray(Ne);function ie(L,re,te,Re){let Se=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(L,Ie),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<te;Ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(re+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ie}let be={};be[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Pa),Te(!1),Ae(ef),J(i.CULL_FACE),ut(Zr);function J(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ue(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pe(L,re){return d[L]!==re?(i.bindFramebuffer(L,re),d[L]=re,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Ee(L,re){let te=g,Re=!1;if(L){te=f.get(re),te===void 0&&(te=[],f.set(re,te));let Se=L.textures;if(te.length!==Se.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ke=Se.length;Ie<Ke;Ie++)te[Ie]=i.COLOR_ATTACHMENT0+Ie;te.length=Se.length,Re=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Re=!0);Re&&i.drawBuffers(te)}function He(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let Oe={[ea]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[em]:i.FUNC_REVERSE_SUBTRACT};Oe[tm]=i.MIN,Oe[nm]=i.MAX;let Ve={[im]:i.ZERO,[sm]:i.ONE,[rm]:i.SRC_COLOR,[sf]:i.SRC_ALPHA,[um]:i.SRC_ALPHA_SATURATE,[lm]:i.DST_COLOR,[om]:i.DST_ALPHA,[am]:i.ONE_MINUS_SRC_COLOR,[rf]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[cm]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[dm]:i.ONE_MINUS_CONSTANT_COLOR,[pm]:i.CONSTANT_ALPHA,[mm]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(L,re,te,Re,Se,Ie,Ke,rt,_e,Be){if(L===Zr){m===!0&&(ue(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),L!==Zp){if(L!==p||Be!==C){if((x!==ea||R!==ea)&&(i.blendEquation(i.FUNC_ADD),x=ea,R=ea),Be)switch(L){case $a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:St("WebGLState: Invalid blending: ",L);break}else switch(L){case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tf:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nf:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",L);break}M=null,y=null,A=null,b=null,T.set(0,0,0),k=0,p=L,C=Be}return}Se=Se||re,Ie=Ie||te,Ke=Ke||Re,(re!==x||Se!==R)&&(i.blendEquationSeparate(Oe[re],Oe[Se]),x=re,R=Se),(te!==M||Re!==y||Ie!==A||Ke!==b)&&(i.blendFuncSeparate(Ve[te],Ve[Re],Ve[Ie],Ve[Ke]),M=te,y=Re,A=Ie,b=Ke),(rt.equals(T)===!1||_e!==k)&&(i.blendColor(rt.r,rt.g,rt.b,_e),T.copy(rt),k=_e),p=L,C=!1}function Ze(L,re){L.side===An?ue(i.CULL_FACE):J(i.CULL_FACE);let te=L.side===Nn;re&&(te=!te),Te(te),L.blending===$a&&L.transparent===!1?ut(Zr):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Re=L.stencilWrite;o.setTest(Re),Re&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Ae(L){L!==jp?(J(i.CULL_FACE),L!==N&&(L===ef?i.cullFace(i.BACK):L===Yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),N=L}function ke(L){L!==H&&(q&&i.lineWidth(L),H=L)}function Xe(L,re,te){L?(J(i.POLYGON_OFFSET_FILL),(P!==re||K!==te)&&(P=re,K=te,a.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):ue(i.POLYGON_OFFSET_FILL)}function ze(L){L?J(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function et(L){L===void 0&&(L=i.TEXTURE0+X-1),j!==L&&(i.activeTexture(L),j=L)}function xt(L,re,te){te===void 0&&(j===null?te=i.TEXTURE0+X-1:te=j);let Re=ne[te];Re===void 0&&(Re={type:void 0,texture:void 0},ne[te]=Re),(Re.type!==L||Re.texture!==re)&&(j!==te&&(i.activeTexture(te),j=te),i.bindTexture(L,re||be[L]),Re.type=L,Re.texture=re)}function U(){let L=ne[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(L){St("WebGLState:",L)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(L){St("WebGLState:",L)}}function mt(){try{i.texSubImage2D(...arguments)}catch(L){St("WebGLState:",L)}}function Le(){try{i.texSubImage3D(...arguments)}catch(L){St("WebGLState:",L)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(L){St("WebGLState:",L)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(L){St("WebGLState:",L)}}function Ce(){try{i.texStorage2D(...arguments)}catch(L){St("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){St("WebGLState:",L)}}function _(){try{i.texImage2D(...arguments)}catch(L){St("WebGLState:",L)}}function B(){try{i.texImage3D(...arguments)}catch(L){St("WebGLState:",L)}}function ce(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Y(L,re){u[L]!==re&&(i.pixelStorei(L,re),u[L]=re)}function ge(L){G.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function ve(L){oe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),oe.copy(L))}function $(L,re){let te=l.get(re);te===void 0&&(te=new WeakMap,l.set(re,te));let Re=te.get(L);Re===void 0&&(Re=i.getUniformBlockIndex(re,L.name),i.uniformBlockBinding(re,Re,Re),te.set(L,Re))}function V(L,re,te){let Se=l.get(re).get(L);c[Se]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,te),c[Se]=te)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ne={},d={},c={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,M=null,y=null,R=null,A=null,b=null,T=new it(0,0,0),k=0,C=!1,I=null,N=null,H=null,P=null,K=null,G.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ue,bindFramebuffer:Pe,drawBuffers:Ee,useProgram:He,setBlending:ut,setMaterial:Ze,setFlipSided:Te,setCullFace:Ae,setLineWidth:ke,setPolygonOffset:Xe,setScissorTest:ze,activeTexture:et,bindTexture:xt,unbindTexture:U,compressedTexImage2D:pt,compressedTexImage3D:at,texImage2D:_,texImage3D:B,pixelStorei:Y,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:V,texStorage2D:Ce,texStorage3D:w,texSubImage2D:mt,texSubImage3D:Le,compressedTexSubImage2D:ee,compressedTexSubImage3D:he,scissor:ge,viewport:ve,reset:xe}}function T1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,_){return m?new OffscreenCanvas(w,_):Da("canvas")}function x(w,_,B){let ce=1,Y=Ce(w);if((Y.width>B||Y.height>B)&&(ce=B/Math.max(Y.width,Y.height)),ce<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ge=Math.floor(ce*Y.width),ve=Math.floor(ce*Y.height);d===void 0&&(d=p(ge,ve));let $=_?p(ge,ve):d;return $.width=ge,$.height=ve,$.getContext("2d").drawImage(w,0,0,ge,ve),lt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ge+"x"+ve+")."),$}else return"data"in w&&lt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function M(w){return w.generateMipmaps}function y(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,_,B,ce,Y,ge=!1){if(w!==null){if(i[w]!==void 0)return i[w];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;ce&&(ve=e.get("EXT_texture_norm16"),ve||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8),B===i.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),B===i.SHORT&&ve&&($=ve.R16_SNORM_EXT)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),_===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8),B===i.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),B===i.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),B===i.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let V=ge?Do:kt.getTransfer(Y);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=V===rn?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),B===i.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(w,_){let B;return w?_===null||_===bs||_===sa?B=i.DEPTH24_STENCIL8:_===Li?B=i.DEPTH32F_STENCIL8:_===eo&&(B=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===bs||_===sa?B=i.DEPTH_COMPONENT24:_===Li?B=i.DEPTH_COMPONENT32F:_===eo&&(B=i.DEPTH_COMPONENT16),B}function T(w,_){return M(w)===!0||w.isFramebufferTexture&&w.minFilter!==mn&&w.minFilter!==gn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function k(w){let _=new WeakRef(w);n.get(w).__ref=_,g.add(_),v.register(w,_,_)}function C(w){let _=n.get(w).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function I(w){H(w.target)}function N(w){P(w.target)}function H(w){w.removeEventListener("dispose",I),C(w),X(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function P(w){w.removeEventListener("dispose",N),C(w),le(w)}function K(){for(let w of g){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):H(_))}g.clear(),u.clear()}function X(w){let _=n.get(w);if(_.__webglInit===void 0)return;let B=w.source,ce=f.get(B);if(ce){let Y=ce[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&q(w),Object.keys(ce).length===0&&f.delete(B)}n.remove(w)}function q(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let B=w.source,ce=f.get(B);delete ce[_.__cacheKey],a.memory.textures--}function le(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&H(B),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let ge=0;ge<_.__webglFramebuffer[Y].length;ge++)i.deleteFramebuffer(_.__webglFramebuffer[Y][ge]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=w.textures;for(let Y=0,ge=ce.length;Y<ge;Y++){let ve=n.get(ce[Y]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ce[Y])}n.remove(w)}let F=0;function j(){F=0}function ne(){return F}function we(w){F=w}function Ne(){let w=F;return w>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,w}function G(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function oe(w,_){let B=n.get(w);if(w.isVideoTexture&&ee(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let ce=w.image;if(ce===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(B,w,_);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function ie(w,_){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){Ze(B,w,_);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function be(w,_){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){Ze(B,w,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function J(w,_){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Te(B,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let ue={[Ii]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[es]:i.MIRRORED_REPEAT},Pe={[mn]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Ee={[Sm]:i.NEVER,[Mf]:i.ALWAYS,[wm]:i.LESS,[_f]:i.LEQUAL,[Em]:i.EQUAL,[yf]:i.GEQUAL,[Tm]:i.GREATER,[Am]:i.NOTEQUAL};function He(w,_){if(_.type===Li&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===gn||_.magFilter===Qa||_.magFilter===ia||_.magFilter===ci||_.minFilter===gn||_.minFilter===Qa||_.minFilter===ia||_.minFilter===ci)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ue[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ue[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ue[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Pe[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Pe[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===mn||_.minFilter!==ia&&_.minFilter!==ci||_.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Oe(w,_){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",I),k(_));let ce=_.source,Y=f.get(ce);Y===void 0&&(Y={},f.set(ce,Y));let ge=G(_);if(ge!==w.__cacheKey){Y[ge]===void 0&&(Y[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Y[ge].usedTimes++;let ve=Y[w.__cacheKey];ve!==void 0&&(Y[w.__cacheKey].usedTimes--,ve.usedTimes===0&&q(_)),w.__cacheKey=ge,w.__webglTexture=Y[ge].texture}return B}function Ve(w,_,B){return Math.floor(Math.floor(w/B)/_)}function ut(w,_,B,ce){let ge=w.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,ce,_.data);else{ge.sort((L,re)=>L.start-re.start);let ve=0;for(let L=1;L<ge.length;L++){let re=ge[ve],te=ge[L],Re=re.start+re.count,Se=Ve(te.start,_.width,4),Ie=Ve(re.start,_.width,4);te.start<=Re+1&&Se===Ie&&Ve(te.start+te.count-1,_.width,4)===Se?re.count=Math.max(re.count,te.start+te.count-re.start):(++ve,ge[ve]=te)}ge.length=ve+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),V=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let L=0,re=ge.length;L<re;L++){let te=ge[L],Re=Math.floor(te.start/4),Se=Math.ceil(te.count/4),Ie=Re%_.width,Ke=Math.floor(Re/_.width),rt=Se,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(i.TEXTURE_2D,0,Ie,Ke,rt,_e,B,ce,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,V),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Ze(w,_,B){let ce=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=i.TEXTURE_3D);let Y=Oe(w,_),ge=_.source;t.bindTexture(ce,w.__webglTexture,i.TEXTURE0+B);let ve=n.get(ge);if(ge.version!==ve.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let _e=kt.getPrimaries(kt.workingColorSpace),Be=_.colorSpace===is?null:kt.getPrimaries(_.colorSpace),ct=_.colorSpace===is||_e===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let V=x(_.image,!1,s.maxTextureSize);V=he(_,V);let xe=r.convert(_.format,_.colorSpace),L=r.convert(_.type),re=A(_.internalFormat,xe,L,_.normalized,_.colorSpace,_.isVideoTexture);He(ce,_);let te,Re=_.mipmaps,Se=_.isVideoTexture!==!0,Ie=ve.__version===void 0||Y===!0,Ke=ge.dataReady,rt=T(_,V);if(_.isDepthTexture)re=b(_.format===nr,_.type),Ie&&(Se?t.texStorage2D(i.TEXTURE_2D,1,re,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,re,V.width,V.height,0,xe,L,null));else if(_.isDataTexture)if(Re.length>0){Se&&Ie&&t.texStorage2D(i.TEXTURE_2D,rt,re,Re[0].width,Re[0].height);for(let _e=0,Be=Re.length;_e<Be;_e++)te=Re[_e],Se?Ke&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,te.width,te.height,xe,L,te.data):t.texImage2D(i.TEXTURE_2D,_e,re,te.width,te.height,0,xe,L,te.data);_.generateMipmaps=!1}else Se?(Ie&&t.texStorage2D(i.TEXTURE_2D,rt,re,V.width,V.height),Ke&&ut(_,V,xe,L)):t.texImage2D(i.TEXTURE_2D,0,re,V.width,V.height,0,xe,L,V.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Se&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,re,Re[0].width,Re[0].height,V.depth);for(let _e=0,Be=Re.length;_e<Be;_e++)if(te=Re[_e],_.format!==Gi)if(xe!==null)if(Se){if(Ke)if(_.layerUpdates.size>0){let ct=Lf(te.width,te.height,_.format,_.type);for(let De of _.layerUpdates){let Et=te.data.subarray(De*ct/te.data.BYTES_PER_ELEMENT,(De+1)*ct/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,De,te.width,te.height,1,xe,Et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,te.width,te.height,V.depth,xe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,re,te.width,te.height,V.depth,0,te.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,te.width,te.height,V.depth,xe,L,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,re,te.width,te.height,V.depth,0,xe,L,te.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Se&&Ie&&t.texStorage2D(i.TEXTURE_2D,rt,re,Re[0].width,Re[0].height);for(let _e=0,Be=Re.length;_e<Be;_e++)te=Re[_e],_.format!==Gi?xe!==null?Se?Ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,te.width,te.height,xe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,re,te.width,te.height,0,te.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ke&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,te.width,te.height,xe,L,te.data):t.texImage2D(i.TEXTURE_2D,_e,re,te.width,te.height,0,xe,L,te.data)}else if(_.isDataArrayTexture)if(Se){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,re,V.width,V.height,V.depth),Ke)if(_.layerUpdates.size>0){let _e=Lf(V.width,V.height,_.format,_.type);for(let Be of _.layerUpdates){let ct=V.data.subarray(Be*_e/V.data.BYTES_PER_ELEMENT,(Be+1)*_e/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,V.width,V.height,1,xe,L,ct)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,xe,L,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,V.width,V.height,V.depth,0,xe,L,V.data);else if(_.isData3DTexture)Se?(Ie&&t.texStorage3D(i.TEXTURE_3D,rt,re,V.width,V.height,V.depth),Ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,xe,L,V.data)):t.texImage3D(i.TEXTURE_3D,0,re,V.width,V.height,V.depth,0,xe,L,V.data);else if(_.isFramebufferTexture){if(Ie)if(Se)t.texStorage2D(i.TEXTURE_2D,rt,re,V.width,V.height);else{let _e=V.width,Be=V.height;for(let ct=0;ct<rt;ct++)t.texImage2D(i.TEXTURE_2D,ct,re,_e,Be,0,xe,L,null),_e>>=1,Be>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),V.parentNode!==_e){_e.appendChild(V),u.add(_),_e.onpaint=Be=>{let ct=Be.changedElements;for(let De of u)ct.includes(De.image)&&(De.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,V);else{let ct=i.RGBA,De=i.RGBA,Et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,De,Et,V)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Ie){let _e=Ce(Re[0]);t.texStorage2D(i.TEXTURE_2D,rt,re,_e.width,_e.height)}for(let _e=0,Be=Re.length;_e<Be;_e++)te=Re[_e],Se?Ke&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,xe,L,te):t.texImage2D(i.TEXTURE_2D,_e,re,xe,L,te);_.generateMipmaps=!1}else if(Se){if(Ie){let _e=Ce(V);t.texStorage2D(i.TEXTURE_2D,rt,re,_e.width,_e.height)}Ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,L,V)}else t.texImage2D(i.TEXTURE_2D,0,re,xe,L,V);M(_)&&_.mipmapsAutoUpdate===!0&&y(ce),ve.__version=ge.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Te(w,_,B){if(_.image.length!==6)return;let ce=Oe(w,_),Y=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let ge=n.get(Y);if(Y.version!==ge.__version||ce===!0){t.activeTexture(i.TEXTURE0+B);let ve=kt.getPrimaries(kt.workingColorSpace),$=_.colorSpace===is?null:kt.getPrimaries(_.colorSpace),V=_.colorSpace===is||ve===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let xe=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,re=[];for(let De=0;De<6;De++)!xe&&!L?re[De]=x(_.image[De],!0,s.maxCubemapSize):re[De]=L?_.image[De].image:_.image[De],re[De]=he(_,re[De]);let te=re[0],Re=r.convert(_.format,_.colorSpace),Se=r.convert(_.type),Ie=A(_.internalFormat,Re,Se,_.normalized,_.colorSpace),Ke=_.isVideoTexture!==!0,rt=ge.__version===void 0||ce===!0,_e=Y.dataReady,Be=T(_,te);He(i.TEXTURE_CUBE_MAP,_);let ct;if(_.isDepthTexture){if(Ie=b(_.format===nr,_.type),rt)if(Ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,te.width,te.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,te.width,te.height,0,Re,Se,null)}else if(xe){Ke&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Ie,te.width,te.height);for(let De=0;De<6;De++){ct=re[De].mipmaps;for(let Et=0;Et<ct.length;Et++){let Bt=ct[Et];_.format!==Gi?Re!==null?Ke?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et,0,0,Bt.width,Bt.height,Re,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et,Ie,Bt.width,Bt.height,0,Bt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et,0,0,Bt.width,Bt.height,Re,Se,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et,Ie,Bt.width,Bt.height,0,Re,Se,Bt.data)}}}else{if(ct=_.mipmaps,Ke&&rt){ct.length>0&&Be++;let De=Ce(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Ie,De.width,De.height)}for(let De=0;De<6;De++)if(L){Ke?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,re[De].width,re[De].height,Re,Se,re[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,re[De].width,re[De].height,0,Re,Se,re[De].data);for(let Et=0;Et<ct.length;Et++){let hn=ct[Et].image[De].image;Ke?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et+1,0,0,hn.width,hn.height,Re,Se,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et+1,Ie,hn.width,hn.height,0,Re,Se,hn.data)}}else{Ke?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Re,Se,re[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,Re,Se,re[De]);for(let Et=0;Et<ct.length;Et++){let Bt=ct[Et];Ke?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et+1,0,0,Re,Se,Bt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Et+1,Ie,Re,Se,Bt.image[De])}}}M(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=Y.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Ae(w,_,B,ce,Y,ge){let ve=r.convert(B.format,B.colorSpace),$=r.convert(B.type),V=A(B.internalFormat,ve,$,B.normalized,B.colorSpace),xe=n.get(_),L=n.get(B);if(L.__renderTarget=_,!xe.__hasExternalTextures){let re=Math.max(1,_.width>>ge),te=Math.max(1,_.height>>ge);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,ge,V,re,te,_.depth,0,ve,$,null):t.texImage2D(Y,ge,V,re,te,0,ve,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Y,L.__webglTexture,0,mt(_)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,Y,L.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(w,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let ce=_.depthTexture,Y=ce&&ce.isDepthTexture?ce.type:null,ge=b(_.stencilBuffer,Y),ve=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),ge,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),ge,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ge,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,w)}else{let ce=_.textures;for(let Y=0;Y<ce.length;Y++){let ge=ce[Y],ve=r.convert(ge.format,ge.colorSpace),$=r.convert(ge.type),V=A(ge.internalFormat,ve,$,ge.normalized,ge.colorSpace);Le(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),V,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),V,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,V,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(w,_,B){let ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(_.depthTexture);Y.__renderTarget=_;let ge=ce?_.depthTexture.image[0]:_.depthTexture.image;(!Y.__webglTexture||ge.width!==_.width||ge.height!==_.height)&&(ge.width=_.width,ge.height=_.height,_.depthTexture.needsUpdate=!0),ce?J(_.depthTexture,0):oe(_.depthTexture,0);let ve=Y.__webglTexture,$=mt(_),V=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,xe=_.depthTexture.format===nr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Js)Le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,V,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,xe,V,ve,0);else if(_.depthTexture.format===nr)Le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,V,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,xe,V,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(w){let _=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let ce=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",Y)};ce.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=ce}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let ce=0;ce<6;ce++)Xe(_.__webglFramebuffer[ce],w,ce);else w.texture.mipmaps.length>0?Xe(_.__webglFramebuffer[0],w,0):Xe(_.__webglFramebuffer,w,0);else if(B){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=i.createRenderbuffer(),ke(_.__webglDepthbuffer[ce],w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ge)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ke(_.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(w,_,B){let ce=n.get(w);_!==void 0&&Ae(ce.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ze(w)}function xt(w){let _=w.texture,B=n.get(w),ce=n.get(_);w.addEventListener("dispose",N),k(w);let Y=w.textures,ge=w.isWebGLCubeRenderTarget===!0,ve=Y.length>1;if(ve||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=_.version,a.memory.textures++),ge){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let V=0;V<_.mipmaps.length;V++)B.__webglFramebuffer[$][V]=i.createFramebuffer()}else B.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)B.__webglFramebuffer[$]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ve)for(let $=0,V=Y.length;$<V;$++){let xe=n.get(Y[$]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Le(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<Y.length;$++){let V=Y[$];B.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let xe=r.convert(V.format,V.colorSpace),L=r.convert(V.type),re=A(V.internalFormat,xe,L,V.normalized,V.colorSpace,w.isXRRenderTarget===!0),te=mt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,B.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),He(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)Ae(B.__webglFramebuffer[$][V],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,V);else Ae(B.__webglFramebuffer[$],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,V=Y.length;$<V;$++){let xe=Y[$],L=n.get(xe),re=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(re=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,L.__webglTexture),He(re,xe),Ae(B.__webglFramebuffer,w,xe,i.COLOR_ATTACHMENT0+$,re,0),M(xe)&&y(re)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ce.__webglTexture),He($,_),_.mipmaps.length>0)for(let V=0;V<_.mipmaps.length;V++)Ae(B.__webglFramebuffer[V],w,_,i.COLOR_ATTACHMENT0,$,V);else Ae(B.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,$,0);M(_)?y($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ze(w)}function U(w){let _=w.textures;for(let B=0,ce=_.length;B<ce;B++){let Y=_[B];if(M(Y)&&Y.mipmapsAutoUpdate===!0){let ge=R(w),ve=n.get(Y).__webglTexture;t.bindTexture(ge,ve),y(ge),t.unbindTexture()}}}let pt=[];function at(w){if(w.samples>0){if(Le(w)===!1){let _=w.textures,B=w.width,ce=w.height,Y=i.COLOR_BUFFER_BIT,ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(w),$=_.length>1;if($)for(let xe=0;xe<_.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<_.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let L=n.get(_[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,B,ce,0,0,B,ce,Y,i.NEAREST),c===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&pt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let xe=0;xe<_.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let L=n.get(_[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function mt(w){return Math.min(s.maxSamples,w.samples)}function Le(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ee(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function he(w,_){let B=w.colorSpace,ce=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==ri&&B!==is&&(kt.getTransfer(B)===rn?(ce!==Gi||Y!==xi)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",B)),_}function Ce(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=j,this.getTextureUnits=ne,this.setTextureUnits=we,this.setTexture2D=oe,this.setTexture2DArray=ie,this.setTexture3D=be,this.setTextureCube=J,this.rebindTextures=et,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Le,this.dispose=K}function A1(i,e){function t(n,s=is){let r,a=kt.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===df)return i.BYTE;if(n===pf)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===vf)return i.ALPHA;if(n===bf)return i.RGB;if(n===Gi)return i.RGBA;if(n===Js)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Tr)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===oc||n===cc||n===lc||n===hc)if(a===rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===ah||n===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===lh||n===hh||n===uh||n===fh||n===uc||n===dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ch||n===lh)return a===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uh)return r.COMPRESSED_R11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uc)return r.COMPRESSED_RG11_EAC;if(n===dh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ph||n===mh||n===gh||n===vh||n===bh||n===xh||n===_h||n===yh||n===Mh||n===Sh||n===wh||n===Eh||n===Th||n===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ph)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_h)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eh)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Th)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rh||n===Ch||n===Ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rh)return a===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Lh||n===fc||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,Hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends ws{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Hf,p={},x=t.getContextAttributes(),M=null,y=null,R=[],A=[],b=new tt,T=null,k=null,C=new En;C.viewport=new Xt;let I=new En;I.viewport=new Xt;let N=[C,I],H=new Kl,P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let oe=R[G];return oe===void 0&&(oe=new Ba,R[G]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(G){let oe=R[G];return oe===void 0&&(oe=new Ba,R[G]=oe),oe.getGripSpace()},this.getHand=function(G){let oe=R[G];return oe===void 0&&(oe=new Ba,R[G]=oe),oe.getHandSpace()};function X(G){let oe=A.indexOf(G.inputSource);if(oe===-1)return;let ie=R[oe];ie!==void 0&&(ie.update(G.inputSource,G.frame,l||a),ie.dispatchEvent({type:G.type,data:G.inputSource}))}function q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",le);for(let G=0;G<R.length;G++){let oe=A[G];oe!==null&&(A[G]=null,R[G].disconnect(oe))}P=null,K=null,m.reset();for(let G in p)delete p[G];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),k!==null){let G=k.camera;G.fov=k.fov,G.zoom=k.zoom,G.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",q),s.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,be=null,J=null;x.depth&&(J=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?nr:Js,be=x.stencil?sa:bs);let ue={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $n(d.textureWidth,d.textureHeight,{format:Gi,type:xi,depthTexture:new Ks(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $n(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(G){for(let oe=0;oe<G.removed.length;oe++){let ie=G.removed[oe],be=A.indexOf(ie);be>=0&&(A[be]=null,R[be].disconnect(ie))}for(let oe=0;oe<G.added.length;oe++){let ie=G.added[oe],be=A.indexOf(ie);if(be===-1){for(let ue=0;ue<R.length;ue++)if(ue>=A.length){A.push(ie),be=ue;break}else if(A[ue]===null){A[ue]=ie,be=ue;break}if(be===-1)break}let J=R[be];J&&J.connect(ie)}}function F(G,oe){oe===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(oe.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let oe=G.near,ie=G.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),H.near=I.near=C.near=oe,H.far=I.far=C.far=ie,(P!==H.near||K!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,K=H.far),H.layers.mask=G.layers.mask|6,C.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let be=G.parent,J=H.cameras;F(H,be);for(let ue=0;ue<J.length;ue++)F(J[ue],be);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&G.isPerspectiveCamera&&(k={camera:G,fov:G.fov,zoom:G.zoom}),j(G,H,be)};function j(G,oe,ie){ie===null?G.matrix.copy(oe.matrixWorld):(G.matrix.copy(ie.matrixWorld),G.matrix.invert(),G.matrix.multiply(oe.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(oe.projectionMatrix),G.projectionMatrixInverse.copy(oe.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Gr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(G){return p[G]};let ne=null;function we(G,oe){if(h=oe.getViewerPose(l||a),g=oe,h!==null){let ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let be=!1;ie.length!==H.cameras.length&&(H.cameras.length=0,be=!0);for(let Ee=0;Ee<ie.length;Ee++){let He=ie[Ee],Oe=null;if(f!==null)Oe=f.getViewport(He);else{let ut=u.getViewSubImage(d,He);Oe=ut.viewport,Ee===0&&(e.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(y))}let Ve=N[Ee];Ve===void 0&&(Ve=new En,Ve.layers.enable(Ee),Ve.viewport=new Xt,N[Ee]=Ve),Ve.matrix.fromArray(He.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(He.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ee===0&&(H.matrix.copy(Ve.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),be===!0&&H.cameras.push(Ve)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ee=u.getDepthInformation(ie[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,s.renderState)}if(J&&J.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<ie.length;Ee++){let He=ie[Ee].camera;if(He){let Oe=p[He];Oe||(Oe=new qo,p[He]=Oe);let Ve=u.getCameraImage(He);Oe.sourceTexture=Ve}}}}for(let ie=0;ie<R.length;ie++){let be=A[ie],J=R[ie];be!==null&&J!==void 0&&J.update(be,oe,l||a)}ne&&ne(G,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ne=new og;Ne.setAnimationLoop(we),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}},I1=new dt,vg=new wt;vg.set(-1,0,0,0,1,0,0,0,1);function P1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Cf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,e,t,n){let s={},r={};function a(x,M){let y=M.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,M){let y=s[x.id];y===void 0&&(g(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(x,R);let A=e.render.frame;r[x.id]!==A&&(l(x),r[x.id]=A)}function c(x){let M=i.createBuffer(),y=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(x){let M=s[x.id],y=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,b=y.length;A<b;A++){let T=y[A];if(Array.isArray(T))for(let k=0,C=T.length;k<C;k++)h(T[k],A,k,R);else h(T,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,y,R){if(d(x,M,y,R)===!0){let A=x.__offset,b=x.value;if(Array.isArray(b)){let T=0;for(let k=0;k<b.length;k++){let C=b[k],I=v(C,!0);u(C,x.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function u(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function d(x,M,y,R){let A=x.value,b=M+"_"+y;if(Array.isArray(A)){R[b]===void 0&&(R[b]=[]);let T=R[b],k=!1;for(let C=0;C<A.length;C++)f(A[C],T,C)===!0&&(k=!0);return k}return f(A,R,b)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let R=M[y];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function g(x){let M=x.uniforms,y=0,R=16;for(let b=0,T=M.length;b<T;b++){let k=Array.isArray(M[b])?M[b]:[M[b]];for(let C=0,I=k.length;C<I;C++){let N=k[C],H=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(M[b])||Array.isArray(N.value),K=y;for(let q=0,le=H.length;q<le;q++){let F=H[q],j=v(F,P),ne=y%R,we=ne%j.boundary,Ne=ne+we;y+=we,Ne!==0&&R-Ne<j.storage&&(y+=R-Ne),q===0&&(K=y),y+=j.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-K)/Float32Array.BYTES_PER_ELEMENT),N.__offset=K}}let A=y%R;return A>0&&(y+=R-A),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function F1(){return Cs===null&&(Cs=new Es(D1,16,16,Tr,Ki),Cs.name="DFG_LUT",Cs.minFilter=gn,Cs.magFilter=gn,Cs.wrapS=Oi,Cs.wrapT=Oi,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var kh=class{constructor(e={}){let{canvas:t=Rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,m=new Set([ih,nh,th]),p=new Set([xi,bs,eo,sa,Zl,Ql]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},R=null,A=null,b=[],T=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,N=null,H=null,P=null,K=null;this._outputColorSpace=on;let X=0,q=0,le=null,F=-1,j=null,ne=new Xt,we=new Xt,Ne=null,G=new it(0),oe=0,ie=t.width,be=t.height,J=1,ue=null,Pe=null,Ee=new Xt(0,0,ie,be),He=new Xt(0,0,ie,be),Oe=!1,Ve=new Sr,ut=new Al,Ze=!1,Te=!1,Ae=new dt,ke=new O,Xe=new Xt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function xt(){return le===null?J:1}let U=n;function pt(S,z){return t.getContext(S,z)}let at,mt,Le,ee,he,Ce,w,_,B,ce,Y,ge,ve,$,V,xe,L,re,te,Re,Se,Ie,Ke;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",De,!1),U===null){let z="webgl2";if(U=pt(z,S),U===null)throw pt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(S){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",De,!1),St("WebGLRenderer: "+S.message),S}function rt(){at=new q_(U),at.init(),Se=new A1(U,at),mt=new F_(U,at,e,Se),Le=new E1(U,at),mt.reversedDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),H=U.createFramebuffer(),P=U.createFramebuffer(),K=U.createFramebuffer(),ee=new K_(U),he=new u1,Ce=new T1(U,at,Le,he,mt,Se,ee),w=new W_(C),_=new Yv(U),Ie=new L_(U,_),B=new J_(U,_,ee,Ie),ce=new Y_(U,B,_,Ie,ee),re=new j_(U,mt,Ce),V=new N_(he),Y=new h1(C,w,at,mt,Ie,V),ge=new P1(C,he),ve=new d1,$=new x1(at),L=new P_(C,w,Le,ce,g,c),xe=new w1(C,ce,mt),Ke=new L1(U,ee,mt,Le),te=new D_(U,at,ee),Re=new X_(U,at,ee),ee.programs=Y.programs,C.capabilities=mt,C.extensions=at,C.properties=he,C.renderLists=ve,C.shadowMap=xe,C.state=Le,C.info=ee}v!==xi&&(k=new Z_(v,t.width,t.height,o,s,r));let _e=new Gf(C,U);this.xr=_e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(ie,be,!1))},this.getSize=function(S){return S.set(ie,be)},this.setSize=function(S,z,se=!0){if(_e.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=S,be=z,t.width=Math.floor(S*J),t.height=Math.floor(z*J),se===!0&&(t.style.width=S+"px",t.style.height=z+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(ie*J,be*J).floor()},this.setDrawingBufferSize=function(S,z,se){ie=S,be=z,J=se,t.width=Math.floor(S*se),t.height=Math.floor(z*se),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(v===xi){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,z,se,Z){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,z,se,Z),Le.viewport(ne.copy(Ee).multiplyScalar(xt()).round())},this.getScissor=function(S){return S.copy(He)},this.setScissor=function(S,z,se,Z){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,z,se,Z),Le.scissor(we.copy(He).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(S){Le.setScissorTest(Oe=S)},this.setOpaqueSort=function(S){ue=S},this.setTransparentSort=function(S){Pe=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,se=!0){let Z=0;if(S){let Q=!1;if(le!==null){let Me=le.texture.format;Q=m.has(Me)}if(Q){let Me=le.texture.type,je=p.has(Me),Fe=L.getClearColor(),Ue=L.getClearAlpha(),de=Fe.r,At=Fe.g,Gt=Fe.b;je?(x[0]=de,x[1]=At,x[2]=Gt,x[3]=Ue,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=de,M[1]=At,M[2]=Gt,M[3]=Ue,U.clearBufferiv(U.COLOR,0,M))}else Z|=U.COLOR_BUFFER_BIT}z&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",De,!1),L.dispose(),ve.dispose(),$.dispose(),Ce.dispose(),he.dispose(),w.dispose(),ce.dispose(),B.dispose(),Ie.dispose(),Ke.dispose(),Y.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Xn),_e.removeEventListener("sessionend",hi),Tt.stop()};function Be(S){S.preventDefault(),Fo("WebGLRenderer: Context Lost."),I=!0}function ct(){Fo("WebGLRenderer: Context Restored."),I=!1;let S=ee.autoReset,z=xe.enabled,se=xe.autoUpdate,Z=xe.needsUpdate,Q=xe.type;rt(),ee.autoReset=S,xe.enabled=z,xe.autoUpdate=se,xe.needsUpdate=Z,xe.type=Q}function De(S){St("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Et(S){let z=S.target;z.removeEventListener("dispose",Et),Bt(z)}function Bt(S){hn(S),he.remove(S)}function hn(S){let z=he.get(S).programs;z!==void 0&&(z.forEach(function(se){Y.releaseProgram(se)}),S.isShaderMaterial&&Y.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,se,Z,Q,Me){z===null&&(z=ze);let je=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Fe=wi(S,z,se,Z,Q);Le.setMaterial(Z,je);let Ue=se.index,de=1;if(Z.wireframe===!0){if(Ue=B.getWireframeAttribute(se),Ue===void 0)return;de=2}let At=se.drawRange,Gt=se.attributes.position,nt=At.start*de,Ot=(At.start+At.count)*de;Me!==null&&(nt=Math.max(nt,Me.start*de),Ot=Math.min(Ot,(Me.start+Me.count)*de)),Ue!==null?(nt=Math.max(nt,0),Ot=Math.min(Ot,Ue.count)):Gt!=null&&(nt=Math.max(nt,0),Ot=Math.min(Ot,Gt.count));let vn=Ot-nt;if(vn<0||vn===1/0)return;Ie.setup(Q,Z,Fe,se,Ue);let Rt,Yt=te;if(Ue!==null&&(Rt=_.get(Ue),Yt=Re,Yt.setIndex(Rt)),Q.isMesh)Z.wireframe===!0?(Le.setLineWidth(Z.wireframeLinewidth*xt()),Yt.setMode(U.LINES)):Yt.setMode(U.TRIANGLES);else if(Q.isLine){let bn=Z.linewidth;bn===void 0&&(bn=1),Le.setLineWidth(bn*xt()),Q.isLineSegments?Yt.setMode(U.LINES):Q.isLineLoop?Yt.setMode(U.LINE_LOOP):Yt.setMode(U.LINE_STRIP)}else Q.isPoints?Yt.setMode(U.POINTS):Q.isSprite&&Yt.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let bn=Q._multiDrawStarts,We=Q._multiDrawCounts,Kn=Q._multiDrawCount,Wt=Ue?_.get(Ue).bytesPerElement:1,ls=he.get(Z).currentProgram.getUniforms();for(let Hn=0;Hn<Kn;Hn++)ls.setValue(U,"_gl_DrawID",Hn),Yt.render(bn[Hn]/Wt,We[Hn])}else if(Q.isInstancedMesh)Yt.renderInstances(nt,vn,Q.count);else if(se.isInstancedBufferGeometry){let bn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,We=Math.min(se.instanceCount,bn);Yt.renderInstances(nt,vn,We)}else Yt.render(nt,vn)};function ti(S,z,se,Z){N!==null&&S.isNodeMaterial&&N.setObject(Z,S),Ze===!0&&V.setState(S,se,!1),S.transparent===!0&&S.side===An&&S.forceSinglePass===!1?(S.side=Nn,S.needsUpdate=!0,pn(S,z,Z),S.side=Vn,S.needsUpdate=!0,pn(S,z,Z),S.side=An):pn(S,z,Z)}this.compile=function(S,z,se=null){se===null&&(se=S),N!==null&&N.renderStart(S,z,se),A=$.get(se),A.init(z),T.push(A),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),S!==se&&S.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,Ze=V.init(this.clippingPlanes,Te),Ze===!0&&V.setGlobalState(this.clippingPlanes,z),N!==null&&xe.render(A.state.shadowsArray,se,z);let Z=new Set;return S.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Me=Q.material;if(Me)if(Array.isArray(Me))for(let je=0;je<Me.length;je++){let Fe=Me[je];ti(Fe,se,z,Q),Z.add(Fe)}else ti(Me,se,z,Q),Z.add(Me)}),A=T.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(S,z,se=null){let Z=this.compile(S,z,se);return new Promise(Q=>{function Me(){if(Z.forEach(function(je){let Ue=he.get(je).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(je)}),Z.size===0){Q(S);return}setTimeout(Me,10)}at.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Fn=null;function ot(S){Fn&&Fn(S)}function Xn(){Tt.stop()}function hi(){Tt.start()}let Tt=new og;Tt.setAnimationLoop(ot),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(S){Fn=S,_e.setAnimationLoop(S),S===null?Tt.stop():Tt.start()},_e.addEventListener("sessionstart",Xn),_e.addEventListener("sessionend",hi),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(S,z);let se=_e.enabled===!0&&_e.isPresenting===!0,Z=k!==null&&(le===null||se)&&k.begin(C,le);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(z),z=_e.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,z,le),A=$.get(S,T.length),A.init(z),A.state.textureUnits=Ce.getTextureUnits(),T.push(A),Ae.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ut.setFromArrayCamera(z):Ve.setFromProjectionMatrix(Ae,Qi,z.reversedDepth),Te=this.localClippingEnabled,Ze=V.init(this.clippingPlanes,Te),R=ve.get(S,b.length),R.init(),b.push(R),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let je=C.xr.getDepthSensingMesh();je!==null&&jt(je,z,-1/0,C.sortObjects)}jt(S,z,0,C.sortObjects),R.finish(),N!==null&&N.updateLights(A.state.lightsArray),C.sortObjects===!0&&R.sort(ue,Pe),et=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,et&&L.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&V.beginShadows();let Q=A.state.shadowsArray;if(xe.render(Q,S,z),Ze===!0&&V.endShadows(),(Z&&k.hasRenderPass())===!1){let je=R.opaque,Fe=R.transmissive;if(A.setupLights(),z.isArrayCamera){let Ue=z.cameras;if(Fe.length>0)for(let de=0,At=Ue.length;de<At;de++){let Gt=Ue[de];en(je,Fe,S,Gt)}et&&L.render(S);for(let de=0,At=Ue.length;de<At;de++){let Gt=Ue[de];Ut(R,S,Gt,Gt.viewport)}}else Fe.length>0&&en(je,Fe,S,z),et&&L.render(S),Ut(R,S,z)}le!==null&&q===0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le)),Z&&k.end(C),S.isScene===!0&&S.onAfterRender(C,S,z),Ie.resetDefaultState(),F=-1,j=null,T.pop(),T.length>0?(A=T[T.length-1],Ce.setTextureUnits(A.state.textureUnits),Ze===!0&&V.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?R=b[b.length-1]:R=null,N!==null&&N.renderEnd()};function jt(S,z,se,Z){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)se=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let je=z.isArrayCamera?ut:Ve;if(!S.frustumCulled||S.intersectsFrustum(je)){Z&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ae);let Fe=ce.update(S),Ue=S.material;Ue.visible&&R.push(S,Fe,Ue,se,Xe.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){let je=z.isArrayCamera?ut:Ve;if(!S.frustumCulled||S.intersectsFrustum(je)){let Fe=ce.update(S),Ue=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Xe.copy(Fe.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ue)){let de=Fe.groups;for(let At=0,Gt=de.length;At<Gt;At++){let nt=de[At],Ot=Ue[nt.materialIndex];Ot&&Ot.visible&&R.push(S,Fe,Ot,se,Xe.z,nt,z)}}else Ue.visible&&R.push(S,Fe,Ue,se,Xe.z,null,z)}}}let Me=S.children;for(let je=0,Fe=Me.length;je<Fe;je++)jt(Me[je],z,se,Z)}function Ut(S,z,se,Z){let{opaque:Q,transmissive:Me,transparent:je}=S;A.setupLightsView(se),Ze===!0&&V.setGlobalState(C.clippingPlanes,se),Z&&Le.viewport(ne.copy(Z)),Q.length>0&&_t(Q,z,se),Me.length>0&&_t(Me,z,se),je.length>0&&_t(je,z,se),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function en(S,z,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){let nt=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new $n(1,1,{generateMipmaps:!0,type:nt?Ki:xi,minFilter:ci,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let Me=A.state.transmissionRenderTarget[Z.id],je=Z.viewport||ne;Me.setSize(je.z*C.transmissionResolutionScale,je.w*C.transmissionResolutionScale);let Fe=C.getRenderTarget(),Ue=C.getActiveCubeFace(),de=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(G),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),et&&L.render(se);let At=C.toneMapping;C.toneMapping=ns;let Gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),Ze===!0&&V.setGlobalState(C.clippingPlanes,Z),_t(S,se,Z),Ce.updateMultisampleRenderTarget(Me),Ce.updateRenderTargetMipmap(Me),at.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ot=0,vn=z.length;Ot<vn;Ot++){let Rt=z[Ot],{object:Yt,geometry:bn,material:We,group:Kn}=Rt;if(We.side===An&&Yt.layers.test(Z.layers)){let Wt=We.side;We.side=Nn,We.needsUpdate=!0,un(Yt,se,Z,bn,We,Kn),We.side=Wt,We.needsUpdate=!0,nt=!0}}nt===!0&&(Ce.updateMultisampleRenderTarget(Me),Ce.updateRenderTargetMipmap(Me))}C.setRenderTarget(Fe,Ue,de),C.setClearColor(G,oe),Gt!==void 0&&(Z.viewport=Gt),C.toneMapping=At}function _t(S,z,se){let Z=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,Me=S.length;Q<Me;Q++){let je=S[Q],{object:Fe,geometry:Ue,group:de}=je,At=je.material;At.allowOverride===!0&&Z!==null&&(At=Z),Fe.layers.test(se.layers)&&un(Fe,z,se,Ue,At,de)}}function un(S,z,se,Z,Q,Me){N!==null&&Q.isNodeMaterial&&N.setObject(S,Q),S.onBeforeRender(C,z,se,Z,Q,Me),S.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Q.onBeforeRender(C,z,se,Z,S,Me),Q.transparent===!0&&Q.side===An&&Q.forceSinglePass===!1?(Q.side=Nn,Q.needsUpdate=!0,C.renderBufferDirect(se,z,Z,Q,S,Me),Q.side=Vn,Q.needsUpdate=!0,C.renderBufferDirect(se,z,Z,Q,S,Me),Q.side=An):C.renderBufferDirect(se,z,Z,Q,S,Me),S.onAfterRender(C,z,se,Z,Q,Me)}function ui(S){let z=0;for(let se of S)se.texture!==null&&z++;return z}function pn(S,z,se){z.isScene!==!0&&(z=ze);let Z=he.get(S),Q=A.state.lights,Me=A.state.shadowsArray,je=Q.state.version,Fe=Y.getParameters(S,Q.state,Me,z,se,A.state.lightProbeGridArray),Ue=Y.getProgramCacheKey(Fe),de=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let At=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=w.get(S.envMap||Z.environment,At),Z.envMapRotation=Z.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,de===void 0&&(S.addEventListener("dispose",Et),de=new Map,Z.programs=de,Z.programVariants=new Map);let Gt=de.get(Ue);if(Gt!==void 0){if(Z.currentProgram===Gt&&Z.lightsStateVersion===je)return Si(S,Fe),Gt}else Fe.uniforms=Y.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,se,Fe),S.onBeforeCompile(Fe,C),Gt=Y.acquireProgram(Fe,Ue),de.set(Ue,Gt),Z.uniforms=Fe.uniforms;let nt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(nt.clippingPlanes=V.uniform),Si(S,Fe),Z.needsLights=Ei(S),Z.lightsStateVersion=je,Z.needsLights&&(nt.ambientLightColor.value=Q.state.ambient,nt.lightProbe.value=Q.state.probe,nt.sunLights.value=Q.state.sun,nt.sunLightShadows.value=Q.state.sunShadow,nt.directionalLights.value=Q.state.directional,nt.directionalLightShadows.value=Q.state.directionalShadow,nt.spotLights.value=Q.state.spot,nt.spotLightShadows.value=Q.state.spotShadow,nt.rectAreaLights.value=Q.state.rectArea,nt.ltc_1.value=Q.state.rectAreaLTC1,nt.ltc_2.value=Q.state.rectAreaLTC2,nt.pointLights.value=Q.state.point,nt.pointLightShadows.value=Q.state.pointShadow,nt.hemisphereLights.value=Q.state.hemi,nt.sunShadowMatrix.value=Q.state.sunShadowMatrix,nt.sunShadowCascade.value=Q.state.sunShadowCascade,nt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,nt.spotLightMatrix.value=Q.state.spotLightMatrix,nt.spotLightMap.value=Q.state.spotLightMap,nt.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=ui(A.state.lightProbeGridArray),Z.currentProgram=Gt,Z.uniformsList=null,Gt}function Bn(S,z,se,Z,Q){let Me=he.get(S),je=Me.currentProgram.id+","+Z+","+Q,Fe=Me.programVariants.get(je);return Fe===void 0?(Fe=pn(S,z,se),Me.programVariants.set(je,Fe)):(Me.currentProgram=Fe,Me.uniformsList=null,Me.outputColorSpace=Z,Me.toneMapping=Q),Fe}function In(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=io.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Si(S,z){let se=he.get(S);se.outputColorSpace=z.outputColorSpace,se.batching=z.batching,se.batchingColor=z.batchingColor,se.instancing=z.instancing,se.instancingColor=z.instancingColor,se.instancingMorph=z.instancingMorph,se.skinning=z.skinning,se.morphTargets=z.morphTargets,se.morphNormals=z.morphNormals,se.morphColors=z.morphColors,se.morphTargetsCount=z.morphTargetsCount,se.numClippingPlanes=z.numClippingPlanes,se.numIntersection=z.numClipIntersection,se.vertexAlphas=z.vertexAlphas,se.vertexTangents=z.vertexTangents,se.toneMapping=z.toneMapping}function wi(S,z,se,Z,Q){z.isScene!==!0&&(z=ze),Ce.resetTextureUnits();let Me=z.fog,je=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Fe=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:kt.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,de=w.get(Z.envMap||je,Ue),At=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Gt=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),nt=!!se.morphAttributes.position,Ot=!!se.morphAttributes.normal,vn=!!se.morphAttributes.color,Rt=ns;Z.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let Yt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,bn=Yt!==void 0?Yt.length:0,We=he.get(Z),Kn=A.state.lights;if(Ze===!0&&(Te===!0||S!==j)){let nn=S===j&&Z.id===F;V.setState(Z,S,nn)}let Wt=!1,ls=!1;Z.version===We.__version?We.needsLights&&We.lightsStateVersion!==Kn.state.version||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==de||Z.fog===!0&&We.fog!==Me||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==V.numPlanes||We.numIntersection!==V.numIntersection)||We.vertexAlphas!==At||We.vertexTangents!==Gt||We.morphTargets!==nt||We.morphNormals!==Ot||We.morphColors!==vn||We.morphTargetsCount!==bn||We.numLightProbeGrids!==ui(A.state.lightProbeGridArray)?Wt=!0:(We.outputColorSpace!==Fe||We.toneMapping!==Rt)&&(ls=!0):(Wt=!0,We.__version=Z.version);let Hn=We.currentProgram;(Wt===!0||ls===!0)&&(Hn=ls===!0?Bn(Z,z,Q,Fe,Rt):pn(Z,z,Q),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,Hn,We));let lr=!1,Ni=!1,hs=!1,Vt=Hn.getUniforms(),jn=We.uniforms;if(Le.useProgram(Hn.program)&&(lr=!0,Ni=!0,hs=!0),Z.id!==F&&(F=Z.id,Ni=!0),lr||j!==S){Le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Vt.setValue(U,"projectionMatrix",S.projectionMatrix),Vt.setValue(U,"viewMatrix",S.matrixWorldInverse);let xn=Vt.map.cameraPosition;xn!==void 0&&xn.setValue(U,ke.setFromMatrixPosition(S.matrixWorld)),mt.logarithmicDepthBuffer&&Vt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Vt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,Ni=!0,hs=!0)}if(We.needsLights&&(Kn.state.sunShadowMap.length>0&&Vt.setValue(U,"sunShadowMap",Kn.state.sunShadowMap,Ce),Kn.state.directionalShadowMap.length>0&&Vt.setValue(U,"directionalShadowMap",Kn.state.directionalShadowMap,Ce),Kn.state.spotShadowMap.length>0&&Vt.setValue(U,"spotShadowMap",Kn.state.spotShadowMap,Ce),Kn.state.pointShadowMap.length>0&&Vt.setValue(U,"pointShadowMap",Kn.state.pointShadowMap,Ce)),Q.isSkinnedMesh){Vt.setOptional(U,Q,"bindMatrix"),Vt.setOptional(U,Q,"bindMatrixInverse");let nn=Q.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Vt.setValue(U,"boneTexture",nn.boneTexture,Ce))}Q.isBatchedMesh&&(Vt.setOptional(U,Q,"batchingTexture"),Vt.setValue(U,"batchingTexture",Q._matricesTexture,Ce),Vt.setOptional(U,Q,"batchingIdTexture"),Vt.setValue(U,"batchingIdTexture",Q._indirectTexture,Ce),Vt.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Vt.setValue(U,"batchingColorTexture",Q._colorsTexture,Ce));let Ti=se.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&re.update(Q,se,Hn),(Ni||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,Vt.setValue(U,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(jn.envMapIntensity.value=z.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=F1()),Ni){if(Vt.setValue(U,"toneMappingExposure",C.toneMappingExposure),We.needsLights&&Fi(jn,hs),Me&&Z.fog===!0&&ge.refreshFogUniforms(jn,Me),ge.refreshMaterialUniforms(jn,Z,J,be,A.state.transmissionRenderTarget[S.id]),We.needsLights&&We.numLightProbeGrids>0){let nn=y,xn=0;for(let Ai of A.state.lightProbeGridArray)Ai.texture!==null&&(nn.textures[xn]=Ai.texture,nn.min[xn]=Ai.boundingBox.min,nn.max[xn]=Ai.boundingBox.max,nn.resolution[xn]=Ai.resolution,xn++);for(let Ai in nn)nn[Ai].length=xn;jn.probesSH.value=nn.textures,jn.probesMin.value=nn.min,jn.probesMax.value=nn.max,jn.probesResolution.value=nn.resolution}io.upload(U,In(We),jn,Ce)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(io.upload(U,In(We),jn,Ce),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Vt.setValue(U,"center",Q.center),Vt.setValue(U,"modelViewMatrix",Q.modelViewMatrix),Vt.setValue(U,"normalMatrix",Q.normalMatrix),Vt.setValue(U,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let nn=Z.uniformsGroups;for(let xn=0,Ai=nn.length;xn<Ai;xn++){let Yi=nn[xn];Ke.update(Yi,Hn),Ke.bind(Yi,Hn)}}return Hn}function Fi(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Ei(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(S,z,se){let Z=he.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),he.get(S.texture).__webglTexture=z,he.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let se=he.get(S);se.__webglFramebuffer=z,se.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,se=0){le=S,X=z,q=se;let Z=null,Q=!1,Me=!1;if(S){let Fe=he.get(S);if(Fe.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(U.FRAMEBUFFER,Fe.__webglFramebuffer),ne.copy(S.viewport),we.copy(S.scissor),Ne=S.scissorTest,Le.viewport(ne),Le.scissor(we),Le.setScissorTest(Ne),F=-1;return}else if(Fe.__webglFramebuffer===void 0)Ce.setupRenderTarget(S);else if(Fe.__hasExternalTextures)Ce.rebindTextures(S,he.get(S.texture).__webglTexture,he.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let At=S.depthTexture;if(Fe.__boundDepthTexture!==At){if(At!==null&&he.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Me=!0);let de=he.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(de[z])?Z=de[z][se]:Z=de[z],Q=!0):S.samples>0&&Ce.useMultisampledRTT(S)===!1?Z=he.get(S).__webglMultisampledFramebuffer:Array.isArray(de)?Z=de[se]:Z=de,ne.copy(S.viewport),we.copy(S.scissor),Ne=S.scissorTest}else ne.copy(Ee).multiplyScalar(J).floor(),we.copy(He).multiplyScalar(J).floor(),Ne=Oe;if(se!==0&&(Z=H),Le.bindFramebuffer(U.FRAMEBUFFER,Z)&&Le.drawBuffers(S,Z),Le.viewport(ne),Le.scissor(we),Le.setScissorTest(Ne),Q){let Fe=he.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Fe.__webglTexture,se)}else if(Me){let Fe=z;for(let Ue=0;Ue<S.textures.length;Ue++){let de=he.get(S.textures[Ue]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ue,de.__webglTexture,se,Fe)}}else if(S!==null&&se!==0){let Fe=he.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,se)}F=-1};function fi(S){let z=he.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=mt.textureFormatReadable(S.format),z.__typeReadable=mt.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,se,Z,Q,Me,je,Fe=0){if(!(S&&S.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&je!==void 0&&(Ue=Ue[je],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Le.bindFramebuffer(U.FRAMEBUFFER,Ue);try{let de=S.textures[Fe],At=de.format,Gt=de.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Fe);let nt=fi(de);if(nt.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Z&&se>=0&&se<=S.height-Q&&U.readPixels(z,se,Z,Q,Se.convert(At),Se.convert(Gt),Me)}finally{let de=le!==null?he.get(le).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(S,z,se,Z,Q,Me,je,Fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&je!==void 0&&(Ue=Ue[je],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(z>=0&&z<=S.width-Z&&se>=0&&se<=S.height-Q){Le.bindFramebuffer(U.FRAMEBUFFER,Ue);let de=S.textures[Fe],At=de.format,Gt=de.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Fe);let nt=fi(de);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(z,se,Z,Q,Se.convert(At),Se.convert(Gt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let vn=le!==null?he.get(le).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,vn);let Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Im(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ot),U.deleteSync(Rt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,se=0){let Z=Math.pow(2,-se),Q=Math.floor(S.image.width*Z),Me=Math.floor(S.image.height*Z),je=z!==null?z.x:0,Fe=z!==null?z.y:0;Ce.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,je,Fe,Q,Me),Le.unbindTexture()},this.copyTextureToTexture=function(S,z,se=null,Z=null,Q=0,Me=0){let je,Fe,Ue,de,At,Gt,nt,Ot,vn,Rt=S.isCompressedTexture?S.mipmaps[Me]:S.image;if(se!==null)je=se.max.x-se.min.x,Fe=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,de=se.min.x,At=se.min.y,Gt=se.isBox3?se.min.z:0;else{let Vt=Math.pow(2,-Q);je=Math.floor(Rt.width*Vt),Fe=Math.floor(Rt.height*Vt),S.isDataArrayTexture?Ue=Rt.depth:S.isData3DTexture?Ue=Math.floor(Rt.depth*Vt):Ue=1,de=0,At=0,Gt=0}Z!==null?(nt=Z.x,Ot=Z.y,vn=Z.z):(nt=0,Ot=0,vn=0);let Yt=Se.convert(z.format),bn=Se.convert(z.type),We;z.isData3DTexture?(Ce.setTexture3D(z,0),We=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ce.setTexture2DArray(z,0),We=U.TEXTURE_2D_ARRAY):(Ce.setTexture2D(z,0),We=U.TEXTURE_2D),Le.activeTexture(U.TEXTURE0),Le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),Le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Le.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Kn=Le.getParameter(U.UNPACK_ROW_LENGTH),Wt=Le.getParameter(U.UNPACK_IMAGE_HEIGHT),ls=Le.getParameter(U.UNPACK_SKIP_PIXELS),Hn=Le.getParameter(U.UNPACK_SKIP_ROWS),lr=Le.getParameter(U.UNPACK_SKIP_IMAGES);Le.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),Le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),Le.pixelStorei(U.UNPACK_SKIP_PIXELS,de),Le.pixelStorei(U.UNPACK_SKIP_ROWS,At),Le.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt);let Ni=S.isDataArrayTexture||S.isData3DTexture,hs=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let Vt=he.get(S),jn=he.get(z),Ti=he.get(Vt.__renderTarget),nn=he.get(jn.__renderTarget);Le.bindFramebuffer(U.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let xn=0;xn<Ue;xn++)Ni&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(S).__webglTexture,Q,Gt+xn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(z).__webglTexture,Me,vn+xn)),U.blitFramebuffer(de,At,de+je,At+Fe,nt,Ot,nt+je,Ot+Fe,U.DEPTH_BUFFER_BIT,U.NEAREST);Le.bindFramebuffer(U.READ_FRAMEBUFFER,null),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||S.isRenderTargetTexture||he.has(S)){let Vt=he.get(S),jn=he.get(z);Le.bindFramebuffer(U.READ_FRAMEBUFFER,P),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let Ti=0;Ti<Ue;Ti++)Ni?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.__webglTexture,Q,Gt+Ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vt.__webglTexture,Q),hs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jn.__webglTexture,Me,vn+Ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jn.__webglTexture,Me),Q!==0?U.blitFramebuffer(de,At,de+je,At+Fe,nt,Ot,nt+je,Ot+Fe,U.COLOR_BUFFER_BIT,U.NEAREST):hs?U.copyTexSubImage3D(We,Me,nt,Ot,vn+Ti,de,At,je,Fe):U.copyTexSubImage2D(We,Me,nt,Ot,de,At,je,Fe);Le.bindFramebuffer(U.READ_FRAMEBUFFER,null),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(We,Me,nt,Ot,vn,je,Fe,Ue,Yt,bn,Rt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(We,Me,nt,Ot,vn,je,Fe,Ue,Yt,Rt.data):U.texSubImage3D(We,Me,nt,Ot,vn,je,Fe,Ue,Yt,bn,Rt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Me,nt,Ot,je,Fe,Yt,bn,Rt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Me,nt,Ot,Rt.width,Rt.height,Yt,Rt.data):U.texSubImage2D(U.TEXTURE_2D,Me,nt,Ot,je,Fe,Yt,bn,Rt);Le.pixelStorei(U.UNPACK_ROW_LENGTH,Kn),Le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt),Le.pixelStorei(U.UNPACK_SKIP_PIXELS,ls),Le.pixelStorei(U.UNPACK_SKIP_ROWS,Hn),Le.pixelStorei(U.UNPACK_SKIP_IMAGES,lr),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(We),Le.unbindTexture()},this.initRenderTarget=function(S){he.get(S).__webglFramebuffer===void 0&&Ce.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ce.setTextureCube(S,0):S.isData3DTexture?Ce.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ce.setTexture2DArray(S,0):Ce.setTexture2D(S,0),Le.unbindTexture()},this.resetState=function(){X=0,q=0,le=null,Le.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};function Vf(i,e){if(e===xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===no||e===dc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===no)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function bg(i){let e=new Map,t=new Map,n=i.clone();return xg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)xg(i.children[n],e.children[n],t)}var Gh=class extends As{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Vh(t,Ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vh(t,Ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=tr.extractUrlBase(e);a=tr.resolveURL(l,this.path)}else a=tr.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ja(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wg){try{a[Ht.KHR_BINARY_GLTF]=new ud(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ht.KHR_MATERIALS_UNLIT:a[u]=new Kf;break;case Ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new fd(r,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:a[u]=new dd;break;case Ht.KHR_MESH_QUANTIZATION:a[u]=new pd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function N1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xf=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new it(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ri);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ic(h),l.distance=u;break;case"spot":l=new Yr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ps(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Kf=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(e,t,n){let s=[];e.color=new it(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ri),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,on))}return Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(r,r)}return Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ri)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,on)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(r[0],r[1],r[2],ri),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(r[0],r[1],r[2],ri),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,on)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=Rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},cd=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ld=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},hd=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ss.TRIANGLES&&l.mode!==ss.TRIANGLE_STRIP&&l.mode!==ss.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let v=new dt,m=new O,p=new Pi,x=new O(1,1,1),M=new Vr(g.geometry,g.material,d);for(let R=0;R<d;R++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,R),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,R),c.SCALE&&x.fromBufferAttribute(c.SCALE,R),M.setMatrixAt(R,v.compose(m,p,x));let y=null;for(let R in c)if(R==="_COLOR_0"){let A=c[R];M.instanceColor=new bi(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(y===null){let b=M.geometry;y=new Zt,y.name=b.name;for(let T in b.attributes)y.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)y.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&y.setIndex(b.index),y.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)y.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(y.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(y.boundingSphere=b.boundingSphere.clone()),y.drawRange.start=b.drawRange.start,y.drawRange.count=b.drawRange.count,y.userData=Object.assign({},b.userData),M.geometry=y}let A=c[R];y.setAttribute(R,new bi(A.array,A.itemSize,A.normalized))}Mn.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},wg="glTF",xc=12,_g={JSON:1313821514,BIN:5130562},ud=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xc,r=new DataView(e,xc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===_g.JSON){let l=new Uint8Array(e,xc+a,o);this.content=n.decode(l)}else if(c===_g.BIN){let l=xc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=gd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=gd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ao[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},o,l,ri,d)})})}},dd=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pd=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},Wh=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,x=1-m,M=p-d+u;for(let y=0;y!==o;y++){let R=a[v+y+o],A=a[v+y+c]*h,b=a[g+y+o],T=a[g+y]*h;r[y]=x*R+M*A+m*b+p*T}return r}},U1=new Pi,md=class extends Wh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return U1.fromArray(r).normalize().toArray(r),r}},ss={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yg={9728:mn,9729:gn,9984:$l,9985:Qa,9986:ia,9987:ci},Mg={33071:Oi,33648:es,10497:Ii},Wf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O1={CUBICSPLINE:void 0,LINEAR:Hr,STEP:zr},qf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new zi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),i.DefaultMaterial}function aa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ps(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function k1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function z1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H1(i){let e,t=i.extensions&&i.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jf(t.attributes):e=i.indices+":"+Jf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Jf(i.targets[n]);return e}function Jf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var V1=new dt,bd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new N1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new tc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ja(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return aa(r,o,s),Ps(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(tr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Wf[s.type],o=ao[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Dt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Wf[s.type],l=ao[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(x);M||(v=new l(o,p*f,s.count*f/h),M=new ka(v,f/h),t.cache.add(x,M)),m=new za(M,c,d%f/h,g)}else o===null?v=new l(s.count*c):v=new l(o,d,s.count*c),m=new Dt(v,c,g);if(s.sparse!==void 0){let p=Wf.SCALAR,x=ao[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new x(a[1],M,s.sparse.count*p),A=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,T=R.length;b<T;b++){let k=R[b];if(m.setX(k,A[b*c]),c>=2&&m.setY(k,A[b*c+1]),c>=3&&m.setZ(k,A[b*c+2]),c>=4&&m.setW(k,A[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=yg[d.magFilter]||gn,h.minFilter=yg[d.minFilter]||ci,h.wrapS=Mg[d.wrapS]||Ii,h.wrapT=Mg[d.wrapT]||Ii,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==mn&&h.minFilter!==gn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new Pn(m);p.needsUpdate=!0,f(p)}),t.load(tr.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),Ps(d,a),d.userData.mimeType=a.mimeType||G1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Va,ki.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ga,ki.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){let u=s[Ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new it(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ri),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,on)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=An);let h=r.alphaMode||qf.OPAQUE;if(h===qf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===qf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ln&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ln&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ln){let u=r.emissiveFactor;o.emissive=new it().setRGB(u[0],u[1],u[2],ri)}return r.emissiveTexture!==void 0&&a!==Ln&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,on)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ps(u,r),t.associations.set(u,{materials:e}),r.extensions&&aa(s,u,r),u})}createUniqueName(e){let t=dn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Sg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=H1(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Sg(new Zt,l,t),l.mode===ss.TRIANGLE_STRIP?d=d.then(f=>Vf(f,dc)):l.mode===ss.TRIANGLE_FAN&&(d=d.then(f=>Vf(f,no))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?B1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,x=l[f];if(m.mode===ss.TRIANGLES||m.mode===ss.TRIANGLE_STRIP||m.mode===ss.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&y?new Bo(v,x):new ft(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ss.LINES)p=new zo(v,x);else if(m.mode===ss.LINE_STRIP)p=new Wr(v,x);else if(m.mode===ss.LINE_LOOP)p=new Ho(v,x);else if(m.mode===ss.POINTS)p=new Go(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&z1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ps(p,r),m.extensions&&aa(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&aa(s,u[0],r),u[0];let d=new Qt;r.extensions&&aa(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new En(Uh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new er(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ps(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new dt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ko(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let M=0,y=d.length;M<y;M++){let R=d[M],A=f[M],b=g[M],T=v[M],k=m[M];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let C=n._createAnimationTracks(R,A,b,T,k);if(C)for(let I=0;I<C.length;I++)p.push(C[I])}let x=new ec(r,void 0,p);return Ps(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,V1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new O().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ha:l.length>1?h=new Qt:l.length===1?h=l[0]:h=new Mn,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ps(h,r),r.extensions&&aa(n,h,r),r.matrix!==void 0){let u=new dt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Qt;n.name&&(r.name=s.createUniqueName(n.name)),Ps(r,n),n.extensions&&aa(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(bg(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof ki||d instanceof Pn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Rr[r.path]===Rr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Rr[r.path]){case Rr.weights:h=$s;break;case Rr.rotation:h=Zs;break;case Rr.translation:case Rr.scale:h=wr;break;default:n.itemSize===1?h=$s:h=wr;break}let u=s.interpolation!==void 0?O1[s.interpolation]:Hr,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let v=new h(c[f]+"."+Rr[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Zs?md:Wh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function W1(i,e,t){let n=e.attributes,s=new oi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=vd(ao[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=vd(ao[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Bi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Sg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=gd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return kt.workingColorSpace!==ri&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),Ps(i,e),W1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?k1(i,e.targets,t):i})}var Eg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),M=0;M<p.length;++M){var y=p.charCodeAt(M);x[M]=y>96?y-97:y>64?y-39:y+4}for(var R=0,M=0;M<p.length;++M)x[R++]=x[M]<60?n[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,R)}function c(p,x,M,y,R,A,b){var T=p.exports.sbrk,k=y+3&-4,C=T(k*R),I=T(A.length),N=new Uint8Array(p.exports.memory.buffer);N.set(A,I);var H=x(C,y,R,I,A.length);if(H==0&&b&&b(C,k,R),M.set(N.subarray(C,C+y*R)),T(C-T(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(M){var y=M.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(M),R=u.length;R<p;++R)u[R]=f(y);for(var R=p;R<u.length;++R)u[R].object.postMessage({});u.length=p,URL.revokeObjectURL(y)}function v(p,x,M,y,R){for(var A=u[0],b=1;b<u.length;++b)u[b].pending<A.pending&&(A=u[b]);return new Promise(function(T,k){var C=new Uint8Array(M),I=++d;A.pending+=p,A.requests[I]={resolve:T,reject:k},A.object.postMessage({id:I,count:p,size:x,source:C,mode:y,filter:R},[C.buffer])})}function m(p){var x=p.data;self.ready.then(function(M){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);c(M,M.exports[x.mode],y,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(R){self.postMessage({id:x.id,count:x.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,M,y,R){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,M,y,r.exports[l[R]])},decodeIndexBuffer:function(p,x,M,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,M,y)},decodeIndexSequence:function(p,x,M,y){c(r,r.exports.meshopt_decodeIndexSequence,p,x,M,y)},decodeGltfBuffer:function(p,x,M,y,R,A){c(r,r.exports[h[R]],p,x,M,y,r.exports[l[A]])},decodeGltfBufferAsync:function(p,x,M,y,R){return u.length>0?v(p,x,M,h[y],l[R]):a.then(function(){var A=new Uint8Array(p*x);return c(r,r.exports[h[y]],A,p,x,M,r.exports[l[R]]),A})}}})();var _c=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ls=(i,e,t)=>i+(e-i)*t,ei=(i,e,t)=>{let n=_c((t-i)/(e-i));return n*n*n*(n*(n*6-15)+10)},q1=(i,e,t)=>Math.exp(Ls(Math.log(i),Math.log(e),t)),Tg=[-13.4,-12.1,-10.9,-9.5,-8.3,-6.9,-5.7,-4.7,-3.6,-2.5,-1.5],Ag=[-1.7,-1.52,-1.33,-1.3,-.96,-.92,-.74,-.91,-.52,-.37,-.1],Rg=Array.from({length:11},(i,e)=>[.603*Math.cos(e/11*2*Math.PI),-.945+.0052*e,.603*Math.sin(e/11*2*Math.PI),e/11*2*Math.PI]),J1={lens0:["g1",-1.56],lens1:["g3",-1.3],lens2:["g6",-.74],lens3:["g9",-.38]},xd=2,Cg={chrome:[.62,.61,.59,.27,1,.05],black:[.018,.018,.02,.36,0,.06,.25],anod:[.03,.03,.034,.3,.6,0,0,.55],alu:[.56,.57,.6,.24,1,0,0,.65],brass:[.78,.53,.22,.22,1,0,0,.55],gold:[.95,.66,.27,.2,1],rubber:[.014,.014,.015,.62,0,.16],leather:[.016,.015,.015,.5,0,-1],inner:[.006,.006,.007,.75,0],steel:[.42,.43,.45,.3,1,0,0,.7],red:[.3,.008,.012,.35,0,0,.3],white:[.75,.74,.7,.5,0],amber:[.9,.38,.04,.5,0],blade:[.2,.205,.22,.3,.95],screw:[.5,.5,.5,.25,1],pane:[.01,.012,.03,.05,0,0,1]};Lt.tonemapping_pars_fragment=Lt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { color=max(color*toneMappingExposure,0.); return mix(color,.6+.4*(1.-exp(-(color-.6)/.4)),step(.6,color)); }");function Ig(i,e,t,n){let s=new ai,r=new En(30,1,.02,200);r.rotation.x=Math.PI/2;let a=new ai,o=(F,j,ne,we,Ne=[0,-5,0])=>{let G=new ft(new Sn(1,1),new cn({side:An,uniforms:{c:{value:new O(...ne).multiplyScalar(we)}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;void main(){vec2 e=1.-smoothstep(.12,.5,abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}"}));G.position.set(...F),G.up.set(0,0,1),G.scale.set(...j,1),G.lookAt(...Ne),a.add(G)};o([-2,-9,17],[30,16],[1,.95,.88],9),o([-20,-10,4],[9,26],[1,.28,.5],11),o([21,-7,3],[8,26],[.3,.52,1],13),o([6,-36,14],[26,7],[1,.93,.85],11),o([-16,-34,-2],[6,22],[1,.82,.7],6),o([0,-12,-16],[26,8],[.45,.5,.9],1.6);let c=new Ar(i),l=i.toneMapping;i.toneMapping=ns,s.environment=c.fromScene(a,0,.1,200,{size:256,position:new O(0,-4,0)}).texture,i.toneMapping=l,c.dispose();let h={value:new dt},u={value:new wt};t.wrapS=t.wrapT=Ii;let d=F=>{let[j,ne,we,Ne,G,oe=0,ie=0,be=0]=Cg[F]||Cg.black,J=new Qn({roughness:Ne,metalness:G,clearcoat:ie,clearcoatRoughness:.12,vertexColors:!0,side:F==="blade"?An:Vn});return J.color.setRGB(j,ne,we,ri),be&&(J.anisotropy=be),J.onBeforeCompile=ue=>{ue.uniforms.grain={value:t},ue.uniforms.iC=h,ue.uniforms.uR=u,ue.vertexShader=ue.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;uniform mat4 iC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{mat4 oM=iC*modelMatrix;oP=(oM*vec4(position,1.)).xyz-vec3(0.,oM[3].y,0.);oN=normal;}`);let Pe=ue.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;uniform sampler2D grain;uniform mat3 uR;
        vec3 tri(float k){vec3 w=pow(abs(oN),vec3(6.));w/=w.x+w.y+w.z;vec3 q=oP*k;return texture2D(grain,q.yz).rgb*w.x+texture2D(grain,q.xz).rgb*w.y+texture2D(grain,q.xy).rgb*w.z;}`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=.88+.24*tri(.21).z;`).replace("#include <normal_fragment_maps>",oe?`#include <normal_fragment_maps>
{vec3 g=tri(${oe<0?"1.25":"5.3"})*2.-1.;vec3 d=${oe<0?"vec3(g.x,g.y,g.x*.6)*.40":`vec3(g.z,-g.z,g.z)*${oe.toFixed(3)}`};normal=normalize(normal+(viewMatrix*vec4(uR*(d-oN*dot(d,oN)),0.)).xyz);}`:"#include <normal_fragment_maps>").replace("#include <lights_fragment_begin>",`${be?`{vec3 q=normalize(vec3(oP.x,0.,oP.z)+1e-5);if(abs(oN.y)<.7)q=vec3(0.,1.,0.);vec3 T=(viewMatrix*vec4(uR*q,0.)).xyz;T=normalize(T-normal*dot(T,normal));material.anisotropyT=T;material.anisotropyB=normalize(cross(normal,T));material.anisotropy=${be.toFixed(2)};material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));}`:""}
#include <lights_fragment_begin>`).replace("#include <aomap_fragment>",`{float ao=max(.10,vColor.r),nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.indirectDiffuse*=ao;float so=saturate(pow(nv+ao,exp2(-12.*material.roughness-1.))-1.+ao);so=mix(so,ao*ao,.55);reflectedLight.indirectSpecular*=so;
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=so;
#endif
}`);ue.fragmentShader=Pe},J.customProgramCacheKey=()=>F,J},f=new Qt,g=new Qt;s.add(f),f.add(g);let v={},m={},p=F=>m[F]||(g.add(m[F]=new Qt),m[F]),x=[],M=[],y=[];e.scene.updateMatrixWorld(!0),e.scene.traverse(F=>{F.isMesh&&y.push(F)});for(let F of y){let j=F.name,ne=F;for(;!/[|]/.test(ne.userData.name||ne.name)&&ne.parent&&ne.parent!==e.scene;)ne=ne.parent;j=ne.userData.name||ne.name;let we=F.matrixWorld.clone(),[Ne,G]=j.split("|");if(!G){let oe=j.match(/^(g\d+|b[a-z]+|blade\d+|lens\d)(chrome|black|anod|alu|brass|gold|rubber|leather|inner|steel|red|white|amber|blade|screw|pane|glass)/);[Ne,G]=oe?[oe[1],oe[2]]:["body","black"]}if(F.removeFromParent(),we.decompose(F.position,F.quaternion,F.scale),G==="glass"){let[oe,ie]=J1[Ne],be={lens0:[1.33,410],lens1:[1.33,340],lens2:[1.36,470],lens3:[1.33,380]}[Ne],J=new Qn({envMap:s.environment,color:0,roughness:.02,metalness:0,ior:1.52,iridescence:1,iridescenceIOR:be[0],iridescenceThicknessMinimum:be[1],iridescenceThicknessMaximum:be[1],transparent:!0,blending:Qr,depthWrite:!1,side:An,vertexColors:!1});J.defines={...J.defines},F.material=J,F.renderOrder=5,p(oe).add(F),x.push({o:F,par:oe,y:ie,m:J})}else if(G==="blade"){let oe=+Ne.slice(5),ie=new Qt;ie.position.set(...Rg[oe].slice(0,3)),ie.add(F),F.material=v.blade||=d("blade"),p("g5").add(ie),M.push([ie,Rg[oe][3]])}else F.material=v[G]||=d(G),p(Ne).add(F)}let R={open:{value:0}},A=new ft(new Sn(160,160),new cn({transparent:!0,toneMapped:!1,side:An,uniforms:R,vertexShader:"varying vec2 v;void main(){v=vec2(position.x,position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float open;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float r=length(v),k=1.-smoothstep(0.,1.,r/12.);vec3 c=mix(vec3(.030,.029,.036),vec3(.118,.113,.140),k);float a=mix(1.,smoothstep(.97,1.0,r),open);gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,a);}"}));A.rotation.x=Math.PI/2,A.position.y=xd,A.renderOrder=-2,s.add(A);let b=.672,T=-1.535,k={t:{value:n},s:{value:new tt(1,1)},vg:{value:1},al:{value:1}},C=new ft(new Jo(b,128),new cn({transparent:!0,toneMapped:!1,uniforms:k,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec2 s;uniform float vg,al;void main(){vec2 u=v*s+.5;u=1.-abs(1.-mod(vec2(u.x,1.-u.y),2.));vec3 c=pow(texture2D(t,u).rgb,vec3(2.2))*mix(1.,vg,smoothstep(${(b*.72).toFixed(4)},${b},length(v)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),al);}`}));C.rotation.x=Math.PI/2,C.position.y=T,C.renderOrder=1,p("g1").add(C);let I={},N=1,H=!1,P=F=>{N=F,H=F<1;let j=H?46:34,ne=Math.tan(j*Math.PI/360),we=b/Math.hypot(1,F);I.F0=j,I.d0=we/ne*.985,I.ph=2*we*Math.max(1,F/1.5)*.985},K=(F,j=.16)=>{F=_c(F);let ne=1-j;return(F<j?F*F/(2*j):F<1-j?F-j/2:ne-(1-F)*(1-F)/(2*j))/ne},X=F=>2*Math.PI*K((F-.14)/.6),q=F=>{let j=ei(.17,.36,F)*(1-ei(.52,.72,F)),ne=_c((F-.73)/.27),we=H?.52:1,Ne=.42*ei(.74,.9,F);for(let U=0;U<11;U++)p("g"+U).position.y=(Tg[U]-Ag[U])*(we*ei(.17+.006*U,.31+.005*U,F)*(1-ei(.52+.005*(10-U),.67+.005*(10-U),F))+Ne);p("btop").position.z=.54*j,p("bknob").position.z=1*j,p("bbase").position.z=-.62*j,p("bback").position.y=1.02*we*j,m.bback&&(m.bback.position.z=0);let G=Ls(-.55,-6.1*we,j),oe=X(F);f.position.set(0,G,0),f.rotation.z=oe,g.position.set(0,-G,0),f.updateMatrixWorld(!0),h.value.copy(g.matrixWorld).invert(),u.value.setFromMatrix4(g.matrixWorld);let ie=H?11.5:5.6,be=ei(0,.15,F),J=ei(.12,.26,F),ue=new O(0,T-q1(I.d0,ie,be),0),Pe=H?[0,-21,3.2]:[0,-11.2,1.7],Ee=H?[0,-37,9]:[0,-29.5,6.4],He=H?35:26.5,Oe=Ls(I.F0,He,J),Ve=Ls(0,G,J),ut=[0,1,2].map(U=>Ls(Pe[U],Ee[U],j));if(ue.lerp(new O(...ut),J),ne>0){let U=ei(0,.5,ne),pt=(ne<.2?ne*ne/.4:ne-.1)/.9;ue.set(0,Ls(ut[1],xd+.1,pt),ut[2]*(1-U)),Oe=Ls(He,H?74:52,ei(.15,.8,ne))}let Ze=J*(1-ei(0,.5,ne)),Te=Math.tan(Oe*Math.PI/360),Ae=Math.max(.6,Ve-ue.y),ke=0,Xe=-ue.z/Ae/(2*Te)+(H?.05:.03)*Ze;A.position.y=xd+7*j;let ze=9;for(let U of[...Tg.map((pt,at)=>Ag[at]-.15+m["g"+at].position.y),-.4])U+.5>ue.y&&(ze=Math.min(ze,Math.max(0,U-ue.y)));ze=ne>0||F<.14?_c(ze*.5,.012,6):1.2,r.position.copy(ue),r.fov=Oe,r.aspect=N,r.near=ze,r.far=Math.max(60,ze*400),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=2*ke/N,r.projectionMatrix.elements[9]=2*Xe,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld();let et=.545*ei(.19,.33,F)*(1-ei(.8,.89,F));for(let[U,pt]of M)U.rotation.set(.012*Math.cos(pt),-pt-et,.012*Math.sin(pt));x.forEach((U,pt)=>{let at=U.y+m[U.par].position.y-ue.y,mt=ne>0?_c((at-.15)/1.5):1;(pt===0||U.o.parent===m.g1)&&(mt=Math.min(mt,Ls(0,.07,ei(.04,.15,F))+.93*ei(.18,.3,F))),U.m.envMapIntensity=mt*1.1,U.o.visible=mt>.002}),k.al.value=1-ei(.17,.27,F),k.vg.value=Ls(1,.1,ei(0,.1,F)),C.visible=F<.28;let xt=Ls(I.ph,Math.max(I.ph,2*b*1.03),ei(0,.13,F));k.s.value.set(1/(xt*1.5),1/xt),R.open.value=ei(.8,.92,F)};return s.environmentIntensity=1,P(1.7),{sc:s,cam:r,size:P,pose:q,copy:()=>(q(.73),[g.clone(!0),h,u]),G:m,angle:X,open:()=>R.open.value}}var Ds=[{c:"Japan",t:"Torii Gate, Hakone",f:"Japan/IMG_0393",w:480,h:320},{c:"Japan",t:"Skytree & Sakura",f:"Japan/IMG_0496",w:480,h:320},{c:"Japan",t:"Canal Boat, Kyoto",f:"Japan/IMG_0544",w:480,h:720},{c:"Japan",t:"Osaka Castle",f:"Japan/IMG_0590",w:480,h:720},{c:"Japan",t:"Great Buddha, Kamakura",f:"Japan/IMG_0893",w:480,h:720},{c:"Japan",t:"Cherry Blossom Crossing",f:"Japan/IMG_1282",w:480,h:720},{c:"Japan",t:"Wedded Rocks, Ise",f:"Japan/IMG_2564",w:480,h:320},{c:"Japan",t:"Sakura Canal",f:"Japan/IMG_8970",w:480,h:300},{c:"Japan",t:"Daruma Dolls",f:"Japan/_MG_5886",w:480,h:720},{c:"China",t:"Golden Campfire",f:"China/DSCF6798",w:480,h:720},{c:"China",t:"Night Market Dumplings",f:"China/DSCF7118",w:480,h:720},{c:"China",t:"Hexagon Window",f:"China/DSCF8199",w:480,h:720},{c:"China",t:"Redhead Duck",f:"China/DSCF8409",w:480,h:720},{c:"China",t:"Garden Pavilion",f:"China/DSCF8511",w:480,h:691},{c:"China",t:"Old City, Shanghai",f:"China/IMG_3029",w:480,h:320},{c:"China",t:"Canal, Suzhou",f:"China/IMG_3181",w:480,h:320},{c:"China",t:"Shanghai Night",f:"China/IMG_7694",w:480,h:640},{c:"China",t:"Temple Incense",f:"China/IMG_9089",w:480,h:720},{c:"Japan",t:"Dotonbori, Osaka",f:"Japan/IMG_5583",w:480,h:320},{c:"Japan",t:"Rickshaw, Kyoto",f:"Japan/IMG_5305 2",w:480,h:715},{c:"Japan",t:"Kanoko Train",f:"Japan/IMG_5768 3",w:480,h:720},{c:"Japan",t:"Tsutenkaku, Osaka",f:"Japan/IMG_5931",w:480,h:720},{c:"Japan",t:"Neon Alley, Tsuruhashi",f:"Japan/IMG_5936",w:480,h:720},{c:"Japan",t:"Sakura After Dark",f:"Japan/IMG_6090",w:480,h:320},{c:"Japan",t:"Night Traffic",f:"Japan/IMG_6143",w:480,h:720},{c:"Japan",t:"Shibuya Crossing",f:"Japan/IMG_6229 2",w:480,h:720},{c:"Japan",t:"Late Night Corner",f:"Japan/IMG_6785",w:480,h:720},{c:"Japan",t:"Street Karts, Tokyo",f:"Japan/IMG_6819 2",w:480,h:720},{c:"China",t:"Night Market Vendor",f:"China/DSCF7231",w:480,h:720},{c:"China",t:"West Lake, Hangzhou",f:"China/IMG_3244",w:480,h:320},{c:"Malaysia",t:"Steel Arch Bridge",f:"Malaysia/DSCF1058",w:480,h:720},{c:"Malaysia",t:"KL Skyline",f:"Malaysia/DSCF1078",w:480,h:720},{c:"Singapore",t:"Tropical Garden",f:"Singapore/IMG_6462",w:480,h:640},{f:"Japan/IMG_5777",t:"Candy Shop Caf\xE9, Osaka",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5802",t:"Dotonbori Gate, Osaka",c:"Japan",w:1920,h:2560},{f:"Japan/_U5A5558",t:"Namba Yasaka Shrine, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5559",t:"Lion Head Stage, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5565",t:"Lion Head, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/IMG_7290",t:"Unit-01, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5994",t:"Unit-01 in Red Light, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5998",t:"Unit-01 Close Up, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_6389",t:"Framed Cel, Hirakata",c:"Japan",w:1920,h:1440},{f:"Japan/IMG_6390",t:"Exhibition Wall, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_6391",t:"Evangelion Exhibition, Hirakata",c:"Japan",w:1920,h:1440},{f:"Japan/_U5A5591",t:"Sandbar View, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5601",t:"Sandbar and Town, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5652",t:"Ferris Wheel, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5671",t:"Pine Sandbar, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5846",t:"Shop at Dusk, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5862",t:"Alone at Dusk, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5922",t:"Cable Car Line, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5923",t:"Under the Clouds, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A6006",t:"Coffee with a View, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6049",t:"Walking the Beach, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6111",t:"Winter Beach, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6154",t:"Stone Seat, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_0358",t:"Torii by the Water, Miyazu",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A6191",t:"Facing the Torii, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/DSCF9690",t:"Lantern by the Sea, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_6101",t:"Ine Bay, Ine",c:"Japan",w:1920,h:1440},{f:"Japan/_U5A6285",t:"Boathouses, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6288",t:"Row of Boathouses, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6297",t:"Last Light on the Bay, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6370",t:"Village on the Water, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6414",t:"Boathouse Caf\xE9, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_0544 2",t:"Rough Sea, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6449",t:"Cliffs, Ine",c:"Japan",w:1920,h:2880},{f:"Japan/IMG_6265",t:"Caf\xE9 Counter, Toyooka",c:"Japan",w:1920,h:2560},{f:"Japan/_U5A6727",t:"Castle in the Clouds, Asago",c:"Japan",w:1920,h:2880},{f:"Hong Kong/_U5A9384",t:"Skyline from the Peak, Hong Kong",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9469",t:"Lion Pavilion, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9489",t:"Peak Tram, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_4973",t:"South Side, Hong Kong",c:"Hong Kong",w:1920,h:1440},{f:"Hong Kong/_U5A9537",t:"Road Through the Trees, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9619",t:"Tram on the Curve, Central",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9674",t:"Red Ferry, Victoria Harbour",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9676",t:"Kowloon Skyline, Hong Kong",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9712",t:"Harbour Railing, Sai Ying Pun",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9817",t:"Red Light, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9879",t:"Street from Above, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9921",t:"Minibus Queue, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9924",t:"Red Minibuses, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9954",t:"Night Market, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_1126",t:"Peak Tram Postcard, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_1127",t:"Harbour in Four, Hong Kong",c:"Hong Kong",w:1920,h:2400},{f:"China/_U5A9977",t:"Stacked Curves, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A9994",t:"White Pebbles, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0013",t:"Window in the Curve, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0085",t:"Winding Path, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0119",t:"Tunnel Light, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0134",t:"Man at the Window, Shenzhen",c:"China",w:1920,h:1280},{f:"China/_U5A0201",t:"Oval Windows, Shenzhen",c:"China",w:1920,h:2880},{f:"Korea/IMG_6327",t:"Stone Coffee Bar, Jeju",c:"Korea",w:1920,h:2560},{f:"Korea/IMG_6333",t:"Coffee Counter, Jeju",c:"Korea",w:1920,h:2560},{c:"Japan",t:"Japan",f:"Japan/DSC_0516",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_0546",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_0597",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_0911",w:480,h:360},{c:"Japan",t:"Japan",f:"Japan/IMG_1324",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_1338",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_1913",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2010",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2218 2",w:480,h:640},{c:"Japan",t:"Japan",f:"Japan/IMG_2253",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2269",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2341",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2557",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2558",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2571",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5317",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5336 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5365",w:480,h:654},{c:"Japan",t:"Japan",f:"Japan/IMG_5385 2",w:480,h:714},{c:"Japan",t:"Japan",f:"Japan/IMG_5708 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5804 3",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_5876 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5953",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5959",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6130 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6248 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6838 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6845 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6862 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6969 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/_MG_4298 3",w:480,h:720},{c:"China",t:"China",f:"China/DSCF7305",w:480,h:320},{c:"China",t:"China",f:"China/DSCF8280",w:480,h:720},{c:"China",t:"China",f:"China/DSCF8518",w:480,h:720},{c:"China",t:"China",f:"China/DSCF8952",w:480,h:720},{c:"China",t:"China",f:"China/IMG_2960",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3228",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3246",w:480,h:720},{c:"China",t:"China",f:"China/IMG_3297",w:480,h:720},{c:"China",t:"China",f:"China/IMG_3331",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3335",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3336",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3338",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3342",w:480,h:319},{c:"China",t:"China",f:"China/IMG_6010",w:480,h:320},{c:"China",t:"China",f:"China/IMG_6956",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7111",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7145",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7212",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7705",w:480,h:341},{c:"China",t:"China",f:"China/IMG_8614",w:480,h:720},{c:"China",t:"China",f:"China/IMG_8660",w:480,h:568},{c:"China",t:"China",f:"China/IMG_8661",w:480,h:320},{c:"China",t:"China",f:"China/IMG_8662",w:480,h:320},{c:"China",t:"China",f:"China/IMG_9090",w:480,h:720},{c:"China",t:"China",f:"China/IMG_9091",w:480,h:720},{c:"Malaysia",t:"Malaysia",f:"Malaysia/IMG_6274",w:480,h:640},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF3878",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF3903",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF4191",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF4224",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3876",w:480,h:240},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3883",w:480,h:600},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3924",w:480,h:600},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3935",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4057",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4112",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4169",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4211",w:480,h:270},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4289",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4412",w:480,h:720},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7949",w:480,h:641},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7966",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7968",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7969",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_8029",w:480,h:640}];var _d=[{f:"Japan/IMG_5583",t:"Dotonbori, Osaka",p:"Dotonbori canal, Osaka, Japan",d:"2 April 2024",c:"Canon EOS R8",l:"RF 24-105mm F4-7.1 IS STM",s:["33 mm","f/4.5","1/160 s","ISO 2000"]},{f:"Japan/DSC_0516",t:"Mount Fuji and Chureito Pagoda",p:"Arakurayama Sengen Park, Fujiyoshida, Japan",d:"4 April 2023",c:"Nikon D3500",l:"AF-P DX 18-55mm f/3.5-5.6G",s:["18 mm","f/18","1/30 s","ISO 140"]},{f:"Japan/IMG_0393",t:"Torii Gate, Hakone",p:"Lake Ashi, Hakone, Japan",d:"2 April 2025",c:"Canon EOS R8",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/200 s","ISO 400"]},{f:"Japan/IMG_6090",t:"Sakura After Dark",p:"Meguro River, Tokyo, Japan",d:"4 April 2024",c:"Canon EOS R8",l:"RF 50mm F1.8 STM",s:["50 mm","f/13","30 s","ISO 100"]},{f:"China/IMG_6010",t:"Nanjing Road at dusk",p:"Huangpu, Shanghai, China",d:"5 January 2025",c:"Fujifilm X-T30",l:"XC 15-45mm F3.5-5.6 OIS PZ",s:["28 mm","f/5","1/30 s","ISO 2000"]},{f:"China/IMG_3228",t:"Boat on West Lake",p:"West Lake, Hangzhou, China",d:"12 September 2025",c:"Canon EOS R8",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/2000 s","ISO 800"]},{f:"China/IMG_8661",t:"Huanxiu Shanzhuang",p:"Garden hall, Suzhou, China",d:"1 January 2025",c:"Fujifilm X-T30",l:"XC 15-45mm F3.5-5.6 OIS PZ",s:["15 mm","f/3.5","1/60 s","ISO 800"]},{f:"Taiwan/DSCF4224",t:"Taipei 101, late sun",p:"Elephant Mountain, Taipei, Taiwan",d:"10 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/2","1/750 s","ISO 800"]},{f:"Taiwan/DSCF3903",t:"Ningxia Night Market",p:"Datong, Taipei, Taiwan",d:"9 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/2","1/1000 s","ISO 6400"]},{f:"Taiwan/DSCF4191",t:"A seat above the city",p:"Elephant Mountain, Taipei, Taiwan",d:"10 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/7.1","1/50 s","ISO 800"]},{f:"Japan/IMG_5777",t:"Candy Shop Caf\xE9",p:"Osaka, Japan",d:"11 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/500 s","ISO 32"]},{f:"Japan/IMG_5802",t:"Dotonbori Gate",p:"Osaka, Japan",d:"11 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/1100 s","ISO 64"]},{f:"Japan/_U5A5558",t:"Namba Yasaka Shrine",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["56 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5559",t:"Lion Head Stage",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["56 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5565",t:"Lion Head",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/IMG_7290",t:"Unit-01",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/30 s","ISO 500"]},{f:"Japan/IMG_5994",t:"Unit-01 in Red Light",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/35 s","ISO 500"]},{f:"Japan/IMG_5998",t:"Unit-01 Close Up",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/2.2",s:["f/2.2","1/17 s","ISO 500"]},{f:"Japan/IMG_6389",t:"Framed Cel",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/35 s","ISO 320"]},{f:"Japan/IMG_6390",t:"Exhibition Wall",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/18 s","ISO 640"]},{f:"Japan/IMG_6391",t:"Evangelion Exhibition",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/20 s","ISO 640"]},{f:"Japan/_U5A5591",t:"Sandbar View",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5601",t:"Sandbar and Town",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["45 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5652",t:"Ferris Wheel",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/11","1/30 s","ISO 800"]},{f:"Japan/_U5A5671",t:"Pine Sandbar",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/11","1/30 s","ISO 800"]},{f:"Japan/_U5A5846",t:"Shop at Dusk",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/125 s","ISO 16000"]},{f:"Japan/_U5A5862",t:"Alone at Dusk",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/50 s","ISO 3200"]},{f:"Japan/_U5A5922",t:"Cable Car Line",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/800 s","ISO 800"]},{f:"Japan/_U5A5923",t:"Under the Clouds",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/800 s","ISO 800"]},{f:"Japan/_U5A6006",t:"Coffee with a View",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["53 mm","f/7.1","1/160 s","ISO 800"]},{f:"Japan/_U5A6049",t:"Walking the Beach",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/2.8","1/160 s","ISO 800"]},{f:"Japan/_U5A6111",t:"Winter Beach",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/160 s","ISO 800"]},{f:"Japan/_U5A6154",t:"Stone Seat",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["38 mm","f/9","1/80 s","ISO 800"]},{f:"Japan/IMG_0358",t:"Torii by the Water",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"EF 24-70mm f/4L IS USM",s:["70 mm","f/4","1/200 s","ISO 800"]},{f:"Japan/_U5A6191",t:"Facing the Torii",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["33 mm","f/4","1/200 s","ISO 800"]},{f:"Japan/DSCF9690",t:"Lantern by the Sea",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Fujifilm X100S",l:"23mm f/2, built in",s:["23 mm","f/4","1/350 s","ISO 800"]},{f:"Japan/IMG_6101",t:"Ine Bay",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/170 s","ISO 32"]},{f:"Japan/_U5A6285",t:"Boathouses",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6288",t:"Row of Boathouses",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6297",t:"Last Light on the Bay",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6370",t:"Village on the Water",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["40 mm","f/2.8","1/320 s","ISO 800"]},{f:"Japan/_U5A6414",t:"Boathouse Caf\xE9",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/9","1/100 s","ISO 3200"]},{f:"Japan/IMG_0544 2",t:"Rough Sea",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"EF 24-70mm f/4L IS USM",s:["24 mm","f/9","1/60 s","ISO 6400"]},{f:"Japan/_U5A6449",t:"Cliffs",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/60 s","ISO 800"]},{f:"Japan/IMG_6265",t:"Caf\xE9 Counter",p:"Toyooka, Hyogo, Japan",d:"15 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/90 s","ISO 80"]},{f:"Japan/_U5A6727",t:"Castle in the Clouds",p:"Asago, Hyogo, Japan",d:"15 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/500 s","ISO 640"]},{f:"Hong Kong/_U5A9384",t:"Skyline from the Peak",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["49 mm","f/8","1/400 s","ISO 800"]},{f:"Hong Kong/_U5A9469",t:"Lion Pavilion",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/640 s","ISO 800"]},{f:"Hong Kong/_U5A9489",t:"Peak Tram",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/640 s","ISO 800"]},{f:"Hong Kong/IMG_4973",t:"South Side",p:"Hong Kong",d:"25 November 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/5300 s","ISO 32"]},{f:"Hong Kong/_U5A9537",t:"Road Through the Trees",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/2500 s","ISO 800"]},{f:"Hong Kong/_U5A9619",t:"Tram on the Curve",p:"Central, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/640 s","ISO 1000"]},{f:"Hong Kong/_U5A9674",t:"Red Ferry",p:"Victoria Harbour, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["66 mm","f/10","1/60 s","ISO 800"]},{f:"Hong Kong/_U5A9676",t:"Kowloon Skyline",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["51 mm","f/10","1/30 s","ISO 800"]},{f:"Hong Kong/_U5A9712",t:"Harbour Railing",p:"Sai Ying Pun, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/10","1/30 s","ISO 800"]},{f:"Hong Kong/_U5A9817",t:"Red Light",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9879",t:"Street from Above",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["52 mm","f/2.8","1/100 s","ISO 6400"]},{f:"Hong Kong/_U5A9921",t:"Minibus Queue",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["36 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9924",t:"Red Minibuses",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9954",t:"Night Market",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/100 s","ISO 6400"]},{f:"Hong Kong/IMG_1126",t:"Peak Tram Postcard",p:"Hong Kong",d:"26 November 2026",c:"",l:"",s:[]},{f:"Hong Kong/IMG_1127",t:"Harbour in Four",p:"Hong Kong",d:"27 November 2026",c:"",l:"",s:[]},{f:"China/_U5A9977",t:"Stacked Curves",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["67 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A9994",t:"White Pebbles",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["38 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0013",t:"Window in the Curve",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["46 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0085",t:"Winding Path",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0119",t:"Tunnel Light",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["42 mm","f/2.8","1/80 s","ISO 1600"]},{f:"China/_U5A0134",t:"Man at the Window",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/125 s","ISO 1600"]},{f:"China/_U5A0201",t:"Oval Windows",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/100 s","ISO 1600"]},{f:"Korea/IMG_6327",t:"Stone Coffee Bar",p:"Jeju, South Korea",d:"16 December 2026",c:"iPhone Duo",l:"Back camera, f/2.2",s:["f/2.2","1/30 s","ISO 250"]},{f:"Korea/IMG_6333",t:"Coffee Counter",p:"Jeju, South Korea",d:"16 December 2026",c:"iPhone Duo",l:"Back camera, f/2.2",s:["f/2.2","1/20 s","ISO 400"]}];var ji=Uint8Array,oo=Uint16Array,j1=Int32Array,Pg=new ji([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Lg=new ji([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Y1=new ji([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Dg=function(i,e){for(var t=new oo(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new j1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Fg=Dg(Pg,2),Ng=Fg.b,$1=Fg.r;Ng[28]=258,$1[258]=28;var Ug=Dg(Lg,0),Z1=Ug.b,LE=Ug.r,Sd=new oo(32768);for(tn=0;tn<32768;++tn)ir=(tn&43690)>>1|(tn&21845)<<1,ir=(ir&52428)>>2|(ir&13107)<<2,ir=(ir&61680)>>4|(ir&3855)<<4,Sd[tn]=((ir&65280)>>8|(ir&255)<<8)>>1;var ir,tn,yc=(function(i,e,t){for(var n=i.length,s=0,r=new oo(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new oo(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new oo(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Sd[u]>>c]=l}else for(o=new oo(n),s=0;s<n;++s)i[s]&&(o[s]=Sd[a[i[s]-1]++]>>15-i[s]);return o}),Mc=new ji(288);for(tn=0;tn<144;++tn)Mc[tn]=8;var tn;for(tn=144;tn<256;++tn)Mc[tn]=9;var tn;for(tn=256;tn<280;++tn)Mc[tn]=7;var tn;for(tn=280;tn<288;++tn)Mc[tn]=8;var tn,Og=new ji(32);for(tn=0;tn<32;++tn)Og[tn]=5;var tn;var Q1=yc(Mc,9,1);var eM=yc(Og,5,1),yd=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},xs=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Md=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},tM=function(i){return(i+7)/8|0},nM=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ji(i.subarray(e,t))};var iM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_s=function(i,e,t){var n=new Error(e||iM[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,_s),!t)throw n;return n},sM=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new ji(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new ji(s*3));var l=function(Ee){var He=t.length;if(Ee>He){var Oe=new ji(Math.max(He*2,Ee));Oe.set(t),t=Oe}},h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!f){h=xs(i,u,1);var x=xs(i,u+1,3);if(u+=3,x)if(x==1)f=Q1,g=eM,v=9,m=5;else if(x==2){var A=xs(i,u,31)+257,b=xs(i,u+10,15)+4,T=A+xs(i,u+5,31)+1;u+=14;for(var k=new ji(T),C=new ji(19),I=0;I<b;++I)C[Y1[I]]=xs(i,u+I*3,7);u+=b*3;for(var N=yd(C),H=(1<<N)-1,P=yc(C,N,1),I=0;I<T;){var K=P[xs(i,u,H)];u+=K&15;var M=K>>4;if(M<16)k[I++]=M;else{var X=0,q=0;for(M==16?(q=3+xs(i,u,3),u+=2,X=k[I-1]):M==17?(q=3+xs(i,u,7),u+=3):M==18&&(q=11+xs(i,u,127),u+=7);q--;)k[I++]=X}}var le=k.subarray(0,A),F=k.subarray(A);v=yd(le),m=yd(F),f=yc(le,v,1),g=yc(F,m,1)}else _s(1);else{var M=tM(u)+4,y=i[M-4]|i[M-3]<<8,R=M+y;if(R>s){c&&_s(0);break}o&&l(d+y),t.set(i.subarray(M,R),d),e.b=d+=y,e.p=u=R*8,e.f=h;continue}if(u>p){c&&_s(0);break}}o&&l(d+131072);for(var j=(1<<v)-1,ne=(1<<m)-1,we=u;;we=u){var X=f[Md(i,u)&j],Ne=X>>4;if(u+=X&15,u>p){c&&_s(0);break}if(X||_s(2),Ne<256)t[d++]=Ne;else if(Ne==256){we=u,f=null;break}else{var G=Ne-254;if(Ne>264){var I=Ne-257,oe=Pg[I];G=xs(i,u,(1<<oe)-1)+Ng[I],u+=oe}var ie=g[Md(i,u)&ne],be=ie>>4;ie||_s(3),u+=ie&15;var F=Z1[be];if(be>3){var oe=Lg[be];F+=Md(i,u)&(1<<oe)-1,u+=oe}if(u>p){c&&_s(0);break}o&&l(d+131072);var J=d+G;if(d<F){var ue=r-F,Pe=Math.min(F,J);for(ue+d<0&&_s(3);d<Pe;++d)t[d]=n[ue+d]}for(;d<J;++d)t[d]=t[d-F]}}e.l=f,e.p=we,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return d!=t.length&&a?nM(t,0,d):t.subarray(0,d)};var rM=new ji(0);var aM=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&_s(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},oM=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Bg(i,e){var t=aM(i);return t+8>i.length&&_s(6,"invalid gzip data"),sM(i.subarray(t,-8),{i:2},e&&e.out||new ji(oM(i)),e&&e.dictionary)}var cM=typeof TextDecoder<"u"&&new TextDecoder,lM=0;try{cM.decode(rM,{stream:!0}),lM=1}catch{}var Ed=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hM=(i,e,t)=>i+(e-i)*t,sr=(i,e,t)=>{let n=Ed((t-i)/(e-i));return n*n*(3-2*n)},uM=.8224,rs=Math.PI/180,Xh=[-6,0,5.3],Cr=1.75,Tc=2.17,kg=Math.tan(24.5*rs),Sc=960/1760,wc=640/1760,Ec=83,qh=[26e5,11e5,55e4,14e4,4e4,12e3].map(i=>i*uM),wd=[Xh[0]+17*Math.cos(Cr*rs),17*Math.sin(Cr*rs),5.3],zg=[[1e8,-90],[16e3,-90],[8e3,-80],[4e3,-68],[2e3,-56.5],[1120,-49]],Jh=[[1120,-1010,-49],[830,-800,-46.5],[500,-545,-41.5],[262,-345,-33],[134,-212,-23.5],[64,-118,-13],[26,-56,-3.6],[5.3,-6,Tc]],Hg=(i,e,t=1)=>{let n=i.length,s=[],r=[];for(let a=0;a<n-1;a++)s.push((e[a+1]-e[a])/(i[a+1]-i[a]));for(let a=0;a<n;a++)r.push(a===0?s[0]:a===n-1?s[n-2]*t:s[a-1]*s[a]<=0?0:2*s[a-1]*s[a]/(s[a-1]+s[a]));return a=>{let o=0;for(;o<n-2&&a>i[o+1];)o++;let c=i[o+1]-i[o],l=Ed((a-i[o])/c);return(2*l**3-3*l*l+1)*e[o]+(l**3-2*l*l+l)*c*r[o]+(3*l*l-2*l**3)*e[o+1]+(l**3-l*l)*c*r[o+1]}};function Gg(i){let e=[...zg.slice(0,-1).map(f=>f[0]),...Jh.map(f=>f[0])],t=[...zg.slice(0,-1).map(f=>f[1]),...Jh.map(f=>f[2])],n=Hg(e.map(f=>-Math.log(f)),t,.8),s=Hg(Jh.map(f=>-Math.log(f[0])),Jh.map(f=>f[1]),.8),r=i?175e4:115e4,a=2400,o=[];for(let f=0;f<=a;f++){let g=hM(Math.log(r),Math.log(5.3),f/a),v=Math.exp(g),m=n(-g),p,x=0,M=Cr+(90-Cr)*sr(Math.log(3200),Math.log(55e4),g);if(v>1120){let y=m<=-89.999?0:v/Math.tan(-m*rs),R=v*sr(Math.log(15e4),Math.log(12e5),g);p=-37-y*Math.cos(M*rs)+R*(i?.05:.16),x=29.7-y*Math.sin(M*rs)+R*(i?.06:.13)}else p=s(-g);o.push([p/v,x/v,m,M,g])}let c=o.map((f,g)=>{let v=Math.min(110,Math.floor((a-g)*.5),g);if(v<2)return f;let m=[0,0,0,0],p=0;for(let x=-v;x<=v;x++){let M=Math.exp(-4.5*(x/v)**2),y=o[g+x];p+=M;for(let R=0;R<4;R++)m[R]+=y[R]*M}return[...m.map(x=>x/p),f[4]]}).map(([f,g,v,m,p])=>{let x=Math.exp(p);return[f*x,g*x,x,v,m]});c[a]=[...Xh,Tc,Cr];let l=c.map(f=>Math.log(Math.hypot(f[0]-wd[0],f[1]-wd[1],f[2]-wd[2]))),h=l[c.findIndex(f=>f[2]<=1120)],u=l[0],d=l[a];return{L0:u,L1:d,f:f=>(h-f)/(h-d)*Ec,L:f=>h-f/Ec*(h-d),at:f=>{if(f<=d)return[...c[a]];let g=0,v=a;for(;v-g>1;){let R=g+v>>1;l[R]>f?g=R:v=R}let m=Ed((l[g]-f)/(l[g]-l[v])),p=c[Math.max(0,g-1)],x=c[g],M=c[v],y=c[Math.min(a,v+1)];return x.map((R,A)=>x[A]+.5*m*(M[A]-p[A]+m*(2*p[A]-5*x[A]+4*M[A]-y[A]+m*(3*(x[A]-M[A])+y[A]-p[A]))))}}}var fM={rooms:1,rooms_hi:1,signs:2,sign:2,pj:3,pave:4,deck:5},dM={w0:[.23,.22,.21],w1:[.16,.16,.17],w2:[.3,.26,.21],w3:[.045,.06,.12],w4:[.34,.34,.35],w5:[.17,.085,.06],w6:[.07,.07,.08],w7:[.21,.25,.25],frame:[.05,.05,.055],dark:[.02,.02,.022],steel:[.075,.075,.085],ac:[.38,.38,.37],tank:[.3,.31,.3],glass:[.01,.012,.016],awr:[.42,.03,.03],awb:[.04,.1,.34],awg:[.03,.22,.12],awy:[.5,.3,.04],c0:[.03,.032,.04],c1:[.1,.1,.11],c2:[.26,.2,.13],c3:[.07,.12,.24],c4:[.32,.31,.3],skin:[.36,.22,.15],hair:[.02,.015,.012],boat:[.55,.56,.58],boatd:[.16,.1,.06],mark:[.6,.6,.6],rooms:[.015,.017,.02],rooms_hi:[.015,.017,.02],signs:[.02,.02,.02],sign:[.02,.02,.02],pj:[.004,.004,.005],pave:[.07,.068,.066],deck:[.045,.045,.048],side:[.09,.09,.1],roofb:[.12,.12,.13]},pM={rooms:[1.5,1.5,1.5],rooms_hi:[2.3,2.3,2.3],signs:[1.28,1.28,1.28],sign:[1.35,1.35,1.35],rooms_c:[.9,.72,.47],strip:[2.6,2.03,1.3],white:[6,5.7,5.2],warm:[5,3.6,2],lred:[2.6,.26,.09],lwht:[3,2.4,1.56],head:[9,8.5,7.6],tail:[5,.15,.1],gold:[.85,.44,.05],goldb:[1.5,.99,.3],rail:[1.6,1.28,.88],red:[9,.27,.18]},mM={w3:.5,w6:.5,frame:.5,steel:.4,glass:1,boat:.5,dark:.3,rooms:.6,rooms_hi:.6,signs:.4},rr=`precision highp float;precision highp int;precision highp sampler3D;
  uniform vec3 cp,cf,cr,cu;uniform vec2 tn;uniform float ch,pm,pg,od,pe,pl,time;uniform int mode;
  vec3 tone(vec3 x){return mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}
  const vec3 FOG=vec3(.0165,.0145,.0275);
  vec3 haze(vec3 c,float d){return mix(mix(FOG,c,exp(-d/(2100.+3.*ch))),c,smoothstep(2500.,9000.,ch));}
  vec3 sky(float z){vec3 c=mix(vec3(.026,.020,.034),vec3(.0165,.0145,.0275),clamp(z/.10,0.,1.));c=mix(c,vec3(.0075,.0080,.0165),clamp((z-.10)/.18,0.,1.));return mix(c,vec3(.0032,.0040,.0085),clamp((z-.28)/.34,0.,1.));}`,Td=`uniform sampler2D pa,dp;const vec2 YW=vec2(${Math.cos(Cr*rs).toFixed(6)},${Math.sin(Cr*rs).toFixed(6)}),PT=vec2(${Math.cos(Tc*rs).toFixed(6)},${Math.sin(Tc*rs).toFixed(6)});const vec3 P0=vec3(${Xh.map(i=>i.toFixed(2)).join(",")});
  vec3 onp(vec3 p){vec3 q=p-P0;float f=dot(q.xy,YW),r=q.x*YW.y-q.y*YW.x,z=f*PT.x+q.z*PT.y;return vec3(.5+vec2(r,f*PT.y-q.z*PT.x)/max(z,.01)/vec2(${Sc.toFixed(6)},${wc.toFixed(6)})*.5,z);}
  // the photograph at a point of the street, and how much of it belongs there
  vec4 pic(vec3 p,vec3 d){float m=pm;if(pm<=0.)return vec4(0.);if(pm<1.){bool bank=(p.y>5.3&&p.y<14.9)||(p.y<-7.9&&p.y>-15.2);
      if(p.z<2.6){m=pg>=1.?1.:1.-smoothstep(.07,.26,length(cp-P0)/max(dot(p-P0,vec3(YW,0.)),1.));if(bank&&d.z<-.004)p=cp+d*((.16-cp.z)/d.z);}
      if(od>0.&&!(bank&&p.z<2.6)){vec3 o=onp(p);vec2 e=min(o.xy,1.-o.xy);float w=textureLod(dp,vec2(o.x,1.-o.y),0.).r;if(min(e.x,e.y)>0.&&w<150.)m*=1.-(1.-smoothstep(.45,.85,pg))*smoothstep(.07,.20,log(max(o.z,.01)/w));}}
    vec3 o=onp(p);vec2 e=smoothstep(vec2(-.0001),vec2(pe),min(o.xy,1.-o.xy));return vec4(pow(textureLod(pa,clamp(o.xy,0.,1.),pl).rgb,vec3(2.2)),step(.5,o.z)*e.x*e.y*m);}`,gM=`uniform sampler3D lg;uniform sampler2D mg;
  vec3 lt(vec3 q,float k){vec3 t=textureLod(lg,vec3(q.xy,(k*18.+.5+clamp(q.z,0.,17.))/108.),0.).rgb;return t*t*6.;}
  vec3 lit(vec3 p,vec3 n){vec3 a=p+n*.9,u=vec3((a.x+335.)/510.,(a.y+46.)/92.,17.*sqrt(max(a.z,0.)/40.)),w=n*n;vec2 s=vec2(204./205.,46./47.);u.xy=u.xy*s+.5*(1.-s);
    vec3 g=lt(u,n.x>0.?0.:1.)*w.x+lt(u,n.y>0.?2.:3.)*w.y+lt(u,n.z>0.?4.:5.)*w.z;
    vec2 e=min(u.xy,1.-u.xy);float k=smoothstep(0.,.03,e.x)*smoothstep(0.,.06,e.y)*(1.-smoothstep(34.,44.,p.z));
    vec2 q=vec2((p.x+n.x*7.+1500.)/4800.,(1600.-p.y-n.y*7.)/3200.);vec3 t=textureLod(mg,q,4.5).rgb;t=t*t*6.*exp(-p.z/14.)*(.55-.35*n.z)+vec3(.011,.0105,.016)*(.7+.5*n.z);return mix(t,g,k);}`,co=`uniform mat4 vp;uniform float mir,pxa;uniform vec3 lo,sz;
  vec4 put(vec3 p,float bias){vec3 q=p;if(mir>0.)q.z=.26-q.z;vec3 r=q-cp;vec4 c=vp*vec4(r,1.);if(bias>0.){float l=length(r);vec4 b=vp*vec4(r*(1.-(.012+l*4e-4)*bias/l),1.);c.z=b.z/b.w*c.w;}return c;}`,Ad=`in vec4 iP;in vec3 iH;in vec4 iQ;in uvec4 iM;uniform vec4 pal[128];
  out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
  void skin(int m){vA=pal[m*2];vE=pal[m*2+1];}`,vM=`${rr}${gM}${Td}uniform sampler2D ts,tr,tf;uniform float mir,rise;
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
    vec4 q=pic(vP,d);if(mir>0.)q.a=0.;c=mix(c,q.rgb,q.a);o=vec4(c,mode==1?1.:clamp(vC,0.,1.));}`,Vg=`${rr}${co}${Ad}
  void main(){vec3 c=lo+iP.xyz*sz,h=iH*80.;float ds=max(length(c-cp)-max(h.x,max(h.y,h.z)),.6),px=ds*pxa;float hi=max(h.x,max(h.y,h.z)),lw=min(h.x,min(h.y,h.z)),md=h.x+h.y+h.z-hi-lw;
    vC=mode==2?1.:min(1.,md/(px*.42))*smoothstep(.35,.9,hi/px);
    #ifdef FACE
    vec3 g=vec3(max(h.x,px*.42),0.,max(h.z,px*.42)),q=vec3(position.x*g.x,0.,position.y*g.z);vN=rot(iQ,vec3(0.,-1.,0.));vec2 u=vec2(position.x,position.y)*.5+.5;if((iM.z&1u)>0u)u.x=1.-u.x;u=clamp(u,.006,.994);float cl=float(iM.y);vU=iM.y==255u?u:vec2(mod(cl,8.)+u.x,floor(cl/8.)+1.-u.y)/8.;
    #else
    vec3 q=position*max(h,vec3(px*.42));vN=rot(iQ,normal);vU=vec2(0.);
    #endif
    vP=c+rot(iQ,q);skin(int(iM.x));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,BIAS);}`,bM=`${rr}${co}${Ad}
  void main(){vec3 c=lo+iP.xyz*sz;vec2 h=iQ.xy*255./200.;float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,h.x/(px*.42));vP=c+position*max(h.xxy,vec3(px*.42));vN=position;vU=vec2(0.);skin(int(iQ.z*255.+.5));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`,xM=`${rr}${co}${Ad}in float part;
  void main(){vec3 c=lo+iP.xyz*sz;float H=iQ.x*2.55,a=iQ.w*6.283;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;vP=c+vec3(q,position.z*H);float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,.17/(px*.5));vN=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*normal.xy,normal.z);vU=vec2(0.);int m=part<.5?C0:part<1.5?int(iQ.y*255.+.5):int(iQ.z*255.+.5);skin(m);if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`,_M=`${rr}${co}uniform vec4 pal[128];in float mat;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vP=lo+position*sz;vN=normal;vU=vec2(uv.x,1.-uv.y);vC=1.;int m=int(mat+.5);vA=pal[m*2];vE=pal[m*2+1];gl_Position=put(vP,vA.a>1.5&&vA.a<2.5?1.:0.);}`,yM=`${rr}${co}uniform vec3 walls[16];uniform float rise;in vec4 nrm;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vec2 ed=min(position.xy-vec2(-1500.,-1600.),vec2(3300.,1600.)-position.xy);float gr=smoothstep(0.,1.,clamp(rise*1.7-.7*(1.-smoothstep(0.,500.,min(ed.x,ed.y)))-.35*length(position.xy)/3000.,0.,1.));vP=vec3(position.xy,position.z*gr);vN=nrm.xyz;vU=uv;vC=1.;int s=int(nrm.w*127.+.5);vA=s==0||s==17?vec4(.12,.12,.13,0.):vec4(walls[s-1],6.);vE=s==17?vec4(9.,.27,.18,0.):vec4(0.,0.,0.,s==0?0.:.25);gl_Position=put(vP,0.);}`,MM="out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",Wg=`${rr}${Td}uniform sampler2D ma,mb,mc,md,me,mf,mg,mh;uniform float mir;in vec2 v;out vec4 o;
  vec3 P(vec3 t){return pow(t,vec3(2.2));}
  void lay(inout vec3 c,sampler2D m,vec2 p,float w,float vw,bool first){vec2 u=p/w;vec2 e=abs(u)*2.;float q=max(e.x,e.y),k=vw/w,f=first?1.:(1.-smoothstep(.62,.985,q))*smoothstep(3.4,1.5,k);if(f>0.)c=mix(c,P(texture(m,vec2(.5+u.x,.5-u.y)).rgb),f);}
  void main(){vec3 d=cf+cr*v.x*tn.x+cu*v.y*tn.y;vec3 dn=normalize(d);if(mir>0.){d.z=-d.z;dn.z=-dn.z;}vec3 c=sky(max(dn.z,0.));vec3 far=cp+dn*4000.;
    if(mir<=0.){float t=d.z<-1e-5?-cp.z/d.z:1e9;vec2 p=cp.xy+d.xy*t;float l=t*length(d),vw=2.*max(tn.x,tn.y)*ch/max(.35,-cf.z);vec3 g=vec3(0.);
      ${["ma","mb","mc","md","me","mf"].map((i,e)=>`if(${e===0?"vw>1.4e5":e<4?`vw<${(qh[e]*3.5).toExponential(3)}&&vw>${(qh[e]*.02).toExponential(3)}`:`vw<${(qh[e]*3.5).toExponential(3)}`})lay(g,${i},p,${qh[e].toFixed(1)},vw,${e===0});`).join(`
      `)}
      vec2 e=min(p-vec2(-1500.,-1600.),vec2(3300.,1600.)-p);float w=smoothstep(0.,420.,min(e.x,e.y))*smoothstep(3300.,1500.,ch);g*=mix(vec3(.56,.47,.39),vec3(1.),smoothstep(1500.,6500.,ch));
      if(w>0.){vec3 a=texture(mg,vec2((p.x+1500.)/4800.,(1600.-p.y)/3200.)).rgb;a=a*a*6.;e=min(p-vec2(-900.,-400.),vec2(300.,400.)-p);float h=smoothstep(0.,60.,min(e.x,e.y))*smoothstep(1500.,900.,ch);if(h>0.){vec3 b=texture(mh,vec2((p.x+900.)/1200.,(400.-p.y)/800.)).rgb;a=mix(a,b*b*6.,h);}g=mix(g,tone(a*.72),w);}
      g=haze(g,l);if(d.z<-1e-5&&l<6e4+30.*ch){c=mix(g,c,smoothstep(.5,1.,l/(6e4+30.*ch)));far=vec3(p,0.);}
      vec4 q=pic(far,dn);c=mix(c,q.rgb,q.a);}
    o=vec4(c,1.);}`,SM=`${rr}${Td}uniform sampler2D rt;uniform vec2 res;in vec3 vP;out vec4 o;
  float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    #define H(a) fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453)
    return mix(mix(H(i),H(i+vec2(1.,0.)),f.x),mix(H(i+vec2(0.,1.)),H(i+vec2(1.,1.)),f.x),f.y);}
  float w(vec2 p){float t=time;return n1(p*vec2(.55,1.3)+vec2(t*.10,t*.05))*.42+n1(p*vec2(1.5,3.1)+vec2(-t*.2,t*.16))*.26+n1(p*vec2(3.9,6.8)+t*.26)*.17;}
  void main(){if(mode==2){o=vec4(onp(vP).z);return;}vec3 r=vP-cp;float l=length(r);vec3 d=r/l;float a=.115*exp(-l/160.)+.012;float e=.05+l*.0022;vec2 g=vec2(w(vP.xy+vec2(e,0.))-w(vP.xy-vec2(e,0.)),w(vP.xy+vec2(0.,e))-w(vP.xy-vec2(0.,e)))/(2.*e)*a;
    vec3 n=normalize(vec3(-g*1.3,1.));float f=.155+.845*pow(1.-clamp(-dot(d,n),0.,1.),5.);vec2 u=gl_FragCoord.xy/res;float s=clamp(-d.z,.02,1.);u+=vec2(dot(n,cr),dot(n.xy,normalize(cf.xy+1e-6))*1.2)*vec2(.55,.8)*mix(.35,1.,s);
    vec3 c=vec3(0.);for(int i=0;i<7;i++){float k=(float(i)-3.)/3.;c+=textureLod(rt,u+vec2(0.,k*.022),1.1+abs(k)).rgb*(1.-.55*k*k);}c/=5.28;c=mix(c,.6-.4*log(max(1.-(min(c,.985)-.6)/.4,.02)),step(.6,c));
    c=tone(haze(vec3(.004,.006,.010)*.6+c*f*1.25*mix(1.,.0,smoothstep(120.,200.,ch))+mix(vec3(0.),vec3(.006,.008,.014),smoothstep(100.,200.,ch)),l));vec4 q=pic(vP,d);o=vec4(mix(c,q.rgb,q.a),1.);}`;function qg(i,{phone:e,ani:t,stop:n}){let s=new jr,r={glslVersion:pc,toneMapped:!1},a=Te=>({value:Te}),o=new Es(new Uint8Array([0,0,0,255]),1,1);o.needsUpdate=!0;let c={cp:a(new O),cf:a(new O),cr:a(new O),cu:a(new O),tn:a(new tt),ch:a(1),pm:a(0),pg:a(0),od:a(0),pe:a(.05),pl:a(0),time:a(0),mode:a(0),vp:a(new dt),pxa:a(.001),lo:a(new O),sz:a(new O),pal:a(Array.from({length:128},()=>new Xt)),walls:a(Array.from({length:16},()=>new O(.05,.05,.05))),rise:a(1),pa:a(o),dp:a(o),lg:a(null),ts:a(o),tr:a(o),tf:a(o),rt:a(o),res:a(new tt),...Object.fromEntries([..."abcdefgh"].map(Te=>["m"+Te,a(o)]))},l={mir:a(0)},h={mir:a(1)},u=(Te,Ae,ke={})=>{let Xe=new ai,ze=new ft(new Sn(2,2),new cn({...r,depthTest:!1,depthWrite:!1,uniforms:Ae,vertexShader:MM,fragmentShader:Te,...ke}));return ze.frustumCulled=!1,Xe.add(ze),Xe},d=u(Wg,{...c,...l}),f=u(Wg,{...c,...h}),g=new ai,v=[],m=[],p=null,x=!1,M=!1,y=Gg(!1),R=Gg(!0),A=(Te,Ae={})=>[l,h].map(ke=>new cn({...r,defines:ke===l?{...Ae,MAIN:1}:Ae,uniforms:{...c,...ke},vertexShader:Te,fragmentShader:vM,side:An,alphaToCoverage:ke===l})),b=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),T=b?Ki:xi,k=(Te,Ae,ke={})=>new $n(Te,Ae,{type:T,depthBuffer:!1,minFilter:gn,magFilter:gn,generateMipmaps:!1,...ke}),C=k(8,8,{depthBuffer:!0,samples:4}),I=k(8,8,{depthBuffer:!0,generateMipmaps:!0,minFilter:ci}),N=[0,1,2,3].map(()=>k(8,8));c.rt.value=I.texture;let H=(Te,Ae,ke,Xe,ze={})=>{let et=new ft(Te,Ae[0]);et.frustumCulled=!1,et.matrixAutoUpdate=!1,et.visible=!1,g.add(et);let xt={m:et,mats:Ae,x0:ke,x1:Xe,...ze};return v.push(xt),xt},P=()=>new Promise(Te=>setTimeout(Te,0));async function K(Te){let Ae=new DataView(Te.buffer,Te.byteOffset).getUint32(0,!0),ke=JSON.parse(new TextDecoder().decode(Te.subarray(4,4+Ae))),Xe=Te.slice(4+Ae),ze={u1:Uint8Array,u2:Uint16Array,i2:Int16Array},et=ee=>{let[he,Ce,w]=ke.v[ee];return new ze[Ce](Xe.buffer,he,w.reduce((_,B)=>_*B,1))};c.lo.value.set(...ke.lo),c.sz.value.set(...ke.sz),ke.walls.forEach((ee,he)=>c.walls.value[he].set(...ee)),ke.mats.forEach((ee,he)=>{c.pal.value[he*2].set(...dM[ee]||[.02,.02,.02],fM[ee]||0),c.pal.value[he*2+1].set(...pM[ee]||[0,0,0],mM[ee]||0)});let xt=ee=>ke.lo[0]+ee/65535*ke.sz[0],U=new Zn(2,2,2),pt=new Sn(2,2);for(let[ee,he,Ce]of[["box",U,A(Vg.replace("BIAS","0."))],["face",pt,A(Vg.replace("BIAS","1."),{FACE:1})]]){let w=et(ee+"P"),_=et(ee+"H"),B=et(ee+"Q"),ce=et(ee+"M"),Y=w.length/3,ge=$=>Math.max(_[$*3],_[$*3+1],_[$*3+2]),ve=new Map;for(let $=0;$<Y;$++){let V=Math.floor((xt(w[$*3])+340)/25);ve.has(V)||ve.set(V,[]),ve.get(V).push($)}for(let[$,V]of ve){V.sort((rt,_e)=>ge(_e)-ge(rt));let xe=V.length,L=new Uint16Array(xe*4),re=new Uint16Array(xe*4),te=new Int16Array(xe*4),Re=new Uint8Array(xe*4),Se=new Float32Array(xe);V.forEach((rt,_e)=>{for(let Be=0;Be<3;Be++)L[_e*4+Be]=w[rt*3+Be],re[_e*4+Be]=_[rt*3+Be];for(let Be=0;Be<4;Be++)te[_e*4+Be]=B[rt*4+Be],Re[_e*4+Be]=ce[rt*4+Be];Se[_e]=ge(rt)/65535*80});let Ie=new Ka;Ie.index=he.index,Ie.setAttribute("position",he.attributes.position),Ie.setAttribute("normal",he.attributes.normal),Ie.setAttribute("iP",new bi(L,4,!0)),Ie.setAttribute("iH",new bi(re,4,!0)),Ie.setAttribute("iQ",new bi(te,4,!0));let Ke=new bi(Re,4);Ke.gpuType=to,Ie.setAttribute("iM",Ke),Ie.instanceCount=xe,H(Ie,Ce,$*25-340,$*25-315,{r:Se,face:ee==="face"})}await P()}let at=new js(1,10,7),mt=(ee,he,Ce,w)=>{let _=he.length/3,B=new Uint16Array(_*4);for(let Y=0;Y<_;Y++)B.set(he.subarray(Y*3,Y*3+3),Y*4);let ce=new Ka;ce.index=ee.index;for(let Y in ee.attributes)ce.setAttribute(Y,ee.attributes[Y]);return ce.setAttribute("iP",new bi(B,4,!0)),ce.setAttribute("iQ",new bi(new Uint8Array(Ce),4,!0)),ce.instanceCount=_,H(ce,w,-340,660)},Le=A(bM);mt(at,et("orbP"),et("orbR"),Le);{let ee=[],he=[],Ce=[],w=[],_=(ce,Y,ge,ve,$)=>{let V=ee.length/3,xe=10;for(let L=0;L<=xe;L++){let re=L/xe*6.2832,te=Math.cos(re),Re=Math.sin(re);for(let[Se,Ie]of[[ce,ge],[Y,ve]]){ee.push(Ie*te,Ie*Re*.7,Se);let Ke=Math.hypot(te,Re/.7)||1;he.push(te/Ke,Re/.7/Ke,.15),Ce.push($)}L<xe&&w.push(V+L*2,V+L*2+2,V+L*2+1,V+L*2+1,V+L*2+2,V+L*2+3)}};_(0,.48,.1,.15,0),_(.46,.62,.175,.185,1),_(.62,.8,.185,.215,1),_(.8,.855,.215,.09,1),_(.855,.9,.06,.085,2),_(.9,.96,.085,.085,2),_(.96,1,.085,.02,2);let B=new Zt;B.setAttribute("position",new Pt(ee,3)),B.setAttribute("normal",new Pt(he,3)),B.setAttribute("part",new Pt(Ce,1)),B.setIndex(w),mt(B,et("pplP"),et("pplR"),A(xM.replace("C0",ke.mats.indexOf("c0"))))}{let ee=et("mP"),he=et("mU"),Ce=et("mM"),w=ee.length/3,_=new Int8Array(w*4),B=new Uint16Array(w*4),ce=new O,Y=new O,ge=new O,ve=(V,xe)=>xe.set(ee[V*3]/65535*ke.sz[0],ee[V*3+1]/65535*ke.sz[1],ee[V*3+2]/65535*ke.sz[2]);for(let V=0;V<w;V++)B.set(ee.subarray(V*3,V*3+3),V*4);for(let V=0;V<w;V+=3){ve(V,ce),ve(V+1,Y).sub(ce),ve(V+2,ge).sub(ce),Y.cross(ge).normalize();for(let xe=0;xe<3;xe++)_.set([Y.x*127,Y.y*127,Y.z*127,0],(V+xe)*4)}let $=new Zt;$.setAttribute("position",new Dt(B,4,!0)),$.setAttribute("normal",new Dt(_,4,!0)),$.setAttribute("uv",new Dt(he.slice(),2,!0)),$.setAttribute("mat",new Dt(new Uint8Array([...Ce,...new Array((-w&3)>>>0).fill(0)]),1)),$.setDrawRange(0,w),H($,A(_M),-340,660,{max:2600})}{let ee=[],he=[];for(let w of ke.water){let _=w.map(ce=>new tt(...ce)),B=ee.length/3;for(let ce of w)ee.push(ce[0],ce[1],.12);for(let ce of qa.triangulateShape(_,[]))he.push(...ce.map(Y=>Y+B))}let Ce=new Zt;Ce.setAttribute("position",new Pt(ee,3)),Ce.setIndex(he),p=new ft(Ce,new cn({...r,side:An,uniforms:{...c,...l},vertexShader:`${rr}${co}out vec3 vP;void main(){vP=position;gl_Position=put(vP,0.);}`,fragmentShader:SM})),p.frustumCulled=!1,p.visible=!1,g.add(p)}await P();{let ee=et("farP"),he=et("farN"),Ce=et("farH"),[w,_]=ke.far,B=new Map,ce=0;for(let V=0;V<he.length;V++){let xe=w+ee[ce*2]/65535*_,L=w+ee[ce*2+1]/65535*_,re=Math.floor(xe/700)*1e3+Math.floor(L/700);B.has(re)||B.set(re,[]),B.get(re).push([V,ce]),ce+=he[V]}let Y=A(yM),ge=1,ve=()=>(ge=ge*16807%2147483647,ge/2147483647),$=performance.now();for(let V of B.values()){let xe=[],L=[],re=[],te=[],Re=(Bt,hn,ti,Fn,ot,Xn,hi,Tt,jt)=>{xe.push(Bt,hn,ti),L.push(Fn*127,ot*127,Xn*127,hi),re.push(Tt*65535,jt*65535)},Se=(Bt,hn,ti,Fn,ot,Xn,hi)=>{let Tt=Math.hypot(hn[0]-Bt[0],hn[1]-Bt[1]);if(Tt<.3)return;let jt=Math.max(1,Math.ceil(Tt/60)),Ut=(hn[1]-Bt[1])/Tt,en=-(hn[0]-Bt[0])/Tt,_t=Xn%4,un=Xn>>2;for(let ui=0;ui<jt;ui++)for(let pn=ti;pn<Fn;pn+=63){let Bn=ui/jt,In=(ui+1)/jt,Si=Math.min(Fn,pn+63),wi=xe.length/3,Fi=hi*(1-Math.min(1,Tt/jt/64)),Ei=Math.min(.996,Fi+Tt/jt/64),fi=pn===0?.002:.08,S=Math.min(.996,fi+(Si-pn)/64),z=(_t+Math.max(.004,Fi))/4,se=(_t+Ei)/4,Z=Q=>(un+1-Q)/4;for(let[Q,Me,je,Fe]of[[Bn,pn,z,fi],[In,pn,se,fi],[In,Si,se,S],[Bn,Si,z,S]])Re(Bt[0]+(hn[0]-Bt[0])*Q,Bt[1]+(hn[1]-Bt[1])*Q,Me,Ut,en,0,Xn+1,je,Z(Fe));te.push(wi,wi+1,wi+2,wi,wi+2,wi+3)}},Ie=1e9,Ke=-1e9,rt=1e9,_e=-1e9;for(let[Bt,hn]of V){let ti=he[Bt],Fn=Ce[Bt]/100,ot=[],Xn=0,hi=0,Tt=0;for(let en=0;en<ti;en++){let _t=w+ee[(hn+en)*2]/65535*_,un=w+ee[(hn+en)*2+1]/65535*_;ot.push([_t,un]),Xn+=_t/ti,hi+=un/ti}ge=Bt*7919+13,ve(),ve();let jt=Math.floor(ve()*16);for(let en=0;en<ti;en++){let _t=ot[en],un=ot[(en+1)%ti];Tt+=(_t[0]*un[1]-un[0]*_t[1])/2,Se(_t,un,0,Fn,Fn,jt,ve())}Ie=Math.min(Ie,Xn),Ke=Math.max(Ke,Xn),rt=Math.min(rt,hi),_e=Math.max(_e,hi);let Ut=xe.length/3;for(let en of ot)Re(en[0],en[1],Fn,0,0,1,0,0,0);for(let en of ti===4?[[0,1,2],[0,2,3]]:qa.triangulateShape(ot.map(_t=>new tt(..._t)),[]))te.push(...en.map(_t=>_t+Ut));if(Fn>48){let en=Fn+1.2,_t=xe.length/3,un=.8;for(let[ui,pn,Bn]of[[-un,-un,0],[un,-un,0],[un,un,0],[-un,un,0],[0,0,1.3]])Re(Xn+ui,hi+pn,en+Bn,0,0,1,17,0,0);te.push(_t,_t+1,_t+4,_t+1,_t+2,_t+4,_t+2,_t+3,_t+4,_t+3,_t,_t+4)}if(Tt>70)for(let en=0;en<Math.min(5,1+Math.floor(Tt/200));en++){let _t=ot[Math.floor(ve()*ti)],un=.2+ve()*.4,ui=Xn+(_t[0]-Xn)*un,pn=hi+(_t[1]-hi)*un,Bn=1+ve()*2.2,In=1+ve()*1.5,Si=Fn+1+ve()*2.2,wi=[[ui-Bn,pn-In],[ui+Bn,pn-In],[ui+Bn,pn+In],[ui-Bn,pn+In]],Fi=xe.length/3;wi.forEach(Ei=>Re(Ei[0],Ei[1],Si,0,0,1,0,0,0)),te.push(Fi,Fi+1,Fi+2,Fi,Fi+2,Fi+3),wi.forEach((Ei,fi)=>{let S=wi[(fi+1)%4],z=Math.hypot(S[0]-Ei[0],S[1]-Ei[1]),se=(S[1]-Ei[1])/z,Z=-(S[0]-Ei[0])/z,Q=xe.length/3;Re(...Ei,Fn,se,Z,0,0,0,0),Re(...S,Fn,se,Z,0,0,0,0),Re(...S,Si,se,Z,0,0,0,0),Re(...Ei,Si,se,Z,0,0,0,0),te.push(Q,Q+1,Q+2,Q,Q+2,Q+3)})}}let Be=new Zt;Be.setAttribute("position",new Dt(new Float32Array(xe),3)),Be.setAttribute("nrm",new Dt(new Int8Array(L),4,!0)),Be.setAttribute("uv",new Dt(new Uint16Array(re),2,!0)),Be.setIndex(new Dt(new Uint32Array(te),1));let ct=new ft(Be,Y[0]);ct.frustumCulled=!1,ct.visible=!1,ct.matrixAutoUpdate=!1,g.add(ct);let De=(Ie+Ke)/2,Et=(rt+_e)/2;m.push({m:ct,mats:Y,c:[De,Et,20],r:Math.hypot(Ke-Ie,_e-rt)/2+70}),performance.now()-$>24&&(await P(),$=performance.now())}}x=!0}let X=Te=>{let[Ae,ke,Xe]=[205,47,108],ze=document.createElement("canvas");ze.width=Te.width,ze.height=Te.height;let et=ze.getContext("2d",{willReadFrequently:!0});et.drawImage(Te,0,0);let xt=et.getImageData(0,0,ze.width,ze.height).data,U=new Uint8Array(Ae*ke*Xe*4);for(let at=0;at<Xe;at++){let mt=Math.floor(at/9),Le=at%9;for(let ee=0;ee<ke;ee++){let he=((mt*ke+ee)*ze.width+Le*Ae)*4;U.set(xt.subarray(he,he+Ae*4),(at*ke+ee)*Ae*4)}}let pt=new Ua(U,Ae,ke,Xe);pt.minFilter=pt.magFilter=gn,pt.wrapS=pt.wrapT=pt.wrapR=Oi,pt.unpackAlignment=1,pt.needsUpdate=!0,c.lg.value=pt,i.initTexture(pt)},q=()=>new tt,le={t:a(null),d:a(q())},F="vec3 un(vec3 c){return mix(c,.6-.4*log(max(1.-(c-.6)/.4,.0012)),step(.6,c));}",j=u(`precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;${F}void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(max(un(texture(t,u+d*vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)).rgb)-.9,0.),4.);o=vec4(c*.25,1.);}`,le),ne=u("precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){vec2 u=v*.5+.5;vec3 c=texture(t,u).rgb*.1964826;c+=(texture(t,u+d*1.4117647).rgb+texture(t,u-d*1.4117647).rgb)*.2969069;c+=(texture(t,u+d*3.2941176).rgb+texture(t,u-d*3.2941176).rgb)*.0944704;c+=(texture(t,u+d*5.1764706).rgb+texture(t,u-d*5.1764706).rgb)*.0103814;o=vec4(c,1.);}",le),we={t:a(C.texture),b0:a(N[0].texture),b1:a(N[2].texture),bk:a(0),fade:a(1),hero:a(o),hk:a(0),hs:a(new Xt(1,1,0,0)),hd:a(0),as:a(1)},Ne=u(`precision highp float;uniform sampler2D t,b0,b1,hero;uniform float bk,fade,hk,hd,as;uniform vec4 hs;in vec2 v;out vec4 o;${F}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);if(fade>0.){c=texture(t,u).rgb;if(bk>0.){vec3 x=un(c)+(texture(b0,u).rgb*.20+texture(b1,u).rgb*.12)*bk;c=mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}float g=length(v*vec2(.5,.4));c*=1.-.30*smoothstep(.3,.8,g)*bk;c*=fade;}
      vec3 e=pow(c,vec3(1./2.2));
      if(hk>0.){vec2 q=vec2(u.x,1.-u.y);vec3 a=texture(hero,clamp((q-.5)*hs.xy+.5+hs.zw,0.,1.)).rgb;float y=dot(a,vec3(.3,.55,.15));vec3 n=pow(a,vec3(1.+1.5*hd))*mix(vec3(1.),vec3(.40,.52,.86),hd)*(1.-.45*hd);float th=(1.-hk)*1.35,m=smoothstep(th-.35,th,y);e=e*(1.-m)+n*m;}
      o=vec4(e+(h(gl_FragCoord.xy)-.5)/255.,1.);}`,we),G=8,oe=8,ie=.35,be=1,J=Te=>{ie=[.35,.5,.8,1,1.2][Te]||1.2,be=Te>1?1.5:1,Te>2&&(C.samples=2)},ue=(Te,Ae,ke)=>{G=Math.max(8,Te),oe=Math.max(8,Ae),M=ke<1,we.as.value=ke,C.setSize(G,oe),I.setSize(Math.ceil(G/2/be),Math.ceil(oe/2/be)),N[0].setSize(G>>2,oe>>2),N[1].setSize(G>>2,oe>>2),N[2].setSize(G>>4,oe>>4),N[3].setSize(G>>4,oe>>4)},Pe=(Te,Ae,ke,Xe,ze)=>{le.t.value=ke,le.d.value.set(Xe,ze),i.setRenderTarget(Ae),i.render(Te,s)},Ee=(Te,Ae,ke,Xe,ze)=>{let et=Te[3]*rs,xt=Te[4]*rs,U=Math.cos(et),pt=Math.sin(et),at=Math.cos(xt),mt=Math.sin(xt),Le=[U*at,U*mt,pt],ee=[mt,-at,0],he=[-pt*at,-pt*mt,U];c.cp.value.set(Te[0],Te[1],Te[2]),c.cf.value.set(...Le),c.cr.value.set(...ee),c.cu.value.set(...he),c.tn.value.set(Ae,ke),c.ch.value=Te[2],c.vp.value.set(ee[0]/Ae,ee[1]/Ae,ee[2]/Ae,0,he[0]/ke,he[1]/ke,he[2]/ke,0,(ze+Xe)/(ze-Xe)*Le[0],(ze+Xe)/(ze-Xe)*Le[1],(ze+Xe)/(ze-Xe)*Le[2],-2*ze*Xe/(ze-Xe),Le[0],Le[1],Le[2],0)},He=(Te,Ae)=>Te[0]*Ae[0]+Te[1]*Ae[1]+Te[2]*Ae[2],Oe=(Te,Ae,ke,Xe,ze)=>{let et=Te[2]<1700,xt=[c.cf.value.toArray(),c.cr.value.toArray(),c.cu.value.toArray()],U=Math.hypot(1,Ae),pt=Math.hypot(1,ke),at=(ee,he)=>{let Ce=[ee[0]-Te[0],ee[1]-Te[1],ee[2]-(ze?.26-Te[2]:Te[2])],w=He(Ce,xt[0]);return w>-he&&Math.abs(He(Ce,xt[1]))<w*Ae+he*U&&Math.abs(He(Ce,xt[2]))<Math.max(w,0)*ke*(ze?1.6:1)+he*pt*1.4},mt=0;v.forEach(ee=>{let he=Math.hypot(Math.max(ee.x0-Te[0],Te[0]-ee.x1,0),Math.max(Math.abs(Te[1])-60,0),Math.max(0,Te[2]-25)),Ce=x&&et&&he<(ee.max||1700)&&ee.x1>Te[0]-1;if(Ce&&ee.r){let w=Math.max(ie*Math.max(he,1)*Xe,ze?.35:0),_=0,B=ee.r.length;for(;_<B;){let ce=_+B>>1;ee.r[ce]>=w?_=ce+1:B=ce}ee.m.geometry.instanceCount=_,Ce=_>0}ee.m.visible=Ce,ee.m.material=ee.mats[ze?1:0],Ce&&mt++});let Le=c.rise.value>.002;return m.forEach(ee=>{let he=x&&Le&&at(ee.c,ee.r)&&(!ze||ee.c[0]<1500);ee.m.visible=he,ee.m.material=ee.mats[ze?1:0]}),p&&(p.visible=!ze&&x&&Te[2]<3e3),mt},Ve=!1,ut=()=>{let Te=new $n(1500,1e3,{type:T,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Ae=[...Xh,Tc,Cr];Ee(Ae,Sc,wc,.5,9e3),c.mode.value=2,c.pxa.value=2*wc/1e3,c.rise.value=1,Oe(Ae,Sc,wc,0,!1);let ke=i.getClearColor(new it),Xe=i.getClearAlpha();i.setRenderTarget(Te),i.setClearColor(new it(4e3,4e3,4e3),1),i.clear(),i.render(g,s),i.setClearColor(ke,Xe),i.setRenderTarget(null),c.mode.value=0,c.dp.value=Te.texture,c.od.value=b?1:0,Ve=!0},Ze={U:c,out:we,get way(){return M?R:y},get have(){return x},build:K,lightGrid:X,size:ue,level:J,F_:Ec,near:!1,set:(Te,Ae)=>{c[Te].value=Ae},unzip:async Te=>{if(typeof DecompressionStream<"u")try{return new Uint8Array(await new Response(Te.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch{}return Bg(new Uint8Array(await Te.arrayBuffer()))},draw(Te,Ae,ke,Xe){let ze=Ze.way,et=ze.f(Te),xt=ze.at(Te),U=xt[2],pt=M?.5:16/9,at=M?kg:kg*1.5/pt,mt=at*pt,Le=mt*Math.min(1,Ae/pt),ee=at*Math.min(1,pt/Ae),he=Math.min(Sc/Le,wc/ee)**sr(38,Ec,et),Ce=Le*he,w=ee*he,_=Te<=ze.L1+1e-6;Ze.f=et,Ze.pos=xt,c.rise.value=sr(Math.log(3300),Math.log(1500),Math.log(U)),x&&!Ve&&c.lg.value&&ut(),c.pm.value=_?1:.999*sr(56,79,et),c.pg.value=_?1:.999*sr(66,82,et),c.pe.value=1e-4+.06*(1-sr(74,Ec,et)),c.pl.value=Math.max(0,Math.log2(Xe/Sc*Ce/G)),c.time.value=ke,c.pxa.value=2*w/oe;let B=Math.max(.35,U*(U>60?.08:.05)),ce=14e3+4*U;Ee(xt,Ce,w,B,ce),x&&U<200&&et<82&&(c.pxa.value=4*w/oe,Oe(xt,Ce,w,c.pxa.value,!0),i.setRenderTarget(I),i.clear(),i.render(f,s),i.render(g,s),c.pxa.value=2*w/oe),c.res.value.set(G,oe),Oe(xt,Ce,w,c.pxa.value,!1),i.setRenderTarget(C),i.clear(),i.render(d,s),_||i.render(g,s);let ge=(1-sr(58,80,et))*sr(9e3,1500,U);we.bk.value=ge,ge>0&&(Pe(j,N[0],C.texture,1/G,1/oe),Pe(ne,N[1],N[0].texture,4/G,0),Pe(ne,N[0],N[1].texture,0,4/oe),Pe(ne,N[3],N[0].texture,14/G,0),Pe(ne,N[2],N[3].texture,0,14/oe),Pe(ne,N[3],N[2].texture,24/G,0),Pe(ne,N[2],N[3].texture,0,24/oe)),i.setRenderTarget(null),i.render(Ne,s)},show:()=>{i.setRenderTarget(null),i.render(Ne,s)}};return Ze}var Ac=new O;function as(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ac.copy(e),Ac[n]=0,Ac.normalize();let l=.5*a/(a+o),h=1-Ac.angleTo(i)/c;return Math.sign(Ac[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Kh=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new O,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[x+0]=as(v,l,"z","y",r,n),f[x+1]=1-as(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-as(v,l,"z","y",r,n),f[x+1]=1-as(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-as(v,l,"x","z",r,e),f[x+1]=as(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-as(v,l,"x","z",r,e),f[x+1]=1-as(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-as(v,l,"x","y",r,e),f[x+1]=1-as(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=as(v,l,"x","y",r,e),f[x+1]=1-as(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var jh=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Rd=(i,e,t)=>i+(e-i)*t,Jg=(i,e,t)=>{let n=jh((t-i)/(e-i));return n*n*(3-2*n)},li=3,Ir=2.3,Fs=2.25,oa=1.5,ar=.5,or=-.6,wM=.42,Jn=56,ca=10,lo=.2,Cd=i=>{let e=jh(1-i/wM);return .95*e*e},Rc=0,Kg=0;for(let i=0;i<400;i++){let e=Cd((i+.5)/400*li);Rc+=(1-Math.cos(e))*li/400,Kg+=Math.sin(e)*li/400}var Xg=lo-Kg;function jg(i,e){let t=new ai,n=new En(30,1,.05,60),s=ie=>({value:ie});i.shadowMap.enabled=!0,i.shadowMap.type=$r,t.background=new it(328708);let r=new Yr(16769725,560,0,.52,.95,2);r.position.set(-5.6,6.2,10.5),r.target.position.set(-.3,-.1,0),r.castShadow=!0,r.shadow.mapSize.set(e.phone?1024:2048,e.phone?1024:2048),r.shadow.radius=e.phone?5:8,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.camera.near=6,r.shadow.camera.far=22,t.add(r,r.target),t.add(new nc(13621503,5455916,.62)),t.environment=e.env||null,t.environmentIntensity=.16,e.desk.wrapS=e.desk.wrapT=es,e.grain.wrapS=e.grain.wrapT=Ii;let a=new zi({color:16777215,roughness:.5,map:e.desk});a.onBeforeCompile=ie=>{ie.uniforms.grain=s(e.grain),ie.vertexShader=ie.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=position.xy;`),ie.fragmentShader=ie.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vD;uniform sampler2D grain;`).replace("#include <map_fragment>",`vec3 tx=texture2D(map,vD/vec2(7.2,4.8)+vec2(.46,.30)).rgb;float g=texture2D(grain,vD*vec2(.35,2.6)).z;tx*=.86+.28*g;
      vec2 b=abs(vD-vec2(0.,-.02))-vec2(3.13,1.26);float d=length(max(b,0.))+min(max(b.x,b.y),0.);float ao=mix(.28,1.,smoothstep(-.06,.42,d))*mix(.80,1.,smoothstep(0.,1.6,d));diffuseColor.rgb=pow(tx,vec3(1.08))*vec3(.92,.86,.82)*ao;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=.40+.35*(1.-smoothstep(.02,.25,tx.r));")};let o=new ft(new Sn(34,26),a);o.receiveShadow=!0,t.add(o);let c=new zi({color:new it(.03,.019,.014),roughness:.55,bumpMap:e.grain,bumpScale:1.2}),l=new ft(new Kh(li*2+.22,Ir+.2,.055,3,.027),c);l.position.z=.03,l.castShadow=l.receiveShadow=!0,t.add(l);let h=(()=>{let ie=document.createElement("canvas");ie.width=8,ie.height=128;let be=ie.getContext("2d");for(let ue=0;ue<128;ue++){let Pe=ue%6<1?118:196+ue*37%23;be.fillStyle=`rgb(${Pe},${Pe*.95|0},${Pe*.86|0})`,be.fillRect(0,ue,8,1)}let J=new vs(ie);return J.colorSpace=on,J.wrapS=J.wrapT=Ii,J.anisotropy=e.ani,J})(),u=new zi({map:h,roughness:.9}),d=[];{let ie=0,be=Xg;for(let J=0;J<=Jn;J++){d.push([ie,be]);let ue=Cd((J+.5)/Jn*li);ie+=Math.cos(ue)*li/Jn,be+=Math.sin(ue)*li/Jn}}for(let ie of[1,-1]){let be=[],J=[],ue=(Ae,ke,Xe,ze)=>{for(let et of ie>0?[Ae,ke,Xe,Ae,Xe,ze]:[Ae,Xe,ke,Ae,ze,Xe])be.push(et[0]*ie,et[1],et[2]),J.push(et[3]||0,et[2]*5.2)},Ee=-Ir/2,He=Ir/2,Oe=.05;for(let Ae=0;Ae<Jn;Ae++){let[ke,Xe]=d[Ae],[ze,et]=d[Ae+1],xt=Xe-.006,U=et-.006;ue([ke,Ee-Oe*.6,.055],[ze,Ee-Oe*.6,.055],[ze,Ee,U],[ke,Ee,xt]),ue([ze,He+Oe*.6,.055],[ke,He+Oe*.6,.055],[ke,He,xt],[ze,He,U])}let[Ve,ut]=d[Jn];ue([Ve+Oe,Ee-Oe*.6,.055],[Ve+Oe,He+Oe*.6,.055],[Ve,He,ut-.006],[Ve,Ee,ut-.006]);let Ze=new Zt;Ze.setAttribute("position",new Pt(be,3)),Ze.setAttribute("uv",new Pt(J,2)),Ze.computeVertexNormals();let Te=new ft(Ze,u);Te.castShadow=Te.receiveShadow=!0,t.add(Te)}let f=(ie,be)=>{let J=e.phone?300:400,ue=document.createElement("canvas");ue.width=li*J,ue.height=Ir*J;let Pe=ue.getContext("2d"),Ee=(be?li-ar-Fs:ar)*J,He=(Ir/2-or)*J;Pe.fillStyle="#efe9dc",Pe.fillRect(0,0,ue.width,ue.height),Pe.strokeStyle="rgba(60,48,36,.20)",Pe.lineWidth=J*.004,Pe.strokeRect(Ee-J*.012,He-oa*J-J*.012,Fs*J+J*.024,oa*J+J*.024),Pe.fillStyle="#2b241c",Pe.font=`400 ${J*.125}px "Cormorant Garamond",Georgia,serif`,Pe.textBaseline="alphabetic",Pe.fillText(ie.t,Ee,He+J*.185),Pe.fillStyle="#74685a",Pe.font=`400 ${J*.062}px Inter,Arial,sans-serif`,Pe.fillText(`${ie.p}, ${ie.d.split(" ").slice(-1)[0]}`,Ee,He+J*.31);let Oe=new vs(ue);return Oe.colorSpace=on,Oe.anisotropy=e.ani,Oe.flipY=!1,Oe},g=s(0),v=(ie,be,J)=>{let ue={pht:s(e.photos[ie]),raw:s(0),thru:g},Pe=new zi({side:J,roughness:.8,map:f(e.notes[ie],be)});return(ie===0||ie===3)&&(ue.thru=s(0)),Pe.customProgramCacheKey=()=>"page"+be,Pe.onBeforeCompile=Ee=>{Object.assign(Ee.uniforms,ue),Ee.uniforms.grain=s(e.grain),Ee.vertexShader=Ee.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 sy;varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=sy;`),Ee.fragmentShader=Ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS;uniform sampler2D pht,grain;uniform float raw,thru;`).replace("#include <map_fragment>",`vec2 pq=vec2(${be?`${li.toFixed(1)}-vS.x`:"vS.x"},vS.y);diffuseColor.rgb=texture2D(map,vec2(pq.x/${li.toFixed(1)},.5-pq.y/${Ir.toFixed(2)})).rgb*(.965+.07*texture2D(grain,pq*1.7).z);
          vec2 fq=(pq-vec2(${(be?li-ar-Fs:ar).toFixed(3)},${or.toFixed(3)}))/vec2(${Fs.toFixed(3)},${oa.toFixed(3)});fq.y=1.-fq.y;vec2 fd=min(fq,1.-fq)/max(fwidth(fq),vec2(1e-6));float fi=clamp(min(fd.x,fd.y)+.5,0.,1.);vec3 ph=texture2D(pht,fq).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,pow(ph,vec3(2.2)),fi);diffuseColor.rgb*=mix(.42,1.,smoothstep(0.,.46,vS.x));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.88,.46,fi);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.34,.25,.16)*thru;").replace("#include <dithering_fragment>","gl_FragColor.rgb=mix(gl_FragColor.rgb,ph,raw*fi);")},Pe.userData.u=ue,Pe},m=ie=>{let be=(Jn+1)*(ca+1),J=new Zt,ue=new Float32Array(be*3),Pe=new Float32Array(be*2),Ee=[];for(let Ve=0;Ve<=ca;Ve++)for(let ut=0;ut<=Jn;ut++){let Ze=Ve*(Jn+1)+ut;Pe[Ze*2]=ut/Jn*li,Pe[Ze*2+1]=(Ve/ca-.5)*Ir,ut<Jn&&Ve<ca&&Ee.push(Ze,Ze+1,Ze+Jn+2,Ze,Ze+Jn+2,Ze+Jn+1)}J.setAttribute("position",new Dt(ue,3)),J.setAttribute("sy",new Dt(Pe,2)),J.setAttribute("uv",new Dt(Pe,2)),J.setIndex(Ee);let He=-1;return{g:J,bend:Ve=>{if(Ve===He)return;He=Ve;let ut=.3,Ze=.1;for(let Te=0;Te<=ca;Te++){let Ae=0,ke=Xg+ie,Xe=1-Te/ca;for(let ze=0;ze<=Jn;ze++){let et=(Te*(Jn+1)+ze)*3;ue[et]=Ae,ue[et+1]=(Te/ca-.5)*Ir,ue[et+2]=ke;let xt=(ze+.5)/Jn,U=jh(Ve*(1+ut+Ze)-ut*(1-xt)-Ze*(1-Xe)),pt=U*U*(3-2*U),at=Cd(xt*li),mt=Rd(at,Math.PI-at,pt);Ae+=Math.cos(mt)*li/Jn,ke+=Math.sin(mt)*li/Jn}}J.attributes.position.needsUpdate=!0,J.computeVertexNormals(),J.computeBoundingSphere()}}},p=(ie,be)=>{let J=new ft(ie,be);return J.castShadow=J.receiveShadow=!0,t.add(J),J},x=m(0),M=m(0),y=m(.0045);x.bend(0),M.bend(1),y.bend(0);let R=v(0,!0,Nn),A=v(1,!1,Vn),b=v(2,!0,Nn),T=v(3,!1,Vn);p(x.g,T),p(M.g,R),p(y.g,A),p(y.g,b).castShadow=!1;let k=null,C=(ie,be,J)=>{let ue=new oi().setFromObject(ie),Pe=ue.getCenter(new O),Ee=ue.getSize(new O),He=1.72/Ee.x,Oe=new Qt,Ve=new Qt;Ve.add(ie),ie.position.set(-Pe.x,-ue.max.y,-Pe.z),Oe.add(Ve),Ve.rotation.x=-Math.PI/2,Oe.scale.setScalar(He),k={h:Oe,iC:be,uR:J},ie.traverse(ut=>{ut.isMesh&&(ut.castShadow=!ut.material.transparent,ut.receiveShadow=!1)}),t.add(Oe),X(I)},I=1.7,N={w:10,x:0,y:0,tilt:.5},H=2,P=30*Math.PI/180,K=li/2,X=ie=>{I=ie;let be=ie<1;H=Fs/1.1*Math.min(1,ie/1.5),N=be?{w:Math.max(4.7,7.2*ie),x:.98,y:.42,tilt:.4}:{w:Math.max(9.2,5.9*ie),x:-1.42*jh((ie-1)/.6),y:-.62,tilt:.56},n.aspect=ie,k&&(k.h.position.set(...be?[1.45,2.95,.02]:[-4.72,.92,.02]),k.h.rotation.z=be?-.1:.24,k.h.updateMatrixWorld(!0))},q=ar+Fs/2-Rc,le=or+oa/2,F=(ie,be=lo)=>{let J=H*Math.exp(ie*Math.log(N.w/H)),ue=Math.max(0,(J-H)/(N.w-H))**1.7,Pe=N.tilt*Jg(.1,1,ie),Ee=Rd(q,N.x,ue),He=Rd(le,N.y,ue),Oe=J/(2*Math.tan(P/2)*I);n.fov=30,n.position.set(Ee,He-Math.sin(Pe)*Oe,be+Math.cos(Pe)*Oe),n.up.set(0,1,0),n.lookAt(Ee,He,be),n.near=Math.max(.02,Oe*.2),n.far=Oe+26,n.updateProjectionMatrix(),n.updateMatrixWorld()},j=0,ne=(ie,be,J)=>{j=be,y.bend(be),F(ie,be>.5?lo:lo+.0045);let ue=1-Jg(0,.42,ie);if(A.userData.u.raw.value=be<.5?ue:0,T.userData.u.raw.value=be>.5?ue:0,g.value=4*be*(1-be),k&&(k.h.visible=J,J)){let Pe=k.h.children[0].children[0];k.iC.value.copy(Pe.matrixWorld).invert(),k.uR.value.setFromMatrix4(new dt().extractRotation(Pe.matrixWorld))}i.render(t,n)},we=new O,Ne=(ie,be,J,ue)=>(we.set(ie,be,lo).project(n),[(we.x+1)/2*J,(1-we.y)/2*ue]),G=(ie,be,J)=>{let ue=ie?-(ar+Fs-Rc):ar-Rc,Pe=[[ue,or],[ue+Fs,or],[ue,or+oa],[ue+Fs,or+oa]].map(([ut,Ze])=>Ne(ut,Ze,be,J)),Ee=Pe.map(ut=>ut[0]),He=Pe.map(ut=>ut[1]),Oe=Math.min(...Ee),Ve=Math.min(...He);return{x:Oe,y:Ve,w:Math.max(...Ee)-Oe,h:Math.max(...He)-Ve}},oe=(ie,be,J,ue)=>{we.set(ie,be,.5).unproject(n).sub(n.position);let Pe=(lo-n.position.z)/we.z,Ee=n.position.x+we.x*Pe,He=n.position.y+we.y*Pe,Oe=Math.abs(Ee)+Rc,Ve=Ee<0;return Pe<0||Oe<ar||Oe>ar+Fs||He<or||He>or+oa||j>.02&&j<.98?null:{n:Ve?j>.5?2:0:j>.5?3:1,rect:()=>G(Ve,J,ue)}};return X(I),{sc:t,cam:n,draw:ne,size:X,hit:oe,place:C,at:G,get zr(){return Math.log(N.w/H)}}}var os=[{n:"x100v",t:"Fujifilm X100V",s:"X100V",p:"Fixed 23mm f/2 lens, small enough to take everywhere.",f:"Taiwan/DSCF4224"},{n:"r6",t:"Canon EOS R6 Mark III",s:"EOS R6 Mark III",p:"Full frame, 32.5 megapixels. It took most of the Japan and Hong Kong trip.",f:"Japan/_U5A6285"},{n:"pocket3",t:"DJI Osmo Pocket 3",s:"Osmo Pocket 3",p:"A 1-inch sensor on a gimbal, for video on the move."},{n:"ef70300",t:"Canon EF 70-300mm f/4-5.6L IS USM",s:"EF 70-300mm L",p:"The long lens, for whatever is too far to walk to."},{n:"tamron",t:"Tamron SP 24-70mm f/2.8 Di VC USD G2",s:"Tamron 24-70mm G2",p:"Wide to portrait at f/2.8. It took most of the Japan and Hong Kong trip, on the R6.",f:"Hong Kong/_U5A9674"},{n:"duo",t:"iPhone Duo",s:"iPhone Duo",p:"For the pictures between the pictures.",f:"Hong Kong/IMG_4973"}],EM=8;function Yg(i){let e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,new DataView(i).getUint32(0,!0)))),t=4+new DataView(i).getUint32(0,!0),n=(s,r,a)=>(t+r)%s.BYTES_PER_ELEMENT?new s(i.slice(t+r,t+r+a*s.BYTES_PER_ELEMENT)):new s(i,t+r,a);return e.items=e.items.map(s=>{let r=n(Int16Array,s.p,s.nv*4),a=new Float32Array(s.nv*3),o=[0,1,2].map(h=>(s.lo[h]+s.hi[h])/2),c=[0,1,2].map(h=>(s.hi[h]-s.lo[h])/65534);for(let h=0;h<s.nv;h++)for(let u=0;u<3;u++)a[h*3+u]=o[u]+r[h*4+u]*c[u];let l=new Zt;if(l.setAttribute("position",new Dt(a,3)),l.setAttribute("normal",new Dt(n(Int8Array,s.o,s.nv*4),4,!0)),l.setIndex(new Dt(s.nv>65535?n(Uint32Array,s.i,s.ni):n(Uint16Array,s.i,s.ni),1)),s.c!==void 0){let h=n(Uint8Array,s.c,s.nv*4),u=new Uint8Array(s.nv*4),d=new Float32Array(s.nv);for(let f=0;f<s.nv;f++)u.set([h[f*4],h[f*4+1],h[f*4+2],255],f*4),d[f]=h[f*4+3];l.setAttribute("lit",new Dt(u,4,!0)),l.setAttribute("mi",new Dt(d,1))}if(s.u!==void 0){let h=n(Float32Array,s.u,s.nv*5),u=new Float32Array(s.nv*2),d=new Float32Array(s.nv*3);for(let f=0;f<s.nv;f++)u.set([h[f*5],h[f*5+1]],f*2),d.set([h[f*5+2],h[f*5+3],h[f*5+4]],f*3);l.setAttribute("wood",new Dt(u,2)),l.setAttribute("lm",new Dt(d,3))}return l.computeBoundingBox(),l.computeBoundingSphere(),{n:s.n,g:l}}),e}function TM(i){let e=new ai,t=(r,a,o,c,l,h,u,d)=>{let f=new ft(new Zn(r,a,o),new Ln({color:new it(...u).multiplyScalar(d)}));f.position.set(c,l,h),e.add(f)};e.background=new it(.012,.012,.014),t(6,.1,.22,0,1.5,1,[1,.74,.48],17),t(6,.5,.1,0,2.3,2.6,[1,.8,.58],1.6),t(3.2,2,.1,4.2,.6,3.4,[.72,.84,1],2.2),t(1,2.4,.1,-4.4,.3,2,[1,.86,.7],.9),t(12,.1,12,0,-2.2,0,[.5,.36,.24],.1);let n=new Ar(i),s=n.fromScene(e,.012).texture;return n.dispose(),s}function $g(i,e,t){let n=v=>({value:v}),s=new Qt,r=TM(i),a=e.mats.length,o=new Float32Array(a*8);e.mats.forEach((v,m)=>{o.set([...v.c,v.r],m*4),o.set([v.m,v.b,v.k,0],(a+m)*4)});let c=new Es(o,a,2,Gi,Li);c.needsUpdate=!0,t.grain.wrapS=t.grain.wrapT=Ii;let l=(v,m=0)=>{let p=new zi({envMap:r,envMapIntensity:1});return p.userData.hv=v,p.customProgramCacheKey=()=>"gear",p.onBeforeCompile=x=>{Object.assign(x.uniforms,{mt:n(c),grain:n(t.grain),hv:v,mn:n(m)}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 lit;attribute float mi;varying vec3 vLt,vO,vNo;flat varying float vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLt=lit.rgb;vM=mi;vO=position;vNo=normal;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLt,vO,vNo;flat varying float vM;uniform sampler2D mt,grain;uniform float hv,mn;vec4 A_,B_;vec3 li_;`).replace("#include <map_fragment>",`A_=texelFetch(mt,ivec2(int(vM+.5),0),0);B_=texelFetch(mt,ivec2(int(vM+.5),1),0);li_=max(vLt*vLt*${EM.toFixed(1)},mn*vec3(1.,.86,.70));diffuseColor.rgb=A_.rgb;if(B_.z>1.5&&B_.z<2.5)diffuseColor.rgb*=.55+.9*smoothstep(-.5,.5,sin(vO.y*700.));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=A_.a;").replace("#include <metalnessmap_fragment>","float metalnessFactor=B_.x;").replace("#include <normal_fragment_maps>","if(abs(B_.y)>.001){vec3 a=abs(vNo);vec2 q=a.z>a.x&&a.z>a.y?vO.xy:a.x>a.y?vO.zy:vO.xz;float le=step(B_.y,0.);vec3 g=texture2D(grain,q*mix(9.,5.2,le)).xyz-.5;vec2 e=le>.5?g.xy:vec2(g.z,-g.z);vec3 T=normalize(dFdx(vViewPosition)),B=cross(normal,T);normal=normalize(normal+(T*e.x+B*e.y)*abs(B_.y)*mix(3.,5.,le));}").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
irradiance=vec3(0.);iblIrradiance=vec3(0.);float oc_=clamp(dot(li_,vec3(.33))*1.5+.05,0.,1.);if(B_.z>.5&&B_.z<1.5){float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.5);radiance*=mix(vec3(.9,.55,1.25),vec3(.5,1.2,.8),f)*1.3;oc_=max(oc_,.5);}radiance*=oc_;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=li_*diffuseColor.rgb*(1.-.85*B_.x)*(1.+.22*hv);")},p},h={};for(let v of e.items)if(v.n!=="shelf"){let m=new ft(v.g,l(n(0)));m.name=v.n,h[v.n]=m,s.add(m)}t.desk.wrapS=t.desk.wrapT=es;let u=e.items.find(v=>v.n==="shelf"),d=new ft(u.g,new cn({uniforms:{map:n(t.desk),lm:n(t.light)},vertexShader:"attribute vec2 wood;attribute vec3 lm;varying vec2 u;varying vec3 l;void main(){u=wood;l=lm;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map,lm;varying vec2 u;varying vec3 l;void main(){vec3 v=texture2D(lm,l.xy).rgb;vec3 c=texture2D(map,u*vec2(.6,.9)).rgb*vec3(1.25,1.2,1.15)*v*v*v*8.;if(l.z>.5)c=vec3(2.6,1.95,1.2);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.name="shelf",s.add(d);{let{a:v,b:m}=e.screen,p=Math.hypot(m[0]-v[0],m[2]-v[2]),x=m[1]-v[1],M=new ft(new Sn(p*.97,x*.985),new cn({uniforms:{map:n(t.screen),k:n(p*.97/(x*.985))},vertexShader:"varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",toneMapped:!1,fragmentShader:`uniform sampler2D map;uniform float k;varying vec2 v;void main(){vec2 u=v;vec2 z=vec2(textureSize(map,0));float a=z.x/z.y;u=a>k?vec2(.5+(v.x-.5)*k/a,v.y):vec2(v.x,.5+(v.y-.5)*a/k);vec2 d=abs(v-.5)*vec2(k,1.);float r=.045,e=length(max(d-vec2(k*.5-r,.5-r),0.))-r;if(e>0.)discard;gl_FragColor=vec4(texture2D(map,u).rgb*.82,1.);
#include <colorspace_fragment>
}`}));M.position.set((v[0]+m[0])/2,(v[1]+m[1])/2,(v[2]+m[2])/2),M.rotation.y=Math.atan2(v[2]-m[2],m[0]-v[0]),M.translateZ(.0022),s.add(M)}let f=new Qt;{s.add(f);let v=document.createElement("canvas"),m=1024;v.width=m*2,v.height=384;let p=v.getContext("2d");p.clearRect(0,0,v.width,v.height),p.fillStyle="#EBDCC2",p.textAlign="center",p.textBaseline="middle",p.font="500 76px Inter,Arial,sans-serif",os.forEach((R,A)=>p.fillText(R.s,m*(A%2)+m/2,128*(A>>1)+66));let x=new vs(v);x.colorSpace=on,x.anisotropy=t.ani;let M=new Ln({map:x,transparent:!0,depthWrite:!1,color:new it(.62,.62,.62)}),y=[-.9,-.02,.88];os.forEach((R,A)=>{let b=new Sn(.6,.075),T=b.attributes.uv,k=A%2/2,C=1-((A>>1)+1)/3;for(let N=0;N<4;N++)T.setXY(N,k+T.getX(N)/2,C+T.getY(N)/3);let I=new ft(b,M);I.position.set(y[A%3],A<3?-.0225:-.9415,.4835),f.add(I)})}let g=Object.fromEntries(Object.entries(h).map(([v,m])=>{let p=m.geometry.boundingBox;return[v,{c:p.getCenter(new O),s:p.getSize(new O)}]}));return{G:s,plates:f,items:h,wood:d,centre:g,env:r,mat:l}}var ho=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Yh=(i,e,t)=>i+(e-i)*t,$h=i=>({value:i}),la=["Japan/DSC_0516","China/IMG_6010","Taiwan/DSCF4224","Japan/_U5A6285","Hong Kong/_U5A9674","China/_U5A0134"],Qg=[1,4,7,5,6,9],Zh=["Hong Kong/_U5A9384","Hong Kong/_U5A9619","Hong Kong/_U5A9674","Hong Kong/_U5A9924","China/_U5A0085","China/_U5A0134","Japan/_U5A5558","Japan/_U5A5671","Japan/_U5A6191","Japan/_U5A6285","Japan/_U5A6414","Japan/IMG_0544 2","Japan/_U5A6727","Korea/IMG_6327"],Zg=["Hong Kong/_U5A9817","Japan/_U5A6006","China/_U5A0201","Japan/_U5A6111","Hong Kong/_U5A9879","Japan/_U5A5846","Japan/_U5A6449"],AM=[["Japan",35.6,137.6],["Korea",33.4,126.5],["China",30.6,117.5],["Taiwan",23.8,121],["Hong Kong",22.3,114.2],["Brunei",4.9,114.9],["Singapore",1.35,103.8],["Malaysia",4.2,102]];function e0(i){let{scene:e,ready:t,src:n,image:s,tex:r,note:a,title:o,LIB:c,calm:l}=i,{parts:h,U:u,room:d}=t,f=[],g=[],v=(C,I,N)=>new O(C,I,N),m=C=>c.filter(I=>I.c===C).length,p=C=>{let I=c.find(N=>N.f===C);return I?I.w/I.h:1.5},x=(C,I,N,H,P=0)=>{let K=i.tan(),X=i.asp(),q=X<1,le=Math.max(N/(2*K*X)*(q?1.1:1),H/(2*K)*(q?1.9:1.62)),F=I.clone().normalize();return{p:C.clone().addScaledVector(F,le),yaw:Math.atan2(F.x,F.z),pit:Math.asin(ho(-F.y,-1,1))-Math.atan(K*(q?.24:.16))+P}},M=(C={})=>new cn({side:C.side||Vn,uniforms:{...u,map:$h(C.map||null),tint:$h(new it(...C.tint||[1,1,1])),hv:$h(0),wa:$h(new O(...C.warm||[.2,.15,.1]))},defines:{...C.map&&{MAP:1},GL:(C.gloss||0).toFixed(2)},vertexShader:`varying vec3 vP,vN;varying vec2 vU;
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
}`});h.brass.material=M({tint:[.62,.45,.23],gloss:2.6,warm:[.3,.23,.16]});let y=(C,I,N,H,P,K,X=0)=>{let q=new ft(new Zn(C,I,N));return q.position.set(H,P,K),q.rotation.y=X,q.updateMatrixWorld(!0),q},R=(()=>{let P=new Qt;P.position.set(-1,.79,-4.88),P.rotation.y=.1,e.add(P),P.updateMatrixWorld(!0);let K=Zh.length+2,X=K/2-1,q=i.phone?1e3:1400,le=Array(K).fill(null),F=Array(K).fill(null),j=ee=>{let he=ee.geometry.attributes,Ce={};for(let w=0;w<he.position.count;w++)Ce[`${Math.round(he.uv.getX(w))}${Math.round(he.uv.getY(w))}`]=[he.uv1.getX(w),he.uv1.getY(w)];return(w,_)=>{let B=.025+.95*w,ce=.025+.95*_;return[0,1].map(Y=>Yh(Yh(Ce["00"][Y],Ce[10][Y],B),Yh(Ce["01"][Y],Ce[11][Y],B),ce))}},ne=j(h.pagel),we=j(h.pager);h.pagel.visible=h.pager.visible=!1;let Ne=(ee,he)=>{let Ce=document.createElement("canvas"),w=Ce.width=q,_=Ce.height=Math.round(q*.5/.66),B=Ce.getContext("2d"),ce=ee%2===0;if(B.fillStyle="#efe9dc",B.fillRect(0,0,w,_),B.textBaseline="alphabetic",he){let ve=Zh[ee-1],$=a(ve),V=he.width/he.height,xe=V>1?Math.min(_*.72,w*.84/V):_*.84,L=xe*V,re,te,Re=(Se,Ie,Ke)=>{B.textAlign="left",B.fillStyle=B.strokeStyle="#120b05",B.lineWidth=w*.0011,B.font=`400 ${w*.04}px "Cormorant Garamond",Georgia,serif`;let rt=$.t.split(" "),_e="",Be=Ie;for(let ct of rt)_e&&B.measureText(_e+" "+ct).width>Ke?(B.strokeText(_e,Se,Be),B.fillText(_e,Se,Be),Be+=w*.042,_e=ct):_e=_e?_e+" "+ct:ct;B.strokeText(_e,Se,Be),B.fillText(_e,Se,Be),B.fillStyle="#33291f",B.font=`400 ${w*.019}px Inter,Arial,sans-serif`,B.fillText($.p.split(", ").slice(-2).join(", "),Se,Be+w*.034),B.fillText($.d,Se,Be+w*.062)};if(V>1)re=(w-L)/2,te=_*.085,B.drawImage(he,re,te,L,xe),Re(re,te+xe+_*.085,L);else{re=ce?w*.09:w*.91-L,te=_*.08,B.drawImage(he,re,te,L,xe);let Se=ce?re+L+w*.045:w*.09;Re(Se,_*.7,ce?w*.92-Se:re-w*.04-Se)}B.strokeStyle="rgba(60,48,36,.25)",B.lineWidth=w*.0015,B.strokeRect(re,te,L,xe)}else{B.textAlign="center",B.fillStyle=B.strokeStyle="#120b05",B.lineWidth=w*.0011;let ve=ee?["The rest is in the archive.","More to come."]:["Winter, on the road","Hong Kong, Shenzhen, Kansai, Jeju. November to December 2026"];B.font=`400 ${w*(ee?.05:.072)}px "Cormorant Garamond",Georgia,serif`,B.strokeText(ve[0],w/2,_*.48),B.fillText(ve[0],w/2,_*.48),B.fillStyle="#33291f",B.font=`400 ${w*.021}px Inter,Arial,sans-serif`,B.fillText(ve[1],w/2,_*.57)}let Y=B.createLinearGradient(ce?w:0,0,ce?w*.8:w*.2,0);Y.addColorStop(0,"rgba(24,16,10,.62)"),Y.addColorStop(.18,"rgba(24,16,10,.30)"),Y.addColorStop(.5,"rgba(24,16,10,.08)"),Y.addColorStop(1,"rgba(24,16,10,0)"),B.fillStyle=Y,B.fillRect(0,0,w,_);let ge=new vs(Ce);return ge.flipY=!1,ge.colorSpace=on,ge.anisotropy=i.ani,i.R.initTexture(ge),ge},G=ee=>ee<0||ee>=K?Promise.resolve(null):F[ee]||(F[ee]=(ee===0||ee===K-1?Promise.resolve(null):s(n(Zh[ee-1],960))).then(async he=>(await l(),le[ee]=Ne(ee,he),he&&he.close&&he.close(),xt(),le[ee])).catch(()=>{F[ee]=null})),oe=ee=>{let he=d({map:ie,tint:[.86,.84,.8],page:!0});return he.side=ee,he},ie=(()=>{let ee=document.createElement("canvas");ee.width=ee.height=4;let he=ee.getContext("2d");he.fillStyle="#efe9dc",he.fillRect(0,0,4,4);let Ce=new vs(ee);return Ce.colorSpace=on,Ce})(),be=ee=>ee<.26?.27*Math.cos(Math.PI*ee/.26):0,J=ee=>{let Ce=new Zt,w=new Float32Array(315*3),_=new Float32Array(315*2),B=new Float32Array(315*2),ce=[];for(let ve=0;ve<=6;ve++)for(let $=0;$<=44;$++){let V=ve*45+$;_[V*2]=$/44,_[V*2+1]=1-ve/6,$<44&&ve<6&&ce.push(V,V+1,V+44+2,V,V+44+2,V+44+1)}Ce.setAttribute("position",new Dt(w,3)),Ce.setAttribute("uv",new Dt(_,2)),Ce.setAttribute("uv1",new Dt(B,2)),Ce.setIndex(ce);let Y=-1;return{q:Ce,bend:ve=>{if(ve===Y)return;let $=ve>.5;Y=ve;let V=.3,xe=.1,L=Math.cos,re=Math.sin;for(let te=0;te<=6;te++){let Re=0,Se=.0425+ee,Ie=1-te/6;for(let Ke=0;Ke<=44;Ke++){let rt=te*45+Ke,_e=(Ke+.5)/44;w[rt*3]=Re,w[rt*3+1]=Se,w[rt*3+2]=(.5-te/6)*.5;let Be=ho(Math.abs(Re)/.66),ct=$?ne(1-Be,te/6):we(Be,te/6);B[rt*2]=ct[0],B[rt*2+1]=ct[1];let De=ho(ve*(1+V+xe)-V*(1-_e)-xe*(1-Ie)),Et=De*De*(3-2*De),Bt=be(_e*.66),hn=Yh(Bt,Math.PI-Bt,Et);Re+=L(hn)*.66/44,Se+=re(hn)*.66/44}}Ce.attributes.position.needsUpdate=Ce.attributes.uv1.needsUpdate=!0,Ce.computeVertexNormals(),Ce.computeBoundingSphere(),Ce.computeBoundingBox()}}},ue=J(0),Pe=J(0),Ee=J(.0012),He={r:oe(Vn),l:oe(Nn),a:oe(Vn),b:oe(Nn)},Oe=(ee,he)=>{let Ce=new ft(ee.q,he);return P.add(Ce),Ce},Ve=Oe(ue,He.r),ut=Oe(Pe,He.l),Ze=Oe(Ee,He.a),Te=Oe(Ee,He.b);He.l.uniforms.fl.value=He.b.uniforms.fl.value=1,ue.bend(0),Pe.bend(1),Ze.visible=Te.visible=!1;{let ee=[],he=[],Ce=[],w=d({tint:[.46,.43,.38]});w.side=An;for(let B of[ue,Pe]){let ce=B.q.attributes.position,Y=B.q.attributes.uv1;for(let ge of[0,6])for(let ve=0;ve<44;ve++){let $=ge*45+ve,V=[[$,0],[$+1,0],[$+1,1],[$,0],[$+1,1],[$,1]];for(let[xe,L]of V)ee.push(ce.getX(xe),L?.036:ce.getY(xe),ce.getZ(xe)),he.push(0,.4,ge?-1:1),Ce.push(Y.getX(xe),Y.getY(xe))}}let _=new Zt;_.setAttribute("position",new Pt(ee,3)),_.setAttribute("normal",new Pt(he,3)),_.setAttribute("uv",new Pt(new Float32Array(ee.length/3*2),2)),_.setAttribute("uv1",new Pt(Ce,2)),P.add(new ft(_,w))}let Ae=0,ke=0,Xe=null,ze=0,et=(ee,he)=>{ee.uniforms.map.value=le[he]||ie},xt=()=>{let ee=ze?ze>0?Ae:Ae-1:Ae;et(He.l,2*ee),ze?(et(He.a,2*ee+1),et(He.b,2*ee+2),et(He.r,2*ee+3)):et(He.r,2*ee+1)},U=()=>{for(let ee of[2*Ae,2*Ae+1,2*Ae+2,2*Ae+3,2*Ae-1,2*Ae-2])G(ee)},pt=ee=>ze||(ee>0?Ae>=X:Ae<=0)?!1:(ze=ee,ke=ee>0?0:1,Ze.visible=Te.visible=!0,Ee.bend(ke),xt(),U(),!0),at={g:P,near:U,get sp(){return Ae},last:X,get busy(){return!!ze},get t(){return ke},on:null,flip(ee){return ze?(Xe=Xe===null?null:Xe,!1):pt(ee)?(Xe=ee>0?1:0,!0):!1},drag(ee){!ze&&(Math.abs(ee)<.02||!pt(ee<0?1:-1))||(Xe=null,ke=ho((ze>0?0:1)-ee))},drop(ee){ze&&(Xe=Math.abs(ee)>6e-4?ee<0?1:0:ke>.5?1:0)},caps:()=>[2*Ae-1,2*Ae].map(ee=>Zh[ee]).filter(Boolean)};g.push(ee=>{if(!ze)return;Xe!==null&&(ke=ho(ke+(Xe?1:-1)*ee/950));let he=Xe===null?ke:ke*ke*(3-2*ke);Ee.bend(at.drag_?ke:he),Xe!==null&&ke===Xe&&(Ae+=ze>0?ke:ke-1,ze=0,Xe=null,Ze.visible=Te.visible=!1,xt(),U(),at.on&&at.on())});let mt=v(-1,.84,-4.88),Le=y(1.4,.1,.58,-1,.83,-4.88,.1);return f.push({id:"album",name:"Photo album",dot:v(-1,.93,-4.88),hit:[Le],pose:()=>x(mt,v(.05,1,i.asp()<1?.55:.8),1.42,i.asp()<1?.5:.56),enter:()=>{U(),i.lamp(!0)},tap:ee=>{let he=P.worldToLocal(ee.point.clone()).x;at.flip(he>0?1:-1)||he>0&&Ae>=X&&at.flip(-1)},card:()=>{let ee=at.caps();return{t:Ae?ee.map(o).join("  /  ")||"The end":"Winter, on the road",p:`Pages ${Ae*2+1} and ${Ae*2+2} of ${K}. ${i.phone?"Swipe or tap a page to turn it.":"Drag or click a page to turn it."}`,b:[["Previous page",()=>at.flip(-1),Ae===0],["Next page",()=>at.flip(1),Ae===X],...ee.map(he=>[`Open \u201C${o(he)}\u201D`,()=>i.open(he,p(he),()=>null),!1,!0])]}},album:at}),G(0),G(1),G(2),G(3),at})();{let K=i.deck,X=()=>{let le=K.now;return i.asp()<1?le.w/le.h:1.5},q=()=>{let le=X(),F=Math.min(5.625,3.75*le),j=Math.min(3.75,5.625/le);return Math.max(.4,j/(6.33*2*(i.asp()<1?.5:.6)),F/(6.33*2*i.asp()*.95))};f.push({id:"bench",name:"Sit on the bench",dot:v(0,.62,-9.15),hit:[y(2.24,.56,.68,0,.29,-9.15)],deck:K,lens:q,enter:()=>K.begin(),pose:()=>({p:v(0,1.22,-9.15),yaw:0,pit:Math.atan((2.55-1.22)/6.33)-Math.atan((i.asp()<1?.22:.2)*Math.min(.75,q()))}),card:()=>{let le=K.now,F=a(le.f);return{t:F?F.t:o(le.f),p:`${F?`${F.p}. ${F.d}. `:o(le.f)===le.c?"":`${le.c}. `}${K.at+1} of ${K.list.length}`,end:"Stand up",b:[["Previous photo",()=>K.step(-1)],["Next photo",()=>K.step(1)],[`Go to ${K.nextC}`,()=>K.skip(),!1,!0]]}}})}{let C=new Qt,I=M({tint:[.05,.05,.052],gloss:1.5}),N=40,H=new Vr(new Zn(.034,.03,.0035),M({tint:[.62,.6,.56]}),N),P=new dt,K=new Pi,X=v(0,1,0),q=new ft(new qr(.088,.088,.03,48),I),le=new ft(new qr(.132,.132,.014,64),I),F=new ft(new qr(.02,.024,.02,32),M({tint:[.55,.4,.22],gloss:2}));for(let G=0;G<N;G++){let oe=G/N*Math.PI*2;P.compose(v(Math.cos(oe)*.11,.021,Math.sin(oe)*.11),K.setFromAxisAngle(X,-oe),v(1,G%9===4?.75:1,1)),H.setMatrixAt(G,P)}q.position.y=.018,le.position.y=.007,F.position.y=.043,C.add(q,le,F,H),C.position.set(1.55,1.083,-6.3),e.add(C),H.computeBoundingSphere();let j=0,ne=0;g.push(G=>{Math.abs(j-ne)>1e-4&&(ne+=(j-ne)*(1-Math.exp(-G/110)),C.rotation.y=ne)});let we=G=>{j+=G*Math.PI*2/N,i.slide.go(G)},Ne=v(0,2,-15.4);f.push({id:"projector",name:"Slide projector",dot:v(1.55,1.24,-6.3),hit:[y(.52,.34,.52,1.55,1.05,-6.3),y(.5,.92,.5,1.55,.46,-6.3)],tap:()=>we(1),pose:()=>i.asp()<1?{p:v(1,1.74,-4.4),yaw:.055,pit:-.02}:{p:v(.72,1.72,-5.35),yaw:.06,pit:0},enter:()=>i.slide.home(),card:()=>{let G=la[i.slide.at],oe=a(G);return{t:oe.t,p:`${oe.p}. ${oe.d}. ${oe.c}, ${oe.s.join(", ")}.`,b:[["Previous slide",()=>we(-1)],["Next slide",()=>we(1)],["Open photo",()=>i.open(G,1.5,i.slide.rect),!1,!0]]}}})}{let C=new ft(new js(.045,24,16),new Ln({color:"#3a3026"})),I=new it(6,4.4,2.6),N=new it("#3a3026");C.position.set(-1.72,1.66,-5.1),e.add(C);let H=0,P=0;i.lamp=K=>{H=K===void 0?1-H:+K},g.push(K=>{if(P!==H){P=ho(P+Math.sign(H-P)*K/380);let X=P*P*(3-2*P);u.ml.value=X*.85,C.material.color.lerpColors(N,I,X)}}),i.lampOn=()=>H,f.push({id:"lamp",name:"Lamp",dot:v(-1.72,1.93,-5.1),hit:[y(.36,.32,.36,-1.72,1.7,-5.1),y(.1,1.75,.1,-2.35,.87,-5.45)],act:()=>i.lamp()})}let A=s(`${i.root}globe.webp${i.V}`).then(async C=>{await l();let I=v(-4,1.02,-12),N=.33,H=new Qt,P=new Qt,K=new js(N,i.phone?64:96,i.phone?40:64),X=K.attributes.uv;for(let J=0;J<X.count;J++)X.setY(J,1-X.getY(J));let q=r(C),le=M({map:q,gloss:.7,tint:[1.5,1.45,1.4],warm:[.3,.24,.18]});i.R.initTexture(q),P.add(new ft(K,le)),H.add(P),H.position.copy(I),H.rotation.z=-23.4*Math.PI/180,e.add(H);let F=(J,ue)=>{let Pe=J*Math.PI/180,Ee=ue*Math.PI/180;return v(Math.cos(Pe)*Math.cos(Ee),Math.sin(Pe),-Math.cos(Pe)*Math.sin(Ee))},j=AM.filter(J=>m(J[0])).map(([J,ue,Pe])=>{let Ee=new ft(new js(.0052,16,12),new Ln({color:"#C8A265"}));return Ee.position.copy(F(ue,Pe)).multiplyScalar(N+.003),P.add(Ee),{c:J,lo:Pe,e:Ee}}),ne=0,we=null,Ne=-1.9,G=0;P.rotation.y=Ne;let oe=v(.72,.16,.62),ie=()=>{let J=oe.clone().normalize().applyQuaternion(H.quaternion.clone().invert()),ue=Math.atan2(-J.z,J.x);we=Ne+((ue-j[ne].lo*Math.PI/180-Ne+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,j.forEach((Pe,Ee)=>{Pe.e.scale.setScalar(Ee===ne?2.1:1),Pe.e.material.color.set(Ee===ne?"#ff8a4a":"#C8A265")})};g.push(J=>{if(we===null)return;let ue=5,Pe=J/1e3,Ee=Ne-we,He=(G+ue*Ee)*Pe,Oe=Math.exp(-ue*Pe);Ne=we+(Ee+He)*Oe,G=(G-ue*He)*Oe,Math.abs(Ne-we)+Math.abs(G)<1e-4&&(Ne=we,we=null,G=0),P.rotation.y=Ne});let be=J=>{ne=(ne+J+j.length)%j.length,ie()};f.push({id:"globe",name:"Globe",dot:v(-4,1.5,-12),hit:[y(.74,.8,.74,-4,1.02,-12),y(.4,.62,.4,-4,.31,-12)],enter:ie,tap:()=>be(1),pose:()=>x(I,oe,.8,.74),card:()=>{let J=j[ne].c,ue=m(J);return{t:J,p:`${ue} photograph${ue>1?"s":""} from here.`,b:[["Previous place",()=>be(-1)],["Next place",()=>be(1)],[`Open ${J} in the archive`,()=>i.leave(`${i.pages}#/archive?country=${encodeURIComponent(J)}`),!1,!0]]}}})}).catch(()=>{}),b=Promise.all(Zg.map(C=>s(n(C,480)))).then(async C=>{await l();let I=-i.W+.33,N=v(I,2.52,-1.7),H=v(I,2.52,-6.05),P=v(I,2.3,-3.88),K=new Jr(N,P,H),X=new ft(new Zo(K,48,.0035,6),M({tint:[.42,.36,.28]}));e.add(X);let q=M({tint:[.52,.36,.2],gloss:.4}),le=[];C.forEach((F,j)=>{let ne=F.width/F.height,we=ne>1?.4:.56,Ne=we*ne,G=.022,oe=document.createElement("canvas"),ie=640/Math.max(Ne+G*2,we+G*3),be=(oe.width=Math.round((Ne+G*2)*ie),oe.height=Math.round((we+G*3)*ie),oe.getContext("2d"));be.fillStyle="#ece6da",be.fillRect(0,0,oe.width,oe.height),be.drawImage(F,G*ie,G*ie,Ne*ie,we*ie);let J=r(oe),ue=Ne+G*2,Pe=we+G*3,Ee=new Sn(ue,Pe,1,8),He=Ee.attributes.position,Oe=Ee.attributes.uv;i.R.initTexture(J);for(let Te=0;Te<He.count;Te++){let Ae=.5-He.getY(Te)/Pe;He.setZ(Te,.02*Ae*Ae+.012*Math.sin(j*2.1)*Ae),Oe.setY(Te,1-Oe.getY(Te))}Ee.computeVertexNormals();let Ve=new ft(Ee,M({map:J,side:An,warm:[.42,.33,.24],gloss:.5})),ut=K.getPoint((j+.5)/C.length);Ve.position.set(ut.x+.006,ut.y-Pe/2+.012,ut.z),Ve.rotation.set(0,Math.PI/2,0),Ve.rotateZ(Math.sin(j*7.3)*.035),Ve.updateMatrixWorld(!0),e.add(Ve);let Ze=new ft(new Zn(.011,.052,.014),q);Ze.position.set(ut.x+.01,ut.y-.006,ut.z),e.add(Ze),Ve.userData={f:Zg[j],a:ne,w:ue,h:Pe},le.push(Ve)}),f.push({id:"prints",free:!0,name:"Fresh prints",dot:v(I+.05,2.66,-3.88),hit:le,pose:()=>x(v(I,2.12,-3.88),v(1,-.1,0),i.asp()<1?2.1:4.3,.8,.02),tap:F=>{let j=F.object.userData;i.open(j.f,j.a,i.rect(F.object,j.w,j.h))},card:()=>({t:"Fresh prints",p:"From the latest trip, still on the line. Pick one to see it large.",b:[]}),hover:F=>le.forEach(j=>{j.material.uniforms.hv.value=j===F?1:0})})}).catch(()=>{}),T=i.gear().then(C=>{C.G.position.set(-i.W+.415,2.05,-8.2),C.G.rotation.y=Math.PI/2,e.add(C.G),C.G.updateMatrixWorld(!0),h.box.visible=!1;let I=-1,N=X=>{let q=C.centre[os[X].n];return{p:q.c.clone().applyMatrix4(C.G.matrixWorld),s:q.s}},H=()=>(C.plates.visible=I<0)|os.forEach((X,q)=>{C.items[X.n].material.userData.hv.value=q===I?1:0}),P={id:"gear",name:"Camera gear",dot:v(-i.W+.95,3.22,-8.2),hit:[...Object.values(C.items),C.wood],leave:()=>{I=-1,H()},enter:X=>{I=X?os.findIndex(q=>q.n===X.object.name):-1,H()},tap:X=>{let q=os.findIndex(le=>le.n===X.object.name);q<0||(I=q,H(),i.again())},pose:()=>{if(I<0)return x(v(-i.W+.7,2.05,-8.2),v(1,0,0),3,2.05,i.asp()<1?.02:.06);let X=N(I);return x(X.p,v(1,.1,(I%3-1)*-.12),Math.max(.62,X.s.x*1.25),Math.max(.42,X.s.y*1.36),i.asp()<1?.02:.06)},hover:X=>{let q=X?X.name:null;os.forEach((le,F)=>{C.items[le.n].material.userData.hv.value=F===I||le.n===q?1:0})},card:()=>{let X=le=>()=>{I=I<0?le>0?0:os.length-1:(I+le+os.length)%os.length,H(),i.again()};if(I<0)return{t:"Camera gear",p:"What the photographs are taken with. Pick one for a closer look.",b:[["Take a closer look",X(1)]]};let q=os[I];return{t:q.t,p:q.p,b:[["Previous",X(-1)],["Next",X(1)],...q.f?[["A photo taken with it",()=>i.open(q.f,p(q.f),()=>null),!1,!0]]:[],["Whole shelf",()=>{I=-1,H(),i.again()},!1,!0]]}}};f.push(P);{let X=i.body(),q=new oi().setFromObject(X),le=q.getCenter(v(0,0,0)),F=q.getSize(v(0,0,0)),j=new Qt,ne=new Qt,we=.2/F.x;X.position.sub(v(le.x,le.y,q.min.z)),ne.add(X),ne.rotation.x=-Math.PI/2,j.add(ne),j.scale.setScalar(we),j.position.set(3.6,1.4,-11.7),j.rotation.y=-2.32,e.add(j);let Ne=new Map;X.traverse(G=>{if(!G.isMesh)return;let oe=G.material;if(!Ne.has(oe)){let ie=oe.clone();ie.onBeforeCompile=oe.onBeforeCompile,ie.customProgramCacheKey=oe.customProgramCacheKey,ie.envMap=C.env,ie.envMapIntensity=1.5,Ne.set(oe,ie)}G.material=Ne.get(oe)}),j.updateMatrixWorld(!0)}let K=()=>i.shot({p:v(3.6,1.62,-11.7),to:v(-.25,2,-15.4)});return f.push({id:"tripod",name:"Take a picture",dot:v(3.6,1.8,-11.7),hit:[y(.42,.42,.5,3.6,1.55,-11.75),y(.55,1.35,.55,3.6,.66,-11.7)],pose:()=>x(v(3.6,1.55,-11.7),v(.6,.1,.8),1,.72),tap:K,card:()=>({t:"Take a picture",p:"The camera is pointed at the big picture. Change the slide first, if you like.",b:[["Press the shutter",K],["Next slide",()=>i.slide.go(1)]]})}),C}).catch(C=>{console.warn("gear",C)});return{spots:f,step:C=>{for(let I of g)I(C)},AL:R,all:Promise.all([A,b,T])}}var bt=(i,e=document)=>e.querySelector(i),cr=(i,e=document)=>[...e.querySelectorAll(i)],Cn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Di=(i,e,t)=>i+(e-i)*t,yi=(i,e,t)=>{let n=Cn((t-i)/(e-i));return n*n*(3-2*n)},Bd=matchMedia("(prefers-reduced-motion: reduce)").matches,cs=matchMedia("(max-width: 760px)").matches,Un="?v=20261223a",Dn="/room/",Id="/simple/",Mi=(i,e)=>`/images/${i}-${e}.webp`,Dd=i=>{let e=Ds.find(t=>t.f===i);return e?e.t===e.c?e.c:`${e.t}`:""},wn=bt("#view"),ha=bt("#big"),On=window.__intro,Pr=null,Fd=null,RM=i=>{let e=innerWidth,t=innerHeight,n=cs?0:56,s=cs?120:76,r=e-n*2,a=r/i;return a>t-s*2&&(a=t-s*2,r=a*i),{x:(e-r)/2,y:(t-a)/2,w:r,h:a}},Qh=(i,e)=>`translate(${i.x}px,${i.y}px) scale(${i.w/e.w},${i.h/e.h})`;function Pd(i,e,t){let n=RM(e),s=t()||{x:n.x+n.w*.3,y:n.y+n.h*.3,w:n.w*.4,h:n.h*.4};Fd=t,Pr=document.activeElement,wn.hidden=!1,wn._a=e,wn._to=n,Object.assign(ha.style,{width:n.w+"px",height:n.h+"px"}),ha.src=Mi(i,960);let r=_d.find(o=>o.f===i);ha.alt=r?r.t:Dd(i),bt("#cap").textContent=r?`${r.t}, ${r.d}. ${r.c}, ${r.s.join(", ")}`:Dd(i);let a=new Image;a.src=Mi(i,1920),a.decode().then(()=>{!wn.hidden&&ha.src.includes(encodeURI(i.split("/")[1]))&&(ha.src=a.src)}).catch(()=>{}),ha.animate([{transform:Qh(s,n)},{transform:Qh(n,n)}],{duration:Bd?1:700,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"}),requestAnimationFrame(()=>wn.classList.add("in")),document.body.classList.add("lock"),bt(".x",wn).focus({preventScroll:!0}),history.pushState({v:1},"")}function CM(){if(wn.hidden)return;let i=wn._to,e=Fd&&Fd()||i;wn.classList.remove("in");let t=ha.animate([{transform:Qh(i,i)},{transform:Qh(e,i)}],{duration:Bd?1:520,easing:"cubic-bezier(.65,0,.35,1)",fill:"both"});t.onfinish=()=>{wn.hidden=!0,document.body.classList.remove("lock"),Pr&&Pr.focus&&Pr.focus({preventScroll:!0})}}addEventListener("popstate",()=>{wn.hidden||CM()});bt(".x").onclick=()=>history.back();addEventListener("keydown",i=>{i.key==="Escape"&&!wn.hidden&&history.back()});var Cc="Japan/IMG_5583",Ld=["China/IMG_3228","China/IMG_8661","Japan/IMG_0393","Japan/IMG_6090"],uo=["Japan/DSC_0516","China/IMG_6010","Taiwan/DSCF4224"],IM=Qg,t0=["Taiwan/DSCF4191","Japan/IMG_5583","Taiwan/DSCF3903"],fo=i=>_d.find(e=>e.f===i),i0=uo.map(fo),Nd="room-at",s0=()=>0,Ud=i=>{try{sessionStorage[Nd]=s0()}catch{}location.assign(i)},r0=i=>i.button||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey;cr("a[data-page]").forEach(i=>i.addEventListener("click",e=>{r0(e)||(e.preventDefault(),On.close(()=>Ud(i.href)))}));var kd=(i,e)=>{i.replaceChildren(...[e.d,e.c,e.l].map(t=>{let n=document.createElement("p");return n.textContent=t,n}),(()=>{let t=document.createElement("ul");return t.append(...e.s.map(n=>{let s=document.createElement("li");return s.textContent=n,s})),t})())};cr(".exif[data-of]").forEach(i=>kd(i,fo(Cc)));var eu=bt("#menu"),zd=i=>{document.body.classList.toggle("menu",i),eu.setAttribute("aria-expanded",i),eu.setAttribute("aria-label",i?"Close menu":"Open menu")};eu.onclick=()=>zd(!document.body.classList.contains("menu"));cr("#nav a").forEach(i=>i.addEventListener("click",()=>zd(!1)));addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("menu")&&(zd(!1),eu.focus())});var n0=()=>{document.body.classList.add("plain","ready"),On.reset(),bt("#label").remove(),[fo(Cc),...i0].forEach((i,e)=>{let t=document.createElement("figure"),n=new Image,s=document.createElement("figcaption"),r=document.createElement("h2"),a=document.createElement("p"),o=document.createElement("div");n.src=Mi(i.f,960),n.alt=i.t,n.width=960,n.height=640,n.loading=e?"lazy":"eager",r.textContent=i.t,a.textContent=i.p,o.className="exif",kd(o,i),s.append(r,a,o),t.append(n,s),bt("#end").append(t)})},Od=!1;Bd||new URLSearchParams(location.search).has("simple")?n0():PM().catch(i=>{console.error(i),Od=!0,n0()});async function PM(){let i=bt("#gl"),e=new kh({canvas:i,antialias:!0,powerPreference:"high-performance"});e.autoClear=!1,i.addEventListener("webglcontextrestored",()=>{try{let E="room-gl",D=Date.now();if(D-(+sessionStorage[E]||0)<2e4)return;sessionStorage[E]=D}catch{}location.reload()}),e.toneMapping=ta,e.setClearColor("#050505");let t=new ai,n=new En(47,1,.05,40),s=Math.min(8,e.capabilities.getMaxAnisotropy());n.rotation.order="YXZ";let r=15.5,a=5.4,o=8.2,c=5.625,l=3.75,h=2.55,u=cs?960:1920,d=uo.length,f=["floor","wall","desk"],g=0,v=0,m=performance.now(),p=E=>(v++,E.then(D=>(g++,m=performance.now(),D))),x=(E,D)=>fetch(E,{signal:AbortSignal.timeout(2e4)}).then(W=>{if(!W.ok)throw new Error("missing "+E);return W.blob()}).then(W=>createImageBitmap(W,{colorSpaceConversion:"none",premultiplyAlpha:"none",...D})),M=(E,D={})=>{let W=new Pn(E);return W.flipY=!1,W.colorSpace=D.data?is:on,W.generateMipmaps=!D.data,W.minFilter=D.data?gn:ci,D.tile&&(W.wrapS=W.wrapT=es),W.anisotropy=D.data?1:s,W.needsUpdate=!0,W},y=(E,D,W)=>{let me=document.createElement("canvas");return me.width=E,me.height=D,W(me.getContext("2d")),M(me)},R=E=>x(`${Dn}l${E}.webp${Un}`,cs?{resizeWidth:1024,resizeHeight:1024,resizeQuality:"high"}:{}).then(D=>M(D,{data:!0})),A=new ft(new Sn(2,2),new Ln({toneMapped:!1})),b=new ai,T=new er(-1,1,1,-1,-1,1),k=new $n(8,8);b.add(A);let C=E=>{e.initTexture(E),A.material.map=E,A.material.needsUpdate=!0,e.setRenderTarget(k),e.render(b,T),e.setRenderTarget(null)},I=[],N=[],H=[],P=0,K=E=>Promise.all([R(IM[E]),x(Mi(la[E],960))]).then(([D,W])=>{I[E]=D,N[E]=M(W),H[E]=y(512,512,me=>{me.fillStyle="#000",me.fillRect(0,0,512,512),me.drawImage(W,128,128,256,256)}),[D,N[E],H[E]].forEach(C)}),X=new Gh;X.setMeshoptDecoder(Eg);let q,le=new Promise((E,D)=>{q=setInterval(()=>{performance.now()-m>2e4&&D(new Error("loading stalled"))},1e3)}),F=!!On.room,j=!1,ne,we,Ne=F?new Promise(E=>{ne=E}):Promise.resolve(),G=new Promise(E=>{we=E}),oe,ie=F?new Promise(E=>{oe=E}):Ne,be=E=>{let D=()=>fetch(E,{signal:AbortSignal.timeout(2e4)}).then(W=>{if(!W.ok)throw new Error("missing "+E);return W.arrayBuffer()});return D().catch(D).then(W=>X.parseAsync(W,Dn))},J=(E,D=!0)=>{let W=new Pn(E);return W.flipY=!1,W.colorSpace=is,W.generateMipmaps=D,W.minFilter=D?ci:gn,W.anisotropy=D?s:1,W.needsUpdate=!0,W},ue=innerWidth<innerHeight,Pe=[],Ee=[],He=()=>{let E=Ee.reduce((D,W)=>D+W,0);return Pe.reduce((D,W)=>D+W,0)/E},Oe=(E,D)=>{let W=Ee.push(D)-1;Pe[W]=0;let me=async()=>{let ye=new AbortController,Je=setTimeout(()=>ye.abort(),12e3),yt=()=>{clearTimeout(Je),Je=setTimeout(()=>ye.abort(),12e3)},$e=await fetch(E,{signal:ye.signal});if(yt(),!$e.ok)throw new Error("missing "+E);if(!$e.body)return clearTimeout(Je),$e.blob();let gt=$e.body.getReader(),Ct=[],st=0;for(;;){let{done:_n,value:Ft}=await gt.read();if(_n){clearTimeout(Je);break}yt(),Ct.push(Ft),st+=Ft.length,Pe[W]=Math.min(D,st/1024),m=performance.now(),On.load(He()*.86)}return Pe[W]=D,On.load(He()*.86),new Blob(Ct,{type:$e.headers.get("content-type")||""})},fe=()=>new Promise(ye=>setTimeout(ye,900)).then(me);return me().catch(fe).catch(fe)},Ve=(E,D=1)=>cs&&D!==1?createImageBitmap(E).then(W=>{let me=Math.round(W.width*D),fe=Math.round(W.height*D);return W.close(),createImageBitmap(E,{colorSpaceConversion:"none",premultiplyAlpha:"none",resizeWidth:me,resizeHeight:fe,resizeQuality:"high"})}):createImageBitmap(E,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ut="Japan/IMG_2564",Ze=qg(e,{phone:cs,ani:s}),Te=()=>new Promise(E=>setTimeout(E,0)),Ae={a:215,b:162,c:377,d:973,e:1358,f:1605,g:947,h:187},ke=()=>({hero:Oe(Mi(ut,u),300),full:Oe(Mi(Cc,u),300),...Object.fromEntries(Object.entries(Ae).map(([E,D])=>[E,Oe(`${Dn}map/${E}.webp${Un}`,D)])),city:Oe(`${Dn}city/city.dat${Un}`,1206),light:Oe(`${Dn}city/light.webp${Un}`,249),signs:Oe(`${Dn}city/signs${cs?"-s":""}.webp${Un}`,cs?544:1229),rooms:Oe(`${Dn}city/rooms.webp${Un}`,122),facade:Oe(`${Dn}city/facade.webp${Un}`,381)}),Xe,ze,et=1.5,xt=async()=>{let E=ke(),D=E.full.then(ye=>Ve(ye)).then(ye=>J(ye));D.catch(()=>{});let W=14,me=0,fe=ye=>(ye&&e.initTexture(ye),m=performance.now(),On.load(.86+.13*Math.min(1,++me/W)),Te());await Promise.all(Object.values(E)),Xe=await D,await fe(Xe);{let ye=await Ve(await E.hero);et=ye.width/ye.height,ze=J(ye),Ze.out.hero.value=ze,await fe(ze)}Ze.set("pa",Xe);for(let ye in Ae){let Je=J(await Ve(await E[ye],.5));Ze.set("m"+ye,Je),await fe(Je)}for(let[ye,Je]of[["ts","signs"],["tr","rooms"],["tf","facade"]]){let yt=J(await Ve(await E[Je],Je==="signs"?1:.5));Ze.set(ye,yt),e.initTexture(yt)}await fe(),Ze.lightGrid(await Ve(await E.light)),await Ze.build(await Ze.unzip(await E.city)),await fe(),j=!0};F||await Promise.race([le,xt()]);let U=+bt("#top").dataset.h,pt=+bt("#osaka").dataset.h,at=1.82,mt=.6,Le=E=>Cn((E-2)/1),ee=E=>{let D=Cn((E<1?(E-mt)*U:(1-mt)*U+(E-1)*pt)/((1-mt)*U+(at-1)*pt)),W=.2,me=.46,fe=1-W/2-me/2;return(D<W?D*D/(2*W):D<1-me?D-W/2:fe-(1-D)*(1-D)/(2*me))/fe},he=E=>{let D=Ze.way,W=ee(E);return W>=1?D.L1:Di(D.L0,D.L1,W)},Ce=E=>Ze.way.f(he(E)),w=-1;function _(E,D=performance.now()){let W=Ze.out,me=1-yi(.46,.74,E),fe=Math.exp(1.05*yi(0,.74,E*(1.6-.6*E/.74))),ye=Ut/et;W.hk.value=me,W.hd.value=yi(.3,.58,E),W.fade.value=yi(.44,.66,E),W.hs.value.set(Math.min(1,ye)/fe,Math.min(1,1/ye)/fe,0,-.02*(1-1/fe)),me<1?Ze.draw(he(E),Ut,w>=0?w:D/1e3%3600,Xe.image.width):Ze.show()}let B=(E,D,W={})=>{let me=new ai,fe=new ft(new Sn(2,2),new cn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:D,vertexShader:"varying vec2 v;void main(){v=vec2(position.x*.5+.5,.5-position.y*.5);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:E,...W}));return fe.frustumCulled=!1,me.add(fe),me},ce={N:96,tx:47,ty:41,near:[[135,62,162,50,155],[69,106,63,130,136],[77,76,94,153,163],[41,138,75,154,152],[72,134,64,43,146]]},Y=ce.N,ge={p:{value:Xe||null},m:{value:null},at:{value:null},nr:{value:null},one:{value:null},r:{value:new Xt},c:{value:1},g:{value:0},th:{value:0},tr:{value:0},rgb:{value:0},hv:{value:new tt(-9,-9)}},ve=!1,$=null,V=null,xe=B(`varying vec2 v;uniform sampler2D p,m,at,nr,one;uniform vec4 r;uniform vec2 hv;uniform float c,g,th,tr,rgb;const float N=${Y}.;const vec2 TG=vec2(${ce.tx}.,${ce.ty}.);
    void main(){vec2 u=r.xy+v*r.zw,q=u*N,id=floor(q),f=q-id;vec3 k=pow(texture2D(p,u).rgb,vec3(2.2));
      if(g>0.){vec3 a=pow(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))),0).rgb,vec3(2.2));vec3 o=a;
        if(th>0.){int n=int(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))+vec2(N,0.)),0).r*255.+.5);vec3 av=pow(texelFetch(m,ivec2(n,int(N)),0).rgb,vec3(2.2));
          float l=max(0.,log2(240./c));vec2 e=vec2(.5)/vec2(240.,160.)*exp2(min(l,4.)),s=clamp(f,e,1.-e);vec3 t=textureLod(at,(vec2(mod(float(n),11.),floor(float(n)/11.))+s)/vec2(11.,${Math.ceil(Ds.length/11)}.),min(l,4.)).rgb;
          vec2 b=id-TG;if(abs(b.x)<2.5&&abs(b.y)<2.5){vec2 du=vec2(1.)/(c*5.);vec3 h=textureLod(nr,(b+2.+clamp(f,.004,.996))/5.,max(0.,log2(480./c))).rgb;t=mix(t,h,smoothstep(150.,240.,c));if(abs(b.x)+abs(b.y)<.5)t=mix(t,textureLod(one,f,max(0.,log2(1920./c))).rgb,smoothstep(300.,460.,c));}
          t=pow(t,vec3(2.2));vec3 x=t*mix(a/(av+.004),vec3(1.),.25);x=mix(a,x,.5+.35*th);o=mix(a,mix(x,t,tr),th);if(distance(id,hv)<.5)o*=1.25;}
        if(rgb>0.){vec3 bx=vec3(f.x,f.x-1./3.,f.x-2./3.)*3.,aw=vec3(3./c),in_=smoothstep(.09-aw,.09+aw,bx)*smoothstep(.09-aw,.09+aw,1.-bx);float hy=smoothstep(.07-2./c,.07+2./c,min(f.y,1.-f.y));vec3 gl=exp(-pow(abs(bx-.5)*1.25,vec3(2.)))*.10;vec3 led=o*(in_*hy*(2.75-.7*pow(abs(bx-.5)*2.,vec3(2.)))+gl)+vec3(.0016);o=mix(o,led,rgb);}
        float w=clamp(c*.02,.6,7.);vec2 d=min(f,1.-f)*vec2(c,c/1.5);float edge=smoothstep(w*.5-.6,w*.5+.6,min(d.x,d.y));o*=mix(1.,edge,smoothstep(16.,40.,c));k=mix(k,o,g);}
      gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`,ge,{glslVersion:null}),L=E=>{let D=Math.min(.9090909090909091,.9090909090909091*Ut/1.5),W=D*1.5/Ut,me=Y**-E,fe=D*me,ye=W*me,Je=(me-1/Y)/(1-1/Y),yt=Di((ce.tx+.5)/Y,.5,Je),$e=Di((ce.ty+.5)/Y,.5,Je),gt=Tt*en/(fe*Y),Ct=Tt/(fe*Y);V={x:yt-fe/2,y:$e-ye/2,w:fe,h:ye,css:Ct},ge.r.value.set(V.x,V.y,fe,ye),ge.c.value=gt;let st=Tt/(D*Y),_n=Ct/st;ge.g.value=ve?yi(1.02,1.35,_n):0,ge.rgb.value=yi(1.12,1.6,_n)*(1-yi(2.7,4.3,_n)),ge.th.value=yi(2.3,3.5,_n),ge.tr.value=yi(2.9,5.2,_n),e.render(xe,n)},re=[3.84,+bt("#room").dataset.h,+bt("#pixels").dataset.h],te=E=>E<4?(E-re[0])*re[1]:(4-re[0])*re[1]+(E-4)*re[2],Re=E=>{let D=te(5),W=Cn(te(E)/D),me=W+.56*Math.sin(2*Math.PI*W)/(2*Math.PI),fe=.32,ye=.26,Je=1-fe/2-ye/2,yt=gt=>gt*gt*gt*(1-gt/2);return(me<fe?fe*yt(me/fe):me<1-ye?me-fe/2:Je-ye*yt((1-me)/ye))/Je*(Se+Math.log(Y))},Se=1,Ie=["archive","about","contact"],Ke=()=>innerWidth<innerHeight?"t":"w",rt=()=>Promise.all(Ie.map(E=>x(`${Dn}panels/${E}-${Ke()}.webp${Un}`))),_e=()=>Promise.all([be(Dn+"room.glb"+Un),R(10),Promise.all(f.map(E=>x(`${Dn}tex/${E}.webp${Un}`))),K(0),K(1),R(`s${Ke()}`),rt()]),Be=_e();Be.catch(()=>{});let ct=async()=>{},De=null,Et=null,Bt=()=>Promise.all([be(Dn+"cam3.glb"+Un),x(`${Dn}tex/grain.webp${Un}`)]),hn=Ne.then(Bt).catch(()=>new Promise(E=>setTimeout(E,1500)).then(Bt)).then(async E=>(await ct(),E)).then(([E,D])=>{let W=J(D);return De=Ig(e,E,W,Xe),De.size(Ut),e.compileAsync?(e.toneMapping=Er,De.pose(.5),e.compileAsync(De.sc,De.cam).then(()=>(e.toneMapping=ta,W))):W}),ti=ie.then(()=>Promise.all([hn,x(`${Dn}tex/desk.webp${Un}`),Promise.all(Ld.map((E,D)=>x(Mi(E,D%2?u:960)))),document.fonts?Promise.all(['400 40px "Cormorant Garamond"',"400 20px Inter"].map(E=>document.fonts.load(E))).catch(()=>{}):0])).then(async([E,D,W])=>{await ct();let me=W.map(Je=>J(Je));for(let Je of me)e.initTexture(Je),await Te();let fe=jg(e,{desk:M(D),grain:E,photos:me,notes:Ld.map(fo),ani:s,phone:cs,env:De.sc.environment});fe.place(...De.copy()),fe.size(Ut),await Te();let ye=e.toneMapping;e.toneMapping=Er;for(let Je of[[0,0,!1],[1,0,!0],[1,.5,!0],[.5,1,!0]])fe.draw(...Je),await Te();e.toneMapping=ye,ge.p.value=me[3],Et=fe,Se=fe.zr}),Fn=async()=>{let[E,D,W,me]=await Promise.all([x(`${Dn}px/map.png${Un}`),x(`${Dn}px/atlas.webp${Un}`),x(Mi(uo[0],u)),Promise.all(ce.near.flat().map(gt=>x(Mi(Ds[gt].f,480))))]),fe=J(E,!1);fe.minFilter=fe.magFilter=mn;let ye=document.createElement("canvas");ye.width=2400,ye.height=1600;let Je=ye.getContext("2d");me.forEach((gt,Ct)=>{let st=Math.max(480/gt.width,320/gt.height),_n=gt.width*st,Ft=gt.height*st;Je.save(),Je.beginPath(),Je.rect(Ct%5*480,Math.floor(Ct/5)*320,480,320),Je.clip(),Je.drawImage(gt,Ct%5*480+(480-_n)/2,Math.floor(Ct/5)*320+(320-Ft)/2,_n,Ft),Je.restore()}),ge.m.value=fe,ge.at.value=J(D),ge.nr.value=J(ye),ge.one.value=J(W),[fe,ge.at.value,ge.nr.value,ge.one.value].forEach(gt=>e.initTexture(gt));let yt=document.createElement("canvas");yt.width=E.width,yt.height=E.height;let $e=yt.getContext("2d",{willReadFrequently:!0});$e.drawImage(E,0,0),$=$e.getImageData(0,0,yt.width,yt.height),ve=!0};clearInterval(q);let ot=null,Xn=(E,D,W,me,fe,ye,Je)=>{P=1;let yt=Object.fromEntries(f.map((Nt,vt)=>[Nt,M(W[vt],{tile:!0})])),$e=Nt=>({value:Nt}),gt={A:$e(N[0]),B:$e(N[1]),PA:$e(H[0]),PB:$e(H[1]),LA:$e(I[0]),LB:$e(I[1]),LP:$e(D),LS:$e(ye),QA:$e(new O(1,1,1)),QB:$e(new O(1,1,1)),m:$e(0),wl:$e(.7),sl:$e(0),LK:$e(y(1,1,Nt=>Nt.fillRect(0,0,1,1))),kl:$e(0),LM:$e(y(1,1,Nt=>Nt.fillRect(0,0,1,1))),ml:$e(0),PT:$e(null),pg:$e(new Xt)},Ct=`uniform sampler2D PA,PB,LA,LB,LP,LS,LK,LM,PT; uniform float m,wl,sl,kl,ml; uniform vec3 QA,QB; uniform vec4 pg; const float PX_=${(a-.4).toFixed(2)}; const vec3 PC=vec3(0.,${h},${-r+.02}); const vec2 PS=vec2(${c},${l});
    vec3 dec(vec3 v){ return v*v*v*8.; } vec3 pad(vec2 u,float l){ u=.5+(vec2(u.x,1.-u.y)-.5)*.5; return mix(textureLod(PA,u,l).rgb,textureLod(PB,u,l).rgb,m); }`,st=Nt=>new cn({uniforms:{...gt,map:$e(Nt.map||null),tint:$e(new it(...Nt.tint||[1,1,1])),sc:$e(new tt(...Nt.sc||[1,1])),fl:$e(0)},defines:{...Nt.page&&{PAGE:1},...Nt.map&&{MAP:1},...Nt.gloss&&{GLOSS:Nt.gloss.toFixed(3),ROUGH:Nt.rough.toFixed(3)}},vertexShader:"attribute vec2 uv1; varying vec3 vP,vN; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${Ct} uniform sampler2D map; uniform vec3 tint; uniform vec2 sc; uniform float fl; varying vec3 vP,vN; varying vec2 vU,vL;
    void main(){ vec3 al=tint;
      #ifdef MAP
      vec3 tx=texture2D(map,vec2(mix(vU.x,1.-vU.x,fl),vU.y)*sc).rgb; al*=tx;
      #endif
      vec3 c=al*(mix(dec(texture2D(LA,vL).rgb)*QA,dec(texture2D(LB,vL).rgb)*QB,m)+wl*dec(texture2D(LP,vL).rgb)+sl*dec(texture2D(LS,vL).rgb)+kl*dec(texture2D(LK,vL).rgb)+ml*dec(texture2D(LM,vL).rgb));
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
    }`}),_n={floor:st({map:yt.floor,sc:[.42,.42],tint:[1.5,1.45,1.4],gloss:6.5,rough:.017}),wall:st({map:yt.wall,sc:[.55,.55],tint:[1.6,1.6,1.6],gloss:.8,rough:.1}),rib:st({tint:[.05,.047,.045],gloss:1.5,rough:.06}),desk:st({map:yt.desk,sc:[.6,.9],tint:[1.25,1.2,1.15],gloss:1.1,rough:.05}),dark:st({tint:[.02,.02,.021],gloss:.8,rough:.08}),paper:st({tint:[.6,.57,.52]}),box:st({map:yt.desk,sc:[.6,.9],tint:[1.1,1.05,1]}),seat:st({tint:[.055,.052,.05],gloss:.9,rough:.1}),steel:st({tint:[.42,.41,.39],gloss:1.6,rough:.05}),ring:st({tint:[.03,.03,.031],gloss:1.2,rough:.07}),brass:st({tint:[.46,.33,.17],gloss:2.4,rough:.05}),lamp:st({tint:[.8,.7,.56]}),shade:st({tint:[.1,.115,.1],gloss:2,rough:.05}),leather:st({tint:[.03,.022,.018],gloss:.6,rough:.1}),cloth1:st({tint:[.16,.19,.24]}),cloth2:st({tint:[.24,.15,.09]})},Ft={};E.scene.updateMatrixWorld(!0),E.scene.traverse(Nt=>{if(Nt.isMesh){let vt=Nt.material.name;Nt.material=_n[vt]||_n.dark,Ft[vt]=Nt}}),t.add(E.scene);let Mt=new cn({uniforms:gt,toneMapped:!1,vertexShader:"varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D A,B; uniform float m; varying vec2 vU;
    void main(){ gl_FragColor=vec4(mix(texture2D(A,vU).rgb,texture2D(B,vU).rgb,m),1.);
#include <colorspace_fragment>
}`}),ht=new ft(new Sn(c,l),Mt);ht.position.set(0,h,-r+.02),t.add(ht);let sn=new ft(new Sn(c*1.9,l*1.9),new cn({transparent:!0,depthWrite:!1,blending:Qr,toneMapped:!1,uniforms:gt,vertexShader:"varying vec2 vU; void main(){ vU=.5+(uv-.5)*1.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Ct} varying vec2 vU; void main(){ vec2 d=max(abs(vU-.5)-.5,0.); float o=step(1e-6,d.x+d.y); vec3 c=pad(vU,4.5)*.5+pad(vU,5.8)*.5; vec2 e=smoothstep(.95,.6,abs(vU-.5)); gl_FragColor=vec4(pow(c,vec3(.6))*.20*o*e.x*e.y,1.); }`}));sn.position.set(0,h,-r+.1),t.add(sn);let fn=a-.4,an=new Qt,di=new Ln({color:"#0d0c0b"}),Kt=new Ln({color:"#2b2621"}),us=new Ln({color:new it(2.2,1.65,1.05)});t.add(an);let Us=[],$i=(Nt,vt)=>{let kn=M(Nt),qi=new Qt,Ri=new cn({toneMapped:!1,uniforms:{map:$e(kn),k:$e(1)},vertexShader:"varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float k; varying vec2 vU; void main(){ gl_FragColor=vec4(texture2D(map,vU).rgb*k,1.);
#include <colorspace_fragment>
}`}),Os=new ft(new Sn(vt.w,vt.h),Ri),pi=(da,Dr,pa,fr,Oc,ru,Bc)=>{let Bs=new ft(new Zn(da,Dr,pa),Bc);return Bs.position.set(fr,Oc,ru),qi.add(Bs),Bs},yn=.035;Os.position.z=.012,qi.add(Os),pi(vt.w+yn*2,vt.h+yn*2,.1,0,0,-.055,di);for(let[da,Dr,pa,fr]of[[vt.w+yn*2,yn,0,vt.h/2+yn/2],[vt.w+yn*2,yn,0,-vt.h/2-yn/2],[yn,vt.h,vt.w/2+yn/2,0],[yn,vt.h,-vt.w/2-yn/2,0]])pi(da,Dr,.03,pa,fr,.01,Kt);return pi(vt.w*.46,.045,.045,0,vt.h/2+.2,.17,Kt),pi(vt.w*.43,.012,.028,0,vt.h/2+.173,.175,us),pi(.02,.02,.22,0,vt.h/2+.19,.06,Kt),qi.userData={pic:Os,M:Ri,t:kn,w:vt.w,h:vt.h},e.initTexture(kn),qi},Vi=Nt=>{an.clear();let vt=hi();Us=Nt.map((Ri,Os)=>{let pi=$i(Ri,vt);return pi.position.set(fn,vt.y,vt.z[Os]),pi.rotation.y=-Math.PI/2,an.add(pi),pi});let kn=vt.z[2]-vt.z[0]+vt.w,qi=y(1024,Math.max(64,Math.round(1024*vt.h/kn)),Ri=>{Ri.fillStyle="#000",Ri.fillRect(0,0,1024,1024),Nt.forEach((Os,pi)=>{let yn=1024/kn;Ri.drawImage(Os,(vt.z[pi]-vt.z[0])*yn,0,vt.w*yn,vt.h*yn)})});qi.flipY=!1,gt.PT.value=qi,gt.pg.value.set((vt.z[0]+vt.z[2])/2,kn,vt.y,-vt.h),an.updateMatrixWorld(!0)};Vi(Je),[D,ye,...Object.values(yt)].forEach(Nt=>e.initTexture(Nt));let Wi=new ft(new $o(.17,.2,56),new Ln({color:"#E8E0D0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Wi.rotation.x=-Math.PI/2,Wi.position.y=.012,Wi.visible=!1,t.add(Wi);let ii=[];return{U:gt,room:st,common:Ct,wallP:ht,parts:Ft,hang:Vi,behind:(Nt,vt)=>{let kn=$i(Nt,{w:2.2,h:1.4666666666666668});kn.position.set((vt-1)*2.58,2.55,-.06),kn.rotation.y=Math.PI,t.add(kn),kn.updateMatrixWorld(!0),ii[vt]=kn,C(kn.userData.t)},glow:Nt=>{C(Nt),gt.LK.value=Nt},ring:Wi,backs:ii,get panels(){return Us}}},hi=()=>{let E=Ut<1,D=E?1.02:2.45,W=E?D*844/390:D*900/1440,me=E?.2:.34,fe=-o;return{w:D,h:W,y:E?2.48:2.55,z:[-1,0,1].map(ye=>fe+ye*(D+me)),span:D*3+me*2}},Tt,jt,Ut,en=1,_t=[],un=[],ui=E=>D=>{let W=0;for(;W<E.length-2&&D>E[W+1][0];)W++;let me=E[W],fe=E[W+1],ye=Cn((D-me[0])/(fe[0]-me[0])),Je=ye*ye*ye*(ye*(ye*6-15)+10);return me.map((yt,$e)=>Di(yt,fe[$e],Je))},pn=()=>{Tt=i.clientWidth,jt=i.clientHeight,Ut=Tt/jt,e.setPixelRatio(en),e.setSize(Tt,jt,!1);let E=Ut<1?60:47,D=Math.tan(E*Math.PI/360),W=r-.02,me=W-Math.min(l/1.1,c/1.1/Ut)/(2*D),fe=Math.max(7.9,c*(Ut<1?1.41:1.05)/(2*D*Ut)),ye=Ut<1?fe:Math.max(fe,c/Math.max(.3,1-2*Math.min(330,Tt*.3)/Tt)/(2*D*Ut)),Je=Math.max(.35,r-ye),yt=fe>r-.37?2*Math.atan(c*(Ut<1?1.41:1.05)/(2*Ut*(r-.37)))*180/Math.PI:E,$e=Ut<1?1.45:2.2;Ze.size(i.width,i.height,Ut),De&&De.size(Ut),Ut<1!==ue&&(ue=Ut<1,ot&&Promise.all([rt(),R(`s${Ke()}`)]).then(([ht,sn])=>{ot.hang(ht),ot.U.LS.value=sn}).catch(()=>{}));let gt=hi(),Ct=-3.9,st=a-.4-Ct,_n=Math.max(gt.span*1.1/2/(st*Ut),gt.h*(Ut<1?1.5:1.75)/2/st),Ft=2*Math.atan(_n)*180/Math.PI;un=ht=>{let sn=Mt(ht),fn=Cn((ht-nt[0])/(nt[1]-nt[0])),an=fn*fn*fn*(fn*(fn*6-15)+10);return an<=0?sn:[ht,Di(sn[1],o,an),Di(sn[2],gt.y-(Ut<1?.3:.12),an),2*Math.atan(Di(Math.tan(sn[3]*Math.PI/360),_n,an))*180/Math.PI,Ct*an,-Math.PI/2*an]};let Mt=ui([[5,me,h,E],[5.56,Je,$e,yt],[9,Je,$e,yt]]);Et&&(Et.size(Ut),Se=Et.zr),_t=cr("main section").map(ht=>(ht.style.height=ht.dataset.h+"vh",{e:ht,caps:cr(".cap",ht).map(sn=>({c:sn,a:+(sn.dataset.in||0),b:+(sn.dataset.out||1),o:-1}))})),_t.forEach(ht=>{ht.y=ht.e.offsetTop,ht.h=ht.e.offsetHeight})},Bn=[Math.min(devicePixelRatio||1,cs?2:1.75),1.4,1.15,.95,.78].filter((E,D,W)=>!D||E<W[0]),In=0,Si=0,wi=0;en=Bn[0],pn();let Fi=new URLSearchParams(location.search).has("full"),Ei=E=>{Fi||(Si=Cn(Si+(E>21?E/16:-1.2),0,200),Si>90&&In<Bn.length-1&&(en=Bn[++In],Si=0,Ze.level(In),pn()))};addEventListener("resize",()=>{(i.clientWidth!==Tt||i.clientHeight!==jt)&&pn()});let fi=E=>{let D=_t.length-1;for(let W=D;W>=0;W--)if(E>=_t[W].y)return W+Cn((E-_t[W].y)/(W===D?Math.max(1,_t[W].h-innerHeight):_t[W].h));return 0},S=E=>{let D=Math.min(_t.length-1,Math.floor(E));return _t[D].y+(E-D)*(D===_t.length-1?_t[D].h-innerHeight:_t[D].h)},z=+bt("#camera").dataset.h,se=+bt("#room").dataset.h,Z=[3.42,3.8],Q=E=>{let D=E<3?(E-3)*z:(E-3)*se,W=Cn((D+34)/(34+.37*se)),me=W*W*W*(W*(W*6-15)+10),fe=Cn((E-Z[0])/(Z[1]-Z[0])),ye=Di(-.06,1,me),Je=E>re[0]?1-Re(E)/Se:1;return[E>re[0]?Je:ye,Di(fe,fe*fe*(3-2*fe),.5)]},Me=0,je=0,Fe=0,Ue=null,de={u:0,on:!1},At=.3,Gt=[6,7],nt=[8.16,8.86],Ot=E=>Gt.reduce((D,W)=>D+Cn((E-W)/At),0),vn=()=>Math.round(Math.min(Ot(Me),P))%d,Rt={on:!1,a:2,b:2,t0:0,at:2,busy:!1,now(){let E=Cn((performance.now()-this.t0)/650);return E>=1&&(this.a=this.b),{a:this.a,b:this.b,m:this.a===this.b?0:E*E*(3-2*E)}},async to(E,D){if(this.busy||E===this.b)return!1;this.busy=!0;let W=!1;try{await D(),this.a=this.b,this.b=E,this.t0=performance.now(),typeof E=="number"&&(this.at=E),this.on=W=!0,bn()}catch{}return setTimeout(()=>{this.busy=!1},W?660:0),W},go(E){let D=(this.at+E+la.length)%la.length;return this.to(D,()=>N[D]?0:K(D))},file(){return typeof this.b=="string"?this.b.slice(2):la[this.b]}},Yt=(()=>{let E=[...new Set(Ds.map(Ft=>Ft.c))],D=E.flatMap(Ft=>{let Mt=Ds.filter(ht=>ht.c===Ft);return[...Mt.filter(ht=>ht.w>=ht.h),...Mt.filter(ht=>ht.w<ht.h)]}),W=cs?960:1620,me=W/1.5,fe=new Map,ye={},Je=new O(1,1,1),yt={},$e=0,gt=Ft=>{let Mt=document.createElement("canvas");Mt.width=12,Mt.height=8;let ht=Mt.getContext("2d",{willReadFrequently:!0});ht.drawImage(Ft,0,0,12,8);let sn=ht.getImageData(0,0,12,8).data,fn=[0,0,0];for(let an=0;an<sn.length;an+=4)for(let di=0;di<3;di++)fn[di]+=(sn[an+di]/255)**2.2/96;return fn.map(an=>an+.004)},Ct=Ft=>{let Mt=D[(Ft+D.length)%D.length],ht="b:"+Mt.f;if(fe.has(ht))return fe.get(ht);let sn=x(Mi(Mt.f,u)).then(fn=>{let an=document.createElement("canvas");an.width=W,an.height=me;let di=an.getContext("2d"),Kt=Math.min(W/fn.width,me/fn.height),us=fn.width*Kt,Us=fn.height*Kt;di.imageSmoothingQuality="high",di.fillStyle="#040404",di.fillRect(0,0,W,me),di.drawImage(fn,(W-us)/2,(me-Us)/2,us,Us),fn.close();let $i=gt(an),Vi=0,Wi=1e9;la.forEach((Qe,qt)=>{if(!I[qt]||!N[qt])return;let Nt=ye[qt]||(ye[qt]=gt(N[qt].image)),vt=$i.reduce((kn,qi,Ri)=>kn+Math.log(qi/Nt[Ri])**2,0);vt<Wi&&(Wi=vt,Vi=qt)});let ii=ye[Vi];yt[ht]=new O(...$i.map((Qe,qt)=>Cn(Qe/ii[qt],.25,3))),N[ht]=M(an),H[ht]=y(512,512,Qe=>{Qe.fillStyle="#000",Qe.fillRect(0,0,512,512),Qe.drawImage(an,128,128,256,256)}),I[ht]=I[Vi],C(N[ht]),C(H[ht])});return sn.catch(()=>fe.delete(ht)),fe.set(ht,sn),sn},st=()=>{let Ft=new Set([-1,0,1,2].map(Mt=>"b:"+D[($e+Mt+D.length)%D.length].f));for(let Mt of fe.keys())!Ft.has(Mt)&&Mt!==Rt.a&&Mt!==Rt.b&&N[Mt]&&(N[Mt].dispose(),H[Mt].dispose(),delete N[Mt],delete H[Mt],delete I[Mt],delete yt[Mt],fe.delete(Mt))},_n=async Ft=>{await new Promise(Mt=>setTimeout(Mt,720)),await Ct($e+Ft).catch(()=>{}),await Ct($e-Ft).catch(()=>{}),st()};return{list:D,q:Ft=>yt[Ft]||Je,get now(){return D[$e]},get at(){return $e},begin(){let Ft=Rt.file(),Mt=D.findIndex(ht=>ht.f===Ft);if($e=Math.max(0,Mt),_n(1),Mt<0)return this.show(0,1)},async show(Ft,Mt=1){Ft=(Ft+D.length)%D.length;let ht=$e;if(Rt.busy)return!1;$e=Ft;let sn=await Rt.to("b:"+D[Ft].f,()=>Ct(Ft));return sn?_n(Mt):$e=ht,sn},step(Ft){return this.show($e+Ft,Ft)},get nextC(){return E[(E.indexOf(D[$e].c)+1)%E.length]},skip(){return this.show(D.findIndex(Ft=>Ft.c===this.nextC))}}})(),bn=()=>{};function We(E){e.clear();let D=ot&&ot.U,W=E>=re[0]&&E<5?Re(E)-Se:-1,me=W>0;if(E>2.79&&E<5&&Et&&!me){let ye=e.toneMapping;e.toneMapping=Er,Et.draw(...Q(E),E>=3),e.toneMapping=ye}if(E>=5&&ot){let ye=Ot(E);ye=Math.min(ye,P);let Je=Math.min(d-1,Math.floor(ye)),yt=(Je+1)%d,$e=N[yt]?yt:Je,gt=ye-Je;if(D.A.value=N[Je],D.B.value=N[$e],D.PA.value=H[Je],D.PB.value=H[$e],D.LA.value=I[Je],D.LB.value=I[$e],D.m.value=gt*gt*(3-2*gt),D.QA.value=D.QB.value=Yt.q(0),Rt.on){let st=Rt.now();D.A.value=N[st.a],D.B.value=N[st.b],D.PA.value=H[st.a],D.PB.value=H[st.b],D.LA.value=I[st.a],D.LB.value=I[st.b],D.QA.value=Yt.q(st.a),D.QB.value=Yt.q(st.b),D.m.value=st.m}let Ct=un(E);if(D.sl.value=yi(8,8.7,E)*2.2,n.position.set(Ct[4]||0,Ct[2],-Ct[1]),n.rotation.set(0,Ct[5]||0,0),n.fov=Ct[3],n.aspect=Ut,Ue||Gn>.001){let st=Ue?Ue.at():{p:nu(0),e:.2*Gn*Gn*(3-2*Gn)};n.position.lerp(st.p,st.e),n.fov=2*Math.atan(Math.tan(Ct[3]*Math.PI/360))*180/Math.PI}de.u>0&&de.pose(),n.updateProjectionMatrix(),n.updateMatrixWorld(),e.render(t,n)}me?L(Math.min(1,W/Math.log(Y))):V=null,!j&&E<3?e.clear():E<2?_(E):E<3&&(De?(De.pose(Le(E)),e.toneMapping=Er,e.clearDepth(),e.render(De.sc,De.cam),e.toneMapping=ta):_(1.999));let fe=E>=5&&!ot||E>2.86&&E<5&&!Et||E>2.02&&E<3&&!De||E<3&&!j;fe!==Kn&&(Kn=fe,document.body.classList.toggle("wait",fe))}let Kn=!1,Wt=new ac,ls=new O,Hn=()=>{let E=ls.set(-c/2,l/2,0).applyMatrix4(ot.wallP.matrixWorld).project(n).clone(),D=ls.set(c/2,-l/2,0).applyMatrix4(ot.wallP.matrixWorld).project(n),W=(E.x+1)/2*Tt,me=(1-E.y)/2*jt;return{x:W,y:me,w:(D.x+1)/2*Tt-W,h:(1-D.y)/2*jt-me}};function lr(E,D){if(Me>=at-.01&&Me<2.03)return{f:Cc,a:1.5,rect:()=>{let ye=Math.max(Tt/1.5,jt);return{x:(Tt-ye*1.5)/2,y:(jt-ye)/2,w:ye*1.5,h:ye}}};if(V){if(V.css<38||!$)return null;let ye=Math.floor((V.x+(E+1)/2*V.w)*Y),Je=Math.floor((V.y+(1-D)/2*V.h)*Y);if(ye<0||Je<0||ye>=Y||Je>=Y)return null;let yt=$.data[(Je*$.width+ye+Y)*4],$e=Ds[yt];return{f:$e.f,a:$e.w/$e.h,cell:[ye,Je],rect:()=>V?{x:(ye/Y-V.x)/V.w*Tt,y:(Je/Y-V.y)/V.h*jt,w:V.css,h:V.css/1.5}:null}}if(Me>=3.2&&Me<5&&Et){let ye=Et.hit(E,D,Tt,jt);return ye&&{f:Ld[ye.n],a:1.5,rect:ye.rect}}if(Me<5||Me>8.2||!ot)return null;let{wallP:W,parts:me}=ot;Wt.setFromCamera(ls.set(E,D,0),n);let fe=Wt.intersectObjects([W,...Object.values(me)],!1)[0];return fe&&fe.object===W?{f:uo[vn()],a:1.5,rect:Hn}:null}let Ni=new tt,hs=!1,Vt=null;addEventListener("pointermove",E=>{Ni.set(E.clientX/Tt*2-1,1-E.clientY/jt*2),hs=E.pointerType==="mouse"},{passive:!0}),addEventListener("pointerdown",E=>{Vt=[E.clientX,E.clientY]}),addEventListener("click",E=>{if(E.target.closest("a,button,#view,#label,#credit,#panels,#jump")||Od||!Vt||Math.hypot(E.clientX-Vt[0],E.clientY-Vt[1])>8||E.target.closest("#dots,#card,#tour,#print"))return;let D=lr(E.clientX/Tt*2-1,1-E.clientY/jt*2);if(de.on)return de.tap(E);D&&(Yi(),Pd(D.f,D.a,D.rect))});let jn={top:0,end:9},Ti=bt("#play"),nn=!1,xn=0,Ai=E=>{de.drop&&de.drop(),scrollTo(0,E),je=scrollY,Fe=0,Me=fi(je)},Yi=()=>{nn&&(nn=!1,Ti.textContent="Play")};Ti.onclick=()=>{if(nn)return Yi();nn=!0,Ti.textContent="Pause",xn=scrollY,fi(xn)>8.95&&(Ai(0),xn=0)};for(let E of["wheel","touchstart"])addEventListener(E,Yi,{passive:!0});addEventListener("keydown",E=>{/Arrow|Page|Home|End/.test(E.key)&&Yi()}),cr('a[href="#top"]').forEach(E=>E.addEventListener("click",D=>{D.preventDefault(),Yi(),On.wipe(()=>Ai(0))}));let tu=cr("#panels a"),Hd=new O,Gd=E=>{let{w:D,h:W}=E.userData,me=Hd.set(-D/2,W/2,.012).applyMatrix4(E.matrixWorld).project(n).clone(),fe=Hd.set(D/2,-W/2,.012).applyMatrix4(E.matrixWorld).project(n);return{x:(me.x+1)/2*Tt,y:(1-me.y)/2*jt,w:(fe.x-me.x)/2*Tt,h:(me.y-fe.y)/2*jt}},a0=()=>{let E=ot&&Me>8.74,D=E?yi(8.74,8.88,Me)*(Ue?0:Cn(1-de.u*4)):0,W=bt("#panels");W.style.opacity=D,W.classList.toggle("live",D>.02),bt("#credit").style.opacity=D,bt("#credit").classList.toggle("live",D>.02);{let me=D*(1-Cn(Gn*6)),fe=bt("#look");fe.style.opacity=me,fe.classList.toggle("live",me>.3)}D>0&&ot.panels.forEach((me,fe)=>{let ye=Gd(me),Je=tu[fe];Je.style.transform=`translate(${ye.x.toFixed(1)}px,${ye.y.toFixed(1)}px)`,Je.style.width=ye.w.toFixed(1)+"px",Je.style.height=ye.h.toFixed(1)+"px"})},nu=E=>{let D=ot.panels[E],{w:W,h:me}=D.userData,fe=Math.tan(un(9)[3]*Math.PI/360),ye=Math.min(W/(2*fe*Ut),me/(2*fe))*.998;return new O(a-.412-ye,D.position.y+me/2-fe*ye,D.position.z)},Ic=E=>E*E*E*(E*(E*6-15)+10),Vd=(E,D,W,me=0)=>{let fe=ot.panels[E],ye=performance.now(),Je=950,yt=nu(E),$e=!1;Ue={at:()=>{let gt=Cn((performance.now()-ye)/Je),Ct=D>0?gt:1-gt,st=me?Di(me,1,gt*gt*(3-2*gt)):Ic(Ct);return fe.userData.M.uniforms.k.value=1,gt>=1&&!$e&&($e=!0,D<0&&(Ue=null),W&&W()),{p:yt,e:st}}}},iu=(E,D)=>{Ue||!ot||(Yi(),Vd(E,1,()=>{try{sessionStorage["room-in"]=E}catch{}setTimeout(()=>Ud(tu[E].href),30)},D))};tu.forEach((E,D)=>{E.addEventListener("click",me=>{r0(me)||(me.preventDefault(),iu(D))});let W=me=>()=>{ot&&ot.panels[D]&&!Ue&&(ot.panels[D].userData.M.uniforms.k.value=me)};E.addEventListener("pointerenter",W(1.25)),E.addEventListener("focus",W(1.25)),E.addEventListener("pointerleave",W(1)),E.addEventListener("blur",W(1))}),addEventListener("pageshow",E=>{E.persisted&&(On.reset(),Ue&&Vd(+(sessionStorage["room-in"]||0),-1))});let Gn=0,ni=0,ys=!1,po=0,Pc=0,Lr=null,Ns=bt("#pull"),Wd=bt("span",Ns),o0=bt(".v",Ns),ua=()=>!de.on&&de.u===0&&fi(scrollY)>8.998&&Me>8.97;addEventListener("wheel",E=>{let D=performance.now(),W=D-po;if(po=D,!ua()||!wn.hidden||Ue||E.ctrlKey){ni=0,ys=!1;return}if(E.deltaY<0){ni=Math.max(0,ni+E.deltaY/500);return}if(!ys&&W<140&&D-Pc<900)return;ys=!0;let me=E.deltaMode===1?33:E.deltaMode===2?innerHeight:1;ni=Math.min(1,ni+Math.min(110,E.deltaY*me)/1e3)},{passive:!0}),addEventListener("touchstart",E=>{Lr=null,ni=0,ys=E.touches.length===1&&!E.target.closest("#parts,#view")},{passive:!0}),addEventListener("touchmove",E=>{if(!ys||Ue||!wn.hidden)return;if(!ua()){Lr=null,ni=0;return}let D=E.touches[0].clientY;Lr===null&&(Lr=D),ni=Cn((Lr-D-12)/(innerHeight*.3))},{passive:!0});let su=()=>{let E=Gn>.97&&ni>=1;ys=!1,Lr=null,ni=0,E&&iu(0,.2)};addEventListener("touchend",()=>{ys&&su()},{passive:!0}),addEventListener("touchcancel",()=>{ys=!1,ni=0});let Lc=!1;addEventListener("keydown",E=>{!/^(ArrowDown|PageDown| )$/.test(E.key)||!ua()||!wn.hidden||E.target.closest("a,button")||performance.now()-Pc<500||(Lc=ys=!0,ni=Math.min(1,ni+(E.repeat?.045:.2)))}),addEventListener("keyup",()=>{Lc&&(Lc=!1,su())});let c0=E=>{let D=performance.now();if(ua()||(Pc=D),ys&&!Lc&&Lr===null&&po&&D-po>240&&(po=0,su()),Ue){Ns.style.opacity=0,Gn=0;return}Gn+=Cn((ni-Gn)*(1-Math.exp(-E/110)),-.05,E/480),Gn<.001&&!ni&&(Gn=0),ni>=1&&Gn>.985&&(Gn=1);let W=ua()&&!Gn&&D-Pc>700?1:0;Ns._o=(Ns._o||0)+((Gn?1:W*.85)-(Ns._o||0))*(1-Math.exp(-E/120)),Ns.style.opacity=Ns._o.toFixed(3),o0.style.strokeDashoffset=(1-Gn).toFixed(4);let me=Gn>.97;Ns.classList.toggle("full",me);let fe=me?"Let go to open the Archive":"Keep scrolling for the Archive";Wd.textContent!==fe&&(Wd.textContent=fe)};{let D=[-1.5,1.7,-o],W=-Math.PI/2,me=bt("#look"),fe=bt("#roam"),ye=bt("span",fe),Je=bt("#roam > button"),yt=matchMedia("(hover: none)").matches,$e=yt?2.2:1.8,gt=5.2;ye.textContent=yt?"Drag to look around. Tap the floor to walk, tap things to use them.":"Scroll or drag to look around. Click the floor to walk, click things to use them.";let Ct=new O,st=new O,_n=new O,Ft=new O,Mt=W,ht=W,sn=0,fn=0,an=0,di=0,Kt=null,us=null,Us=null,$i=0,Vi=0,Wi=0,ii=null,Qe=null,qt=null,Nt=null,vt=5.2,kn=null,qi=(ae,pe,Ge,qe,It)=>{let $t=ae-pe,Jt=(Ge+qe*$t)*It,ln=Math.exp(-qe*It);return[pe+($t+Jt)*ln,(Ge-qe*Jt)*ln]},Ri=()=>Math.tan((Ut<1?72:56)*Math.PI/360),Os=()=>{if(Qe&&Qe.lens)return Qe.lens();let ae=Ri();if(Qe||Ut>=1)return ae;let pe=Math.abs(Math.atan2(Math.sin(Mt),Math.cos(Mt)));return Di(ae,Cn(c*1.05/(2*(r+Ct.z)*Ut),ae,.95),1-yi(.25,.85,pe))},pi=ae=>Mt+((ae-Mt+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,yn=async()=>{for(let ae=0;ae<250;ae++){if(performance.now()-Nc>350&&Math.abs(Fe)<4&&!Ue&&(de.on?de.u===1&&!Kt&&Math.abs(an)+Math.abs(di)+_n.length()<.03:!de.u))return;await new Promise(Ge=>setTimeout(Ge,60))}},da=[[-1.35,-4.75,1.05],[-.35,-5.15,1],[1.55,-6.3,.75],[-4,-12,.85],[3.6,-11.7,.85],[-.65,-9.15,.62],[0,-9.15,.62],[.65,-9.15,.62]],Dr=(ae,pe)=>(pe=Cn(pe,Ut<1?-8.28:-9.8,Ut<1?-3.4:-3.1),[Cn(ae,pe<-6.2?-2.1:-3.5,2),pe]),pa=(ae,pe)=>da.some(([Ge,qe,It])=>Math.hypot(ae-Ge,pe-qe)<It-.001),fr=(ae,pe)=>{[ae,pe]=Dr(ae,pe);for(let Ge=0;Ge<4;Ge++){for(let[qe,It,$t]of da){let Jt=ae-qe,ln=pe-It,Ui=Math.hypot(Jt,ln)||.001;Ui<$t&&(ae=qe+Jt/Ui*$t,pe=It+ln/Ui*$t)}[ae,pe]=Dr(ae,pe)}if(pa(ae,pe))for(let Ge=.2;Ge<4;Ge+=.2)for(let qe=0;qe<16;qe++){let It=Dr(ae+Math.cos(qe*.3927)*Ge,pe+Math.sin(qe*.3927)*Ge);if(!pa(...It))return It}return[ae,pe]},Oc=(ae,pe)=>{let[Ge,qe]=fr(ae,pe);Qe&&vo(),st.set(Ge,1.7,qe),vt=gt},ru=()=>(qt||(qt=e0({R:e,scene:t,ready:ot,src:Mi,image:x,tex:M,note:fo,deck:Yt,title:pe=>{let Ge=fo(pe);return Ge?Ge.t:Dd(pe)},LIB:Ds,ani:s,phone:cs,calm:yn,W:a,root:Dn,V:Un,pages:Id,open:(pe,Ge,qe)=>Pd(pe,Ge,qe||(()=>null)),rect:(pe,Ge,qe)=>Hc(pe,Ge,qe),asp:()=>Ut,tan:Ri,slide:{go:pe=>Rt.go(pe),home:()=>typeof Rt.b=="string"?Rt.go(0):0,get at(){return Rt.at},rect:()=>Hc(ot.wallP,c,l)()},again:()=>Qe&&kc(Qe),leave:pe=>On.close(()=>Ud(pe)),shot:x0,gear:async()=>{let[pe,Ge,qe,It,$t]=await Promise.all([fetch(`${Dn}gear.bin${Un}`,{signal:AbortSignal.timeout(6e4)}).then(ln=>{if(!ln.ok)throw new Error("gear");return ln.arrayBuffer()}),x(`${Dn}lshelf.webp${Un}`),x(Mi("Japan/IMG_5931",480)),x(`${Dn}tex/desk.webp${Un}`),x(`${Dn}tex/grain.webp${Un}`)]);await yn();let Jt=Yg(pe);return await Te(),$g(e,Jt,{desk:M(It),grain:J($t),light:M(Ge,{data:!0}),screen:M(qe),ani:s})},body:()=>De.copy()[0]}),qt.AL.on=bn,qt.all.then(async()=>{await yn(),e.compileAsync&&await e.compileAsync(t,n).catch(()=>{}),ep()})),qt.all);de.load=()=>Us||!ot||(Us=hn.catch(()=>{}).then(yn).then(()=>Promise.all([R("bk"),R("lp"),...t0.map(ae=>x(Mi(ae,960)))])).then(async([ae,pe,...Ge])=>{C(pe),ot.U.LM.value=pe;for(let qe=0;qe<Ge.length;qe++)await yn(),ot.behind(Ge[qe],qe),await new Promise(It=>setTimeout(It,60));await yn(),ot.glow(ae),$i=.001,await ru()}).catch(ae=>{console.warn(ae),Us=null})),de.quiet=yn,de.enter=ae=>{de.on||Ue||!ot||!(ae===!0||ua())||(Yi(),ae===!0&&(de.u=1),de.load(),us=null,de.on=!0,de.sy=scrollY,Rt.a=Rt.b=Rt.at=vn(),Mt=ht=W,sn=fn=an=di=0,Ct.set(...D),st.copy(Ct),_n.set(0,0,0),Vi=0,fe.classList.add("on"),ye.style.opacity="",document.body.classList.add("roam"),Je.focus({preventScroll:!0}),ep())};let Bc=()=>{de.on=!1,Kt=null,Qe=null,bn(),fe.classList.remove("on"),document.body.classList.remove("roam"),document.documentElement.style.cursor="",ot&&(ot.ring.visible=!1)};de.leave=ae=>{de.on&&(Qe&&Qe.leave&&Qe.leave(),Bc(),us=ae||null,Mt-=2*Math.PI*Math.round((Mt-W)/(2*Math.PI)),ht=Mt,fn=0,st.copy(Ct),ae||me.focus({preventScroll:!0}))},de.drop=()=>{de.on&&(Qe&&Qe.leave&&Qe.leave(),Bc()),de.u=0,us=null,Rt.on=!1},de.pose=()=>{let ae=Ic(de.u);n.position.lerp(Ct,ae),n.rotation.set(sn*ae,Di(n.rotation.y,Mt,ae),0),n.fov=2*Math.atan(Di(Math.tan(n.fov*Math.PI/360),Bs,ae))*180/Math.PI},de.step=ae=>{let pe=ae/1e3;if($i>0&&$i<1&&($i=Math.min(1,$i+pe*1.4)),ot&&(ot.U.kl.value=$i*2.2*Ic(de.u)),!de.on&&!de.u)return;if(qt&&qt.step(ae),de.on&&fi(scrollY)<8.97&&de.leave(),de.u=Cn(de.u+(de.on?pe:-pe)/.95),!de.u&&(Rt.on=!1,us)){let qe=us;us=null,qe()}let Ge=Kt?34:Qe?5:12;{let qe=Os();Bs=de.u<.05?qe:Bs+(qe-Bs)*(1-Math.exp(-ae/230))}[Mt,an]=qi(Mt,ht,an,Ge,pe),[sn,di]=qi(sn,fn,di,Ge,pe);for(let qe of["x","y","z"])[Ct[qe],_n[qe]]=qi(Ct[qe],st[qe],_n[qe],vt,pe);if(ot){let qe=ot.ring,It=!Qe&&Math.hypot(Ct.x-st.x,Ct.z-st.z)>.25,$t=de.on&&de.u>.9&&!Qe&&(It||ii&&ii.floor)?1:0;Wi+=($t-Wi)*(1-Math.exp(-ae/90)),qe.visible=Wi>.01,qe.material.opacity=Wi*.75,It?qe.position.set(st.x,.012,st.z):ii&&ii.floor&&qe.position.set(ii.x,.012,ii.z)}g0()};let Bs=Ri(),Zd=0,Fr=bt("#card"),Qd=bt("#dots"),m0=bt("#tour");bn=()=>{let ae=de.on&&Qe&&Qe.card;if(Fr.classList.toggle("on",!!ae),fe.classList.toggle("busy",!!ae),!ae)return;let pe=Qe.card(),Ge=Fr.contains(document.activeElement)?document.activeElement.textContent:null;bt("h2",Fr).textContent=pe.t,bt("p",Fr).textContent=pe.p;let qe=([Jt,ln,Ui,fs])=>{let dr=document.createElement("button");return dr.type="button",dr.textContent=Jt,dr.disabled=!!Ui,fs&&(dr.className="soft"),dr.onclick=()=>{ln(),setTimeout(bn,0)},dr},It=pe.b.map(qe),$t=qe([pe.end||"Step back",()=>vo()]);$t.className="back",bt(".row",Fr).replaceChildren(...It,$t),Ge&&([...It,$t].find(ln=>ln.textContent===Ge&&!ln.disabled)||$t).focus({preventScroll:!0})};let kc=ae=>{let pe=ae.pose();st.copy(pe.p),ht=pi(pe.yaw),fn=pe.pit,vt=3.8},zc=(ae,pe)=>{if(ae.act){Qe&&vo(),ae.act();return}if(Qe===ae){ae.tap&&pe&&ae.tap(pe),setTimeout(bn,0);return}Qe&&Qe.leave&&Qe.leave(),Qe||(Nt=[st.x,st.z,ht]),Qe=ae,ae.enter&&ae.enter(pe),kc(ae),Vi=3,ye.style.opacity=0,bn()},vo=()=>{if(!Qe)return;Qe.leave&&Qe.leave();let ae=[st.x,st.z];Qe=null,fn=0,vt=gt;let[pe,Ge]=fr(...Nt||ae);st.set(pe,1.7,Ge),Nt&&(ht=pi(Nt[2])),Nt=null,bn(),Fr.contains(document.activeElement)&&Je.focus({preventScroll:!0})},au=0,ep=()=>{if(!qt||au===qt.spots.length)return;au=qt.spots.length;let ae=["bench","gear","album","projector","lamp","globe","tripod","prints"],pe=qt.spots.slice().sort((Ge,qe)=>ae.indexOf(Ge.id)-ae.indexOf(qe.id));Qd.replaceChildren(...pe.map(Ge=>{let qe=document.createElement("button");return qe.type="button",qe.tabIndex=-1,qe.innerHTML="<i></i><span></span>",qe.lastChild.textContent=Ge.name,qe.onclick=()=>Ge.act?Ge.act():zc(Ge),Ge.el=qe,qe})),m0.replaceChildren(...pe.map(Ge=>{let qe=document.createElement("button");return qe.type="button",qe.textContent=Ge.name,qe.onclick=()=>{if(!Ge.act)return zc(Ge);Ge.act();let It=Ge.dot,$t=Ct.x-It.x,Jt=Ct.z-It.z;ht=pi(Math.atan2($t,Jt)),fn=0},qe}))},g0=()=>{if(!qt||!au)return;let ae=de.on&&de.u>.9&&!Qe&&wn.hidden?1:0;if(Qd.classList.toggle("on",!!ae),!!ae)for(let pe of qt.spots){if(!pe.el)continue;let Ge=Ft.copy(pe.dot).project(n),qe=pe.dot.distanceTo(n.position),It=Ge.z<1&&Math.abs(Ge.x)<1.02&&Math.abs(Ge.y)<1.02,$t=Math.abs(Ge.x)<.55&&qe<9?1:0;pe.el.style.opacity=It?1:0,pe.el.style.pointerEvents=It?"auto":"none",pe.el.classList.toggle("near",!!$t),It&&(pe.el.style.transform=`translate(${((Ge.x+1)/2*Tt).toFixed(1)}px,${Math.max(118,(1-Ge.y)/2*jt).toFixed(1)}px)`)}},Hc=(ae,pe,Ge)=>()=>{let qe=[],It=[];for(let[ln,Ui]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let fs=Ft.set(ln*pe/2,Ui*Ge/2,0).applyMatrix4(ae.matrixWorld).applyMatrix4(n.matrixWorldInverse);if(fs.z>-.05)return null;fs.applyMatrix4(n.projectionMatrix),qe.push((fs.x+1)/2*Tt),It.push((1-fs.y)/2*jt)}let $t=Math.min(...qe),Jt=Math.min(...It);return{x:$t,y:Jt,w:Math.max(...qe)-$t,h:Math.max(...It)-Jt}},ou=(ae,pe)=>{Wt.setFromCamera(Ft.set(ae,pe,0),n);let Ge=new Map,qe=[];if(qt)for(let si of qt.spots)for(let pr of si.hit)Ge.set(pr,si),qe.push(pr);let It=[ot.wallP,...ot.panels.map(si=>si.userData.pic),...ot.backs.map(si=>si.userData.pic),...Object.values(ot.parts).filter(si=>si.visible),...qe],$t=Wt.intersectObjects(It,!1).find(si=>Ge.has(si.object)||!qt||!["lamp","shade","brass","steel","ring","seat","leather","paper"].some(pr=>ot.parts[pr]===si.object));if(!$t)return null;let Jt=$t.object,ln=It.indexOf(Jt),Ui=ot.panels.length;if(Ge.has(Jt))return{spot:Ge.get(Jt),object:Jt,point:$t.point};if(!ln){let si=Rt.file(),pr=Ds.find(y0=>y0.f===si),hu=pr?pr.w/pr.h:1.5;return{f:si,a:hu,rect:Hc(Jt,Math.min(c,l*hu),Math.min(l,c/hu))}}if(ln<=Ui)return{panel:ln-1};if(ln<=Ui+ot.backs.length){let si=ot.backs[ln-Ui-1].userData;return{f:t0[ln-Ui-1],a:1.5,rect:Hc(Jt,si.w,si.h)}}if(Jt!==ot.parts.floor)return null;let[fs,dr]=fr($t.point.x,$t.point.z);return{floor:!0,x:fs,z:dr}},bo=null;de.find=ou,de.hover=()=>{if(Kt||!wn.hidden||++jd%4)return;ii=ou(Ni.x,Ni.y);let ae=ii&&ii.spot;if(bo&&bo!==ae&&bo.hover&&bo.hover(null),ae&&ae.hover&&ae.hover(ii.object),bo=ae,document.documentElement.style.cursor=ii?"pointer":"grab",qt)for(let pe of qt.spots)pe.el&&pe.el.classList.toggle("hot",pe===ae)},de.tap=ae=>{if(!wn.hidden||de.u<.6)return;let pe=ou(ae.clientX/Tt*2-1,1-ae.clientY/jt*2);if(pe){if(pe.spot)return pe.spot.id==="prints"&&!Qe&&pe.spot.hit.includes(pe.object)&&Ct.distanceTo(pe.point)<3.2?pe.spot.tap(pe):zc(pe.spot,pe);pe.floor?(Oc(pe.x,pe.z),Vi|=1,cu()):pe.panel>=0?de.leave(()=>iu(pe.panel)):Pd(pe.f,pe.a,pe.rect)}};let mi=bt("#print"),v0=bt("img",mi),b0=bt("a",mi),Gc=()=>{mi.hidden=!0,document.body.classList.remove("lock"),mi._u&&(URL.revokeObjectURL(mi._u),mi._u=null),Pr&&Pr.isConnected&&Pr.focus({preventScroll:!0})},x0=ae=>{if(kn)return;let pe=bt("#flash");Pr=document.activeElement,pe.classList.add("on"),kn=setTimeout(()=>{requestAnimationFrame(()=>{let It=[n.position.clone(),n.rotation.clone(),n.fov,n.aspect];e.setPixelRatio(1),e.setSize(1500,1e3,!1),n.position.copy(ae.p);{let ln=ae.p.x-ae.to.x,Ui=ae.p.y-ae.to.y,fs=ae.p.z-ae.to.z;n.rotation.set(-Math.atan2(Ui,Math.hypot(ln,fs)),Math.atan2(ln,fs),0)}n.fov=44,n.aspect=1.5,n.updateProjectionMatrix(),n.updateMatrixWorld(),e.clear(),e.render(t,n);let $t=document.createElement("canvas");$t.width=1680,$t.height=1330;let Jt=$t.getContext("2d");Jt.fillStyle="#f1ece1",Jt.fillRect(0,0,1680,1330),Jt.drawImage(i,90,90,1500,1e3),Jt.fillStyle="#2b241c",Jt.textBaseline="middle",Jt.font='400 58px "Cormorant Garamond",Georgia,serif',Jt.fillText("A visit to the room",90,1210),Jt.textAlign="right",Jt.fillStyle="#74685a",Jt.font="400 28px Inter,Arial,sans-serif",Jt.fillText("alstonshi.com",1590,1212),n.position.copy(It[0]),n.rotation.copy(It[1]),n.fov=It[2],n.aspect=It[3],pn(),We(Me),pe.classList.remove("on"),$t.toBlob(ln=>{kn=null,!(!ln||!de.on)&&(mi._u=URL.createObjectURL(ln),v0.src=b0.href=mi._u,mi.hidden=!1,document.body.classList.add("lock"),bt("button",mi).focus({preventScroll:!0}))},"image/jpeg",.92)})},110)};bt("button",mi).onclick=Gc,mi.addEventListener("click",ae=>{ae.target===mi&&Gc()}),de.shut=Gc;let cu=()=>{Vi===3&&(ye.style.opacity=0)},ma=(ae,pe=0)=>{ht+=ae;let Ge=Qe?1.35:.75;fn=Cn(fn+pe,-Ge,.75),Math.abs(ht-W)>.8&&(Vi|=2,cu())},_0=ae=>de.on&&wn.hidden&&mi.hidden&&!ae.target.closest("header,#roam,#jump,#view,#card,#print");addEventListener("wheel",ae=>{if(!de.on||ae.ctrlKey||ae.target.closest("#parts,#tour")||(ae.preventDefault(),!wn.hidden||!mi.hidden))return;let pe=ae.deltaMode===1?33:ae.deltaMode===2?innerHeight:1,Ge=Math.abs(ae.deltaX)>Math.abs(ae.deltaY)?ae.deltaX:ae.deltaY;if(Qe){if(Qe.album)Math.abs(Ge*pe)>12&&!Qe.album.busy&&Qe.album.flip(Ge>0?1:-1);else if(Qe.deck){let qe=performance.now();Math.abs(Ge*pe)>12&&qe-Zd>700&&(Zd=qe,Qe.deck.step(Ge>0?1:-1))}return}ma(-Math.max(-160,Math.min(160,Ge*pe))*.0042)},{passive:!1}),addEventListener("touchmove",ae=>{de.on&&wn.hidden&&!ae.target.closest("#parts,#tour,#card")&&ae.cancelable&&ae.preventDefault()},{passive:!1}),addEventListener("pointerdown",ae=>{!ae.isPrimary||!_0(ae)||(Kt={x:ae.clientX,y:ae.clientY,x0:ae.clientX,t:performance.now(),a:0,book:Qe&&Qe.album&&!Qe.album.busy?Qe.album:null},ii=null,document.documentElement.style.cursor="grabbing")}),addEventListener("pointermove",ae=>{if(!Kt||!ae.isPrimary)return;let pe=2*Ri()/jt,Ge=(ae.clientX-Kt.x)*pe,qe=(ae.clientY-Kt.y)*pe,It=performance.now();if(Kt.a=Di(Kt.a,(Kt.book?ae.clientX-Kt.x:Ge)/Math.max(4,It-Kt.t),.4),Kt.x=ae.clientX,Kt.y=ae.clientY,Kt.t=It,!(Qe&&Qe.deck)){if(Kt.book){Kt.book.drag((Kt.x-Kt.x0)/(Math.min(Tt,1100)*.62));return}Qe?Qe.free?ma(Ge,qe):ma(Ge*.35,qe*.35):ma(Ge*$e,qe*$e*.8)}});let lu=()=>{if(!Kt)return;let ae=performance.now()-Kt.t<60?Kt.a:0,pe=Kt.book,Ge=Kt.x-Kt.x0;if(Kt=null,Qe&&Qe.deck){Math.abs(Ge)>Math.min(60,Tt*.11)&&Qe.deck.step(Ge<0?1:-1),document.documentElement.style.cursor="grab";return}if(pe){pe.busy&&pe.drop(ae/Tt*60);return}de.on&&!Qe?(ma(Math.max(-1.5,Math.min(1.5,ae*190*$e))),document.documentElement.style.cursor="grab"):Qe&&!Qe.free&&kc(Qe)};addEventListener("pointerup",lu),addEventListener("pointercancel",lu),addEventListener("blur",lu),addEventListener("keydown",ae=>{if(!mi.hidden){ae.key==="Escape"&&(ae.preventDefault(),Gc());return}if(!de.on||!wn.hidden||!hr.hidden||ae.ctrlKey||ae.metaKey||ae.altKey)return;if(ae.key==="Escape"){Qe?vo():de.leave();return}if(ae.key===" "&&ae.target.closest("a,button"))return;let pe={ArrowLeft:[.62,0],ArrowRight:[-.62,0],ArrowUp:[0,1.9],ArrowDown:[0,-1.9]}[ae.key];if(!(!pe&&!/^(PageDown|PageUp|Home|End| )$/.test(ae.key))&&(ae.preventDefault(),!!pe)){if(Qe){if(Qe.album&&pe[0])Qe.album.flip(pe[0]>0?-1:1);else if(pe[0]){let qe=cr(".row button",Fr).filter(It=>/^(Previous|Next)/.test(It.textContent))[pe[0]>0?0:1];qe&&!qe.disabled&&qe.click()}else vo();return}pe[0]?ma(pe[0]):(Oc(st.x-Math.sin(ht)*pe[1],st.z-Math.cos(ht)*pe[1]),Vi|=1,cu())}}),me.onclick=de.enter,Je.onclick=()=>de.leave(),addEventListener("resize",()=>{if(de.on){if(scrollTo(0,S(9)),je=scrollY,Fe=0,!Qe){let[ae,pe]=fr(st.x,st.z);st.set(ae,1.7,pe)}Qe&&requestAnimationFrame(()=>Qe&&kc(Qe))}}),de.info=()=>({yaw:Mt,pit:sn,p:Ct.toArray(),u:de.u,on:de.on,backs:ot?ot.backs.length:0,spots:qt?qt.spots.map(ae=>ae.id):[],focus:Qe&&Qe.id,album:qt&&[qt.AL.sp,qt.AL.busy],slide:Rt.at,wall:Rt.b,deck:Yt.at,lens:Bs,lamp:ot&&ot.U.ml.value}),de.set=(ae,pe,Ge)=>{ht=Mt=ae,fn=sn=pe,Ge&&(Ct.set(...Ge),st.copy(Ct),_n.set(0,0,0))},de.use=ae=>zc(qt.spots.find(pe=>pe.id===ae))}let Dc=[["Opening",0],["Japan at night",.76],["Dotonbori",1.84],["Camera",2.16],["Photo album",3.38],["Pixels",4.2],["Japan",5.7],["China",6.4],["Taiwan",7.4],["Other pages",9]],Fc=bt("#again"),hr=bt("#parts"),mo=E=>{hr.hidden=!E,Fc.setAttribute("aria-expanded",E)};Dc.forEach(([E,D],W)=>{let me=document.createElement("li"),fe=document.createElement("button"),ye=new Image;fe.type="button",ye.width=240,ye.height=160,ye.alt="",ye.loading="lazy",ye.src=`${Dn}jump/${W}.webp${Un}`,fe.append(ye,E),fe.onclick=()=>{mo(!1),Fc.focus({preventScroll:!0}),Yi(),On.wipe(()=>Ai(S(D)))},me.append(fe),bt("ol",hr).append(me)}),Fc.onclick=()=>{mo(hr.hidden),hr.hidden||cr("button",hr).forEach((E,D)=>{Dc[D][1]<=Me+.02&&(D===Dc.length-1||Dc[D+1][1]>Me+.02)?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current")})},addEventListener("keydown",E=>{E.key==="Escape"&&!hr.hidden&&(mo(!1),Fc.focus({preventScroll:!0}))}),addEventListener("pointerdown",E=>{!hr.hidden&&!E.target.closest("#jump")&&mo(!1)});let qd=!1,l0=()=>{if(!qd){qd=!0;for(let E of[Id,"/styles.css"]){let D=document.createElement("link");D.rel="prefetch",D.href=E,document.head.append(D)}}},Jd=-1,ur=bt("#label"),h0=E=>E.split("/")[0],u0=E=>{if(E===Jd)return;Jd=E;let D=i0[E],W=h0(D.f),me=bt("a",ur);bt("h2",ur).textContent=D.t,bt(".place",ur).textContent=D.p,kd(bt(".exif",ur),D),me.href=`${Id}#/archive?country=${encodeURIComponent(W)}`,me.textContent=`All ${Ds.filter(fe=>fe.c===W).length} from ${W}`};function f0(E){_t.forEach((fe,ye)=>fe.caps.forEach(Je=>{let yt=E-ye,$e=.06,gt=Math.min(Je.a<=0?yt>=-.02?1:0:yi(Je.a,Je.a+$e,yt),1-yi(Je.b-$e,Je.b,yt));Je.o!==gt&&(Je.o=gt,Je.c.style.opacity=gt,Je.c.classList.toggle("live",gt>.02))}));let D=Math.min(Ot(E),P),W=D-Math.floor(D);u0(vn());let me=yi(5.46,5.56,E)*(1-yi(8.1,8.18,E))*(W>0&&W<1?Math.abs(1-2*W):1);ur._o!==me&&(ur._o=me,ur.style.opacity=me,ur.classList.toggle("live",me>.02)),a0();{let fe=E>.62;fe!==bt("#jump")._on&&(bt("#jump")._on=fe,bt("#jump").classList.toggle("on",fe),fe||mo(!1))}E>7.4&&(l0(),E>8.6&&de.load())}history.scrollRestoration="manual";try{let E=+sessionStorage[Nd];F?scrollTo(0,S(9)):On.back&&E>0?scrollTo(0,S(E)):scrollTo(0,0),delete sessionStorage[Nd]}catch{}if(s0=()=>Me.toFixed(3),je=scrollY,Me=fi(je),F){let E=0,D=fe=>fe.then(ye=>(On.load(.72*++E/3),ye)),W=fe=>fe().catch(()=>new Promise(ye=>setTimeout(ye,1200)).then(fe)),[me]=await Promise.all([D(Be.catch(()=>_e())),D(W(()=>K(2))),W(()=>fetch(Mi(Cc,u),{signal:AbortSignal.timeout(2e4)}).then(fe=>fe.blob())).then(fe=>Ve(fe)).then(fe=>{Xe=J(fe),ge.p.value=Xe})]);ne(),ot=Xn(...me),P=d-1,On.load(.78),await Te(),We(9)}else{for(let E of[0,.55,.8,1.1,1.3,1.5,1.7,1.8,1.85])We(E),await Te();On.load(.99)}{let E=F?[9]:[1.3,1.45,1.62],D=e.getContext(),W=new Uint8Array(4),me=ye=>{We(ye),D.readPixels(0,0,1,1,D.RGBA,D.UNSIGNED_BYTE,W)};for(let ye=performance.now()+140;performance.now()<ye;)me(F?9:1.35);let fe=0;for(let ye of E){let Je=1e9;for(let yt=0;yt<3;yt++){let $e=performance.now();me(ye),Je=Math.min(Je,performance.now()-$e)}fe=Math.max(fe,Je)}for(wi=fe;!Fi&&fe>12.5&&In<Bn.length-1&&(Bn[In+1]>.9||fe>26);)fe*=(Bn[In+1]/Bn[In])**1.6,en=Bn[++In];In&&(Ze.level(In),pn())}We(Me);let go=performance.now(),Xd=go,Kd=!1,jd=0,fa=window.__shot={get T(){return Me},yOf:S,go:E=>{Ai(S(E)),Me=E},jump:Ai,get pull(){return Gn},set pull(E){ni=Gn=E},set clock(E){w=E},info:()=>({T:Me,ratio:en,qi:In,bench:+wi.toFixed(1),ms:fa.ms,calls:e.info.render.calls,tri:e.info.render.triangles,have:P,at:Ze.pos&&Ze.pos.map(E=>+E.toFixed(1)),f:Ze.f,camera:!!De,pixels:ve,room:!!ot,px:V&&V.css}),hit:lr,city:Ze,turned:()=>De?De.angle(Le(Me)):0,bench:(E,D=12)=>{let W=e.getContext(),me=new Uint8Array(4);We(E),W.readPixels(0,0,1,1,W.RGBA,W.UNSIGNED_BYTE,me);let fe=performance.now();for(let ye=0;ye<D;ye++)We(E),W.readPixels(0,0,1,1,W.RGBA,W.UNSIGNED_BYTE,me);return(performance.now()-fe)/D},wall:()=>ot?Hn():null,get zr(){return Se},get book(){return Et},roam:de,settled:()=>Me<2?Ze.have:Me<3?!!De&&(Me<2.8||!!Et):Me<5?!!Et&&(Me<4||ve):!0,cityAt:Ce,zoomAt:Re,u:Le,panel:E=>ot?Gd(ot.panels[E]):null,get flying(){return!!Ue},zoomTo:(E,D)=>{Ue=D>0?{at:()=>({p:nu(E),e:Ic(D)})}:null},cam:()=>[...n.position.toArray(),n.rotation.x,n.rotation.y,n.rotation.z,n.fov],shown:vn,ms:0,size:()=>[i.width,i.height,i.clientWidth,i.clientHeight]},d0=matchMedia("(hover: none)").matches;function Yd(E){if(Od){e.dispose();return}if(requestAnimationFrame(Yd),document.hidden){go=E;return}let D=Math.min(120,E-go);go=E,fa.ms=Di(fa.ms,D,.05),E-Xd>4e3&&Ei(D),nn&&wn.hidden&&(xn+=D/1e3*jt*(Me<2?.4:.55),scrollTo(0,xn),fi(xn)>=9&&Yi());{let W=nn?20:d0?26:8,me=D/1e3,fe=je-scrollY,ye=(Fe+W*fe)*me,Je=Math.exp(-W*me);Fe=(Fe-W*ye)*Je,je=scrollY+(fe+ye)*Je,Math.abs(je-scrollY)<.05&&Math.abs(Fe)<2&&(je=scrollY,Fe=0),Me=fi(je)}if(c0(D),de.step(D),F&&!de.on&&Me<8.3&&we(),hs&&de.on)de.hover();else if(hs&&wn.hidden&&++jd%5===0){let W=!!lr(Ni.x,Ni.y);W!==Kd&&(Kd=W,document.documentElement.style.cursor=W?"pointer":"")}We(Me),f0(Me)}document.body.classList.add("ready"),Xd=go=performance.now(),requestAnimationFrame(Yd);let Nc=performance.now(),Uc=async()=>{if(!On.playing)for(let E=0;E<200;E++){if(Me>1.72||Math.abs(Fe)<4&&performance.now()-Nc>260)return;await new Promise(D=>setTimeout(D,60))}};if(addEventListener("scroll",()=>{Nc=performance.now()},{passive:!0}),F){de.enter(!0),On.load(.84);{let W=performance.now(),me=setInterval(()=>On.load(.84+.14*Math.min(1,(performance.now()-W)/2500)),80);await Promise.race([de.load(),new Promise(fe=>setTimeout(fe,6e3))]),clearInterval(me)}On.ready(),await On.opened,fa.loaded=!0,await(async()=>{if(u>960)for(let W=0;W<d;W++)await x(Mi(uo[W],u)).then(async me=>{await de.quiet();let fe=M(me),ye=N[W];C(fe),N[W]=fe,setTimeout(()=>ye.dispose(),200)}).catch(()=>{})})(),await G,ct=async()=>{for(let W=0;W<200&&Me>5&&!(Math.abs(Fe)<4&&performance.now()-Nc>260);W++)await new Promise(me=>setTimeout(me,60))};let D=W=>W().catch(()=>new Promise(me=>setTimeout(me,1500)).then(W));await D(xt),oe(),await ti,await D(Fn).catch(()=>{});{let W=Me;for(let me of[.55,1.3,1.7,2.4,3.3,4.3])await ct(),We(me),We(W),await Te()}fa.all=!0;return}let $d=(async()=>{{let E=await Be.catch(()=>new Promise(D=>setTimeout(D,1500)).then(()=>_e()));await Uc(),ot=Xn(...E)}{let E=Me;for(let D of[5.2,5.7,8.9])We(D);We(E)}await hn,await Uc();{let E=Me;for(let D of[2.1,2.4,2.6])We(D),await Te();We(E)}await ti,await Uc();{let E=Me;for(let D of[2.95,3.3,3.6,3.9])We(D),await Te();We(E)}})();ct=Uc,await Promise.race([$d,new Promise(E=>setTimeout(E,1600))]),On.ready(),await On.opened,await $d,await Fn().catch(()=>new Promise(E=>setTimeout(E,1500)).then(Fn).catch(()=>{}));{let E=Me;for(let D of[4.3,4.7])We(D);We(E)}let p0=E=>E().catch(()=>new Promise(D=>setTimeout(D,1500)).then(E));for(let E=2;E<d;E+=2)await Promise.all([E,E+1].filter(D=>D<d).map(D=>p0(()=>K(D)))),P=Math.min(d-1,E+1);if(u>960)for(let E=0;E<d;E++)await x(Mi(uo[E],u)).then(D=>{let W=M(D),me=N[E];C(W),N[E]=W,setTimeout(()=>me.dispose(),200)}).catch(()=>{});fa.loaded=!0}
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
