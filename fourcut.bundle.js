var Hp=0,Du=1,Gp=2;var bo=1,Vp=2,Jr=3,Ln=0,En=1,pt=2,Zs=0,Zr=1,Qn=2,Nu=3,Fu=4,xo=5;var wi=100,Wp=101,qp=102,dl=103,Xp=104,_o=200,$s=201,Kp=202,jp=203,vo=204,yo=205,Yp=206,Jp=207,Zp=208,$p=209,Qp=210,e0=211,t0=212,n0=213,i0=214,Fc=0,kc=1,Uc=2,Lr=3,Oc=4,Bc=5,zc=6,Hc=7,ku=0,s0=1,r0=2,Ei=0,Uu=1,Ou=2,Bu=3,zu=4,Hu=5,Gu=6,Vu=7,vu="attached",a0="detached",Wu=300,Qi=301,bs=302,Mo=303,So=304,Bn=1e3,Yn=1001,Dr=1002,Et=1003,$r=1004;var wo=1005;var Wt=1006,pl=1007;var Ti=1008;var cn=1009,qu=1010,Xu=1011,Qr=1012,ml=1013,Gn=1014,gn=1015,Vn=1016,gl=1017,bl=1018,Qs=1020,Ku=35902,ju=35899,Yu=1021,Ju=1022,Dn=1023,vi=1026,Ai=1027,xl=1028,_l=1029,xs=1030,vl=1031;var yl=1033,Eo=33776,To=33777,Ao=33778,Ro=33779,Ml=35840,Sl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Co=37490,Il=37491,Ll=37808,Dl=37809,Nl=37810,Fl=37811,kl=37812,Ul=37813,Ol=37814,Bl=37815,zl=37816,Hl=37817,Gl=37818,Vl=37819,Wl=37820,ql=37821,Xl=36492,Kl=36494,jl=36495,Yl=36283,Jl=36284,Po=36285,Zl=36286,$l=2200,Ql=2201,o0=2202,Us=2300,Os=2301,Dc=2302,yu=2303,Ns=2400,Fs=2401,Ba=2402,eh=2500,c0=2501,Zu=0,Io=1,ea=2,l0=3200;var Lo=0,h0=1,es="",Ft="srgb",vn="srgb-linear",za="linear",wt="srgb";var Nc=7680;var u0=519,f0=512,d0=513,p0=514,$u=515,m0=516,g0=517,Qu=518,ef=519,tf=35044;var nf="300 es",Jn=2e3,Nr=2001;function Gg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vg.Float16Array=Float16Array);function Wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=Fr("canvas");return i.style.display="block",i}var Wd={},kr=null;function Ha(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function x0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=x0(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=x0(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in Wd||(Wd[e]=!0,qe(...i))}function _0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var v0={[Fc]:Fc,[Uc]:zc,[Oc]:Oc,[Lr]:Bc,[kc]:kc,[zc]:Uc,[Hc]:Hc,[Bc]:Lr},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Fa=Math.PI/180,Bs=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function sf(i,e){return(i%e+e)%e}function qg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xg(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function Kg(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function jg(i,e=1){return e-Math.abs(sf(i,e*2)-e)}function Yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $g(i,e){return i+Math.random()*(e-i)}function Qg(i){return i*(.5-Math.random())}function eb(i){i!==void 0&&(qd=i);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tb(i){return i*Fa}function nb(i){return i*Bs}function ib(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function af(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nh={DEG2RAD:Fa,RAD2DEG:Bs,generateUUID:pi,clamp:ct,euclideanModulo:sf,mapLinear:qg,inverseLerp:Xg,lerp:ka,damp:Kg,pingpong:jg,smoothstep:Yg,smootherstep:Jg,randInt:Zg,randFloat:$g,randFloatSpread:Qg,seededRandom:eb,degToRad:tb,radToDeg:nb,isPowerOfTwo:ib,ceilPowerOfTwo:sb,floorPowerOfTwo:Do,setQuaternionFromProperEuler:rb,normalize:af,denormalize:rf},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==f||l!==d||h!==p){let b=c*f+l*d+h*p+u*_;b<0&&(f=-f,d=-d,p=-p,_=-_,b=-b);let m=1-o;if(b<.9995){let y=Math.acos(b),g=Math.sin(y);m=Math.sin(m*y)/g,o=Math.sin(o*y)/g,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-o*d,e[t+2]=l*p+h*d+o*f-c*u,e[t+3]=h*p-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wh.copy(this).projectOnVector(e),this.sub(Wh)}reflect(e){return this.sub(Wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new U,Xd=new pn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],b=s[3],m=s[6],y=s[1],g=s[4],v=s[7],S=s[2],M=s[5],x=s[8];return r[0]=a*_+o*y+c*S,r[3]=a*b+o*g+c*M,r[6]=a*m+o*v+c*x,r[1]=l*_+h*y+u*S,r[4]=l*b+h*g+u*M,r[7]=l*m+h*v+u*x,r[2]=f*_+d*y+p*S,r[5]=f*b+d*g+p*M,r[8]=f*m+d*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qh=new tt,Kd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ab(){let i={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vn]:{primaries:e,whitePoint:n,transfer:za,toXYZ:Kd,fromXYZ:jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Kd,fromXYZ:jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ut=ab();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Fr("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ob=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xh(s[a].image)):r.push(Xh(s[a]))}else r=Xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var cb=0,Kh=new U,$t=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Wt,a=Ti,o=Dn,c=cn,l=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=pi(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Wu;$t.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],b=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-b)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+b)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(l+1)/2,v=(d+1)/2,S=(m+1)/2,M=(h+f)/4,x=(u+_)/4,E=(p+b)/4;return g>v&&g>S?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=M/n,r=x/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((b-p)*(b-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(b-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,p,_,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,p,_,b)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,p,_,b){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lb,e,hb)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),os.crossVectors(n,Un),os.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),os.crossVectors(n,Un)),os.normalize(),$o.crossVectors(Un,os),s[0]=os.x,s[4]=$o.x,s[8]=Un.x,s[1]=os.y,s[5]=$o.y,s[9]=Un.y,s[2]=os.z,s[6]=$o.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],b=n[10],m=n[14],y=n[3],g=n[7],v=n[11],S=n[15],M=s[0],x=s[4],E=s[8],w=s[12],T=s[1],A=s[5],P=s[9],C=s[13],D=s[2],F=s[6],L=s[10],k=s[14],z=s[3],V=s[7],G=s[11],j=s[15];return r[0]=a*M+o*T+c*D+l*z,r[4]=a*x+o*A+c*F+l*V,r[8]=a*E+o*P+c*L+l*G,r[12]=a*w+o*C+c*k+l*j,r[1]=h*M+u*T+f*D+d*z,r[5]=h*x+u*A+f*F+d*V,r[9]=h*E+u*P+f*L+d*G,r[13]=h*w+u*C+f*k+d*j,r[2]=p*M+_*T+b*D+m*z,r[6]=p*x+_*A+b*F+m*V,r[10]=p*E+_*P+b*L+m*G,r[14]=p*w+_*C+b*k+m*j,r[3]=y*M+g*T+v*D+S*z,r[7]=y*x+g*A+v*F+S*V,r[11]=y*E+g*P+v*L+S*G,r[15]=y*w+g*C+v*k+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],b=e[11],m=e[15],y=c*d-l*f,g=o*d-l*u,v=o*f-c*u,S=a*d-l*h,M=a*f-c*h,x=a*u-o*h;return t*(_*y-b*g+m*v)-n*(p*y-b*S+m*M)+s*(p*g-_*S+m*x)-r*(p*v-_*M+b*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],b=e[14],m=e[15],y=t*o-n*a,g=t*c-s*a,v=t*l-r*a,S=n*c-s*o,M=n*l-r*o,x=s*l-r*c,E=h*_-u*p,w=h*b-f*p,T=h*m-d*p,A=u*b-f*_,P=u*m-d*_,C=f*m-d*b,D=y*C-g*P+v*A+S*T-M*w+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(o*C-c*P+l*A)*F,e[1]=(s*P-n*C-r*A)*F,e[2]=(_*x-b*M+m*S)*F,e[3]=(f*M-u*x-d*S)*F,e[4]=(c*T-a*C-l*w)*F,e[5]=(t*C-s*T+r*w)*F,e[6]=(b*v-p*x-m*g)*F,e[7]=(h*x-f*v+d*g)*F,e[8]=(a*P-o*T+l*E)*F,e[9]=(n*T-t*P-r*E)*F,e[10]=(p*M-_*v+m*y)*F,e[11]=(u*v-h*M-d*y)*F,e[12]=(o*w-a*A-c*E)*F,e[13]=(t*A-n*w+s*E)*F,e[14]=(_*g-p*S-b*y)*F,e[15]=(h*S-u*g+f*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,_=a*h,b=a*u,m=o*u,y=c*l,g=c*h,v=c*u,S=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*S,s[1]=(d+v)*S,s[2]=(p-g)*S,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(f+m))*M,s[6]=(b+y)*M,s[7]=0,s[8]=(p+g)*x,s[9]=(b-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),c=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,u=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Nr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Jn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Nr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new U,ri=new et,lb=new U(0,0,0),hb=new U(1,1,1),os=new U,$o=new U,Un=new U,Yd=new et,Jd=new pn,Hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ub=0,Zd=new U,mr=new pn,Ni=new et,Qo=new U,ya=new U,fb=new U,db=new pn,$d=new U(1,0,0),Qd=new U(0,1,0),ep=new U(0,0,1),tp={type:"added"},pb={type:"removed"},gr={type:"childadded",child:null},jh={type:"childremoved",child:null},Yh=!0,Jh=!0,Ot=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Hi,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new tt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=Jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ya,Qo,this.up):Ni.lookAt(Qo,ya,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Ni),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),gr.child=e,this.dispatchEvent(gr),gr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pb),jh.child=e,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,db,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jh=e}};Ot.DEFAULT_UP=new U(0,1,0);var at=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},mb={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let b=t.getJointPose(_,n),m=this._getHandJoint(l,_);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Zh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=sf(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zh(a,r,e+1/3),this.g=Zh(a,r,e),this.b=Zh(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=y0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ut.workingToColorSpace(dn.copy(this),e),Math.round(ct(dn.r*255,0,255))*65536+Math.round(ct(dn.g*255,0,255))*256+Math.round(ct(dn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Ft){ut.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Cs),ai.s===0&&(ai.h=Cs.h),Cs.s===0&&(Cs.h=ai.h);let n=ka(ai.h,Cs.h,t),s=ka(ai.s,Cs.s,t),r=ka(ai.l,Cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Be;Be.NAMES=y0;var zs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new U,Fi=new U,$h=new U,ki=new U,br=new U,xr=new U,np=new U,Qh=new U,eu=new U,tu=new U,nu=new bt,iu=new bt,su=new bt,Br=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Fi.subVectors(n,t),$h.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Fi),c=oi.dot($h),l=Fi.dot(Fi),h=Fi.dot($h),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nu,r.x),a.addScaledVector(iu,r.y),a.addScaledVector(su,r.z),a}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Fi.subVectors(e,t),oi.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),oi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),xr.subVectors(r,n),Qh.subVectors(e,n);let c=br.dot(Qh),l=xr.dot(Qh);if(c<=0&&l<=0)return t.copy(n);eu.subVectors(e,s);let h=br.dot(eu),u=xr.dot(eu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(br,a);tu.subVectors(e,r);let d=br.dot(tu),p=xr.dot(tu);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(xr,o);let b=h*p-d*u;if(b<=0&&u-h>=0&&d-p>=0)return np.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(np,o);let m=1/(b+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(br,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ma),tc.subVectors(this.max,Ma),_r.subVectors(e.a,Ma),vr.subVectors(e.b,Ma),yr.subVectors(e.c,Ma),!ru(gb,_r,vr,yr,tc)))return!1;cs.subVectors(vr,_r),ls.subVectors(yr,vr),Ps.subVectors(_r,yr);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Ps.z,Ps.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Ps.z,0,-Ps.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Ps.y,Ps.x,0];return ru(t,_r,vr,yr,tc)?(nc.crossVectors(cs,ls),t=[nc.x,nc.y,nc.z],ru(t,_r,vr,yr,tc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new U,new U,new U,new U,new U,new U,new U,new U],ci=new U,ec=new on,_r=new U,vr=new U,yr=new U,cs=new U,ls=new U,Ps=new U,Ma=new U,tc=new U,nc=new U,Is=new U,gb=[1,0,0,0,1,0,0,0,1];function ru(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xt=new U,ic=new le,bb=0,Kt=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):af(e,this.array)}};var Gi=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xb=new on,Sa=new U,au=new U,Pn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(au)),this.expandByPoint(Sa.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_b=0,jn=new et,ou=new Ot,Mr=new U,On=new on,wa=new on,bi=new U,sc=new U,rc=new U,_t=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gg(e)?zr:Gi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(sc.addVectors(this.boundingBox.min,On.min),rc.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(sc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(sc.addVectors(On.min,wa.min),rc.addVectors(On.max,wa.max),On.expandByPoint(sc),On.expandByPoint(rc)):(On.expandByPoint(wa.min),On.expandByPoint(wa.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)bi.fromBufferAttribute(o,l),c&&(Mr.fromBufferAttribute(e,l),bi.add(Mr)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new U,c[w]=new U;let h=new U,u=new U,f=new U,d=new le,p=new le,_=new le,b=new U,m=new U;function y(w,T,A){l[w]=l[T]=l[A]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(b.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),o[w].add(b),o[T].add(b),o[A].add(b),c[w].add(m),c[T].add(m),c[A].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let w=0,T=g.length;w<T;++w){let A=g[w],P=A.start,C=A.count;for(let D=P,F=Math.min(e.count,P+C);D<F;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new U,S=new U,M=new U,x=new U;function E(w){M.fromBufferAttribute(s,w),x.copy(M);let T=o[w];v.copy(T),v.sub(M.multiplyScalar(M.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),S.crossVectors(x,T);let P=S.dot(c[w])<0?-1:1;a.setXYZW(w,v.x,v.y,v.z,P)}for(let w=0,T=n.count;w<T;++w)l[w]&&E(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),b=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,b),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(b,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,b=c.length;_<b;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Kt(f,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tf,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ip(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ip(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ip(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new U,fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?th(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):af(e,this.data.array)}},cu=new U,vb=new U,yb=new tt,li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cu.subVectors(n,t).cross(vb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yb.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mb=0,mn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Zr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=yo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nc,this.stencilZFail=Nc,this.stencilZPass=Nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ds=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sr,Ea=new U,wr=new U,Er=new U,Tr=new le,Ta=new le,M0=new et,ac=new U,Aa=new U,oc=new U,sp=new le,lu=new le,rp=new le,Gs=class extends Ot{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hs(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new fs(n,3,0,!1)),Sr.setAttribute("uv",new fs(n,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),M0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;cc(ac.set(-.5,-.5,0),Er,a,wr,s,r),cc(Aa.set(.5,-.5,0),Er,a,wr,s,r),cc(oc.set(.5,.5,0),Er,a,wr,s,r),sp.set(0,0),lu.set(1,0),rp.set(1,1);let o=e.ray.intersectTriangle(ac,Aa,oc,!1,Ea);if(o===null&&(cc(Aa.set(-.5,.5,0),Er,a,wr,s,r),lu.set(0,1),o=e.ray.intersectTriangle(ac,oc,Aa,!1,Ea),o===null))return;let c=e.ray.origin.distanceTo(Ea);c<e.near||c>e.far||t.push({distance:c,point:Ea.clone(),uv:Br.getInterpolation(Ea,ac,Aa,oc,sp,lu,rp,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function cc(i,e,t,n,s,r){Tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*Tr.x-s*Tr.y,Ta.y=s*Tr.x+r*Tr.y):Ta.copy(Tr),i.copy(e),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(M0)}var Oi=new U,hu=new U,lc=new U,hc=new U,Vs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hu.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),hc.copy(this.origin).sub(hu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=hc.dot(this.direction),c=-hc.dot(lc),l=hc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hu).addScaledVector(lc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,b=t.z-a.z,m=n.x-a.x,y=n.y-a.y,g=n.z-a.z,v=Math.abs(c),S=Math.abs(l),M=Math.abs(h),x,E,w,T,A,P,C,D,F,L,k,z;if(v>=S&&v>=M?(w=c,P=u,F=p,z=m,c>=0?(x=l,E=h,T=f,A=d,C=_,D=b,L=y,k=g):(x=h,E=l,T=d,A=f,C=b,D=_,L=g,k=y)):S>=M?(w=l,P=f,F=_,z=y,l>=0?(x=h,E=c,T=d,A=u,C=b,D=p,L=g,k=m):(x=c,E=h,T=u,A=d,C=p,D=b,L=m,k=g)):(w=h,P=d,F=b,z=g,h>=0?(x=c,E=l,T=u,A=f,C=p,D=_,L=m,k=y):(x=l,E=c,T=f,A=u,C=_,D=p,L=y,k=m)),w===0)return null;let V=x/w,G=E/w,j=1/w,Q=T-V*P,ge=A-G*P,K=C-V*F,me=D-G*F,se=L-V*z,be=k-G*z,re=se*me-be*K,xe=Q*be-ge*se,ht=K*ge-me*Q;if(s){if(re<0||xe<0||ht<0)return null}else if((re<0||xe<0||ht<0)&&(re>0||xe>0||ht>0))return null;let Te=re+xe+ht;if(Te===0)return null;let Ve=j*(re*P+xe*F+ht*z);return(Te>0?Ve<0:Ve>0)?null:this.at(Ve/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ap=new et,Ls=new Vs,uc=new Pn,op=new U,fc=new U,dc=new U,pc=new U,cp=new U,lp=new U,hp=new U,mc=new le,gc=new le,bc=new le,uu=new bt,xc=new bt,up=new U,_c=new U,Z=class extends Ot{constructor(e=new _t,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){xc.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(uu.fromBufferAttribute(a[l],t),o?xc.addScaledVector(uu,u):xc.addScaledVector(uu.sub(n),u))}n.add(xc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(uc.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(uc,op)===null||Ls.origin.distanceToSquared(op)>(e.far-e.near)**2))&&(ap.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(ap),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let b=f[p],m=a[b.materialIndex],y=Math.max(b.start,d.start),g=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));for(let v=y,S=g;v<S;v+=3){let M=o.getX(v),x=o.getX(v+1),E=o.getX(v+2);s=vc(this,m,e,n,l,h,u,M,x,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let b=p,m=_;b<m;b+=3){let y=o.getX(b),g=o.getX(b+1),v=o.getX(b+2);s=vc(this,a,e,n,l,h,u,y,g,v),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let b=f[p],m=a[b.materialIndex],y=Math.max(b.start,d.start),g=Math.min(c.count,Math.min(b.start+b.count,d.start+d.count));for(let v=y,S=g;v<S;v+=3){let M=v,x=v+1,E=v+2;s=vc(this,m,e,n,l,h,u,M,x,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let b=p,m=_;b<m;b+=3){let y=b,g=b+1,v=b+2;s=vc(this,a,e,n,l,h,u,y,g,v),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}};function Sb(i,e,t,n,s,r,a,o){let c;if(e.side===En?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ln,o),c===null)return null;_c.copy(o),_c.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_c);return l<t.near||l>t.far?null:{distance:l,point:_c.clone(),object:i}}function vc(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,fc),i.getVertexAttribute("position",c,dc),i.getVertexAttribute("position",l,pc);let h=Sb(i,e,t,n,fc,dc,pc,up);if(h){let u=new U;Br.getBarycoord(up,fc,dc,pc,u),s&&(i.getVertexAttribute("uv",o,mc),i.getVertexAttribute("uv",c,gc),i.getVertexAttribute("uv",l,bc),h.uv=new le().addScaledVector(mc,u.x).addScaledVector(gc,u.y).addScaledVector(bc,u.z)),r&&(i.getVertexAttribute("uv1",o,mc),i.getVertexAttribute("uv1",c,gc),i.getVertexAttribute("uv1",l,bc),h.uv1=new le().addScaledVector(mc,u.x).addScaledVector(gc,u.y).addScaledVector(bc,u.z)),a&&(i.getVertexAttribute("normal",o,cp),i.getVertexAttribute("normal",c,lp),i.getVertexAttribute("normal",l,hp),h.normal=new U().addScaledVector(cp,u.x).addScaledVector(lp,u.y).addScaledVector(hp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Br.getNormal(fc,dc,pc,f.normal),h.face=f,h.barycoord=u}return h}var Ra=new bt,fp=new bt,dp=new bt,pp=new bt,Ca=new bt,yc=new U,fu=new Pn,mp=new et,du=new Vs,ps=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),e.ray.intersectsSphere(fu)!==!1&&(mp.copy(s).invert(),du.copy(e.ray).applyMatrix4(mp),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ca.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ca),n.x=Ca.x,n.y=Ca.y,n.z=Ca.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a0?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,e),dp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ra.copy(t),t.set(0,0,0,0)):(Ra.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=dp.getComponent(r);if(a!==0){let o=fp.getComponent(r);pp.copy(Ra).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(pp,a)}}return t.isVector4&&(t.w=Ra.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends $t{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Et,h=Et,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gp=new et,wb=new et,Wa=class i{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:wb;gp.multiplyMatrices(o,t[r]),gp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,Dn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Wi=class extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new et,bp=new et,Mc=[],xp=new on,Eb=new et,Pa=new Z,Ia=new Pn,qa=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),xp.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ia.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),e.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),bp.multiplyMatrices(n,Ar),Pa.matrixWorld=bp,Pa.raycast(e,Mc);for(let a=0,o=Mc.length;a<o;a++){let c=Mc[a];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,xl,gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ds=new Pn,Tb=new le(.5,.5),Sc=new U,ms=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,a=new li){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],b=r[10],m=r[11],y=r[12],g=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,d-h,m-p,S-y).normalize(),s[1].setComponents(l+a,d+h,m+p,S+y).normalize(),s[2].setComponents(l+o,d+u,m+_,S+g).normalize(),s[3].setComponents(l-o,d-u,m-_,S-g).normalize(),n)s[4].setComponents(c,f,b,v).normalize(),s[5].setComponents(l-c,d-f,m-b,S-v).normalize();else if(s[4].setComponents(l-c,d-f,m-b,S-v).normalize(),t===Jn)s[5].setComponents(l+c,d+f,m+b,S+v).normalize();else if(t===Nr)s[5].setComponents(c,f,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=Tb.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new et,qc=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gr=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xc=new U,Kc=new U,vp=new et,La=new Vs,wc=new Pn,pu=new U,yp=new U,Ws=class extends Ot{constructor(e=new _t,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xc.fromBufferAttribute(t,s-1),Kc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xc.distanceTo(Kc);e.setAttribute("lineDistance",new Ye(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;vp.copy(s).invert(),La.copy(e.ray).applyMatrix4(vp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,b=p-1;_<b;_+=l){let m=h.getX(_),y=h.getX(_+1),g=Ec(this,e,La,c,m,y,_);g&&t.push(g)}if(this.isLineLoop){let _=h.getX(p-1),b=h.getX(d),m=Ec(this,e,La,c,_,b,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,b=p-1;_<b;_+=l){let m=Ec(this,e,La,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Ec(this,e,La,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ec(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Xc.fromBufferAttribute(o,s),Kc.fromBufferAttribute(o,r),t.distanceSqToSegment(Xc,Kc,pu,yp)>n)return;pu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pu);if(!(l<e.near||l>e.far))return{distance:l,point:yp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mp=new U,Sp=new U,Xa=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new Ye(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ka=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new et,Mu=new Vs,Tc=new Pn,Ac=new U,ja=class extends Ot{constructor(e=new _t,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;wp.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(wp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let b=l.getX(p);Ac.fromBufferAttribute(u,b),Ep(Ac,b,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Ac.fromBufferAttribute(u,p),Ep(Ac,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ep(i,e,t,n,s,r,a){let o=Mu.distanceSqToPoint(i);if(o<t){let c=new U;Mu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ya=class extends $t{constructor(e=[],t=Qi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ui=class extends $t{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends $t{constructor(e,t,n=Gn,s,r,a,o=Et,c=Et,l,h=vi,u=1){if(h!==vi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ja=class extends fi{constructor(e,t=Gn,n=Qi,s,r,a=Et,o=Et,c,l=vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yt=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function p(_,b,m,y,g,v,S,M,x,E,w){let T=v/x,A=S/E,P=v/2,C=S/2,D=M/2,F=x+1,L=E+1,k=0,z=0,V=new U;for(let G=0;G<L;G++){let j=G*A-C;for(let Q=0;Q<F;Q++){let ge=Q*T-P;V[_]=ge*y,V[b]=j*g,V[m]=D,l.push(V.x,V.y,V.z),V[_]=0,V[b]=0,V[m]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(Q/x),u.push(1-G/E),k+=1}}for(let G=0;G<E;G++)for(let j=0;j<x;j++){let Q=f+j+F*G,ge=f+j+F*(G+1),K=f+(j+1)+F*(G+1),me=f+(j+1)+F*G;c.push(Q,ge,me),c.push(ge,K,me),z+=6}o.addGroup(d,z,w),d+=z,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],b=n/2,m=0;y(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function y(){let v=new U,S=new U,M=0,x=(t-e)/n;for(let E=0;E<=r;E++){let w=[],T=E/r,A=T*(t-e)+e;for(let P=0;P<=s;P++){let C=P/s,D=C*c+o,F=Math.sin(D),L=Math.cos(D);S.x=A*F,S.y=-T*n+b,S.z=A*L,u.push(S.x,S.y,S.z),v.set(F,x,L).normalize(),f.push(v.x,v.y,v.z),d.push(C,1-T),w.push(p++)}_.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let T=_[w][E],A=_[w+1][E],P=_[w+1][E+1],C=_[w][E+1];(e>0||w!==0)&&(h.push(T,A,C),M+=3),(t>0||w!==r-1)&&(h.push(A,P,C),M+=3)}l.addGroup(m,M,0),m+=M}function g(v){let S=p,M=new le,x=new U,E=0,w=v===!0?e:t,T=v===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,b*T,0),f.push(0,T,0),d.push(.5,.5),p++;let A=p;for(let P=0;P<=s;P++){let D=P/s*c+o,F=Math.cos(D),L=Math.sin(D);x.x=w*L,x.y=b*T,x.z=w*F,u.push(x.x,x.y,x.z),f.push(0,T,0),M.x=F*.5+.5,M.y=L*.5*T+.5,d.push(M.x,M.y),p++}for(let P=0;P<s;P++){let C=S+P,D=A+P;v===!0?h.push(D,D+1,C):h.push(D+1,D,C),E+=3}l.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class i extends Nt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jc=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let g=new U,v=new U,S=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],g),d(t[M+1],v),d(t[M+2],S),c(g,v,S,y)}function c(y,g,v,S){let M=S+1,x=[];for(let E=0;E<=M;E++){x[E]=[];let w=y.clone().lerp(v,E/M),T=g.clone().lerp(v,E/M),A=M-E;for(let P=0;P<=A;P++)P===0&&E===M?x[E][P]=w:x[E][P]=w.clone().lerp(T,P/A)}for(let E=0;E<M;E++)for(let w=0;w<2*(M-E)-1;w++){let T=Math.floor(w/2);w%2===0?(f(x[E][T+1]),f(x[E+1][T]),f(x[E][T])):(f(x[E][T+1]),f(x[E+1][T+1]),f(x[E+1][T]))}}function l(y){let g=new U;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(y),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function h(){let y=new U;for(let g=0;g<r.length;g+=3){y.x=r[g+0],y.y=r[g+1],y.z=r[g+2];let v=b(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let g=a[y+0],v=a[y+2],S=a[y+4],M=Math.max(g,v,S),x=Math.min(g,v,S);M>.9&&x<.1&&(g<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,g){let v=y*3;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function p(){let y=new U,g=new U,v=new U,S=new U,M=new le,x=new le,E=new le;for(let w=0,T=0;w<r.length;w+=9,T+=6){y.set(r[w+0],r[w+1],r[w+2]),g.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),M.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),S.copy(y).add(g).add(v).divideScalar(3);let A=b(S);_(M,T+0,y,A),_(x,T+2,g,A),_(E,T+4,v,A)}}function _(y,g,v,S){S<0&&y.x===1&&(a[g]=y.x-1),v.x===0&&v.z===0&&(a[g]=S/2/Math.PI+.5)}function b(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new le:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new et;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends Wr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function of(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Tp=new U,Ap=new U,mu=new of,gu=new of,bu=new of,Jc=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ap.subVectors(s[0],s[1]).add(s[0]),l=Ap);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),b<1e-4&&(b=_),mu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,b),gu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,b),bu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,b)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),gu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),bu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(mu.calc(c),gu.calc(c),bu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ab(i,e){let t=1-i;return t*t*e}function Rb(i,e){return 2*(1-i)*i*e}function Cb(i,e){return i*i*e}function Ua(i,e,t,n){return Ab(i,e)+Rb(i,t)+Cb(i,n)}function Pb(i,e){let t=1-i;return t*t*t*e}function Ib(i,e){let t=1-i;return 3*t*t*i*e}function Lb(i,e){return 3*(1-i)*i*i*e}function Db(i,e){return i*i*i*e}function Oa(i,e,t,n,s){return Pb(i,e)+Ib(i,t)+Lb(i,n)+Db(i,s)}var Qa=class extends zn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(e,s.x,r.x,a.x,o.x),Oa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends zn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(e,s.x,r.x,a.x,o.x),Oa(e,s.y,r.y,a.y,o.y),Oa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends zn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends zn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends zn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends zn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y),Ua(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Rp(o,c.x,l.x,h.x,u.x),Rp(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Jc,CubicBezierCurve:Qa,CubicBezierCurve3:Zc,EllipseCurve:Wr,LineCurve:eo,LineCurve3:$c,QuadraticBezierCurve:to,QuadraticBezierCurve3:Qc,SplineCurve:no}),el=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Su[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},io=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new to(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Qa(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Wr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qr=class extends io{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new io().fromJSON(s))}return this}};function Nb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=S0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Bb(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return so(r,a,t,o,c,l,0),a}function S0(i,e,t,n,s){let r;if(s===Jb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cp(a/n|0,i[a],i[a+1],r);return r&&Xr(r,r.next)&&(ao(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Ut(t.prev,t,t.next)===0)){if(ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Wb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?kb(i,n,s,r):Fb(i)){e.push(c.i,i.i,l.i),ao(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ub(qs(i),e),so(i,e,t,n,s,r,2)):a===2&&Ob(i,e,t,n,s,r):so(qs(i),e,t,n,s,r,1);break}}}function Fb(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Da(s,o,r,c,a,l,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(h,u,f),_=Math.max(o,c,l),b=Math.max(h,u,f),m=wu(d,p,e,t,n),y=wu(_,b,e,t,n),g=i.prevZ,v=i.nextZ;for(;g&&g.z>=m&&v&&v.z<=y;){if(g.x>=d&&g.x<=_&&g.y>=p&&g.y<=b&&g!==s&&g!==a&&Da(o,h,c,u,l,f,g.x,g.y)&&Ut(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=b&&v!==s&&v!==a&&Da(o,h,c,u,l,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=m;){if(g.x>=d&&g.x<=_&&g.y>=p&&g.y<=b&&g!==s&&g!==a&&Da(o,h,c,u,l,f,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=b&&v!==s&&v!==a&&Da(o,h,c,u,l,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ub(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xr(n,s)&&E0(n,t,t.next,s)&&ro(n,s)&&ro(s,n)&&(e.push(n.i,t.i,s.i),ao(t),ao(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function Ob(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kb(a,o)){let c=T0(a,o);a=qs(a,a.next),c=qs(c,c.next),so(a,e,t,n,s,r,0),so(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=S0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Xb(l))}s.sort(zb);for(let r=0;r<s.length;r++)t=Hb(s[r],t);return t}function zb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Hb(i,e){let t=Gb(i,e);if(!t)return e;let n=T0(t,i);return qs(n,n.next),qs(t,t.next)}function Gb(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&w0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ro(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Vb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Vb(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Wb(i,e,t,n){let s=i;do s.z===0&&(s.z=wu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qb(s)}function qb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function wu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function w0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Da(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&w0(i,e,t,n,s,r,a,o)}function Kb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jb(i,e)&&(ro(i,e)&&ro(e,i)&&Yb(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Xr(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function E0(i,e,t,n){let s=Cc(Ut(i,e,t)),r=Cc(Ut(i,e,n)),a=Cc(Ut(t,n,i)),o=Cc(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Rc(i,t,e)||r===0&&Rc(i,n,e)||a===0&&Rc(t,i,n)||o===0&&Rc(t,e,n))}function Rc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cc(i){return i>0?1:i<0?-1:0}function jb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&E0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ro(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Yb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function T0(i,e){let t=Eu(i.i,i.x,i.y),n=Eu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cp(i,e,t,n){let s=Eu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tu=class{static triangulate(e,t,n=2){return Nb(e,t,n)}},ks=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pp(e),Ip(n,e);let a=e.length;t.forEach(Pp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ip(n,t[c]);let o=Tu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Pp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ip(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oo=class i extends _t{constructor(e=new qr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Zb,g,v=!1,S,M,x,E;if(m){g=m.getSpacedPoints(h),v=!0,f=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,Y),M=new U,x=new U,E=new U}f||(b=0,d=0,p=0,_=0);let w=o.extractPoints(l),T=w.shape,A=w.holes;!ks.isClockWise(T)&&(T=T.reverse());for(let Y=0,te=A.length;Y<te;Y++){let $=A[Y];ks.isClockWise($)&&(A[Y]=$.reverse())}function C(Y){let $=10000000000000001e-36,pe=Y[0];for(let he=1;he<=Y.length;he++){let ze=he%Y.length,Le=Y[ze],nt=Le.x-pe.x,st=Le.y-pe.y,Fe=nt*nt+st*st,B=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(pe.x),Math.abs(pe.y)),mt=$*B*B;if(Fe<=mt){Y.splice(ze,1),he--;continue}pe=Le}}C(T),A.forEach(C);let D=A.length,F=T;for(let Y=0;Y<D;Y++){let te=A[Y];T=T.concat(te)}function L(Y,te,$){return te||Je("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(te,$)}let k=T.length;function z(Y,te,$){let pe,he,ze,Le=Y.x-te.x,nt=Y.y-te.y,st=$.x-Y.x,Fe=$.y-Y.y,B=Le*Le+nt*nt,mt=Le*Fe-nt*st;if(Math.abs(mt)>Number.EPSILON){let We=Math.sqrt(B),je=Math.sqrt(st*st+Fe*Fe),ue=te.x-nt/We,$e=te.y+Le/We,Ne=$.x-Fe/je,Xe=$.y+st/je,N=((Ne-ue)*Fe-(Xe-$e)*st)/(Le*Fe-nt*st);pe=ue+Le*N-Y.x,he=$e+nt*N-Y.y;let R=pe*pe+he*he;if(R<=2)return new le(pe,he);ze=Math.sqrt(R/2)}else{let We=!1;Le>Number.EPSILON?st>Number.EPSILON&&(We=!0):Le<-Number.EPSILON?st<-Number.EPSILON&&(We=!0):Math.sign(nt)===Math.sign(Fe)&&(We=!0),We?(pe=-nt,he=Le,ze=Math.sqrt(B)):(pe=Le,he=nt,ze=Math.sqrt(B/2))}return new le(pe/ze,he/ze)}let V=[];for(let Y=0,te=F.length,$=te-1,pe=Y+1;Y<te;Y++,$++,pe++)$===te&&($=0),pe===te&&(pe=0),V[Y]=z(F[Y],F[$],F[pe]);let G=[],j,Q=V.concat();for(let Y=0,te=D;Y<te;Y++){let $=A[Y];j=[];for(let pe=0,he=$.length,ze=he-1,Le=pe+1;pe<he;pe++,ze++,Le++)ze===he&&(ze=0),Le===he&&(Le=0),j[pe]=z($[pe],$[ze],$[Le]);G.push(j),Q=Q.concat(j)}let ge;if(b===0)ge=ks.triangulateShape(F,A);else{let Y=[],te=[];for(let $=0;$<b;$++){let pe=$/b,he=d*Math.cos(pe*Math.PI/2),ze=p*Math.sin(pe*Math.PI/2)+_;for(let Le=0,nt=F.length;Le<nt;Le++){let st=L(F[Le],V[Le],ze);xe(st.x,st.y,-he),pe===0&&Y.push(st)}for(let Le=0,nt=D;Le<nt;Le++){let st=A[Le];j=G[Le];let Fe=[];for(let B=0,mt=st.length;B<mt;B++){let We=L(st[B],j[B],ze);xe(We.x,We.y,-he),pe===0&&Fe.push(We)}pe===0&&te.push(Fe)}}ge=ks.triangulateShape(Y,te)}let K=ge.length,me=p+_;for(let Y=0;Y<k;Y++){let te=f?L(T[Y],Q[Y],me):T[Y];v?(x.copy(S.normals[0]).multiplyScalar(te.x),M.copy(S.binormals[0]).multiplyScalar(te.y),E.copy(g[0]).add(x).add(M),xe(E.x,E.y,E.z)):xe(te.x,te.y,0)}for(let Y=1;Y<=h;Y++)for(let te=0;te<k;te++){let $=f?L(T[te],Q[te],me):T[te];v?(x.copy(S.normals[Y]).multiplyScalar($.x),M.copy(S.binormals[Y]).multiplyScalar($.y),E.copy(g[Y]).add(x).add(M),xe(E.x,E.y,E.z)):xe($.x,$.y,u/h*Y)}for(let Y=b-1;Y>=0;Y--){let te=Y/b,$=d*Math.cos(te*Math.PI/2),pe=p*Math.sin(te*Math.PI/2)+_;for(let he=0,ze=F.length;he<ze;he++){let Le=L(F[he],V[he],pe);xe(Le.x,Le.y,u+$)}for(let he=0,ze=A.length;he<ze;he++){let Le=A[he];j=G[he];for(let nt=0,st=Le.length;nt<st;nt++){let Fe=L(Le[nt],j[nt],pe);v?xe(Fe.x,Fe.y+g[h-1].y,g[h-1].x+$):xe(Fe.x,Fe.y,u+$)}}}se(),be();function se(){let Y=s.length/3;if(f){let te=0,$=k*te;for(let pe=0;pe<K;pe++){let he=ge[pe];ht(he[2]+$,he[1]+$,he[0]+$)}te=h+b*2,$=k*te;for(let pe=0;pe<K;pe++){let he=ge[pe];ht(he[0]+$,he[1]+$,he[2]+$)}}else{for(let te=0;te<K;te++){let $=ge[te];ht($[2],$[1],$[0])}for(let te=0;te<K;te++){let $=ge[te];ht($[0]+k*h,$[1]+k*h,$[2]+k*h)}}n.addGroup(Y,s.length/3-Y,0)}function be(){let Y=s.length/3,te=0;re(F,te),te+=F.length;for(let $=0,pe=A.length;$<pe;$++){let he=A[$];re(he,te),te+=he.length}n.addGroup(Y,s.length/3-Y,1)}function re(Y,te){let $=Y.length;for(;--$>=0;){let pe=$,he=$-1;he<0&&(he=Y.length-1);for(let ze=0,Le=h+b*2;ze<Le;ze++){let nt=k*ze,st=k*(ze+1),Fe=te+pe+nt,B=te+he+nt,mt=te+he+st,We=te+pe+st;Te(Fe,B,mt,We)}}}function xe(Y,te,$){c.push(Y),c.push(te),c.push($)}function ht(Y,te,$){Ve(Y),Ve(te),Ve($);let pe=s.length/3,he=y.generateTopUV(n,s,pe-3,pe-2,pe-1);ce(he[0]),ce(he[1]),ce(he[2])}function Te(Y,te,$,pe){Ve(Y),Ve(te),Ve(pe),Ve(te),Ve($),Ve(pe);let he=s.length/3,ze=y.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);ce(ze[0]),ce(ze[1]),ce(ze[3]),ce(ze[1]),ce(ze[2]),ce(ze[3])}function Ve(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function ce(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $b(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Su[s.type]().fromJSON(s)),new i(n,e.options)}},Zb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],b=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(f,1-p),new le(_,1-m)]:[new le(o,1-c),new le(h,1-u),new le(d,1-p),new le(b,1-m)]}};function $b(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qi=class i extends jc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yi=class i extends _t{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new U,f=new le,d=new U,p=new U,_=new U,b=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:b=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-b,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:b=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-b,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=t;y++){let g=n+y*h*s,v=Math.sin(g),S=Math.cos(g);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),o.push(f.x,f.y);let x=c[3*M+0]*v,E=c[3*M+1],w=c[3*M+0]*S;l.push(x,E,w)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){let v=g+y*e.length,S=v,M=v+e.length,x=v+e.length+1,E=v+1;r.push(S,M,E),r.push(x,E,M)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("uv",new Ye(o,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Mn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],p=[],_=[],b=[];for(let m=0;m<h;m++){let y=m*f-a;for(let g=0;g<l;g++){let v=g*u-r;p.push(v,-y,0),_.push(0,0,1),b.push(g/o),b.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let g=y+l*m,v=y+l*(m+1),S=y+1+l*(m+1),M=y+1+l*m;d.push(g,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hn=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],_=[],b=[];for(let m=0;m<=n;m++){let y=[],g=m/n,v=a+g*o,S=e*Math.cos(v),M=Math.sqrt(e*e-S*S),x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t,T=s+w*r;u.x=-M*Math.cos(T),u.y=S,u.z=M*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),b.push(w+x,1-g),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let g=h[m][y+1],v=h[m][y],S=h[m+1][y],M=h[m+1][y+1];(m!==0||a>0)&&d.push(g,v,M),(m!==n-1||c<Math.PI)&&d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sn=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let b=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(b))*Math.cos(y),d.y=(e+t*Math.cos(b))*Math.sin(y),d.z=t*Math.sin(b),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let b=1;b<=s;b++){let m=(s+1)*_+b-1,y=(s+1)*(_-1)+b-1,g=(s+1)*(_-1)+b,v=(s+1)*_+b;c.push(m,y,v),c.push(y,g,v)}this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lp(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var A0={clone:er,merge:bn},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xs=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Xs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var co=class extends mn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nl=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function nx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function ix(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fs:r=e,o=2*t-n;break;case Ba:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fs:a=e,c=2*n-t;break;case Ba:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,b=_*p,m=-f*b+2*f*_-f*p,y=(1+f)*b+(-1.5-2*f)*_+(-.5+f)*p+1,g=(-1-d)*b+(1.5+d)*_+.5*p,v=d*b-d*_;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[l+S]+g*a[c+S]+v*a[u+S];return r}},lo=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},rl=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let b=0;b!==o;++b)r[b]=a[l+b]*_+a[c+b]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[l+p],b=a[c+p],m=d*f+p*2,y=u[m],g=u[m+1],v=e*f+p*2,S=h[v],M=h[v+1],x=rx(n,t,y,S,s);r[p]=R0(x,_,g,M,b)}return r}};function R0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=R0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=sx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Na(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Dc;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Na(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Na(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Wg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Os;var Xi=class extends In{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Us;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="color";var Ki=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ki.prototype.ValueTypeName="number";var ol=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ji=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends In{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Us;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var Ji=class{constructor(e="",t=-1,n=[],s=eh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ox(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=nx(c);c=Dp(c,1,h),l=Dp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ax(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return ho;case"quaternion":return ji;case"bool":case"boolean":return Xi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ox(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ax(i.type);if(i.times===void 0){let n=[],s=[];ix(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Na(i.settings)&&(t.settings={inTangents:us(i.settings.inTangents,Float32Array),outTangents:us(i.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new cl,Si=class{constructor(e){this.manager=e!==void 0?e:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Au=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Bi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,b=new ReadableStream({start(m){y();function y(){u.read().then(({done:g,value:v})=>{if(g)m.close();else{_+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let M=0,x=h.length;M<x;M++){let E=h[M];E.onProgress&&E.onProgress(S)}m.enqueue(v),y()}},g=>{m.error(g)})}}});return new Response(b)}else throw new Au(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{_i.add(`file:${e}`,l);let h=Bi[e];delete Bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Bi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,ll=class extends Si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Rr.get(a);u===void 0&&(u=[],Rr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Fr("img");function c(){h(),t&&t(this);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),_i.remove(`image:${e}`);let f=Rr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ks=class extends Si{constructor(e){super(e)}load(e,t,n,s){let r=new $t,a=new ll(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},js=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uo=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new et,Up=new U,Op=new U,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Op),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pc=new U,Ic=new pn,xi=new U,fo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pc,Ic,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pc,Ic,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new U,Bp=new le,zp=new le,Zt=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,zp),t.subVectors(zp,Bp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ru=class extends jr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},po=class extends js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ru}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cu=class extends jr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Ys=class extends js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pu=class extends jr{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _u=new WeakMap,mo=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{_u.has(a)===!0?(s&&s(_u.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),_u.set(c,l),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=-90,Pr=1,Yr=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let c=new Zt(Cr,Pr,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Cr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){pn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;pn.multiplyQuaternionsFlat(e,a,e,t,e,n),pn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},lf="\\[\\]\\.:\\/",cx=new RegExp("["+lf+"]","g"),hf="[^"+lf+"]",lx="[^"+lf.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",hf),ux=/(WCOD+)?/.source.replace("WCOD",lx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),px=new RegExp("^"+hx+ux+fx+dx+"$"),mx=["material","materials","bones","map"],Lc=["__proto__","constructor","prototype"],Iu=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=px.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lc.includes(n)||Lc.includes(t.objectIndex)||Lc.includes(s)||Lc.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Iu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ns,endingEnd:Ns};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ql,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case c0:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case eh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===o0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===$l){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Fs,s.endingEnd=Fs):(e?s.endingStart=this.zeroSlopeAtStart?Fs:Ns:s.endingStart=Ba,t?s.endingEnd=this.zeroSlopeAtEnd?Fs:Ns:s.endingEnd=Ba),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},gx=new Float32Array(1),go=class extends hi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;p=new ul(At.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new lo(new Float32Array(2),new Float32Array(2),1,gx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ji.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=eh),c!==void 0){let u=c.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new fl(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ji.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Lu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function uf(i,e,t,n){let s=bx(n);switch(t){case Yu:return i*e;case xl:return i*e/s.components*s.byteLength;case _l:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Ju:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:case El:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Co:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case Kl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Po:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bx(i){switch(i){case cn:case qu:return{byteLength:1,components:1};case Qr:case Xu:case Vn:return{byteLength:2,components:1};case gl:case bl:return{byteLength:2,components:4};case Gn:case ml:case gn:return{byteLength:4,components:1};case Ku:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Z0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _x(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],b=f[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++d,f[d]=b)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let b=f[p];i.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,b_=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,x_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,__=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,V1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,X1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,J1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,$1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:vx,alphahash_pars_fragment:yx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Px,beginnormal_vertex:Ix,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:kx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:Hx,color_vertex:Gx,common:Vx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:qx,displacementmap_vertex:Xx,emissivemap_fragment:Kx,emissivemap_pars_fragment:jx,colorspace_fragment:Yx,colorspace_pars_fragment:Jx,envmap_fragment:Zx,envmap_common_pars_fragment:$x,envmap_pars_fragment:Qx,envmap_pars_vertex:e_,envmap_physical_pars_fragment:u_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:o_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:l_,lights_pars_begin:h_,lights_toon_fragment:f_,lights_toon_pars_fragment:d_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:b_,lights_fragment_begin:x_,lights_fragment_maps:__,lights_fragment_end:v_,lightprobes_pars_fragment:y_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:I_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:N_,morphtarget_pars_vertex:F_,morphtarget_vertex:k_,normal_fragment_begin:U_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:z_,normal_vertex:H_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:X_,opaque_fragment:K_,packing:j_,premultiplied_alpha_fragment:Y_,project_vertex:J_,dithering_fragment:Z_,dithering_pars_fragment:$_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:c1,specularmap_fragment:l1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:b1,worldpos_vertex:x1,background_vert:_1,background_frag:v1,backgroundCube_vert:y1,backgroundCube_frag:M1,cube_vert:S1,cube_frag:w1,depth_vert:E1,depth_frag:T1,distance_vert:A1,distance_frag:R1,equirect_vert:C1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:L1,meshbasic_vert:D1,meshbasic_frag:N1,meshlambert_vert:F1,meshlambert_frag:k1,meshmatcap_vert:U1,meshmatcap_frag:O1,meshnormal_vert:B1,meshnormal_frag:z1,meshphong_vert:H1,meshphong_frag:G1,meshphysical_vert:V1,meshphysical_frag:W1,meshtoon_vert:q1,meshtoon_frag:X1,points_vert:K1,points_frag:j1,shadow_vert:Y1,shadow_frag:J1,sprite_vert:Z1,sprite_frag:$1},ko=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yt(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Zs});r.uniforms.tEquirect.value=t;let a=new Z(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Wt),new Yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Z(new yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(i,e,t){return new ko(i,{minFilter:Ti,generateMipmaps:e,type:Vn,colorSpace:vn,depthBuffer:t})}function na(i,e,t){return new $n({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:En,blending:Zs,depthTest:!1,depthWrite:!1})}function P0(i){return na(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I0(i){return na(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q1=256,L0=256,ev=512,pf=class{constructor(e){this._cubeMapGenerator=new rh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),Q1),o=Math.min(2*a,L0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ah(a,!1,!1),n.texture.minFilter=Wt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Do(s),L0),ev);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tv(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ce={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ci={basic:{uniforms:bn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:bn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:bn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:bn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:bn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:bn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:bn([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:bn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:bn([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:bn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:bn([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:bn([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:bn([Ce.lights,Ce.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ci.physical={uniforms:bn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ih={r:0,b:0,g:0},nv=new et,$0=new tt;$0.set(-1,0,0,0,1,0,0,0,1);function iv(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function _(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Qi||x===bs||x===Mo||x===So)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=b(S):M=e.get(M)}return M}function b(S){let M=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let E=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==E){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new pf(i)),x.renderTarget=p.fromTexture(M,E,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(S){let M=!1,x=_(S);x===null?g(a,o):x&&x.isColor&&(g(x,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,M){let x=_(M);x&&x.isCubeTexture?(l===void 0&&(l=new Z(new yt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:er(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($0),l.material.toneMapped=ut.getTransfer(x.colorSpace)!==wt,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Z(new Mn(2,2),new $n({name:"BackgroundMaterial",uniforms:er(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ut.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,M){S.getRGB(ih,cf(i)),t.buffers.color.setClear(ih.r,ih.g,ih.b,M,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:m,addToRenderList:y,dispose:v}}function sv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(A,P,C,D,F){let L=!1,k=u(A,D,C,P);r!==k&&(r=k,l(r.object)),L=d(A,D,C,F),L&&p(A,D,C,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(A,P,C,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,P,C,D){let F=D.wireframe===!0,L=n[P.id];L===void 0&&(L={},n[P.id]=L);let k=A.isInstancedMesh===!0?A.id:0,z=L[k];z===void 0&&(z={},L[k]=z);let V=z[C.id];V===void 0&&(V={},z[C.id]=V);let G=V[F];return G===void 0&&(G=f(c()),V[F]=G),G}function f(A){let P=[],C=[],D=[];for(let F=0;F<t;F++)P[F]=0,C[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:D,object:A,attributes:{},index:null}}function d(A,P,C,D){let F=r.attributes,L=P.attributes,k=0,z=C.getAttributes();for(let V in z)if(z[V].location>=0){let j=F[V],Q=L[V];if(Q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),j===void 0||j.attribute!==Q||Q&&j.data!==Q.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(A,P,C,D){let F={},L=P.attributes,k=0,z=C.getAttributes();for(let V in z)if(z[V].location>=0){let j=L[V];j===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(j=A.instanceColor));let Q={};Q.attribute=j,j&&j.data&&(Q.data=j.data),F[V]=Q,k++}r.attributes=F,r.attributesNum=k,r.index=D}function _(){let A=r.newAttributes;for(let P=0,C=A.length;P<C;P++)A[P]=0}function b(A){m(A,0)}function m(A,P){let C=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;C[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),F[A]!==P&&(i.vertexAttribDivisor(A,P),F[A]=P)}function y(){let A=r.newAttributes,P=r.enabledAttributes;for(let C=0,D=P.length;C<D;C++)P[C]!==A[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function g(A,P,C,D,F,L,k){k===!0?i.vertexAttribIPointer(A,P,C,F,L):i.vertexAttribPointer(A,P,C,D,F,L)}function v(A,P,C,D){_();let F=D.attributes,L=C.getAttributes(),k=P.defaultAttributeValues;for(let z in L){let V=L[z];if(V.location>=0){let G=F[z];if(G===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let j=G.normalized,Q=G.itemSize,ge=e.get(G);if(ge===void 0)continue;let K=ge.buffer,me=ge.type,se=ge.bytesPerElement,be=me===i.INT||me===i.UNSIGNED_INT||G.gpuType===ml;if(G.isInterleavedBufferAttribute){let re=G.data,xe=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ht=G.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Te=0;Te<V.locationSize;Te++)m(V.location+Te,re.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<V.locationSize;Te++)b(V.location+Te);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Te=0;Te<V.locationSize;Te++)g(V.location+Te,Q/V.locationSize,me,j,xe*se,(ht+Q/V.locationSize*Te)*se,be)}else{if(G.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)m(V.location+re,G.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let re=0;re<V.locationSize;re++)b(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,K);for(let re=0;re<V.locationSize;re++)g(V.location+re,Q/V.locationSize,me,j,Q*se,Q/V.locationSize*re*se,be)}}else if(k!==void 0){let j=k[z];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}y()}function S(){w();for(let A in n){let P=n[A];for(let C in P){let D=P[C];for(let F in D){let L=D[F];for(let k in L)h(L[k].object),delete L[k];delete D[F]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let C in P){let D=P[C];for(let F in D){let L=D[F];for(let k in L)h(L[k].object),delete L[k];delete D[F]}}delete n[A.id]}function x(A){for(let P in n){let C=n[P];for(let D in C){let F=C[D];if(F[A.id]===void 0)continue;let L=F[A.id];for(let k in L)h(L[k].object),delete L[k];delete F[A.id]}}}function E(A){for(let P in n){let C=n[P],D=A.isInstancedMesh===!0?A.id:0,F=C[D];if(F!==void 0){for(let L in F){let k=F[L];for(let z in k)h(k[z].object),delete k[z];delete F[L]}delete C[D],Object.keys(C).length===0&&delete n[P]}}}function w(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:b,disableUnusedAttributes:y}}function rv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==cn&&x!==gn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:v,maxSamples:S,samples:M}}function ov(i){let e=this,t=null,n=0,s=!1,r=!1,a=new li,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,b=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!b)r?h(null):l();else{let y=r?0:n,g=y*4,v=m.clippingState||null;c.value=v,v=h(p,f,g,d);for(let S=0;S!==g;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,b=null;if(_!==0){if(b=c.value,p!==!0||b===null){let m=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(b===null||b.length<m)&&(b=new Float32Array(m));for(let g=0,v=d;g!==_;++g,v+=4)a.copy(u[g]).applyMatrix4(y,o),a.normal.toArray(b,v),b[v+3]=a.constant}c.value=b,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,b}}var D0=256,cv=3,lv=20,Q0=256,em=16,hv=3,uv=new U,fv=new Be,oh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=uv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(fv));let b=new Yr(n,s,h);return b.position.copy(o),b.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(D0,Do(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===bs?this._setSize(e.image.length===0?D0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ah(e,!1,!1),n=Math.log2(e)-cv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ah(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/em);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Q0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dv(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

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
	`)}function pv(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:em}},`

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
	`)}function mv(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function gv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Mo||d===So)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new ko(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Mo||d===So,_=d===Qi||d===bs;if(p||_){let b=t.get(f),m=b!==void 0?b.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new oh(i)),b=p?n.fromEquirectangular(f,b):n.fromCubemap(f,b),b.texture.pmremVersion=f.pmremVersion,t.set(f,b),b.texture;if(b!==void 0)return b.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new oh(i)),b=p?n.fromEquirectangular(f):n.fromCubemap(f),b.texture.pmremVersion=f.pmremVersion,t.set(f,b),f.addEventListener("dispose",h),b.texture):null}}}return f}function o(f,d){return d===Mo?f.mapping=Qi:d===So&&(f.mapping=bs),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let b in p.attributes)e.remove(p.attributes[b]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let b in _)e.update(_[b],i.ARRAY_BUFFER)}function u(p){let _=p.index,b=p.attributes.position,m=0;if(b===void 0)return;let y=_!==null?_.count:b.count-1,g=b.count>=65535?zr:Gi,v=new g(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;m=_.version;for(let E=0,w=0;E<y;E+=3){let T=x[E+0],A=x[E+1],P=x[E+2];S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=P,S[w++]=P,S[w++]=T}}else{m=b.version;for(let x=0,E=0;x<y;x+=3){let w=x+0,T=x+1,A=x+2;S[E++]=w,S[E++]=T,S[E++]=T,S[E++]=A,S[E++]=A,S[E++]=w}}v.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,v)}function f(p){let _=r.get(p);if(_){let b=p.index;b!==null&&_.version<b.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function _v(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let b=0;b<d;b++)_+=f[b];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function vv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],g=0;d===!0&&(g=1),p===!0&&(g=2),_===!0&&(g=3);let v=o.attributes.position.count*g,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*S*4*u),x=new Ga(M,v,S,u);x.type=gn,x.needsUpdate=!0;let E=g*4;for(let T=0;T<u;T++){let A=b[T],P=m[T],C=y[T],D=v*S*4*T;for(let F=0;F<A.count;F++){let L=F*E;d===!0&&(s.fromBufferAttribute(A,F),M[D+L+0]=s.x,M[D+L+1]=s.y,M[D+L+2]=s.z,M[D+L+3]=0),p===!0&&(s.fromBufferAttribute(P,F),M[D+L+4]=s.x,M[D+L+5]=s.y,M[D+L+6]=s.z,M[D+L+7]=0),_===!0&&(s.fromBufferAttribute(C,F),M[D+L+8]=s.x,M[D+L+9]=s.y,M[D+L+10]=s.z,M[D+L+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new le(v,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mv(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Sv={[Uu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[zu]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[Hu]:"CUSTOM_TONE_MAPPING"};function wv(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new _t;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Z(h,u),d=new Zi(-1,1,1,-1,0,1),p=null,_=null,b=!1,m,y=null,g=[],v=!1,S=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),c!==null&&c.setSize(M,x);for(let E=0;E<g.length;E++){let w=g[E];w.setSize&&w.setSize(M,x)}},this.setEffects=function(M){g=M,v=g.length>0&&g[0].isRenderPass===!0;let x=a.width,E=a.height;g.length>0&&o===null&&(o=new yn(x,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(x,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&g.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new fi(x,E),r===!0&&(l.format=Ai,l.type=Qs)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<g.length;T++){let A=g[T];A.setSize&&A.setSize(x,E),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,x){if(b||M.toneMapping===Ei&&g.length===0)return!1;if(y=x,x!==null){let E=x.width,w=x.height;(a.width!==E||a.height!==w)&&this.setSize(E,w)}return v===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=m,b=!0;let x=performance.now(),E=(x-S)/1e3;S=x;let w=a,T=o;for(let A=0;A<g.length;A++){let P=g[A];P.enabled!==!1&&(P.render(M,T,w,E),P.needsSwap!==!1&&(w=T,T=T===o?c:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},ut.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let A=Sv[_];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(y),M.render(f,d),y=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var tm=new $t,nm=new fi(1,1),im=new Ja(1),sm=new Ga,rm=new Wc,am=new Ya,N0=[],F0=[],k0=new Float32Array(16),U0=new Float32Array(9),O0=new Float32Array(4);function ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lh(i,e){let t=F0[e];t===void 0&&(t=new Int32Array(e),F0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),en(t,n)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;U0.set(n),i.uniformMatrix3fv(this.addr,!1,U0),en(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;k0.set(n),i.uniformMatrix4fv(this.addr,!1,k0),en(t,n)}}function Lv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function hh(i){return i.version===0&&(i.compareFunction=ef,i.needsUpdate=!0),i}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hh(nm):r=tm,t.setTexture2D(e||r,s)}function Hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rm,s)}function Gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hh(im):r=am,t.setTextureCube(e||r,s)}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sm,s)}function Wv(i){switch(i){case 5126:return Ev;case 35664:return Tv;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return kv;case 36294:return Uv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}function qv(i,e){i.uniform1fv(this.addr,e)}function Xv(i,e){let t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function Kv(i,e){let t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function jv(i,e){let t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function Yv(i,e){let t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jv(i,e){let t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zv(i,e){let t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Qv(i,e){i.uniform2iv(this.addr,e)}function ey(i,e){i.uniform3iv(this.addr,e)}function ty(i,e){i.uniform4iv(this.addr,e)}function ny(i,e){i.uniform1uiv(this.addr,e)}function iy(i,e){i.uniform2uiv(this.addr,e)}function sy(i,e){i.uniform3uiv(this.addr,e)}function ry(i,e){i.uniform4uiv(this.addr,e)}function ay(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hh(nm):a=tm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function oy(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rm,r[a])}function cy(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hh(im):a=am;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ly(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sm,r[a])}function hy(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return Kv;case 35666:return jv;case 35674:return Yv;case 35675:return Jv;case 35676:return Zv;case 5124:case 35670:return $v;case 35667:case 35671:return Qv;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}var mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},gf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hy(t.type)}},bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ff=/(\w+)(\])?(\[|\.)?/g;function B0(i,e){i.seq.push(e),i.map[e.id]=e}function uy(i,e,t){let n=i.name,s=n.length;for(ff.lastIndex=0;;){let r=ff.exec(n),a=ff.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){B0(t,l===void 0?new mf(o,i,e):new gf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bf(o),B0(t,u)),t=u}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);uy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function z0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fy=37297,dy=0;function py(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var H0=new tt;function my(i){ut._getMatrix(H0,ut.workingColorSpace,i);let e=`mat3( ${H0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function G0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+py(i.getShaderSource(e),o)}else return r}function gy(i,e){let t=my(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[Uu]:"Linear",[Ou]:"Reinhard",[Bu]:"Cineon",[zu]:"ACESFilmic",[Gu]:"AgX",[Vu]:"Neutral",[Hu]:"Custom"};function xy(i,e){let t=by[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new U;function _y(){ut.getLuminanceCoefficients(sh);let i=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function yy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function My(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fo(i){return i!==""}function V0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function W0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xf(i){return i.replace(Sy,wy)}function wy(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xf(t)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(i){return i.replace(Ey,Ty)}function Ty(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function X0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ay={[bo]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function Ry(i){return Ay[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cy={[bs]:"ENVMAP_MODE_REFRACTION"};function Py(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[ku]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function Ly(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[i.combine]||"ENVMAP_BLENDING_NONE"}function Dy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ry(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Py(t),u=Ly(t),f=vy(t),d=yy(r),p=s.createProgram(),_,b,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fo).join(`
`),_.length>0&&(_+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fo).join(`
`),b.length>0&&(b+=`
`)):(_=[X0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),b=[X0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,gy("linearToOutputTexel",t.outputColorSpace),_y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=xf(a),a=V0(a,t),a=W0(a,t),o=xf(o),o=V0(o,t),o=W0(o,t),a=q0(a),o=q0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,b=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let y=m+_+a,g=m+b+o,v=z0(s,s.VERTEX_SHADER,y),S=z0(s,s.FRAGMENT_SHADER,g);s.attachShader(p,v),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(v)||"",C=s.getShaderInfoLog(S)||"",D=A.trim(),F=P.trim(),L=C.trim(),k=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let V=G0(s,v,"vertex"),G=G0(s,S,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+V+`
`+G)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(F===""||L==="")&&(z=!1);z&&(T.diagnostics={runnable:k,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:L,prefix:b}})}s.deleteShader(v),s.deleteShader(S),x=new ta(s,p),E=My(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,fy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var Ny=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=Ny++,this.code=e,this.usedTimes=0}};function Fy(i){return i===xs||i===Co||i===Po}function ky(i,e,t,n,s,r){let a=new Va,o=new _f,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,E,w,T,A,P){let C=T.fog,D=A.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||F,L),z=f[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=G!==void 0?G.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let ge,K,me,se;if(z){let Re=Ci[z];ge=Re.vertexShader,K=Re.fragmentShader}else{ge=x.vertexShader,K=x.fragmentShader;let Re=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Re,lt),me=Re.id,se=lt.id}let be=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),xe=A.isInstancedMesh===!0,ht=A.isBatchedMesh===!0,Te=!!x.map,Ve=!!x.matcap,ce=!!k,Y=ce&&k.isPMREMTexture===!0,te=!!x.aoMap,$=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,ze=!!x.displacementMap,Le=!!x.emissiveMap,nt=!!x.metalnessMap,st=!!x.roughnessMap,Fe=x.anisotropy>0,B=x.clearcoat>0,mt=x.diffuseRoughness>0,We=x.dispersion>0,je=x.retroreflectivity>0,ue=x.iridescence>0,$e=x.sheen>0,Ne=x.transmission>0,Xe=Fe&&!!x.anisotropyMap,N=B&&!!x.clearcoatMap,R=B&&!!x.clearcoatNormalMap,W=B&&!!x.clearcoatRoughnessMap,oe=mt&&!!x.diffuseRoughnessMap,ae=ue&&!!x.iridescenceMap,ve=ue&&!!x.iridescenceThicknessMap,Me=$e&&!!x.sheenColorMap,ne=$e&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ye=!!x.specularColorMap,ke=!!x.specularIntensityMap,O=Ne&&!!x.transmissionMap,ee=Ne&&!!x.thicknessMap,fe=!!x.gradientMap,_e=!!x.alphaMap,Ee=x.alphaTest>0,Ae=!!x.alphaHash,Ze=!!x.extensions,de=Ei;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(de=i.toneMapping);let ot=Y?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ge={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:ge,fragmentShader:K,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:ht,batchingColor:ht&&A._colorsTexture!==null,instancing:xe,instancingColor:xe&&A.instanceColor!==null,instancingMorph:xe&&A.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:Ve,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:Y,envMapMaxLod:Y?ot.length-1:null,envMapSize:Y?ot[0].width:null,aoMap:te,lightMap:$,bumpMap:pe,normalMap:he,displacementMap:ze,emissiveMap:Le,normalMapObjectSpace:he&&x.normalMapType===h0,normalMapTangentSpace:he&&x.normalMapType===Lo,packedNormalMap:he&&x.normalMapType===Lo&&Fy(x.normalMap.format),metalnessMap:nt,roughnessMap:st,anisotropy:Fe,anisotropyMap:Xe,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:mt,diffuseRoughnessMap:oe,dispersion:We,retroreflection:je,iridescence:ue,iridescenceMap:ae,iridescenceThicknessMap:ve,sheen:$e,sheenColorMap:Me,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ye,specularIntensityMap:ke,transmission:Ne,transmissionMap:O,thicknessMap:ee,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ee,alphaHash:Ae,combine:x.combine,mapUv:Te&&d(x.map.channel),aoMapUv:te&&d(x.aoMap.channel),lightMapUv:$&&d(x.lightMap.channel),bumpMapUv:pe&&d(x.bumpMap.channel),normalMapUv:he&&d(x.normalMap.channel),displacementMapUv:ze&&d(x.displacementMap.channel),emissiveMapUv:Le&&d(x.emissiveMap.channel),metalnessMapUv:nt&&d(x.metalnessMap.channel),roughnessMapUv:st&&d(x.roughnessMap.channel),anisotropyMapUv:Xe&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(x.sheenRoughnessMap.channel),specularMapUv:ie&&d(x.specularMap.channel),specularColorMapUv:ye&&d(x.specularColorMap.channel),specularIntensityMapUv:ke&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:_e&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||Fe),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Te||_e),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pt,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)E.push(w),E.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(b(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function b(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let E=f[x.type],w;if(E){let T=Ci[E];w=A0.clone(T.uniforms)}else w=x.uniforms;return w}function g(x,E){let w=h.get(E);return w!==void 0?++w.usedTimes:(w=new Dy(i,E,x,s),l.push(w),h.set(E,w)),w}function v(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:g,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:M}}function Uy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Oy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function K0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function j0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,b,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:b,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=b,y.group=m),e++,y}function c(f,d,p,_,b,m,y){y.reversedDepth===!0&&(b=-b);let g=o(f,d,p,_,b,m);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):t.push(g)}function l(f,d,p,_,b,m){let y=o(f,d,p,_,b,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||Oy),n.length>1&&n.sort(d||K0),s.length>1&&s.sort(d||K0)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function By(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new j0,i.set(n,[a])):s>=r.length?(a=new j0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gy=0;function Vy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wy(i){let e=new zy,t=Hy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new et,a=new et;function o(l){let h=0,u=0,f=0,d=0,p=0,_=0,b=0,m=0,y=0,g=0,v=0,S=0,M=0,x=0,E=0,w=0;l.sort(Vy);for(let A=0,P=l.length;A<P;A++){let C=l[A],D=C.color,F=C.intensity,L=C.distance,k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xs?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(C.isSunLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,G=t.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=k;let j=V.getViewportCount();for(let Q=0;Q<j;Q++)n.sunShadowMatrix[_+Q]=V.getMatrix(Q),n.sunShadowCascade[_+Q]=V._cascadeData[Q];_+=j,p++}n.sun[d]=z,d++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,G=t.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[b]=G,n.directionalShadowMap[b]=k,n.directionalShadowMatrix[b]=C.shadow.matrix,S++}n.directional[b]=z,b++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(F),z.distance=L,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[y]=z;let V=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,V.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[y]=V.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=k,x++}y++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(D).multiplyScalar(F),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let V=C.shadow,G=t.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=z,m++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(F),z.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[v]=z,v++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==b||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=b,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,T.sunLength=d,T.directionalLength=b,T.pointLength=m,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=E,n.version=Gy++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,b=0,m=h.matrixWorldInverse;for(let y=0,g=l.length;y<g;y++){let v=l[y];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function Y0(i){let e=new Wy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Y0(i),e.set(s,[o])):r>=a.length?(o=new Y0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Yy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],J0=new et,No=new U,df=new U;function Jy(i,e,t){let n=new ms,s=new le,r=new le,a=new bt,o=new nl,c=new il,l={},h=t.maxTextureSize,u={[Ln]:En,[En]:Ln,[pt]:pt},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Xy,fragmentShader:Ky}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Z(p,f),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let m=this.type;this.render=function(M,x,E){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||M.length===0)return;this.type===Vp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Zs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=M.length;D<F;D++){let L=M[D],k=L.shadow;if(k===void 0){qe("WebGLShadowMap:",L,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Jr){if(L.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new yn(s.x,s.y,{format:xs,type:Vn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),k.map.texture.name=L.name+".shadowMap",k.map.depthTexture=new fi(s.x,s.y,gn),k.map.depthTexture.name=L.name+".shadowMapDepth",k.map.depthTexture.format=vi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Et,k.map.depthTexture.magFilter=Et}else L.isPointLight?(k.map=new ko(s.x),k.map.depthTexture=new Ja(s.x,Gn)):(k.map=new yn(s.x,s.y),k.map.depthTexture=new fi(s.x,s.y,Gn)),k.map.depthTexture.name=L.name+".shadowMap",k.map.depthTexture.format=vi,this.type===bo?(k.map.depthTexture.compareFunction=V?Qu:$u,k.map.depthTexture.minFilter=Wt,k.map.depthTexture.magFilter=Wt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Et,k.map.depthTexture.magFilter=Et);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();L.isPointLight!==!0&&k.updateMatrices(L,E);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let Q=0;Q<G;Q++){let ge=k.getCamera(Q);if(L.isPointLight){let K=k.camera,me=k.matrix,se=L.distance||K.far;se!==K.far&&(K.far=se,K.updateProjectionMatrix()),No.setFromMatrixPosition(L.matrixWorld),K.position.copy(No),df.copy(K.position),df.add(jy[Q]),K.up.copy(Yy[Q]),K.lookAt(df),K.updateMatrixWorld(),me.makeTranslation(-No.x,-No.y,-No.z),J0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(J0,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(Q);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a)}n=k.getFrustum(Q),v(x,E,ge,L,j,this.type)}k.isPointLightShadow!==!0&&this.type===Jr&&y(k,E),k.needsUpdate=!1}m=this.type,b.needsUpdate=!1,i.setRenderTarget(w,T,A)};function y(M,x){let E=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:xs,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,E,d,_,null)}function g(M,x,E,w){let T=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)T=A;else if(T=E.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=T.uuid,C=x.uuid,D=l[P];D===void 0&&(D={},l[P]=D);let F=D[C];F===void 0&&(F=T.clone(),D[C]=F,x.addEventListener("dispose",S)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,w===Jr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=E}return T}function v(M,x,E,w,T,A){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Jr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let D=e.update(M),F=M.material;if(Array.isArray(F)){let L=D.groups;for(let k=0,z=L.length;k<z;k++){let V=L[k],G=F[V.materialIndex];if(G&&G.visible){let j=g(M,G,w,A);M.onBeforeShadow(i,M,x,E,D,j,V),i.renderBufferDirect(E,null,D,j,M,V),M.onAfterShadow(i,M,x,E,D,j,V)}}}else if(F.visible){let L=g(M,F,w,A);M.onBeforeShadow(i,M,x,E,D,L,null),i.renderBufferDirect(E,null,D,L,M,null),M.onAfterShadow(i,M,x,E,D,L,null)}}let C=M.children;for(let D=0,F=C.length;D<F;D++)v(C[D],x,E,w,T,A)}function S(M){M.target.removeEventListener("dispose",S);for(let E in l){let w=l[E],T=M.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function Zy(i,e){function t(){let O=!1,ee=new bt,fe=null,_e=new bt(0,0,0,0);return{setMask:function(Ee){fe!==Ee&&!O&&(i.colorMask(Ee,Ee,Ee,Ee),fe=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,Ae,Ze,de,ot){ot===!0&&(Ee*=de,Ae*=de,Ze*=de),ee.set(Ee,Ae,Ze,de),_e.equals(ee)===!1&&(i.clearColor(Ee,Ae,Ze,de),_e.copy(ee))},reset:function(){O=!1,fe=null,_e.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,fe=null,_e=null,Ee=null;return{setReversed:function(Ae){if(ee!==Ae){let Ze=e.get("EXT_clip_control");Ae?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ee=Ae;let de=Ee;Ee=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(Ae){Ae?re(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Ae){fe!==Ae&&!O&&(i.depthMask(Ae),fe=Ae)},setFunc:function(Ae){if(ee&&(Ae=v0[Ae]),_e!==Ae){switch(Ae){case Fc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Oc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ae}},setLocked:function(Ae){O=Ae},setClear:function(Ae){Ee!==Ae&&(Ee=Ae,ee&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){O=!1,fe=null,_e=null,Ee=null,ee=!1}}}function s(){let O=!1,ee=null,fe=null,_e=null,Ee=null,Ae=null,Ze=null,de=null,ot=null;return{setTest:function(Ge){O||(Ge?re(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Ge){ee!==Ge&&!O&&(i.stencilMask(Ge),ee=Ge)},setFunc:function(Ge,Re,lt){(fe!==Ge||_e!==Re||Ee!==lt)&&(i.stencilFunc(Ge,Re,lt),fe=Ge,_e=Re,Ee=lt)},setOp:function(Ge,Re,lt){(Ae!==Ge||Ze!==Re||de!==lt)&&(i.stencilOp(Ge,Re,lt),Ae=Ge,Ze=Re,de=lt)},setLocked:function(Ge){O=Ge},setClear:function(Ge){ot!==Ge&&(i.clearStencil(Ge),ot=Ge)},reset:function(){O=!1,ee=null,fe=null,_e=null,Ee=null,Ae=null,Ze=null,de=null,ot=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,b=!1,m=null,y=null,g=null,v=null,S=null,M=null,x=null,E=new Be(0,0,0),w=0,T=!1,A=null,P=null,C=null,D=null,F=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=z>=2);let G=null,j={},Q=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),K=new bt().fromArray(Q),me=new bt().fromArray(ge);function se(O,ee,fe,_e){let Ee=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(O,Ae),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<fe;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ee+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ae}let be={};be[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Lr),he(!1),ze(Du),re(i.CULL_FACE),$(Zs);function re(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ht(O,ee){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ee&&f[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),f[i.DRAW_FRAMEBUFFER]=ee,f[i.READ_FRAMEBUFFER]=ee,!0):f[O]===ee?!1:(i.bindFramebuffer(O,ee),f[O]=ee,!0)}function Te(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function Ve(O,ee){let fe=p,_e=!1;if(O){fe=d.get(ee),fe===void 0&&(fe=[],d.set(ee,fe));let Ee=O.textures;if(fe.length!==Ee.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ze=Ee.length;Ae<Ze;Ae++)fe[Ae]=i.COLOR_ATTACHMENT0+Ae;fe.length=Ee.length,_e=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(fe)}function ce(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Y={[wi]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};Y[dl]=i.MIN,Y[Xp]=i.MAX;let te={[_o]:i.ZERO,[$s]:i.ONE,[Kp]:i.SRC_COLOR,[vo]:i.SRC_ALPHA,[Qp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[jp]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[$p]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[t0]:i.ONE_MINUS_CONSTANT_COLOR,[n0]:i.CONSTANT_ALPHA,[i0]:i.ONE_MINUS_CONSTANT_ALPHA};function $(O,ee,fe,_e,Ee,Ae,Ze,de,ot,Ge){if(O===Zs){b===!0&&(xe(i.BLEND),b=!1);return}if(b===!1&&(re(i.BLEND),b=!0),O!==xo){if(O!==m||Ge!==T){if((y!==wi||S!==wi)&&(i.blendEquation(i.FUNC_ADD),y=wi,S=wi),Ge)switch(O){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",O);break}else switch(O){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",O);break}g=null,v=null,M=null,x=null,E.set(0,0,0),w=0,m=O,T=Ge}return}Ee=Ee||ee,Ae=Ae||fe,Ze=Ze||_e,(ee!==y||Ee!==S)&&(i.blendEquationSeparate(Y[ee],Y[Ee]),y=ee,S=Ee),(fe!==g||_e!==v||Ae!==M||Ze!==x)&&(i.blendFuncSeparate(te[fe],te[_e],te[Ae],te[Ze]),g=fe,v=_e,M=Ae,x=Ze),(de.equals(E)===!1||ot!==w)&&(i.blendColor(de.r,de.g,de.b,ot),E.copy(de),w=ot),m=O,T=!1}function pe(O,ee){O.side===pt?xe(i.CULL_FACE):re(i.CULL_FACE);let fe=O.side===En;ee&&(fe=!fe),he(fe),O.blending===Zr&&O.transparent===!1?$(Zs):$(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let _e=O.stencilWrite;o.setTest(_e),_e&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(O){A!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),A=O)}function ze(O){O!==Hp?(re(i.CULL_FACE),O!==P&&(O===Du?i.cullFace(i.BACK):O===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),P=O}function Le(O){O!==C&&(k&&i.lineWidth(O),C=O)}function nt(O,ee,fe){O?(re(i.POLYGON_OFFSET_FILL),(D!==ee||F!==fe)&&(D=ee,F=fe,a.getReversed()&&(ee=-ee,fe=-fe),i.polygonOffset(ee,fe))):xe(i.POLYGON_OFFSET_FILL)}function st(O){O?re(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function Fe(O){O===void 0&&(O=i.TEXTURE0+L-1),G!==O&&(i.activeTexture(O),G=O)}function B(O,ee,fe){fe===void 0&&(G===null?fe=i.TEXTURE0+L-1:fe=G);let _e=j[fe];_e===void 0&&(_e={type:void 0,texture:void 0},j[fe]=_e),(_e.type!==O||_e.texture!==ee)&&(G!==fe&&(i.activeTexture(fe),G=fe),i.bindTexture(O,ee||be[O]),_e.type=O,_e.texture=ee)}function mt(){let O=j[G];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function ue(){try{i.texSubImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function $e(){try{i.texSubImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function N(){try{i.texStorage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function R(){try{i.texStorage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function W(){try{i.texImage2D(...arguments)}catch(O){Je("WebGLState:",O)}}function oe(){try{i.texImage3D(...arguments)}catch(O){Je("WebGLState:",O)}}function ae(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ve(O,ee){u[O]!==ee&&(i.pixelStorei(O,ee),u[O]=ee)}function Me(O){K.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function ne(O){me.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function ie(O,ee){let fe=l.get(ee);fe===void 0&&(fe=new WeakMap,l.set(ee,fe));let _e=fe.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,_e,_e),fe.set(O,_e))}function ye(O,ee,fe){let Ee=l.get(ee).get(O);c[Ee]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,fe),c[Ee]=fe)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,j={},f={},c={},d=new WeakMap,p=[],_=null,b=!1,m=null,y=null,g=null,v=null,S=null,M=null,x=null,E=new Be(0,0,0),w=0,T=!1,A=null,P=null,C=null,D=null,F=null,K.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:xe,bindFramebuffer:ht,getBoundFramebuffer:Te,drawBuffers:Ve,useProgram:ce,setBlending:$,setMaterial:pe,setFlipSided:he,setCullFace:ze,setLineWidth:Le,setPolygonOffset:nt,setScissorTest:st,activeTexture:Fe,bindTexture:B,unbindTexture:mt,compressedTexImage2D:We,compressedTexImage3D:je,texImage2D:W,texImage3D:oe,pixelStorei:ve,getParameter:ae,updateUBOMapping:ie,uniformBlockBinding:ye,texStorage2D:N,texStorage3D:R,texSubImage2D:ue,texSubImage3D:$e,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Xe,scissor:Me,viewport:ne,reset:ke}}function $y(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(N=>p.delete(N)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,R){return b?new OffscreenCanvas(N,R):Fr("canvas")}function y(N,R,W){let oe=1,ae=Xe(N);if((ae.width>W||ae.height>W)&&(oe=W/Math.max(ae.width,ae.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ve=Math.floor(oe*ae.width),Me=Math.floor(oe*ae.height);f===void 0&&(f=m(ve,Me));let ne=R?m(ve,Me):f;return ne.width=ve,ne.height=Me,ne.getContext("2d").drawImage(N,0,0,ve,Me),qe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ve+"x"+Me+")."),ne}else return"data"in N&&qe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),N;return N}function g(N){return N.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,R,W,oe,ae,ve=!1){if(N!==null){if(i[N]!==void 0)return i[N];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=R;if(R===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8),W===i.UNSIGNED_SHORT&&Me&&(ne=Me.R16_EXT),W===i.SHORT&&Me&&(ne=Me.R16_SNORM_EXT)),R===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),R===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8),W===i.UNSIGNED_SHORT&&Me&&(ne=Me.RG16_EXT),W===i.SHORT&&Me&&(ne=Me.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),R===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),R===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),R===i.RGB&&(W===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGB16_EXT),W===i.SHORT&&Me&&(ne=Me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),R===i.RGBA){let ie=ve?za:ut.getTransfer(ae);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=ie===wt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGBA16_EXT),W===i.SHORT&&Me&&(ne=Me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(N,R){let W;return N?R===null||R===Gn||R===Qs?W=i.DEPTH24_STENCIL8:R===gn?W=i.DEPTH32F_STENCIL8:R===Qr&&(W=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Gn||R===Qs?W=i.DEPTH_COMPONENT24:R===gn?W=i.DEPTH_COMPONENT32F:R===Qr&&(W=i.DEPTH_COMPONENT16),W}function E(N,R){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Et&&N.minFilter!==Wt?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function w(N){let R=new WeakRef(N);n.get(N).__ref=R,p.add(R),_.register(N,R,R)}function T(N){let R=n.get(N).__ref;R!==void 0&&(p.delete(R),_.unregister(R))}function A(N){C(N.target)}function P(N){D(N.target)}function C(N){N.removeEventListener("dispose",A),T(N),L(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function D(N){N.removeEventListener("dispose",P),T(N),z(N)}function F(){for(let N of p){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):C(R))}p.clear(),u.clear()}function L(N){let R=n.get(N);if(R.__webglInit===void 0)return;let W=N.source,oe=d.get(W);if(oe){let ae=oe[R.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&k(N),Object.keys(oe).length===0&&d.delete(W)}n.remove(N)}function k(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let W=N.source,oe=d.get(W);delete oe[R.__cacheKey],a.memory.textures--}function z(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&C(W),N.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let ve=0;ve<R.__webglFramebuffer[ae].length;ve++)i.deleteFramebuffer(R.__webglFramebuffer[ae][ve]);else i.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)i.deleteFramebuffer(R.__webglFramebuffer[ae]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let oe=N.textures;for(let ae=0,ve=oe.length;ae<ve;ae++){let Me=n.get(oe[ae]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(oe[ae])}n.remove(N)}let V=0;function G(){V=0}function j(){return V}function Q(N){V=N}function ge(){let N=V;return N>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function K(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function me(N,R){let W=n.get(N);if(N.isVideoTexture&&$e(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let oe=N.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,N,R);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+R)}function se(N,R){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){$(W,N,R);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+R)}function be(N,R){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){$(W,N,R);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+R)}function re(N,R){let W=n.get(N);if(N.version>0&&W.__version!==N.version){pe(W,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+R)}let xe={[Bn]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},ht={[Et]:i.NEAREST,[$r]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Te={[f0]:i.NEVER,[ef]:i.ALWAYS,[d0]:i.LESS,[$u]:i.LEQUAL,[p0]:i.EQUAL,[Qu]:i.GEQUAL,[m0]:i.GREATER,[g0]:i.NOTEQUAL};function Ve(N,R){let W=R.magFilter,oe=R.minFilter;if(R.type===gn&&R.format!==vi&&R.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((W!==Et||oe!==Et&&oe!==$r)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Et,oe=oe!==Et&&oe!==Wt&&R.mipmaps.length>0?$r:Et),i.texParameteri(N,i.TEXTURE_WRAP_S,xe[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,xe[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,xe[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ht[W]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ht[oe]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Te[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Et||R.minFilter!==wo&&R.minFilter!==Ti||R.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ce(N,R){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A),w(R));let oe=R.source,ae=d.get(oe);ae===void 0&&(ae={},d.set(oe,ae));let ve=K(R);if(ve!==N.__cacheKey){ae[ve]===void 0&&(ae[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ae[ve].usedTimes++;let Me=ae[N.__cacheKey];Me!==void 0&&(ae[N.__cacheKey].usedTimes--,Me.usedTimes===0&&k(R)),N.__cacheKey=ve,N.__webglTexture=ae[ve].texture}return W}function Y(N,R,W){return Math.floor(Math.floor(N/W)/R)}function te(N,R,W,oe){let ve=N.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,W,oe,R.data);else{ve.sort((ke,O)=>ke.start-O.start);let Me=0;for(let ke=1;ke<ve.length;ke++){let O=ve[Me],ee=ve[ke],fe=O.start+O.count,_e=Y(ee.start,R.width,4),Ee=Y(O.start,R.width,4);ee.start<=fe+1&&_e===Ee&&Y(ee.start+ee.count-1,R.width,4)===_e?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++Me,ve[Me]=ee)}ve.length=Me+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let ke=0,O=ve.length;ke<O;ke++){let ee=ve[ke],fe=Math.floor(ee.start/4),_e=Math.ceil(ee.count/4),Ee=fe%R.width,Ae=Math.floor(fe/R.width),Ze=_e,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ae,Ze,de,W,oe,R.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function $(N,R,W){let oe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(oe=i.TEXTURE_3D);let ae=ce(N,R),ve=R.source;t.bindTexture(oe,N.__webglTexture,i.TEXTURE0+W);let Me=n.get(ve);if(ve.version!==Me.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let de=ut.getPrimaries(ut.workingColorSpace),ot=R.colorSpace===es?null:ut.getPrimaries(R.colorSpace),Ge=R.colorSpace===es||de===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ie=y(R.image,!1,s.maxTextureSize);ie=Ne(R,ie);let ye=r.convert(R.format,R.colorSpace),ke=r.convert(R.type),O=M(R.internalFormat,ye,ke,R.normalized,R.colorSpace,R.isVideoTexture);Ve(oe,R);let ee,fe=R.mipmaps,_e=R.isVideoTexture!==!0,Ee=Me.__version===void 0||ae===!0,Ae=ve.dataReady,Ze=E(R,ie);if(R.isDepthTexture)O=x(R.format===Ai,R.type),Ee&&(_e?t.texStorage2D(i.TEXTURE_2D,1,O,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,O,ie.width,ie.height,0,ye,ke,null));else if(R.isDataTexture)if(fe.length>0){_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ze,O,fe[0].width,fe[0].height);for(let de=0,ot=fe.length;de<ot;de++)ee=fe[de],_e?Ae&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,ye,ke,ee.data):t.texImage2D(i.TEXTURE_2D,de,O,ee.width,ee.height,0,ye,ke,ee.data);R.generateMipmaps=!1}else _e?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ze,O,ie.width,ie.height),Ae&&te(R,ie,ye,ke)):t.texImage2D(i.TEXTURE_2D,0,O,ie.width,ie.height,0,ye,ke,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){_e&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,O,fe[0].width,fe[0].height,ie.depth);for(let de=0,ot=fe.length;de<ot;de++)if(ee=fe[de],R.format!==Dn)if(ye!==null)if(_e){if(Ae)if(R.layerUpdates.size>0){let Ge=uf(ee.width,ee.height,R.format,R.type);for(let Re of R.layerUpdates){let lt=ee.data.subarray(Re*Ge/ee.data.BYTES_PER_ELEMENT,(Re+1)*Ge/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Re,ee.width,ee.height,1,ye,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,ie.depth,ye,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,O,ee.width,ee.height,ie.depth,0,ee.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,ie.depth,ye,ke,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,O,ee.width,ee.height,ie.depth,0,ye,ke,ee.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ze,O,fe[0].width,fe[0].height);for(let de=0,ot=fe.length;de<ot;de++)ee=fe[de],R.format!==Dn?ye!==null?_e?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,ye,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,O,ee.width,ee.height,0,ee.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ae&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,ye,ke,ee.data):t.texImage2D(i.TEXTURE_2D,de,O,ee.width,ee.height,0,ye,ke,ee.data)}else if(R.isDataArrayTexture)if(_e){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,O,ie.width,ie.height,ie.depth),Ae)if(R.layerUpdates.size>0){let de=uf(ie.width,ie.height,R.format,R.type);for(let ot of R.layerUpdates){let Ge=ie.data.subarray(ot*de/ie.data.BYTES_PER_ELEMENT,(ot+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ie.width,ie.height,1,ye,ke,Ge)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,ke,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ie.width,ie.height,ie.depth,0,ye,ke,ie.data);else if(R.isData3DTexture)_e?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ze,O,ie.width,ie.height,ie.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,ke,ie.data)):t.texImage3D(i.TEXTURE_3D,0,O,ie.width,ie.height,ie.depth,0,ye,ke,ie.data);else if(R.isFramebufferTexture){if(Ee)if(_e)t.texStorage2D(i.TEXTURE_2D,Ze,O,ie.width,ie.height);else{let de=ie.width,ot=ie.height;for(let Ge=0;Ge<Ze;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,O,de,ot,0,ye,ke,null),de>>=1,ot>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==de){de.appendChild(ie),u.add(R),de.onpaint=lt=>{let qt=lt.changedElements;for(let ii of u)qt.includes(ii.image)&&(ii.needsUpdate=!0)},de.requestPaint();return}let ot;try{ot=de.getElementImageDefaultSize(ie)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;de.requestPaint();return}let Ge=Math.ceil(ot.width),Re=Math.ceil(ot.height);if(Ge===0||Re===0)return;(Ee||N.__width!==Ge||N.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ge,N.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ge,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&Ee){let de=Xe(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ze,O,de.width,de.height)}for(let de=0,ot=fe.length;de<ot;de++)ee=fe[de],_e?Ae&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ye,ke,ee):t.texImage2D(i.TEXTURE_2D,de,O,ye,ke,ee);R.generateMipmaps=!1}else if(_e){if(Ee){let de=Xe(ie);t.texStorage2D(i.TEXTURE_2D,Ze,O,de.width,de.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,ke,ie)}else t.texImage2D(i.TEXTURE_2D,0,O,ye,ke,ie);g(R)&&R.mipmapsAutoUpdate===!0&&v(oe),Me.__version=ve.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function pe(N,R,W){if(R.image.length!==6)return;let oe=ce(N,R),ae=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let ve=n.get(ae);if(ae.version!==ve.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let Me=ut.getPrimaries(ut.workingColorSpace),ne=R.colorSpace===es?null:ut.getPrimaries(R.colorSpace),ie=R.colorSpace===es||Me===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ye=R.isCompressedTexture||R.image[0].isCompressedTexture,ke=R.image[0]&&R.image[0].isDataTexture,O=[];for(let Re=0;Re<6;Re++)!ye&&!ke?O[Re]=y(R.image[Re],!0,s.maxCubemapSize):O[Re]=ke?R.image[Re].image:R.image[Re],O[Re]=Ne(R,O[Re]);let ee=O[0],fe=r.convert(R.format,R.colorSpace),_e=r.convert(R.type),Ee=M(R.internalFormat,fe,_e,R.normalized,R.colorSpace),Ae=R.isVideoTexture!==!0,Ze=ve.__version===void 0||oe===!0,de=ae.dataReady,ot=E(R,ee);Ve(i.TEXTURE_CUBE_MAP,R);let Ge;if(R.isDepthTexture){if(Ee=x(R.format===Ai,R.type),Ze)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,ee.width,ee.height,0,fe,_e,null)}else if(ye){Ae&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ee,ee.width,ee.height);for(let Re=0;Re<6;Re++){Ge=O[Re].mipmaps;for(let lt=0;lt<Ge.length;lt++){let qt=Ge[lt];R.format!==Dn?fe!==null?Ae?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,0,0,qt.width,qt.height,fe,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,Ee,qt.width,qt.height,0,qt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,0,0,qt.width,qt.height,fe,_e,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt,Ee,qt.width,qt.height,0,fe,_e,qt.data)}}}else{if(Ge=R.mipmaps,Ae&&Ze){Ge.length>0&&ot++;let Re=Xe(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ee,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(ke){Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,O[Re].width,O[Re].height,fe,_e,O[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,O[Re].width,O[Re].height,0,fe,_e,O[Re].data);for(let lt=0;lt<Ge.length;lt++){let ii=Ge[lt].image[Re].image;Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,0,0,ii.width,ii.height,fe,_e,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,Ee,ii.width,ii.height,0,fe,_e,ii.data)}}else{Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,fe,_e,O[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,fe,_e,O[Re]);for(let lt=0;lt<Ge.length;lt++){let qt=Ge[lt];Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,0,0,fe,_e,qt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,lt+1,Ee,fe,_e,qt.image[Re])}}}g(R)&&R.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ve.__version=ae.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function he(N,R,W,oe,ae,ve){let Me=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),ie=M(W.internalFormat,Me,ne,W.normalized,W.colorSpace),ye=n.get(R),ke=n.get(W);if(ke.__renderTarget=R,!ye.__hasExternalTextures){let O=Math.max(1,R.width>>ve),ee=Math.max(1,R.height>>ve);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ve,ie,O,ee,R.depth,0,Me,ne,null):t.texImage2D(ae,ve,ie,O,ee,0,Me,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ue(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ae,ke.__webglTexture,0,je(R)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ae,ke.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(N,R,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let oe=R.depthTexture,ae=oe&&oe.isDepthTexture?oe.type:null,ve=x(R.stencilBuffer,ae),Me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(R),ve,R.width,R.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(R),ve,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ve,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,N)}else{let oe=R.textures;for(let ae=0;ae<oe.length;ae++){let ve=oe[ae],Me=r.convert(ve.format,ve.colorSpace),ne=r.convert(ve.type),ie=M(ve.internalFormat,Me,ne,ve.normalized,ve.colorSpace);ue(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(R),ie,R.width,R.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(R),ie,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ie,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(N,R,W){let oe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(R.depthTexture);ae.__renderTarget=R;let ve=oe?R.depthTexture.image[0]:R.depthTexture.image;(!ae.__webglTexture||ve.width!==R.width||ve.height!==R.height)&&(ve.width=R.width,ve.height=R.height,R.depthTexture.needsUpdate=!0),oe?re(R.depthTexture,0):me(R.depthTexture,0);let Me=ae.__webglTexture,ne=je(R),ie=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ye=R.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===vi)ue(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,Me,0);else if(R.depthTexture.format===Ai)ue(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(N){let R=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let oe=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),oe){let ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,oe.removeEventListener("dispose",ae)};oe.addEventListener("dispose",ae),R.__depthDisposeCallback=ae}R.__boundDepthTexture=oe}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Le(R.__webglFramebuffer[oe],N,oe);else N.texture.mipmaps.length>0?Le(R.__webglFramebuffer[0],N,0):Le(R.__webglFramebuffer,N,0);else if(W){R.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[oe]),R.__webglDepthbuffer[oe]===void 0)R.__webglDepthbuffer[oe]=i.createRenderbuffer(),ze(R.__webglDepthbuffer[oe],N,!1);else{let ae=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=R.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ve)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ze(R.__webglDepthbuffer,N,!1);else{let ae=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(N,R,W){let oe=n.get(N);R!==void 0&&he(oe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&nt(N)}function Fe(N){let R=N.texture,W=n.get(N),oe=n.get(R);N.addEventListener("dispose",P),w(N);let ae=N.textures,ve=N.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=R.version,a.memory.textures++),ve){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(R.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let ie=0;ie<R.mipmaps.length;ie++)W.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else W.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<R.mipmaps.length;ne++)W.__webglFramebuffer[ne]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ne=0,ie=ae.length;ne<ie;ne++){let ye=n.get(ae[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ue(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];W.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);let ye=r.convert(ie.format,ie.colorSpace),ke=r.convert(ie.type),O=M(ie.internalFormat,ye,ke,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),ee=je(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,O,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,R);for(let ne=0;ne<6;ne++)if(R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)he(W.__webglFramebuffer[ne][ie],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else he(W.__webglFramebuffer[ne],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(R)?v(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ne=0,ie=ae.length;ne<ie;ne++){let ye=ae[ne],ke=n.get(ye),O=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,ke.__webglTexture),Ve(O,ye),he(W.__webglFramebuffer,N,ye,i.COLOR_ATTACHMENT0+ne,O,0),g(ye)&&v(O)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,oe.__webglTexture),Ve(ne,R),R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)he(W.__webglFramebuffer[ie],N,R,i.COLOR_ATTACHMENT0,ne,ie);else he(W.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,ne,0);g(R)?v(ne):R.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&nt(N)}function B(N){let R=N.textures;for(let W=0,oe=R.length;W<oe;W++){let ae=R[W];if(g(ae)&&ae.mipmapsAutoUpdate===!0){let ve=S(N),Me=n.get(ae).__webglTexture;t.bindTexture(ve,Me),v(ve),t.unbindTexture()}}}let mt=[];function We(N){if(N.samples>0){if(ue(N)===!1){let R=N.textures,W=N.width,oe=N.height,ae=i.COLOR_BUFFER_BIT,ve=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(N),ne=R.length>1;if(ne)for(let ye=0;ye<R.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<R.length;ye++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ke=n.get(R[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,W,oe,0,0,W,oe,ae,i.NEAREST),c===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+ye),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&mt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<R.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ke=n.get(R[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function je(N){return Math.min(s.maxSamples,N.samples)}function ue(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $e(N){let R=a.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Ne(N,R){let W=N.colorSpace,oe=N.format,ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==vn&&W!==es&&(ut.getTransfer(W)===wt?(oe!==Dn||ae!==cn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",W)),R}function Xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=G,this.getTextureUnits=j,this.setTextureUnits=Q,this.setTexture2D=me,this.setTexture2DArray=se,this.setTexture3D=be,this.setTextureCube=re,this.rebindTextures=st,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ue,this.dispose=F}function Qy(i,e){function t(n,s=es){let r,a=ut.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===Ju)return i.RGB;if(n===Dn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Eo||n===To||n===Ao||n===Ro)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===wl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Co||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Fl||n===kl||n===Ul||n===Ol||n===Bl||n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===Kl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Jl||n===Po||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:eM,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",b=new yf,m={},y=t.getContextAttributes(),g=null,v=null,S=[],M=[],x=new le,E=null,w=null,T=new Zt;T.viewport=new bt;let A=new Zt;A.viewport=new bt;let P=[T,A],C=new hl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=S[K];return me===void 0&&(me=new Or,S[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=S[K];return me===void 0&&(me=new Or,S[K]=me),me.getGripSpace()},this.getHand=function(K){let me=S[K];return me===void 0&&(me=new Or,S[K]=me),me.getHandSpace()};function L(K){let me=M.indexOf(K.inputSource);if(me===-1)return;let se=S[me];se!==void 0&&(se.update(K.inputSource,K.frame,l||a),se.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let K=0;K<S.length;K++){let me=M[K];me!==null&&(M[K]=null,S[K].disconnect(me))}D=null,F=null,b.reset();for(let K in m)delete m[K];if(e.setRenderTarget(g),d=null,f=null,u=null,s=null,v=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,be=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?Ai:vi,be=y.stencil?Qs:Gn);let xe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new yn(f.textureWidth,f.textureHeight,{format:Dn,type:cn,depthTexture:new fi(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new yn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function z(K){for(let me=0;me<K.removed.length;me++){let se=K.removed[me],be=M.indexOf(se);be>=0&&(M[be]=null,S[be].disconnect(se))}for(let me=0;me<K.added.length;me++){let se=K.added[me],be=M.indexOf(se);if(be===-1){for(let xe=0;xe<S.length;xe++)if(xe>=M.length){M.push(se),be=xe;break}else if(M[xe]===null){M[xe]=se,be=xe;break}if(be===-1)break}let re=S[be];re&&re.connect(se)}}function V(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let me=K.near,se=K.far;b.texture!==null&&(b.depthNear>0&&(me=b.depthNear),b.depthFar>0&&(se=b.depthFar)),C.near=A.near=T.near=me,C.far=A.far=T.far=se,(D!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,F=C.far),C.layers.mask=K.layers.mask|6,T.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let be=K.parent,re=C.cameras;V(C,be);for(let xe=0;xe<re.length;xe++)V(re[xe],be);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),G(K,C,be)};function G(K,me,se){se===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)},this.getCameraTexture=function(K){return m[K]};let j=null;function Q(K,me){if(h=me.getViewerPose(l||a),p=me,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let be=!1;se.length!==C.cameras.length&&(C.cameras.length=0,be=!0);for(let Te=0;Te<se.length;Te++){let Ve=se[Te],ce=null;if(d!==null)ce=d.getViewport(Ve);else{let te=u.getViewSubImage(f,Ve);ce=te.viewport,Te===0&&(e.setRenderTargetTextures(v,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(v))}let Y=P[Te];Y===void 0&&(Y=new Zt,Y.layers.enable(Te),Y.viewport=new bt,P[Te]=Y),Y.matrix.fromArray(Ve.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Ve.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ce.x,ce.y,ce.width,ce.height),Te===0&&(C.matrix.copy(Y.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),be===!0&&C.cameras.push(Y)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Te=u.getDepthInformation(se[0]);Te&&Te.isValid&&Te.texture&&b.init(Te,s.renderState)}if(re&&re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<se.length;Te++){let Ve=se[Te].camera;if(Ve){let ce=m[Ve];ce||(ce=new Za,m[Ve]=ce);let Y=u.getCameraImage(Ve);ce.sourceTexture=Y}}}}for(let se=0;se<S.length;se++){let be=M[se],re=S[se];be!==null&&re!==void 0&&re.update(be,me,l||a)}j&&j(K,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}let ge=new Z0;ge.setAnimationLoop(Q),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},nM=new et,om=new tt;om.set(-1,0,0,0,1,0,0,0,1);function iM(i,e){function t(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function n(b,m){m.color.getRGB(b.fogColor.value,cf(i)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function s(b,m,y,g,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(b,m):m.isMeshLambertMaterial?(r(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(b,m),u(b,m)):m.isMeshPhongMaterial?(r(b,m),h(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(b,m),f(b,m),m.isMeshPhysicalMaterial&&d(b,m,v)):m.isMeshMatcapMaterial?(r(b,m),p(b,m)):m.isMeshDepthMaterial?r(b,m):m.isMeshDistanceMaterial?(r(b,m),_(b,m)):m.isMeshNormalMaterial?r(b,m):m.isLineBasicMaterial?(a(b,m),m.isLineDashedMaterial&&o(b,m)):m.isPointsMaterial?c(b,m,y,g):m.isSpriteMaterial?l(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,t(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===En&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,t(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===En&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,t(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,t(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let y=e.get(m),g=y.envMap,v=y.envMapRotation;g&&(b.envMap.value=g,b.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(v)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(om),b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,b.aoMapTransform))}function a(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform))}function o(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function c(b,m,y,g){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*y,b.scale.value=g*.5,m.map&&(b.map.value=m.map,t(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function l(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function h(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function u(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function f(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function d(b,m,y){b.ior.value=m.ior,m.diffuseRoughness>0&&(b.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.retroreflectivity>0&&(b.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=y.texture,b.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,b.specularIntensityMapTransform))}function p(b,m){m.matcap&&(b.matcap.value=m.matcap)}function _(b,m){let y=e.get(m).light;b.referencePosition.value.setFromMatrixPosition(y.matrixWorld),b.nearDistance.value=y.shadow.camera.near,b.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sM(i,e,t,n){let s={},r={};function a(y,g){let v=g.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,g){let v=s[y.id];v===void 0&&(p(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",b));let S=g.program;n.updateUBOMapping(y,S);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let g=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),g}function l(y){let g=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,x=v.length;M<x;M++){let E=v[M];if(Array.isArray(E))for(let w=0,T=E.length;w<T;w++)h(E[w],M,w,S);else h(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,g,v,S){if(f(y,g,v,S)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let w=0;w<x.length;w++){let T=x[w],A=_(T,!0);u(T,y.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function u(y,g,v){typeof y=="number"||typeof y=="boolean"?g[v]=y:y.isMatrix3?(g[v]=y.elements[0],g[v+1]=y.elements[1],g[v+2]=y.elements[2],g[v+3]=0,g[v+4]=y.elements[3],g[v+5]=y.elements[4],g[v+6]=y.elements[5],g[v+7]=0,g[v+8]=y.elements[6],g[v+9]=y.elements[7],g[v+10]=y.elements[8],g[v+11]=0):ArrayBuffer.isView(y)?g.set(y.subarray(0,g.length-v),v):y.toArray(g,v)}function f(y,g,v,S){let M=y.value,x=g+"_"+v;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let E=S[x],w=!1;for(let T=0;T<M.length;T++)d(M[T],E,T)===!0&&(w=!0);return w}return d(M,S,x)}function d(y,g,v){if(g[v]===void 0)return typeof y=="number"||typeof y=="boolean"?g[v]=y:ArrayBuffer.isView(y)?g[v]=y.slice():g[v]=y.clone(),!0;{let S=g[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return g[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let g=y.uniforms,v=0,S=16;for(let x=0,E=g.length;x<E;x++){let w=Array.isArray(g[x])?g[x]:[g[x]];for(let T=0,A=w.length;T<A;T++){let P=w[T],C=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(g[x])||Array.isArray(P.value),F=v;for(let k=0,z=C.length;k<z;k++){let V=C[k],G=_(V,D),j=v%S,Q=j%G.boundary,ge=j+Q;v+=Q,ge!==0&&S-ge<G.storage&&(v+=S-ge),k===0&&(F=v),v+=G.storage}let L=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new L((v-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let M=v%S;return M>0&&(v+=S-M),y.__size=v,y.__cache={},this}function _(y,g){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),g===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function b(y){let g=y.target;g.removeEventListener("dispose",b),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function aM(){return Ri===null&&(Ri=new Vi(rM,16,16,xs,Vn),Ri.name="DFG_LUT",Ri.minFilter=Wt,Ri.magFilter=Wt,Ri.wrapS=Yn,Ri.wrapT=Yn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var ch=class{constructor(e={}){let{canvas:t=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,b=new Set([yl,vl,_l]),m=new Set([cn,Gn,Qr,Qs,gl,bl]),y=new Uint32Array(4),g=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],E=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,P=null,C=null,D=null,F=null;this._outputColorSpace=Ft;let L=0,k=0,z=null,V=-1,G=null,j=new bt,Q=new bt,ge=null,K=new Be(0),me=0,se=t.width,be=t.height,re=1,xe=null,ht=null,Te=new bt(0,0,se,be),Ve=new bt(0,0,se,be),ce=!1,Y=new ms,te=new qc,$=!1,pe=!1,he=new et,ze=new U,Le=new bt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function Fe(){return z===null?re:1}let B=n;function mt(I,H){return t.getContext(I,H)}let We,je,ue,$e,Ne,Xe,N,R,W,oe,ae,ve,Me,ne,ie,ye,ke,O,ee,fe,_e,Ee,Ae;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Re,!1),B===null){let H="webgl2";if(B=mt(H,I),B===null)throw mt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(I){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Je("WebGLRenderer: "+I.message),I}function Ze(){We=new bv(B),We.init(),_e=new Qy(B,We),je=new av(B,We,e,_e),ue=new Zy(B,We),je.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),C=B.createFramebuffer(),D=B.createFramebuffer(),F=B.createFramebuffer(),$e=new vv(B),Ne=new Uy,Xe=new $y(B,We,ue,Ne,je,_e,$e),N=new gv(T),R=new _x(B),Ee=new sv(B,R),W=new xv(B,R,$e,Ee),oe=new Mv(B,W,R,Ee,$e),O=new yv(B,je,Xe),ie=new ov(Ne),ae=new ky(T,N,We,je,Ee,ie),ve=new iM(T,Ne),Me=new By,ne=new qy(We),ke=new iv(T,N,ue,oe,p,c),ye=new Jy(T,oe,je),Ae=new sM(B,$e,je,ue),ee=new rv(B,We,$e),fe=new _v(B,We,$e),$e.programs=ae.programs,T.capabilities=je,T.extensions=We,T.properties=Ne,T.renderLists=Me,T.shadowMap=ye,T.state=ue,T.info=$e}_!==cn&&(w=new wv(_,t.width,t.height,o,s,r));let de=new Mf(T,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=We.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=We.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(I){I===void 0||I===re||(re=I,this.setSize(se,be,!1))},this.getSize=function(I){return I.set(se,be)},this.setSize=function(I,H,J=!0){if(de.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}se=I,be=H,t.width=Math.floor(I*re),t.height=Math.floor(H*re),J===!0&&(t.style.width=I+"px",t.style.height=H+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(se*re,be*re).floor()},this.setDrawingBufferSize=function(I,H,J){se=I,be=H,re=J,t.width=Math.floor(I*J),t.height=Math.floor(H*J),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(_===cn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(Te)},this.setViewport=function(I,H,J,q){I.isVector4?Te.set(I.x,I.y,I.z,I.w):Te.set(I,H,J,q),ue.viewport(j.copy(Te).multiplyScalar(Fe()).round())},this.getScissor=function(I){return I.copy(Ve)},this.setScissor=function(I,H,J,q){I.isVector4?Ve.set(I.x,I.y,I.z,I.w):Ve.set(I,H,J,q),ue.scissor(Q.copy(Ve).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(I){ue.setScissorTest(ce=I)},this.setOpaqueSort=function(I){xe=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,J=!0){let q=0;if(I){let X=!1;if(z!==null){let Se=z.texture.format;X=b.has(Se)}if(X){let Se=z.texture.type,Ue=m.has(Se),we=ke.getClearColor(),Pe=ke.getClearAlpha(),Ke=we.r,Qe=we.g,gt=we.b;Ue?(y[0]=Ke,y[1]=Qe,y[2]=gt,y[3]=Pe,B.clearBufferuiv(B.COLOR,0,y)):(g[0]=Ke,g[1]=Qe,g[2]=gt,g[3]=Pe,B.clearBufferiv(B.COLOR,0,g))}else q|=B.COLOR_BUFFER_BIT}H&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),w!==null&&w.dispose(),ke.dispose(),Me.dispose(),ne.dispose(),Xe.dispose(),Ne.dispose(),N.dispose(),oe.dispose(),W.dispose(),Ee.dispose(),Ae.dispose(),ae.dispose(),de.dispose(),de.removeEventListener("sessionstart",Nd),de.removeEventListener("sessionend",Fd),Ts.stop()};function ot(I){I.preventDefault(),Ha("WebGLRenderer: Context Lost."),A=!0}function Ge(){Ha("WebGLRenderer: Context Restored."),A=!1;let I=$e.autoReset,H=ye.enabled,J=ye.autoUpdate,q=ye.needsUpdate,X=ye.type;Ze(),$e.autoReset=I,ye.enabled=H,ye.autoUpdate=J,ye.needsUpdate=q,ye.type=X}function Re(I){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){let H=I.target;H.removeEventListener("dispose",lt),qt(H)}function qt(I){ii(I),Ne.remove(I)}function ii(I){let H=Ne.get(I).programs;H!==void 0&&(H.forEach(function(J){ae.releaseProgram(J)}),(I.isShaderMaterial||I.isNodeMaterial)&&ae.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,J,q,X,Se){H===null&&(H=nt);let Ue=X.isMesh&&X.matrixWorld.determinantAffine()<0,we=Bg(I,H,J,q,X);ue.setMaterial(q,Ue);let Pe=J.index,Ke=1;if(q.wireframe===!0){if(Pe=W.getWireframeAttribute(J),Pe===void 0)return;Ke=2}let Qe=J.drawRange,gt=J.attributes.position,He=Qe.start*Ke,dt=(Qe.start+Qe.count)*Ke;Se!==null&&(He=Math.max(He,Se.start*Ke),dt=Math.min(dt,(Se.start+Se.count)*Ke)),Pe!==null?(He=Math.max(He,0),dt=Math.min(dt,Pe.count)):gt!=null&&(He=Math.max(He,0),dt=Math.min(dt,gt.count));let Ht=dt-He;if(Ht<0||Ht===1/0)return;Ee.setup(X,q,we,J,Pe);let Pt,Ct=ee;if(Pe!==null&&(Pt=R.get(Pe),Ct=fe,Ct.setIndex(Pt)),X.isMesh)q.wireframe===!0?(ue.setLineWidth(q.wireframeLinewidth*Fe()),Ct.setMode(B.LINES)):Ct.setMode(B.TRIANGLES);else if(X.isLine){let hn=q.linewidth;hn===void 0&&(hn=1),ue.setLineWidth(hn*Fe()),X.isLineSegments?Ct.setMode(B.LINES):X.isLineLoop?Ct.setMode(B.LINE_LOOP):Ct.setMode(B.LINE_STRIP)}else X.isPoints?Ct.setMode(B.POINTS):X.isSprite&&Ct.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let hn=X._multiDrawStarts,Oe=X._multiDrawCounts,xn=X._multiDrawCount,Mt=Pe?R.get(Pe).bytesPerElement:1,As=Ne.get(q).currentProgram.getUniforms();for(let un=0;un<xn;un++)As.setValue(B,"_gl_DrawID",un),Ct.render(hn[un]/Mt,Oe[un])}else if(X.isInstancedMesh)Ct.renderInstances(He,Ht,X.count);else if(J.isInstancedBufferGeometry){let hn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Oe=Math.min(J.instanceCount,hn);Ct.renderInstances(He,Ht,Oe)}else Ct.render(He,Ht)};function Dd(I,H,J,q){P!==null&&I.isNodeMaterial&&P.setObject(q,I),$===!0&&ie.setState(I,J,!1),I.transparent===!0&&I.side===pt&&I.forceSinglePass===!1?(I.side=En,I.needsUpdate=!0,va(I,H,q),I.side=Ln,I.needsUpdate=!0,va(I,H,q),I.side=pt):va(I,H,q)}this.compile=function(I,H,J=null){J===null&&(J=I),P!==null&&P.renderStart(I,H,J),M=ne.get(J),M.init(H),E.push(M),J.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),I!==J&&I.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),pe=this.localClippingEnabled,$=ie.init(this.clippingPlanes,pe),$===!0&&ie.setGlobalState(this.clippingPlanes,H),P!==null&&ye.render(M.state.shadowsArray,J,H);let q=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let we=Se[Ue];Dd(we,J,H,X),q.add(we)}else Dd(Se,J,H,X),q.add(Se)}),M=E.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(I,H,J=null){let q=this.compile(I,H,J);return new Promise(X=>{function Se(){if(q.forEach(function(Ue){let Pe=Ne.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&q.delete(Ue)}),q.size===0){X(I);return}setTimeout(Se,10)}We.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Gh=null;function Ug(I){Gh&&Gh(I)}function Nd(){Ts.stop()}function Fd(){Ts.start()}let Ts=new Z0;Ts.setAnimationLoop(Ug),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(I){Gh=I,de.setAnimationLoop(I),I===null?Ts.stop():Ts.start()},de.addEventListener("sessionstart",Nd),de.addEventListener("sessionend",Fd),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(I,H);let J=de.enabled===!0&&de.isPresenting===!0,q=w!==null&&(z===null||J)&&w.begin(T,z);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,H,z),M=ne.get(I,E.length),M.init(H),M.state.textureUnits=Xe.getTextureUnits(),E.push(M),he.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?te.setFromArrayCamera(H):Y.setFromProjectionMatrix(he,Jn,H.reversedDepth),pe=this.localClippingEnabled,$=ie.init(this.clippingPlanes,pe),S=Me.get(I,x.length),S.init(),x.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ue=T.xr.getDepthSensingMesh();Ue!==null&&Vh(Ue,H,-1/0,T.sortObjects)}Vh(I,H,0,T.sortObjects),S.finish(),P!==null&&P.updateLights(M.state.lightsArray),T.sortObjects===!0&&S.sort(xe,ht),st=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,st&&ke.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),$===!0&&ie.beginShadows();let X=M.state.shadowsArray;if(ye.render(X,I,H),$===!0&&ie.endShadows(),(q&&w.hasRenderPass())===!1){let Ue=S.opaque,we=S.transmissive;if(M.setupLights(),H.isArrayCamera){let Pe=H.cameras;if(we.length>0)for(let Ke=0,Qe=Pe.length;Ke<Qe;Ke++){let gt=Pe[Ke];Ud(Ue,we,I,gt)}st&&ke.render(I);for(let Ke=0,Qe=Pe.length;Ke<Qe;Ke++){let gt=Pe[Ke];kd(S,I,gt,gt.viewport)}}else we.length>0&&Ud(Ue,we,I,H),st&&ke.render(I),kd(S,I,H)}z!==null&&k===0&&(z.skipResolve!==!0&&Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),q&&w.end(T),I.isScene===!0&&I.onAfterRender(T,I,H),Ee.resetDefaultState(),V=-1,G=null,E.pop(),E.length>0?(M=E[E.length-1],Xe.setTextureUnits(M.state.textureUnits),$===!0&&ie.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,P!==null&&P.renderEnd()};function Vh(I,H,J,q){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Ue=H.isArrayCamera?te:Y;if(!I.frustumCulled||I.intersectsFrustum(Ue)){q&&Le.setFromMatrixPosition(I.matrixWorld).applyMatrix4(he);let we=oe.update(I),Pe=I.material;Pe.visible&&S.push(I,we,Pe,J,Le.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Ue=H.isArrayCamera?te:Y;if(!I.frustumCulled||I.intersectsFrustum(Ue)){let we=oe.update(I),Pe=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Le.copy(I.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Le.copy(we.boundingSphere.center)),Le.applyMatrix4(I.matrixWorld).applyMatrix4(he)),Array.isArray(Pe)){let Ke=we.groups;for(let Qe=0,gt=Ke.length;Qe<gt;Qe++){let He=Ke[Qe],dt=Pe[He.materialIndex];dt&&dt.visible&&S.push(I,we,dt,J,Le.z,He,H)}}else Pe.visible&&S.push(I,we,Pe,J,Le.z,null,H)}}}let Se=I.children;for(let Ue=0,we=Se.length;Ue<we;Ue++)Vh(Se[Ue],H,J,q)}function kd(I,H,J,q){let{opaque:X,transmissive:Se,transparent:Ue}=I;M.setupLightsView(J),$===!0&&ie.setGlobalState(T.clippingPlanes,J),q&&ue.viewport(j.copy(q)),X.length>0&&Jo(X,H,J),Se.length>0&&Jo(Se,H,J),Ue.length>0&&Jo(Ue,H,J),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ud(I,H,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let He=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new yn(1,1,{generateMipmaps:!0,type:He?Vn:cn,minFilter:Ti,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Se=M.state.transmissionRenderTarget[q.id],Ue=q.viewport||j;Se.setSize(Ue.z*T.transmissionResolutionScale,Ue.w*T.transmissionResolutionScale);let we=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(Se),T.getClearColor(K),me=T.getClearAlpha(),me<1&&T.setClearColor(16777215,.5),T.clear(),st&&ke.render(J);let Qe=T.toneMapping;T.toneMapping=Ei;let gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),$===!0&&ie.setGlobalState(T.clippingPlanes,q),Jo(I,J,q),Xe.updateMultisampleRenderTarget(Se),Xe.updateRenderTargetMipmap(Se),We.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let dt=0,Ht=H.length;dt<Ht;dt++){let Pt=H[dt],{object:Ct,geometry:hn,material:Oe,group:xn}=Pt;if(Oe.side===pt&&Ct.layers.test(q.layers)){let Mt=Oe.side;Oe.side=En,Oe.needsUpdate=!0,Od(Ct,J,q,hn,Oe,xn),Oe.side=Mt,Oe.needsUpdate=!0,He=!0}}He===!0&&(Xe.updateMultisampleRenderTarget(Se),Xe.updateRenderTargetMipmap(Se))}T.setRenderTarget(we,Pe,Ke),T.setClearColor(K,me),gt!==void 0&&(q.viewport=gt),T.toneMapping=Qe}function Jo(I,H,J){let q=H.isScene===!0?H.overrideMaterial:null;for(let X=0,Se=I.length;X<Se;X++){let Ue=I[X],{object:we,geometry:Pe,group:Ke}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),we.layers.test(J.layers)&&Od(we,H,J,Pe,Qe,Ke)}}function Od(I,H,J,q,X,Se){P!==null&&X.isNodeMaterial&&P.setObject(I,X),I.onBeforeRender(T,H,J,q,X,Se),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(T,H,J,q,I,Se),X.transparent===!0&&X.side===pt&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,T.renderBufferDirect(J,H,q,X,I,Se),X.side=Ln,X.needsUpdate=!0,T.renderBufferDirect(J,H,q,X,I,Se),X.side=pt):T.renderBufferDirect(J,H,q,X,I,Se),I.onAfterRender(T,H,J,q,X,Se)}function Bd(I){let H=0;for(let J of I)J.texture!==null&&H++;return H}function va(I,H,J){H.isScene!==!0&&(H=nt);let q=Ne.get(I),X=M.state.lights,Se=M.state.shadowsArray,Ue=X.state.version,we=ae.getParameters(I,X.state,Se,H,J,M.state.lightProbeGridArray),Pe=ae.getProgramCacheKey(we),Ke=q.programs;q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let Qe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;q.envMap=N.get(I.envMap||q.environment,Qe),q.envMapRotation=q.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",lt),Ke=new Map,q.programs=Ke,q.programVariants=new Map);let gt=Ke.get(Pe);if(gt!==void 0){if(q.currentProgram===gt&&q.lightsStateVersion===Ue)return Hd(I,we),gt}else we.uniforms=ae.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,J,we),I.onBeforeCompile(we,T),gt=ae.acquireProgram(we,Pe),Ke.set(Pe,gt),q.uniforms=we.uniforms;let He=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(He.clippingPlanes=ie.uniform),Hd(I,we),q.needsLights=Hg(I),q.lightsStateVersion=Ue,q.needsLights&&(He.ambientLightColor.value=X.state.ambient,He.sunLights.value=X.state.sun,He.sunLightShadows.value=X.state.sunShadow,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.sunShadowMatrix.value=X.state.sunShadowMatrix,He.sunShadowCascade.value=X.state.sunShadowCascade,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Bd(M.state.lightProbeGridArray),q.currentProgram=gt,q.uniformsList=null,gt}function Og(I,H,J,q,X){let Se=Ne.get(I),Ue=Se.currentProgram.id+","+q+","+X,we=Se.programVariants.get(Ue);return we===void 0?(we=va(I,H,J),Se.programVariants.set(Ue,we)):(Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=X),we}function zd(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=ta.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Hd(I,H){let J=Ne.get(I);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Bg(I,H,J,q,X){H.isScene!==!0&&(H=nt),Xe.resetTextureUnits();let Se=H.fog,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,we=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ut.workingColorSpace,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ke=N.get(q.envMap||Ue,Pe),Qe=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,gt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!J.morphAttributes.position,dt=!!J.morphAttributes.normal,Ht=!!J.morphAttributes.color,Pt=Ei;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let Ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,hn=Ct!==void 0?Ct.length:0,Oe=Ne.get(q),xn=M.state.lights;if($===!0&&(pe===!0||I!==G)){let Dt=I===G&&q.id===V;ie.setState(q,I,Dt)}let Mt=!1,As=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==xn.state.version||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Ke||q.fog===!0&&Oe.fog!==Se||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==gt||Oe.morphTargets!==He||Oe.morphNormals!==dt||Oe.morphColors!==Ht||Oe.morphTargetsCount!==hn||Oe.numLightProbeGrids!==Bd(M.state.lightProbeGridArray)?Mt=!0:(Oe.outputColorSpace!==we||Oe.toneMapping!==Pt)&&(As=!0):(Mt=!0,Oe.__version=q.version);let un=Oe.currentProgram;(Mt===!0||As===!0)&&(un=As===!0?Og(q,H,X,we,Pt):va(q,H,X),P&&q.isNodeMaterial&&P.onUpdateProgram(q,un,Oe));let Zo=!1,as=!1,Rs=!1,vt=un.getUniforms(),nn=Oe.uniforms;if(ue.useProgram(un.program)&&(Zo=!0,as=!0,Rs=!0),q.id!==V&&(V=q.id,as=!0),Zo||G!==I){ue.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",I.projectionMatrix),vt.setValue(B,"viewMatrix",I.matrixWorldInverse);let Jt=vt.map.cameraPosition;Jt!==void 0&&Jt.setValue(B,ze.setFromMatrixPosition(I.matrixWorld)),je.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),G!==I&&(G=I,as=!0,Rs=!0)}if(Oe.needsLights&&(xn.state.sunShadowMap.length>0&&vt.setValue(B,"sunShadowMap",xn.state.sunShadowMap,Xe),xn.state.directionalShadowMap.length>0&&vt.setValue(B,"directionalShadowMap",xn.state.directionalShadowMap,Xe),xn.state.spotShadowMap.length>0&&vt.setValue(B,"spotShadowMap",xn.state.spotShadowMap,Xe),xn.state.pointShadowMap.length>0&&vt.setValue(B,"pointShadowMap",xn.state.pointShadowMap,Xe)),X.isSkinnedMesh){vt.setOptional(B,X,"bindMatrix"),vt.setOptional(B,X,"bindMatrixInverse");let Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),vt.setValue(B,"boneTexture",Dt.boneTexture,Xe))}X.isBatchedMesh&&(vt.setOptional(B,X,"batchingTexture"),vt.setValue(B,"batchingTexture",X._matricesTexture,Xe),vt.setOptional(B,X,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",X._indirectTexture,Xe),vt.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",X._colorsTexture,Xe));let si=J.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&O.update(X,J,un),(as||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,vt.setValue(B,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(nn.envMapIntensity.value=H.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=aM()),as){if(vt.setValue(B,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&zg(nn,Rs),Se&&q.fog===!0&&ve.refreshFogUniforms(nn,Se),ve.refreshMaterialUniforms(nn,q,re,be,M.state.transmissionRenderTarget[I.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Dt=v,Jt=0;for(let gi of M.state.lightProbeGridArray)gi.texture!==null&&(Dt.textures[Jt]=gi.texture,Dt.min[Jt]=gi.boundingBox.min,Dt.max[Jt]=gi.boundingBox.max,Dt.resolution[Jt]=gi.resolution,Dt.intensity[Jt]=gi.intensity,Jt++);for(let gi in Dt)Dt[gi].length=Jt;nn.probesSH.value=Dt.textures,nn.probesMin.value=Dt.min,nn.probesMax.value=Dt.max,nn.probesResolution.value=Dt.resolution,nn.probesIntensity.value=Dt.intensity}ta.upload(B,zd(Oe),nn,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ta.upload(B,zd(Oe),nn,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(B,"center",X.center),vt.setValue(B,"modelViewMatrix",X.modelViewMatrix),vt.setValue(B,"normalMatrix",X.normalMatrix),vt.setValue(B,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Dt=q.uniformsGroups;for(let Jt=0,gi=Dt.length;Jt<gi;Jt++){let Vd=Dt[Jt];Ae.update(Vd,un),Ae.bind(Vd,un)}}return un}function zg(I,H){I.ambientLightColor.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function Hg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(I,H,J){let q=Ne.get(I);q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ne.get(I.texture).__webglTexture=H,Ne.get(I.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let J=Ne.get(I);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,J=0){z=I,L=H,k=J;let q=null,X=!1,Se=!1;if(I){let we=Ne.get(I);if(we.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),j.copy(I.viewport),Q.copy(I.scissor),ge=I.scissorTest,ue.viewport(j),ue.scissor(Q),ue.setScissorTest(ge),V=-1;return}else if(we.__webglFramebuffer===void 0)Xe.setupRenderTarget(I);else if(we.__hasExternalTextures)Xe.rebindTextures(I,Ne.get(I.texture).__webglTexture,Ne.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qe=I.depthTexture;if(we.__boundDepthTexture!==Qe){if(Qe!==null&&Ne.has(Qe)&&(I.width!==Qe.image.width||I.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(I)}}let Pe=I.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=!0);let Ke=Ne.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?q=Ke[H][J]:q=Ke[H],X=!0):I.samples>0&&Xe.useMultisampledRTT(I)===!1?q=Ne.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[J]:q=Ke,j.copy(I.viewport),Q.copy(I.scissor),ge=I.scissorTest}else j.copy(Te).multiplyScalar(re).round(),Q.copy(Ve).multiplyScalar(re).round(),ge=ce;if(J!==0&&(q=C),ue.bindFramebuffer(B.FRAMEBUFFER,q)&&ue.drawBuffers(I,q),ue.viewport(j),ue.scissor(Q),ue.setScissorTest(ge),X){let we=Ne.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,J)}else if(Se){let we=H;for(let Pe=0;Pe<I.textures.length;Pe++){let Ke=Ne.get(I.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,Ke.__webglTexture,J,we)}}else if(I!==null&&J!==0){let we=Ne.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,J)}V=-1};function Gd(I){let H=Ne.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=je.textureFormatReadable(I.format),H.__typeReadable=je.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,J,q,X,Se,Ue,we=0){if(!(I&&I.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ne.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ke=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);try{let Qe=I.textures[we],gt=Qe.format,He=Qe.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let dt=Gd(Qe);if(dt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-q&&J>=0&&J<=I.height-X&&B.readPixels(H,J,q,X,_e.convert(gt),_e.convert(He),Se)}finally{ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(I,H,J,q,X,Se,Ue,we=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ne.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(H>=0&&H<=I.width-q&&J>=0&&J<=I.height-X){let Ke=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Pe);let Qe=I.textures[we],gt=Qe.format,He=Qe.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let dt=Gd(Qe);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ht),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),B.readPixels(H,J,q,X,_e.convert(gt),_e.convert(He),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ke);let Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _0(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ht),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ht),B.deleteSync(Pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,J=0){let q=Math.pow(2,-J),X=Math.floor(I.image.width*q),Se=Math.floor(I.image.height*q),Ue=H!==null?H.x:0,we=H!==null?H.y:0;Xe.setTexture2D(I,0),ue.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ue,we,X,Se),ue.unbindTexture()},this.copyTextureToTexture=function(I,H,J=null,q=null,X=0,Se=0){let Ue,we,Pe,Ke,Qe,gt,He,dt,Ht,Pt=I.isCompressedTexture?I.mipmaps[Se]:I.image;if(J!==null)Ue=J.max.x-J.min.x,we=J.max.y-J.min.y,Pe=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,Qe=J.min.y,gt=J.isBox3?J.min.z:0;else{let vt=Math.pow(2,-X);Ue=Math.floor(I.width*vt),we=Math.floor(I.height*vt),I.isDataArrayTexture?Pe=Pt.depth:I.isData3DTexture?Pe=Math.floor(Pt.depth*vt):Pe=1,Ke=0,Qe=0,gt=0}q!==null?(He=q.x,dt=q.y,Ht=q.z):(He=0,dt=0,Ht=0);let Ct=_e.convert(H.format),hn=_e.convert(H.type),Oe;H.isData3DTexture?(Xe.setTexture3D(H,0),Oe=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xe.setTexture2DArray(H,0),Oe=B.TEXTURE_2D_ARRAY):(Xe.setTexture2D(H,0),Oe=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let xn=ue.getParameter(B.UNPACK_ROW_LENGTH),Mt=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),As=ue.getParameter(B.UNPACK_SKIP_PIXELS),un=ue.getParameter(B.UNPACK_SKIP_ROWS),Zo=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);let as=I.isDataArrayTexture||I.isData3DTexture,Rs=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let vt=Ne.get(I),nn=Ne.get(H),si=Ne.get(vt.__renderTarget),Dt=Ne.get(nn.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,si.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<Pe;Jt++)as&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(I).__webglTexture,X,gt+Jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(H).__webglTexture,Se,Ht+Jt)),B.blitFramebuffer(Ke,Qe,Ke+Ue,Qe+we,He,dt,He+Ue,dt+we,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||Ne.has(I)){let vt=Ne.get(I),nn=Ne.get(H);ue.bindFramebuffer(B.READ_FRAMEBUFFER,D),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let si=0;si<Pe;si++)as?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,X,gt+si):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,X),Rs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,Se,Ht+si):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,Se),X!==0?B.blitFramebuffer(Ke,Qe,Ke+Ue,Qe+we,He,dt,He+Ue,dt+we,B.COLOR_BUFFER_BIT,B.NEAREST):Rs?B.copyTexSubImage3D(Oe,Se,He,dt,Ht+si,Ke,Qe,Ue,we):B.copyTexSubImage2D(Oe,Se,He,dt,Ke,Qe,Ue,we);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rs?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Oe,Se,He,dt,Ht,Ue,we,Pe,Ct,hn,Pt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,Se,He,dt,Ht,Pt.width,Pt.height,Pe,Ct,Pt.data):B.texSubImage3D(Oe,Se,He,dt,Ht,Ue,we,Pe,Ct,hn,Pt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,He,dt,Ue,we,Ct,hn,Pt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,He,dt,Pt.width,Pt.height,Ct,Pt.data):B.texSubImage2D(B.TEXTURE_2D,Se,He,dt,Ue,we,Ct,hn,Pt);ue.pixelStorei(B.UNPACK_ROW_LENGTH,xn),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,As),ue.pixelStorei(B.UNPACK_SKIP_ROWS,un),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Zo),Se===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),ue.unbindTexture()},this.resolveRenderTarget=function(I){Xe.updateMultisampleRenderTarget(I)},this.initRenderTarget=function(I){Ne.get(I).__webglFramebuffer===void 0&&Xe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Xe.setTextureCube(I,0):I.isData3DTexture?Xe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Xe.setTexture2DArray(I,0):Xe.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){L=0,k=0,z=null,ue.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var uh=7;{let i="getSpotLightInfo( spotLight, geometryPosition, directLight );",e=rt.lights_fragment_begin;e.includes(i)||console.warn("손전등 음영 조각을 찾지 못했다"),rt.lights_fragment_begin=e.replace(i,i+" directLight.color *= smoothstep( 0.0, 0.06, dot( geometryNormal, directLight.direction ) );")}var um=253/255,VE=252/255;function sa(){do uh=(uh*37+11)%251;while(uh>247);return(uh+3)/255}function fm(i){let t=new Uint8Array(256);for(let s=0;s<64;s++){let r=s/63,a=i[0][1];for(let[o,c]of i)r>=o&&(a=c);t[s*4]=t[s*4+1]=t[s*4+2]=Math.round(a*255),t[s*4+3]=255}let n=new Vi(t,64,1,Dn);return n.minFilter=n.magFilter=Et,n.needsUpdate=!0,n}var oM=fm([[0,0],[.3,.42],[.62,1]]),WE=fm([[0,0],[.22,.34],[.5,.72],[.8,1]]),cm={},dm=new Vi(new Uint8Array(4),1,1);dm.needsUpdate=!0;var cM=i=>cm[i]||(cm[i]={tex:{value:dm},rect:{value:new bt(0,0,1,1)},on:{value:0}}),lM={value:1},hM=+(new URLSearchParams(location.search).get("aa")??0),lm=(new URLSearchParams(location.search).get("salt")||"").replace(/\W/g,""),hm=(lm?"#define SALT_"+lm+`
`:"")+`layout(location = 1) out highp vec4 gNormal;
`;function ei(i,e="lit"){if(e==="shade"){i.blending=xo,i.blendEquation=dl,i.blendEquationAlpha=wi,i.blendSrc=i.blendDst=$s,i.blendSrcAlpha=_o,i.blendDstAlpha=$s;let a=i.userData.shade;return i.onBeforeCompile=o=>{o.uniforms.uRect=a,o.vertexShader=`varying vec2 vFlat;
`+o.vertexShader.replace("#include <project_vertex>","vec4 mvPosition = modelMatrix * vec4(transformed, 1.0); mvPosition /= mvPosition.w; vFlat = mvPosition.xz; mvPosition = viewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;");let c=o.fragmentShader,l=c.lastIndexOf("}");o.fragmentShader=hm+`varying vec2 vFlat; uniform vec4 uRect;
`+c.slice(0,l).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if (vFlat.x < uRect.x || vFlat.y < uRect.y || vFlat.x > uRect.z || vFlat.y > uRect.w) discard;`)+`gNormal = vec4(1.0);
}`},i.customProgramCacheKey=()=>"mrt-shade",i}let t=i.userData.inkId??(i.userData.inkId=sa()),n=i.transparent,s=i.userData.vid;if(n){let a=i.blending===Qn;i.blending=xo,i.blendEquation=i.blendEquationAlpha=wi,i.blendSrc=vo,i.blendDst=a?$s:yo,i.blendSrcAlpha=_o,i.blendDstAlpha=$s}let r=i.onBeforeCompile;return i.onBeforeCompile=(a,o)=>{r&&r(a,o),a.uniforms.uInkId={value:t},a.uniforms.uStar=lM,s&&(a.vertexShader=`attribute float aId;
flat varying float vId;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vId = aId;`));let c=a.fragmentShader,l=c.lastIndexOf("}"),u=e==="lit"?"gNormal = vec4(normalize(normal) * 0.5 + 0.5, "+(s?"(0.0118 + 0.955 * fract(vId + uInkId))":"uInkId")+");":e==="flat"?"gNormal = vec4(0.5, 0.5, 1.0, uInkId);":"gNormal = vec4(0.0);";c=c.slice(0,l)+u+(n?"":" gl_FragColor.a = uStar / gl_FragCoord.w;")+`
`+c.slice(l),a.fragmentShader=hm+`uniform float uInkId, uStar;
`+(s?`flat varying float vId;
`:"")+c},i.customProgramCacheKey=()=>"mrt-"+e+(n?"t":"")+(s?"v":"")+(i.userData.key||""),i}function Ie(i={}){let e=new co({color:i.color??16777215,map:i.map??null,gradientMap:i.ramp??oM,emissive:i.emissive??0,emissiveMap:i.emissiveMap??null,emissiveIntensity:i.emissiveIntensity??1,side:i.side??Ln,vertexColors:!!i.vertexColors,transparent:!!i.transparent,opacity:i.opacity??1,alphaTest:i.alphaTest??0});i.inkId!=null&&(e.userData.inkId=i.inkId),i.vid?e.userData.vid=!0:!i.map&&!i.emissive&&!i.emissiveMap&&!i.stripe&&i.half==null&&!i.face&&!i.transparent&&!i.alphaTest&&!i.vertexColors&&i.inkId==null&&!i.ramp&&!i.band&&!i.shade&&(e.userData.plain="toon");let t=i.stripe,n=i.half,s=i.shade?cM(i.shade):null,r=(i.band??.6419).toFixed(4);return e.userData.key="Q"+(t?"S"+(t.plaid?"p":t.axis||"y")+(t.duty??.5):"")+(n!=null?"H":"")+(i.face?"F":"")+(i.rim?"R":"")+(i.band?"B"+r:"")+(s?"G":""),e.onBeforeCompile=a=>{if(a.fragmentShader=a.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse",`{ float dl = dot(reflectedLight.directDiffuse, vec3(0.3333)) / max(dot(diffuseColor.rgb, vec3(0.3333)), 0.02) * 3.14159;
          float lv = log(dl + 1e-4) / ${r}; float fl = floor(lv); float qv = exp((fl + 0.5 + smoothstep(0.9, 1.0, lv - fl)) * ${r});
          qv = dl < 0.07 ? 0.0 : min(qv, 2.6);
          reflectedLight.directDiffuse *= dl > 1e-4 ? qv / dl : 0.0; }
        vec3 outgoingLight = reflectedLight.directDiffuse`),t){a.uniforms.uStripeB={value:new Be(t.b)};let o=(1-(t.duty??.5)).toFixed(3);a.uniforms.uStripeF={value:t.freq??14},a.vertexShader=`varying vec2 vStripe;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStripe = position.xy;`);let c=l=>"step("+o+", fract(vStripe."+l+" * uStripeF))";a.fragmentShader=`varying vec2 vStripe;
uniform vec3 uStripeB; uniform float uStripeF;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, uStripeB, `+(t.plaid?"0.5 * ("+c("x")+" + "+c("y")+")":c(t.axis||"y"))+");")}if(n!=null&&(a.uniforms.uHalf={value:new Be(n)},a.vertexShader=`varying float vHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHalf = position.x;`),a.fragmentShader=`varying float vHalf;
uniform vec3 uHalf;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, uHalf, step(0.0, vHalf));`)),i.face){let o=i.face;a.uniforms.uFaceM={value:o.m},a.uniforms.uFaceC={value:new Be(o.color)},a.uniforms.uFaceE={value:new bt(o.c[0],o.c[1],o.r[0],o.r[1])},a.uniforms.uFaceZ={value:o.z},a.vertexShader=`uniform mat4 uFaceM;
varying vec3 vFace;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFace = (uFaceM * vec4(position, 1.0)).xyz;`),a.fragmentShader=`varying vec3 vFace;
uniform vec3 uFaceC; uniform vec4 uFaceE; uniform float uFaceZ;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 { float fe = length((vFace.xy - uFaceE.xy) / uFaceE.zw); if (vFace.z < uFaceZ) fe = 2.0; diffuseColor.rgb = mix(diffuseColor.rgb, fe < 1.07 ? vec3(0.004) : uFaceC, step(1.0, fe)); }`)}s&&(a.uniforms.uShT=s.tex,a.uniforms.uShR=s.rect,a.uniforms.uShOn=s.on,a.vertexShader=`varying vec2 vShP;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vShP = (modelMatrix * vec4(transformed, 1.0)).xz;`),a.fragmentShader=`varying vec2 vShP; uniform sampler2D uShT; uniform vec4 uShR; uniform float uShOn;
`+a.fragmentShader.replace("#include <opaque_fragment>",` { float sk = smoothstep(0.42, 0.58, texture2D(uShT, (vShP - uShR.xy) * uShR.zw).r) * uShOn; outgoingLight = mix(outgoingLight, min(outgoingLight, vec3(0.0024, 0.0018, 0.0040)), sk); }
#include <opaque_fragment>`)),i.rim&&(a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 3.0);
 outgoingLight += vec3(`+i.rim.toFixed(3)+`) * step(0.55, rimK) * diffuseColor.rgb;
#include <opaque_fragment>`))},ei(e,"lit")}function Wn(i={}){let e=new jt(i);return!i.map&&!i.transparent&&!i.alphaTest&&(e.userData.plain="flat"+(i.color??16777215)),ei(e,i.transparent?"none":"flat")}var uM=`
precision highp float;
uniform sampler2D tColor, tNormal;
#ifdef DEPTH_TEX
uniform sampler2D tDepth;
#endif
uniform vec2 uPx; uniform float uNear, uFar, uThick, uTime, uVig, uDanger, uHide, uFlash, uNoir, uCine, uCineD, uDot;
uniform vec3 uInk; uniform float uSoftPastel;
varying vec2 vUv;
#ifdef DEPTH_TEX
float dep(vec2 uv){ float z = texture2D(tDepth, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
#else
float dep(vec2 uv){ return abs(texture2D(tColor, uv).a); }
#endif
void main(){
  vec4 c = texture2D(tColor, vUv);
  vec4 n0 = texture2D(tNormal, vUv);
  float d0 = dep(vUv);
  // 먹선: 여덟 곳을 살핀다. 가로세로는 조금 멀리, 대각선은 조금 가까이 두어 한 곳만 걸리면 옅게, 둘 이상이면 진하게 긋는다(선 가장자리의 계단을 줄인다)
  float ra = uThick + 0.35, rb = uThick - 0.25, hits = 0.0, bend = 0.0, fo = 0.0;
  bool flame = abs(n0.a - 0.98824) < 0.0021; vec3 nn0 = n0.xyz * 2.0 - 1.0; float graze = 1.0 - abs(nn0.z), dth = d0 * (0.009 + 0.125 * graze * graze);
  for (int i = 0; i < 8; i++) {
    if (i == 4 && hits + bend + fo < 0.01) break; // 물건 안쪽(대부분의 점)은 가로세로 네 곳에서 끝난다
    vec2 q = i == 0 ? vec2(ra, 0.0) : i == 1 ? vec2(-ra, 0.0) : i == 2 ? vec2(0.0, ra) : i == 3 ? vec2(0.0, -ra) : i == 4 ? vec2(rb, rb) : i == 5 ? vec2(-rb, rb) : i == 6 ? vec2(rb, -rb) : vec2(-rb, -rb);
    vec2 uv = vUv + uPx * q; vec4 n = textureLod(tNormal, uv, 0.0);
#ifdef DEPTH_TEX
    float d = dep(uv), ka = c.a;
#else
    float ka = textureLod(tColor, uv, 0.0).a, d = abs(ka);
#endif
    float nd = min(d, d0), h = step(0.002, abs(n.a - n0.a)) * step(0.001, max(n.a, n0.a)) * (1.0 - smoothstep(22.0, 40.0, nd)); // 다른 물건
    h = max(h, smoothstep(dth, dth * 2.2, abs(d - d0)));                                                                        // 같은 물건의 앞뒤
    bend += smoothstep(0.14, 0.28, 1.0 - dot(nn0, n.xyz * 2.0 - 1.0)) * (1.0 - smoothstep(14.0, 30.0, nd));                     // 꺾인 면
#ifndef DEPTH_TEX
    if (uCine > 0.5) h = max(h, step(ka * c.a, 0.0));
#endif
    hits += h; if (flame) fo = max(fo, step(0.0021, abs(n.a - 0.98824)));
  }
  float edge = max(clamp(hits * 0.52 - 0.12, 0.0, 1.0), clamp(bend * 0.52 - 0.12, 0.0, 1.0) * (1.0 - 0.72 * smoothstep(5.5, 7.0, bend))); // 둘레가 온통 다른 점은 한 점보다 가는 틈이다: 점선으로 끊기니 옅게
  if (n0.a < 0.001 && d0 > uFar * 0.98) edge *= 0.0;
  if (flame) edge *= fo;
  vec3 col = c.rgb;
  // 어두운 면: 새까맣게 두지 않고 남색으로 들어 올린 뒤 사선 해칭을 얹는다. 그래야 불 꺼진 방에서도 먹선이 검은 채로 읽힌다
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  float sky = 1.0 - step(0.0021, abs(n0.a - 0.99216));
  { float dk = (1.0 - smoothstep(0.0, 0.070, lum)) * (1.0 - sky); col = col * (1.0 + 0.9 * dk) + vec3(0.0060, 0.0100, 0.0290) * dk; }
  float hatch = step(0.5, fract((gl_FragCoord.x + gl_FragCoord.y) * 0.11));
  col *= mix(1.0, 0.84, hatch * (1.0 - smoothstep(0.015, 0.075, lum)) * (1.0 - sky));
  col = mix(col, uInk, edge * 0.96);
  // 느와르: 흑백으로 누르고 먹물(번호 254)만 붉게 남긴다
  if (uNoir > 0.001) {
    float nl = dot(col, vec3(0.299, 0.587, 0.114)); vec3 bw = vec3(clamp(pow(nl, 0.5) * 1.25 - 0.03, 0.0, 1.0)); // 어두운 방에서도 형체가 남게 암부를 들어 올린다
    float blood = (1.0 - step(0.003, abs(n0.a - 0.99608))) * (1.0 - edge);
    col = mix(col, mix(bw, vec3(0.60, 0.015, 0.03) * (0.6 + 1.6 * nl), blood), uNoir);
  }
  // 보스 등장 장면: 보스는 흑백 네 단계, 뒤는 붉은 망점 인쇄처럼
  if (uCine > 0.5) {
    float s = clamp(pow(max(dot(c.rgb, vec3(0.299, 0.587, 0.114)), 0.0), 0.5) * 1.25, 0.0, 1.0);
    float dd = length(fract(mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot) - 0.5);
#ifdef DEPTH_TEX
    float back = smoothstep(uCineD, uCineD + 0.2, d0);
#else
    float back = step(0.0, c.a);
#endif
    float g = floor(smoothstep(0.10, 0.66, s) * 3.0 + 0.5) / 3.0;
    vec3 fg = mix(vec3(0.010 + 0.90 * g * g), vec3(s < 0.26 ? 0.42 : 0.004), edge);
    vec3 bk = mix(vec3(0.012, 0.0, 0.002), vec3(0.44, 0.006, 0.014), step(dd, 0.06 + 0.66 * smoothstep(0.08, 0.85, s)));
    bk = mix(bk, vec3(0.92), sky * step(0.97, s)); // 달은 종이 흰색으로
    col = mix(fg, mix(bk, vec3(0.0), edge), back);
  }
  // 비네트·은신·위험 표시
  vec2 q = vUv - 0.5; float r = dot(q, q);
  col *= 1.0 - uVig * smoothstep(0.10, 0.62, r);
  col = mix(col, col * vec3(0.55, 0.62, 0.9), uHide * smoothstep(0.02, 0.45, r));
  // Local visual preference only. Preserve linear luminance, scene geometry, and all danger/flash cues.
  // The original monochrome/cinematic sequences retain their deliberate red accents.
  if (uSoftPastel > 0.5 && uNoir < 0.001 && uCine < 0.5) {
    float softLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(softLum), col, 0.42);
  }
  col += vec3(0.55, 0.02, 0.0) * uDanger * smoothstep(0.12, 0.5, r);
  col = mix(col, vec3(1.0), uFlash);
  // 선형 -> sRGB
  col = clamp(col, 0.0, 1.0);
  col = mix(col * 12.92, 1.055 * pow(col, vec3(1.0/2.4)) - 0.055, step(0.0031308, col));
  gl_FragColor = vec4(col, 1.0);
}`,fM=new Be,fh=class{constructor(e){this.r=e,this.scale=1;let t=e.getContext(),n=!!t.getExtension("EXT_color_buffer_half_float")||!!t.getExtension("EXT_color_buffer_float");this.colorType=n?Vn:cn,this.alphaDepth=n,this.rt=null,this.quadScene=new zs,this.quadCam=new Zi(-1,1,1,-1,0,1),this.mat=new $n({uniforms:{tColor:{value:null},tNormal:{value:null},tDepth:{value:null},uPx:{value:new le},uNear:{value:.1},uFar:{value:100},uThick:{value:1},uTime:{value:0},uVig:{value:.55},uDanger:{value:0},uHide:{value:0},uFlash:{value:0},uNoir:{value:0},uCine:{value:0},uCineD:{value:3},uDot:{value:5},uInk:{value:new Be(394763)},uSoftPastel:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:uM,depthTest:!1,depthWrite:!1,defines:n?{}:{DEPTH_TEX:1}}),this.quadScene.add(new Z(new Mn(2,2),this.mat)),this.samples=hM}setSize(e,t,n){this.r.setPixelRatio(1),this.r.setSize(e,t,!1),this.r.setDrawingBufferSize(e,t,n),this.setRT(Math.max(2,Math.round(e*n)),Math.max(2,Math.round(t*n)))}setRT(e,t){this.rt&&(this.rt.depthTexture&&this.rt.depthTexture.dispose(),this.rt.dispose());let n=new yn(e,t,{count:2,samples:this.samples,type:this.colorType,depthBuffer:!0,resolveDepthBuffer:!this.alphaDepth});n.textures[0].minFilter=n.textures[0].magFilter=Wt,n.textures[1].type=cn,n.textures[1].minFilter=n.textures[1].magFilter=Et,this.alphaDepth||(n.depthTexture=new fi(e,t),n.depthTexture.type=Gn),n.skipResolve=!0,this.rt=n,this.W=e,this.H=t,this.px=new le(1/e,1/t),this.thick=Math.max(.9,Math.min(2.2,t/620))}begin(e){let t=this.r;if(t.autoClear=!1,t.setRenderTarget(this.rt),t.setClearColor(e??658712,1),t.clear(),this.alphaDepth){let n=t.getContext(),s=fM.setHex(e??658712);n.clearBufferfv(n.COLOR,0,[s.r,s.g,s.b,1e3])}}pass(e,t){this.r.render(e,t)}end(e,t){let n=this.mat.uniforms;n.uSoftPastel.value=document.documentElement.dataset.manorTheme==="original"?0:1,n.uNear.value=e.near,n.uFar.value=e.far,n.uPx.value.copy(this.px),n.uThick.value=this.thick,n.uDot.value=Math.max(4,this.H/78),this.rt.samples>0&&this.r.resolveRenderTarget(this.rt),this.r.setRenderTarget(t||null),n.tColor.value=this.rt.textures[0],n.tNormal.value=this.rt.textures[1],n.tDepth.value=this.rt.depthTexture,this.r.render(this.quadScene,this.quadCam)}render(e,t){this.begin(e.userData.clear),this.pass(e,t),this.end(t)}};function mm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new _t;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=pm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let p=pm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function pm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Kt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var dM=new Float64Array(1),KE=new Int32Array(dM.buffer);function Sf(i,e){if(e===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ea||e===Io){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ea)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function dh(i){let e=new Map,t=new Map,n=i.clone();return gm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function gm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)gm(i.children[n],e.children[n],t)}var ph=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new mh(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mh(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=$i.extractUrlBase(e);a=$i.resolveURL(l,this.path)}else a=$i.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ym){try{a[ft.KHR_BINARY_GLTF]=new qf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new Rf;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xf(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new Kf;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new jf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function mM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Af=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],vn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Js(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ys(h),l.distance=u;break;case"spot":l=new po(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Rf=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Gf=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vf=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},mh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Wf=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ti.TRIANGLES&&l.mode!==ti.TRIANGLE_STRIP&&l.mode!==ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let _=new et,b=new U,m=new pn,y=new U(1,1,1),g=new qa(p.geometry,p.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&b.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&y.fromBufferAttribute(c.SCALE,S),g.setMatrixAt(S,_.compose(b,m,y));let v=null;for(let S in c)if(S==="_COLOR_0"){let M=c[S];g.instanceColor=new Wi(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let x=g.geometry;v=new _t,v.name=x.name;for(let E in x.attributes)v.setAttribute(E,x.attributes[E]);for(let E in x.morphAttributes)v.morphAttributes[E]=x.morphAttributes[E];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let E of x.groups)v.addGroup(E.start,E.count,E.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),g.geometry=v}let M=c[S];v.setAttribute(S,new Wi(M.array,M.itemSize,M.normalized))}Ot.prototype.copy.call(g,p),this.parser.assignFinalMaterial(g),d.push(g)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ym="glTF",Uo=12,bm={JSON:1313821514,BIN:5130562},qf=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Uo,r=new DataView(e,Uo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===bm.JSON){let l=new Uint8Array(e,Uo+a,o);this.content=n.decode(l)}else if(c===bm.BIN){let l=Uo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Jf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Jf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ra[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let _=d.attributes[p],b=c[p];b!==void 0&&(_.normalized=b)}u(d)},o,l,vn,f)})})}},Kf=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},jf=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},gh=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,_=p-l,b=-2*d+3*f,m=d-f,y=1-b,g=m-f+u;for(let v=0;v!==o;v++){let S=a[_+v+o],M=a[_+v+c]*h,x=a[p+v+o],E=a[p+v]*h;r[v]=y*S+g*M+b*x+m*E}return r}},gM=new pn,Yf=class extends gh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return gM.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xm={9728:Et,9729:Wt,9984:$r,9985:pl,9986:wo,9987:Ti},_m={33071:Yn,33648:Dr,10497:Bn},wf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bM={CUBICSPLINE:void 0,LINEAR:Os,STEP:Us},Ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),i.DefaultMaterial}function tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _M(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function vM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yM(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tf(t.attributes):e=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tf(i.targets[n]);return e}function Tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function MM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var SM=new et,$f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return tr(r,o,s),Pi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=wf[s.type],o=ra[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Kt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=wf[s.type],l=ra[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,b;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,g=t.cache.get(y);g||(_=new l(o,m*d,s.count*d/h),g=new Hs(_,d/h),t.cache.add(y,g)),b=new fs(g,c,f%d/h,p)}else o===null?_=new l(s.count*c):_=new l(o,f,s.count*c),b=new Kt(_,c,p);if(s.sparse!==void 0){let m=wf.SCALAR,y=ra[s.sparse.indices.componentType],g=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new y(a[1],g,s.sparse.count*m),M=new l(a[2],v,s.sparse.count*c);o!==null&&(b=new Kt(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let x=0,E=S.length;x<E;x++){let w=S[x];if(b.setX(w,M[x*c]),c>=2&&b.setY(w,M[x*c+1]),c>=3&&b.setZ(w,M[x*c+2]),c>=4&&b.setW(w,M[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=p}return b})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=xm[f.magFilter]||Wt,h.minFilter=xm[f.minFilter]||Ti,h.wrapS=_m[f.wrapS]||Bn,h.wrapT=_m[f.wrapT]||Bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Et&&h.minFilter!==Wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(b){let m=new $t(b);m.needsUpdate=!0,d(m)}),t.load($i.resolveURL(f,r.path),_,void 0,p)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Pi(f,a),f.userData.mimeType=a.mimeType||MM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Vr,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Gr,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Xs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],vn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pt);let h=r.alphaMode||Ef.OPAQUE;if(h===Ef.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ef.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==jt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==jt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==jt){let u=r.emissiveFactor;o.emissive=new Be().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&a!==jt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&tr(s,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return vm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=yM(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=vm(new _t,l,t),l.mode===ti.TRIANGLE_STRIP?f=f.then(d=>Sf(d,Io)):l.mode===ti.TRIANGLE_FAN&&(f=f.then(d=>Sf(d,ea))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?xM(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let _=h[d],b=a[d],m,y=l[d];if(b.mode===ti.TRIANGLES||b.mode===ti.TRIANGLE_STRIP||b.mode===ti.TRIANGLE_FAN||b.mode===void 0){let g=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");g&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=g&&v?new ps(_,y):new Z(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(b.mode===ti.LINES)m=new Xa(_,y);else if(b.mode===ti.LINE_STRIP)m=new Ws(_,y);else if(b.mode===ti.LINE_LOOP)m=new Ka(_,y);else if(b.mode===ti.POINTS)m=new ja(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(m.geometry.morphAttributes).length>0&&vM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Pi(m,r),b.extensions&&tr(s,m,b),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&tr(s,u[0],r),u[0];let f=new at;r.extensions&&tr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(nh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new et;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Wa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],_=d.target,b=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],_=u[3],b=u[4],m=[];for(let g=0,v=f.length;g<v;g++){let S=f[g],M=d[g],x=p[g],E=_[g],w=b[g];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,M,x,E,w);if(T)for(let A=0;A<T.length;A++)m.push(T[A])}let y=new Ji(r,void 0,m);return Pi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,SM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new U().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Hr:l.length>1?h=new at:l.length===1?h=l[0]:h=new Ot,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Pi(h,r),r.extensions&&tr(n,h,r),r.matrix!==void 0){let u=new et;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new at;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(dh(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof mn||f instanceof $t)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}_s[r.path]===_s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(_s[r.path]){case _s.weights:h=Ki;break;case _s.rotation:h=ji;break;case _s.translation:case _s.scale:h=gs;break;default:n.itemSize===1?h=Ki:h=gs;break}let u=s.interpolation!==void 0?bM[s.interpolation]:Os,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new h(c[d]+"."+_s[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ji?Yf:gh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wM(i,e,t){let n=e.attributes,s=new on;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){let h=Zf(ra[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=Zf(ra[f.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Pn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function vm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Jf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Pi(i,e),wM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_M(i,e.targets,t):i})}var Mm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),g=0;g<m.length;++g){var v=m.charCodeAt(g);y[g]=v>96?v-97:v>64?v-39:v+4}for(var S=0,g=0;g<m.length;++g)y[S++]=y[g]<60?n[y[g]]:(y[g]-60)*64+y[++g];return y.buffer.slice(0,S)}function c(m,y,g,v,S,M,x){var E=m.exports.sbrk,w=v+3&-4,T=E(w*S),A=E(M.length),P=new Uint8Array(m.exports.memory.buffer);P.set(M,A);var C=y(T,v,S,A,M.length);if(C==0&&x&&x(T,w,S),g.set(P.subarray(T,T+v*S)),E(T-E(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(g){var v=g.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function p(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),g=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(g),S=u.length;S<m;++S)u[S]=d(v);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(v)}function _(m,y,g,v,S){for(var M=u[0],x=1;x<u.length;++x)u[x].pending<M.pending&&(M=u[x]);return new Promise(function(E,w){var T=new Uint8Array(g),A=++f;M.pending+=m,M.requests[A]={resolve:E,reject:w},M.object.postMessage({id:A,count:m,size:y,source:T,mode:v,filter:S},[T.buffer])})}function b(m){var y=m.data;self.ready.then(function(g){if(!y.id)return self.close();try{var v=new Uint8Array(y.count*y.size);c(g,g.exports[y.mode],v,y.count,y.size,y.source,g.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,y,g,v,S){c(r,r.exports.meshopt_decodeVertexBuffer,m,y,g,v,r.exports[l[S]])},decodeIndexBuffer:function(m,y,g,v){c(r,r.exports.meshopt_decodeIndexBuffer,m,y,g,v)},decodeIndexSequence:function(m,y,g,v){c(r,r.exports.meshopt_decodeIndexSequence,m,y,g,v)},decodeGltfBuffer:function(m,y,g,v,S,M){c(r,r.exports[h[S]],m,y,g,v,r.exports[l[M]])},decodeGltfBufferAsync:function(m,y,g,v,S){return u.length>0?_(m,y,g,h[v],l[S]):a.then(function(){var M=new Uint8Array(m*y);return c(r,r.exports[h[v]],M,m,y,g,r.exports[l[S]]),M})}}})();var Oo="",Sm=typeof window<"u"&&window.PACKV?"?v="+window.PACKV:"";function Tm(i){Oo=i}var Am=()=>Oo+"a/snd.json"+(window.SNDV?"?v="+window.SNDV:""),Rm=new ph;Rm.setMeshoptDecoder(Mm);var EM=new Ks,Qf=new Map,Cm=new Map,Tn=new Map,ed={},bh=null;async function wm(i,e=3){let t;for(let n=0;n<e;n++)try{return await i()}catch(s){t=s,await new Promise(r=>setTimeout(r,300*(n+1)))}throw t}var nd=new Map;function TM(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function Pm(i){let e=await wm(async()=>{let n=await fetch(Oo+"a/index.json"+Sm);if(!n.ok)throw new Error("index "+n.status);return n.json()});ed=e.manifest;let t=0;return await Promise.all(e.packs.map(n=>wm(async()=>{let s=await fetch(Oo+"a/"+n+Sm);if(!s.ok)throw new Error(n+" "+s.status);let r=await s.json();for(let a in r)nd.set(a,TM(r[a]));t++,i&&i(t/e.packs.length)}))),ed}function td(i){let e=nd.get(i);return e?Rm.parseAsync(e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength),""):Promise.reject(new Error("없는 에셋 "+i))}var Em={wooden_bookshelf_worn:7030059};async function AM(i){if(Qf.has(i))return Qf.get(i);let e=td("f/"+i+".glb").then(t=>{let n=new Map;return t.scene.traverse(s=>{if(!s.isMesh)return;let r=s.material;if(!n.has(r)){let a=r.transparent||r.alphaTest>0;r.map&&(r.map.anisotropy=4),n.set(r,Em[i]?Ie({color:Em[i]}):Ie({color:r.color,map:r.map,alphaTest:a?.5:0,side:a?pt:Ln}))}s.material=n.get(r)}),Cm.set(i,t.scene),t.scene});return Qf.set(i,e),e}async function Im(i,e){let t=0,n=[...new Set(i)];await Promise.all(n.map(s=>AM(s).then(()=>{t++,e&&e(t/n.length)})))}function Bo(i){let e=Cm.get(i);return e?e.clone():null}function Lm(i){return ed[i]}function Dm(i,e=.5){let t=i+"@"+e;if(Tn.has(t))return Tn.get(t);let n=nd.get("t/"+i+".jpg"),s=n?URL.createObjectURL(new Blob([n],{type:"image/jpeg"})):Oo+"a/t/"+i+".jpg",r=EM.load(s);return r.wrapS=r.wrapT=Bn,r.colorSpace=Ft,r.anisotropy=4,r.userData.perMeter=e,Tn.set(t,r),r}async function Nm(){if(bh)return bh;let[i,e]=await Promise.all([td("thief.glb"),td("body.glb")]);return i.userData.body=e,bh=i,bh}function aa(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function oa(i,e,t=!0){let n=new ui(i);return n.colorSpace=Ft,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Bn),n.userData.perMeter=e,n}function xh(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Fm(i,e,t,n){let s="wp"+i+e+t;if(Tn.has(s))return Tn.get(s);let[r,a]=aa(256,256);if(a.fillStyle=e,a.fillRect(0,0,256,256),i==="stripe"){a.fillStyle=t;for(let c=0;c<4;c++)a.fillRect(c*64+8,0,30,256);a.fillStyle=n||t,a.globalAlpha=.55;for(let c=0;c<4;c++)a.fillRect(c*64+3,0,2,256),a.fillRect(c*64+41,0,2,256);a.globalAlpha=1}else if(i==="damask"){a.fillStyle=t;let c=(l,h,u)=>{a.beginPath(),a.moveTo(l,h-46*u),a.bezierCurveTo(l+34*u,h-30*u,l+30*u,h-4*u,l+12*u,h+6*u),a.bezierCurveTo(l+30*u,h+18*u,l+16*u,h+40*u,l,h+46*u),a.bezierCurveTo(l-16*u,h+40*u,l-30*u,h+18*u,l-12*u,h+6*u),a.bezierCurveTo(l-30*u,h-4*u,l-34*u,h-30*u,l,h-46*u),a.fill(),a.beginPath(),a.arc(l,h-58*u,6*u,0,7),a.fill()};for(let[l,h]of[[64,64],[192,64],[0,192],[128,192],[256,192]])c(l,h,.95);a.fillStyle=e;for(let[l,h]of[[64,64],[192,64],[0,192],[128,192],[256,192]])a.beginPath(),a.ellipse(l,h-8,7,16,0,0,7),a.fill();a.fillStyle=t;for(let[l,h]of[[0,64],[128,64],[256,64],[64,192],[192,192]])a.beginPath(),a.moveTo(l,h-12),a.lineTo(l+9,h),a.lineTo(l,h+12),a.lineTo(l-9,h),a.fill()}else if(i==="tile"){a.fillStyle=t,a.lineWidth=0;for(let c=0;c<4;c++)for(let l=0;l<4;l++)a.fillRect(c*64+3,l*64+3,58,58);a.fillStyle="#ffffff",a.globalAlpha=.18;for(let c=0;c<4;c++)for(let l=0;l<4;l++)a.fillRect(c*64+6,l*64+6,22,5);a.globalAlpha=1}else{let c=xh(e.length*77+5);a.fillStyle=t,a.globalAlpha=.25;for(let l=0;l<14;l++)a.beginPath(),a.ellipse(c()*256,c()*256,20+c()*50,8+c()*20,c()*3,0,7),a.fill();a.globalAlpha=1}let o=oa(r,i==="tile"?1.25:.8);return Tn.set(s,o),o}function _h(i,e,t="#2a2a2a"){let n="ck"+i+e;if(Tn.has(n))return Tn.get(n);let[s,r]=aa(256,256);r.fillStyle=t,r.fillRect(0,0,256,256);for(let c=0;c<2;c++)for(let l=0;l<2;l++)r.fillStyle=(c+l)%2?i:e,r.fillRect(c*128+2,l*128+2,124,124);let a=xh(9);r.strokeStyle="#00000022",r.lineWidth=2;for(let c=0;c<6;c++){r.beginPath();let l=a()*256,h=a()*256;r.moveTo(l,h);for(let u=0;u<4;u++)l+=(a()-.5)*70,h+=(a()-.5)*70,r.lineTo(l,h);r.stroke()}let o=oa(s,.85);return Tn.set(n,o),o}function km(i,e,t,n){let[s,r]=aa(256,384);if(r.fillStyle=e,r.fillRect(0,0,256,384),r.strokeStyle=t,r.lineWidth=10,r.strokeRect(12,12,232,360),r.strokeStyle=n,r.lineWidth=4,r.strokeRect(26,26,204,332),r.strokeRect(36,36,184,312),r.fillStyle=t,i==="medal"){r.beginPath(),r.ellipse(128,192,52,84,0,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.ellipse(128,192,36,62,0,0,7),r.fill(),r.fillStyle=n,r.beginPath(),r.moveTo(128,140),r.lineTo(156,192),r.lineTo(128,244),r.lineTo(100,192),r.fill();for(let[a,o]of[[62,70],[194,70],[62,314],[194,314]])r.fillStyle=n,r.beginPath(),r.arc(a,o,16,0,7),r.fill(),r.fillStyle=t,r.beginPath(),r.arc(a,o,8,0,7),r.fill()}else for(let a=0;a<7;a++)for(let o=0;o<4;o++){r.fillStyle=(o+a)%2?t:n,r.beginPath();let c=62+o*44,l=66+a*42;r.moveTo(c,l-16),r.lineTo(c+14,l),r.lineTo(c,l+16),r.lineTo(c-14,l),r.fill()}r.fillStyle=n;for(let a=0;a<26;a++)r.fillRect(4+a*9.6,0,3,8),r.fillRect(4+a*9.6,376,3,8);return oa(s,1,!1)}function Um(i,e=256,t=192){let n=xh(i*9301+49297),[s,r]=aa(e,t),a=[["#27405e","#e0a458","#f2e3c0","#7b2d26"],["#3c2a4d","#d16b54","#f0d9a6","#1e3c40"],["#20463a","#c9b458","#eadfc6","#7a3b2e"],["#4a2c2a","#d9a05b","#efe6d0","#2c3e5a"],["#1f2f4f","#9fb7c9","#f1ead8","#b5533c"]][i%5],o=i%4;if(r.fillStyle=a[0],r.fillRect(0,0,e,t),o===0){r.fillStyle=a[2],r.beginPath(),r.arc(e*(.25+n()*.5),t*.3,t*.12,0,7),r.fill();for(let c=0;c<3;c++){r.fillStyle=[a[3],a[1],"#16202e"][c],r.beginPath(),r.moveTo(0,t);let l=t*(.5+c*.14);r.lineTo(0,l);for(let h=0;h<=e;h+=e/6)r.lineTo(h,l+(n()-.5)*t*.22);r.lineTo(e,t),r.fill()}}else if(o===1)r.fillStyle=a[3],r.fillRect(0,0,e,t),r.fillStyle="#141018",r.beginPath(),r.ellipse(e/2,t*1.05,e*.36,t*.5,0,0,7),r.fill(),r.fillStyle=a[2],r.beginPath(),r.ellipse(e/2,t*.42,e*.13,t*.2,0,0,7),r.fill(),r.fillStyle="#141018",r.beginPath(),r.ellipse(e/2,t*.28,e*.15,t*.12,0,3.14,6.29),r.fill(),r.fillStyle=a[1],r.fillRect(e/2-6,t*.62,12,t*.2);else if(o===2){r.fillStyle=a[3],r.fillRect(0,t*.62,e,t*.4),r.fillStyle=a[2],r.beginPath(),r.ellipse(e*.4,t*.5,e*.1,t*.22,0,0,7),r.fill(),r.fillStyle=a[1];for(let c=0;c<4;c++)r.beginPath(),r.arc(e*(.55+c*.08),t*(.6-c%2*.05),t*.07,0,7),r.fill()}else r.fillStyle=a[1],r.fillRect(0,0,e,t*.6),r.fillStyle=a[0],r.fillRect(0,t*.6,e,t*.4),r.fillStyle="#1b1414",r.beginPath(),r.moveTo(e*.3,t*.6),r.lineTo(e*.72,t*.6),r.lineTo(e*.64,t*.72),r.lineTo(e*.36,t*.72),r.fill(),r.fillStyle=a[2],r.beginPath(),r.moveTo(e*.5,t*.18),r.lineTo(e*.68,t*.56),r.lineTo(e*.5,t*.56),r.fill(),r.beginPath(),r.moveTo(e*.47,t*.26),r.lineTo(e*.47,t*.56),r.lineTo(e*.33,t*.56),r.fill();return r.strokeStyle="#0b0b10",r.lineWidth=3,r.strokeRect(1,1,e-2,t-2),oa(s,1,!1)}function vh(){if(Tn.has("glow"))return Tn.get("glow");let[i,e]=aa(128,128),t=e.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.16,"rgba(255,255,255,0.55)"),t.addColorStop(.38,"rgba(255,255,255,0.16)"),t.addColorStop(.68,"rgba(255,255,255,0.035)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let n=oa(i,1,!1);return Tn.set("glow",n),n}function Om(i,e,t,n){let s="wf"+i+e+t;if(Tn.has(s))return Tn.get(s);let[r,a]=aa(512,512),o=xh(e.length*31+i.length*7+3),c=(f,d,p)=>{let _=parseInt(f.slice(1),16),b=parseInt(d.slice(1),16),m=y=>Math.round((_>>y&255)+((b>>y&255)-(_>>y&255))*p);return"rgb("+m(16)+","+m(8)+","+m(0)+")"},l=n||c(e,"#000000",.42);a.fillStyle=l,a.fillRect(0,0,512,512);let h=(f,d,p,_,b)=>{a.fillStyle=c(e,t,o()),a.fillRect(f+1,d+1,p-2,_-2),a.strokeStyle="rgba(40,20,10,0.22)",a.lineWidth=1.5;for(let m=0;m<2;m++){if(a.beginPath(),b){let y=f+4+o()*(p-8);a.moveTo(y,d+3),a.bezierCurveTo(y+3,d+_*.3,y-3,d+_*.7,y+1,d+_-3)}else{let y=d+4+o()*(_-8);a.moveTo(f+3,y),a.bezierCurveTo(f+p*.3,y+3,f+p*.7,y-3,f+p-3,y+1)}a.stroke()}};if(i==="plank")for(let f=0;f<8;f++){let d=-o()*200;for(;d<512;){let p=150+o()*160;h(d,f*64,p,64,!1),d+p>512&&h(d-512,f*64,p,64,!1),d+=p}}else if(i==="basket")for(let f=0;f<4;f++)for(let d=0;d<4;d++)for(let p=0;p<4;p++)(d+f)%2?h(d*128,f*128+p*32,128,32,!1):h(d*128+p*32,f*128,32,128,!0);else{a.fillStyle=c(e,t,.5),a.fillRect(0,0,512,512),a.lineWidth=1.6,a.strokeStyle=l;for(let f=0;f<8;f++){let d=f%2?1:-1,p=f*64;for(let _=-96;_<608;_+=32)a.fillStyle=c(e,t,o()),a.beginPath(),a.moveTo(p,_),a.lineTo(p+64,_+d*64),a.lineTo(p+64,_+d*64+32),a.lineTo(p,_+32),a.closePath(),a.fill(),a.stroke()}}let u=oa(r,1);return Tn.set(s,u),u}var Rn=new Map,la=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},ha=(i,e=!0)=>{let t=new ui(i);return t.colorSpace=Ft,t.anisotropy=4,e&&(t.wrapS=t.wrapT=Bn),t},Bm=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),sd=i=>typeof i=="number"?"#"+i.toString(16).padStart(6,"0"):i;function An(i,e,t){let n=parseInt(sd(i).slice(1),16),s=parseInt(sd(e).slice(1),16),r=a=>Math.round((n>>a&255)*(1-t)+(s>>a&255)*t);return"#"+(r(16)<<16|r(8)<<8|r(0)).toString(16).padStart(6,"0")}function sn(i,e,t,n,s,r,a=0){i.save(),i.translate(e,t),i.rotate(n),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-r,-s*.25,-r*.9+a*.3,-s*.7,a,-s),i.bezierCurveTo(r*.9+a*.5,-s*.62,r,-s*.2,0,0),i.fill(),i.restore()}var zo=(i,e,t)=>{i.save(),i.translate(e,0),t(),i.scale(-1,1),t(),i.restore()};function CM(i,e,t,n,s,r){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle=s,zo(i,0,()=>{sn(i,6,58,1.9,74,15,18),sn(i,8,34,1.35,78,17,20),sn(i,8,4,.95,72,17,18),sn(i,6,-30,.55,62,13,12),sn(i,4,66,2.6,44,9,10)}),sn(i,0,-34,0,74,15),i.beginPath(),i.ellipse(0,6,25,44,0,0,7),i.fill(),sn(i,0,60,Math.PI,40,9),i.beginPath(),i.arc(0,54,9,0,7),i.fill(),zo(i,0,()=>{i.beginPath(),i.arc(20,82,5,0,7),i.fill(),i.beginPath(),i.arc(44,-72,5,0,7),i.fill()}),i.beginPath(),i.arc(0,-118,5,0,7),i.fill(),i.fillStyle=r,i.beginPath(),i.ellipse(0,6,17,34,0,0,7),i.fill(),sn(i,0,-46,0,44,6),i.fillStyle=s,sn(i,0,34,0,52,9),zo(i,0,()=>sn(i,0,32,.55,30,5,3)),i.strokeStyle=r,i.lineWidth=2.6,i.lineCap="round",zo(i,0,()=>{for(let[a,o,c,l]of[[10,32,1.35,56],[10,2,.95,52],[8,-32,.55,42],[8,57,1.9,52]])i.beginPath(),i.moveTo(a+Math.sin(c)*l*.25,o-Math.cos(c)*l*.25),i.lineTo(a+Math.sin(c)*l,o-Math.cos(c)*l),i.stroke()}),i.restore()}function ca(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.beginPath(),i.moveTo(0,-62),i.bezierCurveTo(17,-42,15,-14,6,4),i.lineTo(-6,4),i.bezierCurveTo(-15,-14,-17,-42,0,-62),i.fill(),zo(i,0,()=>{i.beginPath(),i.moveTo(8,4),i.bezierCurveTo(8,-24,26,-48,43,-32),i.bezierCurveTo(56,-18,45,1,34,-4),i.bezierCurveTo(40,-14,33,-25,26,-17),i.bezierCurveTo(19,-8,17,0,16,4),i.fill(),i.beginPath(),i.moveTo(7,17),i.bezierCurveTo(11,28,22,32,29,25),i.bezierCurveTo(25,39,9,37,4,17),i.fill()}),i.fillRect(-19,7,38,7),i.beginPath(),i.moveTo(-5,17),i.lineTo(5,17),i.lineTo(0,44),i.fill(),i.restore()}var id=(i,e)=>{for(let[t,n]of[[.25,.25],[.75,.25],[0,.75],[.5,.75],[1,.75],[.25,1.25],[.75,1.25],[0,-.25],[.5,-.25],[1,-.25]])e(t*i,n*i)};function zm(i,e,t,n){let s="p"+i+e+t+n;if(Rn.has(s))return Rn.get(s);let r=512,[a,o]=la(r,r);o.fillStyle=e,o.fillRect(0,0,r,r);let c=1.05;if(i==="damask"){c=1,id(r,(h,u)=>CM(o,h,u,.93,t,e)),o.fillStyle=t;for(let[h,u]of[[0,.25],[.5,.25],[1,.25],[.25,.75],[.75,.75]]){for(let f=0;f<4;f++)sn(o,h*r,u*r-16,f*Math.PI/2,30,7);o.beginPath(),o.arc(h*r,u*r+34,4,0,7),o.fill(),o.beginPath(),o.arc(h*r,u*r-66,4,0,7),o.fill()}}else if(i==="ogee"){c=.9,o.lineCap="round";let h=r/2,u=(f,d,p)=>{o.strokeStyle=f,o.lineWidth=d;for(let _=-1;_<=2;_++)for(let b of[1,-1]){o.beginPath();for(let m=-8;m<=r+8;m+=8){let y=_*h+h/2+b*(h/4+Math.cos(m/r*Math.PI*2)*h/4)+p;m<0?o.moveTo(y,m):o.lineTo(y,m)}o.stroke()}};u(t,13,0),u(e,4,0),o.fillStyle=t,id(r,(f,d)=>ca(o,f,d+6,.95))}else if(i==="trellis"){c=.8;let h=4,u=r/h;o.strokeStyle=t,o.lineWidth=7;for(let f=-h;f<=h*2;f++)o.beginPath(),o.moveTo(f*u,0),o.lineTo(f*u+r,r),o.stroke(),o.beginPath(),o.moveTo(f*u,r),o.lineTo(f*u+r,0),o.stroke();o.strokeStyle=e,o.lineWidth=2;for(let f=-h;f<=h*2;f++)o.beginPath(),o.moveTo(f*u,0),o.lineTo(f*u+r,r),o.stroke(),o.beginPath(),o.moveTo(f*u,r),o.lineTo(f*u+r,0),o.stroke();o.fillStyle=n||t;for(let f=0;f<=h;f++)for(let d=0;d<=h;d++)for(let[p,_]of[[0,0],[.5,.5]]){let b=(f+p)*u,m=(d+_)*u;o.beginPath(),o.arc(b,m,9,0,7),o.fill()}o.fillStyle=t;for(let f=0;f<=h;f++)for(let d=0;d<=h;d++)for(let[p,_]of[[.5,0],[0,.5]]){let b=(f+p)*u,m=(d+_)*u;for(let y=0;y<4;y++)sn(o,b,m,y*Math.PI/2,24,6)}}else if(i==="stripe"){c=1;let h=4,u=r/h;for(let f=0;f<h;f++){o.fillStyle=t,o.fillRect(f*u+10,0,u*.52,r),o.fillStyle=n||t,o.globalAlpha=.75,o.fillRect(f*u+3,0,3,r),o.fillRect(f*u+u*.52+14,0,3,r),o.globalAlpha=1;for(let d=0;d<4;d++){let p=f*u+10+u*.26,_=(d+f%2*.5+.25)*u;o.fillStyle=An(t,n||"#ffffff",.38),ca(o,p,_,.42)}}}else if(i==="sprig")c=.7,id(r,(h,u)=>{o.strokeStyle=t,o.lineWidth=5,o.beginPath(),o.moveTo(h,u+52),o.quadraticCurveTo(h+10,u+10,h,u-20),o.stroke(),o.fillStyle=t,sn(o,h+5,u+30,1,40,9,6),sn(o,h+4,u+12,-1,38,9,-6),o.fillStyle=n;for(let f=0;f<5;f++){let d=f*Math.PI*.4;o.beginPath(),o.arc(h+Math.sin(d)*15,u-32-Math.cos(d)*15,11,0,7),o.fill()}o.fillStyle=e,o.beginPath(),o.arc(h,u-32,7,0,7),o.fill()});else if(i==="scale"){c=.8;let h=8,u=r/h;for(let f=-1;f<=h*2+1;f++)for(let d=-1;d<=h;d++){let p=(d+(f%2?.5:0)+.5)*u,_=f*u/2;o.fillStyle=e,o.beginPath(),o.arc(p,_,u*.5,0,Math.PI),o.fill(),o.strokeStyle=t,o.lineWidth=5,o.beginPath(),o.arc(p,_,u*.49,0,Math.PI),o.stroke(),o.lineWidth=2.5,o.beginPath(),o.arc(p,_,u*.28,.3,Math.PI-.3),o.stroke()}}let l=ha(a);return l.userData.per=c,Rn.set(s,l),l}function yh(i,e="raised"){let t="w"+i+e;if(Rn.has(t))return Rn.get(t);let n=256,s=384,[r,a]=la(n,s),o=Bm(i.length*97+11),c=An(i,"#fff2d8",.26),l=An(i,"#120804",.46),h=An(i,"#0a0403",.8),u=An(i,"#fff2d8",.07),f=(p,_,b,m,y,g)=>{a.strokeStyle=An(i,"#120804",.26),a.lineWidth=1.6;for(let v=0;v<y;v++){if(a.beginPath(),g){let S=p+6+o()*(b-12);a.moveTo(S,_+4),a.bezierCurveTo(S+5*(o()-.5),_+m*.35,S+9*(o()-.5),_+m*.7,S+4*(o()-.5),_+m-4)}else{let S=_+5+o()*(m-10);a.moveTo(p+4,S),a.bezierCurveTo(p+b*.35,S+4*(o()-.5),p+b*.7,S+5*(o()-.5),p+b-4,S)}a.stroke()}};if(a.fillStyle=i,a.fillRect(0,0,n,s),e==="raised"){let p=(_,b,m,y)=>{a.fillStyle=h,a.fillRect(_-4,b-4,m+8,y+8);let v=(S,M)=>{a.fillStyle=M,a.beginPath(),a.moveTo(...S[0]);for(let x of S.slice(1))a.lineTo(...x);a.fill()};v([[_,b],[_+m,b],[_+m-15,b+15],[_+15,b+15]],l),v([[_,b],[_+15,b+15],[_+15,b+y-15],[_,b+y]],l),v([[_+m,b],[_+m,b+y],[_+m-15,b+y-15],[_+m-15,b+15]],c),v([[_,b+y],[_+m,b+y],[_+m-15,b+y-15],[_+15,b+y-15]],c),a.fillStyle=u,a.fillRect(_+15,b+15,m-30,y-30),f(_+15,b+15,m-30,y-30,6,!0),a.strokeStyle=h,a.lineWidth=2,a.strokeRect(_+15,b+15,m-30,y-30)};f(0,2,n,30,2,!1),f(0,s-44,n,40,2,!1),p(30,40,n-60,s-96),a.strokeStyle=h,a.lineWidth=2.5,a.beginPath(),a.moveTo(0,0),a.lineTo(0,s),a.moveTo(n,0),a.lineTo(n,s),a.globalAlpha=.55,a.stroke(),a.globalAlpha=1}else{let _=n/4;for(let b=0;b<4;b++)a.fillStyle=An(i,b%2?"#fff2d8":"#120804",.06),a.fillRect(b*_,0,_,s),f(b*_,0,_,s,2,!0),a.fillStyle=c,a.fillRect(b*_+3,0,3,s),a.fillStyle=h,a.fillRect(b*_,0,3,s)}let d=ha(r);return Rn.set(t,d),d}function Hm(i){let e="r"+i;if(Rn.has(e))return Rn.get(e);let t=512,[n,s]=la(t,t),r=sd(i),a=An(r,"#ffffff",.45),o=An(r,"#20140c",.3),c=An(r,"#140c08",.62),l=t/2;s.clearRect(0,0,t,t);let h=(f,d,p=!0)=>{s.fillStyle=d,s.beginPath(),s.arc(l,l,f,0,7),s.fill(),p&&(s.strokeStyle=c,s.lineWidth=3,s.stroke())};h(250,a),h(236,r),h(214,o),h(206,r),s.save(),s.translate(l,l);for(let f=0;f<16;f++)s.rotate(Math.PI/8),s.fillStyle=c,sn(s,0,-92,0,110,24),s.fillStyle=a,sn(s,0,-96,0,100,19),s.fillStyle=o,sn(s,0,-100,0,82,5);s.restore(),h(100,o),h(90,a),h(74,r),s.save(),s.translate(l,l);for(let f=0;f<8;f++)s.rotate(Math.PI/4),s.fillStyle=o,sn(s,0,-10,0,58,13);s.restore();let u=ha(n,!1);return Rn.set(e,u),u}function Gm(){let t=new qr;t.moveTo(-.62/2,.82*.42),t.quadraticCurveTo(0,.82*.52,.62/2,.82*.42),t.bezierCurveTo(.62*.54,-.82*.02,.62*.36,-.82*.34,0,-.82*.5),t.bezierCurveTo(-.62*.36,-.82*.34,-.62*.54,-.82*.02,-.62/2,.82*.42);let[n,s]=la(384,512),r=384,a=512,o="#8e2226",c="#22335c",l="#d9ab45",h="#160b08";s.fillStyle=o,s.fillRect(0,0,r,a),s.fillStyle=c,s.fillRect(r/2,0,r/2,a/2),s.fillRect(0,a/2,r/2,a/2),s.fillStyle=l,ca(s,r*.28,a*.31,1.05),ca(s,r*.72,a*.31,1.05),ca(s,r*.36,a*.66,.8),ca(s,r*.64,a*.66,.8),s.strokeStyle=h,s.lineWidth=26,s.beginPath(),s.moveTo(r/2,0),s.lineTo(r/2,a),s.moveTo(0,a/2),s.lineTo(r,a/2),s.stroke(),s.strokeStyle=l,s.lineWidth=17,s.stroke();let u=ha(n,!1),f=new oo(t,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.02,bevelSegments:2,curveSegments:12}),d=f.attributes.uv,p=f.attributes.position;for(let v=0;v<d.count;v++)d.setXY(v,p.getX(v)/.62+.5,p.getY(v)/.82+.5);let _=new at,b=new Z(f,[Ie({map:u}),Ie({color:12159540})]);b.position.z=.03,_.add(b);let m=Ie({color:11450050}),y=Ie({color:3811870}),g=Ie({color:13146684});for(let v of[1,-1]){let S=new at,M=new Z(new Nt(.004,.028,.92,4),m);M.scale.z=.35,M.position.y=.3,S.add(M);let x=new Z(new yt(.2,.026,.03),g);x.position.y=-.17,S.add(x);let E=new Z(new Nt(.015,.017,.16,8),y);E.position.y=-.26,S.add(E);let w=new Z(new Hn(.027,8,6),g);w.position.y=-.35,S.add(w),S.rotation.z=v*2.3,S.position.set(-v*.02,0,.012+(v>0?.004:0)),_.add(S)}return _}function Mh(){if(Rn.has("fold"))return Rn.get("fold");let[i,e]=la(64,256);e.fillStyle="#d2d2d2",e.fillRect(0,0,64,256),e.fillStyle="#ffffff",e.fillRect(24,0,18,256),e.fillStyle="#8e8e8e",e.fillRect(0,0,12,256),e.fillRect(56,0,8,256),e.fillStyle="#4a4a4a",e.fillRect(0,0,5,256),e.fillRect(62,0,2,256);let t=ha(i);return Rn.set("fold",t),t}function Vm(i){let e="d"+i;if(Rn.has(e))return Rn.get(e);let t=256,n=512,[s,r]=la(t,n),a=Bm(i.length*31+parseInt(i.slice(1),16)%97),o=An(i,"#fff2d8",.24),c=An(i,"#120804",.44),l=An(i,"#0a0403",.86),h=An(i,"#fff2d8",.06);r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle=An(i,"#120804",.24),r.lineWidth=1.6;for(let p=0;p<9;p++){let _=4+a()*(t-8);r.beginPath(),r.moveTo(_,0),r.bezierCurveTo(_+6*(a()-.5),n*.3,_+10*(a()-.5),n*.7,_,n),r.stroke()}let u=(p,_,b,m)=>{let g=(v,S)=>{r.fillStyle=S,r.beginPath(),r.moveTo(...v[0]);for(let M of v.slice(1))r.lineTo(...M);r.fill()};r.fillStyle=l,r.fillRect(p-3.5,_-3.5,b+7,m+7),g([[p,_],[p+b,_],[p+b-13,_+13],[p+13,_+13]],c),g([[p,_],[p+13,_+13],[p+13,_+m-13],[p,_+m]],c),g([[p+b,_],[p+b,_+m],[p+b-13,_+m-13],[p+b-13,_+13]],o),g([[p,_+m],[p+b,_+m],[p+b-13,_+m-13],[p+13,_+m-13]],o),r.fillStyle=h,r.fillRect(p+13,_+13,b-26,m-26),r.strokeStyle=l,r.lineWidth=2.4,r.strokeRect(p+13,_+13,b-26,m-26)},f=88;for(let p of[26,t-26-f])u(p,26,f,74),u(p,126,f,176),u(p,344,f,134);let d=ha(s,!1);return Rn.set(e,d),d}var PM=[[.1,.27],[.4,.25],[.68,.25],[.96,.29],[1.28,.35],[1.66,.36]],Sh=.592,Wm=.262,wh=[7020583,8203042,2113583,3101248,2042954,3360363,10122024,11570238,4861730,6965808,3810360,13220760,9076848,2763312],IM=14201946,LM=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),qm=null,DM=()=>qm||(qm=Ie({vertexColors:!0,vid:!0,rim:.2})),ad=class{constructor(){this.p=[],this.n=[],this.c=[],this.id=[],this.i=[]}box(e,t,n,s,r,a,o,c,l=null,h=""){let u=new Be(o),f=new U,d=new U,p=(y,g,v,S)=>{let M=this.p.length/3;for(let[x,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.set(y[0]*S[0]+g[0]*x*S[1]+v[0]*E*S[2],y[1]*S[0]+g[1]*x*S[1]+v[1]*E*S[2],y[2]*S[0]+g[2]*x*S[1]+v[2]*E*S[2]),d.set(...y),l&&(f.applyMatrix4(l),d.transformDirection(l)),this.p.push(f.x+e,f.y+t,f.z+n),this.n.push(d.x,d.y,d.z),this.c.push(u.r,u.g,u.b),this.id.push(c);this.i.push(M,M+1,M+2,M,M+2,M+3)},_=s/2,b=r/2,m=a/2;h.includes("f")||p([0,0,1],[1,0,0],[0,1,0],[m,_,b]),h.includes("b")||p([0,0,-1],[-1,0,0],[0,1,0],[m,_,b]),h.includes("x")||(p([1,0,0],[0,0,-1],[0,1,0],[_,m,b]),p([-1,0,0],[0,0,1],[0,1,0],[_,m,b])),h.includes("t")||p([0,1,0],[1,0,0],[0,0,-1],[b,_,m]),h.includes("u")||p([0,-1,0],[1,0,0],[0,0,1],[b,_,m])}mesh(){let e=new _t;return e.setAttribute("position",new Ye(this.p,3)),e.setAttribute("normal",new Ye(this.n,3)),e.setAttribute("color",new Ye(this.c,3)),e.setAttribute("aId",new Ye(this.id,1)),e.setIndex(this.i),e.computeBoundingSphere(),new Z(e,DM())}};function Xm(i,e,t,n,s,r){let a=-Sh+e()*.03;for(;a<Sh-.02;){let o=e();if(o<.1){a+=.05+e()*.12;continue}if(o<.17&&a<Sh-.24){let p=2+Math.floor(e()*3),_=0;for(let b=0;b<p;b++){let m=.026+e()*.022,y=.17+e()*.05;if(i.box(a+.11,t+_+m/2,s*(Wm-r/2-.012),y,m,r-.02,wh[Math.floor(e()*wh.length)],sa(),null,"u"),_+=m,_>n-.06)break}a+=.24;continue}let c=e()<.42?3+Math.floor(e()*4):1,l=wh[Math.floor(e()*wh.length)],h=.024+e()*.026,u=Math.min(n-.02,.17+e()*(n-.17)),f=r*(.82+e()*.18),d=e()<.55;for(let p=0;p<c&&a+h<Sh;p++){let _=c===1&&e()<.12?e()<.5?.16:-.16:0,b=_?new et().makeRotationZ(_):null,m=sa(),y=u*(c>1?1:.94+e()*.06),g=s*(Wm-.012-f/2);i.box(a+h/2,t+y/2+(_?.004:0),g,h-.002,y,f,l,m,b,(s>0?"b":"f")+"u"),d&&!_&&i.box(a+h/2,t+y*.78,g+s*(f/2),h-.006,.014,.004,IM,m,null,(s>0?"b":"f")+"utx"),a+=h+(_?.03:.001)}}}function jm(i,e,t){let n=LM(e*7919+13),s=new ad;for(let[a,o]of PM){if(n()<.05)continue;let c=t?.2:.24;Xm(s,n,a+.006,o,1,c),t&&Xm(s,n,a+.006,o,-1,c)}let r=s.mesh();return r.name="books",i.add(r),r}var rd=null,Km=null;function Ym(i,e){if(!rd){let[n,s,r]=e.min,[a,o,c]=e.max,l=[],h=(u,f,d,p,_,b)=>{let m=new yt(p-u,_-f,b-d),y=m.attributes.uv;m.translate((u+p)/2,(f+_)/2,(d+b)/2);for(let g=0;g<y.count;g++)y.setXY(g,.05,.5);return l.push(m),m};h(n-.03,o-.02,r-.03,a+.03,o+.035,c+.03),h(n-.05,o+.035,r-.05,a+.05,o+.075,c+.05),h(n-.018,s,r-.018,a+.018,s+.09,c+.018);for(let u of[-1,1]){let f=u<0?n:a,d=h(Math.min(f,f+u*.01),s+.09,r-.002,Math.max(f,f+u*.01),o-.02,c+.002),p=d.attributes.uv,_=d.attributes.normal,b=d.attributes.position;for(let m=0;m<p.count;m++)Math.abs(_.getX(m))>.5&&p.setXY(m,(b.getZ(m)-r)/(c-r),(b.getY(m)-s-.09)/(o-s-.11)*2)}rd=mm(l),Km=Ie({map:yh("#6b452b","raised")})}let t=new Z(rd,Km);return t.name="case",i.add(t),t}var NM={value:new U(-.27,.17,-1).normalize()},FM={value:.075},kM={value:0},UM={value:0};var OM=`
varying vec3 vSky; uniform vec3 uMoon; uniform float uMoonR, uDrift, uBolt;
float sh1(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float sn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(sh1(i), sh1(i + vec3(1,0,0)), f.x), mix(sh1(i + vec3(0,1,0)), sh1(i + vec3(1,1,0)), f.x), f.y), mix(mix(sh1(i + vec3(0,0,1)), sh1(i + vec3(1,0,1)), f.x), mix(sh1(i + vec3(0,1,1)), sh1(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 nightSky(vec3 d){
  float el = asin(clamp(d.y, -1.0, 1.0)); vec2 h = normalize(d.xz + 1e-5); float ma = acos(clamp(dot(d, uMoon), -1.0, 1.0)), aa = fwidth(ma) + 1e-4;
  // 하늘: 네 단으로 끊은 남색
  float g = clamp(el / 0.85, 0.0, 1.0); g = floor(g * 5.0 + 0.5) / 5.0;
  vec3 c = mix(vec3(0.060, 0.120, 0.300), vec3(0.010, 0.018, 0.070), g);
  // 달무리
  c = mix(c, vec3(0.100, 0.175, 0.390), 1.0 - smoothstep(uMoonR * 3.4, uMoonR * 3.4 + aa, ma)); c = mix(c, vec3(0.170, 0.265, 0.500), 1.0 - smoothstep(uMoonR * 2.0, uMoonR * 2.0 + aa, ma));
  // 별
  { vec3 q = d * 62.0, i = floor(q); float r = sh1(i + 7.0); vec3 o = vec3(sh1(i), sh1(i + 3.0), sh1(i + 11.0)) * 0.6 + 0.2; c = mix(c, vec3(0.75, 0.82, 1.0), step(0.955, r) * step(length(fract(q) - o), 0.07 + 0.07 * sh1(i + 5.0)) * step(0.10, el)); }
  // 달과 얼룩
  { vec3 u = normalize(cross(vec3(0.0, 1.0, 0.0), uMoon)), v = cross(uMoon, u); vec2 m = vec2(dot(d, u), dot(d, v)) / uMoonR; float disc = 1.0 - smoothstep(uMoonR - aa, uMoonR + aa, ma);
    float sp = max(max(1.0 - smoothstep(0.20, 0.24, length(m - vec2(-0.30, 0.28))), 1.0 - smoothstep(0.13, 0.17, length(m - vec2(0.34, -0.20)))), max(1.0 - smoothstep(0.09, 0.13, length(m - vec2(0.12, 0.46))), 1.0 - smoothstep(0.15, 0.19, length(m - vec2(-0.12, -0.46)))));
    c = mix(c, mix(vec3(0.95, 0.90, 0.70), vec3(0.74, 0.70, 0.56), sp), disc); }
  // 구름 띠: 두 겹, 달 쪽은 밝게
  for (int k = 0; k < 2; k++) { float fk = float(k); vec3 q = vec3(h * (2.6 + fk * 1.3), el * (13.0 + fk * 5.0) + fk * 9.0); q.x += uDrift * (0.6 + fk * 0.5); float n = sn3(q) * 0.62 + sn3(q * 2.3 + 4.0) * 0.28 + sn3(q * 5.1 + 8.0) * 0.10; n -= 0.30 * smoothstep(0.35, 0.9, el) + 0.5 * smoothstep(0.06, 0.0, el);
    float w = fwidth(n) + 1e-4, on = smoothstep(0.60 - w, 0.60 + w, n), rim = on * (1.0 - smoothstep(0.645 - w, 0.645 + w, n)), nr = 1.0 - smoothstep(0.15, 0.7, ma);
    c = mix(c, mix(vec3(0.030, 0.050, 0.140), vec3(0.085, 0.130, 0.270), nr), on); c = mix(c, mix(vec3(0.075, 0.120, 0.280), vec3(0.420, 0.470, 0.560), nr), rim); }
  if (uBolt > 0.001) { vec3 q = vec3(h * 2.1, el * 7.0 + 3.0); c = mix(c, vec3(0.62, 0.70, 0.95), uBolt * (0.45 + 0.5 * step(0.5, sn3(q)))); } // 번개: 구름 뒤가 하얗게 켜진다
  // 먼 언덕과 나무: 새까만 실루엣
  float hill = 0.020 + 0.030 * sn3(vec3(h * 2.2, 3.0)); float tw = fwidth(el) + 1e-4; c = mix(c, vec3(0.018, 0.034, 0.085), 1.0 - smoothstep(hill - tw, hill + tw, el));
  for (int k = 0; k < 2; k++) { // 전나무 숲: 층층이 톱니 진 세모, 뒤엣것은 작고 흐리다
    float fk = float(k), a = atan(h.x, h.y) * (fk < 0.5 ? 17.0 : 11.0) + fk * 0.4, id = floor(a), f = fract(a) - 0.5, r = sh1(vec3(id, 2.0 + fk, 5.0)), th = (fk < 0.5 ? 0.045 + 0.055 * r : 0.075 + 0.125 * r) * step(fk < 0.5 ? 0.12 : 0.34, r), t = clamp((el + 0.03) / max(th, 0.001), 0.0, 1.0), lay = fract(t * (5.0 + 3.0 * sh1(vec3(id, 9.0, fk))));
    float w = 0.46 * (1.0 - t) * (0.55 + 0.45 * (1.0 - lay)) + 0.012 * step(t, 0.985); c = mix(c, fk < 0.5 ? vec3(0.014, 0.026, 0.070) : vec3(0.004, 0.008, 0.024), step(abs(f - 0.12 * (sh1(vec3(id, 4.0, fk)) - 0.5)), w) * step(t, 0.999) * step(0.001, th)); }
  // 땅
  c = mix(c, vec3(0.012, 0.022, 0.046), 1.0 - smoothstep(-0.03 - tw, -0.03 + tw, el));
  return c;
}
`,nr=null;function Jm(){return nr||(nr=new jt({color:16777215}),nr.userData.key="sky",nr.userData.inkId=um,nr.onBeforeCompile=i=>{i.uniforms.uMoon=NM,i.uniforms.uMoonR=FM,i.uniforms.uDrift=kM,i.uniforms.uBolt=UM,i.vertexShader=`varying vec3 vSky;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vSky = (modelMatrix * vec4(transformed, 1.0)).xyz - cameraPosition;`),i.fragmentShader=OM+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = nightSky(normalize(vSky));`)},ei(nr,"flat"))}var De=3.4,qn=3.1,ns=.2,ir=2.15,cd=1.1;var BM={x0:16.3,x1:17.9,zb:15.6,zt:10,n:20},zM={xb:16.6,xt:11.8,z0:.16,z1:1.42,n:17},kt={x0:11.8,x1:16.72,z1:1.5},Eh={z:10,x0:8.5,x1:16},od={z:16},Xn={library:{name:"서재",f:0,r:[0,0,8,8],floor:["@basket",.42,"#7a4a2c","#935c38"],paper:["ogee","#2c4a3a","#3f6550"],wains:["raised",1.3,"#5e3a26"],ceil:13617338,lit:!1},living:{name:"거실",f:0,r:[0,8,8,18],floor:["@herring",.36,"#8a5a36","#a06c42"],paper:["stripe","#33466b","#3d5380","#c9b27a"],wains:["raised",1,"#6b452c"],ceil:14209734,lit:!0},backhall:{name:"뒷복도",f:0,r:[8,0,18,6],floor:["@plank",.4,"#6e4630","#84563a"],paper:["trellis","#7d6a4e","#94805f","#5a4a34"],wains:["plank",1,"#5d4029"],ceil:13946304,lit:!1},foyerN:{name:"현관홀",f:0,r:[8,6,18,10],floor:["@checker",.85],paper:["damask","#6b2a30","#84393f"],wains:["raised",1,"#6b4328"],ceil:14209734,open:"s",lit:!0,group:"foyer"},foyer:{name:"현관홀",f:0,r:[8,10,18,18],floor:["@checker",.85],paper:["damask","#6b2a30","#84393f"],wains:["raised",1,"#6b4328"],ceil:14209734,open:"n",tall:!0,lit:!0,group:"foyer"},kitchen:{name:"주방",f:0,r:[18,0,26,8],floor:["@checker2",1.6],paper:["sprig","#cfc6a8","#9aa888","#b5604a"],wains:["@tile",1.35,16777215],ceil:14736591,lit:!1},dining:{name:"식당",f:0,r:[18,8,26,18],floor:["@plank",.4,"#5e3a2a","#724834"],paper:["damask","#34523f","#456853"],wains:["raised",1,"#5e3a26"],ceil:14209734,lit:!1},master:{name:"안방",f:1,r:[0,0,8,10],floor:["@plank",.4,"#7a5236","#906442"],paper:["damask","#4a3558","#5e4672"],wains:["raised",1,"#5e3c2a"],ceil:14078152,lit:!1},bed2:{name:"손님방",f:1,r:[0,10,8,18],floor:["@plank",.4,"#8a6a48","#a07c56"],paper:["stripe","#2f5560","#3a6672","#d8cfae"],wains:["raised",1,"#7a5638"],ceil:14078152,lit:!1},gallery:{name:"갤러리",f:1,r:[8,0,18,6],floor:["@herring",.36,"#6a4a34","#7e5a40"],paper:["trellis","#233a44","#31505f","#8a7a4a"],wains:["raised",.9,"#4f3524"],ceil:13684940,lit:!0},upperhall:{name:"2층 복도",f:1,r:[8,6,18,10],floor:["@herring",.36,"#7a5236","#906442"],paper:["damask","#6b2a30","#84393f"],wains:["raised",1,"#6b4328"],ceil:14209734,open:"s",lit:!0,group:"foyer"},bridge:{name:"난간 복도",f:1,r:[8,16,18,18],floor:["@herring",.36,"#7a5236","#906442"],paper:["damask","#6b2a30","#84393f"],wains:["raised",1,"#6b4328"],ceil:14209734,open:"n",bare:!0,lit:!0,group:"foyer"},study:{name:"집무실",f:1,r:[18,0,26,10],floor:["@basket",.42,"#6a3e28","#804c32"],paper:["ogee","#5a2426","#743539"],wains:["raised",1.2,"#52301e"],ceil:13617338,lit:!1},bath:{name:"욕실",f:1,r:[18,10,26,18],floor:["@checker3",1.9],paper:["scale","#8fb5aa","#79a398"],wains:["@tile",1.5,15267056],ceil:15001828,lit:!1}},ld=[{id:"d_fl",f:0,ax:"x",at:8,c:14,a:"living",b:"foyer",open:!0},{id:"d_fd",f:0,ax:"x",at:18,c:16.8,a:"foyer",b:"dining",open:!0},{id:"d_fb",f:0,ax:"z",at:6,c:13,a:"backhall",b:"foyerN",open:!1},{id:"d_bl",f:0,ax:"x",at:8,c:3,a:"library",b:"backhall",open:!0},{id:"d_bk",f:0,ax:"x",at:18,c:3,a:"backhall",b:"kitchen",open:!1},{id:"d_ll",f:0,ax:"z",at:8,c:4,a:"library",b:"living",open:!1},{id:"d_kd",f:0,ax:"z",at:8,c:22,a:"kitchen",b:"dining",open:!0},{id:"d_front",f:0,ax:"z",at:18,c:13,a:"foyer",b:null,w:1.7,ext:!0,open:!1},{id:"d_back",f:0,ax:"x",at:26,c:4,a:"kitchen",b:null,ext:!0,open:!1},{id:"d_um",f:1,ax:"x",at:8,c:8,a:"master",b:"upperhall",open:!1},{id:"d_us",f:1,ax:"x",at:18,c:8,a:"upperhall",b:"study",open:!0},{id:"d_ug",f:1,ax:"z",at:6,c:13,a:"gallery",b:"upperhall",open:!0},{id:"d_mb",f:1,ax:"z",at:10,c:4,a:"master",b:"bed2",open:!0},{id:"d_sb",f:1,ax:"z",at:10,c:22,a:"study",b:"bath",open:!1},{id:"d_bg",f:1,ax:"x",at:8,c:17,a:"bed2",b:"bridge",open:!0},{id:"d_gb",f:1,ax:"x",at:18,c:17,a:"bridge",b:"bath",open:!1},{id:"d_gm",f:1,ax:"x",at:8,c:4.8,a:"master",b:"gallery",open:!1},{id:"d_gs",f:1,ax:"x",at:18,c:4.8,a:"gallery",b:"study",open:!1}],$m=[{f:0,ax:"z",at:0,c:2.5,room:"library"},{f:0,ax:"z",at:0,c:5.5,room:"library",curtain:"hide"},{f:0,ax:"x",at:0,c:4,room:"library",curtain:"hide"},{f:0,ax:"x",at:0,c:10.6,room:"living"},{f:0,ax:"x",at:0,c:15.4,room:"living",curtain:"hide",entry:!0},{f:0,ax:"z",at:18,c:4,room:"living"},{f:0,ax:"z",at:0,c:10.4,room:"backhall",curtain:"hide"},{f:0,ax:"z",at:18,c:10,room:"foyer",w:.9,curtain:"hide"},{f:0,ax:"z",at:18,c:16,room:"foyer",w:.9,curtain:"hide"},{f:0,ax:"z",at:18,c:13,room:"foyer",w:3.2,sill:3.7,top:5.9},{f:0,ax:"z",at:0,c:22,room:"kitchen",curtain:"hide"},{f:0,ax:"z",at:18,c:22,room:"dining",curtain:"hide"},{f:0,ax:"x",at:26,c:11,room:"dining"},{f:0,ax:"x",at:26,c:15,room:"dining",curtain:"hide"},{f:1,ax:"z",at:0,c:2.2,room:"master"},{f:1,ax:"z",at:0,c:5.8,room:"master"},{f:1,ax:"x",at:0,c:5.5,room:"master",curtain:"hide"},{f:1,ax:"x",at:0,c:14,room:"bed2"},{f:1,ax:"z",at:18,c:4,room:"bed2",curtain:"hide"},{f:1,ax:"z",at:0,c:11,room:"gallery"},{f:1,ax:"z",at:0,c:15,room:"gallery"},{f:1,ax:"z",at:0,c:22,room:"study",curtain:"hide"},{f:1,ax:"x",at:26,c:5,room:"study"},{f:1,ax:"x",at:26,c:14,room:"bath"},{f:1,ax:"z",at:18,c:22,room:"bath",curtain:"hide"}],Qm=[["living","sofa_03",4.5,13,-90],["living","gothic_coffee_table",2.55,13,0,{s:.8}],["living","tea_set_01",2.55,13,30,{y:.45,s:.8,loot:"은 찻잔 세트"}],["living","ArmChair_01",2.3,10.95,25],["living","ArmChair_01",2.3,15.05,155],["living","vintage_grandfather_clock_01",6.7,8.42,0],["living","GothicCommode_01",6.2,17.55,180],["living","marble_bust_01",6.45,17.55,180,{y:1.21,loot:"대리석 흉상"}],["living","ceramic_vase_01",5.8,17.5,0,{y:1.21,dyn:1}],["living","potted_plant_01",.62,17.35,0],["living","chinese_screen_panels",6.85,9.6,-60,{hide:"screen"}],["living","side_table_tall_01",1.35,10.2,0],["living","vintage_oil_lamp",1.35,10.2,0,{y:.76,s:.5,lamp:[16760944,9,6,.3]}],["living","mantel_clock_01",.5,13,90,{y:1.3,loot:"벽난로 시계"}],["living","ceramic_vase_04",.5,12.4,0,{y:1.3,dyn:1}],["living","brass_vase_02",.5,13.62,0,{y:1.3,s:.6,dyn:1}],["living","Chandelier_03",3.6,13,0,{ceil:.2,s:.85,lamp:[16770240,26,11,-.7]}],["living","hanging_picture_frame_02",7.87,11.4,-90,{y:1.75,s:1.5,loot:"풍경화",wall:1}],["living","Ottoman_01",5.9,15.4,20],["library","wooden_bookshelf_worn",.42,1,90],["library","wooden_bookshelf_worn",.42,2.38,90],["library","wooden_bookshelf_worn",.42,5.7,90],["library","wooden_bookshelf_worn",.42,7.08,90],["library","vintage_cabinet_01",7.52,6.1,-90,{s:.9}],["library","WoodenTable_03",4,2.5,0],["library","GreenChair_01",4,1.75,0],["library","desk_lamp_arm_01",4.45,2.45,-150,{y:.83,s:.7,lamp:[16767392,8,5,.35]}],["library","book_encyclopedia_set_01",3.6,2.45,10,{y:.83,dyn:1}],["library","horse_statue_01",4.05,2.6,30,{y:.83,s:1.4,loot:"청동 말 조각"}],["library","chinese_armchair",6.5,1.25,-140,{s:.8}],["library","side_table_01",5.75,.75,0],["library","chess_set",5.75,.75,20,{y:.55,s:.85,loot:"상아 체스 세트"}],["library","treasure_chest",1.7,7.45,180,{s:.85,loot:"금화 궤짝",heavy:1}],["library","lantern_chandelier_01",4,4.4,0,{ceil:.35,s:1.2,lamp:[16768180,22,10,-.6]}],["library","potted_plant_02",7.3,7.3,0,{s:.9}],["backhall","ClassicConsole_01",10.3,5.53,180],["backhall","antique_ceramic_vase_01",10.3,5.55,0,{y:.95,loot:"청화 백자"}],["backhall","standing_picture_frame_01",10.85,5.55,200,{y:.95,s:1.3,dyn:1}],["backhall","drawer_cabinet",9,.42,0],["backhall","chinese_cabinet",15.4,5.56,180,{s:.92,hide:"wardrobe"}],["backhall","lantern_chandelier_01",13,3,0,{ceil:.3,lamp:[16768180,18,9,-.6]}],["backhall","wall_clock",10.3,5.86,180,{y:2.05,wall:1}],["backhall","potted_plant_01",17.3,5.3,0,{s:.9}],["foyerN","chinese_console_table",10.2,6.3,0],["foyerN","brass_vase_01",10.2,6.3,0,{y:.66,s:.7,loot:"황동 화병"}],["foyerN","GothicCabinet_01",15.6,6.72,0,{hide:"wardrobe"}],["foyerN","ornate_mirror_01",10.2,6.13,0,{y:1.75,s:1.5,wall:1}],["foyer","round_wooden_table_01",12.3,14,0,{s:.9}],["foyer","potted_plant_02",12.3,14,0,{y:.9,s:.75}],["foyer","Chandelier_01",12.3,14,0,{ceil:1.6,s:2.6,lamp:[16771276,60,17,-1.6]}],["foyer","vintage_grandfather_clock_01",8.45,11.2,90],["foyer","sofa_02",8.62,16.6,90,{s:.9}],["foyer","marble_bust_01",11.1,17.5,180,{y:1.1,s:1.2,loot:"시조의 흉상"}],["foyer","lion_head",14.9,17.5,180,{y:1.1,s:1.1}],["foyer","fancy_picture_frame_02",8.14,12.45,90,{y:1.9,s:1.5,loot:"선대의 초상",wall:1}],["dining","dining_table",22,13,90,{hide:"table"}],["dining","dining_chair_02",20.95,12.2,90],["dining","dining_chair_02",20.95,13,90],["dining","dining_chair_02",20.95,13.8,90],["dining","dining_chair_02",23.05,12.2,-90],["dining","dining_chair_02",23.05,13,-90],["dining","dining_chair_02",23.05,13.8,-90],["dining","brass_candleholders",22,13,90,{y:.88,s:.7,loot:"황동 촛대"}],["dining","brass_goblets",22.1,12.1,40,{y:.88,loot:"황금 잔"}],["dining","wine_bottles_01",21.9,14,80,{y:.88,dyn:1}],["dining","modern_wooden_cabinet",18.42,11.6,90],["dining","jug_01",18.45,11,60,{y:.68,dyn:1}],["dining","ceramic_vase_02",18.45,12.2,0,{y:.68,dyn:1}],["dining","GothicCommode_01",19.6,8.42,0],["dining","mantel_clock_01",19.6,8.42,0,{y:1.21,s:1.2,loot:"황금 탁상시계"}],["dining","Chandelier_03",22,13,0,{ceil:.2,s:.88,lamp:[16770240,26,11,-.7]}],["dining","potted_plant_02",25.3,17.3,0],["dining","hanging_picture_frame_01",18.14,14.3,90,{y:1.8,s:1.3,loot:"정물화",wall:1}],["kitchen","painted_wooden_cabinet",19.3,.45,0],["kitchen","painted_wooden_cabinet",20.55,.45,0],["kitchen","electric_stove",23.5,.45,0],["kitchen","brass_pot_01",23.4,.35,0,{y:.87,dyn:1}],["kitchen","brass_pan_01",23.65,.55,40,{y:.87,dyn:1}],["kitchen","vintage_electric_kettle",20.5,.45,0,{y:1.18,dyn:1}],["kitchen","pot_enamel_01",19.3,.45,0,{y:1.18,dyn:1}],["kitchen","scandinavian_masonry_heater",25.2,.85,0,{s:.9}],["kitchen","WoodenTable_01",21.6,4.3,0,{sy:1.5}],["kitchen","wooden_cutting_board",21.3,4.3,10,{y:.83,dyn:1}],["kitchen","food_apple_01",21.9,4.2,0,{y:.83,dyn:1}],["kitchen","food_apple_01",22.05,4.35,50,{y:.83,dyn:1}],["kitchen","wooden_bowl_01",21,4.4,0,{y:.83,dyn:1}],["kitchen","jug_01",22.2,4.3,120,{y:.83,dyn:1}],["kitchen","painted_wooden_chair_01",21.2,5,180],["kitchen","painted_wooden_chair_01",22,3.6,0],["kitchen","drawer_cabinet",19.5,7.6,180],["kitchen","Barrel_01",25.3,6.9,0],["kitchen","wooden_crate_02",23.7,7.38,90,{s:1.5,hide:"crate"}],["kitchen","wine_barrel_01",25.2,5.9,90,{s:.9}],["kitchen","lantern_chandelier_01",21.6,4.3,0,{ceil:.3,lamp:[16769212,20,10,-.6]}],["master","GothicBed_01",4,1.42,0,{s:1.25,hide:"bed"}],["master","ClassicNightstand_01",2.45,.4,0],["master","ClassicNightstand_01",5.55,.4,0],["master","vintage_oil_lamp",2.45,.4,0,{y:.7,s:.45,lamp:[16760944,8,6,.28]}],["master","ceramic_vase_03",5.55,.4,0,{y:.7,dyn:1}],["master","GothicCabinet_01",6.3,9.32,180,{hide:"wardrobe"}],["master","vintage_wooden_drawer_01",.66,8.2,90,{s:.8}],["master","treasure_chest",.6,8.2,90,{y:.87,s:.42,loot:"보석함"}],["master","ornate_mirror_01",.13,8.2,90,{y:1.75,s:1.4,wall:1}],["master","Ottoman_01",4,3.45,0],["master","Rockingchair_01",1.3,3.6,60],["master","chinese_chandelier",4,5.2,0,{ceil:.3,lamp:[16768184,22,10,-.6]}],["master","fancy_picture_frame_02",7.87,3.5,-90,{y:1.8,s:1.4,loot:"부인의 초상",wall:1}],["bed2","GothicBed_01",6.85,14,-90,{hide:"bed"}],["bed2","ClassicNightstand_01",7.62,12.75,-90],["bed2","Lantern_01",7.62,12.75,0,{y:.7,s:1.2,lamp:[16760944,7,5,.2]}],["bed2","chinese_cabinet",1.3,10.44,0,{s:.92,hide:"wardrobe"}],["bed2","vintage_day_bed",.56,14,90],["bed2","vintage_suitcase",1.1,17,110,{s:.6}],["bed2","painted_wooden_cabinet",.45,11.9,90],["bed2","ceramic_vase_02",.45,11.9,0,{y:1.18,loot:"청자 병"}],["bed2","lantern_chandelier_01",4,14,0,{ceil:.3,lamp:[16768180,18,9,-.6]}],["gallery","gothic_statue",13,3,0,{s:.8}],["gallery","Ottoman_01",10.6,3,90],["gallery","Ottoman_01",15.4,3,90],["gallery","wooden_crate_02",17.3,2.1,0,{s:1.5,hide:"crate"}],["gallery","antique_katana_01",9,.42,0,{y:1,loot:"명검"}],["gallery","brass_vase_01",10.1,.5,0,{y:1,s:.7,loot:"황동 향로"}],["gallery","antique_ceramic_vase_01",17.4,.5,0,{y:1,loot:"백자 항아리"}],["gallery","chinese_chandelier",13,3,0,{ceil:.25,lamp:[16773328,26,11,-.6]}],["upperhall","ClassicConsole_01",10.2,6.42,0],["upperhall","ceramic_vase_04",10.5,6.4,0,{y:.95,dyn:1}],["upperhall","concrete_cat_statue",9.9,6.4,30,{y:.95,s:1.2,loot:"고양이 석상"}],["upperhall","side_table_tall_01",15.3,6.38,0],["upperhall","potted_plant_04",15.3,6.38,0,{y:.76,s:1.5,dyn:1}],["study","WoodenTable_03",22,3.2,0,{s:1.15}],["study","GreenChair_01",22,2.4,0],["study","desk_lamp_arm_01",22.5,3.1,-150,{y:.95,s:.7,lamp:[16767392,8,5,.35]}],["study","Television_01",21.5,3.15,10,{y:.95,s:.7}],["study","wooden_bookshelf_worn",18.42,1,90],["study","wooden_bookshelf_worn",18.42,2.38,90],["study","metal_tool_chest",25.4,.6,-90,{s:1.2,loot:"금고",heavy:1}],["study","Sofa_01",25.45,5,-90],["study","CoffeeTable_01",24.1,5,90,{s:.75}],["study","brass_goblets",24.1,5,0,{y:.39,loot:"은 술잔"}],["study","chinese_tea_table",20.3,9.2,0],["study","chinese_armchair",19.1,8.9,70,{s:.8}],["study","dartboard",18.13,6.36,90,{y:1.75,s:.9,wall:1}],["study","Chandelier_03",22,5,0,{ceil:.2,s:.85,lamp:[16770240,24,11,-.7]}],["bath","GothicCabinet_01",20.4,17.3,180,{hide:"wardrobe"}],["bath","painted_wooden_cabinet",18.45,13.2,90],["bath","ornate_mirror_01",18.13,13.2,90,{y:1.8,s:1.4,wall:1}],["bath","jug_01",18.45,13,30,{y:1.18,dyn:1}],["bath","side_table_tall_01",23.4,11,0],["bath","potted_plant_04",23.4,11,0,{y:.76,s:1.6,dyn:1}],["bath","painted_wooden_chair_01",22.6,16.6,200],["bath","wicker_basket_01",24,17.2,0,{s:1.6}],["bath","lantern_chandelier_01",22,14,0,{ceil:.3,lamp:[15266047,20,10,-.6]}],["library","wooden_bookshelf_worn",2.6,4.9,0],["library","wooden_bookshelf_worn",5.2,6.6,90],["living","chinese_screen_panels",4.6,10.2,0],["dining","chinese_screen_panels",19.7,15.4,90,{hide:"screen"}],["backhall","chinese_screen_panels",13.6,4.4,0,{hide:"screen"}],["upperhall","chinese_screen_panels",11.4,7.6,90,{hide:"screen"}],["master","chinese_screen_panels",3.2,7.4,0],["study","chinese_screen_panels",20.4,6.3,0,{hide:"screen"}]],HM=[["living",3.2,13,4.2,3.4,90,"medal","#6a2327","#d9b36a","#22283f"],["library",4,4.6,3.4,2.6,0,"diamond","#253a5a","#c9a76a","#7a2b2b"],["backhall",13,3,7,1.3,0,"diamond","#6a2327","#d9b36a","#2a2f4a"],["foyer",12.3,14,3.6,3.6,0,"medal","#27304f","#d9b36a","#7a2b2b"],["dining",22,13,4.6,3.6,0,"diamond","#5a2a2a","#c9a76a","#243828"],["master",4,4.9,4.2,3,90,"medal","#4a2a50","#d9b36a","#22283f"],["bed2",4,14,2.6,3,0,"diamond","#1f4650","#d8cfae","#7a3b2e"],["upperhall",12.5,8,8,1.4,0,"diamond","#6a2327","#d9b36a","#2a2f4a"],["study",22,5,3.6,3,0,"medal","#5a2020","#c9a76a","#1f2a3a"]],GM=[["gallery","x",8.1,1.3,1,.75,1,"달밤의 범선"],["gallery","x",8.1,2.9,.8,1.05,5,"검은 옷의 신사"],["gallery","x",17.9,1.3,1,.75,4,null],["gallery","x",17.9,2.9,.8,1.05,9,"붉은 방의 여인"],["gallery","z",5.9,10.2,1.1,.8,7,null],["gallery","z",5.9,15.8,1.1,.8,8,null],["upperhall","z",6.1,10.2,1.2,.8,11,null],["dining","z",8.1,24.2,1.2,.85,12,null],["backhall","z",5.9,8.95,.9,.7,6,null],["study","x",25.9,8.2,.8,1.05,13,null],["bed2","x",7.9,11.4,1,.75,14,null],["library","z",7.9,6.2,1,.75,15,null],["master","z",9.9,1.6,1,.75,16,null],["kitchen","x",18.1,7,.7,.55,18,null],["living","z",8.1,1.6,1,.75,19,null]],xt=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[]}quad(e,t,n,s,r,a){let o=this.p.length/3;this.p.push(...e,...t,...n,...s);for(let c=0;c<4;c++)this.n.push(...r);this.u.push(...a[0],...a[1],...a[2],...a[3]),this.i.push(o,o+1,o+2,o,o+2,o+3)}wall(e,t,n,s,r,a,o,c=1){if(s-n<1e-4||a-r<1e-4)return;let l=[[n*c,r*c],[s*c,r*c],[s*c,a*c],[n*c,a*c]];e==="x"?o>0?this.quad([t,r,s],[t,r,n],[t,a,n],[t,a,s],[1,0,0],[l[1],l[0],l[3],l[2]]):this.quad([t,r,n],[t,r,s],[t,a,s],[t,a,n],[-1,0,0],l):o>0?this.quad([n,r,t],[s,r,t],[s,a,t],[n,a,t],[0,0,1],l):this.quad([s,r,t],[n,r,t],[n,a,t],[s,a,t],[0,0,-1],[l[1],l[0],l[3],l[2]])}horiz(e,t,n,s,r,a,o=1){let c=[[e*o,t*o],[n*o,t*o],[n*o,s*o],[e*o,s*o]];a?this.quad([e,r,s],[n,r,s],[n,r,t],[e,r,t],[0,1,0],[c[3],c[2],c[1],c[0]]):this.quad([e,r,t],[n,r,t],[n,r,s],[e,r,s],[0,-1,0],c)}box(e,t,n,s,r,a,o=1){this.wall("x",s,n,a,t,r,1,o),this.wall("x",e,n,a,t,r,-1,o),this.wall("z",a,e,s,t,r,1,o),this.wall("z",n,e,s,t,r,-1,o),this.horiz(e,n,s,a,r,!0,o),this.horiz(e,n,s,a,t,!1,o)}obox(e,t,n,s,r,a,o=0,c=1){let l=this.p.length/3;this.box(-s/2,-r/2,-a/2,s/2,r/2,a/2,c);let h=Math.cos(o),u=Math.sin(o);for(let f=l;f<this.p.length/3;f++){let d=this.p[f*3],p=this.p[f*3+2],_=this.n[f*3],b=this.n[f*3+2];this.p[f*3]=e+d*h+p*u,this.p[f*3+2]=n-d*u+p*h,this.p[f*3+1]+=t,this.n[f*3]=_*h+b*u,this.n[f*3+2]=-_*u+b*h}}get empty(){return this.i.length===0}build(){let e=new _t;return e.setAttribute("position",new Ye(this.p,3)),e.setAttribute("normal",new Ye(this.n,3)),e.setAttribute("uv",new Ye(this.u,2)),e.setIndex(this.i),e.computeBoundingSphere(),e.computeBoundingBox(),e}};var ni=i=>i*Math.PI/180;function VM(i,e,t,n){let s=4*(i+e),r=220,a=8,o=[],c=[],l=[];for(let u=0;u<=r;u++){let f=u/r*s,d,p,_=0,b=0;f<2*i?(d=-i+f,p=e,b=1):(f-=2*i)<2*e?(d=i,p=e-f,_=1):(f-=2*e)<2*i?(d=i-f,p=-e,b=-1):(f-=2*i,d=-i,p=-e+f,_=-1);let m=Math.sin(u/r*s*21)*.6+Math.sin(u/r*s*8.3+1)*.4,y=b?d*b:-p*_*1,g=n?Math.exp(-((y-(b?.25:.1))**2)/(b?.055:.03))*(b?1:.8):0,v=n?Math.exp(-((y-(b?.62:-.3))**2)/.02):0;for(let S=0;S<=a;S++){let M=S/a,x=t+(.1+.3*g+.09*v+.012*m-t)*M,E=.022*m*M+.035*M+g*(.13*Math.sin(M*2.4)+.05*Math.sin(M*13+d*20)*M)+v*.05*M;o.push(d+_*E+(g?Math.sin(M*5)*.04*g:0),x,p+b*E+(g&&_?Math.sin(M*5)*.04*g:0)),c.push(u/r*s*2.2,1-M)}}for(let u=0;u<r;u++)for(let f=0;f<a;f++){let d=u*(a+1)+f,p=d+a+1;l.push(d,d+1,p,p,d+1,p+1)}let h=new _t;return h.setAttribute("position",new Ye(o,3)),h.setAttribute("uv",new Ye(c,2)),h.setIndex(l),h.computeVertexNormals(),h.computeBoundingSphere(),h}function Zm(i,e,t){let[n,s,r,a]=i.r,o=[],c=(l,h,u)=>e==="w"?l==="x"&&h===n&&u>s&&u<a:e==="e"?l==="x"&&h===r&&u>s&&u<a:e==="n"?l==="z"&&h===s&&u>n&&u<r:l==="z"&&h===a&&u>n&&u<r;for(let l of ld)if(l.f===t&&c(l.ax,l.at,l.c)){let h=l.w||cd;o.push({a:l.c-h/2,b:l.c+h/2,y0:0,y1:ir})}for(let l of $m)if(l.f===t&&c(l.ax,l.at,l.c)){let h=l.w||1.2;o.push({a:l.c-h/2,b:l.c+h/2,y0:l.sill??.85,y1:l.top??2.45})}return o.sort((l,h)=>l.a-h.a)}function Ho(i,e,t,n,s,r){let a=[i,e];for(let o of s)o.a>i&&o.a<e&&a.push(o.a),o.b>i&&o.b<e&&a.push(o.b);a.sort((o,c)=>o-c);for(let o=0;o<a.length-1;o++){let c=a[o],l=a[o+1],h=(c+l)/2;if(l-c<1e-4)continue;let u=t;for(let f of s.filter(d=>h>d.a&&h<d.b).sort((d,p)=>d.y0-p.y0))if(f.y0>u&&r(c,l,u,Math.min(n,f.y0)),u=Math.max(u,f.y1),u>=n)break;u<n&&r(c,l,u,n)}}function eg(){let i=new at;i.name="manor";let e=new at;e.name="shared",i.add(e);let t={colliders:[],furn:[],hides:[],loot:[],lamps:[],doors:[],windows:[],switches:[],dyn:[],rooms:{},entries:[],root:i,shared:e,blockers:[],chands:[],cleats:[],gimmicks:[],portals:[],vlinks:[],kits:[]},n=Ie({color:5913126}),s=Ie({color:8016438}),r=Ie({color:14274232}),a=Ie({color:13672512}),o=g=>Ie({color:g,band:.3}),c=(g,v,S,M,x,E,w)=>t.colliders.push({c:[(g+M)/2,(v+x)/2,(S+E)/2],h:[(M-g)/2,(x-v)/2,(E-S)/2],rot:0,tag:w});for(let g in Xn){let v=Xn[g],[S,M,x,E]=v.r,w=v.f*De,T=v.tall?De+qn:qn,A=new at;A.name="room_"+g,i.add(A);let P={id:g,group:A,lit:!!v.lit,lamps:[],center:[(S+x)/2,w,(M+E)/2],spec:v};t.rooms[g]=P;let C=new xt,D=new xt,F=new xt,L=new xt,k=new xt,z=v.wains[0]==="@tile",V=v.wains[1],G=z?1.25:1,j=zm(v.paper[0],v.paper[1],v.paper[2],v.paper[3]),Q=1/j.userData.per;for(let ce of["n","s","w","e"]){if(v.open===ce||v.bare)continue;let Y=ce==="w"||ce==="e"?"x":"z",te=ce==="w"?S+ns/2:ce==="e"?x-ns/2:ce==="n"?M+ns/2:E-ns/2,$=ce==="w"||ce==="n"?1:-1,pe=Y==="x"?M:S,he=Y==="x"?E:x,ze=Zm(v,ce,v.f);if(v.tall&&Y==="x")for(let Fe of Zm(Xn.bridge,ce,1))ze.push({...Fe,y0:Fe.y0+De,y1:Fe.y1+De});let Le=ze.map(Fe=>({...Fe}));{let Fe=(he-pe)/Math.max(1,Math.round((he-pe)/.78));Ho(pe,he,0,V,Le,(B,mt,We,je)=>{let ue=D.p.length/3;if(D.wall(Y,te,B,mt,w+We,w+je,$,G),!z)for(let $e=ue;$e<D.p.length/3;$e++)D.u[$e*2]=((Y==="x"?D.p[$e*3+2]:D.p[$e*3])-pe)/Fe,D.u[$e*2+1]=(D.p[$e*3+1]-w)/V})}Ho(pe,he,V,T,Le,(Fe,B,mt,We)=>C.wall(Y,te,Fe,B,w+mt,w+We,$,Q));let nt=(Fe,B,mt)=>Ho(pe,he,Fe,B,Le.filter(We=>We.y0<B&&We.y1>Fe),(We,je,ue,$e)=>{if($e-ue<(B-Fe)*.99)return;let Ne=te,Xe=te+$*mt,N=Math.min(Ne,Xe),R=Math.max(Ne,Xe);Y==="x"?F.box(N,w+ue,We,R,w+$e,je,1):F.box(We,w+ue,N,je,w+$e,R,1)}),st=(Fe,B,mt,We)=>Ho(pe,he,Fe,B,Le.filter(je=>je.y0<B&&je.y1>Fe),(je,ue)=>{let $e=te+$*mt,Ne=te+$*We,Xe=Math.hypot(B-Fe,We-mt),N=-(We-mt)/Xe,R=$*(B-Fe)/Xe,W=w+Fe,oe=w+B,ae=[[0,0],[1,0],[1,1],[0,1]];Y==="x"?$>0?F.quad([$e,W,ue],[$e,W,je],[Ne,oe,je],[Ne,oe,ue],[R,N,0],ae):F.quad([$e,W,je],[$e,W,ue],[Ne,oe,ue],[Ne,oe,je],[R,N,0],ae):$>0?F.quad([je,W,$e],[ue,W,$e],[ue,oe,Ne],[je,oe,Ne],[0,N,R],ae):F.quad([ue,W,$e],[je,W,$e],[je,oe,Ne],[ue,oe,Ne],[0,N,R],ae)});nt(0,.13,.03),nt(V,V+.07,.035),st(T-.17,T,.025,.12),z||nt(T-.42,T-.385,.02),Ho(pe,he,0,T,Le,(Fe,B,mt,We)=>{let je=ns/2,ue=$>0?te-je:te,$e=$>0?te:te+je;Y==="x"?c(ue,w+mt,Fe,$e,w+We,B,"wall"):c(Fe,w+mt,ue,B,w+We,$e,"wall")})}let ge=[[S,M,x,E]],K=[[S,M,kt.x0,kt.z1],[kt.x1,M,x,kt.z1],[S,kt.z1,x,E]],me=g==="gallery"?K:ge,se=v.bare?[]:g==="backhall"?K:ge;for(let ce of me)L.horiz(ce[0],ce[1],ce[2],ce[3],w,!0,v.floor[1]);for(let ce of se)k.horiz(ce[0],ce[1],ce[2],ce[3],w+T,!1,.4);let be;v.floor[0]==="@checker"?be=_h("#e6e0d0","#2a2a33"):v.floor[0]==="@checker2"?be=_h("#e8e2cc","#7a8c9a","#55606a"):v.floor[0]==="@checker3"?be=_h("#f0f4f2","#3b6a66","#2a4a48"):v.floor[0][0]==="@"?be=Om(v.floor[0].slice(1),v.floor[2],v.floor[3]):be=Dm(v.floor[0]);let re=Ie({color:16777215,map:be,shade:g}),xe=Ie({color:16777215,map:j}),ht=v.wains[0]==="@tile"?Ie({color:v.wains[2],map:Fm("tile","#8aa0a4","#e9eee8")}):Ie({color:16777215,map:yh(v.wains[2],v.wains[0])}),Te=o(v.ceil),Ve=(ce,Y,te)=>{if(ce.empty)return;let $=new Z(ce.build(),Y);return $.name=te,A.add($),$};Ve(C,xe,"wall"),Ve(D,ht,"wains"),Ve(F,v.wains[0]==="@tile"?r:n,"trim"),Ve(L,re,"floor"),Ve(k,Te,"ceil"),P.mats=[xe,ht,re,Te];for(let ce of me)c(ce[0],w-.3,ce[1],ce[2],w,ce[3],"floor");for(let ce of se)c(ce[0],w+T,ce[1],ce[2],w+T+.2,ce[3],"ceil")}{let g=new xt,v=De,S=10;g.box(8.1,De-.3,S-.06,16.3,De,S+.06,1),g.box(8.1,v+.92,S-.05,16.3,v+1,S+.05,1),g.box(8.1,v+.04,S-.035,16.3,v+.1,S+.035,1);for(let x=8.22;x<16.25;x+=.16)g.box(x-.018,v+.1,S-.018,x+.018,v+.92,S+.018,1);for(let x of[8.16,12.2,16.24])g.box(x-.06,v,S-.06,x+.06,v+1.12,S+.06,1);let M=new Z(g.build(),n);t.rooms.upperhall.group.add(M),c(8.1,v,S-.06,16.3,v+1.05,S+.06,"rail"),t.colliders.at(-1).seen=[M],t.blockers.push({f:1,x0:8,z0:9.8,x1:16.3,z1:10.2})}{let g=new xt,v=new xt,S=De,M=od.z,x=8.1,E=17.9;g.box(x,De-.3,M-.06,E,De,M+.06,1),v.horiz(x,M,E,17.9,De-.3,!1,.4),g.box(x,S+.92,M-.05,E,S+1,M+.05,1),g.box(x,S+.04,M-.035,E,S+.1,M+.035,1);for(let T=8.22;T<E-.05;T+=.16)g.box(T-.018,S+.1,M-.018,T+.018,S+.92,M+.018,1);for(let T of[8.16,11.4,14.6,17.84])g.box(T-.06,S,M-.06,T+.06,S+1.12,M+.06,1);for(let T of[8.2,17.8])for(let[A,P]of[[16.3,.22],[17.3,.22]])g.box(T-.1,De-.62,A-.05,T+.1,De-.3,A+P,1);let w=new Z(g.build(),n);t.rooms.bridge.group.add(w),t.rooms.bridge.group.add(new Z(v.build(),o(14209734))),c(x,S,M-.06,E,S+1.05,M+.06,"rail"),t.colliders.at(-1).seen=[w],t.blockers.push({f:1,x0:8,z0:M-.2,x1:18,z1:M+.2})}{let g=BM,v=new xt,S=new xt,M=De/g.n,x=(g.zb-g.zt)/g.n;for(let G=0;G<g.n;G++){let j=g.zb-G*x,Q=j-x,ge=(G+1)*M;v.box(g.x0,ge-.05,Q-.02,g.x1,ge,j+.03,1),S.box(g.x0+.02,ge-M,Q,g.x1,ge-.05,Q+.03,1)}let E=g.x0,w=10.95,T=11.85,A=1.75,P=G=>(g.zb-G)/(g.zb-g.zt)*De-.12,C=[[g.zb,T],[T,w],[w,g.zt]];for(let[G,j]of C){let Q=G===T,ge=6;for(let K=0;K<ge;K++){let me=G+(j-G)*K/ge,se=G+(j-G)*(K+1)/ge,be=Math.max(0,P(me)),re=Math.max(0,P(se)),xe=Q?A:0;Math.min(be,re)<=xe||S.quad([E,xe,se],[E,xe,me],[E,be,me],[E,re,se],[-1,0,0],[[se,xe],[me,xe],[me,be],[se,re]])}}let D=Math.hypot(g.zb-g.zt,De),F=Math.atan2(De,g.zb-g.zt),L=new Z(new yt(.07,.07,D+.1),n);L.position.set(g.x0+.04,De/2+.98,(g.zb+g.zt)/2),L.rotation.x=F,t.rooms.foyer.group.add(L);for(let G=0;G<g.n;G++){let j=g.zb-(G+.5)*x,Q=(G+1)*M;v.box(g.x0+.02,Q,j-.018,g.x0+.056,Q+.9,j+.018,1)}v.box(g.x0-.03,0,g.zb-.03,g.x0+.1,1.15,g.zb+.1,1),t.rooms.foyer.group.add(new Z(v.build(),s)),t.rooms.foyer.group.add(new Z(S.build(),Ie({color:13219222}))),t.colliders.push({ramp:!0,c:[(g.x0+g.x1)/2,De/2-.1,(g.zb+g.zt)/2],h:[(g.x1-g.x0)/2,.1,D/2],rx:F,tag:"stair"}),c(g.x0-.04,0,g.zt,g.x0+.02,1,w,"stairside"),c(g.x0-.04,0,T,g.x0+.02,.95,14.2,"stairside"),t.colliders.push({ramp:!0,c:[g.x0,De/2+.55,(g.zb+g.zt)/2],h:[.04,.5,D/2],rx:F,tag:"rail"}),t.blockers.push({f:0,x0:g.x0-.1,z0:g.zt,x1:g.x1+.1,z1:14.4}),t.stair={bottom:[(g.x0+g.x1)/2,0,g.zb+.5],top:[(g.x0+g.x1)/2,De,g.zt-.5]};let k=new Z(new yt(.04,A-.04,T-w-.04),n);k.position.set(E-.01,A/2,(w+T)/2+.02);let z=new at;z.position.set(E,0,w),k.position.set(-.01,A/2,(T-w)/2),z.add(k),z.rotation.y=0,t.rooms.foyer.group.add(z);let V=new Z(new Hn(.035,10,8),a);V.position.set(-.05,.95,T-w-.12),z.add(V),t.hides.push({type:"closet",room:"foyer",name:"계단 밑 벽장",cam:[17,1.2,11.4],yaw:-Math.PI/2,exit:[15.6,0,11.4],at:[16.1,0,11.4],pivot:z,f:0}),c(g.x0-.04,0,w,g.x0+.02,A,T,"closetdoor")}{let g=zM,v=new xt,S=new xt,M=new xt,x=De/g.n,E=(g.xb-g.xt)/g.n;for(let G=0;G<g.n;G++){let j=g.xb-G*E,Q=j-E,ge=(G+1)*x;v.box(Q-.02,ge-.05,g.z0,j+.03,ge,g.z1,1),S.box(Q,ge-x,g.z0,Q+.03,ge-.05,g.z1-.02,1)}let w=G=>Math.max(0,(g.xb-G)/(g.xb-g.xt)*De-.1),T=12;for(let G=0;G<T;G++){let j=g.xt+(g.xb-g.xt)*G/T,Q=g.xt+(g.xb-g.xt)*(G+1)/T,ge=w(j),K=w(Q);ge<=.001||S.quad([j,0,g.z1],[Q,0,g.z1],[Q,K,g.z1],[j,ge,g.z1],[0,0,1],[[j,0],[Q,0],[Q,K],[j,ge]])}S.wall("x",g.xt,.1,g.z1,0,qn,-1,1),M.wall("z",kt.z1,kt.x0,kt.x1,qn,De,-1,1),M.wall("x",kt.x1,.1,kt.z1,qn,De,-1,1),M.wall("z",.1,kt.x0,kt.x1,qn-.02,De+.02,1,1);let A=Math.hypot(g.xb-g.xt,De),P=Math.atan2(De,g.xb-g.xt),C=new Z(new yt(A+.1,.07,.07),n);C.position.set((g.xb+g.xt)/2,De/2+.98,g.z1-.04),C.rotation.z=-P,t.rooms.backhall.group.add(C);for(let G=0;G<g.n;G++){let j=g.xb-(G+.5)*E,Q=(G+1)*x;v.box(j-.018,Q,g.z1-.056,j+.018,Q+.9,g.z1-.02,1)}v.box(g.xb-.03,0,g.z1-.1,g.xb+.1,1.15,g.z1+.03,1);let D=t.rooms.backhall.group;D.add(new Z(v.build(),s)),D.add(new Z(S.build(),Ie({color:13219222}))),D.add(new Z(M.build(),n));let F=new xt,L=De,k=kt.z1+.04,z=kt.x1+.04;F.box(kt.x0,L+.92,k-.05,z+.05,L+1,k+.05,1),F.box(kt.x0,L+.04,k-.035,z,L+.1,k+.035,1);for(let G=kt.x0+.14;G<z;G+=.16)F.box(G-.018,L+.1,k-.018,G+.018,L+.92,k+.018,1);F.box(z-.05,L+.92,.1,z+.05,L+1,k,1),F.box(z-.035,L+.04,.1,z+.035,L+.1,k,1);for(let G=.22;G<k;G+=.16)F.box(z-.018,L+.1,G-.018,z+.018,L+.92,G+.018,1);for(let[G,j]of[[kt.x0+.03,k],[z,k]])F.box(G-.06,L,j-.06,G+.06,L+1.12,j+.06,1);let V=new Z(F.build(),n);t.rooms.gallery.group.add(V),c(kt.x0,L,k-.06,z+.06,L+1.05,k+.06,"rail"),c(z-.06,L,.1,z+.06,L+1.05,k+.06,"rail"),t.colliders.at(-1).seen=t.colliders.at(-2).seen=[V],t.colliders.push({ramp:!0,c:[(g.xb+g.xt)/2,De/2-.1,(g.z0+g.z1)/2],h:[A/2,.1,(g.z1-g.z0)/2+.05],rz:-P,tag:"stair"}),t.colliders.push({ramp:!0,c:[(g.xb+g.xt)/2,De/2+.55,g.z1-.01],h:[A/2,.5,.04],rz:-P,tag:"rail"});for(let G=0;G<8;G++){let j=g.xt+(g.xb-g.xt)*G/8,Q=g.xt+(g.xb-g.xt)*(G+1)/8,ge=w(Q)-.05;ge>.15&&c(j,0,g.z1-.06,Q,ge,g.z1,"stairside")}c(g.xt-.05,0,.1,g.xt,qn,g.z1,"stairside"),c(kt.x0,qn,0,kt.x1,De,.1,"wall"),t.blockers.push({f:0,x0:g.xt-.1,z0:0,x1:g.xb,z1:g.z1+.1}),t.blockers.push({f:1,x0:kt.x0,z0:0,x1:kt.x1+.1,z1:kt.z1+.1}),t.stair2={bottom:[g.xb+.5,0,(g.z0+g.z1)/2],top:[g.xt-.5,De,(g.z0+g.z1)/2]},t.vlinks.push({t:1,a:"backhall",b:"gallery"})}let l=new xt;for(let g of ld){let v=g.f*De,S=g.w||cd,M=ns/2+.03,x=(A,P,C,D,F)=>{g.ax==="x"?l.box(g.at-F,v+C,A,g.at+F,v+D,P,1):l.box(A,v+C,g.at-F,P,v+D,g.at+F,1)};x(g.c-S/2-.09,g.c-S/2,0,ir+.09,M),x(g.c+S/2,g.c+S/2+.09,0,ir+.09,M),x(g.c-S/2,g.c+S/2,ir,ir+.09,M),x(g.c-S/2,g.c+S/2,-.005,.012,ns/2+.005);let E=g.w?2:1,w=S/E-.02,T={...g,y:v,w:S,pivots:[],open:!!g.open,t:g.open?1:0,locked:!!g.ext};for(let A=0;A<E;A++){let P=new at,C=A===0?g.c-S/2+.01:g.c+S/2-.01,D=A===0?1:-1;g.ax==="x"?P.position.set(g.at,v,C):P.position.set(C,v,g.at);let F=new xt,L=.045;F.box(0,.01,-L/2,w,ir-.01,L/2,1);for(let j=0;j<F.p.length/3;j++){let Q=Math.abs(F.n[j*3+2])>.5;F.u[j*2]=Q?F.p[j*3]/w:.015,F.u[j*2+1]=Q?F.p[j*3+1]/ir:.012}let k=new Z(F.build(),Ie({color:16777215,map:Vm(g.ext?"#4a3026":"#7a5235")})),z=new Z(new Hn(.04,10,8),a);z.position.set(w-.09,1.02,.06),k.add(z);let V=z.clone();V.position.z=-.06,k.add(V);let G=new at;G.add(k),g.ax==="x"?G.rotation.y=D>0?-Math.PI/2:Math.PI/2:G.rotation.y=D>0?0:Math.PI,P.add(G),e.add(P),T.pivots.push({pv:P,sgn:D})}t.doors.push(T)}e.add(new Z(l.build(),n));let h={},u={},f=g=>h[g]||(h[g]={win:new xt,glass:new xt,moon:new xt});for(let g of $m){let{win:v,glass:S,moon:M}=f(g.room),x=g.f*De,E=g.w||1.2,w=g.sill??.85,T=g.top??2.45,A=g.at===0?1:-1,P=g.at+A*(ns/2),C=g.c-E/2,D=g.c+E/2,F=(se,be,re,xe,ht,Te)=>{let Ve=P+A*ht,ce=P+A*Te,Y=Math.min(Ve,ce),te=Math.max(Ve,ce);g.ax==="x"?v.box(Y,x+re,se,te,x+xe,be,1):v.box(se,x+re,Y,be,x+xe,te,1)};F(C-.08,C,w-.08,T+.08,-.08,.03),F(D,D+.08,w-.08,T+.08,-.08,.03),F(C,D,T,T+.08,-.08,.03),F(C-.12,D+.12,w-.08,w,-.08,.09),F(g.c-.02,g.c+.02,w,T,-.07,-.03);let L=Math.max(1,Math.round(E/1.2));for(let se=1;se<3;se++)F(C,D,w+(T-w)*se/3-.015,w+(T-w)*se/3+.015,-.07,-.03);for(let se=1;se<L*2;se++)se!==L&&F(C+E*se/(L*2)-.015,C+E*se/(L*2)+.015,w,T,-.07,-.03);let k=P-A*.075,z=S.p.length/3;S.wall(g.ax,k,C,D,x+w,x+T,A,1);for(let se=z;se<S.p.length/3;se++){let be=g.ax==="x"?S.p[se*3+2]:S.p[se*3];S.u[se*2]=.1+.8*(be-C)/E,S.u[se*2+1]=.3+.6*(S.p[se*3+1]-x-w)/(T-w)}{let se=P-A*.1,be=P-A*.03,re=Math.min(se,be),xe=Math.max(se,be);g.ax==="x"?c(re,x+w-.02,C-.02,xe,x+T+.02,D+.02,"glass"):c(C-.02,x+w-.02,re,D+.02,x+T+.02,xe,"glass")}let V=T*.9,G=P+A*.25,j=P+A*(.25+V),Q=M.p.length/3;g.ax==="x"?M.horiz(Math.min(G,j),C-.15,Math.max(G,j),D+.15,x+.012,!0,1):M.horiz(C-.15,Math.min(G,j),D+.15,Math.max(G,j),x+.012,!0,1);for(let se=Q;se<M.p.length/3;se++){let be=g.ax==="x"?M.p[se*3+2]:M.p[se*3],re=g.ax==="x"?M.p[se*3]:M.p[se*3+2];M.u[se*2]=(be-(C-.15))/(E+.3),M.u[se*2+1]=1-Math.abs(re-G)/V}let ge={...g,y:x,ww:E,dir:A,P,moon:g.ax==="x"?[P+A*(.25+V/2),g.c]:[g.c,P+A*(.25+V/2)],reach:V};t.windows.push(ge);let K=Xn[g.room],me={library:8006443,living:9071146,kitchen:11575408,dining:8006443,master:3811925,bed2:2775642,gallery:4475477,study:3099196,bath:14214368,foyer:5906984,backhall:5917242}[g.room]??6710886;if((g.sill??.85)<2){let se=u[g.room]||(u[g.room]=new xt);se.col=me;let be=x+T+.16,re=x+.04,xe=.14,ht=(Te,Ve)=>{let ce=Math.max(8,Math.round((Ve-Te)/.03)),Y=Math.max(2,Math.round((Ve-Te)/.15)),te=$=>{let pe=($-Te)/(Ve-Te)*Y*Math.PI*2;return Math.sin(pe)*.032+Math.sin(pe*.5+1.3)*.01};for(let $=0;$<ce;$++){let pe=Te+(Ve-Te)*$/ce,he=Te+(Ve-Te)*($+1)/ce,ze=xe+te(pe),Le=xe+te(he),nt=P+A*ze,st=P+A*Le,Fe=g.ax==="x"?[[nt,re,pe],[st,re,he],[st,be,he],[nt,be,pe]]:[[pe,re,nt],[he,re,st],[he,be,st],[pe,be,nt]],B=g.ax==="x"==A>0,mt=$/ce*Y+.25,We=($+1)/ce*Y+.25,je=[[mt,0],[We,0],[We,1],[mt,1]],ue=se.n.length/3,$e=R=>(te(R+.001)-te(R-.001))/(2*.001),Ne=R=>{let W=$e(R),oe=Math.hypot(1,W);return g.ax==="x"?[A/oe,0,-W/oe]:[-W/oe,0,A/oe]},Xe=Ne(pe),N=Ne(he);B?se.quad(Fe[1],Fe[0],Fe[3],Fe[2],Xe,[je[1],je[0],je[3],je[2]]):se.quad(Fe[0],Fe[1],Fe[2],Fe[3],Xe,je);for(let R of B?[0,3]:[1,2])for(let W=0;W<3;W++)se.n[(ue+R)*3+W]=N[W]}};if(g.curtain==="hide"?(ht(C-.35,C+.5),ht(D-.1,D+.4)):(ht(C-.38,C+.12),ht(D-.12,D+.38)),F(C-.45,D+.45,T+.14,T+.18,.11,.15),g.curtain==="hide"){let Te=g.ax==="x"?P+A*.38:C+.05,Ve=g.ax==="x"?C+.05:P+A*.38,ce=g.ax==="x"?P+A*1:C+.1,Y=g.ax==="x"?C+.1:P+A*1,te=g.ax==="x"?A>0?Math.PI/2:-Math.PI/2:A>0?0:Math.PI;t.hides.push({type:"curtain",room:g.room,name:"커튼 뒤",cam:[Te,x+1.5,Ve],yaw:te,exit:[ce,x,Y],at:[ce,x,Y],f:g.f})}}g.entry&&t.entries.push({kind:"window",room:g.room,f:g.f,pos:g.ax==="x"?[P+A*.9,x,g.c]:[g.c,x,P+A*.9],name:Xn[g.room].name+" 창문"})}let d=(()=>{let g=document.createElement("canvas");g.width=64,g.height=128;let v=g.getContext("2d"),S=v.createLinearGradient(0,0,0,128);return S.addColorStop(0,"rgba(255,255,255,0.95)"),S.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=S,v.fillRect(6,0,52,128),v.clearRect(30,0,4,128),v.clearRect(0,40,64,3),v.clearRect(0,84,64,3),new ui(g)})(),p=ei(new jt({map:d,color:6260440,transparent:!0,opacity:.42,blending:Qn,depthWrite:!1}),"none"),_=Jm();for(let g in h){let v=t.rooms[g].group;v.add(new Z(h[g].win.build(),r));let S=new Z(h[g].glass.build(),_);S.name="glass",v.add(S);let M=new Z(h[g].moon.build(),p);M.renderOrder=2,v.add(M)}for(let g in u){let v=new Z(u[g].build(),Ie({color:u[g].col,map:Mh(),side:pt}));v.name="curtain",t.rooms[g].group.add(v)}{let g=new xt,v=new xt,S=13,M=.1;g.box(M,0,S-.95,M+.42,1.2,S-.55,1),g.box(M,0,S+.55,M+.42,1.2,S+.95,1),g.box(M,.95,S-.55,M+.42,1.2,S+.55,1),g.box(M,1.2,S-1.05,M+.52,1.3,S+1.05,1),g.box(M,1.3,S-.8,M+.3,3.1,S+.8,1),g.box(M,0,S-1.05,M+.75,.05,S+1.05,1),v.box(M,.05,S-.55,M+.1,.95,S+.55,1),t.rooms.living.group.add(new Z(g.build(),Ie({color:14209732}))),t.rooms.living.group.add(new Z(v.build(),Ie({color:1578010})));let x=new Z(new Mn(.8,.6),ei(new jt({map:vh(),color:16742946,transparent:!0,blending:Qn,depthWrite:!1}),"none"));x.position.set(M+.2,.35,S),x.rotation.y=Math.PI/2,t.rooms.living.group.add(x),t.fire=x,c(M,0,S-1.05,M+.52,1.3,S+1.05,"furn"),c(M,1.3,S-.8,M+.3,3.1,S+.8,"furn"),t.lamps.push({room:"living",pos:new U(.9,.6,S),color:16744496,int:12,range:7,fire:!0,glow:x}),t.blockers.push({f:0,x0:0,z0:S-1.05,x1:.75,z1:S+1.05})}{let g=De,v=25.1,S=12.2,M=[];for(let[D,F]of[[0,.12],[.34,.12],[.42,.2],[.46,.58],[.5,.62],[.46,.6],[.4,.24],[0,.2]])M.push(new le(D,F));let x=new Z(new yi(M,20),Ie({color:15921386,side:pt}));x.scale.set(.95,1,2),x.position.set(v,g,S),t.rooms.bath.group.add(x);for(let[D,F]of[[-.25,-.6],[.25,-.6],[-.25,.6],[.25,.6]]){let L=new Z(new Hn(.07,8,6),a);L.position.set(v+D,g+.07,S+F),t.rooms.bath.group.add(L)}let E=new xt,w=16,T=S-1.05,A=S+.15,P=v-.55;for(let D=0;D<w;D++){let F=T+(A-T)*D/w,L=T+(A-T)*(D+1)/w,k=Math.sin(D*1.4)*.03,z=Math.sin((D+1)*1.4)*.03;E.quad([P+k,g+.25,F],[P+z,g+.25,L],[P+z,g+2.1,L],[P+k,g+2.1,F],[-1,0,0],[[D/2,0],[(D+1)/2,0],[(D+1)/2,1],[D/2,1]])}t.rooms.bath.group.add(new Z(E.build(),Ie({color:11063496,map:Mh(),side:pt})));let C=new Z(new Nt(.015,.015,2.3,6),a);C.rotation.x=Math.PI/2,C.position.set(P,g+2.12,S),t.rooms.bath.group.add(C),c(v-.45,g,S-.95,v+.45,g+.62,S+.95,"furn"),t.blockers.push({f:1,x0:v-.5,z0:S-1,x1:26,z1:S+1}),t.hides.push({type:"tub",noHide:!0,room:"bath",name:"욕조 안",cam:[v,g+.72,S+.5],yaw:-Math.PI/2,exit:[v-1.1,g,S],at:[v-.9,g,S],f:1})}for(let[g,v,S,M,x,E,w,T,A,P]of HM){let C=Xn[g].f*De+.008,D=new Z(new Mn(M,x),Ie({map:km(w,T,A,P),shade:g}));D.rotation.x=-Math.PI/2,D.rotation.z=ni(E),D.position.set(v,C,S),D.name="rug",t.rooms[g].group.add(D)}let b=Ie({color:12096058});for(let[g,v,S,M,x,E,w,T]of GM){let A=Xn[g],P=A.f*De+1.75,C=new at,D=new Z(new yt(x+.14,E+.14,.05),b);C.add(D);let F=new Z(new Mn(x,E),Ie({map:Um(w,x>E?256:192,x>E?192:256)}));F.position.z=.028,C.add(F);let L=v==="x"?S<(A.r[0]+A.r[2])/2?1:-1:S<(A.r[1]+A.r[3])/2?1:-1;v==="x"?(C.position.set(S+L*.03,P,M),C.rotation.y=L>0?Math.PI/2:-Math.PI/2):(C.position.set(M,P,S+L*.03),C.rotation.y=L>0?0:Math.PI),t.rooms[g].group.add(C),T&&t.loot.push({name:T,room:g,obj:C,pos:C.position.clone(),stand:v==="x"?[S+L*.9,A.f*De,M]:[M,A.f*De,S+L*.9],value:3,f:A.f})}{let g=Gm();g.position.set(7.9,2.02,1.3),g.rotation.y=-Math.PI/2,t.rooms.library.group.add(g)}{let g={},v=(M,x,E,w,T)=>{let A=g[M]||(g[M]=new xt);A.box(x-.24,w,E-.24,x+.24,w+.08,E+.24,1),A.box(x-.18,w+.08,E-.18,x+.18,w+T-.06,E+.18,1),A.box(x-.23,w+T-.06,E-.23,x+.23,w+T,E+.23,1),c(x-.24,w,E-.24,x+.24,w+T,E+.24,"furn"),t.blockers.push({f:w>1?1:0,x0:x-.24,z0:E-.24,x1:x+.24,z1:E+.24})};v("foyer",11.1,17.5,0,1.1),v("foyer",14.9,17.5,0,1.1),v("gallery",10.1,.5,De,1),v("gallery",17.4,.5,De,1),v("gallery",9,.42,De,1);let S=Ie({color:14209216});for(let M in g)t.rooms[M].group.add(new Z(g[M].build(),S))}let m={};for(let g of Qm){let[v,S,M,x,E,w={}]=g,T=Xn[v],A=t.rooms[v],P=Lm(S);if(!P){console.warn("모델 없음",S);continue}let C=Bo(S);if(!C){console.warn("미로딩",S);continue}let D=w.s??1,F=(w.sy??1)*D,L=T.f*De,k=T.tall?De+qn:qn;C.scale.set(D,F,D),C.rotation.y=ni(E);let z=L+(w.y??0),V=null,G=null;if(w.ceil!=null){let ce=P.max[1]*F;z=L+k-w.ceil-ce,V=new Z(new Nt(.02,.02,w.ceil+.02,6),a),V.position.set(M,L+k-w.ceil/2,x),A.group.add(V)}else w.wall||(z-=P.min[1]*F);C.position.set(M,z,x),C.name=S,A.group.add(C);let j=(P.max[0]-P.min[0])*D,Q=(P.max[2]-P.min[2])*D,ge=(P.max[1]-P.min[1])*F,K=(P.max[0]+P.min[0])/2*D,me=(P.max[2]+P.min[2])/2*D,se=Math.cos(ni(E)),be=Math.sin(ni(E)),re=M+K*se+me*be,xe=x-K*be+me*se,ht=z+(P.max[1]+P.min[1])/2*F,Te={id:S,room:v,obj:C,pos:new U(re,ht,xe),half:[j/2,ge/2,Q/2],rot:ni(E),o:w,f:T.f},Ve=Math.max(j,Q)<.6&&ge<.75;if(S==="vintage_grandfather_clock_01"&&(t.clocks=t.clocks||[]).push(Te),S==="electric_stove"&&(t.stove=Te),w.lamp){let[ce,Y,te,$]=w.lamp,pe=new U(M,w.ceil!=null?z+$*D:z+ge*($>0?1:0)+($>0?.04:0),x),he=new Gs(ei(new ds({map:vh(),color:ce,transparent:!0,blending:Qn,depthWrite:!1,opacity:.9}),"none"));he.scale.setScalar(w.ceil!=null?1.5*Math.min(1.5,D):.8),he.position.copy(pe),A.group.add(he);let ze={room:v,pos:pe,color:ce,int:Y,range:te,glow:he,obj:C};t.lamps.push(ze),A.lamps.push(ze),G=ze}if(w.ceil!=null&&t.chands.push({room:v,f:T.f,obj:C,rod:V,lamp:G,x:re,z:xe,baseY:z,top:z+P.max[1]*F,bottom:z+P.min[1]*F,r:Math.max(j,Q)/2,floorY:L,ceilY:L+k,fallen:!1}),w.dyn||w.loot&&Ve&&!w.wall)t.dyn.push(Te);else if(!w.wall&&w.ceil==null&&(w.y??0)<.1){t.colliders.push({c:[re,ht,xe],h:[j/2,ge/2,Q/2],rot:ni(E),tag:"furn",rec:Te,seen:[C]}),t.blockers.push({f:T.f,cx:re,cz:xe,hx:j/2,hz:Q/2,rot:ni(E),low:ge<.5});let ce=m[v]||(m[v]=new xt),Y=ce.p.length/3;ce.horiz(-j/2-.18,-Q/2-.18,j/2+.18,Q/2+.18,0,!0,1);for(let te=Y;te<ce.p.length/3;te++){let $=ce.p[te*3],pe=ce.p[te*3+2];ce.u[te*2]=$<0?0:1,ce.u[te*2+1]=pe<0?0:1,ce.p[te*3]=re+$*se+pe*be,ce.p[te*3+2]=xe-$*be+pe*se,ce.p[te*3+1]=L+.014}}if(w.loot){let ce=[Math.sin(ni(E)),Math.cos(ni(E))],Y=[re+ce[0]*(Q/2+.75),L,xe+ce[1]*(Q/2+.75)];t.loot.push({name:w.loot,room:v,obj:C,rec:Te,pos:new U(re,ht,xe),stand:Y,value:w.heavy?5:2,heavy:!!w.heavy,f:T.f})}if(w.hide){let ce=[Math.sin(ni(E)),Math.cos(ni(E))],Y=Math.atan2(ce[0],ce[1]),te={type:w.hide,room:v,rec:Te,f:T.f};if(w.hide==="wardrobe")Object.assign(te,{name:"옷장 안",cam:[re,L+1.45,xe],yaw:Y,exit:[re+ce[0]*(Q/2+.55),L,xe+ce[1]*(Q/2+.55)]});else if(w.hide==="bed"){let $=[ce[1],-ce[0]];Object.assign(te,{name:"침대 밑",cam:[re,L+.2,xe],yaw:Math.atan2($[0],$[1]),exit:[re+$[0]*(j/2+.6),L,xe+$[1]*(j/2+.6)]})}else if(w.hide==="table")Object.assign(te,{name:"식탁보 아래",cam:[re,L+.42,xe],yaw:Y+Math.PI/2,exit:[re+ce[0]*(Q/2+.75),L,xe+ce[1]*(Q/2+.75)]});else if(w.hide==="crate"){let $=t.rooms[v].center,pe=Math.atan2($[0]-re,$[2]-xe),he=Math.abs(Math.sin(pe))>Math.abs(Math.cos(pe))?Math.sign(Math.sin(pe)):0,ze=he?0:Math.sign(Math.cos(pe)),Le=(Math.abs(he*se)+Math.abs(ze*be)>.5?j:Q)/2;Object.assign(te,{name:"큰 궤짝 안",cam:[re,L+ge*.62,xe],yaw:Math.atan2(he,ze),exit:[re+he*(Le+.6),L,xe+ze*(Le+.6)]})}else if(w.hide==="screen"){let $=[ce[1],-ce[0]];Object.assign(te,{name:"병풍 뒤",cam:[re-ce[0]*.42+$[0]*.74,L+1.25,xe-ce[1]*.42+$[1]*.74],yaw:Y,exit:[re+ce[0]*.95,L,xe+ce[1]*.95]})}if(w.hide==="table"){let $=new at,pe=Ie({color:15129796,map:Mh(),side:pt});$.position.set(re,L,xe),$.rotation.y=ni(E),te.cloth=[0,1].map(he=>{let ze=new Z(VM(j/2-.02,Q/2+.03,ge-.1,he),pe);return ze.visible=!he,$.add(ze),ze}),A.group.add($)}te.at=te.exit,t.hides.push(te),Te.hide=te}S==="wooden_bookshelf_worn"&&(jm(C,t.furn.length+3,M>1&&M<7),Ym(C,P)),t.furn.push(Te)}let y=ei(new jt({map:vh(),color:0,transparent:!0,opacity:.5,depthWrite:!1}),"none");for(let g in m){let v=new Z(m[g].build(),y);v.renderOrder=1,t.rooms[g].group.add(v)}for(let g of t.chands){let v=g.room==="foyer"?2.3:1.15,S=new Z(new Mn(v,v),Ie({map:Hm(Xn[g.room].ceil),alphaTest:.5}));S.rotation.x=Math.PI/2,S.position.set(g.x,g.ceilY-.006,g.z),t.rooms[g.room].group.add(S)}{let g=new xt,v=new Set;for(let S of ld)for(let M of[S.a,S.b]){if(!M)continue;let x=Xn[M].group||M;if(v.has(x))continue;v.add(x);let E=Xn[M],w=E.f*De+1.25,T=S.ax==="x"?(E.r[0]+E.r[2])/2>S.at?1:-1:(E.r[1]+E.r[3])/2>S.at?1:-1,A=S.c+(S.w||cd)/2+.3,P=S.at+T*(ns/2),C,D;S.ax==="x"?(g.box(Math.min(P,P+T*.02),w,A-.045,Math.max(P,P+T*.02),w+.13,A+.045,1),C=P+T*.02,D=A):(g.box(A-.045,w,Math.min(P,P+T*.02),A+.045,w+.13,Math.max(P,P+T*.02),1),C=A,D=P+T*.02),t.switches.push({room:M,key:x,pos:new U(C,w+.06,D),f:E.f})}e.add(new Z(g.build(),Ie({color:15788760,emissive:5588002})))}{let g=Ie({color:11048040}),v=Ie({color:3816002}),S=(E,w,T,A=.013,P=g)=>{let C=new U().subVectors(T,w),D=C.length(),F=new Z(new Nt(A,A,D,5),P);return F.position.copy(w).addScaledVector(C,.5),F.quaternion.setFromUnitVectors(new U(0,1,0),C.normalize()),E.add(F),F},M=[];for(let[E,w,T,A,P,C,D]of M){let F=t.chands.find(K=>K.room===E);if(!F)continue;let L=new at,k=t.rooms[E].group,z=E==="foyer"?T:F.floorY+T,V=new U(w,z,A),G=new U(F.x,F.ceilY-.03,F.z);if(E==="foyer")S(L,V,G);else{let K=new U(w+P*.02,F.ceilY-.03,A+C*.02);S(L,new U(w+P*.02,z,A+C*.02),K),S(L,K,G)}let j=new Z(new yt(P?.05:.16,.07,P?.16:.05),a);j.position.set(w+P*.025,z,A+C*.025);let Q=new Z(new Hn(.035,8,6),g);Q.position.set(w+P*.05,z+.01,A+C*.05),L.add(Q),k.add(L),(E==="foyer"?t.rooms.upperhall.group:k).add(j),F.rope=L;let ge={chand:F,pos:V,f:D,room:E,n:[P,C]};t.cleats.push(ge),t.gimmicks.push({pos:new U(w+P*.1,z+.3,A+C*.1),f:D,r:3.6,text:"줄 끊기",show:()=>!F.fallen})}{let E=new at,w=17.88,T=1.45,A=2.05,P=new Z(new yt(.1,.5,.36),Ie({color:9080984}));P.position.set(w-.03,T,A),E.add(P);let C=new Z(new yt(.02,.42,.28),Ie({color:7304573}));C.position.set(w-.09,T,A),E.add(C);let D=new at;D.position.set(w-.1,T-.02,A);let F=new Z(new yt(.05,.16,.05),Ie({color:14169130}));F.position.set(-.02,.07,0),D.add(F),E.add(D),S(E,new U(w-.03,T+.25,A),new U(w-.03,qn-.02,A),.02,v),t.rooms.backhall.group.add(E),t.fuse={pos:new U(w-.1,T,A),stand:[17.2,0,2.05],f:0,room:"backhall",lever:D}}{let E=Ie({color:2365972}),w=new xt,T=new xt;for(let A=0;A<7;A++){let P=.15+A*.2,C=.95,D=.75+Math.sin(P)*C,F=.38+Math.cos(P)*C;T.obox(D,.012,F,.16,.004,.035,P+Math.PI/2)}t.rooms.library.group.add(new Z(T.build(),E));{let A=new xt,P=De,C=.105;A.box(.42,P+.02,C,.47,P+1.96,C+.03,1),A.box(1.33,P+.02,C,1.38,P+1.96,C+.03,1),A.box(.42,P+1.91,C,1.38,P+1.96,C+.03,1),A.box(.86,P+.02,C,.9,P+1.91,C+.02,1),t.rooms.master.group.add(new Z(A.build(),E));let D=new Z(new Hn(.03,8,6),a);D.position.set(1.24,P+1.02,C+.04),t.rooms.master.group.add(D)}t.portals.push({name:"비밀 통로",dur:1.5,noise:2.5,a:{f:0,room:"library",pos:[1.3,0,1],mark:[.7,1.3,1],yaw:Math.PI/2},b:{f:1,room:"master",pos:[.9,De,.95],mark:[.9,De+1.3,.2],yaw:0}});for(let[A,P]of[["kitchen",0],["study",De]]){let C=new xt,D=18.1,F=5.68;C.box(D,P+.62,F-.33,D+.05,P+1.48,F+.33,1);let L=new xt;L.box(D+.05,P+.68,F-.27,D+.07,P+1.42,F+.27,1),t.rooms[A].group.add(new Z(C.build(),n)),t.rooms[A].group.add(new Z(L.build(),Ie({color:9075302})));let k=new Z(new yt(.03,.04,.2),a);k.position.set(D+.085,P+.78,F),t.rooms[A].group.add(k)}t.portals.push({name:"음식 승강기",dur:2.1,noise:5,a:{f:0,room:"kitchen",pos:[18.8,0,5.68],mark:[18.15,1.2,5.68],yaw:Math.PI/2},b:{f:1,room:"study",pos:[18.8,De,5.68],mark:[18.15,De+1.2,5.68],yaw:Math.PI/2}});for(let[A,P,C,D,F,L,k,z,V]of[["bed2",.95,16,.12,16,"living",1.4,16.4,Math.PI/2],["bath",24.9,16.6,25.88,16.6,"dining",24.4,16.3,-Math.PI/2]]){let G=new xt,j=D<1,Q=j?.1:25.85,ge=j?.15:25.9;G.box(Q,De+.25,F-.32,ge,De+1,F+.32,1);let K=new xt;K.box(j?ge:Q-.02,De+.3,F-.26,j?ge+.02:Q,De+.95,F+.26,1),t.rooms[A].group.add(new Z(G.build(),n)),t.rooms[A].group.add(new Z(K.build(),Ie({color:14209728}))),t.portals.push({name:"빨래 통로",dur:1.2,noise:2,land:4.5,oneWay:!0,a:{f:1,room:A,pos:[P,De,C],mark:[D,De+.7,F],yaw:0},b:{f:0,room:L,pos:[k,0,z],mark:[k,1.2,z],yaw:V}})}for(let A of t.portals)for(let P of A.oneWay?[A.a]:[A.a,A.b])t.gimmicks.push({pos:new U(P.mark[0],P.mark[1]+.45,P.mark[2]),f:P.f,r:3.2,text:A.name})}let x=[];for(let[E,w,T,A]of x){let P=Xn[E],C=P.f*De,D=C+(A?De+qn:qn),F=new at,L=new Z(new Nt(.11,.11,.03,10),v);L.position.set(w,D-.015,T),F.add(L);let k=new Z(new Sn(.075,.018,6,14),a);k.position.set(w,D-.11,T),F.add(k),t.rooms[E].group.add(F);let z={type:"hang",room:E,name:"천장 고리",f:P.f,cam:[w,C+(A?De+1.75:2.36),T],yaw:0,exit:[w,C,T],at:[w,C,T],ring:[w,D-.11,T],tall:!!A,yMin:C+1.75,yMax:C+(A?De+1.95:2.36),reach:[{f:P.f,x:w,z:T}]};A&&(z.reach.push({f:1,x:w,z:Eh.z-.55}),z.top=[w,De,Eh.z-.6],t.gimmicks.push({pos:new U(w,De+1.5,Eh.z+.5),f:1,r:3,text:"천장 고리"})),t.hides.push(z),t.gimmicks.push({pos:new U(w,C+2.25,T),f:P.f,r:3,text:"천장 고리"})}}{let g=Ie({color:15921126}),v=Ie({color:2071112}),S=Ie({color:10465448}),M=Ie({color:16776690});for(let[x,E,w,T,A,P]of[["kitchen",20.7,7.9,Math.PI,20.7,7.15],["bath",18.1,14.7,Math.PI/2,18.85,14.7]]){let C=Xn[x].f,D=C*De+1.45,F=new at,L=new xt,k=.19,z=.16,V=.12;F.position.set(E,D,w),F.rotation.y=T,L.box(-k,-z,0,k,-z+.02,V,1),L.box(-k,z-.02,0,k,z,V,1),L.box(-k,-z,0,-k+.02,z,V,1),L.box(k-.02,-z,0,k,z,V,1),F.add(new Z(L.build(),g));let G=new Z(new yt(k*2-.04,z*2-.04,.01),S);G.position.z=.052,F.add(G);let j=new at;j.position.set(-k,0,V);let Q=new Z(new yt(k*2,z*2,.018),g);Q.position.x=k,j.add(Q);for(let[se,be]of[[.2,.065],[.065,.2]]){let re=new Z(new yt(se,be,.012),v);re.position.set(k,0,.012),j.add(re)}F.add(j);let ge=new at;for(let[se,be]of[[-.08,.05],[.06,.06]]){let re=new Z(new Nt(be,be,.055,12),M);re.rotation.x=Math.PI/2,re.position.set(se,-z+.02+be,.085),ge.add(re)}F.add(ge),t.rooms[x].group.add(F);let K=[Math.sin(T),Math.cos(T)],me={f:C,room:x,pos:new U(E+K[0]*.1,D,w+K[1]*.1),stand:[A,C*De,P],used:!1,lid:j,rolls:ge};t.kits.push(me),t.gimmicks.push({pos:new U(me.pos.x,D+.42,me.pos.z),f:C,r:3.6,text:"붕대",show:()=>!me.used})}}for(let g of[10.2,12.4,14.8])for(let v of[Eh.z,od.z])t.gimmicks.push({pos:new U(g,De+1.12,v),f:1,r:v===od.z?2:3.2,text:"뛰어내리기"});return t.entries.push({kind:"door",door:"d_front",room:"foyer",f:0,pos:[13,0,17.2],name:"현관문"}),t.entries.push({kind:"door",door:"d_back",room:"kitchen",f:0,pos:[25.2,0,4],name:"주방 뒷문"}),t}function tg(){return[...new Set(Qm.map(i=>i[1]))]}var It=Math.PI*2,Ii=124,fd=.3,dd=.01,Yt=72,Vo=1.441,Wo=-.068,Th=.089,Ah=-.008,Rh=1.541,gd=.33,ar=(i,e,t)=>Math.max(e,Math.min(t,i)),it=(i,e,t)=>i+(e-i)*t,ln=(i,e,t)=>{let n=ar((t-i)/(e-i),0,1);return n*n*(3-2*n)},St=null,hd={};function ag(i,e,t,n){let s=t.length,r=Array.from({length:s},()=>new Set);for(let l=0;l<e.length;l+=3){let[h,u,f]=[e[l],e[l+1],e[l+2]];r[h].add(u),r[h].add(f),r[u].add(h),r[u].add(f),r[f].add(h),r[f].add(u)}let a=l=>t[l]===1||t[l]===3||t[l]===4,o=i.slice();for(let l=0;l<9;l++){for(let h=0;h<s;h++){if(!a(h))continue;let u=0,f=0,d=0;for(let b of r[h])u+=i[b*3],f+=i[b*3+1],d+=i[b*3+2];let p=r[h].size,_=t[h]===4?.25:.55;o[h*3]=it(i[h*3],u/p,_),o[h*3+1]=it(i[h*3+1],f/p,_),o[h*3+2]=it(i[h*3+2],d/p,_)}i.set(o)}let c=new Float32Array(s*3);for(let l=0;l<e.length;l+=3){let h=e[l]*3,u=e[l+1]*3,f=e[l+2]*3,d=i[u]-i[h],p=i[u+1]-i[h+1],_=i[u+2]-i[h+2],b=i[f]-i[h],m=i[f+1]-i[h+1],y=i[f+2]-i[h+2],g=p*y-_*m,v=_*b-d*y,S=d*m-p*b;for(let M of[h,u,f])c[M]+=g,c[M+1]+=v,c[M+2]+=S}for(let l=0;l<s;l++){if(!a(l))continue;let h=i[l*3+1],u=Math.abs(i[l*3]),f=0;t[l]===3?f=.017*ln(.3,.42,h)*(1-.6*ln(.86,.98,h))+.01*ln(.62,.5,h):t[l]===1?f=n[l]?.011+.008*ln(.3,.42,u)*ln(.72,.56,u):.008:f=.01+.012*ln(.2,.28,h);let d=Math.hypot(c[l*3],c[l*3+1],c[l*3+2])||1;for(let p=0;p<3;p++)i[l*3+p]+=c[l*3+p]/d*f}}function og(i){St=i;let{P:e,idx:t}=i,n=i.reg.length,s=St.neck=new Float32Array(504),r=new Float32Array(Ii*Yt),a=new Float32Array(1440),o=new Float32Array(Ii*16),c=new Float32Array(25);St.R=r,St.arm=a,St.leg=o,St.sho=c;let l=(m,y,g,v)=>{if(v){let M=Math.floor((Math.abs(m)-.1)/.01),x=Math.floor((Math.atan2(g-Wo,y-Vo)+It)%It/It*16)%16;if(M>=0&&M<90){let E=M*16+x,w=Math.hypot(y-Vo,g-Wo);w>a[E]&&(a[E]=w)}return}let S=Math.round((y-fd)/dd);if(S>=0&&S<Ii){let M=Math.round((Math.atan2(m,g)+It)%It/It*Yt)%Yt,x=Math.hypot(m,g);if(x>r[S*Yt+M]&&(r[S*Yt+M]=x),y<.86&&m>0){let E=Math.floor((Math.atan2(m-Th,g)+It)%It/It*16)%16,w=Math.hypot(m-Th,g);w>o[S*16+E]&&(o[S*16+E]=w)}}if(Math.abs(m-.105)<.03&&y>1.33){let M=Math.atan2(y-1.36,g),x=Math.round(ar(M,0,Math.PI)/Math.PI*24),E=Math.hypot(y-1.36,g);E>c[x]&&(c[x]=E)}},h=(m,y,g)=>{let v=Math.round((y-1.44)/.01);if(v<0||v>17)return;let S=Math.round((Math.atan2(m,g-Ah)+It)%It/It*28)%28,M=Math.hypot(m,g-Ah);M>s[v*28+S]&&(s[v*28+S]=M)};for(let m=0;m<t.length;m+=3){let y=t[m],g=t[m+1],v=t[m+2];if(e[y*3+1]>1.4&&!(i.armv[y]||i.armv[g]||i.armv[v]))for(let M=0;M<=5;M++)for(let x=0;x<=5-M;x++){let E=M/5,w=x/5,T=1-E-w;h(e[y*3]*E+e[g*3]*w+e[v*3]*T,e[y*3+1]*E+e[g*3+1]*w+e[v*3+1]*T,e[y*3+2]*E+e[g*3+2]*w+e[v*3+2]*T)}if(i.headv[y]||i.headv[g]||i.headv[v])continue;let S=i.armv[y]&&i.armv[g]&&i.armv[v];for(let M=0;M<=4;M++)for(let x=0;x<=4-M;x++){let E=M/4,w=x/4,T=1-E-w;l(e[y*3]*E+e[g*3]*w+e[v*3]*T,e[y*3+1]*E+e[g*3+1]*w+e[v*3+1]*T,e[y*3+2]*E+e[g*3+2]*w+e[v*3+2]*T,S)}}let u=(m,y,g)=>{for(let v=0;v<y;v++){let S=!1;for(let x=0;x<g;x++)m[v*g+x]>0&&(S=!0);if(!S)continue;let M=m.slice(v*g,(v+1)*g);for(let x=0;x<g;x++)if(!(M[x]>0)){let E=1,w=1;for(;!(M[(x-E+g*9)%g]>0);)E++;for(;!(M[(x+w)%g]>0);)w++;m[v*g+x]=it(M[(x-E+g*9)%g],M[(x+w)%g],E/(E+w))}}for(let v=0;v<y;v++)if(!(m[v*g]>0)){let S=v;for(;S<y&&!(m[S*g]>0);)S++;let M=v;for(;M>=0&&!(m[M*g]>0);)M--;let x=S<y?S:M;if(x>=0)for(let E=0;E<g;E++)m[v*g+E]=m[x*g+E]}};u(r,Ii,Yt),u(a,90,16),u(o,Ii,16),u(s,18,28);for(let m=0;m<25;m++)c[m]>0||(c[m]=c[m-1]||.12);let f=St.B=new Float32Array(Ii*Yt),d=St.D=new Float32Array(Ii*Yt);for(let m=0;m<Ii;m++)for(let y=0;y<Yt;y++){let g=0,v=0,S=0;for(let M=-6;M<=6;M++){let x=r[m*Yt+(y+M+Yt)%Yt],E=7-Math.abs(M);g+=x*E,v+=E,Math.abs(M)<=3&&(S=Math.max(S,x*(1-Math.abs(M)*.012)))}f[m*Yt+y]=Math.max(r[m*Yt+y],g/v,S*.985)}let p=Math.round((1.02-fd)/dd);for(let m=Ii-1;m>=0;m--)for(let y=0;y<Yt;y++)d[m*Yt+y]=m>=p?f[m*Yt+y]:Math.max(d[(m+1)*Yt+y],f[m*Yt+y]);let _=St.cell=new Map,b=.05;for(let m=0;m<n;m++){if(i.headv[m])continue;let y=Math.floor(e[m*3]/b)+","+Math.floor(e[m*3+1]/b)+","+Math.floor(e[m*3+2]/b);_.has(y)||_.set(y,[]),_.get(y).push(m)}}var rr=(i,e,t,n=Yt)=>{let s=ar((e-fd)/dd,0,Ii-1.001),r=Math.floor(s),a=s-r,o=(t/It*n%n+n)%n,c=Math.floor(o)%n,l=o-Math.floor(o),h=(c+1)%n;return it(it(i[r*n+c],i[r*n+h],l),it(i[(r+1)*n+c],i[(r+1)*n+h],l),a)},WM=(i,e)=>{let t=ar((Math.abs(i)-.1)/.01,0,88.99),n=Math.floor(t),s=t-n,r=((e/It*16-.5)%16+16)%16,a=Math.floor(r)%16,o=r-Math.floor(r),c=(a+1)%16,l=St.arm;return it(it(l[n*16+a],l[n*16+c],o),it(l[(n+1)*16+a],l[(n+1)*16+c],o),s)},qM=(i,e)=>{let t=ar((i-1.44)/.01,0,16.99),n=Math.floor(t),s=t-n,r=(e/It*28%28+28)%28,a=Math.floor(r)%28,o=r-Math.floor(r),c=(a+1)%28,l=St.neck;return it(it(l[n*28+a],l[n*28+c],o),it(l[(n+1)*28+a],l[(n+1)*28+c],o),s)},ng=(i,e)=>rr(St.leg,i,e-It/32,16);function Go(i,e,t,n){let r=St.P,a=Math.floor(i/.05),o=Math.floor(e/.05),c=Math.floor(t/.05),l=-1,h=1e9;for(let u=1;u<7&&l<0;u++)for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d++)for(let p=-u;p<=u;p++){let _=St.cell.get(a+f+","+(o+d)+","+(c+p));if(_)for(let b of _){if((n!=="a"?St.armv[b]&&n:!St.armv[b])||n==="l"&&r[b*3]*St.legSide<0)continue;let m=(r[b*3]-i)**2+(r[b*3+1]-e)**2+(r[b*3+2]-t)**2;m<h&&(h=m,l=b)}}return Math.max(0,l)}var pd=class{constructor(){this.m={},this.over=null}part(e,t){let n=this.m[e]||(this.m[e]={mat:null,p:[],i:[],si:[],sw:[]});return t&&t.color!=null&&(n.mat=Object.assign({side:pt},t)),n}vert(e,t,n,s,r,a=0,o=null){let c=o??Go(t,n,s,r),l=[0,1,2,3].map(u=>[St.si[c*4+u],St.sw[c*4+u]*(1-a)]);if(a>0){let u=l.find(f=>f[0]===St.hips&&f[1]>0);u?u[1]+=a:(l.sort((f,d)=>d[1]-f[1]),l[3]=[St.hips,a])}let h=l.reduce((u,f)=>u+f[1],0)||1;e.p.push(t,n,s);for(let u of l)e.si.push(u[0]),e.sw.push(u[1]/h);return e.p.length/3-1}grid(e,t,n,s,r=!1){let a=e.p.length/3;for(let c=0;c<=n;c++)for(let l=0;l<=t;l++){let h=s(l/t,c/n);this.vert(e,h[0],h[1],h[2],h[3],h[4]||0,h[5])}let o=t+1;for(let c=0;c<n;c++)for(let l=0;l<t;l++){let h=a+c*o+l;e.i.push(h,h+o,h+1,h+1,h+o,h+o+1)}return a}r(e,t,n=0){let s=rr(St.R,e,t);return Math.max(s,this.over?this.over(e,t):0)+n}pt(e,t,n,s="t",r){let a=1-Math.abs(Math.sin(t));return[Math.sin(t)*n,e,Math.cos(t)*n,s,r??(.28+.5*a*a)*ln(.95,.74,e)]}coat(e){let t=e.top??1.47,n=e.hem??.84,s=e.off??.014,r=e.flare??.03,a=e.vBot??1.2,o=e.vTop??0,c=e.cutY??.97,l=e.cut??0,h=e.box??.55,u=this.part(e.name||"coat",{color:e.color,stripe:e.stripe,half:e.half,side:pt}),f=this.open=p=>p>=a?o*Math.pow(ar((p-a)/(t-a),0,1),.8):p<c?l*ln(c,it(c,n,.75),p):0,d=(p,_)=>Math.max(rr(St.D,p,_),p>.9&&p<1.27?rr(St.B,1.27,_)*it(.86,.97,h)*ln(.86,1,p):0)+s*ln(t+.02,t-.05,p)+.002+r*ln(1,n,p);if(this.over=d,this.hem=n,this.grid(u,e.nu??44,e.nv??22,(p,_)=>{let b=it(t,n,_),m=f(b),y=it(m,It-m,p);return e.tail&&(b=it(t,it(e.tail,n,ln(.75,1.5,Math.abs(y-Math.PI))),_)),e.jag&&_>.8&&(b+=(_-.8)*5*(.5+.5*Math.sin(p*61)*Math.cos(p*23))*e.jag),this.pt(b,y,d(Math.max(b,.31),y))}),e.inner!=null){let p=this.part("inner",{color:e.inner});this.grid(p,10,12,(_,b)=>{let m=it(1.525,a-.03,b),y=Math.max(.12,f(Math.min(m,t))+.12),g=it(-y,y,_);return this.pt(m,g,rr(St.B,m,g)+.004)})}if(e.trim!=null){let p=this.part("trim",{color:e.trim,side:pt});if(e.lapel)for(let _ of[1,-1])this.grid(p,4,14,(b,m)=>{let y=it(t+.012,a-.015,m),g=1-m,v=e.lapel*(m<.3?it(.55,1,m/.3):Math.pow(g/.7,.8))+.006,S=d(Math.min(y,t),f(y)),M=f(Math.min(y,t))-.03+(_>0?b:1-b)*v/S;return this.pt(y,_*M,d(Math.min(y,t),_*M)+.008+.004*Math.sin(b*Math.PI))});e.placket&&this.grid(p,2,16,(_,b)=>{let m=it(a-.005,e.cut?c:n,b),y=d(m,0),g=it(-.012,e.placket,_)/y;return this.pt(m,g,d(m,g)+.0055)}),e.hemBand&&this.grid(p,44,2,(_,b)=>{let m=it(n+e.hemBand,n-.004,b),y=f(m),g=it(y,It-y,_);return this.pt(m,g,d(m,g)+.0055)})}if(e.buttons){let p=this.part("metal",{color:e.metal??12172744}),_=e.buttons,b=e.placket?e.placket*.45:0;for(let m=0;m<_;m++){let y=it(a-.035,e.btnTo??(e.cut?c:n+.09),_>1?m/(_-1):0);this.dot(p,y,b/d(y,0),e.btnR??.011,.012)}}return this}vest(e){let t=e.top??1.37,n=e.bot??.96,s=e.off??.02,r=this.part("vest",{color:e.color,stripe:e.stripe,side:pt}),a=e.open??0,o=e.side??1.24,c=this.over,l=u=>{let f=Math.abs(Math.sin(u));return it(t,o,ln(.55,.9,f))},h=(u,f)=>Math.max(rr(St.B,u,f),u<1.27?rr(St.B,1.27,f)*.93*ln(.86,1,u):0,c?c(u,f):0)+s*ln(t+.02,t-.05,u)+.003;return this.over=(u,f)=>u<l(f)+.01&&u>n-.01?h(u,f):c?c(u,f):0,this.grid(r,44,14,(u,f)=>{let d=it(a,It-a,u),p=it(l(d),n,f);return this.pt(p,d,h(p,d)-(f>.97?.006:0))}),e.straps!==!1&&this.shoulder(r,e.strapW??.06,s*.75+.004),this}shoulder(e,t,n){for(let s of[1,-1])this.grid(e,2,16,(r,a)=>{let o=it(-.05,Math.PI+.05,a),c=ar(o,0,Math.PI)/Math.PI*24,l=Math.floor(Math.min(23.99,c)),h=it(St.sho[l],St.sho[l+1],c-l)+n;return[s*(.105+(r-.5)*t*s*-1),1.36+Math.sin(o)*h-(o<0||o>Math.PI?.02:0),Math.cos(o)*h,"t",0,Go(s*.105,1.36+Math.sin(o)*h*.9,Math.cos(o)*h*.9)]});return this}band(e){let t=this.part(e.name||"belt",{color:e.color}),n=e.off??.008,s=e.h??.045,r=this.over,a=e.a0??0,o=e.a1??It;return this.grid(t,e.nu??40,3,(c,l)=>{let h=it(a,o,c),u=e.y+(e.tilt?Math.sin(h+(e.phase??0))*e.tilt:0)+s*(.5-l);return this.pt(u,h,this.r(e.y+(e.tilt?Math.sin(h+(e.phase??0))*e.tilt:0),h)+n*(l>.05&&l<.95?1:.35))}),this}strap(e){let t=this.part(e.name||"strap",{color:e.color,side:pt}),n=e.side??1,s=e.w??.045,r=e.off??.01;for(let a of[0,1])this.grid(t,2,14,(o,c)=>{let l=n*.13,h=Math.atan2(l,.1),u=it(h,-n*1.571,c),f=it(1.435,.99,Math.pow(c,.9)),d=a?Math.PI-u:u,p=(a?1-o:o)-.5,_=p*s*.75/.17,b=f+p*s*.8*n;return this.pt(b,d+_*(a?-1:1),this.r(Math.min(b,1.42),d+_)+r)});return this}panel(e){let t=this.part(e.name||"trim",{color:e.color,side:pt}),n=e.off??.006,s=e.a??0;return this.grid(t,e.nu??6,e.nv??12,(r,a)=>{let o=it(e.y0,e.y1,a),c=e.w(a),l=Math.max(.08,this.r(o,s)),h=s+((e.x??0)+it(-c,c,r))/l;return this.pt(o,h,this.r(Math.min(o,1.47),h)+n)}),this}dot(e,t,n,s,r,a=0){let o=this.r(t,n)+a,c=Math.sin(n),l=Math.cos(n),h=Go(c*o,t,l*o,"t"),u=.55*ln(.92,.72,t),f=this.vert(e,c*(o+r),t,l*(o+r),"t",u,h),d=8,p=e.p.length/3;for(let _=0;_<d;_++){let b=_/d*It,m=Math.cos(b)*s,y=Math.sin(b)*s;this.vert(e,c*(o+r*.8)+l*m,t+y,l*(o+r*.8)-c*m,"t",u,h),this.vert(e,c*(o-.004)+l*m*1.15,t+y*1.15,l*(o-.004)-c*m*1.15,"t",u,h)}for(let _=0;_<d;_++){let b=p+_*2,m=p+(_+1)%d*2;e.i.push(f,b,m,b,b+1,m,m,b+1,m+1)}}box(e,t,n,s,r,a){let o=this.part(e,t),{a:c,y:l}=a,h=a.leg,u=Math.sin(c),f=Math.cos(c),d=(h?ng(l,h<0?-c:c):this.r(l,c))+(a.off??-.004),p=(h?h*Th:0)+u*d,_=f*d,b=Go(p,l,_,"t"),m=h?0:.55*ln(.92,.72,l),y=Math.min(n,s,r)*.28,g=o.p.length/3,v=(x,E,w)=>this.vert(o,p+f*x+u*w,l+E,_-u*x+f*w,"t",m,b),S=[[n/2,s/2,0],[n/2,s/2,r-y],[n/2-y,s/2-y,r]];for(let[x,E,w]of S)v(-x,-E,w),v(x,-E,w),v(x,E,w),v(-x,E,w);for(let x=0;x<2;x++)for(let E=0;E<4;E++){let w=g+x*4+E,T=g+x*4+(E+1)%4;o.i.push(w,T,w+4,T,T+4,w+4)}let M=g+8;return o.i.push(M,M+1,M+2,M,M+2,M+3),this}collar(e){let t=this.part("collar",{color:e.color}),n=e.open??0,s=e.h??.055;return this.grid(t,28,4,(r,a)=>{let o=it(n,It-n,r),c=Rh,l=.08;for(let h=0;h<4;h++)c=Rh-gd*(Ah+Math.cos(o)*l)+(a-.4)*s,l=qM(c,o);return l=Math.min(l,.088+.045*Math.max(0,-Math.cos(o)))+.009+.007*a,[Math.sin(o)*l,c,Ah+Math.cos(o)*l,null,0]}),this}cuff(e){e.x1>.715&&(this.sleeved=!0);let t=this.part(e.name||"cuff",{color:e.color,side:pt,stripe:e.stripe});for(let n of[1,-1])this.grid(t,16,3,(s,r)=>{let a=it(e.x0,e.x1,r),o=s*It*n,c=WM(a,o)+(e.off??.008)*(r<.05||r>.95?.6:1)+(e.flare||0)*r*r;return[n*a,Vo+Math.cos(o)*c,Wo+Math.sin(o)*c,"a",0]});return this}legBand(e){let t=this.part(e.name||"cuff",{color:e.color,side:pt});for(let n of[1,-1])this.grid(t,16,3,(s,r)=>{St.legSide=n;let a=it(e.y0,e.y1,r),o=s*It,c=ng(a,o)+(e.off??.008)*(r<.05||r>.95?.6:1);return[n*Th+Math.sin(o)*c*n,a,Math.cos(o)*c,"l",0]});return this}pauldron(e){let t=this.part(e.name||"plate",{color:e.color,side:pt});for(let n of[1,-1]){let s=Go(n*.24,Vo+.05,Wo,"a");this.grid(t,14,6,(r,a)=>{let o=r*It*n,c=a*1.35,l=e.r??.105,h=Math.sin(c)*Math.cos(o),u=Math.cos(c),f=Math.sin(c)*Math.sin(o),d=.5*n,p=h*Math.cos(d)+u*Math.sin(d),_=-h*Math.sin(d)+u*Math.cos(d);return[n*.205+p*l,Vo-.005+_*l,Wo+f*l*1.02,"a",0,s]})}return this}done(){let e=[];for(let t in this.m){let n=this.m[t];if(!n.i.length)continue;let s=new _t,r=new U,a=new Float32Array(n.p);for(let o=0;o<a.length;o+=3)r.set(a[o],a[o+1],a[o+2]).applyMatrix4(St.inv),a[o]=r.x,a[o+1]=r.y,a[o+2]=r.z;s.setAttribute("position",new Kt(a,3)),s.setAttribute("skinIndex",new Gi(n.si,4)),s.setAttribute("skinWeight",new Ye(n.sw,4)),s.setIndex(n.i),s.computeVertexNormals(),e.push({name:t,geo:s,mat:n.mat})}return e}},ud=(i,e)=>{for(let t of[1,-1])i.box("pad",{color:e},.095,.12,.03,{leg:t,a:0,y:.53});return i},sr=(i,e,t=.985,n=13213760)=>(i.band({name:"belt",color:e,y:t,h:.046,off:.009}),i.box("metal",{color:n},.05,.042,.016,{a:0,y:t}),i),ig=(i,e,t=1.495,n=1.07)=>i.panel({name:"tie",color:e,y0:t,y1:n,off:-.004,nu:2,nv:12,w:s=>s<.1?.02-s*.06:s<.9?it(.015,.034,(s-.1)/.8):it(.034,.002,(s-.9)/.1)}),or={lookout:(i,e)=>{i.coat({color:e.shirt,hem:.875,off:.018,flare:-.004,vTop:.75,vBot:1.3,inner:12169376,trim:2041656,lapel:.05,placket:.022,hemBand:.05,box:.8});for(let t of[1,-1])i.box("trim",null,.09,.022,.012,{a:t*.62,y:1.03});i.cuff({name:"trim",color:2041656,x0:.665,x1:.728,off:.01})},cracker:(i,e)=>{i.panel({name:"bib",color:e.pants,y0:1.3,y1:.95,off:.012,nu:8,nv:8,w:()=>.105}),i.shoulder(i.part("bib",{color:e.pants,side:pt}),.034,.01);for(let t of[1,-1])i.box("metal",{color:13213760},.026,.026,.014,{a:t*.52,y:1.29});i.box("trim",{color:3882312},.11,.075,.012,{a:0,y:1.17,off:.012});for(let t of[1,-1])i.panel({name:"bib",color:e.pants,a:Math.PI+t*.56,y0:1.38,y1:.98,off:.009,nu:2,nv:8,w:()=>.017});i.band({name:"belt",color:e.belt,y:.985,h:.055,off:.011});for(let t of[-1.75,-.95,1,1.8])i.box("belt",null,.085,.1,.05,{a:t,y:.945});i.cuff({name:"roll",color:13608258,x0:.43,x1:.5,off:.016})},brute:(i,e)=>{i.vest({color:2105899,stripe:{b:1052952,freq:13,duty:.14},off:.036,top:1.4,bot:.92,side:1.27,strapW:.11}),i.panel({name:"metal",color:10133676,y0:1.38,y1:.93,off:.003,nu:2,nv:10,w:()=>.007}),i.cuff({name:"trim",color:6035220,x0:.67,x1:.73,off:.012})},gunner:(i,e)=>{i.vest({color:2371626,off:.03,top:1.36,bot:1,side:1.22,strapW:.055});for(let t of[-.52,0,.52])i.box("pouch",{color:4674879},.078,.12,.04,{a:t,y:1.075});i.box("pouch",null,.1,.05,.02,{a:.35,y:1.27}),sr(i,1450012,.975,8160376),i.box("pouch",null,.11,.17,.045,{leg:-1,a:-1.571,y:.76}),i.legBand({name:"pouch",color:4674879,y0:.75,y1:.72,off:.012}),ud(i,1581340)},scout:(i,e)=>{i.vest({color:2041136,off:.014,top:1.35,bot:1.06,side:1.2,strapW:.04});for(let t of[-.45,.45])i.box("pouch",{color:2896962},.085,.085,.032,{a:t,y:1.115});sr(i,2764860,.985,5857646);for(let t of[-1.3,1.3,2.4,-2.4])i.box("pouch",null,.07,.085,.038,{a:t,y:.95});ud(i,2896962)},warden:(i,e)=>{i.coat({color:7219746,hem:.6,off:.018,flare:.05,box:.9,trim:11897916,hemBand:.045,placket:0}),i.panel({name:"trim",color:11897916,y0:1.36,y1:1.12,off:.004,nu:2,nv:8,w:()=>.012}),i.panel({name:"trim",color:11897916,y0:1.295,y1:1.265,off:.004,nu:8,nv:2,w:()=>.07}),sr(i,e.belt,.98,11581120),i.pauldron({color:e.helm,r:.115}),i.cuff({name:"plate",color:e.helm,x0:.52,x1:.68,off:.012})},tracker:(i,e)=>{i.coat({color:e.shirt,hem:.46,off:.018,flare:.075,cut:.42,cutY:.99,box:.8,trim:4142879,placket:.03,buttons:4,btnTo:1.02,metal:13213760}),sr(i,e.belt,1);for(let t of[1,-1])i.box("trim",null,.12,.05,.012,{a:t*.85,y:.87});i.cuff({name:"trim",color:4142879,x0:.62,x1:.725,off:.014})},shade:(i,e)=>{i.coat({color:1053467,hem:.56,off:.014,flare:.05,cut:.5,cutY:.95,box:.4,trim:2238518,placket:.035}),i.strap({color:2765120,side:1,w:.05,off:.011}),sr(i,2765120,.99,5002858);for(let t of[-.85,.85])i.box("pouch",{color:1777705},.075,.075,.032,{a:t,y:.945});i.cuff({name:"trim",color:2238518,x0:.56,x1:.7,off:.01}),ud(i,2238518)},boss:(i,e)=>{i.coat({color:e.shirt,hem:.79,off:.016,flare:.035,vTop:.8,vBot:1.15,cut:.3,cutY:1,inner:15328214,trim:1841700,lapel:.075,buttons:2,btnTo:1.03,metal:1118229}),ig(i,10689826),i.box("hank",{color:15328214},.055,.02,.012,{a:.62,y:1.31});for(let t of[1,-1])i.box("trim",null,.11,.028,.01,{a:t*.8,y:.93});i.cuff({name:"inner",color:15328214,x0:.678,x1:.735,off:.008})},trapper:(i,e)=>{i.vest({color:5980199,off:.024,top:1.4,bot:.9,side:1.27,open:.36,strapW:.1});let t=i.part("fur",{color:e.fur});i.grid(t,40,3,(n,s)=>{let r=it(.34,It-.34,n),a=.93-s*.055+Math.sin(n*120)*.006;return i.pt(a,r,i.r(.93,r)+.012+.012*Math.sin(s*Math.PI)+Math.sin(n*83)*.004)}),i.strap({color:3351578,side:-1,w:.05,off:.012}),sr(i,e.belt,.985),i.cuff({name:"fur",color:e.fur,x0:.645,x1:.73,off:.02}),i.legBand({name:"fur",color:e.fur,y0:.33,y1:.265,off:.02}),i.furBoot=!0},burner:(i,e)=>{i.coat({color:e.shirt,hem:.7,off:.024,flare:.045,box:1,trim:9060114,placket:.045,buttons:5,metal:12896460,btnR:.013}),i.band({name:"glow",color:15655548,y:1.17,h:.05,off:.004}),i.band({name:"glow",color:15655548,y:.78,h:.05,off:.004}),i.shoulder(i.part("strap",{color:2302759,side:pt}),.045,.012);for(let t of[1,-1])i.panel({name:"strap",color:2302759,y0:1.38,y1:1.02,off:.007,nu:2,nv:10,a:t*.56,w:()=>.022});i.band({name:"strap",color:2302759,y:1.02,h:.045,off:.009}),i.cuff({name:"glow",color:15655548,x0:.36,x1:.41,off:.006}),i.cuff({name:"glow",color:15655548,x0:.6,x1:.65,off:.006}),i.legBand({name:"glow",color:15655548,y0:.46,y1:.41,off:.006})},twin:(i,e,t)=>{let r=t?15525850:1776419,a=t?1776419:15525850;i.coat({color:a,half:r,hem:.8,off:.015,flare:.03,vTop:.75,vBot:1.17,cut:.28,cutY:1,inner:10689826,trim:9051164,lapel:.055,buttons:2,btnTo:1.04,metal:13213760}),sr(i,9051164,.975),i.cuff({name:"trim",color:9051164,x0:.678,x1:.732,off:.01})},lurker:(i,e)=>{i.coat({color:1776677,hem:.36,off:.016,flare:.09,box:.7,jag:.13,nu:60,nv:26}),i.band({name:"rope",color:7035455,y:1,h:.03,off:.012,tilt:.012}),i.panel({name:"rope",color:7035455,y0:1,y1:.68,off:.012,nu:2,nv:8,x:.045,w:t=>.008+t*.004}),i.cuff({name:"coat",x0:.5,x1:.735,off:.01,flare:.055})},client:(i,e)=>{i.coat({color:e.shirt,hem:.86,tail:.4,off:.017,flare:.03,vTop:.85,vBot:1.1,cut:1.25,cutY:1.02,nv:44,inner:16184040,trim:1578781,lapel:.085,box:.35}),i.panel({name:"waist",color:2368044,y0:1.23,y1:.95,off:-.012,nu:8,nv:8,w:t=>.075+t*.05}),ig(i,e.tie,1.495,1.17);for(let t of[1.075,1.03,.985])for(let n of[1,-1])i.dot(i.part("metal",{color:14201418}),t,n*.2,.01,.008,-.01);i.box("rose",{color:11541532},.036,.036,.024,{a:.66,y:1.33,off:.012}),i.cuff({name:"inner",color:16184040,x0:.678,x1:.735,off:.008})}};or.twinA=(i,e)=>or.twin(i,e,!0);or.twinB=(i,e)=>or.twin(i,e,!1);function XM(i,e){let t=new pd;return or[i]&&or[i](t,e),t.collar({color:e.collar??e.shirt,open:e.tie||e.nape!=null?.32:0}),e.lurk||(t.furBoot||t.legBand({name:"boot",color:e.boot,y0:.312,y1:.262,off:.013}),t.sleeved||t.cuff({name:"glove",color:e.glove,x0:.685,x1:.745,off:.008})),t.done()}var sg=i=>!i.stripe&&i.half==null&&!i.face;function cg(){return{p:[],n:[],si:[],sw:[],c:[],id:[],i:[]}}function md(i,e,t,n,s=!0,r=null){let a=new Map,o=e.attributes.position,c=e.attributes.normal,l=e.attributes.skinIndex,h=e.attributes.skinWeight,u=new Be(n),f=sa(),d=new U,p=r&&new tt().getNormalMatrix(r),_=r&&r.determinant()<0,b=m=>{let y=a.get(m);if(y==null){if(y=i.p.length/3,a.set(m,y),d.fromBufferAttribute(o,m),r&&d.applyMatrix4(r),i.p.push(d.x,d.y,d.z),d.fromBufferAttribute(c,m),r&&d.applyMatrix3(p).normalize(),i.n.push(d.x,d.y,d.z),s)for(let g=0;g<4;g++)i.si.push(l.getComponent(m,g)),i.sw.push(h.getComponent(m,g));i.c.push(u.r,u.g,u.b),i.id.push(f)}return y};for(let m=0;m<t.length;m+=3){let y=b(t[m]),g=b(t[m+1]),v=b(t[m+2]);_?i.i.push(y,v,g):i.i.push(y,g,v)}}function lg(i,e=!0){let t=new _t;return t.setAttribute("position",new Ye(i.p,3)),t.setAttribute("normal",new Ye(i.n,3)),e&&(t.setAttribute("skinIndex",new Gi(i.si,4)),t.setAttribute("skinWeight",new Ye(i.sw,4))),t.setAttribute("color",new Ye(i.c,3)),t.setAttribute("aId",new Ye(i.id,1)),t.setIndex(i.i),t}var hg={vertexColors:!0,vid:!0,rim:.45,side:pt};function ug(i,e,t,n){if(hd[i])return hd[i];let s=cg(),r=[];for(let a of n)if(a.idx.length)if(sg(a.mat))md(s,t,a.idx,a.mat.color);else{let o=new _t;for(let c of["position","normal","skinIndex","skinWeight"])o.setAttribute(c,t.attributes[c]);o.setIndex(a.idx),r.push({geo:o,mat:a.mat})}for(let a of XM(i,e))sg(a.mat)?md(s,a.geo,a.geo.index.array,a.mat.color):r.push(a);return r.unshift({geo:lg(s),mat:hg}),hd[i]=r}var rg={};function bd(i,e,t,n){let s={toon:[]},r=(a,o)=>{for(let c of[...a.children]){if(c.isBone||c.isSprite||n.has(c))continue;c.updateMatrix();let l=o.clone().multiply(c.matrix),h=c.isMesh&&!c.isSkinnedMesh&&!Array.isArray(c.material)&&c.material.userData.plain;h&&!c.children.length?(s[h]=s[h]||[]).push([c,l]):r(c,l)}};r(i,new et);for(let a in s){let o=s[a];if(o.length<2)continue;let c=e+"|"+t+"|"+a,l=rg[c];if(!l){let u=cg();for(let[f,d]of o){let p=f.geometry.index?f.geometry.index.array:Array.from({length:f.geometry.attributes.position.count},(_,b)=>b);md(u,f.geometry,p,a==="toon"?f.material.color:16777215,!1,d)}l=rg[c]=lg(u,!1)}let h=new Z(l,a==="toon"?Ie(hg):o[0][0].material);for(let[u]of o)u.removeFromParent();i.add(h)}}var fg=i=>!!or[i];var KM=i=>/head|neck/.test(i)?0:/hand|f_|thumb/.test(i)?2:/foot|toe/.test(i)?4:/thigh|shin|hips/.test(i)?3:1,dg=/(shoulder|upper_arm|forearm|hand|f_[a-z]+\d+|thumb\d+)L\./,Ch=/(shoulder|upper_arm|forearm|hand|f_[a-z]+\d+|thumb\d+)R\./,_d={lookout:{name:"칼잡이",cap:9054762,mask:2303546,shirt:3424858,glove:1842212,pants:2501696,boot:1447452,lens:9305978,scale:1,hp:2,speed:1,weapon:"machete"},cracker:{name:"수색꾼",cap:2763312,belt:6965802,mask:2762272,shirt:11831846,glove:1972760,pants:3027e3,boot:1709330,lens:16761930,scale:.97,hp:2,speed:.95,weapon:"crowbar_01"},brute:{name:"덩치",cap:1579038,mask:1579038,shirt:9053216,glove:1579038,pants:2764602,boot:1184278,lens:16732224,scale:1.14,bulk:1.22,hp:4,speed:.88,weapon:"baseball_bat"},gunner:{name:"총잡이",cap:2767408,mask:1976870,shirt:3824200,glove:1450012,pants:2502700,boot:1053714,lens:6349055,scale:1.02,hp:3,speed:.95,weapon:"service_pistol",gun:!0},scout:{name:"정찰병",cap:1053208,belt:2106412,collar:1184794,mask:1053208,shirt:1316638,glove:789777,pants:1184795,boot:658190,lens:5111658,scale:.98,hp:2,speed:1,weapon:"machete",nvg:!0,silent:!0,noTorch:!0},warden:{name:"방패 덩치",cap:3948616,belt:5914656,collar:5909024,mask:2761504,shirt:6047282,glove:2760728,pants:3354682,boot:1512207,lens:16756784,scale:1.2,bulk:1.3,hp:6,speed:.74,weapon:"machete",boss:!0,helm:9212572,shield:!0,heavy:!0,noTorch:!0,armor:{head:1}},tracker:{name:"발자국 추적꾼",belt:3810324,collar:8006172,mask:8014384,shirt:5918768,glove:3811352,pants:4078124,boot:2759184,lens:16762960,scale:1.08,bulk:1.06,hp:4,speed:1,weapon:"crowbar_01",boss:!0,track:!0,hat:{color:6177318,band:10103836,wide:1.35},cape:4864548,armor:{chest:1}},shade:{name:"야간 사냥꾼",cap:723985,belt:1711396,collar:855571,mask:723985,shirt:987416,glove:526604,pants:855829,boot:460810,lens:5439342,scale:1.08,hp:6,speed:1.08,weapon:"antique_katana_01",boss:!0,nvg:4,silent:!0,mute:!0,noTorch:!0,hunt:!0,armor:{head:1,chest:1}},trapper:{name:"덫 사냥꾼",cap:7031340,belt:3022354,collar:5915176,mask:11039052,shirt:9187108,stripe:{b:2036754,freq:13,plaid:!0},glove:3351578,pants:4540980,boot:2759698,lens:16765040,scale:1.12,bulk:1.14,hp:5,speed:.95,weapon:"machete",boss:!0,trapper:!0,fur:10124372,traps:!0,armor:{chest:1}},burner:{name:"방화범",cap:2894896,belt:14198826,collar:2894896,mask:2894896,shirt:12737052,glove:1579034,pants:10504728,boot:1446416,lens:16752688,scale:1.1,bulk:1.12,hp:5,speed:.92,boss:!0,gasmask:!0,tank:12855322,fireproof:!0,thrower:!0,armor:{chest:1}},twinA:{name:"쌍둥이",cap:1513245,belt:9051164,collar:15789280,mask:15789280,half:1513245,nape:9051164,shirt:1776419,shirtHalf:15525850,glove:9051164,pants:15525850,pantsHalf:1776419,boot:1052692,lens:16730682,scale:1.04,bulk:.95,hp:4,speed:1.08,weapon:"antique_katana_01",boss:!0,pair:!0},twinB:{name:"쌍둥이",cap:15789280,belt:9051164,collar:1513245,mask:1513245,half:15789280,nape:9051164,shirt:15525850,shirtHalf:1776419,glove:9051164,pants:1776419,pantsHalf:15525850,boot:1052692,lens:16730682,scale:1.04,bulk:.95,hp:4,speed:1.08,weapon:"antique_katana_01",boss:!0,pair:!0},lurker:{name:"숨는 자",cap:1381916,belt:921364,collar:1381916,mask:14472902,shirt:1381916,glove:13814456,pants:1184538,boot:13814456,lens:657934,scale:1.1,bulk:.9,hp:3,speed:1.02,weapon:"vm_dagger",boss:!0,lurk:!0,silent:!0,mute:!0,noTorch:!0,hood:1776677},client:{name:"의뢰인",mask:14859080,nape:1578781,shirt:15986660,collar:15986660,belt:2759188,glove:1513244,pants:2039334,pstripe:{b:3420734,freq:34,axis:"x",duty:.3},boot:1183764,lens:657934,scale:1.12,bulk:1.06,hp:10,speed:1,weapon:"service_pistol",gun:!0,twice:!0,boss:!0,phases:3,armor:{head:1,chest:1},nvg2:4,hat:{color:15986660,band:11541532,wide:1,tall:1.75},tie:11541532},boss:{name:"흰 가면 두목",mask:15921126,nape:1841698,shirt:3420222,glove:9051164,pants:2762546,boot:1315350,lens:1052692,scale:1.1,bulk:1.08,hp:8,speed:.95,weapon:"service_pistol",gun:!0,boss:!0,hat:{color:2762288,band:9053216,wide:1},armor:{head:1,chest:1}}},rn=null,Nn={};function ua(i,e,t,n){let s=i.tracks.filter(r=>e.test(r.name)===t);return new Ji(n,i.duration,s)}function pg(i){if(rn)return;let e=i.scene,t=[];e.traverse(L=>{L.isSkinnedMesh&&t.push(L)});let n=t[0],s=n.skeleton.bones,r=null;i.userData.body.scene.traverse(L=>{L.isSkinnedMesh&&(r=L)});let a=r.geometry,o=r.skeleton.bones.map(L=>s.findIndex(k=>k.name===L.name)),c=a.attributes.skinIndex,l=a.attributes.skinWeight;for(let L=0;L<c.count;L++)for(let k=0;k<4;k++){let z=o[c.getComponent(L,k)];c.setComponent(L,k,z<0?0:z)}c.needsUpdate=!0,e.updateMatrixWorld(!0),i.userData.body.scene.updateMatrixWorld(!0),a.applyMatrix4(r.matrixWorld),a.applyMatrix4(n.matrixWorld.clone().invert());let h=new ps(a,null);h.name="body",n.parent.add(h),h.position.copy(n.position),h.quaternion.copy(n.quaternion),h.scale.copy(n.scale),h.updateMatrixWorld(!0),h.bind(n.skeleton,n.bindMatrix);for(let L of t)L.parent.remove(L);let u=a.index.array,f=a.attributes.position,d=new U,p=c.count,_=new Uint8Array(p),b=new on,m=new on,y=new Float32Array(p),g=[],v=new Uint16Array(p),S=new Float32Array(p*3),M=new Uint8Array(p),x=new Uint8Array(p),E=h.matrixWorld.clone().invert();for(let L=0;L<p;L++){let k=0,z=-1;for(let V=0;V<4;V++){let G=l.getComponent(L,V);G>z&&(z=G,k=c.getComponent(L,V))}v[L]=k,_[L]=KM(s[k].name),d.fromBufferAttribute(f,L).applyMatrix4(h.matrixWorld),S[L*3]=d.x,S[L*3+1]=d.y,S[L*3+2]=d.z,/upper_arm|forearm|hand|f_|thumb/.test(s[k].name)&&(M[L]=1),(/head/.test(s[k].name)||/neck/.test(s[k].name)&&d.y>1.5)&&(x[L]=1);{let V=d.y>Rh-gd*d.z;_[L]===0&&!V?_[L]=1:_[L]===1&&V&&!M[L]&&Math.abs(d.x)<.12&&(_[L]=0)}_[L]===3&&d.y<.29?_[L]=4:M[L]?_[L]=Math.abs(d.x)>.698?2:1:(_[L]===1||_[L]===3)&&(_[L]=d.y<.99?3:1)}ag(S,u,_,M);for(let L=0;L<p;L++)d.set(S[L*3],S[L*3+1],S[L*3+2]).applyMatrix4(E),f.setXYZ(L,d.x,d.y,d.z);f.needsUpdate=!0,a.computeVertexNormals(),og({P:S,idx:u.slice(),reg:_,armv:M,headv:x,si:Array.from({length:p*4},(L,k)=>c.getComponent(k>>2,k&3)),sw:Array.from({length:p*4},(L,k)=>l.getComponent(k>>2,k&3)),hips:s.findIndex(L=>L.name==="DEF-hips"),inv:E});for(let L=0;L<p;L++){let k=v[L];d.set(S[L*3],S[L*3+1],S[L*3+2]),y[L]=d.y,/head/.test(s[k].name)&&(b.expandByPoint(d),g.push(d.clone())),/spine003|spine002/.test(s[k].name)&&m.expandByPoint(d)}let w=b.min.y+(b.max.y-b.min.y)*.69;for(let L=0;L<c.count;L++)_[L]===0&&y[L]>w&&(_[L]=5);let T=[[],[],[],[],[],[]];for(let L=0;L<u.length;L+=3){let k=_[u[L]],z=_[u[L+1]],V=_[u[L+2]];T[k===z||k===V?k:z===V?z:k].push(u[L],u[L+1],u[L+2])}let A=[];a.clearGroups();let P=0;T.forEach((L,k)=>{a.addGroup(P,L.length,k);for(let z of L)A.push(z);P+=L.length}),a.setIndex(A),console.log("BODY bbox",new on().setFromBufferAttribute(f).min.toArray().map(L=>L.toFixed(2)).join(","),"head",b.min.toArray().map(L=>L.toFixed(2)).join(","),b.max.toArray().map(L=>L.toFixed(2)).join(","));let C=(L,k,z=.03)=>{let V=-9;for(let G of g)Math.abs(G.x-L)<z&&Math.abs(G.y-k)<z&&G.z>V&&(V=G.z);return V},D=b.min.y+(b.max.y-b.min.y)*.2,F={m:h.matrixWorld.clone(),c:[(b.min.x+b.max.x)/2,(D+w)/2+.012],r:[(b.max.x-b.min.x)*.46,(w-D)/2+.03],z:(b.min.z+b.max.z)/2};rn={root:e,hb:b,cb:m,surfZ:C,face:F,geo:a,regions:T};for(let L of i.animations)Nn[L.name]=L;for(let L of["Walk_Loop","Idle_Loop","Crouch_Fwd_Loop","Crouch_Idle_Loop","Jog_Fwd_Loop","Sprint_Loop","Walk_Formal_Loop","Idle_Talking_Loop","Interact"])Nn[L+"_noL"]=ua(Nn[L],dg,!1,L+"_noL"),Nn[L+"_noR"]=ua(Nn[L],Ch,!1,L+"_noR"),Nn[L+"_noLR"]=ua(Nn[L+"_noL"],Ch,!1,L+"_noLR");Nn.TorchL=ua(Nn.Idle_Torch_Loop,dg,!0,"TorchL"),Nn.HoldR=ua(Nn.Sword_Idle,Ch,!0,"HoldR"),Nn.AimR=ua(Nn.Pistol_Aim_Neutral,Ch,!0,"AimR")}var xd={};function jM(i){if(xd[i])return xd[i];let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),xd[i]=ei(new ds({map:new ui(e),color:i,transparent:!0,blending:Qn,depthWrite:!1,opacity:.9}),"none")}var YM=new Nt(.036,.04,.04,14),JM=new di(.029,14);function mg(i){let e=_d[i],t=dh(rn.root),n={type:i,T:e,root:t,bones:{},items:{}},s;t.traverse(w=>{w.isSkinnedMesh&&(w.frustumCulled=!1,s=w),w.isBone&&(n.bones[w.name]=w)});let r=e.nape!=null?Object.assign({color:e.nape},rn.face):null,a=[{color:e.mask,half:e.half,face:r},{color:e.shirt,stripe:e.stripe,half:e.shirtHalf},{color:e.glove},{color:e.pants,half:e.pantsHalf,stripe:e.pstripe},{color:e.boot},{color:e.cap??e.mask}],o=fg(i),c=ug(i,e,rn.geo,rn.regions.map((w,T)=>({idx:w,mat:a[T]})));n.mats=[],c.forEach((w,T)=>{let A=Ie(Object.assign({rim:.45},w.mat));if(n.mats.push(A),!T){s.geometry=w.geo,s.material=A;return}let P=new ps(w.geo,A);P.frustumCulled=!1,P.position.copy(s.position),P.quaternion.copy(s.quaternion),P.scale.copy(s.scale),s.parent.add(P),P.updateMatrixWorld(!0),P.bind(s.skeleton,s.bindMatrix)}),n.body=s,t.updateMatrixWorld(!0);let l=n.bones,h=l["DEF-head"],u=rn.hb,f=(u.min.x+u.max.x)/2,d=u.max.y-u.min.y,p=u.max.x-u.min.x,_=u.max.z-u.min.z,b=u.min.y+d*.56,m=new at;t.add(m);let y=Ie({color:1381658,rim:.4}),g=e.nvg2?new at:m;if(e.nvg2&&(m.add(g),g.visible=!1,n.items.nvg=g),e.nvg||e.nvg2){n.nvgLens=[],n.nvgGlow=[];let w=(e.nvg||e.nvg2)===4,T=w?[-.068,-.026,.026,.068]:[-.034,.034],A=rn.surfZ(f,b),P=w?.085:.1;for(let L of T){let k=Math.abs(L)>.05,z=A+(k?-.012:.006),V=new at;V.position.set(f+L,b+.004,z),V.rotation.y=k?Math.sign(L)*.42:0,g.add(V);let G=new Z(new Nt(.019,.024,P,12),y);G.rotation.x=-Math.PI/2,G.position.z=P/2,V.add(G);let j=new Z(new Sn(.0225,.005,5,14),y);j.position.z=P,V.add(j);let Q=new Z(new di(.0205,14),Wn({color:e.lens}));if(Q.position.z=P+.002,V.add(Q),n.nvgLens.push(Q),!k){let ge=new Gs(jM(e.lens));ge.position.z=P+.03,ge.scale.setScalar(.17),V.add(ge),n.nvgGlow.push(ge)}}let C=new Z(new yt(.05,.075,.035),y);C.position.set(f,b+.062,A+.012),g.add(C);let D=new Z(new yt(w?.15:.085,.022,.03),y);D.position.set(f,b+.026,A+.022),g.add(D);let F=new Z(new Sn(p/2+.006,.012,6,20),y);F.rotation.x=Math.PI/2-.12,F.scale.y=_/p,F.position.set(f,b+.055,(u.min.z+u.max.z)/2),g.add(F)}if(e.gasmask){for(let D of[-1,1]){let F=f+D*.042,L=rn.surfZ(F,b),k=new Z(new Nt(.043,.046,.03,16),y);k.rotation.x=Math.PI/2,k.position.set(F,b+.004,L+.008),m.add(k);let z=new Z(new di(.034,16),Wn({color:e.lens}));z.position.set(F,b+.004,L+.0245),m.add(z)}let w=b-.078,T=rn.surfZ(f,w),A=new Z(new Nt(.046,.04,.075,16),Ie({color:5988184,rim:.4}));A.rotation.x=Math.PI/2+.35,A.position.set(f,w,T+.045),m.add(A);let P=new Z(new Nt(.036,.036,.012,14),y);P.rotation.x=A.rotation.x,P.position.set(f,w-.016,T+.088),m.add(P);let C=new Z(new Sn(p/2+.005,.012,6,20),y);C.rotation.x=Math.PI/2,C.scale.y=_/p,C.position.set(f,b+.01,(u.min.z+u.max.z)/2),m.add(C)}else if(!e.nvg)if(e.lurk){let w=Wn({color:657934});for(let P of[-1,1]){let C=f+P*.036,D=new Z(new di(.024,14),w);D.scale.set(1,1.35,1),D.position.set(C,b,rn.surfZ(C,b)+.006),m.add(D)}let T=b-.075,A=new Z(new Mn(.075,.011),w);A.position.set(f,T,rn.surfZ(f,T)+.007),m.add(A);for(let P=-3;P<=3;P++){let C=new Z(new Mn(.004,.026),w);C.position.set(f+P*.011,T,rn.surfZ(f,T)+.008),m.add(C)}}else if(e.hat){for(let D of[-1,1]){let F=f+D*.036,L=rn.surfZ(F,b),k=new Z(new di(.02,10),Wn({color:e.track?e.lens:526348}));k.scale.set(1.3,.75,1),k.position.set(F,b,L+.004),m.add(k)}if(e.phases){let D=b-.07,F=new Z(new Sn(.04,.006,5,16,Math.PI*.8),Wn({color:1707272}));F.rotation.z=Math.PI*1.1,F.position.set(f,D+.024,rn.surfZ(f,D)+.004),m.add(F)}let w=new at;m.add(w),n.items.hat=w;let T=e.hat.tall||1,A=[[0,.12*T],[.085,.118*T],[.095,.1*T],[.098,.03],[.1,0],[.17,-.004],[.175,0],[.17,.008],[.1,.012]].map(D=>new le(D[0]>.15?D[0]*e.hat.wide:D[0],D[1])),P=new Z(new yi(A,18),Ie({color:e.hat.color,side:pt,rim:.4}));P.scale.set(1,1,_/p*1.02),P.position.set(f,u.min.y+d*.74,(u.min.z+u.max.z)/2),P.rotation.x=-.08,w.add(P);let C=new Z(new Nt(.1,.101,.03,18,1,!0),Ie({color:e.hat.band}));C.scale.z=_/p,C.position.set(f,u.min.y+d*.76,(u.min.z+u.max.z)/2),w.add(C)}else{for(let T of[-1,1]){let A=f+T*.037,P=rn.surfZ(A,b),C=new Z(YM,y);C.rotation.x=Math.PI/2,C.position.set(A,b,P+.008),m.add(C);let D=new Z(JM,Wn({color:e.lens}));D.position.set(A,b,P+.03),m.add(D)}let w=new Z(new Sn(p/2+.004,.014,6,20),y);w.rotation.x=Math.PI/2,w.scale.y=_/p,w.position.set(f,b,(u.min.z+u.max.z)/2),m.add(w)}if(e.hood){let w=p/2+.022,T=(u.min.z+u.max.z)/2-.006,A=Ie({color:e.hood,side:pt,rim:.4}),P=new Z(new yi([[0,w*1.36],[w*.5,w*1.25],[w*.86,w*.92],[w*1.02,w*.4],[w*1.05,-w*.3],[w*1.12,-w*1],[w*1.35,-w*1.5]].map(C=>new le(C[0],C[1])),22,.78,Math.PI*2-1.56),A);P.scale.z=_/p,P.position.set(f,u.min.y+d*.56,T),m.add(P)}if(e.fur){let w=Ie({color:e.fur,rim:.5}),T=(u.min.z+u.max.z)/2,A=u.min.y+d*.72;for(let P=0;P<13;P++){let C=P/13*6.283,D=new Z(new qi(.034,0),w);D.rotation.set(P,P*2,0),D.position.set(f+Math.sin(C)*(p/2+.012),A,T+Math.cos(C)*(_/2+.012)),m.add(D)}for(let P of[-1,1]){let C=new Z(new yt(.02,.1,.07),w);C.position.set(f+P*(p/2+.012),A-.075,T-.004),C.rotation.z=P*.12,m.add(C)}}if(e.helm){let w=new at;w.name="helm",m.add(w),n.items.helm=w;let T=Ie({color:e.helm,side:pt,rim:.5}),A=p/2+.016,P=u.min.y+d*.6,C=(u.min.z+u.max.z)/2,D=new Z(new yi([[0,A*1.22],[A*.42,A*1.14],[A*.8,A*.84],[A,A*.36],[A*1.03,0],[A*1.2,-.012],[A*1.2,-.022],[A*1.02,-.016]].map(L=>new le(L[0],L[1])),18),T);D.scale.z=_/p,D.position.set(f,P,C),w.add(D);let F=new Z(new yt(.026,.1,.016),T);F.position.set(f,P-.055,rn.surfZ(f,b)+.012),w.add(F)}for(let w of[...m.children])h.attach(w);let v=rn.cb,S=l["DEF-spine003"];if(!e.hat&&!e.hood&&!e.fur){let w=u.min.y+d*.69,T=Ie({color:e.cap??e.mask,rim:.4}),A=new Z(new Sn(p/2+.003,.017,6,22),T);A.rotation.x=Math.PI/2,A.scale.y=_/p,A.position.set(f,w,(u.min.z+u.max.z)/2-.004),t.add(A),h.attach(A)}{let w=l["DEF-neck"],T=w.getWorldPosition(new U);if(!o){let C=new Z(new Sn(.066,.02,6,16),Ie({color:e.collar??e.shirt,rim:.4}));C.rotation.x=Math.PI/2-.15,C.position.set(T.x,T.y+.035,T.z+.012),t.add(C),w.attach(C)}let A=l["DEF-hips"],P=A.getWorldPosition(new U);if(!o){let C=new Z(new Sn(.168,.022,6,22),Ie({color:e.belt??2760728,rim:.4}));C.rotation.x=Math.PI/2,C.scale.set(1,.7,1.25),C.position.set(P.x,P.y+.065,P.z+.006),t.add(C),A.attach(C);let D=new Z(new yt(.05,.04,.016),Ie({color:13213760}));D.position.set(P.x,P.y+.065,P.z+.128),t.add(D),A.attach(D)}}if(e.cape){let w=l["DEF-neck"].getWorldPosition(new U),T=new Z(new yi([[.07,.05],[.13,.03],[.225,-.05],[.265,-.17],[.29,-.33],[.283,-.335],[.255,-.18]].map(A=>new le(A[0],A[1])),20),Ie({color:e.cape,side:pt,rim:.4}));T.scale.z=.8,T.position.set(w.x,w.y,w.z-.005),t.add(T),S.attach(T)}if(e.fur){let w=l["DEF-neck"].getWorldPosition(new U),T=Ie({color:e.fur,rim:.5});for(let A=0;A<15;A++){let P=A/15*6.283,C=new Z(new qi(.052,0),T);C.rotation.set(A*1.7,A,0),C.position.set(w.x+Math.sin(P)*.115,w.y+.012-Math.cos(P)*.012,w.z+Math.cos(P)*.095),t.add(C),S.attach(C)}}if(e.traps){let w=l["DEF-hips"],T=w.getWorldPosition(new U),A=Ie({color:10134188,rim:.4});for(let[P,C,D]of[[.17,.03,1.4],[-.17,.02,-1.4],[.02,-.17,3.1]]){let F=new at,L=new Z(new Sn(.085,.012,5,14),A);F.add(L);for(let k=0;k<10;k++){let z=k/10*6.283,V=new Z(new $a(.011,.04,4),A);V.position.set(Math.cos(z)*.068,Math.sin(z)*.068,0),V.rotation.z=z+Math.PI/2,F.add(V)}F.position.set(T.x+P,T.y-.05,T.z+C),F.rotation.y=D,t.add(F),w.attach(F)}}if(e.tank){let w=new at,T=Ie({color:e.tank,rim:.5}),A=Ie({color:2763310}),P=new Z(new Nt(.115,.115,.36,16),T);w.add(P);for(let L of[-.12,.12]){let k=new Z(new Nt(.119,.119,.026,16),A);k.position.y=L,w.add(k)}let C=new Z(new Hn(.113,14,6,0,6.283,0,1.571),T);C.scale.y=.4,C.position.y=.18,w.add(C);let D=new Z(new Nt(.022,.022,.05,8),A);D.position.y=.24,w.add(D);let F=new Z(new di(.06,3),Wn({color:16765498}));F.position.set(0,0,-.121),F.rotation.set(0,Math.PI,Math.PI/6),w.add(F),w.position.set((v.min.x+v.max.x)/2,(v.min.y+v.max.y)/2-.03,v.min.z-.125),t.add(w),S.attach(w),n.items.tank=w}if(e.tie&&!o){let w=Ie({color:e.tie}),T=(v.min.x+v.max.x)/2,A=v.max.z+.006,P=new Z(new yt(.04,.035,.02),w);P.position.set(T,v.max.y-.045,A-.012);let C=new Z(new yt(.046,.21,.012),w);C.position.set(T,v.max.y-.16,A+.004);for(let D of[P,C])t.add(D),S.attach(D)}let M=new Z(new qi(.2,1),Ie({color:12101752,rim:.4}));M.scale.set(1,1.25,.85),M.position.set((v.min.x+v.max.x)/2,(v.min.y+v.max.y)/2-.05,v.min.z-.2),t.add(M),S.attach(M),M.visible=!1,n.items.sack=M;let x=l["DEF-handR"],E=l["DEF-handL"];if(e.weapon){let w=Bo(e.weapon);if(w){let T=new at;x.add(T);let A=1/x.getWorldScale(new U).x;T.scale.setScalar(A),e.gun?(w.rotation.set(0,Math.PI/2,0),w.position.set(0,0,0),T.rotation.set(Math.PI/2,0,0),T.position.set(0,.1*A/A,.03)):(w.position.set(0,.12,0),T.rotation.set(Math.PI/2,0,0),T.position.set(0,.08,.02)),T.add(w),n.items.weapon=T}}{let w=new at;E.add(w);let T=1/E.getWorldScale(new U).x;w.scale.setScalar(T);let A=new Z(new Nt(.022,.022,.16,10),y),P=new Z(new Nt(.036,.024,.05,12),Ie({color:9080730}));P.position.y=.1;let C=new Z(new di(.032,12),Wn({color:16773824}));C.rotation.x=-Math.PI/2,C.position.y=.127;let D=new Z(new _t,ei(new jt({color:16773296,vertexColors:!0,transparent:!0,opacity:.2,blending:Qn,depthWrite:!1,side:pt}),"none"));D.renderOrder=3;let F=new at;F.add(A,P,C,D),w.add(F),w.position.set(0,.07,.02),w.rotation.set(0,0,0),n.items.torch=w,n.items.cone=D,n.items.torchTip=C,e.noTorch&&(w.visible=!1)}if(e.shield){let w=Bo("kite_shield");if(w){let T=new at;w.scale.set(1.12,1,1.1),T.add(w),n.items.shield=T}}{let w=new Set([...Object.values(n.items).filter(Boolean),...n.nvgLens||[]]);for(let T in l)bd(l[T],i,T,w);for(let T in n.items)n.items[T]&&T!=="weapon"&&T!=="cone"&&T!=="torchTip"&&n.items[T].children&&bd(n.items[T],i,T,w)}if(e.bulk)for(let w of["DEF-upper_armL","DEF-upper_armR","DEF-spine003","DEF-spine002","DEF-thighL","DEF-thighR"]){let T=l[w];T&&(T.userData.bulk=e.bulk)}return t.scale.setScalar(e.scale),n.mixer=new go(t),n.act={},n.action=w=>n.act[w]||(n.act[w]=n.mixer.clipAction(Nn[w])),n.headBone=h,n.handR=x,n.handL=E,n.chest=S,n.hips=l["DEF-hips"],n}var cr={H:"나",K:"칼잡이",B:"덩치",G:"총잡이"},ss={push:{name:"밀치기",cost:1,need:"target",desc:"옆 칸의 상대를 한 칸 민다. 밀린 상대는 이 칸에서 행동을 못 한다. 벽이나 다른 상대에 부딪히면 피해 2."},strike:{name:"일격",cost:1,need:"target",desc:"옆 칸의 상대에게 피해 6."},swap:{name:"자리 바꾸기",cost:1,need:"target",desc:"옆 칸의 상대와 자리를 바꾼다."},step:{name:"한 걸음",cost:1,need:"dir",desc:"빈 옆 칸으로 움직인다."},lure:{name:"유인",cost:1,need:"target",desc:"같은 줄에 떨어져 있는 상대를 내 옆 칸까지 부른다."},duck:{name:"숙이기",cost:1,need:null,desc:"이 칸에서 나를 노린 공격이 머리 위로 지나간다."}},bg=[[0,-1],[1,0],[0,1],[-1,0]],ZM=[[null,"B","G","K"],["K",null,"B","G"],["G","K",null,"B"],["B","G","K",null]],Ph=(i,e,t,n,s)=>({c:i,r:e,hp:t,max:n,face:s,alive:!0}),$M={actors:{H:Ph(1,1,10,10,[1,0]),G:Ph(0,1,5,5,[1,0]),K:Ph(1,0,6,6,[0,1]),B:Ph(5,1,8,8,[-1,0])}},fa={strike:6,bump:2};function Md(){return JSON.parse(JSON.stringify($M))}var qo=i=>JSON.parse(JSON.stringify(i)),vd=(i,e)=>i.r===e.r&&i.c!==e.c?[Math.sign(e.c-i.c),0]:i.c===e.c&&i.r!==e.r?[0,Math.sign(e.r-i.r)]:null,gg=(i,e,t)=>{for(let n=e.c+t[0],s=e.r+t[1];vs(n,s);n+=t[0],s+=t[1]){let r=is(i,n,s);if(r)return r}return null},vs=(i,e)=>i>=0&&i<6&&e>=0&&e<3,is=(i,e,t)=>{for(let n in i.actors){let s=i.actors[n];if(s.alive&&s.c===e&&s.r===t)return n}return null},QM=(i,e)=>Math.abs(i.c-e.c)+Math.abs(i.r-e.r)===1,yd=i=>["G","K","B"].filter(e=>i.actors[e].alive);function Ih(i,e){let t=i.actors.H;return t.alive?e==="duck"?[{}]:e==="push"||e==="strike"||e==="swap"?yd(i).filter(n=>QM(t,i.actors[n])).map(n=>({target:n})):e==="step"?bg.filter(n=>vs(t.c+n[0],t.r+n[1])&&!is(i,t.c+n[0],t.r+n[1])).map(n=>({dir:n})):e==="lure"?yd(i).filter(n=>{let s=i.actors[n],r=s.c-t.c,a=s.r-t.r;if(r!==0&&a!==0||Math.abs(r)+Math.abs(a)<2)return!1;let o=Math.abs(r)+Math.abs(a),c=Math.sign(r),l=Math.sign(a);for(let h=1;h<o;h++)if(is(i,t.c+c*h,t.r+l*h))return!1;return!0}).map(n=>({target:n})):[]:[]}var eS=(i,e)=>(i.target||null)===(e.target||null)&&(i.dir?i.dir.join():"")===(e.dir?e.dir.join():"");function Lh(i,e){let t=qo(i),n=t.actors.H,s=ZM[e%4].map(r=>{let a=r&&t.actors[r];if(!a||!a.alive)return null;let o=vd(a,n),c=Math.abs(a.c-n.c)+Math.abs(a.r-n.r);o&&(a.face=o);let l=o&&gg(t,a,o)==="H";if(r==="K"&&l&&c===1)return{who:r,type:"slash",dmg:4,name:"베기"};if(r==="K"&&l&&c<=3)return{who:r,type:"charge",range:2,dmg:4,name:"달려들어 베기"};if(r==="B"&&l)return{who:r,type:"charge",range:9,dmg:8,name:"돌진"};if(r==="G"&&l)return{who:r,type:"shoot",dmg:6,name:"쏘기"};let h=null;for(let u=1;u<=2;u++)for(let f of bg){let d=!0;for(let v=1;v<=u;v++)(!vs(a.c+f[0]*v,a.r+f[1]*v)||is(t,a.c+f[0]*v,a.r+f[1]*v))&&(d=!1);if(!d)continue;let p={c:a.c+f[0]*u,r:a.r+f[1]*u},_=vd(p,n),b=qo(t);b.actors[r].c=p.c,b.actors[r].r=p.r;let m=_&&gg(b,b.actors[r],_)==="H",y=Math.abs(p.c-n.c)+Math.abs(p.r-n.r),g=(m?100:0)+y*(r==="G"?1:-2)-u;(y<c||m)&&(!h||g>h.score)&&(h={score:g,dir:f,n:u})}return h?{who:r,type:"move",dir:h.dir,n:h.n,name:"자리 옮김"}:{who:r,type:"wait",name:"노려봄"}});return{state:t,intents:s}}var Sd=()=>Lh(Md(),0);function Xo(i,e=Sd()){let t=qo(e.state),n={panels:[],kills:[],taken:0,heroDown:!1},s=(r,a)=>{let o=t.actors[r];return o.hp-=a,r==="H"&&(n.taken+=a),o.hp<=0&&o.alive?(o.alive=!1,o.hp=0,r==="H"?n.heroDown=!0:n.kills.push(r),!0):!1};for(let r=0;r<4;r++){let a=qo(t),o=[],c={duck:!1,stagger:{}},l=i[r],h=t.actors.H;if(l)if(!Ih(t,l.card).some(d=>eS(d,l)))o.push({t:"fizzle",card:l.card});else if(l.card==="duck")c.duck=!0,o.push({t:"duck"});else if(l.card==="step"){let d=[h.c,h.r];h.c+=l.dir[0],h.r+=l.dir[1],h.face=l.dir.slice(),o.push({t:"step",from:d,to:[h.c,h.r],dir:l.dir.slice()})}else{let d=t.actors[l.target],p=[Math.sign(d.c-h.c),Math.sign(d.r-h.r)];if(h.face=p.slice(),l.card==="strike"){let _=s(l.target,fa.strike);o.push({t:"strike",target:l.target,dmg:fa.strike,ko:_})}else if(l.card==="swap"){let _=[h.c,h.r],b=[d.c,d.r];[h.c,h.r]=b,[d.c,d.r]=_,h.face=[-p[0],-p[1]],o.push({t:"swap",target:l.target,a:_,b})}else if(l.card==="lure"){let _=[d.c,d.r];d.c=h.c+p[0],d.r=h.r+p[1],d.face=[-p[0],-p[1]],o.push({t:"lure",target:l.target,from:_,to:[d.c,d.r]})}else if(l.card==="push"){let _=[d.c,d.r],b=[d.c+p[0],d.r+p[1]],m={t:"push",target:l.target,from:_,to:_,dir:p,bump:null,dmg:[],ko:[]},y=g=>{m.dmg.push([g,fa.bump]),s(g,fa.bump)&&m.ko.push(g)};if(!vs(b[0],b[1]))m.bump="wall",y(l.target);else{let g=is(t,b[0],b[1]);g?(m.bump=g,y(l.target),y(g)):(d.c=b[0],d.r=b[1],m.to=b)}c.stagger[l.target]=!0,o.push(m)}}let u=e.intents[r],f=u&&t.actors[u.who];if(f&&f.alive){if(c.stagger[u.who])o.push({t:"stagger",who:u.who});else if(u.type==="wait")o.push({t:"wait",who:u.who});else if(u.type==="move"){let d=[f.c,f.r];for(let _=0;_<u.n;_++){let b=f.c+u.dir[0],m=f.r+u.dir[1];if(!vs(b,m)||is(t,b,m))break;f.c=b,f.r=m}let p=vd(f,h);p&&h.alive&&(f.face=p),o.push({t:"move",who:u.who,from:d,to:[f.c,f.r]})}else if(u.type==="charge"){let d=[f.c,f.r],p={t:"charge",who:u.who,from:d,to:d,victim:null,dmg:0,ko:!1,wall:!1,selfDmg:0,miss:null,moved:0,short:u.range<9};for(;;){let _=f.c+f.face[0],b=f.r+f.face[1];if(!vs(_,b)){p.wall=!0;break}let m=is(t,_,b);if(m){m==="H"&&c.duck?p.miss="duck":p.victim=m;break}if(p.moved>=u.range){p.miss="empty";break}f.c=_,f.r=b,p.moved++}p.to=[f.c,f.r],p.victim?(p.dmg=u.dmg,p.ko=s(p.victim,u.dmg)):p.wall&&p.moved>0&&!p.short&&(p.selfDmg=fa.bump,p.ko=s(u.who,fa.bump)),o.push(p)}else if(u.type==="shoot"){let d={t:"shoot",who:u.who,from:[f.c,f.r],victim:null,dmg:0,ko:!1,over:!1,end:null},p=f.c+f.face[0],_=f.r+f.face[1];for(;vs(p,_);p+=f.face[0],_+=f.face[1]){let b=is(t,p,_);if(b==="H"&&c.duck){d.over=!0;continue}if(b){d.victim=b;break}}d.end=[p,_],d.victim&&(d.dmg=u.dmg,d.ko=s(d.victim,u.dmg)),o.push(d)}else if(u.type==="slash"){let d=[f.c+f.face[0],f.r+f.face[1]],p={t:"slash",who:u.who,cell:d,victim:null,dmg:0,ko:!1,miss:null},_=vs(d[0],d[1])?is(t,d[0],d[1]):null;_==="H"&&c.duck?p.miss="duck":_?(p.victim=_,p.dmg=u.dmg,p.ko=s(_,u.dmg)):p.miss="empty",o.push(p)}}n.panels.push({before:a,events:o,after:qo(t),duck:c.duck})}return n.final=t,n.allDown=yd(t).length===0,n}var wd=(i,e,t=Sd())=>Xo(i,t).panels[e].before;function xg(i=Sd()){let e=[],t=(n,s,r)=>{if(n===4){e.push(s);return}if(t(n+1,[...s,null],r),r.length>=3)return;let a=wd([...s,null,null,null,null].slice(0,4),n,i);for(let o in ss)if(!r.includes(o))for(let c of Ih(a,o))t(n+1,[...s,{card:o,...c}],[...r,o])};return t(0,[],[]),e}var Td=document.documentElement.dataset.base||"../../";Tm(Td);var Sg=new URLSearchParams(location.search),Rt=i=>document.getElementById(i),Ss=960,ws=600,kh=Math.PI,fr=(i,e,t)=>Math.max(e,Math.min(t,i)),da=i=>fr(i,0,1),lr=i=>(i=da(i),i*i*(3-2*i)),wg=i=>1-Math.pow(1-da(i),3),Fn=(i,e,t)=>i+(e-i)*t,Gt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.innerHTML=t),n};{let i=document.createElement("style");i.textContent=`@font-face{font-family:BHS;src:url(${Td}a/font/bhs-ko.woff2) format('woff2');unicode-range:U+1100-11FF,U+3130-318F,U+AC00-D7AF}@font-face{font-family:BHS;src:url(${Td}a/font/bhs-la.woff2) format('woff2');unicode-range:U+0000-00FF}`,document.head.append(i)}var Eg=new ch({preserveDrawingBuffer:!0}),Yo=Eg.domElement;Yo.id="gl";document.body.appendChild(Yo);var Cd=new fh(Eg);Cd.setSize(Ss,ws,1);Yo.style.width="96px";Yo.style.height="60px";document.documentElement.dataset.manorTheme="original";Cd.thick=1.5;var ys=new zs;ys.userData.clear=724506;var Ms=new Zt(40,Ss/ws,.05,60);_d.hero={name:"나",cap:2759702,mask:15317136,shirt:15909424,collar:13777450,belt:3811868,glove:16052194,pants:2831184,boot:1709330,lens:1447452,scale:1,noTorch:!0};var jo={},ur,ma,zt=i=>15.5-1.1*i,Lt=i=>12.6-1.1*i,Ko=i=>Math.atan2(-i[0],-i[1]),tS={H:"Idle_Loop",K:"Sword_Idle",B:"Sword_Idle",G:"Pistol_Idle_Loop"},_g=2.39;function nS(i,e,t,n,s){i.mixer.stopAllAction();for(let[r,a,o=1]of e){if(o<=.001)continue;let c=i.action(r),l=/Loop|Idle|Aim/.test(r);c.reset(),c.setLoop(l?Ql:$l,1/0),c.clampWhenFinished=!0;let h=c.getClip().duration;c.time=l?(a%h+h)%h:Math.max(0,Math.min(h-.002,a)),c.setEffectiveWeight(o),c.play()}i.mixer.update(0),i.root.position.set(t,0,n),i.root.rotation.y=s,i.root.updateMatrixWorld(!0)}function Tg(i){Ms.fov=i.fov,Ms.aspect=Ss/ws,Ms.updateProjectionMatrix(),Ms.position.set(...i.pos),Ms.lookAt(...i.tgt),Ms.updateMatrixWorld(!0)}var hr=(i,e,t,n,s,r)=>{if(t<0)return;let a=i[e];n?(a.deadAt==null||s<a.deadAt)&&(a.deadAt=s):a.clips=t<.33?[["Hit_Chest",t]]:[[a.base,r]]},iS={B:["쾅!!","red"],K:["서걱!","red"]};function sS(i,e){let t=e.before.actors,n=e.after.actors;if(i.t==="duck")return{dur:.5,key:.35,w:.6,apply(s,r,a){let o=lr(r/.22),c=s.H;c.clips=[["Idle_Loop",a,1-o],["Crouch_Idle_Loop",a,o]],r>=.22&&(c.base="Crouch_Idle_Loop")},fx:[{u:.05,snd:[["cloth",.5]]}]};if(i.t==="step"){let s=i.from,r=i.to,a=Ko(i.dir);return{dur:.6,key:.24,w:1,apply(o,c,l){let h=lr(c/.45),u=o.H;u.x=Fn(zt(s[0]),zt(r[0]),h),u.z=Fn(Lt(s[1]),Lt(r[1]),h),u.yaw=a,u.clips=h<1?[["Jog_Fwd_Loop",c*1.5]]:[[u.base,l]]},fx:[{u:.04,snd:[["boot",.5]]},{u:.26,snd:[["boot",.5]]}]}}if(i.t==="swap"){let s=i.a,r=i.b,a=i.target,o=zt(r[0])-zt(s[0]),c=Lt(r[1])-Lt(s[1]),l=-c*.36,h=o*.36,u=Ko(n.H.face);return{dur:.85,key:.3,w:1,apply(f,d,p){let _=lr(d/.62),b=Math.sin(kh*_),m=f.H,y=f[a];m.x=Fn(zt(s[0]),zt(r[0]),_)+l*b,m.z=Fn(Lt(s[1]),Lt(r[1]),_)+h*b,y.x=Fn(zt(r[0]),zt(s[0]),_)-l*b,y.z=Fn(Lt(r[1]),Lt(s[1]),_)-h*b,m.yaw=_<1?Math.atan2(o,c):u,m.clips=_<1?[["Jog_Fwd_Loop",d*1.6]]:[[m.base,p]],y.clips=_<1?[["Hit_Chest",.1+.12*b]]:[[y.base,p]]},fx:[{u:.18,type:"sfx",text:"휙!",cls:"sm",id:"H",snd:[["swing",.7]]}]}}if(i.t==="push"){let s=i.target,r=i.from,a=i.dir,o=-a[0]*1.1,c=-a[1]*1.1,l=.25,h=!i.bump,u=i.ko,f=Math.atan2(o,c),d=[{u:.05,snd:[["swing",.6]]},{u:l,type:"sfx",text:"퍽!",cls:"",id:s,shake:1,snd:[["hitb",.9],["oof",.5]]}];i.bump&&d.push({u:l+.16,type:"sfx",text:"쿵!",cls:"wh sm",id:i.bump==="wall"?s:i.bump,dy:.12,shake:1,snd:[["thunk",.9]]});for(let[p,_]of i.dmg)d.push({u:l+.18,type:"dmg",text:"-"+_,id:p});return u.length&&d.push({u:l+1,snd:[["fall",.8]]}),{dur:1.05+(u.length?.9:0),key:l+(i.bump?.22:.12),w:u.length?3:i.bump?2:1,apply(p,_,b,m){let y=p.H,g=p[s],v=_-l,S=_-.05,M=lr(S/.1)*(1-lr((S-.7)/.16));if(y.yaw=f,y.clips=[[y.base,b,1-M],["Punch_Jab",S,M]],v>=0){let x=h?wg(v/.45):.42*Math.sin(kh*da(v/.42));g.x=zt(r[0])+o*x,g.z=Lt(r[1])+c*x,hr(p,s,v,u.includes(s),m+l,b),i.bump&&i.bump!=="wall"&&hr(p,i.bump,v-.16,u.includes(i.bump),m+l+.16,b)}},fx:d}}if(i.t==="strike"){let s=i.target,r=.43,a=[{u:.3,snd:[["swing",.8]]},{u:r,type:"sfx",text:"빡!",cls:"red",id:s,shake:1,lines:i.ko,snd:[["hitb",1],["bone",.6],["oof",.6]]},{u:r+.05,type:"dmg",text:"-"+i.dmg,id:s}];return i.ko&&a.push({u:r+.95,snd:[["fall",.8]]}),{dur:1.15+(i.ko?.9:0),key:r+.08,w:i.ko?3:2,apply(o,c,l,h){let u=o.H,f=o[s],d=c-.1,p=lr(d/.1)*(1-lr((d-.8)/.15));u.yaw=Math.atan2(f.x-u.x,f.z-u.z),u.clips=[[u.base,l,1-p],["Punch_Cross",d,p]],hr(o,s,c-r,i.ko,h+r,l)},fx:a}}if(i.t==="lure"){let s=i.target,r=i.from,a=i.to,o=Math.abs(r[0]-a[0])+Math.abs(r[1]-a[1]),c=.26*o+.12,l=Math.atan2(zt(a[0])-zt(r[0]),Lt(a[1])-Lt(r[1])),h=Ko(n[s].face);return{dur:.45+c+.2,key:.3,w:1,apply(u,f,d){let p=u.H,_=u[s],b=da((f-.4)/c);p.yaw=Math.atan2(_.x-p.x,_.z-p.z),p.clips=f<.7?[["Idle_Talking_Loop",f]]:[[p.base,d]],_.x=Fn(zt(r[0]),zt(a[0]),b),_.z=Fn(Lt(r[1]),Lt(a[1]),b),_.yaw=b>0&&b<1?l:b>=1?h:_.yaw,_.clips=b>0&&b<1?[["Jog_Fwd_Loop",f*1.4]]:[[_.base,d]]},fx:[{u:.05,type:"bub",text:"어이!",id:"H"},{u:.45,snd:[["boot",.5]]},{u:.7,snd:[["boot",.5]]}]}}if(i.t==="fizzle")return t.H.alive?{dur:.75,key:.3,w:.4,apply(s,r,a){s.H.clips=r<.7?[["Idle_Talking_Loop",r]]:[[s.H.base,a]]},fx:[{u:.1,type:"bub",text:"…?",id:"H"}]}:null;if(i.t==="stagger")return{dur:.75,key:.3,w:.8,apply(s,r,a){s[i.who].clips=r<.7?[["Hit_Chest",.1+.06*Math.sin(r*9)]]:[[s[i.who].base,a]]},fx:[{u:.08,type:"bub",text:"윽…",id:i.who}]};if(i.t==="wait")return{dur:.55,key:.2,w:.2,apply(){},fx:[{u:.05,type:"bub",text:"…",id:i.who}]};if(i.t==="move"){let s=i.who,r=i.from,a=i.to,o=Math.abs(r[0]-a[0])+Math.abs(r[1]-a[1]),c=.3*o+.05,l=o?Math.atan2(zt(a[0])-zt(r[0]),Lt(a[1])-Lt(r[1])):0,h=Ko(n[s].face);return{dur:c+.3,key:c*.5,w:.5,apply(u,f,d){let p=u[s],_=o?da(f/c):1;p.x=Fn(zt(r[0]),zt(a[0]),_),p.z=Fn(Lt(r[1]),Lt(a[1]),_),p.yaw=_<1?l:h,p.clips=_<1?[["Jog_Fwd_Loop",f*1.4]]:[[p.base,d]]},fx:o?[{u:.05,snd:[["boot",.5]]},{u:.32,snd:[["boot",.5]]}]:[]}}if(i.t==="charge"){let s=i.who,r=i.from,a=i.to,o=i.moved?Math.max(.3,.16*i.moved):0,c=i.wall&&!i.short&&i.moved>0,l=o+(c?0:.45),h=i.victim,u=[];for(let f=0;f<i.moved;f++)u.push({u:.02+o*f/i.moved,snd:[["boot",.7]]});if(c)u.push({u:l,type:"sfx",text:"쾅!",cls:"wh",id:s,shake:1,snd:[["thunk",1],["hitb",.7],["oof",.6]]},{u:l+.05,type:"dmg",text:"-"+i.selfDmg,id:s}),i.ko&&u.push({u:l+.9,snd:[["fall",.8]]});else if(u.push({u:l-.2,snd:[["swing",.9]]}),h){let[f,d]=iS[s]||["쾅!","red"];u.push({u:l,type:"sfx",text:f,cls:d,id:h,shake:1,lines:i.ko,snd:[["hitb",1],["bone",.7],["drum",.8],["oof",.7]]},{u:l+.05,type:"dmg",text:"-"+i.dmg,id:h}),i.ko&&u.push({u:l+1,snd:[["fall",.8]]})}else u.push({u:l,type:"sfx",text:"휙",cls:"sm",id:i.miss==="duck"?"H":s,fwd:i.miss==="duck"?0:1});return{dur:o+(c?1:1.35)+(i.ko?.85:0),key:l+.07,w:i.ko?3:h||c?2:1,apply(f,d,p,_){let b=f[s],m=o?da(d/o):1;if(b.x=Fn(zt(r[0]),zt(a[0]),m),b.z=Fn(Lt(r[1]),Lt(a[1]),m),m<1)b.clips=[["Sprint_Loop",d*1.3]];else if(c)hr(f,s,d-l,i.ko,_+l,p),!i.ko&&d-l<.3&&(b.clips=[["Hit_Head",d-l]]);else{let y=d-o;b.clips=y<1.45?[["Sword_Attack",y]]:[[b.base,p]],h&&hr(f,h,d-l,i.ko,_+l,p)}},fx:u}}if(i.t==="shoot"){let s=i.who,r=.4,a=i.victim,o=t[s].face,c=[{u:r,type:"sfx",text:"탕!",cls:"wh",id:s,shake:1,snd:[["gun",1]]}];return i.over&&c.push({u:r+.04,type:"sfx",text:"휙",cls:"sm",id:"H"}),a&&(c.push({u:r+.06,type:"dmg",text:"-"+i.dmg,id:a,snd:[["hitb",.6],["oof",.7]]}),i.ko&&c.push({u:r+1,snd:[["fall",.8]]})),{dur:1.25+(i.ko?.85:0),key:r+.08,w:i.ko?3:a?2:1,apply(l,h,u,f){let d=l[s],p=h-r;if(d.clips=p<0||p>.63?[["Pistol_Aim_Neutral",0]]:[["Pistol_Shoot",p]],h>1.15&&(d.clips=[[d.base,u]]),p>=0&&p<.13){let _=d.x-o[0]*.62,b=d.z-o[1]*.62,m=a?l[a].x:zt(i.end[0]),y=a?l[a].z:Lt(i.end[1]);l.tracer={x0:_,z0:b,x1:m,z1:y,k:p}}a&&hr(l,a,p-.03,i.ko,f+r+.03,u)},fx:c}}if(i.t==="slash"){let s=i.who,r=.5,a=i.victim,o=[{u:r-.2,snd:[["swing",.9]]}];return a?(o.push({u:r,type:"sfx",text:"서걱!",cls:"red",id:a,shake:1,lines:i.ko,snd:[["hitb",.9],["oof",.7]]},{u:r+.05,type:"dmg",text:"-"+i.dmg,id:a}),i.ko&&o.push({u:r+1,snd:[["fall",.8]]})):o.push({u:r,type:"sfx",text:"휙",cls:"sm",id:i.miss==="duck"?"H":s,fwd:i.miss==="duck"?0:1}),{dur:1.3+(i.ko?.85:0),key:r+.07,w:i.ko?3:a?2:1,apply(c,l,h,u){let f=c[s],d=l-.05;f.clips=d<1.45?[["Sword_Attack",d]]:[[f.base,h]],a&&hr(c,a,l-r,i.ko,u+r,h)},fx:o}}return null}function rS(i,e){let t=new Set(["H"]);for(let b of i.events){for(let m of["who","target","victim"])b[m]&&t.add(b[m]);b.bump&&b.bump!=="wall"&&t.add(b.bump)}if(t.size<2)for(let b in i.before.actors)i.before.actors[b].alive&&t.add(b);let n=99,s=-99,r=99,a=-99;for(let b of t)for(let m of[i.before,i.after]){let y=m.actors[b],g=zt(y.c),v=Lt(y.r);n=Math.min(n,g),s=Math.max(s,g),r=Math.min(r,v),a=Math.max(a,v)}let o=(n+s)/2,c=(r+a)/2,l=s-n,h=fr(2.7+.6*l,3.1,6),u=Math.max(6.5,r-h),f=c-u,d=(e%2?1:-1)*Math.min(1.3,.28*f),p=null,_=-1;for(let b of i.events){let m=b.who||(b.target?"H":null),y=b.target||b.victim;if(!m||!y)continue;let g=b.ko===!0||b.ko&&b.ko.length?3:2;g>=_&&(_=g,p=[i.after.actors[m],i.after.actors[y]])}if(p&&p[0].c===p[1].c){let b=zt(p[0].c),m=(Lt(p[0].r)+Lt(p[1].r))/2,y=b>12.75?-1:1;return{pos:[b+y*3.3,1.15,Math.max(6.5,Math.min(Lt(p[0].r),Lt(p[1].r))-2.2)],tgt:[b,1,m],fov:46}}return{pos:[fr(o+d,9.3,16.3),1.2,u],tgt:[o,1,c],fov:fr(2*Math.atan((l/2+1.05)/f/1.6)*180/kh,40,62)}}function Ag(i,e){let t=[],n=.2;for(let a of i.events){let o=sS(a,i);o&&(o.t0=n,t.push(o),n+=o.dur)}let s={P:i,idx:e,beats:t,dur:t.length?n+.3:.5,key:.1,cam:rS(i,e),fx:[]},r=null;for(let a of t)(!r||a.w>=r.w)&&(r=a);r&&(s.key=r.t0+r.key);for(let a of t)for(let o of a.fx||[])s.fx.push({...o,t:a.t0+o.u});return s}function Pd(i,e){let t={},n=e+i.idx*2.7;for(let s in i.P.before.actors){let r=i.P.before.actors[s];t[s]={x:zt(r.c),z:Lt(r.r),yaw:Ko(r.face),base:tS[s],dead:!r.alive,deadAt:null},t[s].clips=[[t[s].base,n]]}for(let s of i.beats)e>=s.t0&&s.apply(t,Math.min(e-s.t0,s.dur),n,s.t0);for(let s in i.P.before.actors){let r=t[s];r.dead?r.clips=[["Death01",_g]]:r.deadAt!=null&&e>=r.deadAt&&(r.clips=[["Death01",Math.min((e-r.deadAt)*1.4,_g)]])}return t}function ga(i,e){let t=Pd(i,e);for(let s in jo)nS(jo[s],t[s].clips,t[s].x,t[s].z,t[s].yaw);let n=t.tracer;if(ur.visible=ma.visible=!!n,n){let s=n.x1-n.x0,r=n.z1-n.z0,a=Math.hypot(s,r);ur.position.set((n.x0+n.x1)/2,1.37,(n.z0+n.z1)/2),ur.rotation.y=Math.atan2(-r,s),ur.scale.set(a,1,1),ma.position.set(n.x0,1.37,n.z0),ma.scale.setScalar(1+n.k*6)}return Tg(i.cam),Cd.render(ys,Ms),t}var Dh=8,aS=[[[0,0],[286,0],[272,153],[0,153]],[[294,0],[524,0],[524,153],[280,153]],[[0,161],[234,161],[248,314],[0,314]],[[242,161],[524,161],[524,314],[256,314]]],kn=aS.map((i,e)=>{let t=i.map(v=>v[0]),n=i.map(v=>v[1]),s=Math.min(...t),r=Math.min(...n),a=Math.max(...t)-s,o=Math.max(...n)-r,c=i.map(v=>[v[0]-s,v[1]-r]),l=Gt("div","pw pv");Object.assign(l.style,{left:s+Dh+"px",top:r+Dh+"px",width:a+"px",height:o+"px"});let h=Gt("div","clip");h.style.clipPath=`polygon(${c.map(v=>v[0]+"px "+v[1]+"px").join(",")})`;let u=Gt("canvas");u.width=a*2,u.height=o*2;let f=Gt("div","lines"),d=Gt("div","fl");h.append(u,f,d);let p=Gt("div","",`<svg width="${a}" height="${o}"><polygon points="${c.map(v=>v.join(",")).join(" ")}" fill="none" stroke="#14151b" stroke-width="4"/></svg>`).firstChild,_=Gt("div","ov"),b=Gt("div","ov"),m=Gt("div","tag b",e+1+"칸"),y=Gt("div","int"),g=Gt("div","chip b");return _.append(m,y,g),l.append(h,p,b,_),Rt("page").append(l),l.addEventListener("click",()=>Ig(e)),g.addEventListener("click",v=>{v.stopPropagation(),Tt==="plan"&&(tn[e]=null,Vt=null,Di())}),{pw:l,clip:h,cv:u,ctx:u.getContext("2d"),ov:_,fxl:b,int:y,chip:g,lines:f,fl:d,w:a,h:o,x0:s+Dh,y0:r+Dh,fx:[]}});function ba(i){let e=kn[i],t=e.w/e.h,n=Ss/ws,s=Ss,r=ws,a=0,o=0;t>n?(r=Ss/t,o=(ws-r)/2):(s=ws*t,a=(Ss-s)/2),e.ctx.drawImage(Yo,a,o,s,r,0,0,e.cv.width,e.cv.height)}var Ed=new U;function oS(i,e,t,n){Ed.set(e,t,n).project(Ms);let s=i.w/i.h,r=Ss/ws,a=.5+Ed.x*.5,o=.5-Ed.y*.5;return s>r?o=.5+(o-.5)*(s/r):a=.5+(a-.5)*(r/s),[a,o]}function Nh(i){let e=kn[i.idx];e.fxl.innerHTML="",e.fx=[],Tg(i.cam);let t=[];for(let n of i.fx){let s={t:n.t,snd:n.snd,shake:n.shake,lines:n.lines,fired:!1,e:null,type:n.type};if(n.type){let r=Pd(i,n.t+.02),a=r[n.id],o=i.P.before.actors[n.id],c=a.x,l=a.z;n.fwd&&(c-=o.face[0]*.8,l-=o.face[1]*.8);let[h,u]=oS(e,c,n.type==="dmg"?1.25:2,l);n.type==="sfx"&&(u-=.13-(n.dy||0)),n.type==="bub"&&(u-=.12),h=fr(h,.14,.86),u=fr(u,n.type==="bub"?.24:.2,.8);for(let d of t)Math.abs(d[0]-h)<.22&&Math.abs(d[1]-u)<.2&&(u=fr(u+.24,.2,.84));t.push([h,u]);let f=s.e=Gt("div",n.type==="sfx"?"sfx b "+(n.cls||""):n.type==="bub"?"bub b":"dmg b",n.text);f.style.left=h*100+"%",f.style.top=u*100+"%",s.rot=n.type==="sfx"?h<.5?-9:8:0,e.fxl.append(f)}e.fx.push(s)}}var vg=i=>i<0?0:i<.08?Fn(.3,1.3,i/.08):i<.2?Fn(1.3,1,(i-.08)/.12):1;function Uh(i,e,t){let n=kn[i];for(let s of n.fx){let r=e-s.t;if(t&&r>=0&&!s.fired){s.fired=!0;for(let a of s.snd||[])mi.play(a[0],a[1]);s.shake&&Fh(n.clip,"shake"),s.type==="sfx"&&s.shake&&Fh(n.fl,"on"),s.lines&&Fh(n.lines,"on")}s.e&&(s.type==="dmg"?(s.e.style.opacity=r>=0&&r<.9?1-Math.max(0,(r-.55)/.35):0,s.e.style.transform=`translate(-50%,${-50-60*wg(r/.9)}%)`):s.type==="bub"?(s.e.style.opacity=r>=0?1:0,s.e.style.transform=`translate(-50%,-100%) scale(${vg(r)})`):(s.e.style.opacity=r>=0?1:0,s.e.style.transform=`translate(-50%,-50%) rotate(${s.rot}deg) scale(${vg(r)})`))}}function Fh(i,e){i.classList.remove(e),i.offsetWidth,i.classList.add(e)}var mi={ctx:null,buf:{},on:!Sg.get("quiet"),init(){if(!this.on)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let e=this.ctx=new i;fetch(Am()).then(t=>t.json()).then(t=>{for(let n of["swing","hitb","bone","gun","oof","fall","thunk","flip","cloth","boot","tap","drum"])for(let s=0;s<7;s++){let r=t.s[n+"."+s]||s===0&&t.s[n];if(!r)break;let a=atob(r.b),o=new Uint8Array(a.length);for(let c=0;c<o.length;c++)o[c]=a.charCodeAt(c);e.decodeAudioData(o.buffer,c=>(this.buf[n]=this.buf[n]||[]).push(c),()=>{})}}).catch(()=>{})},play(i,e=1){let t=this.buf[i];if(!this.ctx||!t||!t.length)return;let n=this.ctx.createBufferSource(),s=this.ctx.createGain();n.buffer=t[Math.floor(Math.random()*t.length)],s.gain.value=e*.8,n.connect(s),s.connect(this.ctx.destination),n.start()}},Tt="load",Li,rs,tn,Cn,xa,Vt=null,Kn=0,an=null,pa=1,Bh=[],cS={push:"skl",strike:"atk",swap:"skl",step:"def",lure:"skl",duck:"def"},lS={push:"옆 상대를<br>한 칸 민다",strike:"옆 상대에게<br>피해 6",swap:"옆 상대와<br>자리를 바꾼다",step:"빈 옆 칸으로<br>움직인다",lure:"같은 줄의<br>상대를 부른다",duck:"이 칸의 공격이<br>머리 위로"},hS=Object.keys(ss).map((i,e)=>{let t=Gt("div","card "+cS[i],`<div class="hd"></div><div class="at b"></div><div class="nm b">${ss[i].name}</div><div class="ds">${lS[i]}</div>`);return t.style.left=e*91+"px",Rt("hand").append(t),t.addEventListener("click",()=>Pg(i)),{id:i,e:t}}),uS=i=>i[0]>0?"→":i[0]<0?"←":i[1]>0?"↓":"↑",Oh=()=>tn.filter(Boolean).length,Rg=i=>tn.findIndex(e=>e&&e.card===i);function Ad(){Li={page:0,state:Md()},Bh=[],Cg()}function Cg(){rs=Lh(Li.state,Li.page),tn=[null,null,null,null],Vt=null,an=null,Kn=rs.intents.findIndex(Boolean),Kn<0&&(Kn=0),Tt="plan";for(let i of kn)i.fxl.innerHTML="",i.fx=[];Di()}function Es(i){Rt("hint").innerHTML=i}function fS(i){let e=rs.intents[i];if(!e)return null;let t=Cn.panels[i].events.find(s=>s.who===e.who),n=`${cr[e.who]} · ${e.name}${e.dmg?" "+e.dmg:""}`;return t?t.t==="stagger"?{head:n,tail:"밀려서 못 함",cls:"good"}:t.t==="move"||t.t==="wait"?{head:n,tail:"",cls:""}:t.victim?{head:n,tail:"→ "+cr[t.victim]+(t.ko?" 쓰러짐":"")+(t.over?" (머리 위로)":""),cls:t.victim==="H"?"bad":"good"}:{head:n,tail:t.selfDmg?"→ 벽에 쾅":t.t==="shoot"?"→ 빗나감":"→ 헛침",cls:"good"}:{head:n,tail:"쓰러져서 못 함",cls:"good"}}function dS(i,e){let t=rs.intents[i],n=[];if(!t)return n;let s=e.actors[t.who];if(!s.alive)return n;if(t.type==="slash")n.push([s.c+s.face[0],s.r+s.face[1]]);else if(t.type==="charge"||t.type==="shoot")for(let r=s.c+s.face[0],a=s.r+s.face[1],o=0;r>=0&&r<6&&a>=0&&a<3&&o<=(t.range||9);r+=s.face[0],a+=s.face[1],o++)n.push([r,a]);else if(t.type==="move")for(let r=1;r<=t.n;r++)n.push([s.c+t.dir[0]*r,s.r+t.dir[1]*r]);return n}function zh(){let i=Rt("board");i.innerHTML="";let e=Kn===4,t=e?Cn.final:Cn.panels[Kn].before,n=e?[]:dS(Kn,t),s=t.actors.H,r={};if(an)for(let o of an.opts){let c=o.target?[t.actors[o.target].c,t.actors[o.target].r]:[s.c+o.dir[0],s.r+o.dir[1]];r[c.join()]=o}for(let o=0;o<3;o++)for(let c=0;c<6;c++){let l=Gt("div","cell"+(n.some(h=>h[0]===c&&h[1]===o)?" thr":"")+(r[c+","+o]?" opt":""));l.style.left=c*62+"px",l.style.top=o*54+"px",r[c+","+o]&&l.addEventListener("click",()=>Dg(r[c+","+o])),i.append(l)}for(let o of["K","B","G","H"]){let c=t.actors[o];if(!c.alive&&!rs.state.actors[o].alive)continue;let l=Gt("div","tok b "+o+(c.alive?"":" dead"),cr[o][0]+(c.alive?`<u>${c.hp}</u><s style="transform:rotate(${Math.atan2(c.face[0],-c.face[1])*180/kh}deg)"></s>`:""));l.style.left=c.c*62+"px",l.style.top=c.r*54+"px",i.append(l)}let a=Rt("tabs");a.innerHTML="<span>판 · 이때의 자리</span>",["1칸","2칸","3칸","4칸","끝"].forEach((o,c)=>{let l=Gt("div",c===Kn?"on":"",o);l.addEventListener("click",()=>{an||Tt==="play"||(Kn=c,zh(),Hh())}),a.append(l)})}function Hh(){kn.forEach((i,e)=>i.pw.classList.toggle("focus",Tt==="plan"&&e===Kn))}function Id(i){let e=i.actors.H;Rt("hpbar").style.width=e.hp/e.max*100+"%",Rt("hptxt").textContent=e.hp+" / "+e.max;let t=Rt("inks");t.innerHTML="";for(let n=0;n<3;n++)t.append(Gt("span","ink"+(n>=3-Oh()?" off":"")))}function Di(){Cn=Xo(tn,rs),xa=Cn.panels.map((i,e)=>Ag(i,e)),kn.forEach((i,e)=>{ga(xa[e],xa[e].key),ba(e),i.pw.classList.add("pv"),i.pw.style.transform="",i.fxl.innerHTML="",i.fx=[];let t=fS(e);i.int.className="int"+(t?"":" none"),i.int.innerHTML=t?`<span class="b">${t.head}</span>${t.tail?`<i class="b ${t.cls}">${t.tail}</i>`:""}`:'<span class="b">빈 칸</span>',i.int.style.display="";let n=tn[e];if(i.chip.style.display=n?"":"none",n){let s=Cn.panels[e].events.some(r=>r.t==="fizzle");i.chip.className="chip b"+(s?" fz":""),i.chip.innerHTML=ss[n.card].name+(n.target?" → "+cr[n.target]:n.dir?" "+uS(n.dir):"")+(s?" (헛동작)":"")+"<small>빼기 ✕</small>"}});for(let i of hS){let e=Rg(i.id);i.e.classList.toggle("sel",Vt===i.id),i.e.classList.toggle("used",e>=0),i.e.classList.toggle("off",e<0&&Oh()>=3),i.e.querySelector(".at").textContent=e>=0?e+1+"칸":""}zh(),Hh(),Id(rs.state),Rd(),Tt==="plan"&&!an&&Es(Vt?`<span><b>${ss[Vt].name}</b> · ${ss[Vt].desc}<br>넣을 칸을 누르세요.</span>`:Oh()?"<span>칸 안의 그림과 글은 <b>지금 짜임대로 가면 벌어질 일</b>입니다. 카드를 더 넣거나 빼 보세요. 다 됐으면 넘기기.</span>":`<span><b>${Li.page+1}쪽.</b> 카드를 누른 다음, 넣을 칸을 누르세요. 카드는 ${3}장까지, 한 칸에 한 장. 칸 안에서는 내 카드가 먼저, 그다음 적이 움직입니다.</span>`)}function Rd(){let i=Rt("go"),e=Rt("clear");i.classList.toggle("off",Tt==="play"),i.innerHTML=Tt==="done"?"다음 쪽":Tt==="end"?"처음부터":"넘기기",e.innerHTML=Tt==="plan"?"비우기":"이 쪽 다시 짜기",e.style.opacity=Tt==="play"?.4:1,Rt("bookbtn").innerHTML=`만화책 ${Bh.length+(Tt==="done"||Tt==="end"?1:0)}쪽`}function Pg(i){if(mi.init(),Tt!=="plan")return;Lg();let e=Rg(i);if(e>=0)tn[e]=null,Vt=null;else if(Oh()>=3){Es(`<span>잉크가 없습니다. 카드는 한 쪽에 ${3}장까지입니다. 놓은 카드를 눌러 빼면 돌아옵니다.</span>`);return}else Vt=Vt===i?null:i;mi.play("flip",.6),Di()}function Ig(i){if(mi.init(),Tt==="play"){pa=3;return}if(Tt!=="plan")return;if(Lg(),!Vt){Kn=i,zh(),Hh();return}let e=tn[i];tn[i]=null;let t=wd(tn,i,rs),n=Ih(t,Vt);if(Kn=i,!n.length){tn[i]=e;let s=t.actors.H.alive?Vt==="lure"?"그때 같은 줄에 떨어져 있는 상대가 없습니다":Vt==="step"?"그때 옆에 빈 칸이 없습니다":"그때 옆 칸에 상대가 없습니다":"그때 나는 이미 쓰러져 있습니다";Di(),Es(`<span><b>${ss[Vt].name}</b>은 ${i+1}칸에 넣을 수 없습니다: ${s}. 판에서 ${i+1}칸 때의 자리를 확인해 보세요.</span>`);return}if(n.length===1){tn[i]={card:Vt,...n[0]},Vt=null,mi.play("tap",.6),Di();return}an={i,card:Vt,opts:n,keep:e},Di(),Es(`<span><b>${ss[Vt].name}</b> · ${i+1}칸. 오른쪽 판에서 노란 자리 중 하나를 고르세요.</span>`)}function Lg(){an&&(an.keep&&(tn[an.i]=an.keep),an=null)}function Dg(i){an&&(tn[an.i]={card:an.card,...i},an=null,Vt=null,mi.play("tap",.6),Di())}function pS(i){return new Promise(e=>{let t=xa[i],n=kn[i];if(Nh(t),n.pw.classList.remove("pv"),n.int.style.display="none",n.chip.style.display="none",!t.beats.length){ga(t,t.key),ba(i),setTimeout(e,260/pa);return}let s=Math.min(520/n.w,310/n.h),r=n.x0+n.w/2,a=n.y0+n.h/2;n.pw.classList.add("live"),n.pw.style.transform=`translate(${270-r}px,${165-a}px) scale(${s})`;let o=0,c=performance.now(),l=h=>{if(o+=Math.min(.1,(h-c)/1e3)*pa,c=h,o<t.dur){ga(t,o),ba(i),Uh(i,o,!0),requestAnimationFrame(l);return}ga(t,t.key),ba(i),Uh(i,99,!0),Fh(n.fl,"on"),mi.play("flip",.5),setTimeout(()=>{n.pw.classList.remove("live"),n.pw.style.transform="",Id(t.P.after),setTimeout(e,240/pa)},420/pa)};requestAnimationFrame(l)})}async function Ng(){Tt="play",pa=Sg.get("fast")?8:1,Vt=null,an=null,Rd(),Hh(),Rt("page").classList.add("busy"),Es("<span>넘기는 중… (쪽을 누르면 빨리 감기)</span>"),mi.play("cloth",.6);for(let t=0;t<4;t++)await pS(t);Rt("page").classList.remove("busy"),Kn=4,zh(),Id(Cn.final);let i=Cn.kills.map(t=>cr[t]).join(", "),e=["K","B","G"].filter(t=>Cn.final.actors[t].alive).map(t=>`${cr[t]} ${Cn.final.actors[t].hp}`).join(", ");Cn.heroDown?(Tt="end",Es(`<span><b>쓰러졌다.</b> ${Li.page+1}쪽에서 끝. "이 쪽 다시 짜기"로 같은 쪽을 다르게 짜 볼 수 있습니다.</span>`)):Cn.allDown?(Tt="end",Es(`<span><b>이겼다!</b> ${Li.page+1}쪽짜리 싸움. 만화책을 눌러 처음부터 보세요. "이 쪽 다시 짜기"로 다르게도 해 보세요.</span>`)):(Tt="done",Es(`<span><b>${Li.page+1}쪽 끝.</b> 쓰러뜨림: ${i||"없음"} · 받은 피해 ${Cn.taken}<br>남은 적: ${e}</span>`)),Rd()}function Fg(){let i=Gt("div","pg");return kn.forEach(e=>{let t=e.pw.cloneNode(!0);t.className="pw",t.style.transform="";let n=t.querySelector("canvas"),s=new Image;s.src=e.cv.toDataURL("image/jpeg",.82),n.replaceWith(s);for(let r of t.querySelectorAll(".int,.chip,.dmg"))r.remove();i.append(t)}),i}function kg(){let i=Rt("shelf");i.innerHTML="";let e=Bh.slice();(Tt==="done"||Tt==="end")&&e.push(Fg()),e.length||i.append(Gt("div","b",'<span style="color:#fff;font-size:18px">아직 넘긴 쪽이 없습니다.</span>')),e.forEach((t,n)=>{let s=Gt("div","leaf");s.append(t,Gt("div","no b",n+1+"쪽")),i.append(s)}),Rt("booktitle").textContent=`내 만화책 · ${e.length}쪽`,Rt("book").style.display="flex"}Rt("go").addEventListener("click",()=>{mi.init(),Tt==="plan"?Ng():Tt==="done"?(Bh.push(Fg()),Li.state=Cn.final,Li.page++,Cg()):Tt==="end"&&Ad()});Rt("clear").addEventListener("click",()=>{if(Tt!=="play")if(Tt==="plan")tn=[null,null,null,null],Vt=null,an=null,Di();else{let i=tn;Tt="plan";for(let e of kn)e.fxl.innerHTML="",e.fx=[];tn=i,Kn=0,Di()}});Rt("bookbtn").addEventListener("click",()=>{Tt!=="play"&&kg()});Rt("bookclose").addEventListener("click",()=>{Rt("book").style.display="none"});function Ld(){let i=innerWidth,e=innerHeight,t=Rt("stage").style;if(e>i){let n=Math.min(e/960,i/432);t.transform=`translate(${(i+432*n)/2}px,${(e-960*n)/2}px) rotate(90deg) scale(${n})`}else{let n=Math.min(i/960,e/432);t.transform=`translate(${(i-960*n)/2}px,${(e-432*n)/2}px) scale(${n})`}}addEventListener("resize",Ld);addEventListener("orientationchange",()=>setTimeout(Ld,200));Ld();async function mS(){let i=a=>{Rt("covertxt").textContent=a};await Pm(),i("저택을 불러오는 중…"),await Im([...tg(),"crowbar_01","baseball_bat","service_pistol","machete"]),i("인물을 불러오는 중…"),pg(await Nm());let e=eg();ys.add(e.root),ys.add(new uo(10465512,3813446,.75));let t=new U(12.75,1.5,11.5),n=e.lamps.slice().sort((a,o)=>a.pos.distanceTo(t)-o.pos.distanceTo(t)).slice(0,6);for(let a of e.lamps)a.glow&&(a.glow.visible=n.includes(a));for(let a of n){let o=new Ys(a.color,a.int,a.range,1.5);o.position.copy(a.pos),ys.add(o)}let s=new Js(16773336,.85);s.position.set(11,6,5),s.target.position.set(12.75,1,11.5),ys.add(s,s.target);for(let[a,o]of[["H","hero"],["K","lookout"],["B","brute"],["G","gunner"]]){let c=jo[a]=mg(o);c.items.cone.visible=!1,c.items.torch.visible=!1,ys.add(c.root)}jo.B.root.scale.x*=-1,ur=new Z(new yt(1,.05,.05),Wn({color:16774832})),ma=new Z(new qi(.11,0),Wn({color:16769354})),ur.visible=ma.visible=!1,ys.add(ur,ma);try{await document.fonts.load("20px BHS","네 컷")}catch{}Ad(),Rt("covertxt").innerHTML="적이 할 짓이 <em>칸마다 미리</em> 보입니다.<br>카드를 <em>아무 칸에나</em> 넣어 보세요. 넣는 자리에 따라 장면이 달라집니다.";let r=Gt("div","go b","시작");Rt("cover").append(r),r.addEventListener("click",()=>{mi.init(),Rt("cover").style.display="none"}),window.FP={get mode(){return Tt},get plan(){return tn},get res(){return Cn},get cfg(){return rs},get fight(){return Li},get tls(){return xa},tapCard:Pg,tapPanel:Ig,choose:Dg,setPlan(a){tn=a,Vt=null,an=null,Di()},turnPage:Ng,renderAt:ga,drawPanel:ba,buildFx:Nh,showFx:Uh,PANELS:kn,openBook:kg,newFight:Ad,Snd:mi,allPlans:xg,planPage:Lh,simulate:Xo,dry(a,o){let c=Xo(a,o),l=c.panels.map((u,f)=>Ag(u,f)),h=0;for(let u of l){for(let f=0;f<=u.dur+.2;f+=.11){let d=Pd(u,f);for(let p in d)if(p!=="tracer"){let _=d[p];if(!isFinite(_.x+_.z+_.yaw)||!_.clips.length)throw new Error("자세 오류 "+p+" "+JSON.stringify(a));for(let b of _.clips)if(!jo[p].action(b[0]))throw new Error("동작 없음 "+b[0]);h++}}if(!(u.cam.fov>0)||!isFinite(u.cam.pos[0]+u.cam.pos[2]))throw new Error("카메라 오류");Nh(u),kn[u.idx].fxl.innerHTML="",kn[u.idx].fx=[]}return c},still(a,o){let c=xa[a],l=kn[a];for(let u of kn)u.pw.classList.remove("live"),u.pw.style.transform="";Nh(c),l.pw.classList.remove("pv"),l.int.style.display="none",l.chip.style.display="none";let h=Math.min(520/l.w,310/l.h);return l.pw.classList.add("live"),l.pw.style.transition="none",l.pw.style.transform=`translate(${270-l.x0-l.w/2}px,${165-l.y0-l.h/2}px) scale(${h})`,ga(c,o),ba(a),Uh(a,o,!1),[c.dur,c.key]},cover(a){Rt("cover").style.display=a?"flex":"none"}},window.READY=!0}mS().catch(i=>{console.error("ERR",i.stack||i.message),Rt("covertxt").textContent="불러오지 못했습니다: "+(i.message||i),window.READY=!0});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
