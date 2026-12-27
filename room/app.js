var fm=0,xf=1,dm=2;var ea=1,pm=2,no=3,Kn=0,Bn=1,xn=2,ta=0,io=1,na=2,bf=3,_f=4,bc=5;var ia=100,mm=101,gm=102,vm=103,xm=104,_c=200,sa=201,bm=202,_m=203,yc=204,Mc=205,ym=206,Mm=207,Sm=208,wm=209,Em=210,Tm=211,Am=212,Rm=213,Cm=214,Dl=0,Fl=1,Nl=2,Oa=3,Ul=4,Ol=5,kl=6,Bl=7,yf=0,Im=1,Pm=2,ts=0,Mf=1,Sf=2,wf=3,ra=4,Rr=5,Ef=6,Tf=7,tf="attached",Lm="detached",Af=300,aa=301,so=302,hh=303,uh=304,Pi=1e3,Ui=1001,Qi=1002,mn=1003,fh=1004;var oa=1005;var gn=1006,ro=1007;var li=1008;var Si=1009,Rf=1010,Cf=1011,ao=1012,oo=1013,xs=1014,Li=1015,Ki=1016,dh=1017,ph=1018,ca=1020,If=35902,Pf=35899,Lf=1021,Df=1022,Hi=1023,js=1026,sr=1027,mh=1028,gh=1029,Cr=1030,vh=1031;var xh=1033,Sc=33776,wc=33777,Ec=33778,Tc=33779,bh=35840,_h=35841,yh=35842,Mh=35843,Sh=36196,wh=37492,Eh=37496,Th=37488,Ah=37489,Ac=37490,Rh=37491,Ch=37808,Ih=37809,Ph=37810,Lh=37811,Dh=37812,Fh=37813,Nh=37814,Uh=37815,Oh=37816,kh=37817,Bh=37818,zh=37819,Hh=37820,Gh=37821,Vh=36492,Wh=36494,qh=36495,Jh=36283,Xh=36284,Rc=36285,Kh=36286;var Vr=2300,Wr=2301,Pl=2302,nf=2303,sf=2400,rf=2401,af=2402,Dm=2500;var Ff=0,Cc=1,co=2,Fm=3200;var jh=0,Nm=1,ns="",cn="srgb",ri="srgb-linear",qo="linear",an="srgb";var Ll=7680;var Um=519,Om=512,km=513,Bm=514,Nf=515,zm=516,Hm=517,Uf=518,Of=519,kf=35044;var Ic="300 es",Zi=2e3,ka=2001;function B0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gm(){let i=Ba("canvas");return i.style.display="block",i}var xp={},za=null;function Jo(...i){let e="THREE."+i.shift();za?za("log",e,...i):console.log(e,...i)}function Vm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=Vm(i);let e="THREE."+i.shift();if(za)za("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Rt(...i){i=Vm(i);let e="THREE."+i.shift();if(za)za("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){let e=i.join(" ");e in xp||(xp[e]=!0,gt(...i))}function Wm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qm={[Dl]:Dl,[Nl]:kl,[Ul]:Ul,[Oa]:Ol,[Fl]:Fl,[kl]:Nl,[Bl]:Bl,[Ol]:Oa},Es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Ho=Math.PI/180,qr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]+"-"+_i[e&255]+_i[e>>8&255]+"-"+_i[e>>16&15|64]+_i[e>>24&255]+"-"+_i[t&63|128]+_i[t>>8&255]+"-"+_i[t>>16&255]+_i[t>>24&255]+_i[n&255]+_i[n>>8&255]+_i[n>>16&255]+_i[n>>24&255]).toLowerCase()}function Ht(i,e,t){return Math.max(e,Math.min(t,i))}function Bf(i,e){return(i%e+e)%e}function H0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function G0(i,e,t){return i!==e?(t-i)/(e-i):0}function Go(i,e,t){return(1-t)*i+t*e}function V0(i,e,t,n){return Go(i,e,1-Math.exp(-t*n))}function W0(i,e=1){return e-Math.abs(Bf(i,e*2)-e)}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function J0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function X0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function K0(i,e){return i+Math.random()*(e-i)}function j0(i){return i*(.5-Math.random())}function Y0(i){i!==void 0&&(bp=i);let e=bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(i){return i*Ho}function Z0(i){return i*qr}function Q0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ev(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tv(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,e){if(e.constructor===Float32Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gf(i,e){if(e.constructor===Float32Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $h={DEG2RAD:Ho,RAD2DEG:qr,generateUUID:Cs,clamp:Ht,euclideanModulo:Bf,mapLinear:H0,inverseLerp:G0,lerp:Go,damp:V0,pingpong:W0,smoothstep:q0,smootherstep:J0,randInt:X0,randFloat:K0,randFloatSpread:j0,seededRandom:Y0,degToRad:$0,radToDeg:Z0,isPowerOfTwo:Q0,ceilPowerOfTwo:ev,floorPowerOfTwo:zf,setQuaternionFromProperEuler:tv,normalize:Gf,denormalize:Hf},et=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*v;m<0&&(d=-d,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,o=Math.sin(o*_)/M,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+v*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ru=new O,_p=new ai,Ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],M=s[4],y=s[7],R=s[2],T=s[5],x=s[8];return r[0]=a*v+o*_+c*R,r[3]=a*m+o*M+c*T,r[6]=a*p+o*y+c*x,r[1]=l*v+h*_+u*R,r[4]=l*m+h*M+u*T,r[7]=l*p+h*y+u*x,r[2]=d*v+f*_+g*R,r[5]=d*m+f*M+g*T,r[8]=d*p+f*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cu.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cu.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cu=new Ct,yp=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nv(){let i={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===an&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===an&&(s.r=Ua(s.r),s.g=Ua(s.g),s.b=Ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ri]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:yp,fromXYZ:Mp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:an,toXYZ:yp,fromXYZ:Mp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var zt=nv();function Ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ma,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ma===void 0&&(Ma=Ba("canvas")),Ma.width=e.width,Ma.height=e.height;let s=Ma.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ma}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ks(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ks(t[n]/255)*255):t[n]=Ks(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iv=0,Ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Iu(s[a].image)):r.push(Iu(s[a]))}else r=Iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var sv=0,Pu=new O,Fn=class i extends Es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=gn,a=li,o=Hi,c=Si,l=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Cs(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Qi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Qi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Af;Fn.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,R=(p+1)/2,T=(h+d)/4,x=(u+v)/4,A=(g+m)/4;return M>y&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=x/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this.w=Ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this.w=Ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Sa.setFromMatrixColumn(e,0).length(),r=1/Sa.setFromMatrixColumn(e,1).length(),a=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rv,e,av)}lookAt(e,t,n){let s=this.elements;return Ji.subVectors(e,t),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),xr.crossVectors(n,Ji),xr.lengthSq()===0&&(Math.abs(n.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),xr.crossVectors(n,Ji)),xr.normalize(),sl.crossVectors(Ji,xr),s[0]=xr.x,s[4]=sl.x,s[8]=Ji.x,s[1]=xr.y,s[5]=sl.y,s[9]=Ji.y,s[2]=xr.z,s[6]=sl.z,s[10]=Ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],y=n[11],R=n[15],T=s[0],x=s[4],A=s[8],z=s[12],N=s[1],k=s[5],C=s[9],B=s[13],L=s[2],j=s[6],$=s[10],W=s[14],he=s[3],P=s[7],K=s[11],ee=s[15];return r[0]=a*T+o*N+c*L+l*he,r[4]=a*x+o*k+c*j+l*P,r[8]=a*A+o*C+c*$+l*K,r[12]=a*z+o*B+c*W+l*ee,r[1]=h*T+u*N+d*L+f*he,r[5]=h*x+u*k+d*j+f*P,r[9]=h*A+u*C+d*$+f*K,r[13]=h*z+u*B+d*W+f*ee,r[2]=g*T+v*N+m*L+p*he,r[6]=g*x+v*k+m*j+p*P,r[10]=g*A+v*C+m*$+p*K,r[14]=g*z+v*B+m*W+p*ee,r[3]=_*T+M*N+y*L+R*he,r[7]=_*x+M*k+y*j+R*P,r[11]=_*A+M*C+y*$+R*K,r[15]=_*z+M*B+y*W+R*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15],_=c*f-l*d,M=o*f-l*u,y=o*d-c*u,R=a*f-l*h,T=a*d-c*h,x=a*u-o*h;return t*(v*_-m*M+p*y)-n*(g*_-m*R+p*T)+s*(g*M-v*R+p*x)-r*(g*y-v*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=t*o-n*a,M=t*c-s*a,y=t*l-r*a,R=n*c-s*o,T=n*l-r*o,x=s*l-r*c,A=h*v-u*g,z=h*m-d*g,N=h*p-f*g,k=u*m-d*v,C=u*p-f*v,B=d*p-f*m,L=_*B-M*C+y*k+R*N-T*z+x*A;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/L;return e[0]=(o*B-c*C+l*k)*j,e[1]=(s*C-n*B-r*k)*j,e[2]=(v*x-m*T+p*R)*j,e[3]=(d*T-u*x-f*R)*j,e[4]=(c*N-a*B-l*z)*j,e[5]=(t*B-s*N+r*z)*j,e[6]=(m*y-g*x-p*M)*j,e[7]=(h*x-d*y+f*M)*j,e[8]=(a*C-o*N+l*A)*j,e[9]=(n*N-t*C-r*A)*j,e[10]=(g*T-v*y+p*_)*j,e[11]=(u*y-h*T-f*_)*j,e[12]=(o*z-a*k-c*A)*j,e[13]=(t*k-n*z+s*A)*j,e[14]=(v*M-g*R-m*_)*j,e[15]=(h*R-u*M+d*_)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=c*l,M=c*h,y=c*u,R=n.x,T=n.y,x=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+y)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Sa.set(s[0],s[1],s[2]).length(),o=Sa.set(s[4],s[5],s[6]).length(),c=Sa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fs.copy(this);let l=1/a,h=1/o,u=1/c;return fs.elements[0]*=l,fs.elements[1]*=l,fs.elements[2]*=l,fs.elements[4]*=h,fs.elements[5]*=h,fs.elements[6]*=h,fs.elements[8]*=u,fs.elements[9]*=u,fs.elements[10]*=u,t.setFromRotationMatrix(fs),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Zi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Zi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ka)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Zi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ka)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sa=new O,fs=new _t,rv=new O(0,0,0),av=new O(1,1,1),xr=new O,sl=new O,Ji=new O,Sp=new _t,wp=new ai,gs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ov=0,Ep=new O,wa=new ai,Gs=new _t,rl=new O,Po=new O,cv=new O,lv=new ai,Tp=new O(1,0,0),Ap=new O(0,1,0),Rp=new O(0,0,1),Cp={type:"added"},hv={type:"removed"},Ea={type:"childadded",child:null},Lu={type:"childremoved",child:null},En=class i extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new gs,n=new ai,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ct}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(Tp,e)}rotateY(e){return this.rotateOnAxis(Ap,e)}rotateZ(e){return this.rotateOnAxis(Rp,e)}translateOnAxis(e,t){return Ep.copy(e).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tp,e)}translateY(e){return this.translateOnAxis(Ap,e)}translateZ(e){return this.translateOnAxis(Rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rl.copy(e):rl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(Po,rl,this.up):Gs.lookAt(rl,Po,this.up),this.quaternion.setFromRotationMatrix(Gs),s&&(Gs.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(Gs),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hv),Lu.child=e,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cp),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,lv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new O(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},uv={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},al={h:0,s:0,l:0};function Du(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=Bf(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Du(a,r,e+1/3),this.g=Du(a,r,e),this.b=Du(a,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Jm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return zt.workingToColorSpace(yi.copy(this),e),Math.round(Ht(yi.r*255,0,255))*65536+Math.round(Ht(yi.g*255,0,255))*256+Math.round(Ht(yi.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(yi.copy(this),t);let n=yi.r,s=yi.g,r=yi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=cn){zt.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,s=yi.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(al);let n=Go(br.h,al.h,t),s=Go(br.s,al.s,t),r=Go(br.l,al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new at;at.NAMES=Jm;var oi=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ds=new O,Vs=new O,Fu=new O,Ws=new O,Ta=new O,Aa=new O,Ip=new O,Nu=new O,Uu=new O,Ou=new O,ku=new Wt,Bu=new Wt,zu=new Wt,wr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ds.subVectors(e,t),s.cross(ds);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ds.subVectors(s,t),Vs.subVectors(n,t),Fu.subVectors(e,t);let a=ds.dot(ds),o=ds.dot(Vs),c=ds.dot(Fu),l=Vs.dot(Vs),h=Vs.dot(Fu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ws.x),c.addScaledVector(a,Ws.y),c.addScaledVector(o,Ws.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ku.setScalar(0),Bu.setScalar(0),zu.setScalar(0),ku.fromBufferAttribute(e,t),Bu.fromBufferAttribute(e,n),zu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ku,r.x),a.addScaledVector(Bu,r.y),a.addScaledVector(zu,r.z),a}static isFrontFacing(e,t,n,s){return ds.subVectors(n,t),Vs.subVectors(e,t),ds.cross(Vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ds.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),ds.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ta.subVectors(s,n),Aa.subVectors(r,n),Nu.subVectors(e,n);let c=Ta.dot(Nu),l=Aa.dot(Nu);if(c<=0&&l<=0)return t.copy(n);Uu.subVectors(e,s);let h=Ta.dot(Uu),u=Aa.dot(Uu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ta,a);Ou.subVectors(e,r);let f=Ta.dot(Ou),g=Aa.dot(Ou);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Aa,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ip.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ip,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Ta,a).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ps):ps.fromBufferAttribute(r,a),ps.applyMatrix4(e.matrixWorld),this.expandByPoint(ps);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ps),ps.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),cl.subVectors(this.max,Lo),Ra.subVectors(e.a,Lo),Ca.subVectors(e.b,Lo),Ia.subVectors(e.c,Lo),_r.subVectors(Ca,Ra),yr.subVectors(Ia,Ca),kr.subVectors(Ra,Ia);let t=[0,-_r.z,_r.y,0,-yr.z,yr.y,0,-kr.z,kr.y,_r.z,0,-_r.x,yr.z,0,-yr.x,kr.z,0,-kr.x,-_r.y,_r.x,0,-yr.y,yr.x,0,-kr.y,kr.x,0];return!Hu(t,Ra,Ca,Ia,cl)||(t=[1,0,0,0,1,0,0,0,1],!Hu(t,Ra,Ca,Ia,cl))?!1:(ll.crossVectors(_r,yr),t=[ll.x,ll.y,ll.z],Hu(t,Ra,Ca,Ia,cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qs=[new O,new O,new O,new O,new O,new O,new O,new O],ps=new O,ol=new ci,Ra=new O,Ca=new O,Ia=new O,_r=new O,yr=new O,kr=new O,Lo=new O,cl=new O,ll=new O,Br=new O;function Hu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Br.fromArray(i,r);let o=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),c=e.dot(Br),l=t.dot(Br),h=n.dot(Br);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Vn=new O,hl=new et,fv=0,Ot=class extends Es{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.array)}};var Ko=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jo=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},dv=new ci,Do=new O,Gu=new O,Oi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Gu)),this.expandByPoint(Do.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pv=0,$i=new _t,Vu=new En,Pa=new O,Xi=new ci,Fo=new ci,Zn=new O,Zt=class i extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B0(e)?jo:Ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,n){return $i.makeTranslation(e,t,n),this.applyMatrix4($i),this}scale(e,t,n){return $i.makeScale(e,t,n),this.applyMatrix4($i),this}lookAt(e){return Vu.lookAt(e),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(Zn.addVectors(Xi.min,Fo.min),Xi.expandByPoint(Zn),Zn.addVectors(Xi.max,Fo.max),Xi.expandByPoint(Zn)):(Xi.expandByPoint(Fo.min),Xi.expandByPoint(Fo.max))}Xi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Zn.fromBufferAttribute(o,l),c&&(Pa.fromBufferAttribute(e,l),Zn.add(Pa)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new O,c[z]=new O;let h=new O,u=new O,d=new O,f=new et,g=new et,v=new et,m=new O,p=new O;function _(z,N,k){l[z]=l[N]=l[k]=1,h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,N),v.fromBufferAttribute(r,k),u.sub(h),d.sub(h),g.sub(f),v.sub(f);let C=1/(g.x*v.y-v.x*g.y);isFinite(C)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(C),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(C),o[z].add(m),o[N].add(m),o[k].add(m),c[z].add(p),c[N].add(p),c[k].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let z=0,N=M.length;z<N;++z){let k=M[z],C=k.start,B=k.count;for(let L=C,j=C+B;L<j;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new O,R=new O,T=new O,x=new O;function A(z){T.fromBufferAttribute(s,z),x.copy(T);let N=o[z];y.copy(N),y.sub(T.multiplyScalar(T.dot(N))).normalize(),R.crossVectors(x,N);let C=R.dot(c[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,C)}for(let z=0,N=n.count;z<N;++z)l[z]&&A(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ot(d,h,u)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kf,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ii=new O,Ja=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.applyMatrix4(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.applyNormalMatrix(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.transformDirection(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.data.array)}},Wu=new O,mv=new O,gv=new Ct,ms=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wu.subVectors(n,t).cross(mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gv.getNormalMatrix(e),s=this.coplanarPoint(Wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vv=0,ki=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=io,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ms().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Js=new O,qu=new O,ul=new O,fl=new O,Er=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Js.copy(this.origin).addScaledVector(this.direction,t),Js.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qu.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),fl.copy(this.origin).sub(qu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=fl.dot(this.direction),c=-fl.dot(ul),l=fl.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qu).addScaledVector(ul,d),f}intersectSphere(e,t){if(e.radius<0)return null;Js.subVectors(e.center,this.origin);let n=Js.dot(this.direction),s=Js.dot(Js)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Js)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(c),R=Math.abs(l),T=Math.abs(h),x,A,z,N,k,C,B,L,j,$,W,he;if(y>=R&&y>=T?(z=c,C=u,j=g,he=p,c>=0?(x=l,A=h,N=d,k=f,B=v,L=m,$=_,W=M):(x=h,A=l,N=f,k=d,B=m,L=v,$=M,W=_)):R>=T?(z=l,C=d,j=v,he=_,l>=0?(x=h,A=c,N=f,k=u,B=m,L=g,$=M,W=p):(x=c,A=h,N=u,k=f,B=g,L=m,$=p,W=M)):(z=h,C=f,j=m,he=M,h>=0?(x=c,A=l,N=u,k=d,B=g,L=v,$=p,W=_):(x=l,A=c,N=d,k=u,B=v,L=g,$=_,W=p)),z===0)return null;let P=x/z,K=A/z,ee=1/z,be=N-P*C,Ue=k-K*C,G=B-P*j,de=L-K*j,Y=$-P*he,ce=W-K*he,q=Y*de-ce*G,_e=be*ce-Ue*Y,Se=G*Ue-de*be;if(s){if(q<0||_e<0||Se<0)return null}else if((q<0||_e<0||Se<0)&&(q>0||_e>0||Se>0))return null;let Ae=q+_e+Se;if(Ae===0)return null;let Oe=ee*(q*C+_e*j+Se*he);return(Ae>0?Oe<0:Oe>0)?null:this.at(Oe/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lp=new _t,zr=new Er,dl=new Oi,Dp=new O,pl=new O,ml=new O,gl=new O,Ju=new O,vl=new O,Fp=new O,xl=new O,dt=class extends En{constructor(e=new Zt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ju.fromBufferAttribute(u,e),a?vl.addScaledVector(Ju,h):vl.addScaledVector(Ju.sub(t),h))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),zr.copy(e.ray).recast(e.near),!(dl.containsPoint(zr.origin)===!1&&(zr.intersectSphere(dl,Dp)===null||zr.origin.distanceToSquared(Dp)>(e.far-e.near)**2))&&(Lp.copy(r).invert(),zr.copy(e.ray).applyMatrix4(Lp),!(n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=M;y<R;y+=3){let T=o.getX(y),x=o.getX(y+1),A=o.getX(y+2);s=bl(this,p,e,n,l,h,u,T,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=bl(this,a,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=M;y<R;y+=3){let T=y,x=y+1,A=y+2;s=bl(this,p,e,n,l,h,u,T,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,M=m+1,y=m+2;s=bl(this,a,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xv(i,e,t,n,s,r,a,o){let c;if(e.side===Bn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Kn,o),c===null)return null;xl.copy(o),xl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xl);return l<t.near||l>t.far?null:{distance:l,point:xl.clone(),object:i}}function bl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,pl),i.getVertexPosition(c,ml),i.getVertexPosition(l,gl);let h=xv(i,e,t,n,pl,ml,gl,Fp);if(h){let u=new O;wr.getBarycoord(Fp,pl,ml,gl,u),s&&(h.uv=wr.getInterpolatedAttribute(s,o,c,l,u,new et)),r&&(h.uv1=wr.getInterpolatedAttribute(r,o,c,l,u,new et)),a&&(h.normal=wr.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};wr.getNormal(pl,ml,gl,d.normal),h.face=d,h.barycoord=u}return h}var No=new Wt,Np=new Wt,Up=new Wt,bv=new Wt,Op=new _t,_l=new O,Xu=new Oi,kp=new _t,Ku=new Er,Yo=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tf,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingSphere.expandByPoint(_l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xu.copy(this.boundingSphere),Xu.applyMatrix4(s),e.ray.intersectsSphere(Xu)!==!1&&(kp.copy(s).invert(),Ku.copy(e.ray).applyMatrix4(kp),!(this.boundingBox!==null&&Ku.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ku)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Wt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Np.fromBufferAttribute(s.attributes.skinIndex,e),Up.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(No.copy(t),t.set(0,0,0,0)):(No.set(t.x,t.y,t.z,1),t.set(0,0,0)),No.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Up.getComponent(r);if(a!==0){let o=Np.getComponent(r);Op.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(bv.copy(No).applyMatrix4(Op),a)}}return t.isVector4&&(t.w=No.w),t.applyMatrix4(this.bindMatrixInverse)}},Xa=class extends En{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends Fn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=mn,h=mn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bp=new _t,_v=new _t,$o=class i{constructor(e=[],t=[]){this.uuid=Cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:_v;Bp.multiplyMatrices(o,t[r]),Bp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,Hi,Li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(gt("Skeleton: No bone found with UUID:",r),a=new Xa),this.bones.push(a),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Mi=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new _t,zp=new _t,yl=[],Hp=new ci,yv=new _t,Uo=new dt,Oo=new Oi,Jr=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,La),Hp.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,La),Oo.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,La),zp.multiplyMatrices(n,La),Uo.matrixWorld=zp,Uo.raycast(e,yl);for(let a=0,o=yl.length;a<o;a++){let c=yl[a];c.instanceId=r,c.object=this,t.push(c)}yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,mh,Li));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hr=new Oi,Mv=new et(.5,.5),Ml=new O,Tr=class{constructor(e=new ms,t=new ms,n=new ms,s=new ms,r=new ms,a=new ms){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],M=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-g,R-_).normalize(),s[1].setComponents(l+a,f+h,p+g,R+_).normalize(),s[2].setComponents(l+o,f+u,p+v,R+M).normalize(),s[3].setComponents(l-o,f-u,p-v,R-M).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,R-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-y).normalize(),t===Zi)s[5].setComponents(l+c,f+d,p+m,R+y).normalize();else if(t===ka)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=Mv.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ml.x=s.normal.x>0?e.max.x:e.min.x,Ml.y=s.normal.y>0?e.max.y:e.min.y,Ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gp=new _t,Gl=class i{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Tr),n[s].setFromProjectionMatrix(Gp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Tr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ka=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new O,Wl=new O,Vp=new _t,ko=new Er,Sl=new Oi,ju=new O,Wp=new O,Xr=class extends En{constructor(e=new Zt,t=new Ka){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Wl);e.setAttribute("lineDistance",new Ft(n,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;Vp.copy(s).invert(),ko.copy(e.ray).applyMatrix4(Vp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=h.getX(v),_=h.getX(v+1),M=wl(this,e,ko,c,p,_,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=wl(this,e,ko,c,v,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){let p=wl(this,e,ko,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=wl(this,e,ko,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Vl.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),t.distanceSqToSegment(Vl,Wl,ju,Wp)>n)return;ju.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ju);if(!(l<e.near||l>e.far))return{distance:l,point:Wp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qp=new O,Jp=new O,Zo=class extends Xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qp.fromBufferAttribute(t,s),Jp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qp.distanceTo(Jp);e.setAttribute("lineDistance",new Ft(n,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends Xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ja=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xp=new _t,of=new Er,El=new Oi,Tl=new O,ec=class extends En{constructor(e=new Zt,t=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;Xp.copy(s).invert(),of.copy(e.ray).applyMatrix4(Xp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Tl.fromBufferAttribute(u,m),Kp(Tl,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Tl.fromBufferAttribute(u,g),Kp(Tl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kp(i,e,t,n,s,r,a){let o=of.distanceSqToPoint(i);if(o<t){let c=new O;of.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var tc=class extends Fn{constructor(e=[],t=aa,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Fn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class extends Fn{constructor(e,t,n=xs,s,r,a,o=mn,c=mn,l,h=js,u=1){if(h!==js&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nc=class extends Ys{constructor(e,t=xs,n=aa,s,r,a=mn,o=mn,c,l=js){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ic=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(v,m,p,_,M,y,R,T,x,A,z){let N=y/x,k=R/A,C=y/2,B=R/2,L=T/2,j=x+1,$=A+1,W=0,he=0,P=new O;for(let K=0;K<$;K++){let ee=K*k-B;for(let be=0;be<j;be++){let Ue=be*N-C;P[v]=Ue*_,P[m]=ee*M,P[p]=L,l.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[p]=T>0?1:-1,h.push(P.x,P.y,P.z),u.push(be/x),u.push(1-K/A),W+=1}}for(let K=0;K<A;K++)for(let ee=0;ee<x;ee++){let be=d+ee+j*K,Ue=d+ee+j*(K+1),G=d+(ee+1)+j*(K+1),de=d+(ee+1)+j*K;c.push(be,Ue,de),c.push(Ue,G,de),he+=6}o.addGroup(f,he,z),f+=he,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sc=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new O,h=new et;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kr=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function _(){let y=new O,R=new O,T=0,x=(t-e)/n;for(let A=0;A<=r;A++){let z=[],N=A/r,k=N*(t-e)+e;for(let C=0;C<=s;C++){let B=C/s,L=B*c+o,j=Math.sin(L),$=Math.cos(L);R.x=k*j,R.y=-N*n+m,R.z=k*$,u.push(R.x,R.y,R.z),y.set(j,x,$).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-N),z.push(g++)}v.push(z)}for(let A=0;A<s;A++)for(let z=0;z<r;z++){let N=v[z][A],k=v[z+1][A],C=v[z+1][A+1],B=v[z][A+1];(e>0||z!==0)&&(h.push(N,k,B),T+=3),(t>0||z!==r-1)&&(h.push(k,C,B),T+=3)}l.addGroup(p,T,0),p+=T}function M(y){let R=g,T=new et,x=new O,A=0,z=y===!0?e:t,N=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),g++;let k=g;for(let C=0;C<=s;C++){let L=C/s*c+o,j=Math.cos(L),$=Math.sin(L);x.x=z*$,x.y=m*N,x.z=z*j,u.push(x.x,x.y,x.z),d.push(0,N,0),T.x=j*.5+.5,T.y=$*.5*N+.5,f.push(T.x,T.y),g++}for(let C=0;C<s;C++){let B=R+C,L=k+C;y===!0?h.push(L,L+1,B):h.push(L+1,L,B),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var es=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new et:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new _t;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rc=class extends es{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new et){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends rc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var jp=new O,Yp=new O,Yu=new Vf,$u=new Vf,Zu=new Vf,Jl=class extends es{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Yp.subVectors(s[0],s[1]).add(s[0]),l=Yp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Yu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),$u.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Zu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$u.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Zu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Yu.calc(c),$u.calc(c),Zu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $p(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Sv(i,e){let t=1-i;return t*t*e}function wv(i,e){return 2*(1-i)*i*e}function Ev(i,e){return i*i*e}function Vo(i,e,t,n){return Sv(i,e)+wv(i,t)+Ev(i,n)}function Tv(i,e){let t=1-i;return t*t*t*e}function Av(i,e){let t=1-i;return 3*t*t*i*e}function Rv(i,e){return 3*(1-i)*i*i*e}function Cv(i,e){return i*i*i*e}function Wo(i,e,t,n,s){return Tv(i,e)+Av(i,t)+Rv(i,n)+Cv(i,s)}var Xl=class extends es{constructor(e=new et,t=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new et){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wo(e,s.x,r.x,a.x,o.x),Wo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends es{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wo(e,s.x,r.x,a.x,o.x),Wo(e,s.y,r.y,a.y,o.y),Wo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends es{constructor(e=new et,t=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new et){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new et){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends es{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends es{constructor(e=new et,t=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new et){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vo(e,s.x,r.x,a.x),Vo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends es{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vo(e,s.x,r.x,a.x),Vo(e,s.y,r.y,a.y),Vo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends es{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new et){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($p(o,c.x,l.x,h.x,u.x),$p(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new et().fromArray(s))}return this}},Iv=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Jl,CubicBezierCurve:Xl,CubicBezierCurve3:Kl,EllipseCurve:rc,LineCurve:jl,LineCurve3:Yl,QuadraticBezierCurve:$l,QuadraticBezierCurve3:jr,SplineCurve:Zl});function Pv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Uv(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ac(r,a,t,o,c,l,0),a}function Xm(i,e,t,n,s){let r;if(s===Xv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Zp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Zp(a/n|0,i[a],i[a+1],r);return r&&Ya(r,r.next)&&(cc(r),r=r.next),r}function Yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ya(t,t.next)||Cn(t.prev,t,t.next)===0)){if(cc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ac(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Hv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Dv(i,n,s,r):Lv(i)){e.push(c.i,i.i,l.i),cc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Fv(Yr(i),e),ac(i,e,t,n,s,r,2)):a===2&&Nv(i,e,t,n,s,r):ac(Yr(i),e,t,n,s,r,1);break}}}function Lv(i){let e=i.prev,t=i,n=i.next;if(Cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Bo(s,o,r,c,a,l,g.x,g.y)&&Cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),m=Math.max(h,u,d),p=cf(f,g,e,t,n),_=cf(v,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Bo(o,h,c,u,l,d,M.x,M.y)&&Cn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Bo(o,h,c,u,l,d,y.x,y.y)&&Cn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Bo(o,h,c,u,l,d,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Bo(o,h,c,u,l,d,y.x,y.y)&&Cn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ya(n,s)&&jm(n,t,t.next,s)&&oc(n,s)&&oc(s,n)&&(e.push(n.i,t.i,s.i),cc(t),cc(t.next),t=i=s),t=t.next}while(t!==i);return Yr(t)}function Nv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wv(a,o)){let c=Ym(a,o);a=Yr(a,a.next),c=Yr(c,c.next),ac(a,e,t,n,s,r,0),ac(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Uv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Xm(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Vv(l))}s.sort(Ov);for(let r=0;r<s.length;r++)t=kv(s[r],t);return t}function Ov(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function kv(i,e){let t=Bv(i,e);if(!t)return e;let n=Ym(t,i);return Yr(n,n.next),Yr(t,t.next)}function Bv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ya(i,t))return t;do{if(Ya(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Km(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);oc(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&zv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function zv(i,e){return Cn(i.prev,i,e.prev)<0&&Cn(e.next,i,i.next)<0}function Hv(i,e,t,n){let s=i;do s.z===0&&(s.z=cf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gv(s)}function Gv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function cf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Km(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Bo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Km(i,e,t,n,s,r,a,o)}function Wv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qv(i,e)&&(oc(i,e)&&oc(e,i)&&Jv(i,e)&&(Cn(i.prev,i,e.prev)||Cn(i,e.prev,e))||Ya(i,e)&&Cn(i.prev,i,i.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ya(i,e){return i.x===e.x&&i.y===e.y}function jm(i,e,t,n){let s=Rl(Cn(i,e,t)),r=Rl(Cn(i,e,n)),a=Rl(Cn(t,n,i)),o=Rl(Cn(t,n,e));return!!(s!==r&&a!==o||s===0&&Al(i,t,e)||r===0&&Al(i,n,e)||a===0&&Al(t,i,n)||o===0&&Al(t,e,n))}function Al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rl(i){return i>0?1:i<0?-1:0}function qv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function oc(i,e){return Cn(i.prev,i,i.next)<0?Cn(i,e,i.next)>=0&&Cn(i,i.prev,e)>=0:Cn(i,e,i.prev)<0||Cn(i,i.next,e)<0}function Jv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ym(i,e){let t=lf(i.i,i.x,i.y),n=lf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zp(i,e,t,n){let s=lf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hf=class{static triangulate(e,t,n=2){return Pv(e,t,n)}},$a=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qp(e),em(n,e);let a=e.length;t.forEach(Qp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,em(n,t[c]);let o=hf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Qp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function em(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var un=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<l;M++){let y=M*u-r;g.push(y,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let M=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),T=_+1+l*p;f.push(M,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},lc=class i extends Zt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new O,g=new et;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,y=_+n+1,R=_+n+2,T=_+1;o.push(M,y,T),o.push(y,R,T)}}this.setIndex(o),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $s=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=a+M*o,R=e*Math.cos(y),T=Math.sqrt(e*e-R*R),x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let z=A/t,N=s+z*r;u.x=-T*Math.cos(N),u.y=R,u.z=T*Math.sin(N),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(z+x,1-M),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],R=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(M,y,T),(p!==n-1||c<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hc=class i extends Zt{constructor(e=new jr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new et,h=new O,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),_(),p()}function m(M){h=e.getPointAt(M/t,h);let y=a.normals[M],R=a.binormals[M];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,A=Math.sin(x),z=-Math.cos(x);c.x=z*y.x+A*R.x,c.y=z*y.y+A*R.y,c.z=z*y.z+A*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let R=(s+1)*(M-1)+(y-1),T=(s+1)*M+(y-1),x=(s+1)*M+y,A=(s+1)*(M-1)+y;g.push(R,T,A),g.push(T,x,A)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)l.x=M/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Iv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function la(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tm(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wi(i){let e={};for(let t=0;t<i.length;t++){let n=la(i[t]);for(let s in n)e[s]=n[s]}return e}function tm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var $m={clone:la,merge:wi},jv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jv,this.fragmentShader=Yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=Kv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ql=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bi=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends Bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var eh=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $v(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function nm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Zv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var As=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nh=class extends As{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rf:r=e,o=2*t-n;break;case af:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rf:a=e,c=2*n-t;break;case af:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+_*a[l+R]+M*a[c+R]+y*a[u+R];return r}},ih=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},sh=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rh=class extends As{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[l+g],m=a[c+g],p=f*d+g*2,_=u[p],M=u[p+1],y=e*d+g*2,R=h[y],T=h[y+1],x=ex(n,t,_,R,s);r[g]=Zm(x,v,M,T,m)}return r}};function Zm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ex(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Zm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Qv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var zi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),zo(e.settings)&&(n.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case nf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return nf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;zo(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;zo(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&z0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Wr;var Zs=class extends zi{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Vr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}};uc.prototype.ValueTypeName="color";var Qs=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}};Qs.prototype.ValueTypeName="number";var ah=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ai.slerpFlat(r,0,a,l-o,a,l,c);return r}},er=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends zi{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Vr;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}};Ar.prototype.ValueTypeName="vector";var fc=class{constructor(e="",t=-1,n=[],s=Dm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Cs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(nx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(zi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=$v(c);c=nm(c,1,h),l=nm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Qs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qs;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return uc;case"quaternion":return er;case"bool":case"boolean":return Zs;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tx(i.type);if(i.times===void 0){let n=[],s=[];Zv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),zo(i.settings)&&(t.settings={inTangents:Sr(i.settings.inTangents,Float32Array),outTangents:Sr(i.settings.outTangents,Float32Array)}),t}var ws={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(rm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!rm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qm=new oh,Rs=class{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs={},uf=class extends Error{constructor(e,t){super(e),this.response=t}},Za=class extends Rs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ws.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Xs[e]!==void 0){Xs[e].push({onLoad:t,onProgress:n,onError:s});return}Xs[e]=[],Xs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&gt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Xs[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,x=h.length;T<x;T++){let A=h[T];A.onProgress&&A.onProgress(R)}p.enqueue(y),_()}},M=>{p.error(M)})}}});return new Response(m)}else throw new uf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ws.add(`file:${e}`,l);let h=Xs[e];delete Xs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Xs[e];if(h===void 0)throw this.manager.itemError(e),l;delete Xs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Da=new WeakMap,ch=class extends Rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ws.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Da.get(a);u===void 0&&(u=[],Da.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ba("img");function c(){h(),t&&t(this);let u=Da.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Da.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ws.remove(`image:${e}`);let d=Da.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Da.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ws.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var dc=class extends Rs{constructor(e){super(e)}load(e,t,n,s){let r=new Fn,a=new ch(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},$r=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pc=class extends $r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qu=new _t,am=new O,om=new O,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ka||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=new O,Il=new ai,Ss=new O,Zr=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Il,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Il,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cl,Il,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Il,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new O,cm=new et,lm=new et,Rn=class extends Zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,cm,lm),t.subVectors(lm,cm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ff=class extends Qa{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qr=class extends $r{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},df=class extends Qa{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},mc=class extends $r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends Zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pf=class extends Qa{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gc=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},eo=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ef=new WeakMap,vc=class extends Rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&gt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&gt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ws.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ef.has(a)===!0?(s&&s(ef.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ws.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ef.set(c,l),ws.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ws.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fa=-90,Na=1,to=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Fa,Na,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Fa,Na,e,t);r.layers=this.layers,this.add(r);let a=new Rn(Fa,Na,e,t);a.layers=this.layers,this.add(a);let o=new Rn(Fa,Na,e,t);o.layers=this.layers,this.add(o);let c=new Rn(Fa,Na,e,t);c.layers=this.layers,this.add(c);let l=new Rn(Fa,Na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lh=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qf="\\[\\]\\.:\\/",ix=new RegExp("["+qf+"]","g"),Jf="[^"+qf+"]",sx="[^"+qf.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",Jf),ax=/(WCOD+)?/.source.replace("WCOD",sx),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jf),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jf),lx=new RegExp("^"+rx+ax+ox+cx+"$"),hx=["material","materials","bones","map"],mf=class{constructor(e,t,n){let s=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=mf;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);var hm=new _t,xc=class{constructor(e,t,n=0,s=1/0){this.ray=new Er(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hm),this}intersectObject(e,t=!0,n=[]){return gf(e,this,n,t),n.sort(um),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gf(e[s],this,n,t);return n.sort(um),n}};function um(i,e){return i.distance-e.distance}function gf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gf(r[a],e,t,!0)}}var vf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Xf(i,e,t,n){let s=ux(n);switch(t){case Lf:return i*e;case mh:return i*e/s.components*s.byteLength;case gh:return i*e/s.components*s.byteLength;case Cr:return i*e*2/s.components*s.byteLength;case vh:return i*e*2/s.components*s.byteLength;case Df:return i*e*3/s.components*s.byteLength;case Hi:return i*e*4/s.components*s.byteLength;case xh:return i*e*4/s.components*s.byteLength;case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:case Mh:return Math.max(i,16)*Math.max(e,8)/4;case bh:case yh:return Math.max(i,8)*Math.max(e,8)/2;case Sh:case wh:case Th:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eh:case Ac:case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vh:case Wh:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rc:case Kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(i){switch(i){case Si:case Rf:return{byteLength:1,components:1};case ao:case Cf:case Ki:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case xs:case oo:case Li:return{byteLength:4,components:1};case If:case Pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dx(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eb=`#ifdef USE_GRADIENTMAP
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
}`,tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rb=`#ifdef USE_ENVMAP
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
#endif`,ab=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hb=`PhysicalMaterial material;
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
#endif`,ub=`uniform sampler2D dfgLUT;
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
}`,fb=`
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
#endif`,db=`#if defined( RE_IndirectDiffuse )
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
#endif`,pb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sb=`#if defined( USE_POINTS_UV )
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
#endif`,wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ab=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ub=`#ifdef USE_NORMALMAP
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
#endif`,Ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zb=`float getShadowMask() {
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
}`,Qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`uniform float scale;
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,z_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:vx,alphatest_fragment:xx,alphatest_pars_fragment:bx,aomap_fragment:_x,aomap_pars_fragment:yx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:wx,beginnormal_vertex:Ex,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Fx,color_pars_vertex:Nx,color_vertex:Ux,common:Ox,defaultnormal_vertex:kx,displacementmap_pars_vertex:Bx,displacementmap_vertex:zx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Gx,colorspace_fragment:Vx,colorspace_pars_fragment:Wx,envmap_fragment:qx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:Xx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:rb,envmap_vertex:jx,fog_vertex:Yx,fog_pars_vertex:$x,fog_fragment:Zx,fog_pars_fragment:Qx,gradientmap_pars_fragment:eb,lightmap_pars_fragment:tb,lights_lambert_fragment:nb,lights_lambert_pars_fragment:ib,lights_pars_begin:sb,lights_toon_fragment:ab,lights_toon_pars_fragment:ob,lights_phong_fragment:cb,lights_phong_pars_fragment:lb,lights_physical_fragment:hb,lights_physical_pars_fragment:ub,lights_fragment_begin:fb,lights_fragment_maps:db,lights_fragment_end:pb,lightprobes_pars_fragment:mb,logdepthbuf_fragment:gb,logdepthbuf_pars_fragment:vb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:bb,map_fragment:_b,map_pars_fragment:yb,map_particle_fragment:Mb,map_particle_pars_fragment:Sb,metalnessmap_fragment:wb,metalnessmap_pars_fragment:Eb,morphinstance_vertex:Tb,morphcolor_vertex:Ab,morphnormal_vertex:Rb,morphtarget_pars_vertex:Cb,morphtarget_vertex:Ib,normal_fragment_begin:Pb,normal_fragment_maps:Lb,normal_pars_fragment:Db,normal_pars_vertex:Fb,normal_vertex:Nb,normalmap_pars_fragment:Ub,clearcoat_normal_fragment_begin:Ob,clearcoat_normal_fragment_maps:kb,clearcoat_pars_fragment:Bb,iridescence_pars_fragment:zb,opaque_fragment:Hb,packing:Gb,premultiplied_alpha_fragment:Vb,project_vertex:Wb,dithering_fragment:qb,dithering_pars_fragment:Jb,roughnessmap_fragment:Xb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:Yb,shadowmap_vertex:$b,shadowmask_pars_fragment:Zb,skinbase_vertex:Qb,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:a_,transmission_fragment:o_,transmission_pars_fragment:c_,uv_pars_fragment:l_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:f_,background_vert:d_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:v_,cube_frag:x_,depth_vert:b_,depth_frag:__,distance_vert:y_,distance_frag:M_,equirect_vert:S_,equirect_frag:w_,linedashed_vert:E_,linedashed_frag:T_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:I_,meshmatcap_vert:P_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:F_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:O_,meshphysical_frag:k_,meshtoon_vert:B_,meshtoon_frag:z_,points_vert:H_,points_frag:G_,shadow_vert:V_,shadow_frag:W_,sprite_vert:q_,sprite_frag:J_},Ze={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Ps={basic:{uniforms:wi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:wi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:wi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:wi([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:wi([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new at(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:wi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:wi([Ze.points,Ze.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:wi([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:wi([Ze.common,Ze.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:wi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:wi([Ze.sprite,Ze.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:wi([Ze.common,Ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:wi([Ze.lights,Ze.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};Ps.physical={uniforms:wi([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Zh={r:0,b:0,g:0},X_=new _t,Mg=new Ct;Mg.set(-1,0,0,0,1,0,0,0,1);function K_(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(_){let M=!1,y=f(_);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new dt(new Wn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:la(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(X_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mg),l.material.toneMapped=zt.getTransfer(y.colorSpace)!==an,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new dt(new un(2,2),new Kt({name:"BackgroundMaterial",uniforms:la(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=zt.getTransfer(y.colorSpace)!==an,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(Zh,Wf(i)),t.buffers.color.setClear(Zh.r,Zh.g,Zh.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:v,dispose:p}}function j_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(k,C,B,L,j){let $=!1,W=u(k,L,B,C);r!==W&&(r=W,l(r.object)),$=f(k,L,B,j),$&&g(k,L,B,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(k,C,B,L),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function u(k,C,B,L){let j=L.wireframe===!0,$=n[C.id];$===void 0&&($={},n[C.id]=$);let W=k.isInstancedMesh===!0?k.id:0,he=$[W];he===void 0&&(he={},$[W]=he);let P=he[B.id];P===void 0&&(P={},he[B.id]=P);let K=P[j];return K===void 0&&(K=d(c()),P[j]=K),K}function d(k){let C=[],B=[],L=[];for(let j=0;j<t;j++)C[j]=0,B[j]=0,L[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:L,object:k,attributes:{},index:null}}function f(k,C,B,L){let j=r.attributes,$=C.attributes,W=0,he=B.getAttributes();for(let P in he)if(he[P].location>=0){let ee=j[P],be=$[P];if(be===void 0&&(P==="instanceMatrix"&&k.instanceMatrix&&(be=k.instanceMatrix),P==="instanceColor"&&k.instanceColor&&(be=k.instanceColor)),ee===void 0||ee.attribute!==be||be&&ee.data!==be.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function g(k,C,B,L){let j={},$=C.attributes,W=0,he=B.getAttributes();for(let P in he)if(he[P].location>=0){let ee=$[P];ee===void 0&&(P==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),P==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor));let be={};be.attribute=ee,ee&&ee.data&&(be.data=ee.data),j[P]=be,W++}r.attributes=j,r.attributesNum=W,r.index=L}function v(){let k=r.newAttributes;for(let C=0,B=k.length;C<B;C++)k[C]=0}function m(k){p(k,0)}function p(k,C){let B=r.newAttributes,L=r.enabledAttributes,j=r.attributeDivisors;B[k]=1,L[k]===0&&(i.enableVertexAttribArray(k),L[k]=1),j[k]!==C&&(i.vertexAttribDivisor(k,C),j[k]=C)}function _(){let k=r.newAttributes,C=r.enabledAttributes;for(let B=0,L=C.length;B<L;B++)C[B]!==k[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function M(k,C,B,L,j,$,W){W===!0?i.vertexAttribIPointer(k,C,B,j,$):i.vertexAttribPointer(k,C,B,L,j,$)}function y(k,C,B,L){v();let j=L.attributes,$=B.getAttributes(),W=C.defaultAttributeValues;for(let he in $){let P=$[he];if(P.location>=0){let K=j[he];if(K===void 0&&(he==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),he==="instanceColor"&&k.instanceColor&&(K=k.instanceColor)),K!==void 0){let ee=K.normalized,be=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;let G=Ue.buffer,de=Ue.type,Y=Ue.bytesPerElement,ce=de===i.INT||de===i.UNSIGNED_INT||K.gpuType===oo;if(K.isInterleavedBufferAttribute){let q=K.data,_e=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Se=K.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let Ae=0;Ae<P.locationSize;Ae++)p(P.location+Ae,q.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ae=0;Ae<P.locationSize;Ae++)m(P.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ae=0;Ae<P.locationSize;Ae++)M(P.location+Ae,be/P.locationSize,de,ee,_e*Y,(Se+be/P.locationSize*Ae)*Y,ce)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<P.locationSize;q++)p(P.location+q,K.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<P.locationSize;q++)m(P.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<P.locationSize;q++)M(P.location+q,be/P.locationSize,de,ee,be*Y,be/P.locationSize*q*Y,ce)}}else if(W!==void 0){let ee=W[he];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(P.location,ee);break;case 3:i.vertexAttrib3fv(P.location,ee);break;case 4:i.vertexAttrib4fv(P.location,ee);break;default:i.vertexAttrib1fv(P.location,ee)}}}}_()}function R(){z();for(let k in n){let C=n[k];for(let B in C){let L=C[B];for(let j in L){let $=L[j];for(let W in $)h($[W].object),delete $[W];delete L[j]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let C=n[k.id];for(let B in C){let L=C[B];for(let j in L){let $=L[j];for(let W in $)h($[W].object),delete $[W];delete L[j]}}delete n[k.id]}function x(k){for(let C in n){let B=n[C];for(let L in B){let j=B[L];if(j[k.id]===void 0)continue;let $=j[k.id];for(let W in $)h($[W].object),delete $[W];delete j[k.id]}}}function A(k){for(let C in n){let B=n[C],L=k.isInstancedMesh===!0?k.id:0,j=B[L];if(j!==void 0){for(let $ in j){let W=j[$];for(let he in W)h(W[he].object),delete W[he];delete j[$]}delete B[L],Object.keys(B).length===0&&delete n[C]}}}function z(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Y_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Hi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Si&&x!==Li&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:T}}function Z_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ms,o=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,M=_*4,y=p.clippingState||null;c.value=y,y=h(g,d,M,f);for(let R=0;R!==M;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Dc=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ta});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=gn),new to(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},eg=256,Q_=3,ey=20,Sg=256,wg=16,ty=3,ny=new O,iy=new at,Ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new to(1,10,null),this._boxMesh=new dt(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ny}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(iy));let m=new to(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,zf(e))}_fromTexture(e,t){e.mapping===aa||e.mapping===so?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tg(e,!1,!1),n=Math.log2(e)-Q_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===aa||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sy(),this._integrationMaterial=ry());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ty)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ay());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function tg(i,e,t){return new Dc(i,{minFilter:li,generateMipmaps:e,type:Ki,colorSpace:ri,depthBuffer:t})}function Fc(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:Bn,blending:ta,depthTest:!1,depthWrite:!1})}function sy(){return Fc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function ry(){return Fc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wg}},`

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
	`)}function ay(){return Fc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ey}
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
	`)}function ng(){return Fc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ig(){return Fc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===hh||f===uh)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Dc(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===hh||f===uh,v=f===aa||f===so;if(g||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ir(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Ir(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===hh?d.mapping=aa:f===uh&&(d.mapping=so),d}function c(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function cy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function ly(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?jo:Ko,y=new M(Math.ceil(_/3)*6,1),R=y.array;if(v!==null){let x=v.array;p=v.version;for(let A=0,z=0;A<_;A+=3){let N=x[A+0],k=x[A+1],C=x[A+2];R[z++]=N,R[z++]=k,R[z++]=k,R[z++]=C,R[z++]=C,R[z++]=N}}else{p=m.version;for(let x=0,A=0;x<_;x+=3){let z=x+0,N=x+1,k=x+2;R[A++]=z,R[A++]=N,R[A++]=N,R[A++]=k,R[A++]=k,R[A++]=z}}y.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,y)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function hy(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function uy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fy(i,e,t){let n=new WeakMap,s=new Wt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let z=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*u),x=new Xo(T,y,R,u);x.type=Li,x.needsUpdate=!0;let A=M*4;for(let N=0;N<u;N++){let k=m[N],C=p[N],B=_[N],L=y*R*4*N;for(let j=0;j<k.count;j++){let $=j*A;f===!0&&(s.fromBufferAttribute(k,j),T[L+$+0]=s.x,T[L+$+1]=s.y,T[L+$+2]=s.z,T[L+$+3]=0),g===!0&&(s.fromBufferAttribute(C,j),T[L+$+4]=s.x,T[L+$+5]=s.y,T[L+$+6]=s.z,T[L+$+7]=0),v===!0&&(s.fromBufferAttribute(B,j),T[L+$+8]=s.x,T[L+$+9]=s.y,T[L+$+10]=s.z,T[L+$+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new et(y,R)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dy(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var py={[Mf]:"LINEAR_TONE_MAPPING",[Sf]:"REINHARD_TONE_MAPPING",[wf]:"CINEON_TONE_MAPPING",[ra]:"ACES_FILMIC_TONE_MAPPING",[Ef]:"AGX_TONE_MAPPING",[Tf]:"NEUTRAL_TONE_MAPPING",[Rr]:"CUSTOM_TONE_MAPPING"};function my(i,e,t,n,s,r){let a=new Qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Zt;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(h,u),f=new nr(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,_=null,M=[],y=!1;this.setSize=function(R,T){a.setSize(R,T),o!==null&&o.setSize(R,T),c!==null&&c.setSize(R,T);for(let x=0;x<M.length;x++){let A=M[x];A.setSize&&A.setSize(R,T)}},this.setEffects=function(R){M=R,y=M.length>0&&M[0].isRenderPass===!0;let T=a.width,x=a.height;M.length>0&&o===null&&(o=new Qn(T,x,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(T,x,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(z=>z.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Ys(T,x),r===!0&&(l.format=sr,l.type=ca)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let z=0;z<M.length;z++){let N=M[z];N.setSize&&N.setSize(T,x),A&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(R,T){if(m||R.toneMapping===ts&&M.length===0)return!1;if(_=T,T!==null){let x=T.width,A=T.height;(a.width!==x||a.height!==A)&&this.setSize(x,A)}return y===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=ts,!0},this.hasRenderPass=function(){return y},this.end=function(R,T){R.toneMapping=p,m=!0;let x=a,A=o;for(let z=0;z<M.length;z++){let N=M[z];N.enabled!==!1&&(N.render(R,A,x,T),N.needsSwap!==!1&&(x=A,A=A===o?c:o))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,u.defines={},zt.getTransfer(g)===an&&(u.defines.SRGB_TRANSFER="");let z=py[v];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(_),R.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Eg=new Fn,Tg=new Ys(1,1),Ag=new nc(1),Rg=new Xo,Cg=new Ga,Ig=new tc,sg=[],rg=[],ag=new Float32Array(16),og=new Float32Array(9),cg=new Float32Array(4);function ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sg[s];if(r===void 0&&(r=new Float32Array(s),sg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tu(i,e){let t=rg[e];t===void 0&&(t=new Int32Array(e),rg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2fv(this.addr,e),Yn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jn(t,e))return;i.uniform3fv(this.addr,e),Yn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4fv(this.addr,e),Yn(t,e)}}function _y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yn(t,e)}else{if(jn(t,n))return;cg.set(n),i.uniformMatrix2fv(this.addr,!1,cg),Yn(t,n)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yn(t,e)}else{if(jn(t,n))return;og.set(n),i.uniformMatrix3fv(this.addr,!1,og),Yn(t,n)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yn(t,e)}else{if(jn(t,n))return;ag.set(n),i.uniformMatrix4fv(this.addr,!1,ag),Yn(t,n)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2iv(this.addr,e),Yn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3iv(this.addr,e),Yn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4iv(this.addr,e),Yn(t,e)}}function Ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;i.uniform2uiv(this.addr,e),Yn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;i.uniform3uiv(this.addr,e),Yn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;i.uniform4uiv(this.addr,e),Yn(t,e)}}function nu(i){return i.version===0&&(i.compareFunction=Of,i.needsUpdate=!0),i}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nu(Tg):r=Eg,t.setTexture2D(e||r,s)}function Ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cg,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nu(Ag):r=Ig,t.setTextureCube(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rg,s)}function Ny(i){switch(i){case 5126:return gy;case 35664:return vy;case 35665:return xy;case 35666:return by;case 35674:return _y;case 35675:return yy;case 35676:return My;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Fy}}function Uy(i,e){i.uniform1fv(this.addr,e)}function Oy(i,e){let t=ho(e,this.size,2);i.uniform2fv(this.addr,t)}function ky(i,e){let t=ho(e,this.size,3);i.uniform3fv(this.addr,t)}function By(i,e){let t=ho(e,this.size,4);i.uniform4fv(this.addr,t)}function zy(i,e){let t=ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hy(i,e){let t=ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gy(i,e){let t=ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vy(i,e){i.uniform1iv(this.addr,e)}function Wy(i,e){i.uniform2iv(this.addr,e)}function qy(i,e){i.uniform3iv(this.addr,e)}function Jy(i,e){i.uniform4iv(this.addr,e)}function Xy(i,e){i.uniform1uiv(this.addr,e)}function Ky(i,e){i.uniform2uiv(this.addr,e)}function jy(i,e){i.uniform3uiv(this.addr,e)}function Yy(i,e){i.uniform4uiv(this.addr,e)}function $y(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nu(Tg):a=Eg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zy(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cg,r[a])}function Qy(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nu(Ag):a=Ig;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e1(i,e,t){let n=this.cache,s=e.length,r=tu(t,s);jn(n,r)||(i.uniform1iv(this.addr,r),Yn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rg,r[a])}function t1(i){switch(i){case 5126:return Uy;case 35664:return Oy;case 35665:return ky;case 35666:return By;case 35674:return zy;case 35675:return Hy;case 35676:return Gy;case 5124:case 35670:return Vy;case 35667:case 35671:return Wy;case 35668:case 35672:return qy;case 35669:case 35673:return Jy;case 5125:return Xy;case 36294:return Ky;case 36295:return jy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return e1}}var Yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ny(t.type)}},$f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},Zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function lg(i,e){i.seq.push(e),i.map[e.id]=e}function n1(i,e,t){let n=i.name,s=n.length;for(Kf.lastIndex=0;;){let r=Kf.exec(n),a=Kf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){lg(t,l===void 0?new Yf(o,i,e):new $f(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zf(o),lg(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);n1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function hg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i1=37297,s1=0;function r1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ug=new Ct;function a1(i){zt._getMatrix(ug,zt.workingColorSpace,i);let e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case qo:return[e,"LinearTransferOETF"];case an:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r1(i.getShaderSource(e),o)}else return r}function o1(i,e){let t=a1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c1={[Mf]:"Linear",[Sf]:"Reinhard",[wf]:"Cineon",[ra]:"ACESFilmic",[Ef]:"AgX",[Tf]:"Neutral",[Rr]:"Custom"};function l1(i,e){let t=c1[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new O;function h1(){zt.getLuminanceCoefficients(Qh);let i=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lc).join(`
`)}function f1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lc(i){return i!==""}function dg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(i){return i.replace(p1,m1)}function m1(i,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qf(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(i){return i.replace(g1,v1)}function v1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var x1={[ea]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function b1(i){return x1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[so]:"ENVMAP_MODE_REFRACTION"};function y1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M1={[yf]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Pm]:"ENVMAP_BLENDING_ADD"};function S1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M1[i.combine]||"ENVMAP_BLENDING_NONE"}function w1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=b1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y1(t),u=S1(t),d=u1(t),f=f1(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lc).join(`
`),m.length>0&&(m+=`
`)):(v=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lc).join(`
`),m=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Nt.tonemapping_pars_fragment:"",t.toneMapping!==ts?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lc).join(`
`)),a=Qf(a),a=dg(a,t),a=pg(a,t),o=Qf(o),o=dg(o,t),o=pg(o,t),a=mg(a),o=mg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+v+a,M=p+m+o,y=hg(s,s.VERTEX_SHADER,_),R=hg(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(N){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(R)||"",L=k.trim(),j=C.trim(),$=B.trim(),W=!0,he=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,R);else{let P=fg(s,y,"vertex"),K=fg(s,R,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+P+`
`+K)}else L!==""?gt("WebGLProgram: Program Info Log:",L):(j===""||$==="")&&(he=!1);he&&(N.diagnostics={runnable:W,programLog:L,vertexShader:{log:j,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(y),s.deleteShader(R),x=new lo(s,g),A=d1(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,i1)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=R,this}var E1=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new td(e),t.set(e,n)),n}},td=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function T1(i){return i===Cr||i===Ac||i===Rc}function A1(i,e,t,n,s,r){let a=new Va,o=new ed,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,A,z,N,k,C){let B=N.fog,L=k.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||j,$),he=d[x.type],P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&gt("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=K!==void 0?K.length:0,be=0;L.morphAttributes.position!==void 0&&(be=1),L.morphAttributes.normal!==void 0&&(be=2),L.morphAttributes.color!==void 0&&(be=3);let Ue,G,de,Y;if(he){let ke=Ps[he];Ue=ke.vertexShader,G=ke.fragmentShader}else{Ue=x.vertexShader,G=x.fragmentShader;let ke=o.getVertexShaderStage(x),It=o.getFragmentShaderStage(x);o.update(x,ke,It),de=ke.id,Y=It.id}let ce=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),_e=k.isInstancedMesh===!0,Se=k.isBatchedMesh===!0,Ae=!!x.map,Oe=!!x.matcap,De=!!W,Ne=De&&W.isPMREMTexture===!0,ht=!!x.aoMap,je=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,Fe=!!x.normalMap,ze=!!x.displacementMap,He=!!x.emissiveMap,Be=!!x.metalnessMap,Ve=!!x.roughnessMap,ut=x.anisotropy>0,U=x.clearcoat>0,xt=x.diffuseRoughness>0,pt=x.dispersion>0,ne=x.retroreflectivity>0,Z=x.iridescence>0,ie=x.sheen>0,ve=x.transmission>0,oe=ut&&!!x.anisotropyMap,S=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,F=U&&!!x.clearcoatRoughnessMap,re=xt&&!!x.diffuseRoughnessMap,J=Z&&!!x.iridescenceMap,ye=Z&&!!x.iridescenceThicknessMap,pe=ie&&!!x.sheenColorMap,Q=ie&&!!x.sheenRoughnessMap,X=!!x.specularMap,me=!!x.specularColorMap,I=!!x.specularIntensityMap,ue=ve&&!!x.transmissionMap,ae=ve&&!!x.thicknessMap,we=!!x.gradientMap,Ie=!!x.alphaMap,Pe=x.alphaTest>0,Ge=!!x.alphaHash,mt=!!x.extensions,Re=ts;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Re=i.toneMapping);let qe=Ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ot={shaderID:he,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:G,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:Se,batchingColor:Se&&k._colorsTexture!==null,instancing:_e,instancingColor:_e&&k.instanceColor!==null,instancingMorph:_e&&k.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:Oe,envMap:De,envMapMode:De&&W.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?qe.length-1:null,envMapSize:Ne?qe[0].width:null,aoMap:ht,lightMap:je,bumpMap:Ce,normalMap:Fe,displacementMap:ze,emissiveMap:He,normalMapObjectSpace:Fe&&x.normalMapType===Nm,normalMapTangentSpace:Fe&&x.normalMapType===jh,packedNormalMap:Fe&&x.normalMapType===jh&&T1(x.normalMap.format),metalnessMap:Be,roughnessMap:Ve,anisotropy:ut,anisotropyMap:oe,clearcoat:U,clearcoatMap:S,clearcoatNormalMap:b,clearcoatRoughnessMap:F,diffuseRoughness:xt,diffuseRoughnessMap:re,dispersion:pt,retroreflection:ne,iridescence:Z,iridescenceMap:J,iridescenceThicknessMap:ye,sheen:ie,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:X,specularColorMap:me,specularIntensityMap:I,transmission:ve,transmissionMap:ue,thicknessMap:ae,gradientMap:we,opaque:x.transparent===!1&&x.blending===io&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Pe,alphaHash:Ge,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:ht&&f(x.aoMap.channel),lightMapUv:je&&f(x.lightMap.channel),bumpMapUv:Ce&&f(x.bumpMap.channel),normalMapUv:Fe&&f(x.normalMap.channel),displacementMapUv:ze&&f(x.displacementMap.channel),emissiveMapUv:He&&f(x.emissiveMap.channel),metalnessMapUv:Be&&f(x.metalnessMap.channel),roughnessMapUv:Ve&&f(x.roughnessMap.channel),anisotropyMapUv:oe&&f(x.anisotropyMap.channel),clearcoatMapUv:S&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:X&&f(x.specularMap.channel),specularColorMapUv:me&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:ue&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:Ie&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Fe||ut),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Ae||Ie),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:C.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&zt.getTransfer(x.map.colorSpace)===an,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&zt.getTransfer(x.emissiveMap.colorSpace)===an,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:mt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&x.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)A.push(z),A.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(A,x),p(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function p(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let A=d[x.type],z;if(A){let N=Ps[A];z=$m.clone(N.uniforms)}else z=x.uniforms;return z}function M(x,A){let z=h.get(A);return z!==void 0?++z.usedTimes:(z=new w1(i,A,x,s),l.push(z),h.set(A,z)),z}function y(x){if(--x.usedTimes===0){let A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:l,dispose:T}}function R1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function C1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,m,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=p),e++,_}function c(d,f,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);let M=o(d,f,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function l(d,f,g,v,m,p){let _=o(d,f,g,v,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||C1),n.length>1&&n.sort(f||vg),s.length>1&&s.sort(f||vg)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function I1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new xg,i.set(n,[a])):s>=r.length?(a=new xg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function P1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new at};break;case"SpotLight":t={position:new O,direction:new O,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function L1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var D1=0;function F1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N1(i){let e=new P1,t=L1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new _t,a=new _t;function o(l){let h=0,u=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,y=0,R=0,T=0,x=0,A=0,z=0,N=0;l.sort(F1);for(let C=0,B=l.length;C<B;C++){let L=l[C],j=L.color,$=L.intensity,W=L.distance,he=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Cr?he=L.shadow.map.texture:he=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=j.r*$,u+=j.g*$,d+=j.b*$;else if(L.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(L.sh.coefficients[P],$);N++}else if(L.isSunLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=he;let be=K.getViewportCount();for(let Ue=0;Ue<be;Ue++)n.sunShadowMatrix[v+Ue]=K.getMatrix(Ue),n.sunShadowCascade[v+Ue]=K._cascadeData[Ue];v+=be,g++}n.sun[f]=P,f++}else if(L.isDirectionalLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=he,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=P,m++}else if(L.isSpotLight){let P=e.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(j).multiplyScalar($),P.distance=W,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,n.spot[_]=P;let K=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,K.updateMatrices(L),L.castShadow&&z++),n.spotLightMatrix[_]=K.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=he,x++}_++}else if(L.isRectAreaLight){let P=e.get(L);P.color.copy(j).multiplyScalar($),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=P,M++}else if(L.isPointLight){let P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){let K=L.shadow,ee=t.get(L);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=he,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=P,p++}else if(L.isHemisphereLight){let P=e.get(L);P.skyColor.copy(L.color).multiplyScalar($),P.groundColor.copy(L.groundColor).multiplyScalar($),n.hemi[y]=P,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let k=n.hash;(k.sunLength!==f||k.directionalLength!==m||k.pointLength!==p||k.spotLength!==_||k.rectAreaLength!==M||k.hemiLength!==y||k.numSunShadows!==g||k.numDirectionalShadows!==R||k.numPointShadows!==T||k.numSpotShadows!==x||k.numSpotMaps!==A||k.numLightProbes!==N)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-z,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=N,k.sunLength=f,k.directionalLength=m,k.pointLength=p,k.spotLength=_,k.rectAreaLength=M,k.hemiLength=y,k.numSunShadows=g,k.numDirectionalShadows=R,k.numPointShadows=T,k.numSpotShadows=x,k.numSpotMaps=A,k.numLightProbes=N,n.version=D1++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(y.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function bg(i){let e=new N1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function U1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bg(i),e.set(s,[o])):r>=a.length?(o=new bg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`,B1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],z1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],_g=new _t,Pc=new O,jf=new O;function H1(i,e,t){let n=new Tr,s=new et,r=new et,a=new Wt,o=new eh,c=new th,l={},h=t.maxTextureSize,u={[Kn]:Bn,[Bn]:Kn,[xn]:xn},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:O1,fragmentShader:k1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let p=this.type;this.render=function(T,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===pm&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let z=i.getRenderTarget(),N=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ta),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let B=p!==this.type;B&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(j=>j.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,j=T.length;L<j;L++){let $=T[L],W=$.shadow;if(W===void 0){gt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();s.multiply(he),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,W.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=P,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===no){if($.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Qn(s.x,s.y,{format:Cr,type:Ki,minFilter:gn,magFilter:gn,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Ys(s.x,s.y,Li),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=js,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn}else $.isPointLight?(W.map=new Dc(s.x),W.map.depthTexture=new nc(s.x,xs)):(W.map=new Qn(s.x,s.y),W.map.depthTexture=new Ys(s.x,s.y,xs)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=js,this.type===ea?(W.map.depthTexture.compareFunction=P?Uf:Nf,W.map.depthTexture.minFilter=gn,W.map.depthTexture.magFilter=gn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,A);let ee=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:A.layers;for(let be=0;be<K;be++){let Ue=W.getCamera(be);if($.isPointLight){let G=W.camera,de=W.matrix,Y=$.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),Pc.setFromMatrixPosition($.matrixWorld),G.position.copy(Pc),jf.copy(G.position),jf.add(B1[be]),G.up.copy(z1[be]),G.lookAt(jf),G.updateMatrixWorld(),de.makeTranslation(-Pc.x,-Pc.y,-Pc.z),_g.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W._frustum.setFromProjectionMatrix(_g,G.coordinateSystem,G.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,be),i.clear();else{be===0&&(i.setRenderTarget(W.map),i.clear());let G=W.getViewport(be);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),C.viewport(a)}n=W.getFrustum(be),y(x,A,Ue,$,ee,this.type)}W.isPointLightShadow!==!0&&this.type===no&&_(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(z,N,k)};function _(T,x){let A=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qn(s.x,s.y,{format:Cr,type:Ki}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,A,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,A,f,v,null)}function M(T,x,A,z){let N=null,k=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)N=k;else if(N=A.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=N.uuid,B=x.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let j=L[B];j===void 0&&(j=N.clone(),L[B]=j,x.addEventListener("dispose",R)),N=j}if(N.visible=x.visible,N.wireframe=x.wireframe,z===no?N.side=x.shadowSide!==null?x.shadowSide:x.side:N.side=x.shadowSide!==null?x.shadowSide:u[x.side],N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let C=i.properties.get(N);C.light=A}return N}function y(T,x,A,z,N,k){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===no)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let L=e.update(T),j=T.material;if(Array.isArray(j)){let $=L.groups;for(let W=0,he=$.length;W<he;W++){let P=$[W],K=j[P.materialIndex];if(K&&K.visible){let ee=M(T,K,z,k);T.onBeforeShadow(i,T,x,A,L,ee,P),i.renderBufferDirect(A,null,L,ee,T,P),T.onAfterShadow(i,T,x,A,L,ee,P)}}}else if(j.visible){let $=M(T,j,z,k);T.onBeforeShadow(i,T,x,A,L,$,null),i.renderBufferDirect(A,null,L,$,T,null),T.onAfterShadow(i,T,x,A,L,$,null)}}let B=T.children;for(let L=0,j=B.length;L<j;L++)y(B[L],x,A,z,N,k)}function R(T){T.target.removeEventListener("dispose",R);for(let A in l){let z=l[A],N=T.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function G1(i,e){function t(){let I=!1,ue=new Wt,ae=null,we=new Wt(0,0,0,0);return{setMask:function(Ie){ae!==Ie&&!I&&(i.colorMask(Ie,Ie,Ie,Ie),ae=Ie)},setLocked:function(Ie){I=Ie},setClear:function(Ie,Pe,Ge,mt,Re){Re===!0&&(Ie*=mt,Pe*=mt,Ge*=mt),ue.set(Ie,Pe,Ge,mt),we.equals(ue)===!1&&(i.clearColor(Ie,Pe,Ge,mt),we.copy(ue))},reset:function(){I=!1,ae=null,we.set(-1,0,0,0)}}}function n(){let I=!1,ue=!1,ae=null,we=null,Ie=null;return{setReversed:function(Pe){if(ue!==Pe){let Ge=e.get("EXT_clip_control");Pe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ue=Pe;let mt=Ie;Ie=null,this.setClear(mt)}},getReversed:function(){return ue},setTest:function(Pe){Pe?q(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Pe){ae!==Pe&&!I&&(i.depthMask(Pe),ae=Pe)},setFunc:function(Pe){if(ue&&(Pe=qm[Pe]),we!==Pe){switch(Pe){case Dl:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Oa:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Ol:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ie!==Pe&&(Ie=Pe,ue&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){I=!1,ae=null,we=null,Ie=null,ue=!1}}}function s(){let I=!1,ue=null,ae=null,we=null,Ie=null,Pe=null,Ge=null,mt=null,Re=null;return{setTest:function(qe){I||(qe?q(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(qe){ue!==qe&&!I&&(i.stencilMask(qe),ue=qe)},setFunc:function(qe,ot,ke){(ae!==qe||we!==ot||Ie!==ke)&&(i.stencilFunc(qe,ot,ke),ae=qe,we=ot,Ie=ke)},setOp:function(qe,ot,ke){(Pe!==qe||Ge!==ot||mt!==ke)&&(i.stencilOp(qe,ot,ke),Pe=qe,Ge=ot,mt=ke)},setLocked:function(qe){I=qe},setClear:function(qe){Re!==qe&&(i.clearStencil(qe),Re=qe)},reset:function(){I=!1,ue=null,ae=null,we=null,Ie=null,Pe=null,Ge=null,mt=null,Re=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,M=null,y=null,R=null,T=null,x=null,A=new at(0,0,0),z=0,N=!1,k=null,C=null,B=null,L=null,j=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,he=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(P)[1]),W=he>=1):P.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),W=he>=2);let K=null,ee={},be=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),G=new Wt().fromArray(be),de=new Wt().fromArray(Ue);function Y(I,ue,ae,we){let Ie=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(I,Pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ae;Ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ue+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Pe}let ce={};ce[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Oa),Ce(!1),Fe(xf),q(i.CULL_FACE),ht(ta);function q(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function _e(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Se(I,ue){return d[I]!==ue?(i.bindFramebuffer(I,ue),d[I]=ue,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ae(I,ue){let ae=g,we=!1;if(I){ae=f.get(ue),ae===void 0&&(ae=[],f.set(ue,ae));let Ie=I.textures;if(ae.length!==Ie.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ge=Ie.length;Pe<Ge;Pe++)ae[Pe]=i.COLOR_ATTACHMENT0+Pe;ae.length=Ie.length,we=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,we=!0);we&&i.drawBuffers(ae)}function Oe(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let De={[ia]:i.FUNC_ADD,[mm]:i.FUNC_SUBTRACT,[gm]:i.FUNC_REVERSE_SUBTRACT};De[vm]=i.MIN,De[xm]=i.MAX;let Ne={[_c]:i.ZERO,[sa]:i.ONE,[bm]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Sm]:i.DST_COLOR,[ym]:i.DST_ALPHA,[_m]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[wm]:i.ONE_MINUS_DST_COLOR,[Mm]:i.ONE_MINUS_DST_ALPHA,[Tm]:i.CONSTANT_COLOR,[Am]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Cm]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(I,ue,ae,we,Ie,Pe,Ge,mt,Re,qe){if(I===ta){m===!0&&(_e(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),I!==bc){if(I!==p||qe!==N){if((_!==ia||R!==ia)&&(i.blendEquation(i.FUNC_ADD),_=ia,R=ia),qe)switch(I){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _f:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Rt("WebGLState: Invalid blending: ",I);break}else switch(I){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bf:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _f:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",I);break}M=null,y=null,T=null,x=null,A.set(0,0,0),z=0,p=I,N=qe}return}Ie=Ie||ue,Pe=Pe||ae,Ge=Ge||we,(ue!==_||Ie!==R)&&(i.blendEquationSeparate(De[ue],De[Ie]),_=ue,R=Ie),(ae!==M||we!==y||Pe!==T||Ge!==x)&&(i.blendFuncSeparate(Ne[ae],Ne[we],Ne[Pe],Ne[Ge]),M=ae,y=we,T=Pe,x=Ge),(mt.equals(A)===!1||Re!==z)&&(i.blendColor(mt.r,mt.g,mt.b,Re),A.copy(mt),z=Re),p=I,N=!1}function je(I,ue){I.side===xn?_e(i.CULL_FACE):q(i.CULL_FACE);let ae=I.side===Bn;ue&&(ae=!ae),Ce(ae),I.blending===io&&I.transparent===!1?ht(ta):ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let we=I.stencilWrite;o.setTest(we),we&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),He(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){k!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),k=I)}function Fe(I){I!==fm?(q(i.CULL_FACE),I!==C&&(I===xf?i.cullFace(i.BACK):I===dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),C=I}function ze(I){I!==B&&(W&&i.lineWidth(I),B=I)}function He(I,ue,ae){I?(q(i.POLYGON_OFFSET_FILL),(L!==ue||j!==ae)&&(L=ue,j=ae,a.getReversed()&&(ue=-ue,ae=-ae),i.polygonOffset(ue,ae))):_e(i.POLYGON_OFFSET_FILL)}function Be(I){I?q(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ve(I){I===void 0&&(I=i.TEXTURE0+$-1),K!==I&&(i.activeTexture(I),K=I)}function ut(I,ue,ae){ae===void 0&&(K===null?ae=i.TEXTURE0+$-1:ae=K);let we=ee[ae];we===void 0&&(we={type:void 0,texture:void 0},ee[ae]=we),(we.type!==I||we.texture!==ue)&&(K!==ae&&(i.activeTexture(ae),K=ae),i.bindTexture(I,ue||ce[I]),we.type=I,we.texture=ue)}function U(){let I=ee[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function ne(){try{i.texSubImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function Z(){try{i.texSubImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function oe(){try{i.texStorage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){Rt("WebGLState:",I)}}function F(){try{i.texImage3D(...arguments)}catch(I){Rt("WebGLState:",I)}}function re(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function J(I,ue){u[I]!==ue&&(i.pixelStorei(I,ue),u[I]=ue)}function ye(I){G.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),G.copy(I))}function pe(I){de.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),de.copy(I))}function Q(I,ue){let ae=l.get(ue);ae===void 0&&(ae=new WeakMap,l.set(ue,ae));let we=ae.get(I);we===void 0&&(we=i.getUniformBlockIndex(ue,I.name),i.uniformBlockBinding(ue,we,we),ae.set(I,we))}function X(I,ue,ae){let Ie=l.get(ue).get(I);c[Ie]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,ae),c[Ie]=ae)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ee={},d={},c={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,M=null,y=null,R=null,T=null,x=null,A=new at(0,0,0),z=0,N=!1,k=null,C=null,B=null,L=null,j=null,G.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:_e,bindFramebuffer:Se,drawBuffers:Ae,useProgram:Oe,setBlending:ht,setMaterial:je,setFlipSided:Ce,setCullFace:Fe,setLineWidth:ze,setPolygonOffset:He,setScissorTest:Be,activeTexture:Ve,bindTexture:ut,unbindTexture:U,compressedTexImage2D:xt,compressedTexImage3D:pt,texImage2D:b,texImage3D:F,pixelStorei:J,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:X,texStorage2D:oe,texStorage3D:S,texSubImage2D:ne,texSubImage3D:Z,compressedTexSubImage2D:ie,compressedTexSubImage3D:ve,scissor:ye,viewport:pe,reset:me}}function V1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(S=>g.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,b){return m?new OffscreenCanvas(S,b):Ba("canvas")}function _(S,b,F){let re=1,J=oe(S);if((J.width>F||J.height>F)&&(re=F/Math.max(J.width,J.height)),re<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ye=Math.floor(re*J.width),pe=Math.floor(re*J.height);d===void 0&&(d=p(ye,pe));let Q=b?p(ye,pe):d;return Q.width=ye,Q.height=pe,Q.getContext("2d").drawImage(S,0,0,ye,pe),gt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ye+"x"+pe+")."),Q}else return"data"in S&&gt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function M(S){return S.generateMipmaps}function y(S){i.generateMipmap(S)}function R(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,b,F,re,J,ye=!1){if(S!==null){if(i[S]!==void 0)return i[S];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8),F===i.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),F===i.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),b===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8),F===i.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),F===i.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(F===i.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),F===i.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let X=ye?qo:zt.getTransfer(J);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=X===an?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),F===i.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(S,b){let F;return S?b===null||b===xs||b===ca?F=i.DEPTH24_STENCIL8:b===Li?F=i.DEPTH32F_STENCIL8:b===ao&&(F=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xs||b===ca?F=i.DEPTH_COMPONENT24:b===Li?F=i.DEPTH_COMPONENT32F:b===ao&&(F=i.DEPTH_COMPONENT16),F}function A(S,b){return M(S)===!0||S.isFramebufferTexture&&S.minFilter!==mn&&S.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function z(S){let b=new WeakRef(S);n.get(S).__ref=b,g.add(b),v.register(S,b,b)}function N(S){let b=n.get(S).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function k(S){B(S.target)}function C(S){L(S.target)}function B(S){S.removeEventListener("dispose",k),N(S),$(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function L(S){S.removeEventListener("dispose",C),N(S),he(S)}function j(){for(let S of g){let b=S.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):B(b))}g.clear(),u.clear()}function $(S){let b=n.get(S);if(b.__webglInit===void 0)return;let F=S.source,re=f.get(F);if(re){let J=re[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&W(S),Object.keys(re).length===0&&f.delete(F)}n.remove(S)}function W(S){let b=n.get(S);i.deleteTexture(b.__webglTexture);let F=S.source,re=f.get(F);delete re[b.__cacheKey],a.memory.textures--}function he(S){let b=n.get(S);b.__depthDisposeCallback&&b.__depthDisposeCallback();let F=S.depthTexture;if(F&&F.renderTarget===S&&B(F),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ye=0;ye<b.__webglFramebuffer[J].length;ye++)i.deleteFramebuffer(b.__webglFramebuffer[J][ye]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=S.textures;for(let J=0,ye=re.length;J<ye;J++){let pe=n.get(re[J]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(re[J])}n.remove(S)}let P=0;function K(){P=0}function ee(){return P}function be(S){P=S}function Ue(){let S=P;return S>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,S}function G(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.mipmapsAutoUpdate),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function de(S,b){let F=n.get(S);if(S.isVideoTexture&&ie(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&F.__version!==S.version){let re=S.image;if(re===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{je(F,S,b);return}}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function Y(S,b){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){je(F,S,b);return}else S.isExternalTexture&&(F.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function ce(S,b){let F=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){je(F,S,b);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function q(S,b){let F=n.get(S);if(S.version>0&&F.__version!==S.version){Ce(F,S,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let _e={[Pi]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Qi]:i.MIRRORED_REPEAT},Se={[mn]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ae={[Om]:i.NEVER,[Of]:i.ALWAYS,[km]:i.LESS,[Nf]:i.LEQUAL,[Bm]:i.EQUAL,[Uf]:i.GEQUAL,[zm]:i.GREATER,[Hm]:i.NOTEQUAL};function Oe(S,b){if(b.type===Li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===ro||b.magFilter===oa||b.magFilter===li||b.minFilter===gn||b.minFilter===ro||b.minFilter===oa||b.minFilter===li)&&gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,_e[b.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,_e[b.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,_e[b.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Se[b.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Se[b.minFilter]),b.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==oa&&b.minFilter!==li||b.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function De(S,b){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",k),z(b));let re=b.source,J=f.get(re);J===void 0&&(J={},f.set(re,J));let ye=G(b);if(ye!==S.__cacheKey){J[ye]===void 0&&(J[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[ye].usedTimes++;let pe=J[S.__cacheKey];pe!==void 0&&(J[S.__cacheKey].usedTimes--,pe.usedTimes===0&&W(b)),S.__cacheKey=ye,S.__webglTexture=J[ye].texture}return F}function Ne(S,b,F){return Math.floor(Math.floor(S/F)/b)}function ht(S,b,F,re){let ye=S.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,F,re,b.data);else{ye.sort((I,ue)=>I.start-ue.start);let pe=0;for(let I=1;I<ye.length;I++){let ue=ye[pe],ae=ye[I],we=ue.start+ue.count,Ie=Ne(ae.start,b.width,4),Pe=Ne(ue.start,b.width,4);ae.start<=we+1&&Ie===Pe&&Ne(ae.start+ae.count-1,b.width,4)===Ie?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++pe,ye[pe]=ae)}ye.length=pe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,ue=ye.length;I<ue;I++){let ae=ye[I],we=Math.floor(ae.start/4),Ie=Math.ceil(ae.count/4),Pe=we%b.width,Ge=Math.floor(we/b.width),mt=Ie,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Ge,mt,Re,F,re,b.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function je(S,b,F){let re=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=i.TEXTURE_3D);let J=De(S,b),ye=b.source;t.bindTexture(re,S.__webglTexture,i.TEXTURE0+F);let pe=n.get(ye);if(ye.version!==pe.__version||J===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Re=zt.getPrimaries(zt.workingColorSpace),qe=b.colorSpace===ns?null:zt.getPrimaries(b.colorSpace),ot=b.colorSpace===ns||Re===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let X=_(b.image,!1,s.maxTextureSize);X=ve(b,X);let me=r.convert(b.format,b.colorSpace),I=r.convert(b.type),ue=T(b.internalFormat,me,I,b.normalized,b.colorSpace,b.isVideoTexture);Oe(re,b);let ae,we=b.mipmaps,Ie=b.isVideoTexture!==!0,Pe=pe.__version===void 0||J===!0,Ge=ye.dataReady,mt=A(b,X);if(b.isDepthTexture)ue=x(b.format===sr,b.type),Pe&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,ue,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,ue,X.width,X.height,0,me,I,null));else if(b.isDataTexture)if(we.length>0){Ie&&Pe&&t.texStorage2D(i.TEXTURE_2D,mt,ue,we[0].width,we[0].height);for(let Re=0,qe=we.length;Re<qe;Re++)ae=we[Re],Ie?Ge&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ae.width,ae.height,me,I,ae.data):t.texImage2D(i.TEXTURE_2D,Re,ue,ae.width,ae.height,0,me,I,ae.data);b.generateMipmaps=!1}else Ie?(Pe&&t.texStorage2D(i.TEXTURE_2D,mt,ue,X.width,X.height),Ge&&ht(b,X,me,I)):t.texImage2D(i.TEXTURE_2D,0,ue,X.width,X.height,0,me,I,X.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ie&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,ue,we[0].width,we[0].height,X.depth);for(let Re=0,qe=we.length;Re<qe;Re++)if(ae=we[Re],b.format!==Hi)if(me!==null)if(Ie){if(Ge)if(b.layerUpdates.size>0){let ot=Xf(ae.width,ae.height,b.format,b.type);for(let ke of b.layerUpdates){let It=ae.data.subarray(ke*ot/ae.data.BYTES_PER_ELEMENT,(ke+1)*ot/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,ke,ae.width,ae.height,1,me,It)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ae.width,ae.height,X.depth,me,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,ue,ae.width,ae.height,X.depth,0,ae.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ae.width,ae.height,X.depth,me,I,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,ue,ae.width,ae.height,X.depth,0,me,I,ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ie&&Pe&&t.texStorage2D(i.TEXTURE_2D,mt,ue,we[0].width,we[0].height);for(let Re=0,qe=we.length;Re<qe;Re++)ae=we[Re],b.format!==Hi?me!==null?Ie?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,ae.width,ae.height,me,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,ue,ae.width,ae.height,0,ae.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ge&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ae.width,ae.height,me,I,ae.data):t.texImage2D(i.TEXTURE_2D,Re,ue,ae.width,ae.height,0,me,I,ae.data)}else if(b.isDataArrayTexture)if(Ie){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,ue,X.width,X.height,X.depth),Ge)if(b.layerUpdates.size>0){let Re=Xf(X.width,X.height,b.format,b.type);for(let qe of b.layerUpdates){let ot=X.data.subarray(qe*Re/X.data.BYTES_PER_ELEMENT,(qe+1)*Re/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,X.width,X.height,1,me,I,ot)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,me,I,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,X.width,X.height,X.depth,0,me,I,X.data);else if(b.isData3DTexture)Ie?(Pe&&t.texStorage3D(i.TEXTURE_3D,mt,ue,X.width,X.height,X.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,me,I,X.data)):t.texImage3D(i.TEXTURE_3D,0,ue,X.width,X.height,X.depth,0,me,I,X.data);else if(b.isFramebufferTexture){if(Pe)if(Ie)t.texStorage2D(i.TEXTURE_2D,mt,ue,X.width,X.height);else{let Re=X.width,qe=X.height;for(let ot=0;ot<mt;ot++)t.texImage2D(i.TEXTURE_2D,ot,ue,Re,qe,0,me,I,null),Re>>=1,qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Re=i.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),X.parentNode!==Re){Re.appendChild(X),u.add(b),Re.onpaint=qe=>{let ot=qe.changedElements;for(let ke of u)ot.includes(ke.image)&&(ke.needsUpdate=!0)},Re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{let ot=i.RGBA,ke=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,ke,It,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(Ie&&Pe){let Re=oe(we[0]);t.texStorage2D(i.TEXTURE_2D,mt,ue,Re.width,Re.height)}for(let Re=0,qe=we.length;Re<qe;Re++)ae=we[Re],Ie?Ge&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,me,I,ae):t.texImage2D(i.TEXTURE_2D,Re,ue,me,I,ae);b.generateMipmaps=!1}else if(Ie){if(Pe){let Re=oe(X);t.texStorage2D(i.TEXTURE_2D,mt,ue,Re.width,Re.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,I,X)}else t.texImage2D(i.TEXTURE_2D,0,ue,me,I,X);M(b)&&b.mipmapsAutoUpdate===!0&&y(re),pe.__version=ye.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function Ce(S,b,F){if(b.image.length!==6)return;let re=De(S,b),J=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+F);let ye=n.get(J);if(J.version!==ye.__version||re===!0){t.activeTexture(i.TEXTURE0+F);let pe=zt.getPrimaries(zt.workingColorSpace),Q=b.colorSpace===ns?null:zt.getPrimaries(b.colorSpace),X=b.colorSpace===ns||pe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let ke=0;ke<6;ke++)!me&&!I?ue[ke]=_(b.image[ke],!0,s.maxCubemapSize):ue[ke]=I?b.image[ke].image:b.image[ke],ue[ke]=ve(b,ue[ke]);let ae=ue[0],we=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),Pe=T(b.internalFormat,we,Ie,b.normalized,b.colorSpace),Ge=b.isVideoTexture!==!0,mt=ye.__version===void 0||re===!0,Re=J.dataReady,qe=A(b,ae);Oe(i.TEXTURE_CUBE_MAP,b);let ot;if(b.isDepthTexture){if(Pe=x(b.format===sr,b.type),mt)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ae.width,ae.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Pe,ae.width,ae.height,0,we,Ie,null)}else if(me){Ge&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Pe,ae.width,ae.height);for(let ke=0;ke<6;ke++){ot=ue[ke].mipmaps;for(let It=0;It<ot.length;It++){let bt=ot[It];b.format!==Hi?we!==null?Ge?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It,0,0,bt.width,bt.height,we,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It,Pe,bt.width,bt.height,0,bt.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It,0,0,bt.width,bt.height,we,Ie,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It,Pe,bt.width,bt.height,0,we,Ie,bt.data)}}}else{if(ot=b.mipmaps,Ge&&mt){ot.length>0&&qe++;let ke=oe(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Pe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(I){Ge?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ue[ke].width,ue[ke].height,we,Ie,ue[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Pe,ue[ke].width,ue[ke].height,0,we,Ie,ue[ke].data);for(let It=0;It<ot.length;It++){let Jt=ot[It].image[ke].image;Ge?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It+1,0,0,Jt.width,Jt.height,we,Ie,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It+1,Pe,Jt.width,Jt.height,0,we,Ie,Jt.data)}}else{Ge?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,we,Ie,ue[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Pe,we,Ie,ue[ke]);for(let It=0;It<ot.length;It++){let bt=ot[It];Ge?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It+1,0,0,we,Ie,bt.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,It+1,Pe,we,Ie,bt.image[ke])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ye.__version=J.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function Fe(S,b,F,re,J,ye){let pe=r.convert(F.format,F.colorSpace),Q=r.convert(F.type),X=T(F.internalFormat,pe,Q,F.normalized,F.colorSpace),me=n.get(b),I=n.get(F);if(I.__renderTarget=b,!me.__hasExternalTextures){let ue=Math.max(1,b.width>>ye),ae=Math.max(1,b.height>>ye);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ye,X,ue,ae,b.depth,0,pe,Q,null):t.texImage2D(J,ye,X,ue,ae,0,pe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),Z(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,J,I.__webglTexture,0,ne(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,J,I.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(S,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,S),b.depthBuffer){let re=b.depthTexture,J=re&&re.isDepthTexture?re.type:null,ye=x(b.stencilBuffer,J),pe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(b),ye,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(b),ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,S)}else{let re=b.textures;for(let J=0;J<re.length;J++){let ye=re[J],pe=r.convert(ye.format,ye.colorSpace),Q=r.convert(ye.type),X=T(ye.internalFormat,pe,Q,ye.normalized,ye.colorSpace);Z(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(b),X,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(b),X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(S,b,F){let re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(b.depthTexture);J.__renderTarget=b;let ye=re?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=!0),re?q(b.depthTexture,0):de(b.depthTexture,0);let pe=J.__webglTexture,Q=ne(b),X=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,me=b.depthTexture.format===sr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===js)Z(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,X,pe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,me,X,pe,0);else if(b.depthTexture.format===sr)Z(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,X,pe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,me,X,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(S){let b=n.get(S),F=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let re=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",J)};re.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=re}if(S.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let re=0;re<6;re++)He(b.__webglFramebuffer[re],S,re);else S.texture.mipmaps.length>0?He(b.__webglFramebuffer[0],S,0):He(b.__webglFramebuffer,S,0);else if(F){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=i.createRenderbuffer(),ze(b.__webglDepthbuffer[re],S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ye)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ze(b.__webglDepthbuffer,S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(S,b,F){let re=n.get(S);b!==void 0&&Fe(re.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Be(S)}function ut(S){let b=S.texture,F=n.get(S),re=n.get(b);S.addEventListener("dispose",C),z(S);let J=S.textures,ye=S.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=b.version,a.memory.textures++),ye){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let X=0;X<b.mipmaps.length;X++)F.__webglFramebuffer[Q][X]=i.createFramebuffer()}else F.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)F.__webglFramebuffer[Q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(pe)for(let Q=0,X=J.length;Q<X;Q++){let me=n.get(J[Q]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Z(S)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let X=J[Q];F.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let me=r.convert(X.format,X.colorSpace),I=r.convert(X.type),ue=T(X.internalFormat,me,I,X.normalized,X.colorSpace,S.isXRRenderTarget===!0),ae=ne(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ue,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)Fe(F.__webglFramebuffer[Q][X],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,X);else Fe(F.__webglFramebuffer[Q],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Q=0,X=J.length;Q<X;Q++){let me=J[Q],I=n.get(me),ue=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ue=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,I.__webglTexture),Oe(ue,me),Fe(F.__webglFramebuffer,S,me,i.COLOR_ATTACHMENT0+Q,ue,0),M(me)&&y(ue)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Q=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Oe(Q,b),b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)Fe(F.__webglFramebuffer[X],S,b,i.COLOR_ATTACHMENT0,Q,X);else Fe(F.__webglFramebuffer,S,b,i.COLOR_ATTACHMENT0,Q,0);M(b)?y(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Be(S)}function U(S){let b=S.textures;for(let F=0,re=b.length;F<re;F++){let J=b[F];if(M(J)&&J.mipmapsAutoUpdate===!0){let ye=R(S),pe=n.get(J).__webglTexture;t.bindTexture(ye,pe),y(ye),t.unbindTexture()}}}let xt=[];function pt(S){if(S.samples>0){if(Z(S)===!1){let b=S.textures,F=S.width,re=S.height,J=i.COLOR_BUFFER_BIT,ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(S),Q=b.length>1;if(Q)for(let me=0;me<b.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<b.length;me++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let I=n.get(b[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,F,re,0,0,F,re,J,i.NEAREST),c===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+me),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&xt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<b.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let I=n.get(b[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&c){let b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ne(S){return Math.min(s.maxSamples,S.samples)}function Z(S){let b=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ie(S){let b=a.render.frame;h.get(S)!==b&&(h.set(S,b),S.update())}function ve(S,b){let F=S.colorSpace,re=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||F!==ri&&F!==ns&&(zt.getTransfer(F)===an?(re!==Hi||J!==Si)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",F)),b}function oe(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=K,this.getTextureUnits=ee,this.setTextureUnits=be,this.setTexture2D=de,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=q,this.rebindTextures=Ve,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Z,this.dispose=j}function W1(i,e){function t(n,s=ns){let r,a=zt.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rf)return i.BYTE;if(n===Cf)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===Lf)return i.ALPHA;if(n===Df)return i.RGB;if(n===Hi)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===Cr)return i.RG;if(n===vh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===Sc||n===wc||n===Ec||n===Tc)if(a===an)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bh||n===_h||n===yh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===wh||n===Eh||n===Th||n===Ah||n===Ac||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===wh)return a===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ac)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Fh||n===Nh||n===Uh||n===Oh||n===kh||n===Bh||n===zh||n===Hh||n===Gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return a===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vh||n===Wh||n===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vh)return a===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===Xh||n===Rc||n===Kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ca?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:q1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Es{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new nd,p={},_=t.getContextAttributes(),M=null,y=null,R=[],T=[],x=new et,A=null,z=null,N=new Rn;N.viewport=new Wt;let k=new Rn;k.viewport=new Wt;let C=[N,k],B=new lh,L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let de=R[G];return de===void 0&&(de=new Wa,R[G]=de),de.getTargetRaySpace()},this.getControllerGrip=function(G){let de=R[G];return de===void 0&&(de=new Wa,R[G]=de),de.getGripSpace()},this.getHand=function(G){let de=R[G];return de===void 0&&(de=new Wa,R[G]=de),de.getHandSpace()};function $(G){let de=T.indexOf(G.inputSource);if(de===-1)return;let Y=R[de];Y!==void 0&&(Y.update(G.inputSource,G.frame,l||a),Y.dispatchEvent({type:G.type,data:G.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",he);for(let G=0;G<R.length;G++){let de=T[G];de!==null&&(T[G]=null,R[G].disconnect(de))}L=null,j=null,m.reset();for(let G in p)delete p[G];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),z!==null){let G=z.camera;G.fov=z.fov,G.zoom=z.zoom,G.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",he),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ce=null,q=null;_.depth&&(q=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=_.stencil?sr:js,ce=_.stencil?ca:xs);let _e={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Qn(d.textureWidth,d.textureHeight,{format:Hi,type:Si,depthTexture:new Ys(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Qn(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(G){for(let de=0;de<G.removed.length;de++){let Y=G.removed[de],ce=T.indexOf(Y);ce>=0&&(T[ce]=null,R[ce].disconnect(Y))}for(let de=0;de<G.added.length;de++){let Y=G.added[de],ce=T.indexOf(Y);if(ce===-1){for(let _e=0;_e<R.length;_e++)if(_e>=T.length){T.push(Y),ce=_e;break}else if(T[_e]===null){T[_e]=Y,ce=_e;break}if(ce===-1)break}let q=R[ce];q&&q.connect(Y)}}function P(G,de){de===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(de.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let de=G.near,Y=G.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),B.near=k.near=N.near=de,B.far=k.far=N.far=Y,(L!==B.near||j!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,j=B.far),B.layers.mask=G.layers.mask|6,N.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let ce=G.parent,q=B.cameras;P(B,ce);for(let _e=0;_e<q.length;_e++)P(q[_e],ce);B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&G.isPerspectiveCamera&&(z={camera:G,fov:G.fov,zoom:G.zoom}),K(G,B,ce)};function K(G,de,Y){Y===null?G.matrix.copy(de.matrixWorld):(G.matrix.copy(Y.matrixWorld),G.matrix.invert(),G.matrix.multiply(de.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(de.projectionMatrix),G.projectionMatrixInverse.copy(de.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=qr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(G){return p[G]};let ee=null;function be(G,de){if(h=de.getViewerPose(l||a),g=de,h!==null){let Y=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ce=!1;Y.length!==B.cameras.length&&(B.cameras.length=0,ce=!0);for(let Ae=0;Ae<Y.length;Ae++){let Oe=Y[Ae],De=null;if(f!==null)De=f.getViewport(Oe);else{let ht=u.getViewSubImage(d,Oe);De=ht.viewport,Ae===0&&(e.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(y))}let Ne=C[Ae];Ne===void 0&&(Ne=new Rn,Ne.layers.enable(Ae),Ne.viewport=new Wt,C[Ae]=Ne),Ne.matrix.fromArray(Oe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Oe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(De.x,De.y,De.width,De.height),Ae===0&&(B.matrix.copy(Ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ce===!0&&B.cameras.push(Ne)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ae=u.getDepthInformation(Y[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(q&&q.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<Y.length;Ae++){let Oe=Y[Ae].camera;if(Oe){let De=p[Oe];De||(De=new ic,p[Oe]=De);let Ne=u.getCameraImage(Oe);De.sourceTexture=Ne}}}}for(let Y=0;Y<R.length;Y++){let ce=T[Y],q=R[Y];ce!==null&&q!==void 0&&q.update(ce,de,l||a)}ee&&ee(G,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Ue=new yg;Ue.setAnimationLoop(be),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}},X1=new _t,Pg=new Ct;Pg.set(-1,0,0,0,1,0,0,0,1);function K1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j1(i,e,t,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(_,R);let T=e.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let M=i.createBuffer(),y=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,x=y.length;T<x;T++){let A=y[T];if(Array.isArray(A))for(let z=0,N=A.length;z<N;z++)h(A[z],T,z,R);else h(A,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,R){if(d(_,M,y,R)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let z=0;z<x.length;z++){let N=x[z],k=v(N,!0);u(N,_.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,R){let T=_.value,x=M+"_"+y;if(Array.isArray(T)){R[x]===void 0&&(R[x]=[]);let A=R[x],z=!1;for(let N=0;N<T.length;N++)f(T[N],A,N)===!0&&(z=!0);return z}return f(T,R,x)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let R=M[y];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(_){let M=_.uniforms,y=0,R=16;for(let x=0,A=M.length;x<A;x++){let z=Array.isArray(M[x])?M[x]:[M[x]];for(let N=0,k=z.length;N<k;N++){let C=z[N],B=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(M[x])||Array.isArray(C.value),j=y;for(let W=0,he=B.length;W<he;W++){let P=B[W],K=v(P,L),ee=y%R,be=ee%K.boundary,Ue=ee+be;y+=be,Ue!==0&&R-Ue<K.storage&&(y+=R-Ue),W===0&&(j=y),y+=K.storage}let $=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new $((y-j)/Float32Array.BYTES_PER_ELEMENT),C.__offset=j}}let T=y%R;return T>0&&(y+=R-T),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Is=null;function $1(){return Is===null&&(Is=new Ts(Y1,16,16,Cr,Ki),Is.name="DFG_LUT",Is.minFilter=gn,Is.magFilter=gn,Is.wrapS=Ui,Is.wrapT=Ui,Is.generateMipmaps=!1,Is.needsUpdate=!0),Is}var eu=class{constructor(e={}){let{canvas:t=Gm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Si}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,m=new Set([xh,vh,gh]),p=new Set([Si,xs,ao,ca,dh,ph]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},R=null,T=null,x=[],A=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,k=!1,C=null,B=null,L=null,j=null;this._outputColorSpace=cn;let $=0,W=0,he=null,P=-1,K=null,ee=new Wt,be=new Wt,Ue=null,G=new at(0),de=0,Y=t.width,ce=t.height,q=1,_e=null,Se=null,Ae=new Wt(0,0,Y,ce),Oe=new Wt(0,0,Y,ce),De=!1,Ne=new Tr,ht=new Gl,je=!1,Ce=!1,Fe=new _t,ze=new O,He=new Wt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ut(){return he===null?q:1}let U=n;function xt(w,H){return t.getContext(w,H)}let pt,ne,Z,ie,ve,oe,S,b,F,re,J,ye,pe,Q,X,me,I,ue,ae,we,Ie,Pe,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",ke,!1),U===null){let H="webgl2";if(U=xt(H,w),U===null)throw xt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(w){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Rt("WebGLRenderer: "+w.message),w}function mt(){pt=new cy(U),pt.init(),Ie=new W1(U,pt),ne=new $_(U,pt,e,Ie),Z=new G1(U,pt),ne.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),B=U.createFramebuffer(),L=U.createFramebuffer(),j=U.createFramebuffer(),ie=new uy(U),ve=new R1,oe=new V1(U,pt,Z,ve,ne,Ie,ie),S=new oy(N),b=new dx(U),Pe=new j_(U,b),F=new ly(U,b,ie,Pe),re=new dy(U,F,b,Pe,ie),ue=new fy(U,ne,oe),X=new Z_(ve),J=new A1(N,S,pt,ne,Pe,X),ye=new K1(N,ve),pe=new I1,Q=new U1(pt),I=new K_(N,S,Z,re,g,c),me=new H1(N,re,ne),Ge=new j1(U,ie,ne,Z),ae=new Y_(U,pt,ie),we=new hy(U,pt,ie),ie.programs=J.programs,N.capabilities=ne,N.extensions=pt,N.properties=ve,N.renderLists=pe,N.shadowMap=me,N.state=Z,N.info=ie}v!==Si&&(z=new my(v,t.width,t.height,o,s,r));let Re=new id(N,U);this.xr=Re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(Y,ce,!1))},this.getSize=function(w){return w.set(Y,ce)},this.setSize=function(w,H,le=!0){if(Re.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ce=H,t.width=Math.floor(w*q),t.height=Math.floor(H*q),le===!0&&(t.style.width=w+"px",t.style.height=H+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(Y*q,ce*q).floor()},this.setDrawingBufferSize=function(w,H,le){Y=w,ce=H,q=le,t.width=Math.floor(w*le),t.height=Math.floor(H*le),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(v===Si){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,H,le,se){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,H,le,se),Z.viewport(ee.copy(Ae).multiplyScalar(ut()).round())},this.getScissor=function(w){return w.copy(Oe)},this.setScissor=function(w,H,le,se){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,H,le,se),Z.scissor(be.copy(Oe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(w){Z.setScissorTest(De=w)},this.setOpaqueSort=function(w){_e=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,le=!0){let se=0;if(w){let te=!1;if(he!==null){let We=he.texture.format;te=m.has(We)}if(te){let We=he.texture.type,rt=p.has(We),Ee=I.getClearColor(),Xe=I.getClearAlpha(),tt=Ee.r,ft=Ee.g,Le=Ee.b;rt?(_[0]=tt,_[1]=ft,_[2]=Le,_[3]=Xe,U.clearBufferuiv(U.COLOR,0,_)):(M[0]=tt,M[1]=ft,M[2]=Le,M[3]=Xe,U.clearBufferiv(U.COLOR,0,M))}else se|=U.COLOR_BUFFER_BIT}H&&(se|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(se|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&U.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),I.dispose(),pe.dispose(),Q.dispose(),oe.dispose(),ve.dispose(),S.dispose(),re.dispose(),F.dispose(),Pe.dispose(),Ge.dispose(),J.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",qn),Re.removeEventListener("sessionend",ct),An.stop()};function qe(w){w.preventDefault(),Jo("WebGLRenderer: Context Lost."),k=!0}function ot(){Jo("WebGLRenderer: Context Restored."),k=!1;let w=ie.autoReset,H=me.enabled,le=me.autoUpdate,se=me.needsUpdate,te=me.type;mt(),ie.autoReset=w,me.enabled=H,me.autoUpdate=le,me.needsUpdate=se,me.type=te}function ke(w){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let H=w.target;H.removeEventListener("dispose",It),bt(H)}function bt(w){Jt(w),ve.remove(w)}function Jt(w){let H=ve.get(w).programs;H!==void 0&&(H.forEach(function(le){J.releaseProgram(le)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,le,se,te,We){H===null&&(H=Be);let rt=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ee=yn(w,H,le,se,te);Z.setMaterial(se,rt);let Xe=le.index,tt=1;if(se.wireframe===!0){if(Xe=F.getWireframeAttribute(le),Xe===void 0)return;tt=2}let ft=le.drawRange,Le=le.attributes.position,lt=ft.start*tt,Vt=(ft.start+ft.count)*tt;We!==null&&(lt=Math.max(lt,We.start*tt),Vt=Math.min(Vt,(We.start+We.count)*tt)),Xe!==null?(lt=Math.max(lt,0),Vt=Math.min(Vt,Xe.count)):Le!=null&&(lt=Math.max(lt,0),Vt=Math.min(Vt,Le.count));let Mn=Vt-lt;if(Mn<0||Mn===1/0)return;Pe.setup(te,se,Ee,le,Xe);let sn,Qt=ae;if(Xe!==null&&(sn=b.get(Xe),Qt=we,Qt.setIndex(sn)),te.isMesh)se.wireframe===!0?(Z.setLineWidth(se.wireframeLinewidth*ut()),Qt.setMode(U.LINES)):Qt.setMode(U.TRIANGLES);else if(te.isLine){let qt=se.linewidth;qt===void 0&&(qt=1),Z.setLineWidth(qt*ut()),te.isLineSegments?Qt.setMode(U.LINES):te.isLineLoop?Qt.setMode(U.LINE_LOOP):Qt.setMode(U.LINE_STRIP)}else te.isPoints?Qt.setMode(U.POINTS):te.isSprite&&Qt.setMode(U.TRIANGLES);if(te.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let qt=te._multiDrawStarts,it=te._multiDrawCounts,vn=te._multiDrawCount,Et=Xe?b.get(Xe).bytesPerElement:1,ys=ve.get(se).currentProgram.getUniforms();for(let On=0;On<vn;On++)ys.setValue(U,"_gl_DrawID",On),Qt.render(qt[On]/Et,it[On])}else if(te.isInstancedMesh)Qt.renderInstances(lt,Mn,te.count);else if(le.isInstancedBufferGeometry){let qt=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,it=Math.min(le.instanceCount,qt);Qt.renderInstances(lt,Mn,it)}else Qt.render(lt,Mn)};function Hn(w,H,le,se){C!==null&&w.isNodeMaterial&&C.setObject(se,w),je===!0&&X.setState(w,le,!1),w.transparent===!0&&w.side===xn&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,_n(w,H,se),w.side=Kn,w.needsUpdate=!0,_n(w,H,se),w.side=xn):_n(w,H,se)}this.compile=function(w,H,le=null){le===null&&(le=w),C!==null&&C.renderStart(w,H,le),T=Q.get(le),T.init(H),A.push(T),le.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),w!==le&&w.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(T.pushLight(te),te.castShadow&&T.pushShadow(te))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,je=X.init(this.clippingPlanes,Ce),je===!0&&X.setGlobalState(this.clippingPlanes,H),C!==null&&me.render(T.state.shadowsArray,le,H);let se=new Set;return w.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let We=te.material;if(We)if(Array.isArray(We))for(let rt=0;rt<We.length;rt++){let Ee=We[rt];Hn(Ee,le,H,te),se.add(Ee)}else Hn(We,le,H,te),se.add(We)}),T=A.pop(),C!==null&&C.renderEnd(),se},this.compileAsync=function(w,H,le=null){let se=this.compile(w,H,le);return new Promise(te=>{function We(){if(se.forEach(function(rt){let Xe=ve.get(rt).currentProgram;(Xe===void 0||Xe.isReady())&&se.delete(rt)}),se.size===0){te(w);return}setTimeout(We,10)}pt.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let bn=null;function Fi(w){bn&&bn(w)}function qn(){An.stop()}function ct(){An.start()}let An=new yg;An.setAnimationLoop(Fi),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(w){bn=w,Re.setAnimationLoop(w),w===null?An.stop():An.start()},Re.addEventListener("sessionstart",qn),Re.addEventListener("sessionend",ct),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;C!==null&&C.renderStart(w,H);let le=Re.enabled===!0&&Re.isPresenting===!0,se=z!==null&&(he===null||le)&&z.begin(N,he);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(H),H=Re.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,H,he),T=Q.get(w,A.length),T.init(H),T.state.textureUnits=oe.getTextureUnits(),A.push(T),Fe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ht.setFromArrayCamera(H):Ne.setFromProjectionMatrix(Fe,Zi,H.reversedDepth),Ce=this.localClippingEnabled,je=X.init(this.clippingPlanes,Ce),R=pe.get(w,x.length),R.init(),x.push(R),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let rt=N.xr.getDepthSensingMesh();rt!==null&&ui(rt,H,-1/0,N.sortObjects)}ui(w,H,0,N.sortObjects),R.finish(),C!==null&&C.updateLights(T.state.lightsArray),N.sortObjects===!0&&R.sort(_e,Se),Ve=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Ve&&I.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),je===!0&&X.beginShadows();let te=T.state.shadowsArray;if(me.render(te,w,H),je===!0&&X.endShadows(),(se&&z.hasRenderPass())===!1){let rt=R.opaque,Ee=R.transmissive;if(T.setupLights(),H.isArrayCamera){let Xe=H.cameras;if(Ee.length>0)for(let tt=0,ft=Xe.length;tt<ft;tt++){let Le=Xe[tt];Pt(rt,Ee,w,Le)}Ve&&I.render(w);for(let tt=0,ft=Xe.length;tt<ft;tt++){let Le=Xe[tt];Yt(R,w,Le,Le.viewport)}}else Ee.length>0&&Pt(rt,Ee,w,H),Ve&&I.render(w),Yt(R,w,H)}he!==null&&W===0&&(oe.updateMultisampleRenderTarget(he),oe.updateRenderTargetMipmap(he)),se&&z.end(N),w.isScene===!0&&w.onAfterRender(N,w,H),Pe.resetDefaultState(),P=-1,K=null,A.pop(),A.length>0?(T=A[A.length-1],oe.setTextureUnits(T.state.textureUnits),je===!0&&X.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,C!==null&&C.renderEnd()};function ui(w,H,le,se){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)le=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let rt=H.isArrayCamera?ht:Ne;if(!w.frustumCulled||w.intersectsFrustum(rt)){se&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Fe);let Ee=re.update(w),Xe=w.material;Xe.visible&&R.push(w,Ee,Xe,le,He.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let rt=H.isArrayCamera?ht:Ne;if(!w.frustumCulled||w.intersectsFrustum(rt)){let Ee=re.update(w),Xe=w.material;if(se&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),He.copy(Ee.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Fe)),Array.isArray(Xe)){let tt=Ee.groups;for(let ft=0,Le=tt.length;ft<Le;ft++){let lt=tt[ft],Vt=Xe[lt.materialIndex];Vt&&Vt.visible&&R.push(w,Ee,Vt,le,He.z,lt,H)}}else Xe.visible&&R.push(w,Ee,Xe,le,He.z,null,H)}}}let We=w.children;for(let rt=0,Ee=We.length;rt<Ee;rt++)ui(We[rt],H,le,se)}function Yt(w,H,le,se){let{opaque:te,transmissive:We,transparent:rt}=w;T.setupLightsView(le),je===!0&&X.setGlobalState(N.clippingPlanes,le),se&&Z.viewport(ee.copy(se)),te.length>0&&st(te,H,le),We.length>0&&st(We,H,le),rt.length>0&&st(rt,H,le),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Pt(w,H,le,se){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[se.id]===void 0){let lt=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[se.id]=new Qn(1,1,{generateMipmaps:!0,type:lt?Ki:Si,minFilter:li,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let We=T.state.transmissionRenderTarget[se.id],rt=se.viewport||ee;We.setSize(rt.z*N.transmissionResolutionScale,rt.w*N.transmissionResolutionScale);let Ee=N.getRenderTarget(),Xe=N.getActiveCubeFace(),tt=N.getActiveMipmapLevel();N.setRenderTarget(We),N.getClearColor(G),de=N.getClearAlpha(),de<1&&N.setClearColor(16777215,.5),N.clear(),Ve&&I.render(le);let ft=N.toneMapping;N.toneMapping=ts;let Le=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),T.setupLightsView(se),je===!0&&X.setGlobalState(N.clippingPlanes,se),st(w,le,se),oe.updateMultisampleRenderTarget(We),oe.updateRenderTargetMipmap(We),pt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Vt=0,Mn=H.length;Vt<Mn;Vt++){let sn=H[Vt],{object:Qt,geometry:qt,material:it,group:vn}=sn;if(it.side===xn&&Qt.layers.test(se.layers)){let Et=it.side;it.side=Bn,it.needsUpdate=!0,nn(Qt,le,se,qt,it,vn),it.side=Et,it.needsUpdate=!0,lt=!0}}lt===!0&&(oe.updateMultisampleRenderTarget(We),oe.updateRenderTargetMipmap(We))}N.setRenderTarget(Ee,Xe,tt),N.setClearColor(G,de),Le!==void 0&&(se.viewport=Le),N.toneMapping=ft}function st(w,H,le){let se=H.isScene===!0?H.overrideMaterial:null;for(let te=0,We=w.length;te<We;te++){let rt=w[te],{object:Ee,geometry:Xe,group:tt}=rt,ft=rt.material;ft.allowOverride===!0&&se!==null&&(ft=se),Ee.layers.test(le.layers)&&nn(Ee,H,le,Xe,ft,tt)}}function nn(w,H,le,se,te,We){C!==null&&te.isNodeMaterial&&C.setObject(w,te),w.onBeforeRender(N,H,le,se,te,We),w.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),te.onBeforeRender(N,H,le,se,w,We),te.transparent===!0&&te.side===xn&&te.forceSinglePass===!1?(te.side=Bn,te.needsUpdate=!0,N.renderBufferDirect(le,H,se,te,w,We),te.side=Kn,te.needsUpdate=!0,N.renderBufferDirect(le,H,se,te,w,We),te.side=xn):N.renderBufferDirect(le,H,se,te,w,We),w.onAfterRender(N,H,le,se,te,We)}function ln(w){let H=0;for(let le of w)le.texture!==null&&H++;return H}function _n(w,H,le){H.isScene!==!0&&(H=Be);let se=ve.get(w),te=T.state.lights,We=T.state.shadowsArray,rt=te.state.version,Ee=J.getParameters(w,te.state,We,H,le,T.state.lightProbeGridArray),Xe=J.getProgramCacheKey(Ee),tt=se.programs;se.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,se.fog=H.fog;let ft=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;se.envMap=S.get(w.envMap||se.environment,ft),se.envMapRotation=se.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,tt===void 0&&(w.addEventListener("dispose",It),tt=new Map,se.programs=tt,se.programVariants=new Map);let Le=tt.get(Xe);if(Le!==void 0){if(se.currentProgram===Le&&se.lightsStateVersion===rt)return Jn(w,Ee),Le}else Ee.uniforms=J.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,le,Ee),w.onBeforeCompile(Ee,N),Le=J.acquireProgram(Ee,Xe),tt.set(Xe,Le),se.uniforms=Ee.uniforms;let lt=se.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(lt.clippingPlanes=X.uniform),Jn(w,Ee),se.needsLights=pi(w),se.lightsStateVersion=rt,se.needsLights&&(lt.ambientLightColor.value=te.state.ambient,lt.lightProbe.value=te.state.probe,lt.sunLights.value=te.state.sun,lt.sunLightShadows.value=te.state.sunShadow,lt.directionalLights.value=te.state.directional,lt.directionalLightShadows.value=te.state.directionalShadow,lt.spotLights.value=te.state.spot,lt.spotLightShadows.value=te.state.spotShadow,lt.rectAreaLights.value=te.state.rectArea,lt.ltc_1.value=te.state.rectAreaLTC1,lt.ltc_2.value=te.state.rectAreaLTC2,lt.pointLights.value=te.state.point,lt.pointLightShadows.value=te.state.pointShadow,lt.hemisphereLights.value=te.state.hemi,lt.sunShadowMatrix.value=te.state.sunShadowMatrix,lt.sunShadowCascade.value=te.state.sunShadowCascade,lt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,lt.spotLightMatrix.value=te.state.spotLightMatrix,lt.spotLightMap.value=te.state.spotLightMap,lt.pointShadowMatrix.value=te.state.pointShadowMatrix),se.numLightProbeGrids=ln(T.state.lightProbeGridArray),se.currentProgram=Le,se.uniformsList=null,Le}function Gi(w,H,le,se,te){let We=ve.get(w),rt=We.currentProgram.id+","+se+","+te,Ee=We.programVariants.get(rt);return Ee===void 0?(Ee=_n(w,H,le),We.programVariants.set(rt,Ee)):(We.currentProgram=Ee,We.uniformsList=null,We.outputColorSpace=se,We.toneMapping=te),Ee}function fi(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=lo.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Jn(w,H){let le=ve.get(w);le.outputColorSpace=H.outputColorSpace,le.batching=H.batching,le.batchingColor=H.batchingColor,le.instancing=H.instancing,le.instancingColor=H.instancingColor,le.instancingMorph=H.instancingMorph,le.skinning=H.skinning,le.morphTargets=H.morphTargets,le.morphNormals=H.morphNormals,le.morphColors=H.morphColors,le.morphTargetsCount=H.morphTargetsCount,le.numClippingPlanes=H.numClippingPlanes,le.numIntersection=H.numClipIntersection,le.vertexAlphas=H.vertexAlphas,le.vertexTangents=H.vertexTangents,le.toneMapping=H.toneMapping}function yn(w,H,le,se,te){H.isScene!==!0&&(H=Be),oe.resetTextureUnits();let We=H.fog,rt=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?H.environment:null,Ee=he===null?N.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:zt.workingColorSpace,Xe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,tt=S.get(se.envMap||rt,Xe),ft=se.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Le=!!le.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),lt=!!le.morphAttributes.position,Vt=!!le.morphAttributes.normal,Mn=!!le.morphAttributes.color,sn=ts;se.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(sn=N.toneMapping);let Qt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,qt=Qt!==void 0?Qt.length:0,it=ve.get(se),vn=T.state.lights;if(je===!0&&(Ce===!0||w!==K)){let Sn=w===K&&se.id===P;X.setState(se,w,Sn)}let Et=!1,ys=!1;se.version===it.__version?it.needsLights&&it.lightsStateVersion!==vn.state.version||te.isBatchedMesh&&it.batching===!1||!te.isBatchedMesh&&it.batching===!0||te.isBatchedMesh&&it.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&it.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&it.instancing===!1||!te.isInstancedMesh&&it.instancing===!0||te.isSkinnedMesh&&it.skinning===!1||!te.isSkinnedMesh&&it.skinning===!0||te.isInstancedMesh&&it.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&it.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&it.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&it.instancingMorph===!1&&te.morphTexture!==null||it.envMap!==tt||se.fog===!0&&it.fog!==We||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==X.numPlanes||it.numIntersection!==X.numIntersection)||it.vertexAlphas!==ft||it.vertexTangents!==Le||it.morphTargets!==lt||it.morphNormals!==Vt||it.morphColors!==Mn||it.morphTargetsCount!==qt||it.numLightProbeGrids!==ln(T.state.lightProbeGridArray)?Et=!0:(it.outputColorSpace!==Ee||it.toneMapping!==sn)&&(ys=!0):(Et=!0,it.__version=se.version);let On=it.currentProgram;(Et===!0||ys===!0)&&(On=ys===!0?Gi(se,H,te,Ee,sn):_n(se,H,te),C&&se.isNodeMaterial&&C.onUpdateProgram(se,On,it));let fr=!1,cs=!1,ls=!1,Bt=On.getUniforms(),kn=it.uniforms;if(Z.useProgram(On.program)&&(fr=!0,cs=!0,ls=!0),se.id!==P&&(P=se.id,cs=!0),fr||K!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Bt.setValue(U,"projectionMatrix",w.projectionMatrix),Bt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Dn=Bt.map.cameraPosition;Dn!==void 0&&Dn.setValue(U,ze.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&Bt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Bt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,cs=!0,ls=!0)}if(it.needsLights&&(vn.state.sunShadowMap.length>0&&Bt.setValue(U,"sunShadowMap",vn.state.sunShadowMap,oe),vn.state.directionalShadowMap.length>0&&Bt.setValue(U,"directionalShadowMap",vn.state.directionalShadowMap,oe),vn.state.spotShadowMap.length>0&&Bt.setValue(U,"spotShadowMap",vn.state.spotShadowMap,oe),vn.state.pointShadowMap.length>0&&Bt.setValue(U,"pointShadowMap",vn.state.pointShadowMap,oe)),te.isSkinnedMesh){Bt.setOptional(U,te,"bindMatrix"),Bt.setOptional(U,te,"bindMatrixInverse");let Sn=te.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Bt.setValue(U,"boneTexture",Sn.boneTexture,oe))}te.isBatchedMesh&&(Bt.setOptional(U,te,"batchingTexture"),Bt.setValue(U,"batchingTexture",te._matricesTexture,oe),Bt.setOptional(U,te,"batchingIdTexture"),Bt.setValue(U,"batchingIdTexture",te._indirectTexture,oe),Bt.setOptional(U,te,"batchingColorTexture"),te._colorsTexture!==null&&Bt.setValue(U,"batchingColorTexture",te._colorsTexture,oe));let mi=le.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&ue.update(te,le,On),(cs||it.receiveShadow!==te.receiveShadow)&&(it.receiveShadow=te.receiveShadow,Bt.setValue(U,"receiveShadow",te.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&H.environment!==null&&(kn.envMapIntensity.value=H.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=$1()),cs){if(Bt.setValue(U,"toneMappingExposure",N.toneMappingExposure),it.needsLights&&di(kn,ls),We&&se.fog===!0&&ye.refreshFogUniforms(kn,We),ye.refreshMaterialUniforms(kn,se,q,ce,T.state.transmissionRenderTarget[w.id]),it.needsLights&&it.numLightProbeGrids>0){let Sn=y,Dn=0;for(let gi of T.state.lightProbeGridArray)gi.texture!==null&&(Sn.textures[Dn]=gi.texture,Sn.min[Dn]=gi.boundingBox.min,Sn.max[Dn]=gi.boundingBox.max,Sn.resolution[Dn]=gi.resolution,Dn++);for(let gi in Sn)Sn[gi].length=Dn;kn.probesSH.value=Sn.textures,kn.probesMin.value=Sn.min,kn.probesMax.value=Sn.max,kn.probesResolution.value=Sn.resolution}lo.upload(U,fi(it),kn,oe)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(lo.upload(U,fi(it),kn,oe),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Bt.setValue(U,"center",te.center),Bt.setValue(U,"modelViewMatrix",te.modelViewMatrix),Bt.setValue(U,"normalMatrix",te.normalMatrix),Bt.setValue(U,"modelMatrix",te.matrixWorld),se.uniformsGroups!==void 0){let Sn=se.uniformsGroups;for(let Dn=0,gi=Sn.length;Dn<gi;Dn++){let Us=Sn[Dn];Ge.update(Us,On),Ge.bind(Us,On)}}return On}function di(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function pi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(w,H,le){let se=ve.get(w);se.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ve.get(w.texture).__webglTexture=H,ve.get(w.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:le,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let le=ve.get(w);le.__webglFramebuffer=H,le.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,le=0){he=w,$=H,W=le;let se=null,te=!1,We=!1;if(w){let Ee=ve.get(w);if(Ee.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(U.FRAMEBUFFER,Ee.__webglFramebuffer),ee.copy(w.viewport),be.copy(w.scissor),Ue=w.scissorTest,Z.viewport(ee),Z.scissor(be),Z.setScissorTest(Ue),P=-1;return}else if(Ee.__webglFramebuffer===void 0)oe.setupRenderTarget(w);else if(Ee.__hasExternalTextures)oe.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ft=w.depthTexture;if(Ee.__boundDepthTexture!==ft){if(ft!==null&&ve.has(ft)&&(w.width!==ft.image.width||w.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(We=!0);let tt=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(tt[H])?se=tt[H][le]:se=tt[H],te=!0):w.samples>0&&oe.useMultisampledRTT(w)===!1?se=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(tt)?se=tt[le]:se=tt,ee.copy(w.viewport),be.copy(w.scissor),Ue=w.scissorTest}else ee.copy(Ae).multiplyScalar(q).floor(),be.copy(Oe).multiplyScalar(q).floor(),Ue=De;if(le!==0&&(se=B),Z.bindFramebuffer(U.FRAMEBUFFER,se)&&Z.drawBuffers(w,se),Z.viewport(ee),Z.scissor(be),Z.setScissorTest(Ue),te){let Ee=ve.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,le)}else if(We){let Ee=H;for(let Xe=0;Xe<w.textures.length;Xe++){let tt=ve.get(w.textures[Xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Xe,tt.__webglTexture,le,Ee)}}else if(w!==null&&le!==0){let Ee=ve.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,le)}P=-1};function os(w){let H=ve.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=ne.textureFormatReadable(w.format),H.__typeReadable=ne.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,le,se,te,We,rt,Ee=0){if(!(w&&w.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&rt!==void 0&&(Xe=Xe[rt],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){Z.bindFramebuffer(U.FRAMEBUFFER,Xe);try{let tt=w.textures[Ee],ft=tt.format,Le=tt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);let lt=os(tt);if(lt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-se&&le>=0&&le<=w.height-te&&U.readPixels(H,le,se,te,Ie.convert(ft),Ie.convert(Le),We)}finally{let tt=he!==null?ve.get(he).__webglFramebuffer:null;Z.bindFramebuffer(U.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(w,H,le,se,te,We,rt,Ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&rt!==void 0&&(Xe=Xe[rt],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(H>=0&&H<=w.width-se&&le>=0&&le<=w.height-te){Z.bindFramebuffer(U.FRAMEBUFFER,Xe);let tt=w.textures[Ee],ft=tt.format,Le=tt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ee);let lt=os(tt);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.bufferData(U.PIXEL_PACK_BUFFER,We.byteLength,U.STREAM_READ),U.readPixels(H,le,se,te,Ie.convert(ft),Ie.convert(Le),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Mn=he!==null?ve.get(he).__webglFramebuffer:null;Z.bindFramebuffer(U.FRAMEBUFFER,Mn);let sn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wm(U,sn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,We),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Vt),U.deleteSync(sn),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,le=0){let se=Math.pow(2,-le),te=Math.floor(w.image.width*se),We=Math.floor(w.image.height*se),rt=H!==null?H.x:0,Ee=H!==null?H.y:0;oe.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,le,0,0,rt,Ee,te,We),Z.unbindTexture()},this.copyTextureToTexture=function(w,H,le=null,se=null,te=0,We=0){let rt,Ee,Xe,tt,ft,Le,lt,Vt,Mn,sn=w.isCompressedTexture?w.mipmaps[We]:w.image;if(le!==null)rt=le.max.x-le.min.x,Ee=le.max.y-le.min.y,Xe=le.isBox3?le.max.z-le.min.z:1,tt=le.min.x,ft=le.min.y,Le=le.isBox3?le.min.z:0;else{let Bt=Math.pow(2,-te);rt=Math.floor(sn.width*Bt),Ee=Math.floor(sn.height*Bt),w.isDataArrayTexture?Xe=sn.depth:w.isData3DTexture?Xe=Math.floor(sn.depth*Bt):Xe=1,tt=0,ft=0,Le=0}se!==null?(lt=se.x,Vt=se.y,Mn=se.z):(lt=0,Vt=0,Mn=0);let Qt=Ie.convert(H.format),qt=Ie.convert(H.type),it;H.isData3DTexture?(oe.setTexture3D(H,0),it=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(oe.setTexture2DArray(H,0),it=U.TEXTURE_2D_ARRAY):(oe.setTexture2D(H,0),it=U.TEXTURE_2D),Z.activeTexture(U.TEXTURE0),Z.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),Z.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Z.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let vn=Z.getParameter(U.UNPACK_ROW_LENGTH),Et=Z.getParameter(U.UNPACK_IMAGE_HEIGHT),ys=Z.getParameter(U.UNPACK_SKIP_PIXELS),On=Z.getParameter(U.UNPACK_SKIP_ROWS),fr=Z.getParameter(U.UNPACK_SKIP_IMAGES);Z.pixelStorei(U.UNPACK_ROW_LENGTH,sn.width),Z.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn.height),Z.pixelStorei(U.UNPACK_SKIP_PIXELS,tt),Z.pixelStorei(U.UNPACK_SKIP_ROWS,ft),Z.pixelStorei(U.UNPACK_SKIP_IMAGES,Le);let cs=w.isDataArrayTexture||w.isData3DTexture,ls=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let Bt=ve.get(w),kn=ve.get(H),mi=ve.get(Bt.__renderTarget),Sn=ve.get(kn.__renderTarget);Z.bindFramebuffer(U.READ_FRAMEBUFFER,mi.__webglFramebuffer),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Dn=0;Dn<Xe;Dn++)cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(w).__webglTexture,te,Le+Dn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(H).__webglTexture,We,Mn+Dn)),U.blitFramebuffer(tt,ft,tt+rt,ft+Ee,lt,Vt,lt+rt,Vt+Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);Z.bindFramebuffer(U.READ_FRAMEBUFFER,null),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(te!==0||w.isRenderTargetTexture||ve.has(w)){let Bt=ve.get(w),kn=ve.get(H);Z.bindFramebuffer(U.READ_FRAMEBUFFER,L),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,j);for(let mi=0;mi<Xe;mi++)cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,te,Le+mi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,te),ls?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kn.__webglTexture,We,Mn+mi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kn.__webglTexture,We),te!==0?U.blitFramebuffer(tt,ft,tt+rt,ft+Ee,lt,Vt,lt+rt,Vt+Ee,U.COLOR_BUFFER_BIT,U.NEAREST):ls?U.copyTexSubImage3D(it,We,lt,Vt,Mn+mi,tt,ft,rt,Ee):U.copyTexSubImage2D(it,We,lt,Vt,tt,ft,rt,Ee);Z.bindFramebuffer(U.READ_FRAMEBUFFER,null),Z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ls?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(it,We,lt,Vt,Mn,rt,Ee,Xe,Qt,qt,sn.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(it,We,lt,Vt,Mn,rt,Ee,Xe,Qt,sn.data):U.texSubImage3D(it,We,lt,Vt,Mn,rt,Ee,Xe,Qt,qt,sn):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,We,lt,Vt,rt,Ee,Qt,qt,sn.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,We,lt,Vt,sn.width,sn.height,Qt,sn.data):U.texSubImage2D(U.TEXTURE_2D,We,lt,Vt,rt,Ee,Qt,qt,sn);Z.pixelStorei(U.UNPACK_ROW_LENGTH,vn),Z.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et),Z.pixelStorei(U.UNPACK_SKIP_PIXELS,ys),Z.pixelStorei(U.UNPACK_SKIP_ROWS,On),Z.pixelStorei(U.UNPACK_SKIP_IMAGES,fr),We===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&U.generateMipmap(it),Z.unbindTexture()},this.initRenderTarget=function(w){ve.get(w).__webglFramebuffer===void 0&&oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?oe.setTextureCube(w,0):w.isData3DTexture?oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?oe.setTexture2DArray(w,0):oe.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){$=0,W=0,he=null,Z.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};function sd(i,e){if(e===Ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===co||e===Cc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===co)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Lg(i){let e=new Map,t=new Map,n=i.clone();return Dg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Dg(i.children[n],e.children[n],t)}var iu=class extends Rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ud(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new su(t,Gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new su(t,Gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ed(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ir.extractUrlBase(e);a=ir.resolveURL(l,this.path)}else a=ir.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Za(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kg){try{a[Gt.KHR_BINARY_GLTF]=new Td(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Dd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:a[u]=new ld;break;case Gt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ad(r,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:a[u]=new Rd;break;case Gt.KHR_MESH_QUANTIZATION:a[u]=new Cd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Z1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function In(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cd=class{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new at(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ri);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new gc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new mc(h),l.distance=u;break;case"spot":l=new Qr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ls(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ld=class{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nn}extendParams(e,t,n){let s=[];e.color=new at(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ri),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,cn))}return Promise.all(s)}},hd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ud=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new et(r,r)}return Promise.all(s)}},fd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},md=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new at(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ri)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,cn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new at().setRGB(r[0],r[1],r[2],ri),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new at().setRGB(r[0],r[1],r[2],ri),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,cn)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return In(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=In(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Sd=class{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},wd=class{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},su=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ed=class{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==is.TRIANGLES&&l.mode!==is.TRIANGLE_STRIP&&l.mode!==is.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let v=new _t,m=new O,p=new ai,_=new O(1,1,1),M=new Jr(g.geometry,g.material,d);for(let R=0;R<d;R++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,R),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,R),c.SCALE&&_.fromBufferAttribute(c.SCALE,R),M.setMatrixAt(R,v.compose(m,p,_));let y=null;for(let R in c)if(R==="_COLOR_0"){let T=c[R];M.instanceColor=new Mi(T.array,T.itemSize,T.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(y===null){let x=M.geometry;y=new Zt,y.name=x.name;for(let A in x.attributes)y.setAttribute(A,x.attributes[A]);for(let A in x.morphAttributes)y.morphAttributes[A]=x.morphAttributes[A];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let A of x.groups)y.addGroup(A.start,A.count,A.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),M.geometry=y}let T=c[R];y.setAttribute(R,new Mi(T.array,T.itemSize,T.normalized))}En.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},kg="glTF",Nc=12,Fg={JSON:1313821514,BIN:5130562},Td=class{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nc,r=new DataView(e,Nc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Fg.JSON){let l=new Uint8Array(e,Nc+a,o);this.content=n.decode(l)}else if(c===Fg.BIN){let l=Nc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ad=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Pd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Pd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=uo[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},o,l,ri,d)})})}},Rd=class{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cd=class{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}},ru=class extends As{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,_=1-m,M=p-d+u;for(let y=0;y!==o;y++){let R=a[v+y+o],T=a[v+y+c]*h,x=a[g+y+o],A=a[g+y]*h;r[y]=_*R+M*T+m*x+p*A}return r}},Q1=new ai,Id=class extends ru{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Q1.fromArray(r).normalize().toArray(r),r}},is={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ng={9728:mn,9729:gn,9984:fh,9985:ro,9986:oa,9987:li},Ug={33071:Ui,33648:Qi,10497:Pi},rd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eM={CUBICSPLINE:void 0,LINEAR:Wr,STEP:Vr},ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),i.DefaultMaterial}function ua(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ls(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function iM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sM(i){let e,t=i.extensions&&i.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+od(t.attributes):e=i.indices+":"+od(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+od(i.targets[n]);return e}function od(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ld(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var aM=new _t,Dd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new dc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new vc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Za(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ua(r,o,s),Ls(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ir.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=rd[s.type],o=uo[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ot(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=rd[s.type],l=uo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(_);M||(v=new l(o,p*f,s.count*f/h),M=new qa(v,f/h),t.cache.add(_,M)),m=new Ja(M,c,d%f/h,g)}else o===null?v=new l(s.count*c):v=new l(o,d,s.count*c),m=new Ot(v,c,g);if(s.sparse!==void 0){let p=rd.SCALAR,_=uo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new _(a[1],M,s.sparse.count*p),T=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,A=R.length;x<A;x++){let z=R[x];if(m.setX(z,T[x*c]),c>=2&&m.setY(z,T[x*c+1]),c>=3&&m.setZ(z,T[x*c+2]),c>=4&&m.setW(z,T[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Ng[d.magFilter]||gn,h.minFilter=Ng[d.minFilter]||li,h.wrapS=Ug[d.wrapS]||Pi,h.wrapT=Ug[d.wrapT]||Pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==mn&&h.minFilter!==gn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let v=f;t.isImageBitmapLoader===!0&&(v=function(m){let p=new Fn(m);p.needsUpdate=!0,f(p)}),t.load(ir.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),Ls(d,a),d.userData.mimeType=a.mimeType||rM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Gt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ja,ki.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ka,ki.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Bi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){let u=s[Gt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new at(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ri),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,cn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=xn);let h=r.alphaMode||ad.OPAQUE;if(h===ad.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ad.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new et(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Nn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nn){let u=r.emissiveFactor;o.emissive=new at().setRGB(u[0],u[1],u[2],ri)}return r.emissiveTexture!==void 0&&a!==Nn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,cn)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ls(u,r),t.associations.set(u,{materials:e}),r.extensions&&ua(s,u,r),u})}createUniqueName(e){let t=pn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Og(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=sM(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Og(new Zt,l,t),l.mode===is.TRIANGLE_STRIP?d=d.then(f=>sd(f,Cc)):l.mode===is.TRIANGLE_FAN&&(d=d.then(f=>sd(f,co))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?tM(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,_=l[f];if(m.mode===is.TRIANGLES||m.mode===is.TRIANGLE_STRIP||m.mode===is.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&y?new Yo(v,_):new dt(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===is.LINES)p=new Zo(v,_);else if(m.mode===is.LINE_STRIP)p=new Xr(v,_);else if(m.mode===is.LINE_LOOP)p=new Qo(v,_);else if(m.mode===is.POINTS)p=new ec(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&iM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ls(p,r),m.extensions&&ua(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ua(s,u[0],r),u[0];let d=new en;r.extensions&&ua(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rn($h.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ls(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new _t;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $o(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let M=0,y=d.length;M<y;M++){let R=d[M],T=f[M],x=g[M],A=v[M],z=m[M];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let N=n._createAnimationTracks(R,T,x,A,z);if(N)for(let k=0;k<N.length;k++)p.push(N[k])}let _=new fc(r,void 0,p);return Ls(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,aM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new O().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Xa:l.length>1?h=new en:l.length===1?h=l[0]:h=new En,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ls(h,r),r.extensions&&ua(n,h,r),r.matrix!==void 0){let u=new _t;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),Ls(r,n),n.extensions&&ua(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Lg(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof ki||d instanceof Fn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Pr[r.path]===Pr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Pr[r.path]){case Pr.weights:h=Qs;break;case Pr.rotation:h=er;break;case Pr.translation:case Pr.scale:h=Ar;break;default:n.itemSize===1?h=Qs:h=Ar;break}let u=s.interpolation!==void 0?eM[s.interpolation]:Wr,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let v=new h(c[f]+"."+Pr[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ld(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof er?Id:ru;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oM(i,e,t){let n=e.attributes,s=new ci;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=Ld(uo[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Ld(uo[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Oi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Og(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Pd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return zt.workingColorSpace!==ri&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${zt.workingColorSpace}" not supported.`),Ls(i,e),oM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?nM(i,e.targets,t):i})}var Bg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),M=0;M<p.length;++M){var y=p.charCodeAt(M);_[M]=y>96?y-97:y>64?y-39:y+4}for(var R=0,M=0;M<p.length;++M)_[R++]=_[M]<60?n[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,R)}function c(p,_,M,y,R,T,x){var A=p.exports.sbrk,z=y+3&-4,N=A(z*R),k=A(T.length),C=new Uint8Array(p.exports.memory.buffer);C.set(T,k);var B=_(N,y,R,k,T.length);if(B==0&&x&&x(N,z,R),M.set(C.subarray(N,N+y*R)),A(N-A(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(M){var y=M.data;_.pending-=y.count,_.requests[y.id][y.action](y.value),delete _.requests[y.id]},_}function g(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([_],{type:"text/javascript"}),y=URL.createObjectURL(M),R=u.length;R<p;++R)u[R]=f(y);for(var R=p;R<u.length;++R)u[R].object.postMessage({});u.length=p,URL.revokeObjectURL(y)}function v(p,_,M,y,R){for(var T=u[0],x=1;x<u.length;++x)u[x].pending<T.pending&&(T=u[x]);return new Promise(function(A,z){var N=new Uint8Array(M),k=++d;T.pending+=p,T.requests[k]={resolve:A,reject:z},T.object.postMessage({id:k,count:p,size:_,source:N,mode:y,filter:R},[N.buffer])})}function m(p){var _=p.data;self.ready.then(function(M){if(!_.id)return self.close();try{var y=new Uint8Array(_.count*_.size);c(M,M.exports[_.mode],y,_.count,_.size,_.source,M.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(R){self.postMessage({id:_.id,count:_.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,_,M,y,R){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,M,y,r.exports[l[R]])},decodeIndexBuffer:function(p,_,M,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,M,y)},decodeIndexSequence:function(p,_,M,y){c(r,r.exports.meshopt_decodeIndexSequence,p,_,M,y)},decodeGltfBuffer:function(p,_,M,y,R,T){c(r,r.exports[h[R]],p,_,M,y,r.exports[l[T]])},decodeGltfBufferAsync:function(p,_,M,y,R){return u.length>0?v(p,_,M,h[y],l[R]):a.then(function(){var T=new Uint8Array(p*_);return c(r,r.exports[h[y]],T,p,_,M,r.exports[l[R]]),T})}}})();var Uc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ds=(i,e,t)=>i+(e-i)*t,ti=(i,e,t)=>{let n=Uc((t-i)/(e-i));return n*n*n*(n*(n*6-15)+10)},cM=(i,e,t)=>Math.exp(Ds(Math.log(i),Math.log(e),t)),zg=[-13.4,-12.1,-10.9,-9.5,-8.3,-6.9,-5.7,-4.7,-3.6,-2.5,-1.5],Hg=[-1.7,-1.52,-1.33,-1.3,-.96,-.92,-.74,-.91,-.52,-.37,-.1],Gg=Array.from({length:11},(i,e)=>[.603*Math.cos(e/11*2*Math.PI),-.945+.0052*e,.603*Math.sin(e/11*2*Math.PI),e/11*2*Math.PI]),lM={lens0:["g1",-1.56],lens1:["g3",-1.3],lens2:["g6",-.74],lens3:["g9",-.38]},Fd=2,Vg={chrome:[.62,.61,.59,.27,1,.05],black:[.018,.018,.02,.36,0,.06,.25],anod:[.03,.03,.034,.3,.6,0,0,.55],alu:[.56,.57,.6,.24,1,0,0,.65],brass:[.78,.53,.22,.22,1,0,0,.55],gold:[.95,.66,.27,.2,1],rubber:[.014,.014,.015,.62,0,.16],leather:[.016,.015,.015,.5,0,-1],inner:[.006,.006,.007,.75,0],steel:[.42,.43,.45,.3,1,0,0,.7],red:[.3,.008,.012,.35,0,0,.3],white:[.75,.74,.7,.5,0],amber:[.9,.38,.04,.5,0],blade:[.2,.205,.22,.3,.95],screw:[.5,.5,.5,.25,1],pane:[.01,.012,.03,.05,0,0,1]};Nt.tonemapping_pars_fragment=Nt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { color=max(color*toneMappingExposure,0.); return mix(color,.6+.4*(1.-exp(-(color-.6)/.4)),step(.6,color)); }");function Wg(i,e,t,n){let s=new oi,r=new Rn(30,1,.02,200);r.rotation.x=Math.PI/2;let a=new oi,o=(P,K,ee,be,Ue=[0,-5,0])=>{let G=new dt(new un(1,1),new Kt({side:xn,uniforms:{c:{value:new O(...ee).multiplyScalar(be)}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;void main(){vec2 e=1.-smoothstep(.12,.5,abs(v));gl_FragColor=vec4(c*e.x*e.y,1.);}"}));G.position.set(...P),G.up.set(0,0,1),G.scale.set(...K,1),G.lookAt(...Ue),a.add(G)};o([-2,-9,17],[30,16],[1,.95,.88],9),o([-20,-10,4],[9,26],[1,.28,.5],11),o([21,-7,3],[8,26],[.3,.52,1],13),o([6,-36,14],[26,7],[1,.93,.85],11),o([-16,-34,-2],[6,22],[1,.82,.7],6),o([0,-12,-16],[26,8],[.45,.5,.9],1.6);let c=new Ir(i),l=i.toneMapping;i.toneMapping=ts,s.environment=c.fromScene(a,0,.1,200,{size:256,position:new O(0,-4,0)}).texture,i.toneMapping=l,c.dispose();let h={value:new _t},u={value:new Ct};t.wrapS=t.wrapT=Pi;let d=P=>{let[K,ee,be,Ue,G,de=0,Y=0,ce=0]=Vg[P]||Vg.black,q=new ei({roughness:Ue,metalness:G,clearcoat:Y,clearcoatRoughness:.12,vertexColors:!0,side:P==="blade"?xn:Kn});return q.color.setRGB(K,ee,be,ri),ce&&(q.anisotropy=ce),q.onBeforeCompile=_e=>{_e.uniforms.grain={value:t},_e.uniforms.iC=h,_e.uniforms.uR=u,_e.vertexShader=_e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;uniform mat4 iC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{mat4 oM=iC*modelMatrix;oP=(oM*vec4(position,1.)).xyz-vec3(0.,oM[3].y,0.);oN=normal;}`);let Se=_e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;uniform sampler2D grain;uniform mat3 uR;
        vec3 tri(float k){vec3 w=pow(abs(oN),vec3(6.));w/=w.x+w.y+w.z;vec3 q=oP*k;return texture2D(grain,q.yz).rgb*w.x+texture2D(grain,q.xz).rgb*w.y+texture2D(grain,q.xy).rgb*w.z;}`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=.88+.24*tri(.21).z;`).replace("#include <normal_fragment_maps>",de?`#include <normal_fragment_maps>
{vec3 g=tri(${de<0?"1.25":"5.3"})*2.-1.;vec3 d=${de<0?"vec3(g.x,g.y,g.x*.6)*.40":`vec3(g.z,-g.z,g.z)*${de.toFixed(3)}`};normal=normalize(normal+(viewMatrix*vec4(uR*(d-oN*dot(d,oN)),0.)).xyz);}`:"#include <normal_fragment_maps>").replace("#include <lights_fragment_begin>",`${ce?`{vec3 q=normalize(vec3(oP.x,0.,oP.z)+1e-5);if(abs(oN.y)<.7)q=vec3(0.,1.,0.);vec3 T=(viewMatrix*vec4(uR*q,0.)).xyz;T=normalize(T-normal*dot(T,normal));material.anisotropyT=T;material.anisotropyB=normalize(cross(normal,T));material.anisotropy=${ce.toFixed(2)};material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));}`:""}
#include <lights_fragment_begin>`).replace("#include <aomap_fragment>",`{float ao=max(.10,vColor.r),nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.indirectDiffuse*=ao;float so=saturate(pow(nv+ao,exp2(-12.*material.roughness-1.))-1.+ao);so=mix(so,ao*ao,.55);reflectedLight.indirectSpecular*=so;
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=so;
#endif
}`);_e.fragmentShader=Se},q.customProgramCacheKey=()=>P,q},f=new en,g=new en;s.add(f),f.add(g);let v={},m={},p=P=>m[P]||(g.add(m[P]=new en),m[P]),_=[],M=[],y=[];e.scene.updateMatrixWorld(!0),e.scene.traverse(P=>{P.isMesh&&y.push(P)});for(let P of y){let K=P.name,ee=P;for(;!/[|]/.test(ee.userData.name||ee.name)&&ee.parent&&ee.parent!==e.scene;)ee=ee.parent;K=ee.userData.name||ee.name;let be=P.matrixWorld.clone(),[Ue,G]=K.split("|");if(!G){let de=K.match(/^(g\d+|b[a-z]+|blade\d+|lens\d)(chrome|black|anod|alu|brass|gold|rubber|leather|inner|steel|red|white|amber|blade|screw|pane|glass)/);[Ue,G]=de?[de[1],de[2]]:["body","black"]}if(P.removeFromParent(),be.decompose(P.position,P.quaternion,P.scale),G==="glass"){let[de,Y]=lM[Ue],ce={lens0:[1.33,410],lens1:[1.33,340],lens2:[1.36,470],lens3:[1.33,380]}[Ue],q=new ei({envMap:s.environment,color:0,roughness:.02,metalness:0,ior:1.52,iridescence:1,iridescenceIOR:ce[0],iridescenceThicknessMinimum:ce[1],iridescenceThicknessMaximum:ce[1],transparent:!0,blending:na,depthWrite:!1,side:xn,vertexColors:!1});q.defines={...q.defines},P.material=q,P.renderOrder=5,p(de).add(P),_.push({o:P,par:de,y:Y,m:q})}else if(G==="blade"){let de=+Ue.slice(5),Y=new en;Y.position.set(...Gg[de].slice(0,3)),Y.add(P),P.material=v.blade||=d("blade"),p("g5").add(Y),M.push([Y,Gg[de][3]])}else P.material=v[G]||=d(G),p(Ue).add(P)}let R={open:{value:0}},T=new dt(new un(160,160),new Kt({transparent:!0,toneMapped:!1,side:xn,uniforms:R,vertexShader:"varying vec2 v;void main(){v=vec2(position.x,position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float open;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float r=length(v),k=1.-smoothstep(0.,1.,r/12.);vec3 c=mix(vec3(.030,.029,.036),vec3(.118,.113,.140),k);float a=mix(1.,smoothstep(.97,1.0,r),open);gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,a);}"}));T.rotation.x=Math.PI/2,T.position.y=Fd,T.renderOrder=-2,s.add(T);let x=.672,A=-1.535,z={t:{value:n},s:{value:new et(1,1)},vg:{value:1},al:{value:1}},N=new dt(new sc(x,128),new Kt({transparent:!0,toneMapped:!1,uniforms:z,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec2 s;uniform float vg,al;void main(){vec2 u=v*s+.5;u=1.-abs(1.-mod(vec2(u.x,1.-u.y),2.));vec3 c=pow(texture2D(t,u).rgb,vec3(2.2))*mix(1.,vg,smoothstep(${(x*.72).toFixed(4)},${x},length(v)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),al);}`}));N.rotation.x=Math.PI/2,N.position.y=A,N.renderOrder=1,p("g1").add(N);let k={},C=1,B=!1,L=P=>{C=P,B=P<1;let K=B?46:34,ee=Math.tan(K*Math.PI/360),be=x/Math.hypot(1,P);k.F0=K,k.d0=be/ee*.985,k.ph=2*be*Math.max(1,P/1.5)*.985},j=(P,K=.16)=>{P=Uc(P);let ee=1-K;return(P<K?P*P/(2*K):P<1-K?P-K/2:ee-(1-P)*(1-P)/(2*K))/ee},$=P=>2*Math.PI*j((P-.14)/.6),W=P=>{let K=ti(.17,.36,P)*(1-ti(.52,.72,P)),ee=Uc((P-.73)/.27),be=B?.52:1,Ue=.42*ti(.74,.9,P);for(let U=0;U<11;U++)p("g"+U).position.y=(zg[U]-Hg[U])*(be*ti(.17+.006*U,.31+.005*U,P)*(1-ti(.52+.005*(10-U),.67+.005*(10-U),P))+Ue);p("btop").position.z=.54*K,p("bknob").position.z=1*K,p("bbase").position.z=-.62*K,p("bback").position.y=1.02*be*K,m.bback&&(m.bback.position.z=0);let G=Ds(-.55,-6.1*be,K),de=$(P);f.position.set(0,G,0),f.rotation.z=de,g.position.set(0,-G,0),f.updateMatrixWorld(!0),h.value.copy(g.matrixWorld).invert(),u.value.setFromMatrix4(g.matrixWorld);let Y=B?11.5:5.6,ce=ti(0,.15,P),q=ti(.12,.26,P),_e=new O(0,A-cM(k.d0,Y,ce),0),Se=B?[0,-21,3.2]:[0,-11.2,1.7],Ae=B?[0,-37,9]:[0,-29.5,6.4],Oe=B?35:26.5,De=Ds(k.F0,Oe,q),Ne=Ds(0,G,q),ht=[0,1,2].map(U=>Ds(Se[U],Ae[U],K));if(_e.lerp(new O(...ht),q),ee>0){let U=ti(0,.5,ee),xt=(ee<.2?ee*ee/.4:ee-.1)/.9;_e.set(0,Ds(ht[1],Fd+.1,xt),ht[2]*(1-U)),De=Ds(Oe,B?74:52,ti(.15,.8,ee))}let je=q*(1-ti(0,.5,ee)),Ce=Math.tan(De*Math.PI/360),Fe=Math.max(.6,Ne-_e.y),ze=0,He=-_e.z/Fe/(2*Ce)+(B?.05:.03)*je;T.position.y=Fd+7*K;let Be=9;for(let U of[...zg.map((xt,pt)=>Hg[pt]-.15+m["g"+pt].position.y),-.4])U+.5>_e.y&&(Be=Math.min(Be,Math.max(0,U-_e.y)));Be=ee>0||P<.14?Uc(Be*.5,.012,6):1.2,r.position.copy(_e),r.fov=De,r.aspect=C,r.near=Be,r.far=Math.max(60,Be*400),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=2*ze/C,r.projectionMatrix.elements[9]=2*He,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld();let Ve=.545*ti(.19,.33,P)*(1-ti(.8,.89,P));for(let[U,xt]of M)U.rotation.set(.012*Math.cos(xt),-xt-Ve,.012*Math.sin(xt));_.forEach((U,xt)=>{let pt=U.y+m[U.par].position.y-_e.y,ne=ee>0?Uc((pt-.15)/1.5):1;(xt===0||U.o.parent===m.g1)&&(ne=Math.min(ne,Ds(0,.07,ti(.04,.15,P))+.93*ti(.18,.3,P))),U.m.envMapIntensity=ne*1.1,U.o.visible=ne>.002}),z.al.value=1-ti(.17,.27,P),z.vg.value=Ds(1,.1,ti(0,.1,P)),N.visible=P<.28;let ut=Ds(k.ph,Math.max(k.ph,2*x*1.03),ti(0,.13,P));z.s.value.set(1/(ut*1.5),1/ut),R.open.value=ti(.8,.92,P)};return s.environmentIntensity=1,L(1.7),{sc:s,cam:r,size:L,pose:W,copy:()=>(W(.73),[g.clone(!0),h,u]),G:m,angle:$,open:()=>R.open.value}}var Fs=[{c:"Japan",t:"Torii Gate, Hakone",f:"Japan/IMG_0393",w:480,h:320},{c:"Japan",t:"Skytree & Sakura",f:"Japan/IMG_0496",w:480,h:320},{c:"Japan",t:"Canal Boat, Kyoto",f:"Japan/IMG_0544",w:480,h:720},{c:"Japan",t:"Osaka Castle",f:"Japan/IMG_0590",w:480,h:720},{c:"Japan",t:"Great Buddha, Kamakura",f:"Japan/IMG_0893",w:480,h:720},{c:"Japan",t:"Cherry Blossom Crossing",f:"Japan/IMG_1282",w:480,h:720},{c:"Japan",t:"Wedded Rocks, Ise",f:"Japan/IMG_2564",w:480,h:320},{c:"Japan",t:"Sakura Canal",f:"Japan/IMG_8970",w:480,h:300},{c:"Japan",t:"Daruma Dolls",f:"Japan/_MG_5886",w:480,h:720},{c:"China",t:"Golden Campfire",f:"China/DSCF6798",w:480,h:720},{c:"China",t:"Night Market Dumplings",f:"China/DSCF7118",w:480,h:720},{c:"China",t:"Hexagon Window",f:"China/DSCF8199",w:480,h:720},{c:"China",t:"Redhead Duck",f:"China/DSCF8409",w:480,h:720},{c:"China",t:"Garden Pavilion",f:"China/DSCF8511",w:480,h:691},{c:"China",t:"Old City, Shanghai",f:"China/IMG_3029",w:480,h:320},{c:"China",t:"Canal, Suzhou",f:"China/IMG_3181",w:480,h:320},{c:"China",t:"Shanghai Night",f:"China/IMG_7694",w:480,h:640},{c:"China",t:"Temple Incense",f:"China/IMG_9089",w:480,h:720},{c:"Japan",t:"Dotonbori, Osaka",f:"Japan/IMG_5583",w:480,h:320},{c:"Japan",t:"Rickshaw, Kyoto",f:"Japan/IMG_5305 2",w:480,h:715},{c:"Japan",t:"Kanoko Train",f:"Japan/IMG_5768 3",w:480,h:720},{c:"Japan",t:"Tsutenkaku, Osaka",f:"Japan/IMG_5931",w:480,h:720},{c:"Japan",t:"Neon Alley, Tsuruhashi",f:"Japan/IMG_5936",w:480,h:720},{c:"Japan",t:"Sakura After Dark",f:"Japan/IMG_6090",w:480,h:320},{c:"Japan",t:"Night Traffic",f:"Japan/IMG_6143",w:480,h:720},{c:"Japan",t:"Shibuya Crossing",f:"Japan/IMG_6229 2",w:480,h:720},{c:"Japan",t:"Late Night Corner",f:"Japan/IMG_6785",w:480,h:720},{c:"Japan",t:"Street Karts, Tokyo",f:"Japan/IMG_6819 2",w:480,h:720},{c:"China",t:"Night Market Vendor",f:"China/DSCF7231",w:480,h:720},{c:"China",t:"West Lake, Hangzhou",f:"China/IMG_3244",w:480,h:320},{c:"Malaysia",t:"Steel Arch Bridge",f:"Malaysia/DSCF1058",w:480,h:720},{c:"Malaysia",t:"KL Skyline",f:"Malaysia/DSCF1078",w:480,h:720},{c:"Singapore",t:"Tropical Garden",f:"Singapore/IMG_6462",w:480,h:640},{f:"Japan/IMG_5777",t:"Candy Shop Caf\xE9, Osaka",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5802",t:"Dotonbori Gate, Osaka",c:"Japan",w:1920,h:2560},{f:"Japan/_U5A5558",t:"Namba Yasaka Shrine, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5559",t:"Lion Head Stage, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5565",t:"Lion Head, Osaka",c:"Japan",w:1920,h:2880},{f:"Japan/IMG_7290",t:"Unit-01, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5994",t:"Unit-01 in Red Light, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_5998",t:"Unit-01 Close Up, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_6389",t:"Framed Cel, Hirakata",c:"Japan",w:1920,h:1440},{f:"Japan/IMG_6390",t:"Exhibition Wall, Hirakata",c:"Japan",w:1920,h:2560},{f:"Japan/IMG_6391",t:"Evangelion Exhibition, Hirakata",c:"Japan",w:1920,h:1440},{f:"Japan/_U5A5591",t:"Sandbar View, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5601",t:"Sandbar and Town, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5652",t:"Ferris Wheel, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5671",t:"Pine Sandbar, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A5846",t:"Shop at Dusk, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5862",t:"Alone at Dusk, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5922",t:"Cable Car Line, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A5923",t:"Under the Clouds, Amanohashidate",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A6006",t:"Coffee with a View, Amanohashidate",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6049",t:"Walking the Beach, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6111",t:"Winter Beach, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6154",t:"Stone Seat, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_0358",t:"Torii by the Water, Miyazu",c:"Japan",w:1920,h:2880},{f:"Japan/_U5A6191",t:"Facing the Torii, Miyazu",c:"Japan",w:1920,h:1280},{f:"Japan/DSCF9690",t:"Lantern by the Sea, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_6101",t:"Ine Bay, Ine",c:"Japan",w:1920,h:1440},{f:"Japan/_U5A6285",t:"Boathouses, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6288",t:"Row of Boathouses, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6297",t:"Last Light on the Bay, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6370",t:"Village on the Water, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6414",t:"Boathouse Caf\xE9, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/IMG_0544 2",t:"Rough Sea, Ine",c:"Japan",w:1920,h:1280},{f:"Japan/_U5A6449",t:"Cliffs, Ine",c:"Japan",w:1920,h:2880},{f:"Japan/IMG_6265",t:"Caf\xE9 Counter, Toyooka",c:"Japan",w:1920,h:2560},{f:"Japan/_U5A6727",t:"Castle in the Clouds, Asago",c:"Japan",w:1920,h:2880},{f:"Hong Kong/_U5A9384",t:"Skyline from the Peak, Hong Kong",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9469",t:"Lion Pavilion, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9489",t:"Peak Tram, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_4973",t:"South Side, Hong Kong",c:"Hong Kong",w:1920,h:1440},{f:"Hong Kong/_U5A9537",t:"Road Through the Trees, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9619",t:"Tram on the Curve, Central",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9674",t:"Red Ferry, Victoria Harbour",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9676",t:"Kowloon Skyline, Hong Kong",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9712",t:"Harbour Railing, Sai Ying Pun",c:"Hong Kong",w:1920,h:1280},{f:"Hong Kong/_U5A9817",t:"Red Light, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9879",t:"Street from Above, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9921",t:"Minibus Queue, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9924",t:"Red Minibuses, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/_U5A9954",t:"Night Market, Mong Kok",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_1126",t:"Peak Tram Postcard, Hong Kong",c:"Hong Kong",w:1920,h:2880},{f:"Hong Kong/IMG_1127",t:"Harbour in Four, Hong Kong",c:"Hong Kong",w:1920,h:2400},{f:"China/_U5A9977",t:"Stacked Curves, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A9994",t:"White Pebbles, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0013",t:"Window in the Curve, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0085",t:"Winding Path, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0119",t:"Tunnel Light, Shenzhen",c:"China",w:1920,h:2880},{f:"China/_U5A0134",t:"Man at the Window, Shenzhen",c:"China",w:1920,h:1280},{f:"China/_U5A0201",t:"Oval Windows, Shenzhen",c:"China",w:1920,h:2880},{f:"Korea/IMG_6327",t:"Stone Coffee Bar, Jeju",c:"Korea",w:1920,h:2560},{f:"Korea/IMG_6333",t:"Coffee Counter, Jeju",c:"Korea",w:1920,h:2560},{c:"Japan",t:"Japan",f:"Japan/DSC_0516",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_0546",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_0597",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_0911",w:480,h:360},{c:"Japan",t:"Japan",f:"Japan/IMG_1324",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_1338",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_1913",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2010",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2218 2",w:480,h:640},{c:"Japan",t:"Japan",f:"Japan/IMG_2253",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2269",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2341",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2557",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2558",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_2571",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5317",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5336 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5365",w:480,h:654},{c:"Japan",t:"Japan",f:"Japan/IMG_5385 2",w:480,h:714},{c:"Japan",t:"Japan",f:"Japan/IMG_5708 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5804 3",w:480,h:320},{c:"Japan",t:"Japan",f:"Japan/IMG_5876 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5953",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_5959",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6130 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6248 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6838 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6845 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6862 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/IMG_6969 2",w:480,h:720},{c:"Japan",t:"Japan",f:"Japan/_MG_4298 3",w:480,h:720},{c:"China",t:"China",f:"China/DSCF7305",w:480,h:320},{c:"China",t:"China",f:"China/DSCF8280",w:480,h:720},{c:"China",t:"China",f:"China/DSCF8518",w:480,h:720},{c:"China",t:"China",f:"China/DSCF8952",w:480,h:720},{c:"China",t:"China",f:"China/IMG_2960",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3228",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3246",w:480,h:720},{c:"China",t:"China",f:"China/IMG_3297",w:480,h:720},{c:"China",t:"China",f:"China/IMG_3331",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3335",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3336",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3338",w:480,h:320},{c:"China",t:"China",f:"China/IMG_3342",w:480,h:319},{c:"China",t:"China",f:"China/IMG_6010",w:480,h:320},{c:"China",t:"China",f:"China/IMG_6956",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7111",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7145",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7212",w:480,h:640},{c:"China",t:"China",f:"China/IMG_7705",w:480,h:341},{c:"China",t:"China",f:"China/IMG_8614",w:480,h:720},{c:"China",t:"China",f:"China/IMG_8660",w:480,h:568},{c:"China",t:"China",f:"China/IMG_8661",w:480,h:320},{c:"China",t:"China",f:"China/IMG_8662",w:480,h:320},{c:"China",t:"China",f:"China/IMG_9090",w:480,h:720},{c:"China",t:"China",f:"China/IMG_9091",w:480,h:720},{c:"Malaysia",t:"Malaysia",f:"Malaysia/IMG_6274",w:480,h:640},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF3878",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF3903",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF4191",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/DSCF4224",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3876",w:480,h:240},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3883",w:480,h:600},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3924",w:480,h:600},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_3935",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4057",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4112",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4169",w:480,h:720},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4211",w:480,h:270},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4289",w:480,h:320},{c:"Taiwan",t:"Taiwan",f:"Taiwan/IMG_4412",w:480,h:720},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7949",w:480,h:641},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7966",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7968",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_7969",w:480,h:640},{c:"Brunei",t:"Brunei",f:"Brunei/IMG_8029",w:480,h:640}];var Nd=[{f:"Japan/IMG_5583",t:"Dotonbori, Osaka",p:"Dotonbori canal, Osaka, Japan",d:"2 April 2024",c:"Canon EOS R8",l:"RF 24-105mm F4-7.1 IS STM",s:["33 mm","f/4.5","1/160 s","ISO 2000"]},{f:"Japan/DSC_0516",t:"Mount Fuji and Chureito Pagoda",p:"Arakurayama Sengen Park, Fujiyoshida, Japan",d:"4 April 2023",c:"Nikon D3500",l:"AF-P DX 18-55mm f/3.5-5.6G",s:["18 mm","f/18","1/30 s","ISO 140"]},{f:"Japan/IMG_0393",t:"Torii Gate, Hakone",p:"Lake Ashi, Hakone, Japan",d:"2 April 2025",c:"Canon EOS R8",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/200 s","ISO 400"]},{f:"Japan/IMG_6090",t:"Sakura After Dark",p:"Meguro River, Tokyo, Japan",d:"4 April 2024",c:"Canon EOS R8",l:"RF 50mm F1.8 STM",s:["50 mm","f/13","30 s","ISO 100"]},{f:"China/IMG_6010",t:"Nanjing Road at dusk",p:"Huangpu, Shanghai, China",d:"5 January 2025",c:"Fujifilm X-T30",l:"XC 15-45mm F3.5-5.6 OIS PZ",s:["28 mm","f/5","1/30 s","ISO 2000"]},{f:"China/IMG_3228",t:"Boat on West Lake",p:"West Lake, Hangzhou, China",d:"12 September 2025",c:"Canon EOS R8",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/2000 s","ISO 800"]},{f:"China/IMG_8661",t:"Huanxiu Shanzhuang",p:"Garden hall, Suzhou, China",d:"1 January 2025",c:"Fujifilm X-T30",l:"XC 15-45mm F3.5-5.6 OIS PZ",s:["15 mm","f/3.5","1/60 s","ISO 800"]},{f:"Taiwan/DSCF4224",t:"Taipei 101, late sun",p:"Elephant Mountain, Taipei, Taiwan",d:"10 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/2","1/750 s","ISO 800"]},{f:"Taiwan/DSCF3903",t:"Ningxia Night Market",p:"Datong, Taipei, Taiwan",d:"9 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/2","1/1000 s","ISO 6400"]},{f:"Taiwan/DSCF4191",t:"A seat above the city",p:"Elephant Mountain, Taipei, Taiwan",d:"10 April 2026",c:"Fujifilm X100V",l:"23mm F2, built in",s:["23 mm","f/7.1","1/50 s","ISO 800"]},{f:"Japan/IMG_5777",t:"Candy Shop Caf\xE9",p:"Osaka, Japan",d:"11 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/500 s","ISO 32"]},{f:"Japan/IMG_5802",t:"Dotonbori Gate",p:"Osaka, Japan",d:"11 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/1100 s","ISO 64"]},{f:"Japan/_U5A5558",t:"Namba Yasaka Shrine",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["56 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5559",t:"Lion Head Stage",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["56 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5565",t:"Lion Head",p:"Osaka, Japan",d:"11 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/IMG_7290",t:"Unit-01",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/30 s","ISO 500"]},{f:"Japan/IMG_5994",t:"Unit-01 in Red Light",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/35 s","ISO 500"]},{f:"Japan/IMG_5998",t:"Unit-01 Close Up",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/2.2",s:["f/2.2","1/17 s","ISO 500"]},{f:"Japan/IMG_6389",t:"Framed Cel",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/35 s","ISO 320"]},{f:"Japan/IMG_6390",t:"Exhibition Wall",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/18 s","ISO 640"]},{f:"Japan/IMG_6391",t:"Evangelion Exhibition",p:"Hirakata, Osaka, Japan",d:"12 December 2026",c:"iPhone 16 Pro",l:"Back camera, f/1.78",s:["f/1.8","1/20 s","ISO 640"]},{f:"Japan/_U5A5591",t:"Sandbar View",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5601",t:"Sandbar and Town",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["45 mm","f/2.8","1/640 s","ISO 800"]},{f:"Japan/_U5A5652",t:"Ferris Wheel",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/11","1/30 s","ISO 800"]},{f:"Japan/_U5A5671",t:"Pine Sandbar",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/11","1/30 s","ISO 800"]},{f:"Japan/_U5A5846",t:"Shop at Dusk",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/125 s","ISO 16000"]},{f:"Japan/_U5A5862",t:"Alone at Dusk",p:"Amanohashidate, Kyoto, Japan",d:"13 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/50 s","ISO 3200"]},{f:"Japan/_U5A5922",t:"Cable Car Line",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/800 s","ISO 800"]},{f:"Japan/_U5A5923",t:"Under the Clouds",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/800 s","ISO 800"]},{f:"Japan/_U5A6006",t:"Coffee with a View",p:"Amanohashidate, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["53 mm","f/7.1","1/160 s","ISO 800"]},{f:"Japan/_U5A6049",t:"Walking the Beach",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/2.8","1/160 s","ISO 800"]},{f:"Japan/_U5A6111",t:"Winter Beach",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/160 s","ISO 800"]},{f:"Japan/_U5A6154",t:"Stone Seat",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["38 mm","f/9","1/80 s","ISO 800"]},{f:"Japan/IMG_0358",t:"Torii by the Water",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"EF 24-70mm f/4L IS USM",s:["70 mm","f/4","1/200 s","ISO 800"]},{f:"Japan/_U5A6191",t:"Facing the Torii",p:"Miyazu, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["33 mm","f/4","1/200 s","ISO 800"]},{f:"Japan/DSCF9690",t:"Lantern by the Sea",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Fujifilm X100S",l:"23mm f/2, built in",s:["23 mm","f/4","1/350 s","ISO 800"]},{f:"Japan/IMG_6101",t:"Ine Bay",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/170 s","ISO 32"]},{f:"Japan/_U5A6285",t:"Boathouses",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6288",t:"Row of Boathouses",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6297",t:"Last Light on the Bay",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/60 s","ISO 800"]},{f:"Japan/_U5A6370",t:"Village on the Water",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["40 mm","f/2.8","1/320 s","ISO 800"]},{f:"Japan/_U5A6414",t:"Boathouse Caf\xE9",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["35 mm","f/9","1/100 s","ISO 3200"]},{f:"Japan/IMG_0544 2",t:"Rough Sea",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"EF 24-70mm f/4L IS USM",s:["24 mm","f/9","1/60 s","ISO 6400"]},{f:"Japan/_U5A6449",t:"Cliffs",p:"Ine, Kyoto, Japan",d:"14 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/60 s","ISO 800"]},{f:"Japan/IMG_6265",t:"Caf\xE9 Counter",p:"Toyooka, Hyogo, Japan",d:"15 December 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/90 s","ISO 80"]},{f:"Japan/_U5A6727",t:"Castle in the Clouds",p:"Asago, Hyogo, Japan",d:"15 December 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/500 s","ISO 640"]},{f:"Hong Kong/_U5A9384",t:"Skyline from the Peak",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["49 mm","f/8","1/400 s","ISO 800"]},{f:"Hong Kong/_U5A9469",t:"Lion Pavilion",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/640 s","ISO 800"]},{f:"Hong Kong/_U5A9489",t:"Peak Tram",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/640 s","ISO 800"]},{f:"Hong Kong/IMG_4973",t:"South Side",p:"Hong Kong",d:"25 November 2026",c:"iPhone Duo",l:"Back camera, f/1.6",s:["f/1.6","1/5300 s","ISO 32"]},{f:"Hong Kong/_U5A9537",t:"Road Through the Trees",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/7.1","1/2500 s","ISO 800"]},{f:"Hong Kong/_U5A9619",t:"Tram on the Curve",p:"Central, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/640 s","ISO 1000"]},{f:"Hong Kong/_U5A9674",t:"Red Ferry",p:"Victoria Harbour, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["66 mm","f/10","1/60 s","ISO 800"]},{f:"Hong Kong/_U5A9676",t:"Kowloon Skyline",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["51 mm","f/10","1/30 s","ISO 800"]},{f:"Hong Kong/_U5A9712",t:"Harbour Railing",p:"Sai Ying Pun, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/10","1/30 s","ISO 800"]},{f:"Hong Kong/_U5A9817",t:"Red Light",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9879",t:"Street from Above",p:"Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["52 mm","f/2.8","1/100 s","ISO 6400"]},{f:"Hong Kong/_U5A9921",t:"Minibus Queue",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["36 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9924",t:"Red Minibuses",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/60 s","ISO 6400"]},{f:"Hong Kong/_U5A9954",t:"Night Market",p:"Mong Kok, Hong Kong",d:"25 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["70 mm","f/2.8","1/100 s","ISO 6400"]},{f:"Hong Kong/IMG_1126",t:"Peak Tram Postcard",p:"Hong Kong",d:"26 November 2026",c:"",l:"",s:[]},{f:"Hong Kong/IMG_1127",t:"Harbour in Four",p:"Hong Kong",d:"27 November 2026",c:"",l:"",s:[]},{f:"China/_U5A9977",t:"Stacked Curves",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["67 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A9994",t:"White Pebbles",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["38 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0013",t:"Window in the Curve",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["46 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0085",t:"Winding Path",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/7.1","1/250 s","ISO 640"]},{f:"China/_U5A0119",t:"Tunnel Light",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["42 mm","f/2.8","1/80 s","ISO 1600"]},{f:"China/_U5A0134",t:"Man at the Window",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/125 s","ISO 1600"]},{f:"China/_U5A0201",t:"Oval Windows",p:"Nanshan, Shenzhen, China",d:"26 November 2026",c:"Canon EOS R6 Mark III",l:"Tamron SP 24-70mm f/2.8 G2",s:["24 mm","f/2.8","1/100 s","ISO 1600"]},{f:"Korea/IMG_6327",t:"Stone Coffee Bar",p:"Jeju, South Korea",d:"16 December 2026",c:"iPhone Duo",l:"Back camera, f/2.2",s:["f/2.2","1/30 s","ISO 250"]},{f:"Korea/IMG_6333",t:"Coffee Counter",p:"Jeju, South Korea",d:"16 December 2026",c:"iPhone Duo",l:"Back camera, f/2.2",s:["f/2.2","1/20 s","ISO 400"]}];var ji=Uint8Array,fo=Uint16Array,fM=Int32Array,qg=new ji([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jg=new ji([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dM=new ji([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xg=function(i,e){for(var t=new fo(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new fM(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Kg=Xg(qg,2),jg=Kg.b,pM=Kg.r;jg[28]=258,pM[258]=28;var Yg=Xg(Jg,0),mM=Yg.b,YE=Yg.r,kd=new fo(32768);for(tn=0;tn<32768;++tn)rr=(tn&43690)>>1|(tn&21845)<<1,rr=(rr&52428)>>2|(rr&13107)<<2,rr=(rr&61680)>>4|(rr&3855)<<4,kd[tn]=((rr&65280)>>8|(rr&255)<<8)>>1;var rr,tn,Oc=(function(i,e,t){for(var n=i.length,s=0,r=new fo(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new fo(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new fo(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[kd[u]>>c]=l}else for(o=new fo(n),s=0;s<n;++s)i[s]&&(o[s]=kd[a[i[s]-1]++]>>15-i[s]);return o}),kc=new ji(288);for(tn=0;tn<144;++tn)kc[tn]=8;var tn;for(tn=144;tn<256;++tn)kc[tn]=9;var tn;for(tn=256;tn<280;++tn)kc[tn]=7;var tn;for(tn=280;tn<288;++tn)kc[tn]=8;var tn,$g=new ji(32);for(tn=0;tn<32;++tn)$g[tn]=5;var tn;var gM=Oc(kc,9,1);var vM=Oc($g,5,1),Ud=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},bs=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Od=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},xM=function(i){return(i+7)/8|0},bM=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ji(i.subarray(e,t))};var _M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],_s=function(i,e,t){var n=new Error(e||_M[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,_s),!t)throw n;return n},yM=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new ji(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new ji(s*3));var l=function(Ae){var Oe=t.length;if(Ae>Oe){var De=new ji(Math.max(Oe*2,Ae));De.set(t),t=De}},h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,g=e.d,v=e.m,m=e.n,p=s*8;do{if(!f){h=bs(i,u,1);var _=bs(i,u+1,3);if(u+=3,_)if(_==1)f=gM,g=vM,v=9,m=5;else if(_==2){var T=bs(i,u,31)+257,x=bs(i,u+10,15)+4,A=T+bs(i,u+5,31)+1;u+=14;for(var z=new ji(A),N=new ji(19),k=0;k<x;++k)N[dM[k]]=bs(i,u+k*3,7);u+=x*3;for(var C=Ud(N),B=(1<<C)-1,L=Oc(N,C,1),k=0;k<A;){var j=L[bs(i,u,B)];u+=j&15;var M=j>>4;if(M<16)z[k++]=M;else{var $=0,W=0;for(M==16?(W=3+bs(i,u,3),u+=2,$=z[k-1]):M==17?(W=3+bs(i,u,7),u+=3):M==18&&(W=11+bs(i,u,127),u+=7);W--;)z[k++]=$}}var he=z.subarray(0,T),P=z.subarray(T);v=Ud(he),m=Ud(P),f=Oc(he,v,1),g=Oc(P,m,1)}else _s(1);else{var M=xM(u)+4,y=i[M-4]|i[M-3]<<8,R=M+y;if(R>s){c&&_s(0);break}o&&l(d+y),t.set(i.subarray(M,R),d),e.b=d+=y,e.p=u=R*8,e.f=h;continue}if(u>p){c&&_s(0);break}}o&&l(d+131072);for(var K=(1<<v)-1,ee=(1<<m)-1,be=u;;be=u){var $=f[Od(i,u)&K],Ue=$>>4;if(u+=$&15,u>p){c&&_s(0);break}if($||_s(2),Ue<256)t[d++]=Ue;else if(Ue==256){be=u,f=null;break}else{var G=Ue-254;if(Ue>264){var k=Ue-257,de=qg[k];G=bs(i,u,(1<<de)-1)+jg[k],u+=de}var Y=g[Od(i,u)&ee],ce=Y>>4;Y||_s(3),u+=Y&15;var P=mM[ce];if(ce>3){var de=Jg[ce];P+=Od(i,u)&(1<<de)-1,u+=de}if(u>p){c&&_s(0);break}o&&l(d+131072);var q=d+G;if(d<P){var _e=r-P,Se=Math.min(P,q);for(_e+d<0&&_s(3);d<Se;++d)t[d]=n[_e+d]}for(;d<q;++d)t[d]=t[d-P]}}e.l=f,e.p=be,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=g,e.n=m)}while(!h);return d!=t.length&&a?bM(t,0,d):t.subarray(0,d)};var MM=new ji(0);var SM=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&_s(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},wM=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Zg(i,e){var t=SM(i);return t+8>i.length&&_s(6,"invalid gzip data"),yM(i.subarray(t,-8),{i:2},e&&e.out||new ji(wM(i)),e&&e.dictionary)}var EM=typeof TextDecoder<"u"&&new TextDecoder,TM=0;try{EM.decode(MM,{stream:!0}),TM=1}catch{}var zd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),AM=(i,e,t)=>i+(e-i)*t,ar=(i,e,t)=>{let n=zd((t-i)/(e-i));return n*n*(3-2*n)},RM=.8224,ss=Math.PI/180,cu=[-6,0,5.3],Lr=1.75,Gc=2.17,Qg=Math.tan(24.5*ss),Bc=960/1760,zc=640/1760,Hc=83,au=[26e5,11e5,55e4,14e4,4e4,12e3].map(i=>i*RM),Bd=[cu[0]+17*Math.cos(Lr*ss),17*Math.sin(Lr*ss),5.3],e0=[[1e8,-90],[16e3,-90],[8e3,-80],[4e3,-68],[2e3,-56.5],[1120,-49]],ou=[[1120,-1010,-49],[830,-800,-46.5],[500,-545,-41.5],[262,-345,-33],[134,-212,-23.5],[64,-118,-13],[26,-56,-3.6],[5.3,-6,Gc]],t0=(i,e,t=1)=>{let n=i.length,s=[],r=[];for(let a=0;a<n-1;a++)s.push((e[a+1]-e[a])/(i[a+1]-i[a]));for(let a=0;a<n;a++)r.push(a===0?s[0]:a===n-1?s[n-2]*t:s[a-1]*s[a]<=0?0:2*s[a-1]*s[a]/(s[a-1]+s[a]));return a=>{let o=0;for(;o<n-2&&a>i[o+1];)o++;let c=i[o+1]-i[o],l=zd((a-i[o])/c);return(2*l**3-3*l*l+1)*e[o]+(l**3-2*l*l+l)*c*r[o]+(3*l*l-2*l**3)*e[o+1]+(l**3-l*l)*c*r[o+1]}};function n0(i){let e=[...e0.slice(0,-1).map(f=>f[0]),...ou.map(f=>f[0])],t=[...e0.slice(0,-1).map(f=>f[1]),...ou.map(f=>f[2])],n=t0(e.map(f=>-Math.log(f)),t,.8),s=t0(ou.map(f=>-Math.log(f[0])),ou.map(f=>f[1]),.8),r=i?175e4:115e4,a=2400,o=[];for(let f=0;f<=a;f++){let g=AM(Math.log(r),Math.log(5.3),f/a),v=Math.exp(g),m=n(-g),p,_=0,M=Lr+(90-Lr)*ar(Math.log(3200),Math.log(55e4),g);if(v>1120){let y=m<=-89.999?0:v/Math.tan(-m*ss),R=v*ar(Math.log(15e4),Math.log(12e5),g);p=-37-y*Math.cos(M*ss)+R*(i?.05:.16),_=29.7-y*Math.sin(M*ss)+R*(i?.06:.13)}else p=s(-g);o.push([p/v,_/v,m,M,g])}let c=o.map((f,g)=>{let v=Math.min(110,Math.floor((a-g)*.5),g);if(v<2)return f;let m=[0,0,0,0],p=0;for(let _=-v;_<=v;_++){let M=Math.exp(-4.5*(_/v)**2),y=o[g+_];p+=M;for(let R=0;R<4;R++)m[R]+=y[R]*M}return[...m.map(_=>_/p),f[4]]}).map(([f,g,v,m,p])=>{let _=Math.exp(p);return[f*_,g*_,_,v,m]});c[a]=[...cu,Gc,Lr];let l=c.map(f=>Math.log(Math.hypot(f[0]-Bd[0],f[1]-Bd[1],f[2]-Bd[2]))),h=l[c.findIndex(f=>f[2]<=1120)],u=l[0],d=l[a];return{L0:u,L1:d,f:f=>(h-f)/(h-d)*Hc,L:f=>h-f/Hc*(h-d),at:f=>{if(f<=d)return[...c[a]];let g=0,v=a;for(;v-g>1;){let R=g+v>>1;l[R]>f?g=R:v=R}let m=zd((l[g]-f)/(l[g]-l[v])),p=c[Math.max(0,g-1)],_=c[g],M=c[v],y=c[Math.min(a,v+1)];return _.map((R,T)=>_[T]+.5*m*(M[T]-p[T]+m*(2*p[T]-5*_[T]+4*M[T]-y[T]+m*(3*(_[T]-M[T])+y[T]-p[T]))))}}}var CM={rooms:1,rooms_hi:1,signs:2,sign:2,pj:3,pave:4,deck:5},IM={w0:[.23,.22,.21],w1:[.16,.16,.17],w2:[.3,.26,.21],w3:[.045,.06,.12],w4:[.34,.34,.35],w5:[.17,.085,.06],w6:[.07,.07,.08],w7:[.21,.25,.25],frame:[.05,.05,.055],dark:[.02,.02,.022],steel:[.075,.075,.085],ac:[.38,.38,.37],tank:[.3,.31,.3],glass:[.01,.012,.016],awr:[.42,.03,.03],awb:[.04,.1,.34],awg:[.03,.22,.12],awy:[.5,.3,.04],c0:[.03,.032,.04],c1:[.1,.1,.11],c2:[.26,.2,.13],c3:[.07,.12,.24],c4:[.32,.31,.3],skin:[.36,.22,.15],hair:[.02,.015,.012],boat:[.55,.56,.58],boatd:[.16,.1,.06],mark:[.6,.6,.6],rooms:[.015,.017,.02],rooms_hi:[.015,.017,.02],signs:[.02,.02,.02],sign:[.02,.02,.02],pj:[.004,.004,.005],pave:[.07,.068,.066],deck:[.045,.045,.048],side:[.09,.09,.1],roofb:[.12,.12,.13]},PM={rooms:[1.5,1.5,1.5],rooms_hi:[2.3,2.3,2.3],signs:[1.28,1.28,1.28],sign:[1.35,1.35,1.35],rooms_c:[.9,.72,.47],strip:[2.6,2.03,1.3],white:[6,5.7,5.2],warm:[5,3.6,2],lred:[2.6,.26,.09],lwht:[3,2.4,1.56],head:[9,8.5,7.6],tail:[5,.15,.1],gold:[.85,.44,.05],goldb:[1.5,.99,.3],rail:[1.6,1.28,.88],red:[9,.27,.18]},LM={w3:.5,w6:.5,frame:.5,steel:.4,glass:1,boat:.5,dark:.3,rooms:.6,rooms_hi:.6,signs:.4},or=`precision highp float;precision highp int;precision highp sampler3D;
  uniform vec3 cp,cf,cr,cu;uniform vec2 tn;uniform float ch,pm,pg,od,pe,pl,time;uniform int mode;
  vec3 tone(vec3 x){return mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}
  const vec3 FOG=vec3(.0165,.0145,.0275);
  vec3 haze(vec3 c,float d){return mix(mix(FOG,c,exp(-d/(2100.+3.*ch))),c,smoothstep(2500.,9000.,ch));}
  vec3 sky(float z){vec3 c=mix(vec3(.026,.020,.034),vec3(.0165,.0145,.0275),clamp(z/.10,0.,1.));c=mix(c,vec3(.0075,.0080,.0165),clamp((z-.10)/.18,0.,1.));return mix(c,vec3(.0032,.0040,.0085),clamp((z-.28)/.34,0.,1.));}`,Hd=`uniform sampler2D pa,dp;const vec2 YW=vec2(${Math.cos(Lr*ss).toFixed(6)},${Math.sin(Lr*ss).toFixed(6)}),PT=vec2(${Math.cos(Gc*ss).toFixed(6)},${Math.sin(Gc*ss).toFixed(6)});const vec3 P0=vec3(${cu.map(i=>i.toFixed(2)).join(",")});
  vec3 onp(vec3 p){vec3 q=p-P0;float f=dot(q.xy,YW),r=q.x*YW.y-q.y*YW.x,z=f*PT.x+q.z*PT.y;return vec3(.5+vec2(r,f*PT.y-q.z*PT.x)/max(z,.01)/vec2(${Bc.toFixed(6)},${zc.toFixed(6)})*.5,z);}
  // the photograph at a point of the street, and how much of it belongs there
  vec4 pic(vec3 p,vec3 d){float m=pm;if(pm<=0.)return vec4(0.);if(pm<1.){bool bank=(p.y>5.3&&p.y<14.9)||(p.y<-7.9&&p.y>-15.2);
      if(p.z<2.6){m=pg>=1.?1.:1.-smoothstep(.07,.26,length(cp-P0)/max(dot(p-P0,vec3(YW,0.)),1.));if(bank&&d.z<-.004)p=cp+d*((.16-cp.z)/d.z);}
      if(od>0.&&!(bank&&p.z<2.6)){vec3 o=onp(p);vec2 e=min(o.xy,1.-o.xy);float w=textureLod(dp,vec2(o.x,1.-o.y),0.).r;if(min(e.x,e.y)>0.&&w<150.)m*=1.-(1.-smoothstep(.45,.85,pg))*smoothstep(.07,.20,log(max(o.z,.01)/w));}}
    vec3 o=onp(p);vec2 e=smoothstep(vec2(-.0001),vec2(pe),min(o.xy,1.-o.xy));return vec4(pow(textureLod(pa,clamp(o.xy,0.,1.),pl).rgb,vec3(2.2)),step(.5,o.z)*e.x*e.y*m);}`,DM=`uniform sampler3D lg;uniform sampler2D mg;
  vec3 lt(vec3 q,float k){vec3 t=textureLod(lg,vec3(q.xy,(k*18.+.5+clamp(q.z,0.,17.))/108.),0.).rgb;return t*t*6.;}
  vec3 lit(vec3 p,vec3 n){vec3 a=p+n*.9,u=vec3((a.x+335.)/510.,(a.y+46.)/92.,17.*sqrt(max(a.z,0.)/40.)),w=n*n;vec2 s=vec2(204./205.,46./47.);u.xy=u.xy*s+.5*(1.-s);
    vec3 g=lt(u,n.x>0.?0.:1.)*w.x+lt(u,n.y>0.?2.:3.)*w.y+lt(u,n.z>0.?4.:5.)*w.z;
    vec2 e=min(u.xy,1.-u.xy);float k=smoothstep(0.,.03,e.x)*smoothstep(0.,.06,e.y)*(1.-smoothstep(34.,44.,p.z));
    vec2 q=vec2((p.x+n.x*7.+1500.)/4800.,(1600.-p.y-n.y*7.)/3200.);vec3 t=textureLod(mg,q,4.5).rgb;t=t*t*6.*exp(-p.z/14.)*(.55-.35*n.z)+vec3(.011,.0105,.016)*(.7+.5*n.z);return mix(t,g,k);}`,po=`uniform mat4 vp;uniform float mir,pxa;uniform vec3 lo,sz;
  vec4 put(vec3 p,float bias){vec3 q=p;if(mir>0.)q.z=.26-q.z;vec3 r=q-cp;vec4 c=vp*vec4(r,1.);if(bias>0.){float l=length(r);vec4 b=vp*vec4(r*(1.-(.012+l*4e-4)*bias/l),1.);c.z=b.z/b.w*c.w;}return c;}`,Gd=`in vec4 iP;in vec3 iH;in vec4 iQ;in uvec4 iM;uniform vec4 pal[128];
  out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
  void skin(int m){vA=pal[m*2];vE=pal[m*2+1];}`,FM=`${or}${DM}${Hd}uniform sampler2D ts,tr,tf;uniform float mir,rise;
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
    vec4 q=pic(vP,d);if(mir>0.)q.a=0.;c=mix(c,q.rgb,q.a);o=vec4(c,mode==1?1.:clamp(vC,0.,1.));}`,i0=`${or}${po}${Gd}
  void main(){vec3 c=lo+iP.xyz*sz,h=iH*80.;float ds=max(length(c-cp)-max(h.x,max(h.y,h.z)),.6),px=ds*pxa;float hi=max(h.x,max(h.y,h.z)),lw=min(h.x,min(h.y,h.z)),md=h.x+h.y+h.z-hi-lw;
    vC=mode==2?1.:min(1.,md/(px*.42))*smoothstep(.35,.9,hi/px);
    #ifdef FACE
    vec3 g=vec3(max(h.x,px*.42),0.,max(h.z,px*.42)),q=vec3(position.x*g.x,0.,position.y*g.z);vN=rot(iQ,vec3(0.,-1.,0.));vec2 u=vec2(position.x,position.y)*.5+.5;if((iM.z&1u)>0u)u.x=1.-u.x;u=clamp(u,.006,.994);float cl=float(iM.y);vU=iM.y==255u?u:vec2(mod(cl,8.)+u.x,floor(cl/8.)+1.-u.y)/8.;
    #else
    vec3 q=position*max(h,vec3(px*.42));vN=rot(iQ,normal);vU=vec2(0.);
    #endif
    vP=c+rot(iQ,q);skin(int(iM.x));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,BIAS);}`,NM=`${or}${po}${Gd}
  void main(){vec3 c=lo+iP.xyz*sz;vec2 h=iQ.xy*255./200.;float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,h.x/(px*.42));vP=c+position*max(h.xxy,vec3(px*.42));vN=position;vU=vec2(0.);skin(int(iQ.z*255.+.5));if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`,UM=`${or}${po}${Gd}in float part;
  void main(){vec3 c=lo+iP.xyz*sz;float H=iQ.x*2.55,a=iQ.w*6.283;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;vP=c+vec3(q,position.z*H);float px=length(c-cp)*pxa;vC=mode==2?1.:min(1.,.17/(px*.5));vN=vec3(mat2(cos(a),sin(a),-sin(a),cos(a))*normal.xy,normal.z);vU=vec2(0.);int m=part<.5?C0:part<1.5?int(iQ.y*255.+.5):int(iQ.z*255.+.5);skin(m);if(vC<.02){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=put(vP,0.);}`,OM=`${or}${po}uniform vec4 pal[128];in float mat;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vP=lo+position*sz;vN=normal;vU=vec2(uv.x,1.-uv.y);vC=1.;int m=int(mat+.5);vA=pal[m*2];vE=pal[m*2+1];gl_Position=put(vP,vA.a>1.5&&vA.a<2.5?1.:0.);}`,kM=`${or}${po}uniform vec3 walls[16];uniform float rise;in vec4 nrm;out vec3 vP,vN;out vec2 vU;flat out vec4 vA,vE;flat out float vC;
  void main(){vec2 ed=min(position.xy-vec2(-1500.,-1600.),vec2(3300.,1600.)-position.xy);float gr=smoothstep(0.,1.,clamp(rise*1.7-.7*(1.-smoothstep(0.,500.,min(ed.x,ed.y)))-.35*length(position.xy)/3000.,0.,1.));vP=vec3(position.xy,position.z*gr);vN=nrm.xyz;vU=uv;vC=1.;int s=int(nrm.w*127.+.5);vA=s==0||s==17?vec4(.12,.12,.13,0.):vec4(walls[s-1],6.);vE=s==17?vec4(9.,.27,.18,0.):vec4(0.,0.,0.,s==0?0.:.25);gl_Position=put(vP,0.);}`,BM="out vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",s0=`${or}${Hd}uniform sampler2D ma,mb,mc,md,me,mf,mg,mh;uniform float mir;in vec2 v;out vec4 o;
  vec3 P(vec3 t){return pow(t,vec3(2.2));}
  void lay(inout vec3 c,sampler2D m,vec2 p,float w,float vw,bool first){vec2 u=p/w;vec2 e=abs(u)*2.;float q=max(e.x,e.y),k=vw/w,f=first?1.:(1.-smoothstep(.62,.985,q))*smoothstep(3.4,1.5,k);if(f>0.)c=mix(c,P(texture(m,vec2(.5+u.x,.5-u.y)).rgb),f);}
  void main(){vec3 d=cf+cr*v.x*tn.x+cu*v.y*tn.y;vec3 dn=normalize(d);if(mir>0.){d.z=-d.z;dn.z=-dn.z;}vec3 c=sky(max(dn.z,0.));vec3 far=cp+dn*4000.;
    if(mir<=0.){float t=d.z<-1e-5?-cp.z/d.z:1e9;vec2 p=cp.xy+d.xy*t;float l=t*length(d),vw=2.*max(tn.x,tn.y)*ch/max(.35,-cf.z);vec3 g=vec3(0.);
      ${["ma","mb","mc","md","me","mf"].map((i,e)=>`if(${e===0?"vw>1.4e5":e<4?`vw<${(au[e]*3.5).toExponential(3)}&&vw>${(au[e]*.02).toExponential(3)}`:`vw<${(au[e]*3.5).toExponential(3)}`})lay(g,${i},p,${au[e].toFixed(1)},vw,${e===0});`).join(`
      `)}
      vec2 e=min(p-vec2(-1500.,-1600.),vec2(3300.,1600.)-p);float w=smoothstep(0.,420.,min(e.x,e.y))*smoothstep(3300.,1500.,ch);g*=mix(vec3(.56,.47,.39),vec3(1.),smoothstep(1500.,6500.,ch));
      if(w>0.){vec3 a=texture(mg,vec2((p.x+1500.)/4800.,(1600.-p.y)/3200.)).rgb;a=a*a*6.;e=min(p-vec2(-900.,-400.),vec2(300.,400.)-p);float h=smoothstep(0.,60.,min(e.x,e.y))*smoothstep(1500.,900.,ch);if(h>0.){vec3 b=texture(mh,vec2((p.x+900.)/1200.,(400.-p.y)/800.)).rgb;a=mix(a,b*b*6.,h);}g=mix(g,tone(a*.72),w);}
      g=haze(g,l);if(d.z<-1e-5&&l<6e4+30.*ch){c=mix(g,c,smoothstep(.5,1.,l/(6e4+30.*ch)));far=vec3(p,0.);}
      vec4 q=pic(far,dn);c=mix(c,q.rgb,q.a);}
    o=vec4(c,1.);}`,zM=`${or}${Hd}uniform sampler2D rt;uniform vec2 res;in vec3 vP;out vec4 o;
  float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    #define H(a) fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453)
    return mix(mix(H(i),H(i+vec2(1.,0.)),f.x),mix(H(i+vec2(0.,1.)),H(i+vec2(1.,1.)),f.x),f.y);}
  float w(vec2 p){float t=time;return n1(p*vec2(.55,1.3)+vec2(t*.10,t*.05))*.42+n1(p*vec2(1.5,3.1)+vec2(-t*.2,t*.16))*.26+n1(p*vec2(3.9,6.8)+t*.26)*.17;}
  void main(){if(mode==2){o=vec4(onp(vP).z);return;}vec3 r=vP-cp;float l=length(r);vec3 d=r/l;float a=.115*exp(-l/160.)+.012;float e=.05+l*.0022;vec2 g=vec2(w(vP.xy+vec2(e,0.))-w(vP.xy-vec2(e,0.)),w(vP.xy+vec2(0.,e))-w(vP.xy-vec2(0.,e)))/(2.*e)*a;
    vec3 n=normalize(vec3(-g*1.3,1.));float f=.155+.845*pow(1.-clamp(-dot(d,n),0.,1.),5.);vec2 u=gl_FragCoord.xy/res;float s=clamp(-d.z,.02,1.);u+=vec2(dot(n,cr),dot(n.xy,normalize(cf.xy+1e-6))*1.2)*vec2(.55,.8)*mix(.35,1.,s);
    vec3 c=vec3(0.);for(int i=0;i<7;i++){float k=(float(i)-3.)/3.;c+=textureLod(rt,u+vec2(0.,k*.022),1.1+abs(k)).rgb*(1.-.55*k*k);}c/=5.28;c=mix(c,.6-.4*log(max(1.-(min(c,.985)-.6)/.4,.02)),step(.6,c));
    c=tone(haze(vec3(.004,.006,.010)*.6+c*f*1.25*mix(1.,.0,smoothstep(120.,200.,ch))+mix(vec3(0.),vec3(.006,.008,.014),smoothstep(100.,200.,ch)),l));vec4 q=pic(vP,d);o=vec4(mix(c,q.rgb,q.a),1.);}`;function r0(i,{phone:e,ani:t,stop:n}){let s=new Zr,r={glslVersion:Ic,toneMapped:!1},a=Ce=>({value:Ce}),o=new Ts(new Uint8Array([0,0,0,255]),1,1);o.needsUpdate=!0;let c={cp:a(new O),cf:a(new O),cr:a(new O),cu:a(new O),tn:a(new et),ch:a(1),pm:a(0),pg:a(0),od:a(0),pe:a(.05),pl:a(0),time:a(0),mode:a(0),vp:a(new _t),pxa:a(.001),lo:a(new O),sz:a(new O),pal:a(Array.from({length:128},()=>new Wt)),walls:a(Array.from({length:16},()=>new O(.05,.05,.05))),rise:a(1),pa:a(o),dp:a(o),lg:a(null),ts:a(o),tr:a(o),tf:a(o),rt:a(o),res:a(new et),...Object.fromEntries([..."abcdefgh"].map(Ce=>["m"+Ce,a(o)]))},l={mir:a(0)},h={mir:a(1)},u=(Ce,Fe,ze={})=>{let He=new oi,Be=new dt(new un(2,2),new Kt({...r,depthTest:!1,depthWrite:!1,uniforms:Fe,vertexShader:BM,fragmentShader:Ce,...ze}));return Be.frustumCulled=!1,He.add(Be),He},d=u(s0,{...c,...l}),f=u(s0,{...c,...h}),g=new oi,v=[],m=[],p=null,_=!1,M=!1,y=n0(!1),R=n0(!0),T=(Ce,Fe={})=>[l,h].map(ze=>new Kt({...r,defines:ze===l?{...Fe,MAIN:1}:Fe,uniforms:{...c,...ze},vertexShader:Ce,fragmentShader:FM,side:xn,alphaToCoverage:ze===l})),x=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),A=x?Ki:Si,z=(Ce,Fe,ze={})=>new Qn(Ce,Fe,{type:A,depthBuffer:!1,minFilter:gn,magFilter:gn,generateMipmaps:!1,...ze}),N=z(8,8,{depthBuffer:!0,samples:4}),k=z(8,8,{depthBuffer:!0,generateMipmaps:!0,minFilter:li}),C=[0,1,2,3].map(()=>z(8,8));c.rt.value=k.texture;let B=(Ce,Fe,ze,He,Be={})=>{let Ve=new dt(Ce,Fe[0]);Ve.frustumCulled=!1,Ve.matrixAutoUpdate=!1,Ve.visible=!1,g.add(Ve);let ut={m:Ve,mats:Fe,x0:ze,x1:He,...Be};return v.push(ut),ut},L=()=>new Promise(Ce=>setTimeout(Ce,0));async function j(Ce){let Fe=new DataView(Ce.buffer,Ce.byteOffset).getUint32(0,!0),ze=JSON.parse(new TextDecoder().decode(Ce.subarray(4,4+Fe))),He=Ce.slice(4+Fe),Be={u1:Uint8Array,u2:Uint16Array,i2:Int16Array},Ve=ie=>{let[ve,oe,S]=ze.v[ie];return new Be[oe](He.buffer,ve,S.reduce((b,F)=>b*F,1))};c.lo.value.set(...ze.lo),c.sz.value.set(...ze.sz),ze.walls.forEach((ie,ve)=>c.walls.value[ve].set(...ie)),ze.mats.forEach((ie,ve)=>{c.pal.value[ve*2].set(...IM[ie]||[.02,.02,.02],CM[ie]||0),c.pal.value[ve*2+1].set(...PM[ie]||[0,0,0],LM[ie]||0)});let ut=ie=>ze.lo[0]+ie/65535*ze.sz[0],U=new Wn(2,2,2),xt=new un(2,2);for(let[ie,ve,oe]of[["box",U,T(i0.replace("BIAS","0."))],["face",xt,T(i0.replace("BIAS","1."),{FACE:1})]]){let S=Ve(ie+"P"),b=Ve(ie+"H"),F=Ve(ie+"Q"),re=Ve(ie+"M"),J=S.length/3,ye=Q=>Math.max(b[Q*3],b[Q*3+1],b[Q*3+2]),pe=new Map;for(let Q=0;Q<J;Q++){let X=Math.floor((ut(S[Q*3])+340)/25);pe.has(X)||pe.set(X,[]),pe.get(X).push(Q)}for(let[Q,X]of pe){X.sort((mt,Re)=>ye(Re)-ye(mt));let me=X.length,I=new Uint16Array(me*4),ue=new Uint16Array(me*4),ae=new Int16Array(me*4),we=new Uint8Array(me*4),Ie=new Float32Array(me);X.forEach((mt,Re)=>{for(let qe=0;qe<3;qe++)I[Re*4+qe]=S[mt*3+qe],ue[Re*4+qe]=b[mt*3+qe];for(let qe=0;qe<4;qe++)ae[Re*4+qe]=F[mt*4+qe],we[Re*4+qe]=re[mt*4+qe];Ie[Re]=ye(mt)/65535*80});let Pe=new eo;Pe.index=ve.index,Pe.setAttribute("position",ve.attributes.position),Pe.setAttribute("normal",ve.attributes.normal),Pe.setAttribute("iP",new Mi(I,4,!0)),Pe.setAttribute("iH",new Mi(ue,4,!0)),Pe.setAttribute("iQ",new Mi(ae,4,!0));let Ge=new Mi(we,4);Ge.gpuType=oo,Pe.setAttribute("iM",Ge),Pe.instanceCount=me,B(Pe,oe,Q*25-340,Q*25-315,{r:Ie,face:ie==="face"})}await L()}let pt=new $s(1,10,7),ne=(ie,ve,oe,S)=>{let b=ve.length/3,F=new Uint16Array(b*4);for(let J=0;J<b;J++)F.set(ve.subarray(J*3,J*3+3),J*4);let re=new eo;re.index=ie.index;for(let J in ie.attributes)re.setAttribute(J,ie.attributes[J]);return re.setAttribute("iP",new Mi(F,4,!0)),re.setAttribute("iQ",new Mi(new Uint8Array(oe),4,!0)),re.instanceCount=b,B(re,S,-340,660)},Z=T(NM);ne(pt,Ve("orbP"),Ve("orbR"),Z);{let ie=[],ve=[],oe=[],S=[],b=(re,J,ye,pe,Q)=>{let X=ie.length/3,me=10;for(let I=0;I<=me;I++){let ue=I/me*6.2832,ae=Math.cos(ue),we=Math.sin(ue);for(let[Ie,Pe]of[[re,ye],[J,pe]]){ie.push(Pe*ae,Pe*we*.7,Ie);let Ge=Math.hypot(ae,we/.7)||1;ve.push(ae/Ge,we/.7/Ge,.15),oe.push(Q)}I<me&&S.push(X+I*2,X+I*2+2,X+I*2+1,X+I*2+1,X+I*2+2,X+I*2+3)}};b(0,.48,.1,.15,0),b(.46,.62,.175,.185,1),b(.62,.8,.185,.215,1),b(.8,.855,.215,.09,1),b(.855,.9,.06,.085,2),b(.9,.96,.085,.085,2),b(.96,1,.085,.02,2);let F=new Zt;F.setAttribute("position",new Ft(ie,3)),F.setAttribute("normal",new Ft(ve,3)),F.setAttribute("part",new Ft(oe,1)),F.setIndex(S),ne(F,Ve("pplP"),Ve("pplR"),T(UM.replace("C0",ze.mats.indexOf("c0"))))}{let ie=Ve("mP"),ve=Ve("mU"),oe=Ve("mM"),S=ie.length/3,b=new Int8Array(S*4),F=new Uint16Array(S*4),re=new O,J=new O,ye=new O,pe=(X,me)=>me.set(ie[X*3]/65535*ze.sz[0],ie[X*3+1]/65535*ze.sz[1],ie[X*3+2]/65535*ze.sz[2]);for(let X=0;X<S;X++)F.set(ie.subarray(X*3,X*3+3),X*4);for(let X=0;X<S;X+=3){pe(X,re),pe(X+1,J).sub(re),pe(X+2,ye).sub(re),J.cross(ye).normalize();for(let me=0;me<3;me++)b.set([J.x*127,J.y*127,J.z*127,0],(X+me)*4)}let Q=new Zt;Q.setAttribute("position",new Ot(F,4,!0)),Q.setAttribute("normal",new Ot(b,4,!0)),Q.setAttribute("uv",new Ot(ve.slice(),2,!0)),Q.setAttribute("mat",new Ot(new Uint8Array([...oe,...new Array((-S&3)>>>0).fill(0)]),1)),Q.setDrawRange(0,S),B(Q,T(OM),-340,660,{max:2600})}{let ie=[],ve=[];for(let S of ze.water){let b=S.map(re=>new et(...re)),F=ie.length/3;for(let re of S)ie.push(re[0],re[1],.12);for(let re of $a.triangulateShape(b,[]))ve.push(...re.map(J=>J+F))}let oe=new Zt;oe.setAttribute("position",new Ft(ie,3)),oe.setIndex(ve),p=new dt(oe,new Kt({...r,side:xn,uniforms:{...c,...l},vertexShader:`${or}${po}out vec3 vP;void main(){vP=position;gl_Position=put(vP,0.);}`,fragmentShader:zM})),p.frustumCulled=!1,p.visible=!1,g.add(p)}await L();{let ie=Ve("farP"),ve=Ve("farN"),oe=Ve("farH"),[S,b]=ze.far,F=new Map,re=0;for(let X=0;X<ve.length;X++){let me=S+ie[re*2]/65535*b,I=S+ie[re*2+1]/65535*b,ue=Math.floor(me/700)*1e3+Math.floor(I/700);F.has(ue)||F.set(ue,[]),F.get(ue).push([X,re]),re+=ve[X]}let J=T(kM),ye=1,pe=()=>(ye=ye*16807%2147483647,ye/2147483647),Q=performance.now();for(let X of F.values()){let me=[],I=[],ue=[],ae=[],we=(bt,Jt,Hn,bn,Fi,qn,ct,An,ui)=>{me.push(bt,Jt,Hn),I.push(bn*127,Fi*127,qn*127,ct),ue.push(An*65535,ui*65535)},Ie=(bt,Jt,Hn,bn,Fi,qn,ct)=>{let An=Math.hypot(Jt[0]-bt[0],Jt[1]-bt[1]);if(An<.3)return;let ui=Math.max(1,Math.ceil(An/60)),Yt=(Jt[1]-bt[1])/An,Pt=-(Jt[0]-bt[0])/An,st=qn%4,nn=qn>>2;for(let ln=0;ln<ui;ln++)for(let _n=Hn;_n<bn;_n+=63){let Gi=ln/ui,fi=(ln+1)/ui,Jn=Math.min(bn,_n+63),yn=me.length/3,di=ct*(1-Math.min(1,An/ui/64)),pi=Math.min(.996,di+An/ui/64),os=_n===0?.002:.08,w=Math.min(.996,os+(Jn-_n)/64),H=(st+Math.max(.004,di))/4,le=(st+pi)/4,se=te=>(nn+1-te)/4;for(let[te,We,rt,Ee]of[[Gi,_n,H,os],[fi,_n,le,os],[fi,Jn,le,w],[Gi,Jn,H,w]])we(bt[0]+(Jt[0]-bt[0])*te,bt[1]+(Jt[1]-bt[1])*te,We,Yt,Pt,0,qn+1,rt,se(Ee));ae.push(yn,yn+1,yn+2,yn,yn+2,yn+3)}},Pe=1e9,Ge=-1e9,mt=1e9,Re=-1e9;for(let[bt,Jt]of X){let Hn=ve[bt],bn=oe[bt]/100,Fi=[],qn=0,ct=0,An=0;for(let Pt=0;Pt<Hn;Pt++){let st=S+ie[(Jt+Pt)*2]/65535*b,nn=S+ie[(Jt+Pt)*2+1]/65535*b;Fi.push([st,nn]),qn+=st/Hn,ct+=nn/Hn}ye=bt*7919+13,pe(),pe();let ui=Math.floor(pe()*16);for(let Pt=0;Pt<Hn;Pt++){let st=Fi[Pt],nn=Fi[(Pt+1)%Hn];An+=(st[0]*nn[1]-nn[0]*st[1])/2,Ie(st,nn,0,bn,bn,ui,pe())}Pe=Math.min(Pe,qn),Ge=Math.max(Ge,qn),mt=Math.min(mt,ct),Re=Math.max(Re,ct);let Yt=me.length/3;for(let Pt of Fi)we(Pt[0],Pt[1],bn,0,0,1,0,0,0);for(let Pt of Hn===4?[[0,1,2],[0,2,3]]:$a.triangulateShape(Fi.map(st=>new et(...st)),[]))ae.push(...Pt.map(st=>st+Yt));if(bn>48){let Pt=bn+1.2,st=me.length/3,nn=.8;for(let[ln,_n,Gi]of[[-nn,-nn,0],[nn,-nn,0],[nn,nn,0],[-nn,nn,0],[0,0,1.3]])we(qn+ln,ct+_n,Pt+Gi,0,0,1,17,0,0);ae.push(st,st+1,st+4,st+1,st+2,st+4,st+2,st+3,st+4,st+3,st,st+4)}if(An>70)for(let Pt=0;Pt<Math.min(5,1+Math.floor(An/200));Pt++){let st=Fi[Math.floor(pe()*Hn)],nn=.2+pe()*.4,ln=qn+(st[0]-qn)*nn,_n=ct+(st[1]-ct)*nn,Gi=1+pe()*2.2,fi=1+pe()*1.5,Jn=bn+1+pe()*2.2,yn=[[ln-Gi,_n-fi],[ln+Gi,_n-fi],[ln+Gi,_n+fi],[ln-Gi,_n+fi]],di=me.length/3;yn.forEach(pi=>we(pi[0],pi[1],Jn,0,0,1,0,0,0)),ae.push(di,di+1,di+2,di,di+2,di+3),yn.forEach((pi,os)=>{let w=yn[(os+1)%4],H=Math.hypot(w[0]-pi[0],w[1]-pi[1]),le=(w[1]-pi[1])/H,se=-(w[0]-pi[0])/H,te=me.length/3;we(...pi,bn,le,se,0,0,0,0),we(...w,bn,le,se,0,0,0,0),we(...w,Jn,le,se,0,0,0,0),we(...pi,Jn,le,se,0,0,0,0),ae.push(te,te+1,te+2,te,te+2,te+3)})}}let qe=new Zt;qe.setAttribute("position",new Ot(new Float32Array(me),3)),qe.setAttribute("nrm",new Ot(new Int8Array(I),4,!0)),qe.setAttribute("uv",new Ot(new Uint16Array(ue),2,!0)),qe.setIndex(new Ot(new Uint32Array(ae),1));let ot=new dt(qe,J[0]);ot.frustumCulled=!1,ot.visible=!1,ot.matrixAutoUpdate=!1,g.add(ot);let ke=(Pe+Ge)/2,It=(mt+Re)/2;m.push({m:ot,mats:J,c:[ke,It,20],r:Math.hypot(Ge-Pe,Re-mt)/2+70}),performance.now()-Q>24&&(await L(),Q=performance.now())}}_=!0}let $=Ce=>{let[Fe,ze,He]=[205,47,108],Be=document.createElement("canvas");Be.width=Ce.width,Be.height=Ce.height;let Ve=Be.getContext("2d",{willReadFrequently:!0});Ve.drawImage(Ce,0,0);let ut=Ve.getImageData(0,0,Be.width,Be.height).data,U=new Uint8Array(Fe*ze*He*4);for(let pt=0;pt<He;pt++){let ne=Math.floor(pt/9),Z=pt%9;for(let ie=0;ie<ze;ie++){let ve=((ne*ze+ie)*Be.width+Z*Fe)*4;U.set(ut.subarray(ve,ve+Fe*4),(pt*ze+ie)*Fe*4)}}let xt=new Ga(U,Fe,ze,He);xt.minFilter=xt.magFilter=gn,xt.wrapS=xt.wrapT=xt.wrapR=Ui,xt.unpackAlignment=1,xt.needsUpdate=!0,c.lg.value=xt,i.initTexture(xt)},W=()=>new et,he={t:a(null),d:a(W())},P="vec3 un(vec3 c){return mix(c,.6-.4*log(max(1.-(c-.6)/.4,.0012)),step(.6,c));}",K=u(`precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;${P}void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(max(un(texture(t,u+d*vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)).rgb)-.9,0.),4.);o=vec4(c*.25,1.);}`,he),ee=u("precision highp float;uniform sampler2D t;uniform vec2 d;in vec2 v;out vec4 o;void main(){vec2 u=v*.5+.5;vec3 c=texture(t,u).rgb*.1964826;c+=(texture(t,u+d*1.4117647).rgb+texture(t,u-d*1.4117647).rgb)*.2969069;c+=(texture(t,u+d*3.2941176).rgb+texture(t,u-d*3.2941176).rgb)*.0944704;c+=(texture(t,u+d*5.1764706).rgb+texture(t,u-d*5.1764706).rgb)*.0103814;o=vec4(c,1.);}",he),be={t:a(N.texture),b0:a(C[0].texture),b1:a(C[2].texture),bk:a(0),fade:a(1),hero:a(o),hk:a(0),hs:a(new Wt(1,1,0,0)),hd:a(0),as:a(1)},Ue=u(`precision highp float;uniform sampler2D t,b0,b1,hero;uniform float bk,fade,hk,hd,as;uniform vec4 hs;in vec2 v;out vec4 o;${P}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){vec2 u=v*.5+.5;vec3 c=vec3(0.);if(fade>0.){c=texture(t,u).rgb;if(bk>0.){vec3 x=un(c)+(texture(b0,u).rgb*.20+texture(b1,u).rgb*.12)*bk;c=mix(x,.6+.4*(1.-exp(-(x-.6)/.4)),step(.6,x));}float g=length(v*vec2(.5,.4));c*=1.-.30*smoothstep(.3,.8,g)*bk;c*=fade;}
      vec3 e=pow(c,vec3(1./2.2));
      if(hk>0.){vec2 q=vec2(u.x,1.-u.y);vec3 a=texture(hero,clamp((q-.5)*hs.xy+.5+hs.zw,0.,1.)).rgb;float y=dot(a,vec3(.3,.55,.15));vec3 n=pow(a,vec3(1.+1.5*hd))*mix(vec3(1.),vec3(.40,.52,.86),hd)*(1.-.45*hd);float th=(1.-hk)*1.35,m=smoothstep(th-.35,th,y);e=e*(1.-m)+n*m;}
      o=vec4(e+(h(gl_FragCoord.xy)-.5)/255.,1.);}`,be),G=8,de=8,Y=.35,ce=1,q=Ce=>{Y=[.35,.5,.8,1,1.2][Ce]||1.2,ce=Ce>1?1.5:1,Ce>2&&(N.samples=2)},_e=(Ce,Fe,ze)=>{G=Math.max(8,Ce),de=Math.max(8,Fe),M=ze<1,be.as.value=ze,N.setSize(G,de),k.setSize(Math.ceil(G/2/ce),Math.ceil(de/2/ce)),C[0].setSize(G>>2,de>>2),C[1].setSize(G>>2,de>>2),C[2].setSize(G>>4,de>>4),C[3].setSize(G>>4,de>>4)},Se=(Ce,Fe,ze,He,Be)=>{he.t.value=ze,he.d.value.set(He,Be),i.setRenderTarget(Fe),i.render(Ce,s)},Ae=(Ce,Fe,ze,He,Be)=>{let Ve=Ce[3]*ss,ut=Ce[4]*ss,U=Math.cos(Ve),xt=Math.sin(Ve),pt=Math.cos(ut),ne=Math.sin(ut),Z=[U*pt,U*ne,xt],ie=[ne,-pt,0],ve=[-xt*pt,-xt*ne,U];c.cp.value.set(Ce[0],Ce[1],Ce[2]),c.cf.value.set(...Z),c.cr.value.set(...ie),c.cu.value.set(...ve),c.tn.value.set(Fe,ze),c.ch.value=Ce[2],c.vp.value.set(ie[0]/Fe,ie[1]/Fe,ie[2]/Fe,0,ve[0]/ze,ve[1]/ze,ve[2]/ze,0,(Be+He)/(Be-He)*Z[0],(Be+He)/(Be-He)*Z[1],(Be+He)/(Be-He)*Z[2],-2*Be*He/(Be-He),Z[0],Z[1],Z[2],0)},Oe=(Ce,Fe)=>Ce[0]*Fe[0]+Ce[1]*Fe[1]+Ce[2]*Fe[2],De=(Ce,Fe,ze,He,Be)=>{let Ve=Ce[2]<1700,ut=[c.cf.value.toArray(),c.cr.value.toArray(),c.cu.value.toArray()],U=Math.hypot(1,Fe),xt=Math.hypot(1,ze),pt=(ie,ve)=>{let oe=[ie[0]-Ce[0],ie[1]-Ce[1],ie[2]-(Be?.26-Ce[2]:Ce[2])],S=Oe(oe,ut[0]);return S>-ve&&Math.abs(Oe(oe,ut[1]))<S*Fe+ve*U&&Math.abs(Oe(oe,ut[2]))<Math.max(S,0)*ze*(Be?1.6:1)+ve*xt*1.4},ne=0;v.forEach(ie=>{let ve=Math.hypot(Math.max(ie.x0-Ce[0],Ce[0]-ie.x1,0),Math.max(Math.abs(Ce[1])-60,0),Math.max(0,Ce[2]-25)),oe=_&&Ve&&ve<(ie.max||1700)&&ie.x1>Ce[0]-1;if(oe&&ie.r){let S=Math.max(Y*Math.max(ve,1)*He,Be?.35:0),b=0,F=ie.r.length;for(;b<F;){let re=b+F>>1;ie.r[re]>=S?b=re+1:F=re}ie.m.geometry.instanceCount=b,oe=b>0}ie.m.visible=oe,ie.m.material=ie.mats[Be?1:0],oe&&ne++});let Z=c.rise.value>.002;return m.forEach(ie=>{let ve=_&&Z&&pt(ie.c,ie.r)&&(!Be||ie.c[0]<1500);ie.m.visible=ve,ie.m.material=ie.mats[Be?1:0]}),p&&(p.visible=!Be&&_&&Ce[2]<3e3),ne},Ne=!1,ht=()=>{let Ce=new Qn(1500,1e3,{type:A,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Fe=[...cu,Gc,Lr];Ae(Fe,Bc,zc,.5,9e3),c.mode.value=2,c.pxa.value=2*zc/1e3,c.rise.value=1,De(Fe,Bc,zc,0,!1);let ze=i.getClearColor(new at),He=i.getClearAlpha();i.setRenderTarget(Ce),i.setClearColor(new at(4e3,4e3,4e3),1),i.clear(),i.render(g,s),i.setClearColor(ze,He),i.setRenderTarget(null),c.mode.value=0,c.dp.value=Ce.texture,c.od.value=x?1:0,Ne=!0},je={U:c,out:be,get way(){return M?R:y},get have(){return _},build:j,lightGrid:$,size:_e,level:q,F_:Hc,near:!1,set:(Ce,Fe)=>{c[Ce].value=Fe},unzip:async Ce=>{if(typeof DecompressionStream<"u")try{return new Uint8Array(await new Response(Ce.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch{}return Zg(new Uint8Array(await Ce.arrayBuffer()))},draw(Ce,Fe,ze,He){let Be=je.way,Ve=Be.f(Ce),ut=Be.at(Ce),U=ut[2],xt=M?.5:16/9,pt=M?Qg:Qg*1.5/xt,ne=pt*xt,Z=ne*Math.min(1,Fe/xt),ie=pt*Math.min(1,xt/Fe),ve=Math.min(Bc/Z,zc/ie)**ar(38,Hc,Ve),oe=Z*ve,S=ie*ve,b=Ce<=Be.L1+1e-6;je.f=Ve,je.pos=ut,c.rise.value=ar(Math.log(3300),Math.log(1500),Math.log(U)),_&&!Ne&&c.lg.value&&ht(),c.pm.value=b?1:.999*ar(56,79,Ve),c.pg.value=b?1:.999*ar(66,82,Ve),c.pe.value=1e-4+.06*(1-ar(74,Hc,Ve)),c.pl.value=Math.max(0,Math.log2(He/Bc*oe/G)),c.time.value=ze,c.pxa.value=2*S/de;let F=Math.max(.35,U*(U>60?.08:.05)),re=14e3+4*U;Ae(ut,oe,S,F,re),_&&U<200&&Ve<82&&(c.pxa.value=4*S/de,De(ut,oe,S,c.pxa.value,!0),i.setRenderTarget(k),i.clear(),i.render(f,s),i.render(g,s),c.pxa.value=2*S/de),c.res.value.set(G,de),De(ut,oe,S,c.pxa.value,!1),i.setRenderTarget(N),i.clear(),i.render(d,s),b||i.render(g,s);let ye=(1-ar(58,80,Ve))*ar(9e3,1500,U);be.bk.value=ye,ye>0&&(Se(K,C[0],N.texture,1/G,1/de),Se(ee,C[1],C[0].texture,4/G,0),Se(ee,C[0],C[1].texture,0,4/de),Se(ee,C[3],C[0].texture,14/G,0),Se(ee,C[2],C[3].texture,0,14/de),Se(ee,C[3],C[2].texture,24/G,0),Se(ee,C[2],C[3].texture,0,24/de)),i.setRenderTarget(null),i.render(Ue,s)},show:()=>{i.setRenderTarget(null),i.render(Ue,s)}};return je}var Vc=new O;function rs(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Vc.copy(e),Vc[n]=0,Vc.normalize();let l=.5*a/(a+o),h=1-Vc.angleTo(i)/c;return Math.sign(Vc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var lu=class i extends Wn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new O,m=.5/a;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[_+0]=rs(v,l,"z","y",r,n),f[_+1]=1-rs(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-rs(v,l,"z","y",r,n),f[_+1]=1-rs(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-rs(v,l,"x","z",r,e),f[_+1]=rs(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-rs(v,l,"x","z",r,e),f[_+1]=1-rs(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-rs(v,l,"x","y",r,e),f[_+1]=1-rs(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=rs(v,l,"x","y",r,e),f[_+1]=1-rs(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hu=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Vd=(i,e,t)=>i+(e-i)*t,a0=(i,e,t)=>{let n=hu((t-i)/(e-i));return n*n*(3-2*n)},hi=3,Dr=2.3,Ns=2.25,fa=1.5,cr=.5,lr=-.6,HM=.42,$n=56,da=10,mo=.2,Wd=i=>{let e=hu(1-i/HM);return .95*e*e},Wc=0,c0=0;for(let i=0;i<400;i++){let e=Wd((i+.5)/400*hi);Wc+=(1-Math.cos(e))*hi/400,c0+=Math.sin(e)*hi/400}var o0=mo-c0;function l0(i,e){let t=new oi,n=new Rn(30,1,.05,60),s=Y=>({value:Y});i.shadowMap.enabled=!0,i.shadowMap.type=ea,t.background=new at(328708);let r=new Qr(16769725,560,0,.52,.95,2);r.position.set(-5.6,6.2,10.5),r.target.position.set(-.3,-.1,0),r.castShadow=!0,r.shadow.mapSize.set(e.phone?1024:2048,e.phone?1024:2048),r.shadow.radius=e.phone?5:8,r.shadow.bias=-6e-4,r.shadow.normalBias=.012,r.shadow.camera.near=6,r.shadow.camera.far=22,t.add(r,r.target),t.add(new pc(13621503,5455916,.62)),t.environment=e.env||null,t.environmentIntensity=.16,e.desk.wrapS=e.desk.wrapT=Qi,e.grain.wrapS=e.grain.wrapT=Pi;let a=new Bi({color:16777215,roughness:.5,map:e.desk});a.onBeforeCompile=Y=>{Y.uniforms.grain=s(e.grain),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=position.xy;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vD;uniform sampler2D grain;`).replace("#include <map_fragment>",`vec3 tx=texture2D(map,vD/vec2(7.2,4.8)+vec2(.46,.30)).rgb;float g=texture2D(grain,vD*vec2(.35,2.6)).z;tx*=.86+.28*g;
      vec2 b=abs(vD-vec2(0.,-.02))-vec2(3.13,1.26);float d=length(max(b,0.))+min(max(b.x,b.y),0.);float ao=mix(.28,1.,smoothstep(-.06,.42,d))*mix(.80,1.,smoothstep(0.,1.6,d));diffuseColor.rgb=pow(tx,vec3(1.08))*vec3(.92,.86,.82)*ao;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=.40+.35*(1.-smoothstep(.02,.25,tx.r));")};let o=new dt(new un(34,26),a);o.receiveShadow=!0,t.add(o);let c=new Bi({color:new at(.03,.019,.014),roughness:.55,bumpMap:e.grain,bumpScale:1.2}),l=new dt(new lu(hi*2+.22,Dr+.2,.055,3,.027),c);l.position.z=.03,l.castShadow=l.receiveShadow=!0,t.add(l);let h=(()=>{let Y=document.createElement("canvas");Y.width=8,Y.height=128;let ce=Y.getContext("2d");for(let _e=0;_e<128;_e++){let Se=_e%6<1?118:196+_e*37%23;ce.fillStyle=`rgb(${Se},${Se*.95|0},${Se*.86|0})`,ce.fillRect(0,_e,8,1)}let q=new vs(Y);return q.colorSpace=cn,q.wrapS=q.wrapT=Pi,q.anisotropy=e.ani,q})(),u=new Bi({map:h,roughness:.9}),d=[];{let Y=0,ce=o0;for(let q=0;q<=$n;q++){d.push([Y,ce]);let _e=Wd((q+.5)/$n*hi);Y+=Math.cos(_e)*hi/$n,ce+=Math.sin(_e)*hi/$n}}for(let Y of[1,-1]){let ce=[],q=[],_e=(Fe,ze,He,Be)=>{for(let Ve of Y>0?[Fe,ze,He,Fe,He,Be]:[Fe,He,ze,Fe,Be,He])ce.push(Ve[0]*Y,Ve[1],Ve[2]),q.push(Ve[3]||0,Ve[2]*5.2)},Ae=-Dr/2,Oe=Dr/2,De=.05;for(let Fe=0;Fe<$n;Fe++){let[ze,He]=d[Fe],[Be,Ve]=d[Fe+1],ut=He-.006,U=Ve-.006;_e([ze,Ae-De*.6,.055],[Be,Ae-De*.6,.055],[Be,Ae,U],[ze,Ae,ut]),_e([Be,Oe+De*.6,.055],[ze,Oe+De*.6,.055],[ze,Oe,ut],[Be,Oe,U])}let[Ne,ht]=d[$n];_e([Ne+De,Ae-De*.6,.055],[Ne+De,Oe+De*.6,.055],[Ne,Oe,ht-.006],[Ne,Ae,ht-.006]);let je=new Zt;je.setAttribute("position",new Ft(ce,3)),je.setAttribute("uv",new Ft(q,2)),je.computeVertexNormals();let Ce=new dt(je,u);Ce.castShadow=Ce.receiveShadow=!0,t.add(Ce)}let f=(Y,ce)=>{let q=e.phone?300:400,_e=document.createElement("canvas");_e.width=hi*q,_e.height=Dr*q;let Se=_e.getContext("2d"),Ae=(ce?hi-cr-Ns:cr)*q,Oe=(Dr/2-lr)*q;Se.fillStyle="#efe9dc",Se.fillRect(0,0,_e.width,_e.height),Se.strokeStyle="rgba(60,48,36,.20)",Se.lineWidth=q*.004,Se.strokeRect(Ae-q*.012,Oe-fa*q-q*.012,Ns*q+q*.024,fa*q+q*.024),Se.fillStyle="#2b241c",Se.font=`400 ${q*.125}px "Cormorant Garamond",Georgia,serif`,Se.textBaseline="alphabetic",Se.fillText(Y.t,Ae,Oe+q*.185),Se.fillStyle="#74685a",Se.font=`400 ${q*.062}px Inter,Arial,sans-serif`,Se.fillText(`${Y.p}, ${Y.d.split(" ").slice(-1)[0]}`,Ae,Oe+q*.31);let De=new vs(_e);return De.colorSpace=cn,De.anisotropy=e.ani,De.flipY=!1,De},g=s(0),v=(Y,ce,q)=>{let _e={pht:s(e.photos[Y]),raw:s(0),thru:g},Se=new Bi({side:q,roughness:.8,map:f(e.notes[Y],ce)});return(Y===0||Y===3)&&(_e.thru=s(0)),Se.customProgramCacheKey=()=>"page"+ce,Se.onBeforeCompile=Ae=>{Object.assign(Ae.uniforms,_e),Ae.uniforms.grain=s(e.grain),Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 sy;varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=sy;`),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS;uniform sampler2D pht,grain;uniform float raw,thru;`).replace("#include <map_fragment>",`vec2 pq=vec2(${ce?`${hi.toFixed(1)}-vS.x`:"vS.x"},vS.y);diffuseColor.rgb=texture2D(map,vec2(pq.x/${hi.toFixed(1)},.5-pq.y/${Dr.toFixed(2)})).rgb*(.965+.07*texture2D(grain,pq*1.7).z);
          vec2 fq=(pq-vec2(${(ce?hi-cr-Ns:cr).toFixed(3)},${lr.toFixed(3)}))/vec2(${Ns.toFixed(3)},${fa.toFixed(3)});fq.y=1.-fq.y;vec2 fd=min(fq,1.-fq)/max(fwidth(fq),vec2(1e-6));float fi=clamp(min(fd.x,fd.y)+.5,0.,1.);vec3 ph=texture2D(pht,fq).rgb;diffuseColor.rgb=mix(diffuseColor.rgb,pow(ph,vec3(2.2)),fi);diffuseColor.rgb*=mix(.42,1.,smoothstep(0.,.46,vS.x));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.88,.46,fi);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.34,.25,.16)*thru;").replace("#include <dithering_fragment>","gl_FragColor.rgb=mix(gl_FragColor.rgb,ph,raw*fi);")},Se.userData.u=_e,Se},m=Y=>{let ce=($n+1)*(da+1),q=new Zt,_e=new Float32Array(ce*3),Se=new Float32Array(ce*2),Ae=[];for(let Ne=0;Ne<=da;Ne++)for(let ht=0;ht<=$n;ht++){let je=Ne*($n+1)+ht;Se[je*2]=ht/$n*hi,Se[je*2+1]=(Ne/da-.5)*Dr,ht<$n&&Ne<da&&Ae.push(je,je+1,je+$n+2,je,je+$n+2,je+$n+1)}q.setAttribute("position",new Ot(_e,3)),q.setAttribute("sy",new Ot(Se,2)),q.setAttribute("uv",new Ot(Se,2)),q.setIndex(Ae);let Oe=-1;return{g:q,bend:Ne=>{if(Ne===Oe)return;Oe=Ne;let ht=.3,je=.1;for(let Ce=0;Ce<=da;Ce++){let Fe=0,ze=o0+Y,He=1-Ce/da;for(let Be=0;Be<=$n;Be++){let Ve=(Ce*($n+1)+Be)*3;_e[Ve]=Fe,_e[Ve+1]=(Ce/da-.5)*Dr,_e[Ve+2]=ze;let ut=(Be+.5)/$n,U=hu(Ne*(1+ht+je)-ht*(1-ut)-je*(1-He)),xt=U*U*(3-2*U),pt=Wd(ut*hi),ne=Vd(pt,Math.PI-pt,xt);Fe+=Math.cos(ne)*hi/$n,ze+=Math.sin(ne)*hi/$n}}q.attributes.position.needsUpdate=!0,q.computeVertexNormals(),q.computeBoundingSphere()}}},p=(Y,ce)=>{let q=new dt(Y,ce);return q.castShadow=q.receiveShadow=!0,t.add(q),q},_=m(0),M=m(0),y=m(.0045);_.bend(0),M.bend(1),y.bend(0);let R=v(0,!0,Bn),T=v(1,!1,Kn),x=v(2,!0,Bn),A=v(3,!1,Kn);p(_.g,A),p(M.g,R),p(y.g,T),p(y.g,x).castShadow=!1;let z=null,N=(Y,ce,q)=>{let _e=new ci().setFromObject(Y),Se=_e.getCenter(new O),Ae=_e.getSize(new O),Oe=1.72/Ae.x,De=new en,Ne=new en;Ne.add(Y),Y.position.set(-Se.x,-_e.max.y,-Se.z),De.add(Ne),Ne.rotation.x=-Math.PI/2,De.scale.setScalar(Oe),z={h:De,iC:ce,uR:q},Y.traverse(ht=>{ht.isMesh&&(ht.castShadow=!ht.material.transparent,ht.receiveShadow=!1)}),t.add(De),$(k)},k=1.7,C={w:10,x:0,y:0,tilt:.5},B=2,L=30*Math.PI/180,j=hi/2,$=Y=>{k=Y;let ce=Y<1;B=Ns/1.1*Math.min(1,Y/1.5),C=ce?{w:Math.max(4.7,7.2*Y),x:.98,y:.42,tilt:.4}:{w:Math.max(9.2,5.9*Y),x:-1.42*hu((Y-1)/.6),y:-.62,tilt:.56},n.aspect=Y,z&&(z.h.position.set(...ce?[1.45,2.95,.02]:[-4.72,.92,.02]),z.h.rotation.z=ce?-.1:.24,z.h.updateMatrixWorld(!0))},W=cr+Ns/2-Wc,he=lr+fa/2,P=(Y,ce=mo)=>{let q=B*Math.exp(Y*Math.log(C.w/B)),_e=Math.max(0,(q-B)/(C.w-B))**1.7,Se=C.tilt*a0(.1,1,Y),Ae=Vd(W,C.x,_e),Oe=Vd(he,C.y,_e),De=q/(2*Math.tan(L/2)*k);n.fov=30,n.position.set(Ae,Oe-Math.sin(Se)*De,ce+Math.cos(Se)*De),n.up.set(0,1,0),n.lookAt(Ae,Oe,ce),n.near=Math.max(.02,De*.2),n.far=De+26,n.updateProjectionMatrix(),n.updateMatrixWorld()},K=0,ee=(Y,ce,q)=>{K=ce,y.bend(ce),P(Y,ce>.5?mo:mo+.0045);let _e=1-a0(0,.42,Y);if(T.userData.u.raw.value=ce<.5?_e:0,A.userData.u.raw.value=ce>.5?_e:0,g.value=4*ce*(1-ce),z&&(z.h.visible=q,q)){let Se=z.h.children[0].children[0];z.iC.value.copy(Se.matrixWorld).invert(),z.uR.value.setFromMatrix4(new _t().extractRotation(Se.matrixWorld))}i.render(t,n)},be=new O,Ue=(Y,ce,q,_e)=>(be.set(Y,ce,mo).project(n),[(be.x+1)/2*q,(1-be.y)/2*_e]),G=(Y,ce,q)=>{let _e=Y?-(cr+Ns-Wc):cr-Wc,Se=[[_e,lr],[_e+Ns,lr],[_e,lr+fa],[_e+Ns,lr+fa]].map(([ht,je])=>Ue(ht,je,ce,q)),Ae=Se.map(ht=>ht[0]),Oe=Se.map(ht=>ht[1]),De=Math.min(...Ae),Ne=Math.min(...Oe);return{x:De,y:Ne,w:Math.max(...Ae)-De,h:Math.max(...Oe)-Ne}},de=(Y,ce,q,_e)=>{be.set(Y,ce,.5).unproject(n).sub(n.position);let Se=(mo-n.position.z)/be.z,Ae=n.position.x+be.x*Se,Oe=n.position.y+be.y*Se,De=Math.abs(Ae)+Wc,Ne=Ae<0;return Se<0||De<cr||De>cr+Ns||Oe<lr||Oe>lr+fa||K>.02&&K<.98?null:{n:Ne?K>.5?2:0:K>.5?3:1,rect:()=>G(Ne,q,_e)}};return $(k),{sc:t,cam:n,draw:ee,size:$,hit:de,place:N,at:G,get zr(){return Math.log(C.w/B)}}}var as=[{n:"x100v",t:"Fujifilm X100V",s:"X100V",p:"Fixed 23mm f/2 lens, small enough to take everywhere.",f:"Taiwan/DSCF4224"},{n:"r6",t:"Canon EOS R6 Mark III",s:"EOS R6 Mark III",p:"Full frame, 32.5 megapixels. It took most of the Japan and Hong Kong trip.",f:"Japan/_U5A6285"},{n:"pocket3",t:"DJI Osmo Pocket 3",s:"Osmo Pocket 3",p:"A 1-inch sensor on a gimbal, for video on the move."},{n:"ef70300",t:"Canon EF 70-300mm f/4-5.6L IS USM",s:"EF 70-300mm L",p:"The long lens, for whatever is too far to walk to."},{n:"tamron",t:"Tamron SP 24-70mm f/2.8 Di VC USD G2",s:"Tamron 24-70mm G2",p:"Wide to portrait at f/2.8. It took most of the Japan and Hong Kong trip, on the R6.",f:"Hong Kong/_U5A9674"},{n:"duo",t:"iPhone Duo",s:"iPhone Duo",p:"For the pictures between the pictures.",f:"Hong Kong/IMG_4973"}],GM=8;function h0(i){let e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,new DataView(i).getUint32(0,!0)))),t=4+new DataView(i).getUint32(0,!0),n=(s,r,a)=>(t+r)%s.BYTES_PER_ELEMENT?new s(i.slice(t+r,t+r+a*s.BYTES_PER_ELEMENT)):new s(i,t+r,a);return e.items=e.items.map(s=>{let r=n(Int16Array,s.p,s.nv*4),a=new Float32Array(s.nv*3),o=[0,1,2].map(h=>(s.lo[h]+s.hi[h])/2),c=[0,1,2].map(h=>(s.hi[h]-s.lo[h])/65534);for(let h=0;h<s.nv;h++)for(let u=0;u<3;u++)a[h*3+u]=o[u]+r[h*4+u]*c[u];let l=new Zt;if(l.setAttribute("position",new Ot(a,3)),l.setAttribute("normal",new Ot(n(Int8Array,s.o,s.nv*4),4,!0)),l.setIndex(new Ot(s.nv>65535?n(Uint32Array,s.i,s.ni):n(Uint16Array,s.i,s.ni),1)),s.c!==void 0){let h=n(Uint8Array,s.c,s.nv*4),u=new Uint8Array(s.nv*4),d=new Float32Array(s.nv);for(let f=0;f<s.nv;f++)u.set([h[f*4],h[f*4+1],h[f*4+2],255],f*4),d[f]=h[f*4+3];l.setAttribute("lit",new Ot(u,4,!0)),l.setAttribute("mi",new Ot(d,1))}if(s.u!==void 0){let h=n(Float32Array,s.u,s.nv*5),u=new Float32Array(s.nv*2),d=new Float32Array(s.nv*3);for(let f=0;f<s.nv;f++)u.set([h[f*5],h[f*5+1]],f*2),d.set([h[f*5+2],h[f*5+3],h[f*5+4]],f*3);l.setAttribute("wood",new Ot(u,2)),l.setAttribute("lm",new Ot(d,3))}return l.computeBoundingBox(),l.computeBoundingSphere(),{n:s.n,g:l}}),e}function VM(i){let e=new oi,t=(r,a,o,c,l,h,u,d)=>{let f=new dt(new Wn(r,a,o),new Nn({color:new at(...u).multiplyScalar(d)}));f.position.set(c,l,h),e.add(f)};e.background=new at(.012,.012,.014),t(6,.1,.22,0,1.5,1,[1,.74,.48],17),t(6,.5,.1,0,2.3,2.6,[1,.8,.58],1.6),t(3.2,2,.1,4.2,.6,3.4,[.72,.84,1],2.2),t(1,2.4,.1,-4.4,.3,2,[1,.86,.7],.9),t(12,.1,12,0,-2.2,0,[.5,.36,.24],.1);let n=new Ir(i),s=n.fromScene(e,.012).texture;return n.dispose(),s}function u0(i,e,t){let n=v=>({value:v}),s=new en,r=VM(i),a=e.mats.length,o=new Float32Array(a*8);e.mats.forEach((v,m)=>{o.set([...v.c,v.r],m*4),o.set([v.m,v.b,v.k,0],(a+m)*4)});let c=new Ts(o,a,2,Hi,Li);c.needsUpdate=!0,t.grain.wrapS=t.grain.wrapT=Pi;let l=(v,m=0)=>{let p=new Bi({envMap:r,envMapIntensity:1});return p.userData.hv=v,p.customProgramCacheKey=()=>"gear",p.onBeforeCompile=_=>{Object.assign(_.uniforms,{mt:n(c),grain:n(t.grain),hv:v,mn:n(m)}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 lit;attribute float mi;varying vec3 vLt,vO,vNo;flat varying float vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLt=lit.rgb;vM=mi;vO=position;vNo=normal;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLt,vO,vNo;flat varying float vM;uniform sampler2D mt,grain;uniform float hv,mn;vec4 A_,B_;vec3 li_;`).replace("#include <map_fragment>",`A_=texelFetch(mt,ivec2(int(vM+.5),0),0);B_=texelFetch(mt,ivec2(int(vM+.5),1),0);li_=max(vLt*vLt*${GM.toFixed(1)},mn*vec3(1.,.86,.70));diffuseColor.rgb=A_.rgb;if(B_.z>1.5&&B_.z<2.5)diffuseColor.rgb*=.55+.9*smoothstep(-.5,.5,sin(vO.y*700.));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=A_.a;").replace("#include <metalnessmap_fragment>","float metalnessFactor=B_.x;").replace("#include <normal_fragment_maps>","if(abs(B_.y)>.001){vec3 a=abs(vNo);vec2 q=a.z>a.x&&a.z>a.y?vO.xy:a.x>a.y?vO.zy:vO.xz;float le=step(B_.y,0.);vec3 g=texture2D(grain,q*mix(9.,5.2,le)).xyz-.5;vec2 e=le>.5?g.xy:vec2(g.z,-g.z);vec3 T=normalize(dFdx(vViewPosition)),B=cross(normal,T);normal=normalize(normal+(T*e.x+B*e.y)*abs(B_.y)*mix(3.,5.,le));}").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
irradiance=vec3(0.);iblIrradiance=vec3(0.);float oc_=clamp(dot(li_,vec3(.33))*1.5+.05,0.,1.);if(B_.z>.5&&B_.z<1.5){float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.5);radiance*=mix(vec3(.9,.55,1.25),vec3(.5,1.2,.8),f)*1.3;oc_=max(oc_,.5);}radiance*=oc_;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=li_*diffuseColor.rgb*(1.-.85*B_.x)*(1.+.22*hv);")},p},h={};for(let v of e.items)if(v.n!=="shelf"){let m=new dt(v.g,l(n(0)));m.name=v.n,h[v.n]=m,s.add(m)}t.desk.wrapS=t.desk.wrapT=Qi;let u=e.items.find(v=>v.n==="shelf"),d=new dt(u.g,new Kt({uniforms:{map:n(t.desk),lm:n(t.light)},vertexShader:"attribute vec2 wood;attribute vec3 lm;varying vec2 u;varying vec3 l;void main(){u=wood;l=lm;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map,lm;varying vec2 u;varying vec3 l;void main(){vec3 v=texture2D(lm,l.xy).rgb;vec3 c=texture2D(map,u*vec2(.6,.9)).rgb*vec3(1.25,1.2,1.15)*v*v*v*8.;if(l.z>.5)c=vec3(2.6,1.95,1.2);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.name="shelf",s.add(d);{let{a:v,b:m}=e.screen,p=Math.hypot(m[0]-v[0],m[2]-v[2]),_=m[1]-v[1],M=new dt(new un(p*.97,_*.985),new Kt({uniforms:{map:n(t.screen),k:n(p*.97/(_*.985))},vertexShader:"varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",toneMapped:!1,fragmentShader:`uniform sampler2D map;uniform float k;varying vec2 v;void main(){vec2 u=v;vec2 z=vec2(textureSize(map,0));float a=z.x/z.y;u=a>k?vec2(.5+(v.x-.5)*k/a,v.y):vec2(v.x,.5+(v.y-.5)*a/k);vec2 d=abs(v-.5)*vec2(k,1.);float r=.045,e=length(max(d-vec2(k*.5-r,.5-r),0.))-r;if(e>0.)discard;gl_FragColor=vec4(texture2D(map,u).rgb*.82,1.);
#include <colorspace_fragment>
}`}));M.position.set((v[0]+m[0])/2,(v[1]+m[1])/2,(v[2]+m[2])/2),M.rotation.y=Math.atan2(v[2]-m[2],m[0]-v[0]),M.translateZ(.0022),s.add(M)}let f=new en;{s.add(f);let v=document.createElement("canvas"),m=1024;v.width=m*2,v.height=384;let p=v.getContext("2d");p.clearRect(0,0,v.width,v.height),p.fillStyle="#EBDCC2",p.textAlign="center",p.textBaseline="middle",p.font="500 76px Inter,Arial,sans-serif",as.forEach((R,T)=>p.fillText(R.s,m*(T%2)+m/2,128*(T>>1)+66));let _=new vs(v);_.colorSpace=cn,_.anisotropy=t.ani;let M=new Nn({map:_,transparent:!0,depthWrite:!1,color:new at(.62,.62,.62)}),y=[-.9,-.02,.88];as.forEach((R,T)=>{let x=new un(.6,.075),A=x.attributes.uv,z=T%2/2,N=1-((T>>1)+1)/3;for(let C=0;C<4;C++)A.setXY(C,z+A.getX(C)/2,N+A.getY(C)/3);let k=new dt(x,M);k.position.set(y[T%3],T<3?-.0225:-.9415,.4835),f.add(k)})}let g=Object.fromEntries(Object.entries(h).map(([v,m])=>{let p=m.geometry.boundingBox;return[v,{c:p.getCenter(new O),s:p.getSize(new O)}]}));return{G:s,plates:f,items:h,wood:d,centre:g,env:r,mat:l}}var qd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hr=(i,e,t)=>i+(e-i)*t,Ei=i=>({value:i}),uu=i=>i*i*i*(i*(i*6-15)+10),go=(i,e,t)=>qd((i-e)/(t-e)),vo=["Japan/DSC_0516","Japan/_U5A6288","Japan/IMG_2564","China/IMG_8661","Japan/IMG_0544 2","Taiwan/IMG_4289","Japan/IMG_8970","China/IMG_3244","Japan/IMG_2341","Japan/IMG_5804 3"],xo=[[-.17457,0,-.06788,0,-.17458,-.15927],[-.17457,0,-.069,0,-.17458,-.45678],[-.17457,0,-.05674,0,-.17458,.1501]],bo=-4.715,pa=[-3.49,-4.055,-4.62],Jd=.8675,_o=Jd+.03,f0=[-4.73,.8915,-2.8],WM=[-4.875,1.56,-3.955],Xd=`const vec3 RED=vec3(1.,.022,.009)*.62; const vec3 RL=vec3(${WM.map(i=>i.toFixed(3)).join()});`,d0=`uniform float t; uniform vec3 am;
  // slow rocking, and small rings of a sheet that just went in
  float wv(vec2 p,float a){ return a*(sin(p.y*17.+t*2.1)*.55+sin(p.x*23.-p.y*9.+t*2.9)*.30+sin(p.x*41.+p.y*31.-t*4.3)*.12+sin(p.y*57.-p.x*22.+t*5.6)*.07); }
  vec2 gr(vec2 p,float a){ float e=.004; return vec2(wv(p+vec2(e,0.),a)-wv(p-vec2(e,0.),a),wv(p+vec2(0.,e),a)-wv(p-vec2(0.,e),a))/(2.*e); }`;function p0(i,e,t,n){let{scene:s,ready:r,src:a,image:o,tex:c,note:l,title:h,calm:u}=i,{U:d,parts:f}=r,g=(ne,Z,ie)=>new O(ne,Z,ie),v={LQ:Ei(t),LR:Ei(n),wh:Ei(0),t:Ei(0),am:Ei(g(0,0,0)),wood:Ei(f.desk.material.uniforms.map.value)},m={...d,...v},p=`${r.common} ${Xd} uniform sampler2D LQ,LR,wood; uniform float wh; vec3 lightAt(vec2 l){ vec3 q=dec(texture2D(LQ,l).rgb); float r=texture2D(LR,l).r; return q*(1.9*dm+wh*vec3(1.42,1.35,1.24))+RED*rd*(r*r*r*8.+.03); }
    vec3 shine(vec3 P,vec3 N,vec3 V,float k){ vec3 Q=reflect(V,N),D=normalize(RL-P); float s=max(dot(Q,D),0.); return RED*rd*(pow(s,k)*k*.045+pow(s,6.)*.30)+(vec3(.75,.80,.95)*dm*.16+vec3(1.,.93,.84)*wh*.55)*smoothstep(.35,1.,Q.y); }`,_=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,M=new Kt({uniforms:m,vertexShader:"attribute vec4 color; attribute vec2 uv1; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vC=color; vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${p} varying vec3 vP,vN; varying vec4 vC; varying vec2 vU,vL; void main(){ float k=floor(vC.a*5.+.5); if(k>4.5){ gl_FragColor=vec4(mix(vec3(.07,.008,.006),vec3(9.,.42,.14),rd),1.);${_}return; }
      vec3 al=vC.rgb, L=lightAt(vL), N=normalize(vN), V=normalize(vP-cameraPosition); if(k>3.5) al=texture2D(wood,vU).rgb*vec3(2.5,2.2,1.95);
      float f=pow(1.-clamp(-dot(V,N),0.,1.),5.), oc=clamp(dot(L,vec3(.5))*1.4,0.,1.); vec3 c;
      if(k>2.5) c=al*(L*.30+shine(vP,N,V,60.)*1.6*(.35+oc)); else { float gl=k>3.5?.45:k<.5?0.:k<1.5?.35:1.; c=al*L+shine(vP,N,V,k>1.5&&k<2.5?140.:18.)*(.04+.5*f)*gl*(.2+oc); }
      gl_FragColor=vec4(c,1.);${_}}`}),y=new Kt({uniforms:m,transparent:!0,depthWrite:!1,blending:bc,blendSrc:sa,blendDst:yc,blendSrcAlpha:_c,blendDstAlpha:sa,vertexShader:"attribute vec2 uv1; varying vec2 vL; varying vec3 vP; void main(){ vL=uv1; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${p} varying vec2 vL; varying vec3 vP; void main(){ float q=texture2D(LQ,vL).g,r=texture2D(LR,vL).r; float al=vP.y<.02?.045:.055; vec2 e=smoothstep(vec2(0.),vec2(.5),vec2(vP.z+6.6,-1.2-vP.z)); float ed=e.x*e.y*(vP.y<.02?smoothstep(-2.4,-3.0,vP.x):1.-smoothstep(2.9,3.4,vP.y)); gl_FragColor=vec4(RED*rd*r*r*r*8.*al*ed,1.);${_} gl_FragColor.a=mix(1.,min(1.,q*1.04),ed); }`});e.scene.updateMatrixWorld(!0),e.scene.traverse(ne=>{if(!ne.isMesh)return;let Z=ne.material.name==="spill";ne.material=Z?y:M,Z&&(ne.renderOrder=1)}),s.add(e.scene);let R=new Kt({uniforms:m,transparent:!0,depthWrite:!1,blending:bc,blendSrc:sa,blendDst:Mc,blendSrcAlpha:_c,blendDstAlpha:sa,vertexShader:"varying vec3 vP; varying vec2 vU; void main(){ vU=(uv-.5)*vec2(.490,.378); vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${p} ${d0} varying vec3 vP; varying vec2 vU; void main(){ vec2 q=abs(vU)-vec2(.245,.189)+.037; float d=length(max(q,0.))-.037; if(d>0.) discard; float i=vP.z>-3.77?am.x:vP.z>-4.34?am.y:am.z; vec2 G=gr(vP.xz,i); float me=smoothstep(-.008,0.,d); vec3 N=normalize(vec3(-G.x-me*.0,1.,-G.y)),V=normalize(vP-cameraPosition); float f=.03+.97*pow(1.-clamp(-dot(V,N),0.,1.),5.);
      vec3 Q=reflect(V,N),D=normalize(RL-vP); float s=max(dot(Q,D),0.); vec3 c=RED*rd*(pow(s,700.)*8.+pow(s,60.)*.8)*(.35+f*3.)+(vec3(.70,.78,.95)*dm*.5+vec3(1.,.94,.86)*wh*1.1)*f*(.35+.65*smoothstep(.0,.9,Q.y))+(RED*rd*.05+vec3(.8,.85,.9)*wh*.10+dm*.02)*me; gl_FragColor=vec4(c,1.);${_} gl_FragColor.a=.05+.10*f; }`});for(let ne of pa){let Z=new dt(new un(.49,.378),R);Z.matrixAutoUpdate=!1,Z.matrix.makeBasis(g(0,0,-1),g(-1,0,0),g(0,1,0)).setPosition(bo,_o,ne),Z.renderOrder=4,s.add(Z),Z.updateMatrixWorld(!0)}let T=.392,x=.272,A=new un(T,x,32,22),z=new _t().makeBasis(g(0,0,-1),g(-1,0,0),g(0,1,0)),N=(()=>{let ne=document.createElement("canvas");ne.width=ne.height=1;let Z=ne.getContext("2d");return Z.fillStyle="#fff",Z.fillRect(0,0,1,1),c(ne)})(),k=()=>{let ne={...m,map:Ei(N),dv:Ei(0),cu:Ei(new Wt),la:Ei(g(...xo[0].slice(0,3))),lb:Ei(g(...xo[0].slice(3))),ce:Ei(g(bo,pa[0],1)),un:Ei(0),sd:Ei(Math.random()*40)},Z=new dt(A,new Kt({uniforms:ne,side:xn,vertexShader:"uniform vec4 cu; varying vec3 vP,vN; varying vec2 vU; vec3 bend(vec2 p){ return vec3(p, cu.x*p.x*p.x+cu.y*p.y*p.y+cu.z*p.x*p.y+cu.w*p.y*p.y*p.y*4.); } void main(){ vec3 p=bend(position.xy),a=bend(position.xy+vec2(.002,0.))-p,b=bend(position.xy+vec2(0.,.002))-p; vU=position.xy; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*cross(a,b)); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${p} ${d0} uniform sampler2D map; uniform float dv,un,sd; uniform vec3 la,lb,ce; varying vec3 vP,vN; varying vec2 vU;
      float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7))+sd)*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y); }
      void main(){ float i=vP.z>-3.77?am.x:vP.z>-4.34?am.y:am.z; float wetK=un*smoothstep(${(_o+.001).toFixed(4)},${(_o-.001).toFixed(4)},vP.y); vec2 G=gr(vP.xz,i)*wetK, p=vU+vec2(-G.y,-G.x)*.035;
        vec3 al=vec3(.80,.785,.75); vec2 b=vec2(${(T/2-.012).toFixed(4)},${(x/2-.012).toFixed(4)}), q=p/b*.5+.5; vec2 e=smoothstep(b+.0004,b-.0004,abs(p)); float in_=e.x*e.y;
        if(dv>0.&&gl_FrontFacing){ vec3 ph=texture2D(map,vec2(q.x,1.-q.y)).rgb; float l=dot(ph,vec3(.30,.59,.11)); l=sqrt(l); // the dark parts come first, and not everywhere at once
          float n=ns(p*13.)*.6+ns(p*31.)*.3+ns(p*90.)*.1, a=.05+.50*l+.20*n, k=smoothstep(a,a+.30,dv*1.12); vec3 th=mix(vec3(.80,.785,.75),ph*.94+.012,pow(k,1.5)); al=mix(al,th,in_); }
        vec2 Pc=clamp(vP.xz,ce.xy-vec2(.150,.205),ce.xy+vec2(.150,.205)); vec2 L_=vec2(dot(la,vec3(Pc,1.)),dot(lb,vec3(Pc,1.))); vec3 L=(lightAt(L_+vec2(.0035,.0012))+lightAt(L_+vec2(-.0012,.0035))+lightAt(L_-vec2(.0035,.0012))+lightAt(L_+vec2(.0012,-.0035)))*.25*mix(vec3(1.),vec3(.56,.575,.57),ce.z); vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(vP-cameraPosition);
        float tilt=mix(clamp(.35+.65*N.y,0.,1.),1.,un); L*=tilt*(1.+wetK*wv(vP.xz,i)*(-9.)); vec3 c=al*L*mix(1.,.94,wetK)+shine(vP,N,V,22.)*.030*(1.-wetK);
        gl_FragColor=vec4(c,1.);${_}}`}));Z.matrixAutoUpdate=!1,Z.visible=!1,Z.frustumCulled=!1,s.add(Z);let ie=new dt(new un(1,1),new Kt({transparent:!0,depthWrite:!1,uniforms:{a:Ei(0),b:Ei(.02)},vertexShader:`uniform float b; varying vec2 p; void main(){ p=position.xy*(vec2(${T},${x})+b*4.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.); }`,fragmentShader:`uniform float a,b; varying vec2 p; void main(){ vec2 d=smoothstep(vec2(${T/2},${x/2})+b,vec2(${T/2},${x/2})-b,abs(p)); gl_FragColor=vec4(0.,0.,0.,a*d.x*d.y); }`}));return ie.matrixAutoUpdate=!1,ie.visible=!1,ie.renderOrder=2,s.add(ie),{m:Z,q:ne,sh:ie,at:-1,mv:null,yaw:0,y:0,p:g(0,0,0),f:null}},C=[k(),k(),k(),k(),k()],B=new _t,L=new ai,j=new gs,$=(ne,Z=0)=>ne<0?{p:g(...f0),yaw:0}:{p:g(bo+(ne?.006*(Z%3-1):0),Jd+.0035+.0012*Z,pa[ne]+(ne?.008*(Z%2?1:-1):-.004)),yaw:ne?.035*(Z%2?1:-1):0},W=(ne,Z,ie,ve,oe,S,b)=>{ne.p.copy(Z),B.copy(z).setPosition(Z),B.multiply(new _t().makeRotationFromQuaternion(L.setFromEuler(j.set(ie,ve,oe,"ZYX")))),ne.m.matrix.copy(B),ne.m.matrixWorld.copy(B),ne.m.matrixWorldNeedsUpdate=!1,ne.q.cu.value.set(...S);let F=b<0?f0[1]-.001:Z.y>_o?.8615:Jd+.001,re=Math.max(0,Z.y-F);ne.sh.visible=ne.m.visible,ne.sh.material.uniforms.a.value=.42*Math.exp(-re*9)*(d.dm.value*.4+v.wh.value*.6+d.rd.value*.7),ne.sh.material.uniforms.b.value=.0025+re*.28,B.copy(z).setPosition(Z.x+re*.12,F+4e-4,Z.z-re*.1),ne.sh.matrix.copy(B),ne.sh.matrixWorld.copy(B),ne.sh.matrixWorldNeedsUpdate=!1},he=ne=>{let Z=$(ne.at,ne.n||0);ne.yaw=Z.yaw,W(ne,Z.p,0,0,Z.yaw,[0,0,0,0],ne.at),ne.q.un.value=ne.at>=0?1:0;let ie=xo[Math.max(0,ne.at)];ne.q.la.value.set(...ie.slice(0,3)),ne.q.lb.value.set(...ie.slice(3)),ne.q.ce.value.set(bo,pa[Math.max(0,ne.at)],ne.at<0?1:0)},P=v.am.value,K=(ne,Z)=>{let ie="xyz"[ne];P[ie]=Math.max(P[ie],Z)},ee=(ne,Z,ie,ve,oe)=>{ne.mv={a:$(ne.at,ne.n||0),b:$(Z,ie),from:ne.at,to:Z,n:ie,t:0,ms:ve,wet:ne.at>=0,then:oe}},be=(ne,Z)=>{let ie=ne.mv;ie.t=Math.min(1,ie.t+Z/ie.ms);let ve=ie.t,oe=uu(go(ve,0,.34)),S=uu(go(ve,.16,.74)),b=uu(go(ve,.6,1)),F=.155,re=g(hr(ie.a.p.x,ie.b.p.x,S),hr(ie.a.p.y,ie.b.p.y,S)+F*oe*(1-b),hr(ie.a.p.z,ie.b.p.z,S)),J=oe*(1-b),ye=Math.sin(Math.PI*go(ve,.52,.98)),pe=Math.sin(Math.PI*go(ve,0,.44)),Q=-.16*ye+.13*pe,X=-.1*pe+.2*ye;re.y+=.137*Math.abs(Math.sin(Q))+.197*Math.abs(Math.sin(X))+.012*(ye+pe),W(ne,re,Q,X,hr(ie.a.yaw,ie.b.yaw,S),[-.55*J,-.3*J,0,0],ie.to);let me=re.y,I=me<_o+.012;ie.from>=0&&ie.wet&&!I&&(ie.wet=!1,K(ie.from,.003)),!ie.wet&&I&&ve>.6&&(ie.wet=!0,K(ie.to,.0042)),ne.q.un.value=me<_o+.02?1:0;let ue=xo[Math.max(0,S>.5?ie.to:ie.from)],ae=xo[Math.max(0,ie.from)],we=xo[ie.to];ie.from<0?(ne.q.la.value.set(...ue.slice(0,3)),ne.q.lb.value.set(...ue.slice(3))):(ne.q.la.value.set(hr(ae[0],we[0],S),0,hr(ae[2],we[2],S)),ne.q.lb.value.set(0,hr(ae[4],we[4],S),hr(ae[5],we[5],S))),ne.q.ce.value.set(bo,hr(pa[Math.max(0,ie.from)],pa[ie.to],S),ie.from<0?1-S:0),ve>=1&&(ne.mv=null,ne.at=ie.to,ne.n=ie.n,he(ne),ie.then&&ie.then())},Ue=9500,G="idle",de=-1,Y=0,ce=null,q=!1,_e=0,Se=!1,Ae=0,Oe=null,De=0,Ne=new Map,ht={on:null},je=ne=>{let Z=vo[(ne+vo.length)%vo.length];return Ne.has(Z)||Ne.set(Z,o(a(Z,960)).then(async ie=>{await u();let ve=document.createElement("canvas");ve.width=1110,ve.height=750;let oe=ve.getContext("2d"),S=Math.max(1110/ie.width,750/ie.height);oe.drawImage(ie,(1110-ie.width*S)/2,(750-ie.height*S)/2,ie.width*S,ie.height*S);let b=c(ve);return b.flipY=!1,i.R.initTexture(b),b}).catch(()=>(Ne.delete(Z),null))),Ne.get(Z)},Ce=()=>{let ne=C.find(Z=>Z.at===-1&&!Z.mv&&Z.m.visible)||C.find(Z=>!Z.m.visible);return ne.at=-1,ne.n=0,ne.q.dv.value=0,ne.q.map.value=N,ne.f=null,ne.m.visible=!0,he(ne),ne},Fe=()=>ht.on&&ht.on(),ze=ne=>C.filter(Z=>Z.m.visible&&Z.at===ne&&!Z.mv),He=Ce(),Be=()=>{if(G==="in"||G==="rise")return;Se=!1,Ae=0;let ne=ze(0)[0],Z=ze(1)[0];if(Z){let ve=ze(2).sort((oe,S)=>oe.n-S.n);ve.length>1&&(ve[0].m.visible=!1,ve[0].sh.visible=!1,ve[1].n=0,he(ve[1])),ee(Z,2,ve.length?1:0,1500)}ne&&ee(ne,1,0,1700),de++,G="in",Y=0,ce=He;let ie=ce;Oe=je(de),Ae=ne?750:0,ie.wait=()=>ee(ie,0,0,2100,()=>{Oe.then(ve=>ve?Ve(ie,ve):(de++,Oe=je(de),Oe.then(oe=>Ve(ie,oe)))),He=Ce(),je(de+1)}),Ae||(ie.wait(),ie.wait=null),i.again(),setTimeout(Fe,0)},Ve=(ne,Z)=>{if(!Z)return G="idle",Fe();ne.q.map.value=Z,ne.f=vo[(de+vo.length)%vo.length],G="rise",Fe()},ut=ne=>{if(ne=Math.min(ne,60),v.t.value=(v.t.value+ne/1e3)%628.3,G==="in"&&ce.wait&&(Ae-=ne,Ae<=0)){let b=ce.wait;ce.wait=null,b()}for(let b of C)b.mv&&be(b,ne);G==="rise"&&(Y+=ne/Ue,ce.q.dv.value=qd(Y),Y>=1.1&&(G="shown",Se=!0,Fe()));let Z=G==="rise"?.0011*(1-uu(go(Y,.92,1.08))):0;for(let[b,F]of["x","y","z"].entries()){let re=b?0:Z;P[F]=re+(P[F]-re)*Math.exp(-ne/850),P[F]<2e-6&&(P[F]=0)}let ie=q&&!Se?1:0,ve=q&&Se?1:0,oe=q?Se?.5:.1:1,S=(b,F,re)=>{let J=b.value,ye=J+qd(F-J,-ne/re,ne/re);b.value=Math.abs(ye-F)<1e-4?F:ye};if(S(d.rd,ie,900),S(v.wh,ve,q?1500:800),S(d.dm,oe,q?1100:800),d.rd.value!==_e){_e=d.rd.value;for(let b of C)b.m.visible&&!b.mv&&he(b)}},U=()=>{q||(d.rd.value=v.wh.value=_e=0,d.dm.value=1)},xt=(ne,Z,ie,ve,oe,S)=>{let b=new dt(new Wn(ne,Z,ie));return b.position.set(ve,oe,S),b.updateMatrixWorld(!0),b};return{spot:{id:"darkroom",name:"Darkroom",dot:g(-4.62,1.1,-3.62),hit:[xt(.7,1,2.66,-4.75,.5,-3.85),xt(.34,.66,.36,-4.78,1.24,-2.8),xt(.24,.22,.24,-4.88,1.6,-3.95)],tap:()=>Be(),pose:()=>{let ne=i.asp()<1;return G==="idle"?i.pose(g(-4.74,ne?.98:1.04,ne?-3.3:-3.8),g(1,ne?.95:.66,0),ne?1.18:2.75,ne?1:1.22):i.pose(g(bo,.875,pa[0]),g(1,1.55,0),ne?.47:.86,ne?.4:.43)},enter:()=>{q||(De=i.lampOn()),q=!0,v.t.value=0,je(de+1),G==="shown"&&(Se=!0),i.lamp(!1)},leave:()=>{q=!1,De&&i.lamp(!0),De=0,G==="shown"&&(Se=!1)},card:()=>{if(G==="in"||G==="rise")return{t:G==="in"?"Into the developer":"Developing",p:"The dark parts come first. Give it a few seconds.",b:[]};if(G==="shown"){let ne=ce.f,Z=l(ne);return{t:Z?Z.t:h(ne),p:Z?`${Z.p}. ${Z.d}.`:ne.split("/")[0]+".",b:[["Another sheet",Be],["Open photo",()=>i.open(ne,1.5,()=>null),!1,!0],[Se?"Red light":"White light",()=>{Se=!Se},!1,!0]]}}return{t:"Darkroom",p:"Put a blank sheet into the first tray and watch a photograph appear.",b:[["Put in the paper",Be]]}}},step:ut,rest:U,api:ht,info:()=>({st:G,dev:Y,k:de,f:ce&&ce.f,red:d.rd.value,white:v.wh.value,room:d.dm.value,amp:P.toArray(),sheets:C.map(ne=>[ne.m.visible,ne.at,ne.n])})}}var yo=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),fu=(i,e,t)=>i+(e-i)*t,du=i=>({value:i}),ma=["Japan/DSC_0516","China/IMG_6010","Taiwan/DSCF4224","Japan/_U5A6285","Hong Kong/_U5A9674","China/_U5A0134"],g0=[1,4,7,5,6,9],pu=["Hong Kong/_U5A9384","Hong Kong/_U5A9619","Hong Kong/_U5A9674","Hong Kong/_U5A9924","China/_U5A0085","China/_U5A0134","Japan/_U5A5558","Japan/_U5A5671","Japan/_U5A6191","Japan/_U5A6285","Japan/_U5A6414","Japan/IMG_0544 2","Japan/_U5A6727","Korea/IMG_6327"],m0=["Hong Kong/_U5A9817","Japan/_U5A6006","China/_U5A0201","Japan/_U5A6111","Hong Kong/_U5A9879","Japan/_U5A5846","Japan/_U5A6449"],qM=[["Japan",35.6,137.6],["Korea",33.4,126.5],["China",30.6,117.5],["Taiwan",23.8,121],["Hong Kong",22.3,114.2],["Brunei",4.9,114.9],["Singapore",1.35,103.8],["Malaysia",4.2,102]];function v0(i){let{scene:e,ready:t,src:n,image:s,tex:r,note:a,title:o,LIB:c,calm:l}=i,{parts:h,U:u,room:d}=t,f=[],g=[],v=(C,B,L)=>new O(C,B,L),m=C=>c.filter(B=>B.c===C).length,p=C=>{let B=c.find(L=>L.f===C);return B?B.w/B.h:1.5},_=(C,B,L,j,$=0)=>{let W=i.tan(),he=i.asp(),P=he<1,K=Math.max(L/(2*W*he)*(P?1.1:1),j/(2*W)*(P?1.9:1.62)),ee=B.clone().normalize();return{p:C.clone().addScaledVector(ee,K),yaw:Math.atan2(ee.x,ee.z),pit:Math.asin(yo(-ee.y,-1,1))-Math.atan(W*(P?.24:.16))+$}},M=(C={})=>new Kt({side:C.side||Kn,uniforms:{...u,map:du(C.map||null),tint:du(new at(...C.tint||[1,1,1])),hv:du(0),wa:du(new O(...C.warm||[.2,.15,.1]))},defines:{...C.map&&{MAP:1},GL:(C.gloss||0).toFixed(2)},vertexShader:`varying vec3 vP,vN;varying vec2 vU;
#ifdef USE_INSTANCING
#define IM instanceMatrix
#else
#define IM mat4(1.)
#endif
void main(){mat4 m=modelMatrix*IM;vec4 w=m*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(m)*normal);vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`${t.common} ${Xd} uniform sampler2D map;uniform vec3 tint,wa;uniform float hv;varying vec3 vP,vN;varying vec2 vU;void main(){vec3 al=tint;
      #ifdef MAP
      al*=texture2D(map,vU).rgb;
      #endif
      vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(vP-cameraPosition),D=PC-vP;float r=length(D);D/=r;vec3 g=pad(vec2(.5),7.);vec3 c=al*(wa*(.55+.45*N.y)*2.+g*(.12+1.1*max(0.,dot(N,D)))*clamp(26./(r*r),0.,1.6)*.55)*(1.+.35*hv);
      if(GL>0.){vec3 Q=reflect(V,N);float f=.04+.96*pow(1.-clamp(-dot(V,N),0.,1.),5.);c+=GL*f*(wa*6.*smoothstep(.75,.98,Q.y)+g*2.*smoothstep(.55,.95,dot(Q,D)));}
      c*=dm; if(rd>0.){vec3 K=RL-vec3(0.,.1,0.)-vP;float q=dot(K,K);c+=al*RED*rd*(.10+max(0.,dot(N,K/sqrt(q))))*.16/(.25+q);}
      gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});h.brass.material=M({tint:[.62,.45,.23],gloss:2.6,warm:[.3,.23,.16]});let y=(C,B,L,j,$,W,he=0)=>{let P=new dt(new Wn(C,B,L));return P.position.set(j,$,W),P.rotation.y=he,P.updateMatrixWorld(!0),P},R=(()=>{let $=new en;$.position.set(-1,.79,-4.88),$.rotation.y=.1,e.add($),$.updateMatrixWorld(!0);let W=pu.length+2,he=W/2-1,P=i.phone?1e3:1400,K=Array(W).fill(null),ee=Array(W).fill(null),be=oe=>{let S=oe.geometry.attributes,b={};for(let F=0;F<S.position.count;F++)b[`${Math.round(S.uv.getX(F))}${Math.round(S.uv.getY(F))}`]=[S.uv1.getX(F),S.uv1.getY(F)];return(F,re)=>{let J=.025+.95*F,ye=.025+.95*re;return[0,1].map(pe=>fu(fu(b["00"][pe],b[10][pe],J),fu(b["01"][pe],b[11][pe],J),ye))}},Ue=be(h.pagel),G=be(h.pager);h.pagel.visible=h.pager.visible=!1;let de=(oe,S)=>{let b=document.createElement("canvas"),F=b.width=P,re=b.height=Math.round(P*.5/.66),J=b.getContext("2d"),ye=oe%2===0;if(J.fillStyle="#efe9dc",J.fillRect(0,0,F,re),J.textBaseline="alphabetic",S){let X=pu[oe-1],me=a(X),I=S.width/S.height,ue=I>1?Math.min(re*.72,F*.84/I):re*.84,ae=ue*I,we,Ie,Pe=(Ge,mt,Re)=>{J.textAlign="left",J.fillStyle=J.strokeStyle="#120b05",J.lineWidth=F*.0011,J.font=`400 ${F*.04}px "Cormorant Garamond",Georgia,serif`;let qe=me.t.split(" "),ot="",ke=mt;for(let It of qe)ot&&J.measureText(ot+" "+It).width>Re?(J.strokeText(ot,Ge,ke),J.fillText(ot,Ge,ke),ke+=F*.042,ot=It):ot=ot?ot+" "+It:It;J.strokeText(ot,Ge,ke),J.fillText(ot,Ge,ke),J.fillStyle="#33291f",J.font=`400 ${F*.019}px Inter,Arial,sans-serif`,J.fillText(me.p.split(", ").slice(-2).join(", "),Ge,ke+F*.034),J.fillText(me.d,Ge,ke+F*.062)};if(I>1)we=(F-ae)/2,Ie=re*.085,J.drawImage(S,we,Ie,ae,ue),Pe(we,Ie+ue+re*.085,ae);else{we=ye?F*.09:F*.91-ae,Ie=re*.08,J.drawImage(S,we,Ie,ae,ue);let Ge=ye?we+ae+F*.045:F*.09;Pe(Ge,re*.7,ye?F*.92-Ge:we-F*.04-Ge)}J.strokeStyle="rgba(60,48,36,.25)",J.lineWidth=F*.0015,J.strokeRect(we,Ie,ae,ue)}else{J.textAlign="center",J.fillStyle=J.strokeStyle="#120b05",J.lineWidth=F*.0011;let X=oe?["The rest is in the archive.","More to come."]:["Winter, on the road","Hong Kong, Shenzhen, Kansai, Jeju. November to December 2026"];J.font=`400 ${F*(oe?.05:.072)}px "Cormorant Garamond",Georgia,serif`,J.strokeText(X[0],F/2,re*.48),J.fillText(X[0],F/2,re*.48),J.fillStyle="#33291f",J.font=`400 ${F*.021}px Inter,Arial,sans-serif`,J.fillText(X[1],F/2,re*.57)}let pe=J.createLinearGradient(ye?F:0,0,ye?F*.8:F*.2,0);pe.addColorStop(0,"rgba(24,16,10,.62)"),pe.addColorStop(.18,"rgba(24,16,10,.30)"),pe.addColorStop(.5,"rgba(24,16,10,.08)"),pe.addColorStop(1,"rgba(24,16,10,0)"),J.fillStyle=pe,J.fillRect(0,0,F,re);let Q=new vs(b);return Q.flipY=!1,Q.colorSpace=cn,Q.anisotropy=i.ani,i.R.initTexture(Q),Q},Y=oe=>oe<0||oe>=W?Promise.resolve(null):ee[oe]||(ee[oe]=(oe===0||oe===W-1?Promise.resolve(null):s(n(pu[oe-1],960))).then(async S=>(await l(),K[oe]=de(oe,S),S&&S.close&&S.close(),xt(),K[oe])).catch(()=>{ee[oe]=null})),ce=oe=>{let S=d({map:q,tint:[.86,.84,.8],page:!0});return S.side=oe,S},q=(()=>{let oe=document.createElement("canvas");oe.width=oe.height=4;let S=oe.getContext("2d");S.fillStyle="#efe9dc",S.fillRect(0,0,4,4);let b=new vs(oe);return b.colorSpace=cn,b})(),_e=oe=>oe<.26?.27*Math.cos(Math.PI*oe/.26):0,Se=oe=>{let b=new Zt,F=new Float32Array(315*3),re=new Float32Array(315*2),J=new Float32Array(315*2),ye=[];for(let X=0;X<=6;X++)for(let me=0;me<=44;me++){let I=X*45+me;re[I*2]=me/44,re[I*2+1]=1-X/6,me<44&&X<6&&ye.push(I,I+1,I+44+2,I,I+44+2,I+44+1)}b.setAttribute("position",new Ot(F,3)),b.setAttribute("uv",new Ot(re,2)),b.setAttribute("uv1",new Ot(J,2)),b.setIndex(ye);let pe=-1;return{q:b,bend:X=>{if(X===pe)return;let me=X>.5;pe=X;let I=.3,ue=.1,ae=Math.cos,we=Math.sin;for(let Ie=0;Ie<=6;Ie++){let Pe=0,Ge=.0425+oe,mt=1-Ie/6;for(let Re=0;Re<=44;Re++){let qe=Ie*45+Re,ot=(Re+.5)/44;F[qe*3]=Pe,F[qe*3+1]=Ge,F[qe*3+2]=(.5-Ie/6)*.5;let ke=yo(Math.abs(Pe)/.66),It=me?Ue(1-ke,Ie/6):G(ke,Ie/6);J[qe*2]=It[0],J[qe*2+1]=It[1];let bt=yo(X*(1+I+ue)-I*(1-ot)-ue*(1-mt)),Jt=bt*bt*(3-2*bt),Hn=_e(ot*.66),bn=fu(Hn,Math.PI-Hn,Jt);Pe+=ae(bn)*.66/44,Ge+=we(bn)*.66/44}}b.attributes.position.needsUpdate=b.attributes.uv1.needsUpdate=!0,b.computeVertexNormals(),b.computeBoundingSphere(),b.computeBoundingBox()}}},Ae=Se(0),Oe=Se(0),De=Se(.0012),Ne={r:ce(Kn),l:ce(Bn),a:ce(Kn),b:ce(Bn)},ht=(oe,S)=>{let b=new dt(oe.q,S);return $.add(b),b},je=ht(Ae,Ne.r),Ce=ht(Oe,Ne.l),Fe=ht(De,Ne.a),ze=ht(De,Ne.b);Ne.l.uniforms.fl.value=Ne.b.uniforms.fl.value=1,Ae.bend(0),Oe.bend(1),Fe.visible=ze.visible=!1;{let oe=[],S=[],b=[],F=d({tint:[.46,.43,.38]});F.side=xn;for(let J of[Ae,Oe]){let ye=J.q.attributes.position,pe=J.q.attributes.uv1;for(let Q of[0,6])for(let X=0;X<44;X++){let me=Q*45+X,I=[[me,0],[me+1,0],[me+1,1],[me,0],[me+1,1],[me,1]];for(let[ue,ae]of I)oe.push(ye.getX(ue),ae?.036:ye.getY(ue),ye.getZ(ue)),S.push(0,.4,Q?-1:1),b.push(pe.getX(ue),pe.getY(ue))}}let re=new Zt;re.setAttribute("position",new Ft(oe,3)),re.setAttribute("normal",new Ft(S,3)),re.setAttribute("uv",new Ft(new Float32Array(oe.length/3*2),2)),re.setAttribute("uv1",new Ft(b,2)),$.add(new dt(re,F))}let He=0,Be=0,Ve=null,ut=0,U=(oe,S)=>{oe.uniforms.map.value=K[S]||q},xt=()=>{let oe=ut?ut>0?He:He-1:He;U(Ne.l,2*oe),ut?(U(Ne.a,2*oe+1),U(Ne.b,2*oe+2),U(Ne.r,2*oe+3)):U(Ne.r,2*oe+1)},pt=()=>{for(let oe of[2*He,2*He+1,2*He+2,2*He+3,2*He-1,2*He-2])Y(oe)},ne=oe=>ut||(oe>0?He>=he:He<=0)?!1:(ut=oe,Be=oe>0?0:1,Fe.visible=ze.visible=!0,De.bend(Be),xt(),pt(),!0),Z={g:$,near:pt,get sp(){return He},last:he,get busy(){return!!ut},get t(){return Be},on:null,flip(oe){return ut?(Ve=Ve===null?null:Ve,!1):ne(oe)?(Ve=oe>0?1:0,!0):!1},drag(oe){!ut&&(Math.abs(oe)<.02||!ne(oe<0?1:-1))||(Ve=null,Be=yo((ut>0?0:1)-oe))},drop(oe){ut&&(Ve=Math.abs(oe)>6e-4?oe<0?1:0:Be>.5?1:0)},caps:()=>[2*He-1,2*He].map(oe=>pu[oe]).filter(Boolean)};g.push(oe=>{if(!ut)return;Ve!==null&&(Be=yo(Be+(Ve?1:-1)*oe/950));let S=Ve===null?Be:Be*Be*(3-2*Be);De.bend(Z.drag_?Be:S),Ve!==null&&Be===Ve&&(He+=ut>0?Be:Be-1,ut=0,Ve=null,Fe.visible=ze.visible=!1,xt(),pt(),Z.on&&Z.on())});let ie=v(-1,.84,-4.88),ve=y(1.4,.1,.58,-1,.83,-4.88,.1);return f.push({id:"album",name:"Photo album",dot:v(-1,.93,-4.88),hit:[ve],pose:()=>_(ie,v(.05,1,i.asp()<1?.55:.8),1.42,i.asp()<1?.5:.56),enter:()=>{pt(),i.lamp(!0)},tap:oe=>{let S=$.worldToLocal(oe.point.clone()).x;Z.flip(S>0?1:-1)||S>0&&He>=he&&Z.flip(-1)},card:()=>{let oe=Z.caps();return{t:He?oe.map(o).join("  /  ")||"The end":"Winter, on the road",p:`Pages ${He*2+1} and ${He*2+2} of ${W}. ${i.phone?"Swipe or tap a page to turn it.":"Drag or click a page to turn it."}`,b:[["Previous page",()=>Z.flip(-1),He===0],["Next page",()=>Z.flip(1),He===he],...oe.map(S=>[`Open \u201C${o(S)}\u201D`,()=>i.open(S,p(S),()=>null),!1,!0])]}},album:Z}),Y(0),Y(1),Y(2),Y(3),Z})();{let W=i.deck,he=()=>{let K=W.now;return i.asp()<1?K.w/K.h:1.5},P=()=>{let K=he(),ee=Math.min(5.625,3.75*K),be=Math.min(3.75,5.625/K);return Math.max(.4,be/(6.33*2*(i.asp()<1?.5:.6)),ee/(6.33*2*i.asp()*.95))};f.push({id:"bench",name:"Sit on the bench",dot:v(0,.62,-9.15),hit:[y(2.24,.56,.68,0,.29,-9.15)],deck:W,lens:P,enter:()=>W.begin(),pose:()=>({p:v(0,1.22,-9.15),yaw:0,pit:Math.atan((2.55-1.22)/6.33)-Math.atan((i.asp()<1?.22:.2)*Math.min(.75,P()))}),card:()=>{let K=W.now,ee=a(K.f);return{t:ee?ee.t:o(K.f),p:`${ee?`${ee.p}. ${ee.d}. `:o(K.f)===K.c?"":`${K.c}. `}${W.at+1} of ${W.list.length}`,end:"Stand up",b:[["Previous photo",()=>W.step(-1)],["Next photo",()=>W.step(1)],[`Go to ${W.nextC}`,()=>W.skip(),!1,!0]]}}})}{let C=new en,B=M({tint:[.05,.05,.052],gloss:1.5}),L=40,j=new Jr(new Wn(.034,.03,.0035),M({tint:[.62,.6,.56]}),L),$=new _t,W=new ai,he=v(0,1,0),P=new dt(new Kr(.088,.088,.03,48),B),K=new dt(new Kr(.132,.132,.014,64),B),ee=new dt(new Kr(.02,.024,.02,32),M({tint:[.55,.4,.22],gloss:2}));for(let Y=0;Y<L;Y++){let ce=Y/L*Math.PI*2;$.compose(v(Math.cos(ce)*.11,.021,Math.sin(ce)*.11),W.setFromAxisAngle(he,-ce),v(1,Y%9===4?.75:1,1)),j.setMatrixAt(Y,$)}P.position.y=.018,K.position.y=.007,ee.position.y=.043,C.add(P,K,ee,j),C.position.set(1.55,1.083,-6.3),e.add(C),j.computeBoundingSphere();let be=0,Ue=0;g.push(Y=>{Math.abs(be-Ue)>1e-4&&(Ue+=(be-Ue)*(1-Math.exp(-Y/110)),C.rotation.y=Ue)});let G=Y=>{be+=Y*Math.PI*2/L,i.slide.go(Y)},de=v(0,2,-15.4);f.push({id:"projector",name:"Slide projector",dot:v(1.55,1.24,-6.3),hit:[y(.52,.34,.52,1.55,1.05,-6.3),y(.5,.92,.5,1.55,.46,-6.3)],tap:()=>G(1),pose:()=>i.asp()<1?{p:v(1,1.74,-4.4),yaw:.055,pit:-.02}:{p:v(.72,1.72,-5.35),yaw:.06,pit:0},enter:()=>i.slide.home(),card:()=>{let Y=ma[i.slide.at],ce=a(Y);return{t:ce.t,p:`${ce.p}. ${ce.d}. ${ce.c}, ${ce.s.join(", ")}.`,b:[["Previous slide",()=>G(-1)],["Next slide",()=>G(1)],["Open photo",()=>i.open(Y,1.5,i.slide.rect),!1,!0]]}}})}{let C=new dt(new $s(.045,24,16),new Nn({color:"#3a3026"})),B=new at(6,4.4,2.6),L=new at("#3a3026");C.position.set(-1.72,1.66,-5.1),e.add(C);let j=0,$=0;i.lamp=W=>{j=W===void 0?1-j:+W},g.push(W=>{if($!==j){$=yo($+Math.sign(j-$)*W/380);let he=$*$*(3-2*$);u.ml.value=he*.85,C.material.color.lerpColors(L,B,he)}}),i.lampOn=()=>j,f.push({id:"lamp",name:"Lamp",dot:v(-1.72,1.93,-5.1),hit:[y(.36,.32,.36,-1.72,1.7,-5.1),y(.1,1.75,.1,-2.35,.87,-5.45)],act:()=>i.lamp()})}let T=s(`${i.root}globe.webp${i.V}`).then(async C=>{await l();let B=v(-4,1.02,-12),L=.33,j=new en,$=new en,W=new $s(L,i.phone?64:96,i.phone?40:64),he=W.attributes.uv;for(let Se=0;Se<he.count;Se++)he.setY(Se,1-he.getY(Se));let P=r(C),K=M({map:P,gloss:.7,tint:[1.5,1.45,1.4],warm:[.3,.24,.18]});i.R.initTexture(P),$.add(new dt(W,K)),j.add($),j.position.copy(B),j.rotation.z=-23.4*Math.PI/180,e.add(j);let ee=(Se,Ae)=>{let Oe=Se*Math.PI/180,De=Ae*Math.PI/180;return v(Math.cos(Oe)*Math.cos(De),Math.sin(Oe),-Math.cos(Oe)*Math.sin(De))},be=qM.filter(Se=>m(Se[0])).map(([Se,Ae,Oe])=>{let De=new dt(new $s(.0052,16,12),new Nn({color:"#C8A265"}));return De.position.copy(ee(Ae,Oe)).multiplyScalar(L+.003),$.add(De),{c:Se,lo:Oe,e:De}}),Ue=0,G=null,de=-1.9,Y=0;$.rotation.y=de;let ce=v(.72,.16,.62),q=()=>{let Se=ce.clone().normalize().applyQuaternion(j.quaternion.clone().invert()),Ae=Math.atan2(-Se.z,Se.x);G=de+((Ae-be[Ue].lo*Math.PI/180-de+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,be.forEach((Oe,De)=>{Oe.e.scale.setScalar(De===Ue?2.1:1),Oe.e.material.color.set(De===Ue?"#ff8a4a":"#C8A265")})};g.push(Se=>{if(G===null)return;let Ae=5,Oe=Se/1e3,De=de-G,Ne=(Y+Ae*De)*Oe,ht=Math.exp(-Ae*Oe);de=G+(De+Ne)*ht,Y=(Y-Ae*Ne)*ht,Math.abs(de-G)+Math.abs(Y)<1e-4&&(de=G,G=null,Y=0),$.rotation.y=de});let _e=Se=>{Ue=(Ue+Se+be.length)%be.length,q()};f.push({id:"globe",name:"Globe",dot:v(-4,1.5,-12),hit:[y(.74,.8,.74,-4,1.02,-12),y(.4,.62,.4,-4,.31,-12)],enter:q,tap:()=>_e(1),pose:()=>_(B,ce,.8,.74),card:()=>{let Se=be[Ue].c,Ae=m(Se);return{t:Se,p:`${Ae} photograph${Ae>1?"s":""} from here.`,b:[["Previous place",()=>_e(-1)],["Next place",()=>_e(1)],[`Open ${Se} in the archive`,()=>i.leave(`${i.pages}#/archive?country=${encodeURIComponent(Se)}`),!1,!0]]}}})}).catch(()=>{}),x=Promise.all(m0.map(C=>s(n(C,480)))).then(async C=>{await l();let B=-i.W+.33,L=v(B,2.52,-1.7),j=v(B,2.52,-6.05),$=v(B,2.3,-3.88),W=new jr(L,$,j),he=new dt(new hc(W,48,.0035,6),M({tint:[.42,.36,.28]}));e.add(he);let P=M({tint:[.52,.36,.2],gloss:.4}),K=[];C.forEach((ee,be)=>{let Ue=ee.width/ee.height,G=Ue>1?.4:.56,de=G*Ue,Y=.022,ce=document.createElement("canvas"),q=640/Math.max(de+Y*2,G+Y*3),_e=(ce.width=Math.round((de+Y*2)*q),ce.height=Math.round((G+Y*3)*q),ce.getContext("2d"));_e.fillStyle="#ece6da",_e.fillRect(0,0,ce.width,ce.height),_e.drawImage(ee,Y*q,Y*q,de*q,G*q);let Se=r(ce),Ae=de+Y*2,Oe=G+Y*3,De=new un(Ae,Oe,1,8),Ne=De.attributes.position,ht=De.attributes.uv;i.R.initTexture(Se);for(let ze=0;ze<Ne.count;ze++){let He=.5-Ne.getY(ze)/Oe;Ne.setZ(ze,.02*He*He+.012*Math.sin(be*2.1)*He),ht.setY(ze,1-ht.getY(ze))}De.computeVertexNormals();let je=new dt(De,M({map:Se,side:xn,warm:[.42,.33,.24],gloss:.5})),Ce=W.getPoint((be+.5)/C.length);je.position.set(Ce.x+.006,Ce.y-Oe/2+.012,Ce.z),je.rotation.set(0,Math.PI/2,0),je.rotateZ(Math.sin(be*7.3)*.035),je.updateMatrixWorld(!0),e.add(je);let Fe=new dt(new Wn(.011,.052,.014),P);Fe.position.set(Ce.x+.01,Ce.y-.006,Ce.z),e.add(Fe),je.userData={f:m0[be],a:Ue,w:Ae,h:Oe},K.push(je)}),f.push({id:"prints",free:!0,name:"Fresh prints",dot:v(B+.05,2.66,-3.88),hit:K,pose:()=>_(v(B,2.12,-3.88),v(1,-.1,0),i.asp()<1?2.1:4.3,.8,.02),tap:ee=>{let be=ee.object.userData;i.open(be.f,be.a,i.rect(ee.object,be.w,be.h))},card:()=>({t:"Fresh prints",p:"From the latest trip, still on the line. Pick one to see it large.",b:[]}),hover:ee=>K.forEach(be=>{be.material.uniforms.hv.value=be===ee?1:0})})}).catch(()=>{}),A=i.gear().then(C=>{C.G.position.set(-i.W+.415,2.05,-8.2),C.G.rotation.y=Math.PI/2,e.add(C.G),C.G.updateMatrixWorld(!0),h.box.visible=!1;let B=-1,L=he=>{let P=C.centre[as[he].n];return{p:P.c.clone().applyMatrix4(C.G.matrixWorld),s:P.s}},j=()=>(C.plates.visible=B<0)|as.forEach((he,P)=>{C.items[he.n].material.userData.hv.value=P===B?1:0}),$={id:"gear",name:"Camera gear",dot:v(-i.W+.95,3.22,-8.2),hit:[...Object.values(C.items),C.wood],leave:()=>{B=-1,j()},enter:he=>{B=he?as.findIndex(P=>P.n===he.object.name):-1,j()},tap:he=>{let P=as.findIndex(K=>K.n===he.object.name);P<0||(B=P,j(),i.again())},pose:()=>{if(B<0)return _(v(-i.W+.7,2.05,-8.2),v(1,0,0),3,2.05,i.asp()<1?.02:.06);let he=L(B);return _(he.p,v(1,.1,(B%3-1)*-.12),Math.max(.62,he.s.x*1.25),Math.max(.42,he.s.y*1.36),i.asp()<1?.02:.06)},hover:he=>{let P=he?he.name:null;as.forEach((K,ee)=>{C.items[K.n].material.userData.hv.value=ee===B||K.n===P?1:0})},card:()=>{let he=K=>()=>{B=B<0?K>0?0:as.length-1:(B+K+as.length)%as.length,j(),i.again()};if(B<0)return{t:"Camera gear",p:"What the photographs are taken with. Pick one for a closer look.",b:[["Take a closer look",he(1)]]};let P=as[B];return{t:P.t,p:P.p,b:[["Previous",he(-1)],["Next",he(1)],...P.f?[["A photo taken with it",()=>i.open(P.f,p(P.f),()=>null),!1,!0]]:[],["Whole shelf",()=>{B=-1,j(),i.again()},!1,!0]]}}};f.push($);{let he=i.body(),P=new ci().setFromObject(he),K=P.getCenter(v(0,0,0)),ee=P.getSize(v(0,0,0)),be=new en,Ue=new en,G=.2/ee.x;he.position.sub(v(K.x,K.y,P.min.z)),Ue.add(he),Ue.rotation.x=-Math.PI/2,be.add(Ue),be.scale.setScalar(G),be.position.set(3.6,1.4,-11.7),be.rotation.y=-2.32,e.add(be);let de=new Map;he.traverse(Y=>{if(!Y.isMesh)return;let ce=Y.material;if(!de.has(ce)){let q=ce.clone();q.onBeforeCompile=ce.onBeforeCompile,q.customProgramCacheKey=ce.customProgramCacheKey,q.envMap=C.env,q.envMapIntensity=1.5,de.set(ce,q)}Y.material=de.get(ce)}),be.updateMatrixWorld(!0)}let W=()=>i.shot({p:v(3.6,1.62,-11.7),to:v(-.25,2,-15.4)});return f.push({id:"tripod",name:"Take a picture",dot:v(3.6,1.8,-11.7),hit:[y(.42,.42,.5,3.6,1.55,-11.75),y(.55,1.35,.55,3.6,.66,-11.7)],pose:()=>_(v(3.6,1.55,-11.7),v(.6,.1,.8),1,.72),tap:W,card:()=>({t:"Take a picture",p:"The camera is pointed at the big picture. Change the slide first, if you like.",b:[["Press the shutter",W],["Next slide",()=>i.slide.go(1)]]})}),C}).catch(C=>{console.warn("gear",C)}),z={api:{on:null},info:()=>null,rest(){}},N=i.dark().then(async([C,B,L])=>{await l();let j=p0({...i,pose:_},C,B,L);Object.assign(z,{info:j.info,rest:j.rest}),j.api.on=()=>z.api.on&&z.api.on(),g.push(j.step),f.push(j.spot)}).catch(C=>{console.warn("darkroom",C)});return{spots:f,step:C=>{for(let B of g)B(C)},AL:R,DK:z,all:Promise.all([T,x,A,N])}}var Tt=(i,e=document)=>e.querySelector(i),ur=(i,e=document)=>[...e.querySelectorAll(i)],Ln=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Di=(i,e,t)=>i+(e-i)*t,Ti=(i,e,t)=>{let n=Ln((t-i)/(e-i));return n*n*(3-2*n)},tp=matchMedia("(prefers-reduced-motion: reduce)").matches,Ai=matchMedia("(max-width: 760px)").matches,Un="?v=20261224a",Pn="/room/",Kd="/simple/",Ri=(i,e)=>`/images/${i}-${e}.webp`,Yd=i=>{let e=Fs.find(t=>t.f===i);return e?e.t===e.c?e.c:`${e.t}`:""},Tn=Tt("#view"),ga=Tt("#big"),zn=window.__intro,Fr=null,$d=null,JM=i=>{let e=innerWidth,t=innerHeight,n=Ai?0:56,s=Ai?120:76,r=e-n*2,a=r/i;return a>t-s*2&&(a=t-s*2,r=a*i),{x:(e-r)/2,y:(t-a)/2,w:r,h:a}},gu=(i,e)=>`translate(${i.x}px,${i.y}px) scale(${i.w/e.w},${i.h/e.h})`;function jd(i,e,t){let n=JM(e),s=t()||{x:n.x+n.w*.3,y:n.y+n.h*.3,w:n.w*.4,h:n.h*.4};$d=t,Fr=document.activeElement,Tn.hidden=!1,Tn._a=e,Tn._to=n,Object.assign(ga.style,{width:n.w+"px",height:n.h+"px"}),ga.src=Ri(i,960);let r=Nd.find(o=>o.f===i);ga.alt=r?r.t:Yd(i),Tt("#cap").textContent=r?`${r.t}, ${r.d}. ${r.c}, ${r.s.join(", ")}`:Yd(i);let a=new Image;a.src=Ri(i,1920),a.decode().then(()=>{!Tn.hidden&&ga.src.includes(encodeURI(i.split("/")[1]))&&(ga.src=a.src)}).catch(()=>{}),ga.animate([{transform:gu(s,n)},{transform:gu(n,n)}],{duration:tp?1:700,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"}),requestAnimationFrame(()=>Tn.classList.add("in")),document.body.classList.add("lock"),Tt(".x",Tn).focus({preventScroll:!0}),history.pushState({v:1},"")}function XM(){if(Tn.hidden)return;let i=Tn._to,e=$d&&$d()||i;Tn.classList.remove("in");let t=ga.animate([{transform:gu(i,i)},{transform:gu(e,i)}],{duration:tp?1:520,easing:"cubic-bezier(.65,0,.35,1)",fill:"both"});t.onfinish=()=>{Tn.hidden=!0,document.body.classList.remove("lock"),Fr&&Fr.focus&&Fr.focus({preventScroll:!0})}}addEventListener("popstate",()=>{Tn.hidden||XM()});Tt(".x").onclick=()=>history.back();addEventListener("keydown",i=>{i.key==="Escape"&&!Tn.hidden&&history.back()});var qc="Japan/IMG_5583",mu=["China/IMG_3228","China/IMG_8661","Japan/IMG_0393","Japan/IMG_6090"],Mo=["Japan/DSC_0516","China/IMG_6010","Taiwan/DSCF4224"],KM=g0,x0=["Taiwan/DSCF4191","Japan/IMG_5583","Taiwan/DSCF3903"],So=i=>Nd.find(e=>e.f===i),_0=Mo.map(So),Zd="room-at",y0=()=>0,Qd=i=>{try{sessionStorage[Zd]=y0()}catch{}location.assign(i)},M0=i=>i.button||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey;ur("a[data-page]").forEach(i=>i.addEventListener("click",e=>{M0(e)||(e.preventDefault(),zn.close(()=>Qd(i.href)))}));var np=(i,e)=>{i.replaceChildren(...[e.d,e.c,e.l].map(t=>{let n=document.createElement("p");return n.textContent=t,n}),(()=>{let t=document.createElement("ul");return t.append(...e.s.map(n=>{let s=document.createElement("li");return s.textContent=n,s})),t})())};ur(".exif[data-of]").forEach(i=>np(i,So(qc)));var vu=Tt("#menu"),ip=i=>{document.body.classList.toggle("menu",i),vu.setAttribute("aria-expanded",i),vu.setAttribute("aria-label",i?"Close menu":"Open menu")};vu.onclick=()=>ip(!document.body.classList.contains("menu"));ur("#nav a").forEach(i=>i.addEventListener("click",()=>ip(!1)));addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("menu")&&(ip(!1),vu.focus())});var b0=()=>{document.body.classList.add("plain","ready"),zn.reset(),Tt("#label").remove(),[So(qc),..._0].forEach((i,e)=>{let t=document.createElement("figure"),n=new Image,s=document.createElement("figcaption"),r=document.createElement("h2"),a=document.createElement("p"),o=document.createElement("div");n.src=Ri(i.f,960),n.alt=i.t,n.width=960,n.height=640,n.loading=e?"lazy":"eager",r.textContent=i.t,a.textContent=i.p,o.className="exif",np(o,i),s.append(r,a,o),t.append(n,s),Tt("#end").append(t)})},ep=!1;tp||new URLSearchParams(location.search).has("simple")?b0():jM().catch(i=>{console.error(i),ep=!0,b0()});async function jM(){let i=Tt("#gl"),e=new eu({canvas:i,antialias:!0,powerPreference:"high-performance"});e.autoClear=!1,i.addEventListener("webglcontextrestored",()=>{try{let E="room-gl",D=Date.now();if(D-(+sessionStorage[E]||0)<2e4)return;sessionStorage[E]=D}catch{}location.reload()}),e.toneMapping=ra,e.setClearColor("#050505");let t=new oi,n=new Rn(47,1,.05,40),s=Math.min(8,e.capabilities.getMaxAnisotropy());n.rotation.order="YXZ";let r=15.5,a=5.4,o=8.2,c=5.625,l=3.75,h=2.55,u=Ai?960:1920,d=Mo.length,f=["floor","wall","desk"],g=0,v=0,m=performance.now(),p=E=>(v++,E.then(D=>(g++,m=performance.now(),D))),_=(E,D)=>fetch(E,{signal:AbortSignal.timeout(2e4)}).then(V=>{if(!V.ok)throw new Error("missing "+E);return V.blob()}).then(V=>createImageBitmap(V,{colorSpaceConversion:"none",premultiplyAlpha:"none",...D})),M=(E,D={})=>{let V=new Fn(E);return V.flipY=!1,V.colorSpace=D.data?ns:cn,V.generateMipmaps=!D.data,V.minFilter=D.data?gn:li,D.tile&&(V.wrapS=V.wrapT=Qi),V.anisotropy=D.data?1:s,V.needsUpdate=!0,V},y=(E,D,V)=>{let Me=document.createElement("canvas");return Me.width=E,Me.height=D,V(Me.getContext("2d")),M(Me)},R=E=>_(`${Pn}l${E}.webp${Un}`,Ai?{resizeWidth:1024,resizeHeight:1024,resizeQuality:"high"}:{}).then(D=>M(D,{data:!0})),T=new dt(new un(2,2),new Nn({toneMapped:!1})),x=new oi,A=new nr(-1,1,1,-1,-1,1),z=new Qn(8,8);x.add(T);let N=E=>{e.initTexture(E),T.material.map=E,T.material.needsUpdate=!0,e.setRenderTarget(z),e.render(x,A),e.setRenderTarget(null)},k=[],C=[],B=[],L=0,j=E=>Promise.all([R(KM[E]),_(Ri(ma[E],960))]).then(([D,V])=>{k[E]=D,C[E]=M(V),B[E]=y(512,512,Me=>{Me.fillStyle="#000",Me.fillRect(0,0,512,512),Me.drawImage(V,128,128,256,256)}),[D,C[E],B[E]].forEach(N)}),$=new iu;$.setMeshoptDecoder(Bg);let W,he=new Promise((E,D)=>{W=setInterval(()=>{performance.now()-m>2e4&&D(new Error("loading stalled"))},1e3)}),P=!!zn.room,K=!1,ee,be,Ue=P?new Promise(E=>{ee=E}):Promise.resolve(),G=new Promise(E=>{be=E}),de,Y=P?new Promise(E=>{de=E}):Ue,ce=E=>{let D=()=>fetch(E,{signal:AbortSignal.timeout(2e4)}).then(V=>{if(!V.ok)throw new Error("missing "+E);return V.arrayBuffer()});return D().catch(D).then(V=>$.parseAsync(V,Pn))},q=(E,D=!0)=>{let V=new Fn(E);return V.flipY=!1,V.colorSpace=ns,V.generateMipmaps=D,V.minFilter=D?li:gn,V.anisotropy=D?s:1,V.needsUpdate=!0,V},_e=innerWidth<innerHeight,Se=[],Ae=[],Oe=()=>{let E=Ae.reduce((D,V)=>D+V,0);return Se.reduce((D,V)=>D+V,0)/E},De=(E,D)=>{let V=Ae.push(D)-1;Se[V]=0;let Me=async()=>{let Te=new AbortController,Ye=setTimeout(()=>Te.abort(),12e3),Mt=()=>{clearTimeout(Ye),Ye=setTimeout(()=>Te.abort(),12e3)},Qe=await fetch(E,{signal:Te.signal});if(Mt(),!Qe.ok)throw new Error("missing "+E);if(!Qe.body)return clearTimeout(Ye),Qe.blob();let yt=Qe.body.getReader(),St=[],nt=0;for(;;){let{done:fn,value:Dt}=await yt.read();if(fn){clearTimeout(Ye);break}Mt(),St.push(Dt),nt+=Dt.length,Se[V]=Math.min(D,nt/1024),m=performance.now(),zn.load(Oe()*.86)}return Se[V]=D,zn.load(Oe()*.86),new Blob(St,{type:Qe.headers.get("content-type")||""})},ge=()=>new Promise(Te=>setTimeout(Te,900)).then(Me);return Me().catch(ge).catch(ge)},Ne=(E,D=1)=>Ai&&D!==1?createImageBitmap(E).then(V=>{let Me=Math.round(V.width*D),ge=Math.round(V.height*D);return V.close(),createImageBitmap(E,{colorSpaceConversion:"none",premultiplyAlpha:"none",resizeWidth:Me,resizeHeight:ge,resizeQuality:"high"})}):createImageBitmap(E,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ht="Japan/IMG_2564",je=r0(e,{phone:Ai,ani:s}),Ce=()=>new Promise(E=>setTimeout(E,0)),Fe=Ai&&await createImageBitmap(new Blob([Uint8Array.from(atob("AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAACJpbG9jAAAAAERAAAEAAQAAAAAA+gABAAAAAAAAABwAAAAjaWluZgAAAAAAAQAAABVpbmZlAgAAAAABAABhdjAxAAAAAA5waXRtAAAAAAABAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAAgAAAAIAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAAAkbWRhdBIACgg4CL9pAQ0GkDIOGsJi5OAAFAAAkDWOOmA="),E=>E.charCodeAt(0))],{type:"image/avif"})).then(E=>(E.close(),!0),()=>!1),ze=Fe?"-s.avif":Ai?"-s.webp":".webp",He=Fe?{a:65,b:47,c:142,d:303,e:250,f:339,g:307,h:72}:Ai?{a:75,b:57,c:173,d:433,e:375,f:492,g:473,h:90}:{a:215,b:162,c:377,d:973,e:1358,f:1605,g:947,h:187},Be=()=>({hero:De(Ri(ht,u),300),full:De(Ri(qc,u),300),...Object.fromEntries(Object.entries(He).map(([E,D])=>[E,De(`${Pn}map/${E}${ze}${Un}`,D)])),city:De(`${Pn}city/city.dat${Un}`,1206),light:De(`${Pn}city/light.webp${Un}`,249),signs:De(`${Pn}city/signs${ze}${Un}`,Fe?237:Ai?544:1229),rooms:De(`${Pn}city/rooms${ze}${Un}`,Fe?37:Ai?60:122),facade:De(`${Pn}city/facade${ze}${Un}`,Fe?74:Ai?188:381)}),Ve,ut,U=1.5,xt=async()=>{let E=Be(),D=E.full.then(Te=>Ne(Te)).then(Te=>q(Te));D.catch(()=>{});let V=14,Me=0,ge=Te=>(Te&&e.initTexture(Te),m=performance.now(),zn.load(.86+.13*Math.min(1,++Me/V)),Ce());await Promise.all(Object.values(E)),Ve=await D,await ge(Ve);{let Te=await Ne(await E.hero);U=Te.width/Te.height,ut=q(Te),je.out.hero.value=ut,await ge(ut)}je.set("pa",Ve);for(let Te in He){let Ye=q(await Ne(await E[Te]));je.set("m"+Te,Ye),await ge(Ye)}for(let[Te,Ye]of[["ts","signs"],["tr","rooms"],["tf","facade"]]){let Mt=q(await Ne(await E[Ye]));je.set(Te,Mt),e.initTexture(Mt)}await ge(),je.lightGrid(await Ne(await E.light)),await je.build(await je.unzip(await E.city)),await ge(),K=!0};P||await Promise.race([he,xt()]);let pt=+Tt("#top").dataset.h,ne=+Tt("#osaka").dataset.h,Z=1.82,ie=.6,ve=E=>Ln((E-2)/1),oe=E=>{let D=Ln((E<1?(E-ie)*pt:(1-ie)*pt+(E-1)*ne)/((1-ie)*pt+(Z-1)*ne)),V=.2,Me=.46,ge=1-V/2-Me/2;return(D<V?D*D/(2*V):D<1-Me?D-V/2:ge-(1-D)*(1-D)/(2*Me))/ge},S=E=>{let D=je.way,V=oe(E);return V>=1?D.L1:Di(D.L0,D.L1,V)},b=E=>je.way.f(S(E)),F=-1;function re(E,D=performance.now()){let V=je.out,Me=1-Ti(.46,.74,E),ge=Math.exp(1.05*Ti(0,.74,E*(1.6-.6*E/.74))),Te=st/U;V.hk.value=Me,V.hd.value=Ti(.3,.58,E),V.fade.value=Ti(.44,.66,E),V.hs.value.set(Math.min(1,Te)/ge,Math.min(1,1/Te)/ge,0,-.02*(1-1/ge)),Me<1?je.draw(S(E),st,F>=0?F:D/1e3%3600,Ve.image.width):je.show()}let J=(E,D,V={})=>{let Me=new oi,ge=new dt(new un(2,2),new Kt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:D,vertexShader:"varying vec2 v;void main(){v=vec2(position.x*.5+.5,.5-position.y*.5);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:E,...V}));return ge.frustumCulled=!1,Me.add(ge),Me},ye={N:96,tx:47,ty:41,near:[[135,62,162,50,155],[69,106,63,130,136],[77,76,94,153,163],[41,138,75,154,152],[72,134,64,43,146]]},pe=ye.N,Q={p:{value:Ve||null},m:{value:null},at:{value:null},nr:{value:null},one:{value:null},r:{value:new Wt},c:{value:1},g:{value:0},th:{value:0},tr:{value:0},rgb:{value:0},hv:{value:new et(-9,-9)}},X=!1,me=null,I=null,ue=J(`varying vec2 v;uniform sampler2D p,m,at,nr,one;uniform vec4 r;uniform vec2 hv;uniform float c,g,th,tr,rgb;const float N=${pe}.;const vec2 TG=vec2(${ye.tx}.,${ye.ty}.);
    void main(){vec2 u=r.xy+v*r.zw,q=u*N,id=floor(q),f=q-id;vec3 k=pow(texture2D(p,u).rgb,vec3(2.2));
      if(g>0.){vec3 a=pow(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))),0).rgb,vec3(2.2));vec3 o=a;
        if(th>0.){int n=int(texelFetch(m,ivec2(clamp(id,vec2(0.),vec2(N-1.))+vec2(N,0.)),0).r*255.+.5);vec3 av=pow(texelFetch(m,ivec2(n,int(N)),0).rgb,vec3(2.2));
          float l=max(0.,log2(240./c));vec2 e=vec2(.5)/vec2(240.,160.)*exp2(min(l,4.)),s=clamp(f,e,1.-e);vec3 t=textureLod(at,(vec2(mod(float(n),11.),floor(float(n)/11.))+s)/vec2(11.,${Math.ceil(Fs.length/11)}.),min(l,4.)).rgb;
          vec2 b=id-TG;if(abs(b.x)<2.5&&abs(b.y)<2.5){vec2 du=vec2(1.)/(c*5.);vec3 h=textureLod(nr,(b+2.+clamp(f,.004,.996))/5.,max(0.,log2(480./c))).rgb;t=mix(t,h,smoothstep(150.,240.,c));if(abs(b.x)+abs(b.y)<.5)t=mix(t,textureLod(one,f,max(0.,log2(1920./c))).rgb,smoothstep(300.,460.,c));}
          t=pow(t,vec3(2.2));vec3 x=t*mix(a/(av+.004),vec3(1.),.25);x=mix(a,x,.5+.35*th);o=mix(a,mix(x,t,tr),th);if(distance(id,hv)<.5)o*=1.25;}
        if(rgb>0.){vec3 bx=vec3(f.x,f.x-1./3.,f.x-2./3.)*3.,aw=vec3(3./c),in_=smoothstep(.09-aw,.09+aw,bx)*smoothstep(.09-aw,.09+aw,1.-bx);float hy=smoothstep(.07-2./c,.07+2./c,min(f.y,1.-f.y));vec3 gl=exp(-pow(abs(bx-.5)*1.25,vec3(2.)))*.10;vec3 led=o*(in_*hy*(2.75-.7*pow(abs(bx-.5)*2.,vec3(2.)))+gl)+vec3(.0016);o=mix(o,led,rgb);}
        float w=clamp(c*.02,.6,7.);vec2 d=min(f,1.-f)*vec2(c,c/1.5);float edge=smoothstep(w*.5-.6,w*.5+.6,min(d.x,d.y));o*=mix(1.,edge,smoothstep(16.,40.,c));k=mix(k,o,g);}
      gl_FragColor=vec4(pow(k,vec3(1./2.2)),1.);}`,Q,{glslVersion:null}),ae=E=>{let D=Math.min(.9090909090909091,.9090909090909091*st/1.5),V=D*1.5/st,Me=pe**-E,ge=D*Me,Te=V*Me,Ye=(Me-1/pe)/(1-1/pe),Mt=Di((ye.tx+.5)/pe,.5,Ye),Qe=Di((ye.ty+.5)/pe,.5,Ye),yt=Yt*nn/(ge*pe),St=Yt/(ge*pe);I={x:Mt-ge/2,y:Qe-Te/2,w:ge,h:Te,css:St},Q.r.value.set(I.x,I.y,ge,Te),Q.c.value=yt;let nt=Yt/(D*pe),fn=St/nt;Q.g.value=X?Ti(1.02,1.35,fn):0,Q.rgb.value=Ti(1.12,1.6,fn)*(1-Ti(2.7,4.3,fn)),Q.th.value=Ti(2.3,3.5,fn),Q.tr.value=Ti(2.9,5.2,fn),e.render(ue,n)},we=[3.84,+Tt("#room").dataset.h,+Tt("#pixels").dataset.h],Ie=E=>E<4?(E-we[0])*we[1]:(4-we[0])*we[1]+(E-4)*we[2],Pe=E=>{let D=Ie(5),V=Ln(Ie(E)/D),Me=V+.56*Math.sin(2*Math.PI*V)/(2*Math.PI),ge=.32,Te=.26,Ye=1-ge/2-Te/2,Mt=yt=>yt*yt*yt*(1-yt/2);return(Me<ge?ge*Mt(Me/ge):Me<1-Te?Me-ge/2:Ye-Te*Mt((1-Me)/Te))/Ye*(Ge+Math.log(pe))},Ge=1,mt=["archive","about","contact"],Re=()=>innerWidth<innerHeight?"t":"w",qe=()=>Promise.all(mt.map(E=>_(`${Pn}panels/${E}-${Re()}.webp${Un}`))),ot=()=>Promise.all([ce(Pn+"room.glb"+Un),R(10),Promise.all(f.map(E=>_(`${Pn}tex/${E}.webp${Un}`))),j(0),j(1),R(`s${Re()}`),qe()]),ke=ot();ke.catch(()=>{});let It=async()=>{},bt=null,Jt=null,Hn=()=>Promise.all([ce(Pn+"cam3.glb"+Un),_(`${Pn}tex/grain.webp${Un}`)]),bn=Ue.then(Hn).catch(()=>new Promise(E=>setTimeout(E,1500)).then(Hn)).then(async E=>(await It(),E)).then(([E,D])=>{let V=q(D);return bt=Wg(e,E,V,Ve),bt.size(st),e.compileAsync?(e.toneMapping=Rr,bt.pose(.5),e.compileAsync(bt.sc,bt.cam).then(()=>(e.toneMapping=ra,V))):V}),Fi=Y.then(()=>Promise.all([bn,_(`${Pn}tex/desk.webp${Un}`),Promise.all(mu.map((E,D)=>_(Ri(E,D%2?u:960)))),document.fonts?Promise.all(['400 40px "Cormorant Garamond"',"400 20px Inter"].map(E=>document.fonts.load(E))).catch(()=>{}):0])).then(async([E,D,V])=>{await It();let Me=V.map(Ye=>q(Ye));for(let Ye of Me)e.initTexture(Ye),await Ce();let ge=l0(e,{desk:M(D),grain:E,photos:Me,notes:mu.map(So),ani:s,phone:Ai,env:bt.sc.environment});ge.place(...bt.copy()),ge.size(st),await Ce();let Te=e.toneMapping;e.toneMapping=Rr;for(let Ye of[[0,0,!1],[1,0,!0],[1,.5,!0],[.5,1,!0]])ge.draw(...Ye),await Ce();e.toneMapping=Te,Q.p.value=Me[3],Jt=ge,Ge=ge.zr}),qn=async()=>{let[E,D,V,Me]=await Promise.all([_(`${Pn}px/map.png${Un}`),_(`${Pn}px/atlas.webp${Un}`),_(Ri(Mo[0],u)),Promise.all(ye.near.flat().map(yt=>_(Ri(Fs[yt].f,480))))]),ge=q(E,!1);ge.minFilter=ge.magFilter=mn;let Te=document.createElement("canvas");Te.width=2400,Te.height=1600;let Ye=Te.getContext("2d");Me.forEach((yt,St)=>{let nt=Math.max(480/yt.width,320/yt.height),fn=yt.width*nt,Dt=yt.height*nt;Ye.save(),Ye.beginPath(),Ye.rect(St%5*480,Math.floor(St/5)*320,480,320),Ye.clip(),Ye.drawImage(yt,St%5*480+(480-fn)/2,Math.floor(St/5)*320+(320-Dt)/2,fn,Dt),Ye.restore()}),Q.m.value=ge,Q.at.value=q(D),Q.nr.value=q(Te),Q.one.value=q(V),[ge,Q.at.value,Q.nr.value,Q.one.value].forEach(yt=>e.initTexture(yt));let Mt=document.createElement("canvas");Mt.width=E.width,Mt.height=E.height;let Qe=Mt.getContext("2d",{willReadFrequently:!0});Qe.drawImage(E,0,0),me=Qe.getImageData(0,0,Mt.width,Mt.height),X=!0};clearInterval(W);let ct=null,An=(E,D,V,Me,ge,Te,Ye)=>{L=1;let Mt=Object.fromEntries(f.map((kt,wt)=>[kt,M(V[wt],{tile:!0})])),Qe=kt=>({value:kt}),yt={A:Qe(C[0]),B:Qe(C[1]),PA:Qe(B[0]),PB:Qe(B[1]),LA:Qe(k[0]),LB:Qe(k[1]),LP:Qe(D),LS:Qe(Te),QA:Qe(new O(1,1,1)),QB:Qe(new O(1,1,1)),m:Qe(0),wl:Qe(.7),sl:Qe(0),LK:Qe(y(1,1,kt=>kt.fillRect(0,0,1,1))),kl:Qe(0),LM:Qe(y(1,1,kt=>kt.fillRect(0,0,1,1))),ml:Qe(0),PT:Qe(null),dm:Qe(1),rd:Qe(0),pg:Qe(new Wt)},St=`uniform sampler2D PA,PB,LA,LB,LP,LS,LK,LM,PT; uniform float m,wl,sl,kl,ml,dm,rd; uniform vec3 QA,QB; uniform vec4 pg; const float PX_=${(a-.4).toFixed(2)}; const vec3 PC=vec3(0.,${h},${-r+.02}); const vec2 PS=vec2(${c},${l});
    vec3 dec(vec3 v){ return v*v*v*8.; } vec3 pad(vec2 u,float l){ u=.5+(vec2(u.x,1.-u.y)-.5)*.5; return mix(textureLod(PA,u,l).rgb,textureLod(PB,u,l).rgb,m); }`,nt=kt=>new Kt({uniforms:{...yt,map:Qe(kt.map||null),tint:Qe(new at(...kt.tint||[1,1,1])),sc:Qe(new et(...kt.sc||[1,1])),fl:Qe(0)},defines:{...kt.page&&{PAGE:1},...kt.map&&{MAP:1},...kt.gloss&&{GLOSS:kt.gloss.toFixed(3),ROUGH:kt.rough.toFixed(3)}},vertexShader:"attribute vec2 uv1; varying vec3 vP,vN; varying vec2 vU,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vU=uv; vL=uv1; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`${St} uniform sampler2D map; uniform vec3 tint; uniform vec2 sc; uniform float fl; varying vec3 vP,vN; varying vec2 vU,vL;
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
      gl_FragColor=vec4(c*dm,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),fn={floor:nt({map:Mt.floor,sc:[.42,.42],tint:[1.5,1.45,1.4],gloss:6.5,rough:.017}),wall:nt({map:Mt.wall,sc:[.55,.55],tint:[1.6,1.6,1.6],gloss:.8,rough:.1}),rib:nt({tint:[.05,.047,.045],gloss:1.5,rough:.06}),desk:nt({map:Mt.desk,sc:[.6,.9],tint:[1.25,1.2,1.15],gloss:1.1,rough:.05}),dark:nt({tint:[.02,.02,.021],gloss:.8,rough:.08}),paper:nt({tint:[.6,.57,.52]}),box:nt({map:Mt.desk,sc:[.6,.9],tint:[1.1,1.05,1]}),seat:nt({tint:[.055,.052,.05],gloss:.9,rough:.1}),steel:nt({tint:[.42,.41,.39],gloss:1.6,rough:.05}),ring:nt({tint:[.03,.03,.031],gloss:1.2,rough:.07}),brass:nt({tint:[.46,.33,.17],gloss:2.4,rough:.05}),lamp:nt({tint:[.8,.7,.56]}),shade:nt({tint:[.1,.115,.1],gloss:2,rough:.05}),leather:nt({tint:[.03,.022,.018],gloss:.6,rough:.1}),cloth1:nt({tint:[.16,.19,.24]}),cloth2:nt({tint:[.24,.15,.09]})},Dt={};E.scene.updateMatrixWorld(!0),E.scene.traverse(kt=>{if(kt.isMesh){let wt=kt.material.name;kt.material=fn[wt]||fn.dark,Dt[wt]=kt}}),t.add(E.scene);let At=new Kt({uniforms:yt,toneMapped:!1,vertexShader:"varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D A,B; uniform float m,dm; varying vec2 vU;
    void main(){ gl_FragColor=vec4(mix(texture2D(A,vU).rgb,texture2D(B,vU).rgb,m)*dm,1.);
#include <colorspace_fragment>
}`}),vt=new dt(new un(c,l),At);vt.position.set(0,h,-r+.02),t.add(vt);let rn=new dt(new un(c*1.9,l*1.9),new Kt({transparent:!0,depthWrite:!1,blending:na,toneMapped:!1,uniforms:yt,vertexShader:"varying vec2 vU; void main(){ vU=.5+(uv-.5)*1.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${St} varying vec2 vU; void main(){ vec2 d=max(abs(vU-.5)-.5,0.); float o=step(1e-6,d.x+d.y); vec3 c=pad(vU,4.5)*.5+pad(vU,5.8)*.5; vec2 e=smoothstep(.95,.6,abs(vU-.5)); gl_FragColor=vec4(pow(c,vec3(.6))*.20*o*e.x*e.y*dm,1.); }`}));rn.position.set(0,h,-r+.1),t.add(rn);let dn=a-.4,on=new en,vi=new Nn({color:"#0d0c0b"}),jt=new Nn({color:"#2b2621"}),hs=new Nn({color:new at(2.2,1.65,1.05)});t.add(on);let Bs=[],Yi=(kt,wt)=>{let Gn=M(kt),qi=new en,Ci=new Kt({toneMapped:!1,uniforms:{map:Qe(Gn),k:Qe(1)},vertexShader:"varying vec2 vU; void main(){ vU=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float k; varying vec2 vU; void main(){ gl_FragColor=vec4(texture2D(map,vU).rgb*k,1.);
#include <colorspace_fragment>
}`}),zs=new dt(new un(wt.w,wt.h),Ci),xi=(ba,Ur,_a,mr,Qc,Mu,el)=>{let Hs=new dt(new Wn(ba,Ur,_a),el);return Hs.position.set(mr,Qc,Mu),qi.add(Hs),Hs},wn=.035;zs.position.z=.012,qi.add(zs),xi(wt.w+wn*2,wt.h+wn*2,.1,0,0,-.055,vi);for(let[ba,Ur,_a,mr]of[[wt.w+wn*2,wn,0,wt.h/2+wn/2],[wt.w+wn*2,wn,0,-wt.h/2-wn/2],[wn,wt.h,wt.w/2+wn/2,0],[wn,wt.h,-wt.w/2-wn/2,0]])xi(ba,Ur,.03,_a,mr,.01,jt);return xi(wt.w*.46,.045,.045,0,wt.h/2+.2,.17,jt),xi(wt.w*.43,.012,.028,0,wt.h/2+.173,.175,hs),xi(.02,.02,.22,0,wt.h/2+.19,.06,jt),qi.userData={pic:zs,M:Ci,t:Gn,w:wt.w,h:wt.h},e.initTexture(Gn),qi},Vi=kt=>{on.clear();let wt=ui();Bs=kt.map((Ci,zs)=>{let xi=Yi(Ci,wt);return xi.position.set(dn,wt.y,wt.z[zs]),xi.rotation.y=-Math.PI/2,on.add(xi),xi});let Gn=wt.z[2]-wt.z[0]+wt.w,qi=y(1024,Math.max(64,Math.round(1024*wt.h/Gn)),Ci=>{Ci.fillStyle="#000",Ci.fillRect(0,0,1024,1024),kt.forEach((zs,xi)=>{let wn=1024/Gn;Ci.drawImage(zs,(wt.z[xi]-wt.z[0])*wn,0,wt.w*wn,wt.h*wn)})});qi.flipY=!1,yt.PT.value=qi,yt.pg.value.set((wt.z[0]+wt.z[2])/2,Gn,wt.y,-wt.h),on.updateMatrixWorld(!0)};Vi(Ye),[D,Te,...Object.values(Mt)].forEach(kt=>e.initTexture(kt));let Wi=new dt(new lc(.17,.2,56),new Nn({color:"#E8E0D0",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Wi.rotation.x=-Math.PI/2,Wi.position.y=.012,Wi.visible=!1,t.add(Wi);let ii=[];return{U:yt,room:nt,common:St,wallP:vt,parts:Dt,hang:Vi,behind:(kt,wt)=>{let Gn=Yi(kt,{w:2.2,h:1.4666666666666668});Gn.position.set((wt-1)*2.58,2.55,-.06),Gn.rotation.y=Math.PI,t.add(Gn),Gn.updateMatrixWorld(!0),ii[wt]=Gn,N(Gn.userData.t)},glow:kt=>{N(kt),yt.LK.value=kt},ring:Wi,backs:ii,get panels(){return Bs}}},ui=()=>{let E=st<1,D=E?1.02:2.45,V=E?D*844/390:D*900/1440,Me=E?.2:.34,ge=-o;return{w:D,h:V,y:E?2.48:2.55,z:[-1,0,1].map(Te=>ge+Te*(D+Me)),span:D*3+Me*2}},Yt,Pt,st,nn=1,ln=[],_n=[],Gi=E=>D=>{let V=0;for(;V<E.length-2&&D>E[V+1][0];)V++;let Me=E[V],ge=E[V+1],Te=Ln((D-Me[0])/(ge[0]-Me[0])),Ye=Te*Te*Te*(Te*(Te*6-15)+10);return Me.map((Mt,Qe)=>Di(Mt,ge[Qe],Ye))},fi=()=>{Yt=i.clientWidth,Pt=i.clientHeight,st=Yt/Pt,e.setPixelRatio(nn),e.setSize(Yt,Pt,!1);let E=st<1?60:47,D=Math.tan(E*Math.PI/360),V=r-.02,Me=V-Math.min(l/1.1,c/1.1/st)/(2*D),ge=Math.max(7.9,c*(st<1?1.41:1.05)/(2*D*st)),Te=st<1?ge:Math.max(ge,c/Math.max(.3,1-2*Math.min(330,Yt*.3)/Yt)/(2*D*st)),Ye=Math.max(.35,r-Te),Mt=ge>r-.37?2*Math.atan(c*(st<1?1.41:1.05)/(2*st*(r-.37)))*180/Math.PI:E,Qe=st<1?1.45:2.2;je.size(i.width,i.height,st),bt&&bt.size(st),st<1!==_e&&(_e=st<1,ct&&Promise.all([qe(),R(`s${Re()}`)]).then(([vt,rn])=>{ct.hang(vt),ct.U.LS.value=rn}).catch(()=>{}));let yt=ui(),St=-3.9,nt=a-.4-St,fn=Math.max(yt.span*1.1/2/(nt*st),yt.h*(st<1?1.5:1.75)/2/nt),Dt=2*Math.atan(fn)*180/Math.PI;_n=vt=>{let rn=At(vt),dn=Ln((vt-Mn[0])/(Mn[1]-Mn[0])),on=dn*dn*dn*(dn*(dn*6-15)+10);return on<=0?rn:[vt,Di(rn[1],o,on),Di(rn[2],yt.y-(st<1?.3:.12),on),2*Math.atan(Di(Math.tan(rn[3]*Math.PI/360),fn,on))*180/Math.PI,St*on,-Math.PI/2*on]};let At=Gi([[5,Me,h,E],[5.56,Ye,Qe,Mt],[9,Ye,Qe,Mt]]);Jt&&(Jt.size(st),Ge=Jt.zr),ln=ur("main section").map(vt=>(vt.style.height=vt.dataset.h+"vh",{e:vt,caps:ur(".cap",vt).map(rn=>({c:rn,a:+(rn.dataset.in||0),b:+(rn.dataset.out||1),o:-1}))})),ln.forEach(vt=>{vt.y=vt.e.offsetTop,vt.h=vt.e.offsetHeight})},Jn=[Math.min(devicePixelRatio||1,Ai?2:1.75),1.4,1.15,.95,.78].filter((E,D,V)=>!D||E<V[0]),yn=0,di=0,pi=0;nn=Jn[0],fi();let os=new URLSearchParams(location.search).has("full"),w=E=>{os||(di=Ln(di+(E>21?E/16:-1.2),0,200),di>90&&yn<Jn.length-1&&(nn=Jn[++yn],di=0,je.level(yn),fi()))};addEventListener("resize",()=>{(i.clientWidth!==Yt||i.clientHeight!==Pt)&&fi()});let H=E=>{let D=ln.length-1;for(let V=D;V>=0;V--)if(E>=ln[V].y)return V+Ln((E-ln[V].y)/(V===D?Math.max(1,ln[V].h-innerHeight):ln[V].h));return 0},le=E=>{let D=Math.min(ln.length-1,Math.floor(E));return ln[D].y+(E-D)*(D===ln.length-1?ln[D].h-innerHeight:ln[D].h)},se=+Tt("#camera").dataset.h,te=+Tt("#room").dataset.h,We=[3.42,3.8],rt=E=>{let D=E<3?(E-3)*se:(E-3)*te,V=Ln((D+34)/(34+.37*te)),Me=V*V*V*(V*(V*6-15)+10),ge=Ln((E-We[0])/(We[1]-We[0])),Te=Di(-.06,1,Me),Ye=E>we[0]?1-Pe(E)/Ge:1;return[E>we[0]?Ye:Te,Di(ge,ge*ge*(3-2*ge),.5)]},Ee=0,Xe=0,tt=0,ft=null,Le={u:0,on:!1},lt=.3,Vt=[6,7],Mn=[8.16,8.86],sn=E=>Vt.reduce((D,V)=>D+Ln((E-V)/lt),0),Qt=()=>Math.round(Math.min(sn(Ee),L))%d,qt={on:!1,a:2,b:2,t0:0,at:2,busy:!1,now(){let E=Ln((performance.now()-this.t0)/650);return E>=1&&(this.a=this.b),{a:this.a,b:this.b,m:this.a===this.b?0:E*E*(3-2*E)}},async to(E,D){if(this.busy||E===this.b)return!1;this.busy=!0;let V=!1;try{await D(),this.a=this.b,this.b=E,this.t0=performance.now(),typeof E=="number"&&(this.at=E),this.on=V=!0,vn()}catch{}return setTimeout(()=>{this.busy=!1},V?660:0),V},go(E){let D=(this.at+E+ma.length)%ma.length;return this.to(D,()=>C[D]?0:j(D))},file(){return typeof this.b=="string"?this.b.slice(2):ma[this.b]}},it=(()=>{let E=[...new Set(Fs.map(Dt=>Dt.c))],D=E.flatMap(Dt=>{let At=Fs.filter(vt=>vt.c===Dt);return[...At.filter(vt=>vt.w>=vt.h),...At.filter(vt=>vt.w<vt.h)]}),V=Ai?960:1620,Me=V/1.5,ge=new Map,Te={},Ye=new O(1,1,1),Mt={},Qe=0,yt=Dt=>{let At=document.createElement("canvas");At.width=12,At.height=8;let vt=At.getContext("2d",{willReadFrequently:!0});vt.drawImage(Dt,0,0,12,8);let rn=vt.getImageData(0,0,12,8).data,dn=[0,0,0];for(let on=0;on<rn.length;on+=4)for(let vi=0;vi<3;vi++)dn[vi]+=(rn[on+vi]/255)**2.2/96;return dn.map(on=>on+.004)},St=Dt=>{let At=D[(Dt+D.length)%D.length],vt="b:"+At.f;if(ge.has(vt))return ge.get(vt);let rn=_(Ri(At.f,u)).then(dn=>{let on=document.createElement("canvas");on.width=V,on.height=Me;let vi=on.getContext("2d"),jt=Math.min(V/dn.width,Me/dn.height),hs=dn.width*jt,Bs=dn.height*jt;vi.imageSmoothingQuality="high",vi.fillStyle="#040404",vi.fillRect(0,0,V,Me),vi.drawImage(dn,(V-hs)/2,(Me-Bs)/2,hs,Bs),dn.close();let Yi=yt(on),Vi=0,Wi=1e9;ma.forEach(($e,Ut)=>{if(!k[Ut]||!C[Ut])return;let kt=Te[Ut]||(Te[Ut]=yt(C[Ut].image)),wt=Yi.reduce((Gn,qi,Ci)=>Gn+Math.log(qi/kt[Ci])**2,0);wt<Wi&&(Wi=wt,Vi=Ut)});let ii=Te[Vi];Mt[vt]=new O(...Yi.map(($e,Ut)=>Ln($e/ii[Ut],.25,3))),C[vt]=M(on),B[vt]=y(512,512,$e=>{$e.fillStyle="#000",$e.fillRect(0,0,512,512),$e.drawImage(on,128,128,256,256)}),k[vt]=k[Vi],N(C[vt]),N(B[vt])});return rn.catch(()=>ge.delete(vt)),ge.set(vt,rn),rn},nt=()=>{let Dt=new Set([-1,0,1,2].map(At=>"b:"+D[(Qe+At+D.length)%D.length].f));for(let At of ge.keys())!Dt.has(At)&&At!==qt.a&&At!==qt.b&&C[At]&&(C[At].dispose(),B[At].dispose(),delete C[At],delete B[At],delete k[At],delete Mt[At],ge.delete(At))},fn=async Dt=>{await new Promise(At=>setTimeout(At,720)),await St(Qe+Dt).catch(()=>{}),await St(Qe-Dt).catch(()=>{}),nt()};return{list:D,q:Dt=>Mt[Dt]||Ye,get now(){return D[Qe]},get at(){return Qe},begin(){let Dt=qt.file(),At=D.findIndex(vt=>vt.f===Dt);if(Qe=Math.max(0,At),fn(1),At<0)return this.show(0,1)},async show(Dt,At=1){Dt=(Dt+D.length)%D.length;let vt=Qe;if(qt.busy)return!1;Qe=Dt;let rn=await qt.to("b:"+D[Dt].f,()=>St(Dt));return rn?fn(At):Qe=vt,rn},step(Dt){return this.show(Qe+Dt,Dt)},get nextC(){return E[(E.indexOf(D[Qe].c)+1)%E.length]},skip(){return this.show(D.findIndex(Dt=>Dt.c===this.nextC))}}})(),vn=()=>{};function Et(E){e.clear();let D=ct&&ct.U,V=E>=we[0]&&E<5?Pe(E)-Ge:-1,Me=V>0;if(E>2.79&&E<5&&Jt&&!Me){let Te=e.toneMapping;e.toneMapping=Rr,Jt.draw(...rt(E),E>=3),e.toneMapping=Te}if(E>=5&&ct){let Te=sn(E);Te=Math.min(Te,L);let Ye=Math.min(d-1,Math.floor(Te)),Mt=(Ye+1)%d,Qe=C[Mt]?Mt:Ye,yt=Te-Ye;if(D.A.value=C[Ye],D.B.value=C[Qe],D.PA.value=B[Ye],D.PB.value=B[Qe],D.LA.value=k[Ye],D.LB.value=k[Qe],D.m.value=yt*yt*(3-2*yt),D.QA.value=D.QB.value=it.q(0),qt.on){let nt=qt.now();D.A.value=C[nt.a],D.B.value=C[nt.b],D.PA.value=B[nt.a],D.PB.value=B[nt.b],D.LA.value=k[nt.a],D.LB.value=k[nt.b],D.QA.value=it.q(nt.a),D.QB.value=it.q(nt.b),D.m.value=nt.m}let St=_n(E);if(D.sl.value=Ti(8,8.7,E)*2.2,n.position.set(St[4]||0,St[2],-St[1]),n.rotation.set(0,St[5]||0,0),n.fov=St[3],n.aspect=st,ft||Xn>.001){let nt=ft?ft.at():{p:bu(0),e:.2*Xn*Xn*(3-2*Xn)};n.position.lerp(nt.p,nt.e),n.fov=2*Math.atan(Math.tan(St[3]*Math.PI/360))*180/Math.PI}Le.u>0&&Le.pose(),n.updateProjectionMatrix(),n.updateMatrixWorld(),e.render(t,n)}Me?ae(Math.min(1,V/Math.log(pe))):I=null,!K&&E<3?e.clear():E<2?re(E):E<3&&(bt?(bt.pose(ve(E)),e.toneMapping=Rr,e.clearDepth(),e.render(bt.sc,bt.cam),e.toneMapping=ra):re(1.999));let ge=E>=5&&!ct||E>2.86&&E<5&&!Jt||E>2.02&&E<3&&!bt||E<3&&!K;ge!==ys&&(ys=ge,document.body.classList.toggle("wait",ge))}let ys=!1,On=new xc,fr=new O,cs=()=>{let E=fr.set(-c/2,l/2,0).applyMatrix4(ct.wallP.matrixWorld).project(n).clone(),D=fr.set(c/2,-l/2,0).applyMatrix4(ct.wallP.matrixWorld).project(n),V=(E.x+1)/2*Yt,Me=(1-E.y)/2*Pt;return{x:V,y:Me,w:(D.x+1)/2*Yt-V,h:(1-D.y)/2*Pt-Me}};function ls(E,D){if(Ee>=Z-.01&&Ee<2.03)return{f:qc,a:1.5,rect:()=>{let Te=Math.max(Yt/1.5,Pt);return{x:(Yt-Te*1.5)/2,y:(Pt-Te)/2,w:Te*1.5,h:Te}}};if(I){let Te=(St,nt,fn,Dt)=>()=>I?{x:(St-I.x)/I.w*Yt,y:(nt-I.y)/I.h*Pt,w:fn/I.w*Yt,h:Dt/I.h*Pt}:null;if(!me||Q.g.value<.5){let St=I.x+(E+1)/2*I.w,nt=I.y+(1-D)/2*I.h;return St<0||nt<0||St>1||nt>1?null:{f:mu[3],a:1.5,rect:Te(0,0,1,1)}}let Ye=Math.floor((I.x+(E+1)/2*I.w)*pe),Mt=Math.floor((I.y+(1-D)/2*I.h)*pe);if(Ye<0||Mt<0||Ye>=pe||Mt>=pe)return null;let Qe=me.data[(Mt*me.width+Ye+pe)*4],yt=Fs[Qe];return{f:yt.f,a:yt.w/yt.h,cell:[Ye,Mt],rect:Te(Ye/pe,Mt/pe,1/pe,1/pe)}}if(Ee>=3.2&&Ee<5&&Jt){let Te=Jt.hit(E,D,Yt,Pt);return Te&&{f:mu[Te.n],a:1.5,rect:Te.rect}}if(Ee<5||Ee>8.2||!ct)return null;let{wallP:V,parts:Me}=ct;On.setFromCamera(fr.set(E,D,0),n);let ge=On.intersectObjects([V,...Object.values(Me)],!1)[0];return ge&&ge.object===V?{f:Mo[Qt()],a:1.5,rect:cs}:null}let Bt=new et,kn=!1,mi=null;addEventListener("pointermove",E=>{Bt.set(E.clientX/Yt*2-1,1-E.clientY/Pt*2),kn=E.pointerType==="mouse"},{passive:!0}),addEventListener("pointerdown",E=>{mi=[E.clientX,E.clientY]}),addEventListener("click",E=>{if(E.target.closest("a,button,#view,#label,#credit,#panels,#jump")||ep||!mi||Math.hypot(E.clientX-mi[0],E.clientY-mi[1])>8||E.target.closest("#dots,#card,#tour,#print"))return;let D=ls(E.clientX/Yt*2-1,1-E.clientY/Pt*2);if(Le.on)return Le.tap(E);D&&(Os(),jd(D.f,D.a,D.rect))});let Sn={top:0,end:9},Dn=Tt("#play"),gi=!1,Us=0,wo=E=>{Le.drop&&Le.drop(),scrollTo(0,E),Xe=scrollY,tt=0,Ee=H(Xe)},Os=()=>{gi&&(gi=!1,Dn.textContent="Play")};Dn.onclick=()=>{if(gi)return Os();gi=!0,Dn.textContent="Pause",Us=scrollY,H(Us)>8.95&&(wo(0),Us=0)};for(let E of["wheel","touchstart"])addEventListener(E,Os,{passive:!0});addEventListener("keydown",E=>{/Arrow|Page|Home|End/.test(E.key)&&Os()}),ur('a[href="#top"]').forEach(E=>E.addEventListener("click",D=>{D.preventDefault(),Os(),zn.wipe(()=>wo(0))}));let xu=ur("#panels a"),sp=new O,rp=E=>{let{w:D,h:V}=E.userData,Me=sp.set(-D/2,V/2,.012).applyMatrix4(E.matrixWorld).project(n).clone(),ge=sp.set(D/2,-V/2,.012).applyMatrix4(E.matrixWorld).project(n);return{x:(Me.x+1)/2*Yt,y:(1-Me.y)/2*Pt,w:(ge.x-Me.x)/2*Yt,h:(Me.y-ge.y)/2*Pt}},S0=()=>{let E=ct&&Ee>8.74,D=E?Ti(8.74,8.88,Ee)*(ft?0:Ln(1-Le.u*4)):0,V=Tt("#panels");V.style.opacity=D,V.classList.toggle("live",D>.02),Tt("#credit").style.opacity=D,Tt("#credit").classList.toggle("live",D>.02);{let Me=D*(1-Ln(Xn*6)),ge=Tt("#look");ge.style.opacity=Me,ge.classList.toggle("live",Me>.3)}D>0&&ct.panels.forEach((Me,ge)=>{let Te=rp(Me),Ye=xu[ge];Ye.style.transform=`translate(${Te.x.toFixed(1)}px,${Te.y.toFixed(1)}px)`,Ye.style.width=Te.w.toFixed(1)+"px",Ye.style.height=Te.h.toFixed(1)+"px"})},bu=E=>{let D=ct.panels[E],{w:V,h:Me}=D.userData,ge=Math.tan(_n(9)[3]*Math.PI/360),Te=Math.min(V/(2*ge*st),Me/(2*ge))*.998;return new O(a-.412-Te,D.position.y+Me/2-ge*Te,D.position.z)},Jc=E=>E*E*E*(E*(E*6-15)+10),ap=(E,D,V,Me=0)=>{let ge=ct.panels[E],Te=performance.now(),Ye=950,Mt=bu(E),Qe=!1;ft={at:()=>{let yt=Ln((performance.now()-Te)/Ye),St=D>0?yt:1-yt,nt=Me?Di(Me,1,yt*yt*(3-2*yt)):Jc(St);return ge.userData.M.uniforms.k.value=1,yt>=1&&!Qe&&(Qe=!0,D<0&&(ft=null),V&&V()),{p:Mt,e:nt}}}},_u=(E,D)=>{ft||!ct||(Os(),ap(E,1,()=>{try{sessionStorage["room-in"]=E}catch{}setTimeout(()=>Qd(xu[E].href),30)},D))};xu.forEach((E,D)=>{E.addEventListener("click",Me=>{M0(Me)||(Me.preventDefault(),_u(D))});let V=Me=>()=>{ct&&ct.panels[D]&&!ft&&(ct.panels[D].userData.M.uniforms.k.value=Me)};E.addEventListener("pointerenter",V(1.25)),E.addEventListener("focus",V(1.25)),E.addEventListener("pointerleave",V(1)),E.addEventListener("blur",V(1))}),addEventListener("pageshow",E=>{E.persisted&&(zn.reset(),ft&&ap(+(sessionStorage["room-in"]||0),-1))});let Xn=0,ni=0,Ms=!1,Eo=0,Xc=0,Nr=null,ks=Tt("#pull"),op=Tt("span",ks),w0=Tt(".v",ks),va=()=>!Le.on&&Le.u===0&&H(scrollY)>8.998&&Ee>8.97;addEventListener("wheel",E=>{let D=performance.now(),V=D-Eo;if(Eo=D,!va()||!Tn.hidden||ft||E.ctrlKey){ni=0,Ms=!1;return}if(E.deltaY<0){ni=Math.max(0,ni+E.deltaY/500);return}if(!Ms&&V<140&&D-Xc<900)return;Ms=!0;let Me=E.deltaMode===1?33:E.deltaMode===2?innerHeight:1;ni=Math.min(1,ni+Math.min(110,E.deltaY*Me)/1e3)},{passive:!0}),addEventListener("touchstart",E=>{Nr=null,ni=0,Ms=E.touches.length===1&&!E.target.closest("#parts,#view")},{passive:!0}),addEventListener("touchmove",E=>{if(!Ms||ft||!Tn.hidden)return;if(!va()){Nr=null,ni=0;return}let D=E.touches[0].clientY;Nr===null&&(Nr=D),ni=Ln((Nr-D-12)/(innerHeight*.3))},{passive:!0});let yu=()=>{let E=Xn>.97&&ni>=1;Ms=!1,Nr=null,ni=0,E&&_u(0,.2)};addEventListener("touchend",()=>{Ms&&yu()},{passive:!0}),addEventListener("touchcancel",()=>{Ms=!1,ni=0});let Kc=!1;addEventListener("keydown",E=>{!/^(ArrowDown|PageDown| )$/.test(E.key)||!va()||!Tn.hidden||E.target.closest("a,button")||performance.now()-Xc<500||(Kc=Ms=!0,ni=Math.min(1,ni+(E.repeat?.045:.2)))}),addEventListener("keyup",()=>{Kc&&(Kc=!1,yu())});let E0=E=>{let D=performance.now();if(va()||(Xc=D),Ms&&!Kc&&Nr===null&&Eo&&D-Eo>240&&(Eo=0,yu()),ft){ks.style.opacity=0,Xn=0;return}Xn+=Ln((ni-Xn)*(1-Math.exp(-E/110)),-.05,E/480),Xn<.001&&!ni&&(Xn=0),ni>=1&&Xn>.985&&(Xn=1);let V=va()&&!Xn&&D-Xc>700?1:0;ks._o=(ks._o||0)+((Xn?1:V*.85)-(ks._o||0))*(1-Math.exp(-E/120)),ks.style.opacity=ks._o.toFixed(3),w0.style.strokeDashoffset=(1-Xn).toFixed(4);let Me=Xn>.97;ks.classList.toggle("full",Me);let ge=Me?"Let go to open the Archive":"Keep scrolling for the Archive";op.textContent!==ge&&(op.textContent=ge)};{let D=[-1.5,1.7,-o],V=-Math.PI/2,Me=Tt("#look"),ge=Tt("#roam"),Te=Tt("span",ge),Ye=Tt("#roam > button"),Mt=matchMedia("(hover: none)").matches,Qe=Mt?2.2:1.8,yt=5.2;Te.textContent=Mt?"Drag to look around. Tap the floor to walk, tap things to use them.":"Scroll or drag to look around. Click the floor to walk, click things to use them.";let St=new O,nt=new O,fn=new O,Dt=new O,At=V,vt=V,rn=0,dn=0,on=0,vi=0,jt=null,hs=null,Bs=null,Yi=0,Vi=0,Wi=0,ii=null,$e=null,Ut=null,kt=null,wt=5.2,Gn=null,qi=(fe,xe,Je,Ke,Lt)=>{let $t=fe-xe,Xt=(Je+Ke*$t)*Lt,hn=Math.exp(-Ke*Lt);return[xe+($t+Xt)*hn,(Je-Ke*Xt)*hn]},Ci=()=>Math.tan((st<1?72:56)*Math.PI/360),zs=()=>{if($e&&$e.lens)return $e.lens();let fe=Ci();if($e||st>=1)return fe;let xe=Math.abs(Math.atan2(Math.sin(At),Math.cos(At)));return Di(fe,Ln(c*1.05/(2*(r+St.z)*st),fe,.95),1-Ti(.25,.85,xe))},xi=fe=>At+((fe-At+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,wn=async()=>{for(let fe=0;fe<250;fe++){if(performance.now()-$c>350&&Math.abs(tt)<4&&!ft&&(Le.on?Le.u===1&&!jt&&Math.abs(on)+Math.abs(vi)+fn.length()<.03:!Le.u))return;await new Promise(Je=>setTimeout(Je,60))}},ba=[[-1.35,-4.75,1.05],[-.35,-5.15,1],[1.55,-6.3,.75],[-4,-12,.85],[3.6,-11.7,.85],[-.65,-9.15,.62],[0,-9.15,.62],[.65,-9.15,.62]],Ur=(fe,xe)=>(xe=Ln(xe,st<1?-8.28:-9.8,st<1?-3.4:-3.1),[Ln(fe,xe<-6.2?-2.1:-3.5,2),xe]),_a=(fe,xe)=>ba.some(([Je,Ke,Lt])=>Math.hypot(fe-Je,xe-Ke)<Lt-.001),mr=(fe,xe)=>{[fe,xe]=Ur(fe,xe);for(let Je=0;Je<4;Je++){for(let[Ke,Lt,$t]of ba){let Xt=fe-Ke,hn=xe-Lt,Ni=Math.hypot(Xt,hn)||.001;Ni<$t&&(fe=Ke+Xt/Ni*$t,xe=Lt+hn/Ni*$t)}[fe,xe]=Ur(fe,xe)}if(_a(fe,xe))for(let Je=.2;Je<4;Je+=.2)for(let Ke=0;Ke<16;Ke++){let Lt=Ur(fe+Math.cos(Ke*.3927)*Je,xe+Math.sin(Ke*.3927)*Je);if(!_a(...Lt))return Lt}return[fe,xe]},Qc=(fe,xe)=>{let[Je,Ke]=mr(fe,xe);$e&&Co(),nt.set(Je,1.7,Ke),wt=yt},Mu=()=>(Ut||(Ut=v0({R:e,scene:t,ready:ct,src:Ri,image:_,tex:M,note:So,deck:it,title:xe=>{let Je=So(xe);return Je?Je.t:Yd(xe)},LIB:Fs,ani:s,phone:Ai,calm:wn,W:a,root:Pn,V:Un,pages:Kd,open:(xe,Je,Ke)=>jd(xe,Je,Ke||(()=>null)),rect:(xe,Je,Ke)=>nl(xe,Je,Ke),asp:()=>st,tan:Ci,slide:{go:xe=>qt.go(xe),home:()=>typeof qt.b=="string"?qt.go(0):0,get at(){return qt.at},rect:()=>nl(ct.wallP,c,l)()},again:()=>$e&&Ro($e),leave:xe=>zn.close(()=>Qd(xe)),shot:U0,gear:async()=>{let[xe,Je,Ke,Lt,$t]=await Promise.all([fetch(`${Pn}gear.bin${Un}`,{signal:AbortSignal.timeout(6e4)}).then(hn=>{if(!hn.ok)throw new Error("gear");return hn.arrayBuffer()}),_(`${Pn}lshelf.webp${Un}`),_(Ri("Japan/IMG_5931",480)),_(`${Pn}tex/desk.webp${Un}`),_(`${Pn}tex/grain.webp${Un}`)]);await wn();let Xt=h0(xe);return await Ce(),u0(e,Xt,{desk:M(Lt),grain:q($t),light:M(Je,{data:!0}),screen:M(Ke),ani:s})},dark:()=>Promise.all([ce(Pn+"dark.glb"+Un),R("dk"),R("dr")]),body:()=>bt.copy()[0]}),Ut.AL.on=vn,Ut.DK.api.on=()=>$e&&$e.id==="darkroom"&&(Ro($e),vn()),Ut.all.then(async()=>{await wn(),e.compileAsync&&await e.compileAsync(t,n).catch(()=>{}),vp()})),Ut.all);Le.load=()=>Bs||!ct||(Bs=bn.catch(()=>{}).then(wn).then(()=>Promise.all([R("bk"),R("lp"),...x0.map(fe=>_(Ri(fe,960)))])).then(async([fe,xe,...Je])=>{N(xe),ct.U.LM.value=xe;for(let Ke=0;Ke<Je.length;Ke++)await wn(),ct.behind(Je[Ke],Ke),await new Promise(Lt=>setTimeout(Lt,60));await wn(),ct.glow(fe),Yi=.001,await Mu()}).catch(fe=>{console.warn(fe),Bs=null})),Le.quiet=wn,Le.enter=fe=>{Le.on||ft||!ct||!(fe===!0||va())||(Os(),fe===!0&&(Le.u=1),Le.load(),hs=null,Le.on=!0,Le.sy=scrollY,qt.a=qt.b=qt.at=Qt(),At=vt=V,rn=dn=on=vi=0,St.set(...D),nt.copy(St),fn.set(0,0,0),Vi=0,ge.classList.add("on"),Te.style.opacity="",document.body.classList.add("roam"),Ye.focus({preventScroll:!0}),vp())};let el=()=>{Le.on=!1,jt=null,$e=null,vn(),ge.classList.remove("on"),document.body.classList.remove("roam"),document.documentElement.style.cursor="",ct&&(ct.ring.visible=!1)};Le.leave=fe=>{Le.on&&($e&&$e.leave&&$e.leave(),el(),hs=fe||null,At-=2*Math.PI*Math.round((At-V)/(2*Math.PI)),vt=At,dn=0,nt.copy(St),fe||Me.focus({preventScroll:!0}))},Le.drop=()=>{Le.on&&($e&&$e.leave&&$e.leave(),el()),Le.u=0,Ut&&Ut.DK.rest(),hs=null,qt.on=!1},Le.pose=()=>{let fe=Jc(Le.u);n.position.lerp(St,fe),n.rotation.set(rn*fe,Di(n.rotation.y,At,fe),0),n.fov=2*Math.atan(Di(Math.tan(n.fov*Math.PI/360),Hs,fe))*180/Math.PI},Le.step=fe=>{let xe=fe/1e3;if(Yi>0&&Yi<1&&(Yi=Math.min(1,Yi+xe*1.4)),ct&&(ct.U.kl.value=Yi*2.2*Jc(Le.u)),!Le.on&&!Le.u)return;if(Ut&&Ut.step(fe),Le.on&&H(scrollY)<8.97&&Le.leave(),Le.u=Ln(Le.u+(Le.on?xe:-xe)/.95),!Le.u&&(Ut&&Ut.DK.rest(),qt.on=!1,hs)){let Ke=hs;hs=null,Ke()}let Je=jt?34:$e?5:12;{let Ke=zs();Hs=Le.u<.05?Ke:Hs+(Ke-Hs)*(1-Math.exp(-fe/230))}[At,on]=qi(At,vt,on,Je,xe),[rn,vi]=qi(rn,dn,vi,Je,xe);for(let Ke of["x","y","z"])[St[Ke],fn[Ke]]=qi(St[Ke],nt[Ke],fn[Ke],wt,xe);if(ct){let Ke=ct.ring,Lt=!$e&&Math.hypot(St.x-nt.x,St.z-nt.z)>.25,$t=Le.on&&Le.u>.9&&!$e&&(Lt||ii&&ii.floor)?1:0;Wi+=($t-Wi)*(1-Math.exp(-fe/90)),Ke.visible=Wi>.01,Ke.material.opacity=Wi*.75,Lt?Ke.position.set(nt.x,.012,nt.z):ii&&ii.floor&&Ke.position.set(ii.x,.012,ii.z)}D0()};let Hs=Ci(),mp=0,Or=Tt("#card"),gp=Tt("#dots"),L0=Tt("#tour");vn=()=>{let fe=Le.on&&$e&&$e.card;if(Or.classList.toggle("on",!!fe),ge.classList.toggle("busy",!!fe),!fe)return;let xe=$e.card(),Je=Or.contains(document.activeElement)?document.activeElement.textContent:null;Tt("h2",Or).textContent=xe.t,Tt("p",Or).textContent=xe.p;let Ke=([Xt,hn,Ni,us])=>{let gr=document.createElement("button");return gr.type="button",gr.textContent=Xt,gr.disabled=!!Ni,us&&(gr.className="soft"),gr.onclick=()=>{hn(),setTimeout(vn,0)},gr},Lt=xe.b.map(Ke),$t=Ke([xe.end||"Step back",()=>Co()]);$t.className="back",Tt(".row",Or).replaceChildren(...Lt,$t),Je&&([...Lt,$t].find(hn=>hn.textContent===Je&&!hn.disabled)||$t).focus({preventScroll:!0})};let Ro=fe=>{let xe=fe.pose();nt.copy(xe.p),vt=xi(xe.yaw),dn=xe.pit,wt=3.8},tl=(fe,xe)=>{if(fe.act){$e&&Co(),fe.act();return}if($e===fe){fe.tap&&xe&&fe.tap(xe),setTimeout(vn,0);return}$e&&$e.leave&&$e.leave(),$e||(kt=[nt.x,nt.z,vt]),$e=fe,fe.enter&&fe.enter(xe),Ro(fe),Vi=3,Te.style.opacity=0,vn()},Co=()=>{if(!$e)return;$e.leave&&$e.leave();let fe=[nt.x,nt.z];$e=null,dn=0,wt=yt;let[xe,Je]=mr(...kt||fe);nt.set(xe,1.7,Je),kt&&(vt=xi(kt[2])),kt=null,vn(),Or.contains(document.activeElement)&&Ye.focus({preventScroll:!0})},Su=0,vp=()=>{if(!Ut||Su===Ut.spots.length)return;Su=Ut.spots.length;let fe=["bench","darkroom","gear","album","projector","lamp","globe","tripod","prints"],xe=Ut.spots.slice().sort((Je,Ke)=>fe.indexOf(Je.id)-fe.indexOf(Ke.id));gp.replaceChildren(...xe.map(Je=>{let Ke=document.createElement("button");return Ke.type="button",Ke.tabIndex=-1,Ke.innerHTML="<i></i><span></span>",Ke.lastChild.textContent=Je.name,Ke.onclick=()=>Je.act?Je.act():tl(Je),Je.el=Ke,Ke})),L0.replaceChildren(...xe.map(Je=>{let Ke=document.createElement("button");return Ke.type="button",Ke.textContent=Je.name,Ke.onclick=()=>{if(!Je.act)return tl(Je);Je.act();let Lt=Je.dot,$t=St.x-Lt.x,Xt=St.z-Lt.z;vt=xi(Math.atan2($t,Xt)),dn=0},Ke}))},D0=()=>{if(!Ut||!Su)return;let fe=Le.on&&Le.u>.9&&!$e&&Tn.hidden?1:0;if(gp.classList.toggle("on",!!fe),!!fe)for(let xe of Ut.spots){if(!xe.el)continue;let Je=Dt.copy(xe.dot).project(n),Ke=xe.dot.distanceTo(n.position),Lt=Je.z<1&&Math.abs(Je.x)<1.02&&Math.abs(Je.y)<1.02,$t=Math.abs(Je.x)<.55&&Ke<9?1:0;xe.el.style.opacity=Lt?1:0,xe.el.style.pointerEvents=Lt?"auto":"none",xe.el.classList.toggle("near",!!$t),Lt&&(xe.el.style.transform=`translate(${((Je.x+1)/2*Yt).toFixed(1)}px,${Math.max(118,(1-Je.y)/2*Pt).toFixed(1)}px)`)}},nl=(fe,xe,Je)=>()=>{let Ke=[],Lt=[];for(let[hn,Ni]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let us=Dt.set(hn*xe/2,Ni*Je/2,0).applyMatrix4(fe.matrixWorld).applyMatrix4(n.matrixWorldInverse);if(us.z>-.05)return null;us.applyMatrix4(n.projectionMatrix),Ke.push((us.x+1)/2*Yt),Lt.push((1-us.y)/2*Pt)}let $t=Math.min(...Ke),Xt=Math.min(...Lt);return{x:$t,y:Xt,w:Math.max(...Ke)-$t,h:Math.max(...Lt)-Xt}},wu=(fe,xe)=>{On.setFromCamera(Dt.set(fe,xe,0),n);let Je=new Map,Ke=[];if(Ut)for(let si of Ut.spots)for(let vr of si.hit)Je.set(vr,si),Ke.push(vr);let Lt=[ct.wallP,...ct.panels.map(si=>si.userData.pic),...ct.backs.map(si=>si.userData.pic),...Object.values(ct.parts).filter(si=>si.visible),...Ke],$t=On.intersectObjects(Lt,!1).find(si=>Je.has(si.object)||!Ut||!["lamp","shade","brass","steel","ring","seat","leather","paper"].some(vr=>ct.parts[vr]===si.object));if(!$t)return null;let Xt=$t.object,hn=Lt.indexOf(Xt),Ni=ct.panels.length;if(Je.has(Xt))return{spot:Je.get(Xt),object:Xt,point:$t.point};if(!hn){let si=qt.file(),vr=Fs.find(k0=>k0.f===si),Au=vr?vr.w/vr.h:1.5;return{f:si,a:Au,rect:nl(Xt,Math.min(c,l*Au),Math.min(l,c/Au))}}if(hn<=Ni)return{panel:hn-1};if(hn<=Ni+ct.backs.length){let si=ct.backs[hn-Ni-1].userData;return{f:x0[hn-Ni-1],a:1.5,rect:nl(Xt,si.w,si.h)}}if(Xt!==ct.parts.floor)return null;let[us,gr]=mr($t.point.x,$t.point.z);return{floor:!0,x:us,z:gr}},Io=null;Le.find=wu,Le.hover=()=>{if(jt||!Tn.hidden||++fp%4)return;ii=wu(Bt.x,Bt.y);let fe=ii&&ii.spot;if(Io&&Io!==fe&&Io.hover&&Io.hover(null),fe&&fe.hover&&fe.hover(ii.object),Io=fe,document.documentElement.style.cursor=ii?"pointer":"grab",Ut)for(let xe of Ut.spots)xe.el&&xe.el.classList.toggle("hot",xe===fe)},Le.tap=fe=>{if(!Tn.hidden||Le.u<.6)return;let xe=wu(fe.clientX/Yt*2-1,1-fe.clientY/Pt*2);if(xe){if(xe.spot)return xe.spot.id==="prints"&&!$e&&xe.spot.hit.includes(xe.object)&&St.distanceTo(xe.point)<3.2?xe.spot.tap(xe):tl(xe.spot,xe);xe.floor?(Qc(xe.x,xe.z),Vi|=1,Eu()):xe.panel>=0?Le.leave(()=>_u(xe.panel)):jd(xe.f,xe.a,xe.rect)}};let bi=Tt("#print"),F0=Tt("img",bi),N0=Tt("a",bi),il=()=>{bi.hidden=!0,document.body.classList.remove("lock"),bi._u&&(URL.revokeObjectURL(bi._u),bi._u=null),Fr&&Fr.isConnected&&Fr.focus({preventScroll:!0})},U0=fe=>{if(Gn)return;let xe=Tt("#flash");Fr=document.activeElement,xe.classList.add("on"),Gn=setTimeout(()=>{requestAnimationFrame(()=>{let Lt=[n.position.clone(),n.rotation.clone(),n.fov,n.aspect];e.setPixelRatio(1),e.setSize(1500,1e3,!1),n.position.copy(fe.p);{let hn=fe.p.x-fe.to.x,Ni=fe.p.y-fe.to.y,us=fe.p.z-fe.to.z;n.rotation.set(-Math.atan2(Ni,Math.hypot(hn,us)),Math.atan2(hn,us),0)}n.fov=44,n.aspect=1.5,n.updateProjectionMatrix(),n.updateMatrixWorld(),e.clear(),e.render(t,n);let $t=document.createElement("canvas");$t.width=1680,$t.height=1330;let Xt=$t.getContext("2d");Xt.fillStyle="#f1ece1",Xt.fillRect(0,0,1680,1330),Xt.drawImage(i,90,90,1500,1e3),Xt.fillStyle="#2b241c",Xt.textBaseline="middle",Xt.font='400 58px "Cormorant Garamond",Georgia,serif',Xt.fillText("A visit to the room",90,1210),Xt.textAlign="right",Xt.fillStyle="#74685a",Xt.font="400 28px Inter,Arial,sans-serif",Xt.fillText("alstonshi.com",1590,1212),n.position.copy(Lt[0]),n.rotation.copy(Lt[1]),n.fov=Lt[2],n.aspect=Lt[3],fi(),Et(Ee),xe.classList.remove("on"),$t.toBlob(hn=>{Gn=null,!(!hn||!Le.on)&&(bi._u=URL.createObjectURL(hn),F0.src=N0.href=bi._u,bi.hidden=!1,document.body.classList.add("lock"),Tt("button",bi).focus({preventScroll:!0}))},"image/jpeg",.92)})},110)};Tt("button",bi).onclick=il,bi.addEventListener("click",fe=>{fe.target===bi&&il()}),Le.shut=il;let Eu=()=>{Vi===3&&(Te.style.opacity=0)},ya=(fe,xe=0)=>{vt+=fe;let Je=$e?1.35:.75;dn=Ln(dn+xe,-Je,.75),Math.abs(vt-V)>.8&&(Vi|=2,Eu())},O0=fe=>Le.on&&Tn.hidden&&bi.hidden&&!fe.target.closest("header,#roam,#jump,#view,#card,#print");addEventListener("wheel",fe=>{if(!Le.on||fe.ctrlKey||fe.target.closest("#parts,#tour")||(fe.preventDefault(),!Tn.hidden||!bi.hidden))return;let xe=fe.deltaMode===1?33:fe.deltaMode===2?innerHeight:1,Je=Math.abs(fe.deltaX)>Math.abs(fe.deltaY)?fe.deltaX:fe.deltaY;if($e){if($e.album)Math.abs(Je*xe)>12&&!$e.album.busy&&$e.album.flip(Je>0?1:-1);else if($e.deck){let Ke=performance.now();Math.abs(Je*xe)>12&&Ke-mp>700&&(mp=Ke,$e.deck.step(Je>0?1:-1))}return}ya(-Math.max(-160,Math.min(160,Je*xe))*.0042)},{passive:!1}),addEventListener("touchmove",fe=>{Le.on&&Tn.hidden&&!fe.target.closest("#parts,#tour,#card")&&fe.cancelable&&fe.preventDefault()},{passive:!1}),addEventListener("pointerdown",fe=>{!fe.isPrimary||!O0(fe)||(jt={x:fe.clientX,y:fe.clientY,x0:fe.clientX,t:performance.now(),a:0,book:$e&&$e.album&&!$e.album.busy?$e.album:null},ii=null,document.documentElement.style.cursor="grabbing")}),addEventListener("pointermove",fe=>{if(!jt||!fe.isPrimary)return;let xe=2*Ci()/Pt,Je=(fe.clientX-jt.x)*xe,Ke=(fe.clientY-jt.y)*xe,Lt=performance.now();if(jt.a=Di(jt.a,(jt.book?fe.clientX-jt.x:Je)/Math.max(4,Lt-jt.t),.4),jt.x=fe.clientX,jt.y=fe.clientY,jt.t=Lt,!($e&&$e.deck)){if(jt.book){jt.book.drag((jt.x-jt.x0)/(Math.min(Yt,1100)*.62));return}$e?$e.free?ya(Je,Ke):ya(Je*.35,Ke*.35):ya(Je*Qe,Ke*Qe*.8)}});let Tu=()=>{if(!jt)return;let fe=performance.now()-jt.t<60?jt.a:0,xe=jt.book,Je=jt.x-jt.x0;if(jt=null,$e&&$e.deck){Math.abs(Je)>Math.min(60,Yt*.11)&&$e.deck.step(Je<0?1:-1),document.documentElement.style.cursor="grab";return}if(xe){xe.busy&&xe.drop(fe/Yt*60);return}Le.on&&!$e?(ya(Math.max(-1.5,Math.min(1.5,fe*190*Qe))),document.documentElement.style.cursor="grab"):$e&&!$e.free&&Ro($e)};addEventListener("pointerup",Tu),addEventListener("pointercancel",Tu),addEventListener("blur",Tu),addEventListener("keydown",fe=>{if(!bi.hidden){fe.key==="Escape"&&(fe.preventDefault(),il());return}if(!Le.on||!Tn.hidden||!dr.hidden||fe.ctrlKey||fe.metaKey||fe.altKey)return;if(fe.key==="Escape"){$e?Co():Le.leave();return}if(fe.key===" "&&fe.target.closest("a,button"))return;let xe={ArrowLeft:[.62,0],ArrowRight:[-.62,0],ArrowUp:[0,1.9],ArrowDown:[0,-1.9]}[fe.key];if(!(!xe&&!/^(PageDown|PageUp|Home|End| )$/.test(fe.key))&&(fe.preventDefault(),!!xe)){if($e){if($e.album&&xe[0])$e.album.flip(xe[0]>0?-1:1);else if(xe[0]){let Ke=ur(".row button",Or).filter(Lt=>/^(Previous|Next)/.test(Lt.textContent))[xe[0]>0?0:1];Ke&&!Ke.disabled&&Ke.click()}else Co();return}xe[0]?ya(xe[0]):(Qc(nt.x-Math.sin(vt)*xe[1],nt.z-Math.cos(vt)*xe[1]),Vi|=1,Eu())}}),Me.onclick=Le.enter,Ye.onclick=()=>Le.leave(),addEventListener("resize",()=>{if(Le.on){if(scrollTo(0,le(9)),Xe=scrollY,tt=0,!$e){let[fe,xe]=mr(nt.x,nt.z);nt.set(fe,1.7,xe)}$e&&requestAnimationFrame(()=>$e&&Ro($e))}}),Le.info=()=>({yaw:At,pit:rn,p:St.toArray(),u:Le.u,on:Le.on,backs:ct?ct.backs.length:0,spots:Ut?Ut.spots.map(fe=>fe.id):[],focus:$e&&$e.id,album:Ut&&[Ut.AL.sp,Ut.AL.busy],slide:qt.at,wall:qt.b,deck:it.at,lens:Hs,lamp:ct&&ct.U.ml.value}),Le.set=(fe,xe,Je)=>{vt=At=fe,dn=rn=xe,Je&&(St.set(...Je),nt.copy(St),fn.set(0,0,0))},Le.use=fe=>tl(Ut.spots.find(xe=>xe.id===fe)),Le.dark=()=>Ut&&Ut.DK.info()}let jc=[["Opening",0],["Japan at night",.76],["Dotonbori",1.84],["Camera",2.16],["Photo album",3.38],["Pixels",4.2],["Japan",5.7],["China",6.4],["Taiwan",7.4],["Other pages",9]],Yc=Tt("#again"),dr=Tt("#parts"),To=E=>{dr.hidden=!E,Yc.setAttribute("aria-expanded",E)};jc.forEach(([E,D],V)=>{let Me=document.createElement("li"),ge=document.createElement("button"),Te=new Image;ge.type="button",Te.width=240,Te.height=160,Te.alt="",Te.loading="lazy",Te.src=`${Pn}jump/${V}.webp${Un}`,ge.append(Te,E),ge.onclick=()=>{To(!1),Yc.focus({preventScroll:!0}),Os(),zn.wipe(()=>wo(le(D)))},Me.append(ge),Tt("ol",dr).append(Me)}),Yc.onclick=()=>{To(dr.hidden),dr.hidden||ur("button",dr).forEach((E,D)=>{jc[D][1]<=Ee+.02&&(D===jc.length-1||jc[D+1][1]>Ee+.02)?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current")})},addEventListener("keydown",E=>{E.key==="Escape"&&!dr.hidden&&(To(!1),Yc.focus({preventScroll:!0}))}),addEventListener("pointerdown",E=>{!dr.hidden&&!E.target.closest("#jump")&&To(!1)});let cp=!1,T0=()=>{if(!cp){cp=!0;for(let E of[Kd,"/styles.css"]){let D=document.createElement("link");D.rel="prefetch",D.href=E,document.head.append(D)}}},lp=-1,pr=Tt("#label"),A0=E=>E.split("/")[0],R0=E=>{if(E===lp)return;lp=E;let D=_0[E],V=A0(D.f),Me=Tt("a",pr);Tt("h2",pr).textContent=D.t,Tt(".place",pr).textContent=D.p,np(Tt(".exif",pr),D),Me.href=`${Kd}#/archive?country=${encodeURIComponent(V)}`,Me.textContent=`All ${Fs.filter(ge=>ge.c===V).length} from ${V}`};function C0(E){ln.forEach((ge,Te)=>ge.caps.forEach(Ye=>{let Mt=E-Te,Qe=.06,yt=Math.min(Ye.a<=0?Mt>=-.02?1:0:Ti(Ye.a,Ye.a+Qe,Mt),1-Ti(Ye.b-Qe,Ye.b,Mt));Ye.o!==yt&&(Ye.o=yt,Ye.c.style.opacity=yt,Ye.c.classList.toggle("live",yt>.02))}));let D=Math.min(sn(E),L),V=D-Math.floor(D);R0(Qt());let Me=Ti(5.46,5.56,E)*(1-Ti(8.1,8.18,E))*(V>0&&V<1?Math.abs(1-2*V):1);pr._o!==Me&&(pr._o=Me,pr.style.opacity=Me,pr.classList.toggle("live",Me>.02)),S0();{let ge=E>.62;ge!==Tt("#jump")._on&&(Tt("#jump")._on=ge,Tt("#jump").classList.toggle("on",ge),ge||To(!1))}E>7.4&&(T0(),E>8.6&&Le.load())}history.scrollRestoration="manual";try{let E=+sessionStorage[Zd];P?scrollTo(0,le(9)):zn.back&&E>0?scrollTo(0,le(E)):scrollTo(0,0),delete sessionStorage[Zd]}catch{}if(y0=()=>Ee.toFixed(3),Xe=scrollY,Ee=H(Xe),P){let E=0,D=ge=>ge.then(Te=>(zn.load(.72*++E/3),Te)),V=ge=>ge().catch(()=>new Promise(Te=>setTimeout(Te,1200)).then(ge)),[Me]=await Promise.all([D(ke.catch(()=>ot())),D(V(()=>j(2))),V(()=>fetch(Ri(qc,u),{signal:AbortSignal.timeout(2e4)}).then(ge=>ge.blob())).then(ge=>Ne(ge)).then(ge=>{Ve=q(ge),Q.p.value=Ve})]);ee(),ct=An(...Me),L=d-1,zn.load(.78),await Ce(),Et(9)}else{for(let E of[0,.55,.8,1.1,1.3,1.5,1.7,1.8,1.85])Et(E),await Ce();zn.load(.99)}{let E=P?[9]:[1.3,1.45,1.62],D=e.getContext(),V=new Uint8Array(4),Me=Te=>{Et(Te),D.readPixels(0,0,1,1,D.RGBA,D.UNSIGNED_BYTE,V)};for(let Te=performance.now()+140;performance.now()<Te;)Me(P?9:1.35);let ge=0;for(let Te of E){let Ye=1e9;for(let Mt=0;Mt<3;Mt++){let Qe=performance.now();Me(Te),Ye=Math.min(Ye,performance.now()-Qe)}ge=Math.max(ge,Ye)}for(pi=ge;!os&&ge>12.5&&yn<Jn.length-1&&(Jn[yn+1]>.9||ge>26);)ge*=(Jn[yn+1]/Jn[yn])**1.6,nn=Jn[++yn];yn&&(je.level(yn),fi())}Et(Ee);let Ao=performance.now(),hp=Ao,up=!1,fp=0,xa=window.__shot={get T(){return Ee},yOf:le,go:E=>{wo(le(E)),Ee=E},jump:wo,get pull(){return Xn},set pull(E){ni=Xn=E},set clock(E){F=E},info:()=>({T:Ee,ratio:nn,qi:yn,bench:+pi.toFixed(1),ms:xa.ms,calls:e.info.render.calls,tri:e.info.render.triangles,have:L,at:je.pos&&je.pos.map(E=>+E.toFixed(1)),f:je.f,camera:!!bt,pixels:X,room:!!ct,px:I&&I.css}),hit:ls,city:je,turned:()=>bt?bt.angle(ve(Ee)):0,bench:(E,D=12)=>{let V=e.getContext(),Me=new Uint8Array(4);Et(E),V.readPixels(0,0,1,1,V.RGBA,V.UNSIGNED_BYTE,Me);let ge=performance.now();for(let Te=0;Te<D;Te++)Et(E),V.readPixels(0,0,1,1,V.RGBA,V.UNSIGNED_BYTE,Me);return(performance.now()-ge)/D},wall:()=>ct?cs():null,get zr(){return Ge},get book(){return Jt},roam:Le,settled:()=>Ee<2?je.have:Ee<3?!!bt&&(Ee<2.8||!!Jt):Ee<5?!!Jt&&(Ee<4||X):!0,cityAt:b,zoomAt:Pe,u:ve,panel:E=>ct?rp(ct.panels[E]):null,get flying(){return!!ft},zoomTo:(E,D)=>{ft=D>0?{at:()=>({p:bu(E),e:Jc(D)})}:null},cam:()=>[...n.position.toArray(),n.rotation.x,n.rotation.y,n.rotation.z,n.fov],shown:Qt,ms:0,size:()=>[i.width,i.height,i.clientWidth,i.clientHeight]},I0=matchMedia("(hover: none)").matches;function dp(E){if(ep){e.dispose();return}if(requestAnimationFrame(dp),document.hidden){Ao=E;return}let D=Math.min(120,E-Ao);Ao=E,xa.ms=Di(xa.ms,D,.05),E-hp>4e3&&w(D),gi&&Tn.hidden&&(Us+=D/1e3*Pt*(Ee<2?.4:.55),scrollTo(0,Us),H(Us)>=9&&Os());{let V=gi?20:I0?26:8,Me=D/1e3,ge=Xe-scrollY,Te=(tt+V*ge)*Me,Ye=Math.exp(-V*Me);tt=(tt-V*Te)*Ye,Xe=scrollY+(ge+Te)*Ye,Math.abs(Xe-scrollY)<.05&&Math.abs(tt)<2&&(Xe=scrollY,tt=0),Ee=H(Xe)}if(E0(D),Le.step(D),P&&!Le.on&&Ee<8.3&&be(),kn&&Le.on)Le.hover();else if(kn&&Tn.hidden&&++fp%5===0){let V=!!ls(Bt.x,Bt.y);V!==up&&(up=V,document.documentElement.style.cursor=V?"pointer":"")}Et(Ee),C0(Ee)}document.body.classList.add("ready"),hp=Ao=performance.now(),requestAnimationFrame(dp);let $c=performance.now(),Zc=async()=>{if(!zn.playing)for(let E=0;E<200;E++){if(Ee>1.72||Math.abs(tt)<4&&performance.now()-$c>260)return;await new Promise(D=>setTimeout(D,60))}};if(addEventListener("scroll",()=>{$c=performance.now()},{passive:!0}),P){Le.enter(!0),zn.load(.84);{let V=performance.now(),Me=setInterval(()=>zn.load(.84+.14*Math.min(1,(performance.now()-V)/2500)),80);await Promise.race([Le.load(),new Promise(ge=>setTimeout(ge,6e3))]),clearInterval(Me)}zn.ready(),await zn.opened,xa.loaded=!0,await(async()=>{if(u>960)for(let V=0;V<d;V++)await _(Ri(Mo[V],u)).then(async Me=>{await Le.quiet();let ge=M(Me),Te=C[V];N(ge),C[V]=ge,setTimeout(()=>Te.dispose(),200)}).catch(()=>{})})(),await G,It=async()=>{for(let V=0;V<200&&Ee>5&&!(Math.abs(tt)<4&&performance.now()-$c>260);V++)await new Promise(Me=>setTimeout(Me,60))};let D=V=>V().catch(()=>new Promise(Me=>setTimeout(Me,1500)).then(V));await D(xt),de(),await Fi,await D(qn).catch(()=>{});{let V=Ee;for(let Me of[.55,1.3,1.7,2.4,3.3,4.3])await It(),Et(Me),Et(V),await Ce()}xa.all=!0;return}let pp=(async()=>{{let E=await ke.catch(()=>new Promise(D=>setTimeout(D,1500)).then(()=>ot()));await Zc(),ct=An(...E)}{let E=Ee;for(let D of[5.2,5.7,8.9])Et(D);Et(E)}await bn,await Zc();{let E=Ee;for(let D of[2.1,2.4,2.6])Et(D),await Ce();Et(E)}await Fi,await Zc();{let E=Ee;for(let D of[2.95,3.3,3.6,3.9])Et(D),await Ce();Et(E)}})();It=Zc,await Promise.race([pp,new Promise(E=>setTimeout(E,1600))]),zn.ready(),await zn.opened,await pp,await qn().catch(()=>new Promise(E=>setTimeout(E,1500)).then(qn).catch(()=>{}));{let E=Ee;for(let D of[4.3,4.7])Et(D);Et(E)}let P0=E=>E().catch(()=>new Promise(D=>setTimeout(D,1500)).then(E));for(let E=2;E<d;E+=2)await Promise.all([E,E+1].filter(D=>D<d).map(D=>P0(()=>j(D)))),L=Math.min(d-1,E+1);if(u>960)for(let E=0;E<d;E++)await _(Ri(Mo[E],u)).then(D=>{let V=M(D),Me=C[E];N(V),C[E]=V,setTimeout(()=>Me.dispose(),200)}).catch(()=>{});xa.loaded=!0}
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
