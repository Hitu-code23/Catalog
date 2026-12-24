var ch=0,hc=1,uh=2;var Vr=1,hh=2,qs=3,ai=0,dn=1,Dt=2,cs=0,Ys=1,dc=2,fc=3,pc=4,Wi=5;var Nn=100,dh=101,fh=102,ph=103,mh=104,Ta=200,Zs=201,gh=202,xh=203,Hr=204,us=205,_h=206,vh=207,yh=208,Mh=209,Sh=210,bh=211,wh=212,Aa=213,Ea=214,qo=0,Yo=1,Zo=2,Ls=3,Jo=4,$o=5,Ko=6,Qo=7,mc=0,Th=1,Ah=2,li=0,gc=1,xc=2,_c=3,vc=4,yc=5,Mc=6,Sc=7;var bc=300,Ri=301,Xi=302,Wr=303,Xr=304,Fi=1e3,ti=1001,jo=1002,zt=1003,Ca=1004;var wc=1005;var Jt=1006,Eh=1007;var hs=1008;var Un=1009,Tc=1010,Ac=1011,Js=1012,Ra=1013,An=1014,Sn=1015,Fn=1016,Pa=1017,Ia=1018,ds=1020,Ec=35902,Cc=35899,Rc=1021,Pc=1022,$n=1023,ii=1026,ci=1027,La=1028,Da=1029,qi=1030,Na=1031;var Ua=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,Fa=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Ga=37492,Va=37496,Ha=37488,Wa=37489,$r=37490,Xa=37491,qa=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ja=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,ul=36284,Kr=36285,hl=36286;var gr=2300,ea=2301,Wo=2302,tc=2303,nc=2400,ic=2401,sc=2402;var Ch=3200;var Ic=0,Rh=1,Pi="",sn="srgb",Mi="srgb-linear",xr="linear",Tt="srgb";var Xo=7680;var Ph=519,Ih=512,Lh=513,Dh=514,Lc=515,Nh=516,Uh=517,Dc=518,Nc=519,Fh=35044;var En="300 es",zn=2e3,_r=2001;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(df.Float16Array=Float16Array);function ff(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=vr("canvas");return i.style.display="block",i}var Cu={},Ds=null;function Uc(...i){let e="THREE."+i.shift();Ds?Ds("log",e,...i):console.log(e,...i)}function Bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Bh(i);let e="THREE."+i.shift();if(Ds)Ds("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Bh(i);let e="THREE."+i.shift();if(Ds)Ds("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in Cu||(Cu[e]=!0,it(...i))}function zh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kh={[qo]:qo,[Zo]:Ko,[Jo]:Jo,[Ls]:$o,[Yo]:Yo,[Ko]:Zo,[Qo]:Qo,[$o]:Ls},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=1234567,dr=Math.PI/180,Ns=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Fc(i,e){return(i%e+e)%e}function pf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mf(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function gf(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function xf(i,e=1){return e-Math.abs(Fc(i,e*2)-e)}function _f(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mf(i,e){return i+Math.random()*(e-i)}function Sf(i){return i*(.5-Math.random())}function bf(i){i!==void 0&&(Ru=i);let e=Ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wf(i){return i*dr}function Tf(i){return i*Ns}function Af(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ef(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Qr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ui={DEG2RAD:dr,RAD2DEG:Ns,generateUUID:fs,clamp:ut,euclideanModulo:Fc,mapLinear:pf,inverseLerp:mf,lerp:fr,damp:gf,pingpong:xf,smoothstep:_f,smootherstep:vf,randInt:yf,randFloat:Mf,randFloatSpread:Sf,seededRandom:bf,degToRad:wf,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Ef,floorPowerOfTwo:Qr,setQuaternionFromProperEuler:Cf,normalize:Vh,denormalize:Gh},Hc=class Hc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var me=Hc,Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wc=class Wc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wc.prototype.isVector3=!0;var D=Wc,Il=new D,Pu=new Tn,Xc=class Xc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],y=s[7],A=s[2],M=s[5],_=s[8];return r[0]=o*x+a*v+l*A,r[3]=o*m+a*S+l*M,r[6]=o*g+a*y+l*_,r[1]=c*x+u*v+h*A,r[4]=c*m+u*S+h*M,r[7]=c*g+u*y+h*_,r[2]=d*x+f*v+p*A,r[5]=d*m+f*S+p*M,r[8]=d*g+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var ot=Xc,Ll=new ot,Iu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mi]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Iu,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Iu,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var xt=Rf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=vr("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pf=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var If=0,Nl=new D,Mn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=Jt,o=hs,a=$n,l=Un,c=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=fs(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=bc;Mn.DEFAULT_ANISOTROPY=1;var qc=class qc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(f+1)/2,A=(g+1)/2,M=(u+d)/4,_=(h+x)/4,b=(p+m)/4;return S>y&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qc.prototype.isVector4=!0;var At=qc,na=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wa=class wa{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lf,e,Df)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Li.crossVectors(n,Cn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Li.crossVectors(n,Cn)),Li.normalize(),po.crossVectors(Cn,Li),s[0]=Li.x,s[4]=po.x,s[8]=Cn.x,s[1]=Li.y,s[5]=po.y,s[9]=Cn.y,s[2]=Li.z,s[6]=po.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],A=n[15],M=s[0],_=s[4],b=s[8],R=s[12],E=s[1],P=s[5],F=s[9],L=s[13],O=s[2],z=s[6],J=s[10],G=s[14],j=s[3],W=s[7],K=s[11],ge=s[15];return r[0]=o*M+a*E+l*O+c*j,r[4]=o*_+a*P+l*z+c*W,r[8]=o*b+a*F+l*J+c*K,r[12]=o*R+a*L+l*G+c*ge,r[1]=u*M+h*E+d*O+f*j,r[5]=u*_+h*P+d*z+f*W,r[9]=u*b+h*F+d*J+f*K,r[13]=u*R+h*L+d*G+f*ge,r[2]=p*M+x*E+m*O+g*j,r[6]=p*_+x*P+m*z+g*W,r[10]=p*b+x*F+m*J+g*K,r[14]=p*R+x*L+m*G+g*ge,r[3]=v*M+S*E+y*O+A*j,r[7]=v*_+S*P+y*z+A*W,r[11]=v*b+S*F+y*J+A*K,r[15]=v*R+S*L+y*G+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*d,S=a*f-c*h,y=a*d-l*h,A=o*f-c*u,M=o*d-l*u,_=o*h-a*u;return t*(x*v-m*S+g*y)-n*(p*v-m*A+g*M)+s*(p*S-x*A+g*_)-r*(p*y-x*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-n*o,S=t*l-s*o,y=t*c-r*o,A=n*l-s*a,M=n*c-r*a,_=s*c-r*l,b=u*x-h*p,R=u*m-d*p,E=u*g-f*p,P=h*m-d*x,F=h*g-f*x,L=d*g-f*m,O=v*L-S*F+y*P+A*E-M*R+_*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return e[0]=(a*L-l*F+c*P)*z,e[1]=(s*F-n*L-r*P)*z,e[2]=(x*_-m*M+g*A)*z,e[3]=(d*M-h*_-f*A)*z,e[4]=(l*E-o*L-c*R)*z,e[5]=(t*L-s*E+r*R)*z,e[6]=(m*y-p*_-g*S)*z,e[7]=(u*_-d*y+f*S)*z,e[8]=(o*F-a*E+c*b)*z,e[9]=(n*E-t*F-r*b)*z,e[10]=(p*M-x*y+g*v)*z,e[11]=(h*y-u*M-f*v)*z,e[12]=(a*R-o*P-l*b)*z,e[13]=(t*P-n*R+s*b)*z,e[14]=(x*S-p*A-m*v)*z,e[15]=(u*A-h*S+d*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,v=l*c,S=l*u,y=l*h,A=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*A,s[1]=(f+y)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+S)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,u=1/a,h=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===_r)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===_r)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wa.prototype.isMatrix4=!0;var ft=wa,_s=new D,Xn=new ft,Lf=new D(0,0,0),Df=new D(1,1,1),Li=new D,po=new D,Cn=new D,Du=new ft,Nu=new Tn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,Uu=new D,vs=new Tn,mi=new ft,mo=new D,rr=new D,Uf=new D,Ff=new Tn,Fu=new D(1,0,0),Ou=new D(0,1,0),Bu=new D(0,0,1),zu={type:"added"},Of={type:"removed"},ys={type:"childadded",child:null},Ul={type:"childremoved",child:null},Fl=!0,Ol=!0,hn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ri,n=new Tn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ot}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Ou,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Uu.copy(e).applyQuaternion(this.quaternion),this.position.add(Uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Ou,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(rr,mo,this.up):mi.lookAt(mo,rr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(mi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),ys.child=e,this.dispatchEvent(ys),ys.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=e}};hn.DEFAULT_UP=new D(0,1,0);var ze=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Fc(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bl(o,r,e+1/3),this.g=Bl(o,r,e),this.b=Bl(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return xt.workingToColorSpace(gn.copy(this),e),Math.round(ut(gn.r*255,0,255))*65536+Math.round(ut(gn.g*255,0,255))*256+Math.round(ut(gn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=sn){xt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(ji),qn.s===0&&(qn.h=ji.h),ji.s===0&&(ji.h=qn.h);let n=fr(qn.h,ji.h,t),s=fr(qn.s,ji.s,t),r=fr(qn.l,ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Qe;Qe.NAMES=Hh;var Pn=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new D,gi=new D,zl=new D,xi=new D,Ms=new D,Ss=new D,ku=new D,kl=new D,Gl=new D,Vl=new D,Hl=new At,Wl=new At,Xl=new At,Sr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),gi.subVectors(n,t),zl.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(gi),l=Yn.dot(zl),c=gi.dot(gi),u=gi.dot(zl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Hl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hl,r.x),o.addScaledVector(Wl,r.y),o.addScaledVector(Xl,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),gi.subVectors(e,t),Yn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Yn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ms.subVectors(s,n),Ss.subVectors(r,n),kl.subVectors(e,n);let l=Ms.dot(kl),c=Ss.dot(kl);if(l<=0&&c<=0)return t.copy(n);Gl.subVectors(e,s);let u=Ms.dot(Gl),h=Ss.dot(Gl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ms,o);Vl.subVectors(e,r);let f=Ms.dot(Vl),p=Ss.dot(Vl);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ss,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return ku.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(ku,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Ms,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),xo.subVectors(this.max,or),bs.subVectors(e.a,or),ws.subVectors(e.b,or),Ts.subVectors(e.c,or),!ql(zf,bs,ws,Ts,xo)))return!1;Di.subVectors(ws,bs),Ni.subVectors(Ts,ws),es.subVectors(bs,Ts);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-es.z,es.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,es.z,0,-es.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-es.y,es.x,0];return ql(t,bs,ws,Ts,xo)?(_o.crossVectors(Di,Ni),t=[_o.x,_o.y,_o.z],ql(t,bs,ws,Ts,xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new D,new D,new D,new D,new D,new D,new D,new D],Zn=new D,go=new oi,bs=new D,ws=new D,Ts=new D,Di=new D,Ni=new D,es=new D,or=new D,xo=new D,_o=new D,ts=new D,zf=[1,0,0,0,1,0,0,0,1];function ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var en=new D,vo=new me,kf=0,$t=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fh,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}};var Os=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=new oi,ar=new D,Yl=new D,Si=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Yl)),this.expandByPoint(ar.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vf=0,Bn=new ft,Zl=new hn,As=new D,Rn=new oi,lr=new oi,jn=new D,yo=new D,Mo=new D,_t=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?Bs:Os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Rn.min),Mo.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(yo.addVectors(Rn.min,lr.min),Mo.addVectors(Rn.max,lr.max),Rn.expandByPoint(yo),Rn.expandByPoint(Mo)):(Rn.expandByPoint(lr.min),Rn.expandByPoint(lr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jn.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),jn.add(As)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let u=new D,h=new D,d=new D,f=new me,p=new me,x=new me,m=new D,g=new D;function v(R,E,P){c[R]=c[E]=c[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,P),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(F),a[R].add(m),a[E].add(m),a[P].add(m),l[R].add(g),l[E].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let P=S[R],F=P.start,L=P.count;for(let O=F,z=Math.min(e.count,F+L);O<z;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new D,A=new D,M=new D,_=new D;function b(R){M.fromBufferAttribute(s,R),_.copy(M);let E=a[R];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,E);let F=A.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,F)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new $t(d,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new D,Hf=new D,Wf=new ot,Jn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jl.subVectors(n,t).cross(Hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wf.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xf=0,Oi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Ys,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=us,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new D,$l=new D,So=new D,bo=new D,br=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$l.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),bo.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(So),a=bo.dot(this.direction),l=-bo.dot(So),c=bo.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($l).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(u),_,b,R,E,P,F,L,O,z,J,G,j;if(y>=A&&y>=M?(R=l,F=h,z=p,j=g,l>=0?(_=c,b=u,E=d,P=f,L=x,O=m,J=v,G=S):(_=u,b=c,E=f,P=d,L=m,O=x,J=S,G=v)):A>=M?(R=c,F=d,z=x,j=v,c>=0?(_=u,b=l,E=f,P=h,L=m,O=p,J=S,G=g):(_=l,b=u,E=h,P=f,L=p,O=m,J=g,G=S)):(R=u,F=f,z=m,j=S,u>=0?(_=l,b=c,E=h,P=d,L=p,O=x,J=g,G=v):(_=c,b=l,E=d,P=h,L=x,O=p,J=v,G=g)),R===0)return null;let W=_/R,K=b/R,ge=1/R,ye=E-W*F,Be=P-K*F,B=L-W*z,re=O-K*z,he=J-W*j,Re=G-K*j,xe=he*re-Re*B,Fe=ye*Re-Be*he,le=B*Be-re*ye;if(s){if(xe<0||Fe<0||le<0)return null}else if((xe<0||Fe<0||le<0)&&(xe>0||Fe>0||le>0))return null;let te=xe+Fe+le;if(te===0)return null;let ae=ge*(xe*F+Fe*z+le*j);return(te>0?ae<0:ae>0)?null:this.at(ae/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gu=new ft,ns=new br,wo=new Si,Vu=new D,To=new D,Ao=new D,Eo=new D,Hu=new D,Wu=new D,Xu=new D,Co=new me,Ro=new me,Po=new me,Kl=new At,Io=new At,qu=new D,Lo=new D,Yt=class extends hn{constructor(e=new _t,t=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Io.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Kl.fromBufferAttribute(o[c],t),a?Io.addScaledVector(Kl,h):Io.addScaledVector(Kl.sub(n),h))}n.add(Io)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(wo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(wo,Vu)===null||ns.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=S;y<A;y+=3){let M=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);s=Do(this,g,e,n,c,u,h,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Do(this,o,e,n,c,u,h,v,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=S;y<A;y+=3){let M=y,_=y+1,b=y+2;s=Do(this,g,e,n,c,u,h,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,y=m+2;s=Do(this,o,e,n,c,u,h,v,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qf(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:i}}function Do(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,To),i.getVertexAttribute("position",l,Ao),i.getVertexAttribute("position",c,Eo);let u=qf(i,e,t,n,To,Ao,Eo,qu);if(u){let h=new D;Sr.getBarycoord(qu,To,Ao,Eo,h),s&&(i.getVertexAttribute("uv",a,Co),i.getVertexAttribute("uv",l,Ro),i.getVertexAttribute("uv",c,Po),u.uv=new me().addScaledVector(Co,h.x).addScaledVector(Ro,h.y).addScaledVector(Po,h.z)),r&&(i.getVertexAttribute("uv1",a,Co),i.getVertexAttribute("uv1",l,Ro),i.getVertexAttribute("uv1",c,Po),u.uv1=new me().addScaledVector(Co,h.x).addScaledVector(Ro,h.y).addScaledVector(Po,h.z)),o&&(i.getVertexAttribute("normal",a,Hu),i.getVertexAttribute("normal",l,Wu),i.getVertexAttribute("normal",c,Xu),u.normal=new D().addScaledVector(Hu,h.x).addScaledVector(Wu,h.y).addScaledVector(Xu,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Sr.getNormal(To,Ao,Eo,d.normal),u.face=d,u.barycoord=h}return u}var rs=class extends Mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zt,u=zt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new ft,Yu=new ft,No=[],Zu=new oi,Yf=new ft,cr=new Yt,ur=new Si,Bi=class extends Yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Zu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Zu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),ur.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Yu.multiplyMatrices(n,Es),cr.matrixWorld=Yu,cr.raycast(e,No);for(let o=0,a=No.length;o<a;o++){let l=No[o];l.instanceId=r,l.object=this,t.push(l)}No.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,La,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new Si,Zf=new me(.5,.5),Uo=new D,os=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,g-p,A-v).normalize(),s[1].setComponents(c+o,f+u,g+p,A+v).normalize(),s[2].setComponents(c+a,f+h,g+x,A+S).normalize(),s[3].setComponents(c-a,f-h,g-x,A-S).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,A-y).normalize(),t===zn)s[5].setComponents(c+l,f+d,g+m,A+y).normalize();else if(t===_r)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Zf.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new ft,ra=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new os),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new os),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oa=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new ft,rc=new br,Fo=new Si,Oo=new D,wi=class extends hn{constructor(e=new _t,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;$u.copy(s).invert(),rc.copy(e.ray).applyMatrix4($u);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Oo.fromBufferAttribute(h,m),Ku(Oo,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Oo.fromBufferAttribute(h,p),Ku(Oo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ku(i,e,t,n,s,r,o){let a=rc.distanceSqToPoint(i);if(a<t){let l=new D;rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends Mn{constructor(e=[],t=Ri,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ti=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends Mn{constructor(e,t,n=An,s,r,o,a=zt,l=zt,c,u=ii,h=1){if(u!==ii&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends kn{constructor(e,t=An,n=Ri,s,r,o=zt,a=zt,l,c=ii){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zi=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function p(x,m,g,v,S,y,A,M,_,b,R){let E=y/_,P=A/b,F=y/2,L=A/2,O=M/2,z=_+1,J=b+1,G=0,j=0,W=new D;for(let K=0;K<J;K++){let ge=K*P-L;for(let ye=0;ye<z;ye++){let Be=ye*E-F;W[x]=Be*v,W[m]=ge*S,W[g]=O,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=M>0?1:-1,u.push(W.x,W.y,W.z),h.push(ye/_),h.push(1-K/b),G+=1}}for(let K=0;K<b;K++)for(let ge=0;ge<_;ge++){let ye=d+ge+z*K,Be=d+ge+z*(K+1),B=d+(ge+1)+z*(K+1),re=d+(ge+1)+z*K;l.push(ye,Be,re),l.push(Be,B,re),j+=6}a.addGroup(f,j,R),f+=j,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},as=class i extends _t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+r,x=s+1,m=new D,g=new D;for(let v=0;v<=p;v++){let S=0,y=0,A=0,M=0;if(v<=n){let R=v/n,E=R*Math.PI/2;y=-u-e*Math.cos(E),A=e*Math.sin(E),M=-e*Math.cos(E),S=R*h}else if(v<=n+r){let R=(v-n)/r;y=-u+R*t,A=e,M=0,S=h+R*d}else{let R=(v-n-r)/n,E=R*Math.PI/2;y=u+e*Math.sin(E),A=e*Math.cos(E),M=e*Math.sin(E),S=h+d+R*h}let _=Math.max(0,Math.min(1,S/f)),b=0;v===0?b=-.5/s:v===p&&(b=.5/s);for(let R=0;R<=s;R++){let E=R/s,P=E*Math.PI*2,F=Math.sin(P),L=Math.cos(P);g.x=-A*L,g.y=y,g.z=A*F,a.push(g.x,g.y,g.z),m.set(-A*L,M,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+b,_)}if(v>0){let R=(v-1)*x;for(let E=0;E<s;E++){let P=R+E,F=R+E+1,L=v*x+E,O=v*x+E+1;o.push(P,F,L),o.push(F,O,L)}}}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},In=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,u=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function v(){let y=new D,A=new D,M=0,_=(t-e)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,P=E*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,O=L*l+a,z=Math.sin(O),J=Math.cos(O);A.x=P*z,A.y=-E*n+m,A.z=P*J,h.push(A.x,A.y,A.z),y.set(z,_,J).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-E),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=x[R][b],P=x[R+1][b],F=x[R+1][b+1],L=x[R][b+1];(e>0||R!==0)&&(u.push(E,P,L),M+=3),(t>0||R!==r-1)&&(u.push(P,F,L),M+=3)}c.addGroup(g,M,0),g+=M}function S(y){let A=p,M=new me,_=new D,b=0,R=y===!0?e:t,E=y===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let O=F/s*l+a,z=Math.cos(O),J=Math.sin(O);_.x=R*J,_.y=m*E,_.z=R*z,h.push(_.x,_.y,_.z),d.push(0,E,0),M.x=z*.5+.5,M.y=J*.5*E+.5,f.push(M.x,M.y),p++}for(let F=0;F<s;F++){let L=A+F,O=P+F;y===!0?u.push(O,O+1,L):u.push(O+1,O,L),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var aa=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new D,y=new D,A=new D;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],y),f(t[M+2],A),l(S,y,A,v)}function l(v,S,y,A){let M=A+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let R=v.clone().lerp(y,b/M),E=S.clone().lerp(y,b/M),P=M-b;for(let F=0;F<=P;F++)F===0&&b===M?_[b][F]=R:_[b][F]=R.clone().lerp(E,F/P)}for(let b=0;b<M;b++)for(let R=0;R<2*(M-b)-1;R++){let E=Math.floor(R/2);R%2===0?(d(_[b][E+1]),d(_[b+1][E]),d(_[b][E])):(d(_[b][E+1]),d(_[b+1][E+1]),d(_[b+1][E]))}}function c(v){let S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let v=new D;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(y,1-A)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],A=o[v+4],M=Math.max(S,y,A),_=Math.min(S,y,A);M>.9&&_<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let v=new D,S=new D,y=new D,A=new D,M=new me,_=new me,b=new me;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),A.copy(v).add(S).add(y).divideScalar(3);let P=m(A);x(M,E+0,v,P),x(_,E+2,S,P),x(b,E+4,y,P)}}function x(v,S,y,A){A<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ft;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends zs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Qu=new D,ju=new D,Ql=new Bc,jl=new Bc,ec=new Bc,Ai=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ju.subVectors(s[0],s[1]).add(s[0]),c=ju);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ql.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,m),jl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,m),ec.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),jl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ec.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Ql.calc(l),jl.calc(l),ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Jf(i,e){let t=1-i;return t*t*e}function $f(i,e){return 2*(1-i)*i*e}function Kf(i,e){return i*i*e}function pr(i,e,t,n){return Jf(i,e)+$f(i,t)+Kf(i,n)}function Qf(i,e){let t=1-i;return t*t*t*e}function jf(i,e){let t=1-i;return 3*t*t*i*e}function ep(i,e){return 3*(1-i)*i*i*e}function tp(i,e){return i*i*i*e}function mr(i,e,t,n,s){return Qf(i,e)+jf(i,t)+ep(i,n)+tp(i,s)}var Er=class extends Ln{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ks=class extends Ln{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y),mr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cr=class extends Ln{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends Ln{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends Ln{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends Ln{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y),pr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(eh(a,l.x,c.x,u.x,h.x),eh(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:Ai,CubicBezierCurve:Er,CubicBezierCurve3:ks,EllipseCurve:zs,LineCurve:Cr,LineCurve3:Gs,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Pr,SplineCurve:Ir}),Vs=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lr=class extends Vs{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cr(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Rr(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Er(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new zs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hs=class extends Lr{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Lr().fromJSON(s))}return this}};function np(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Wh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ap(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Dr(r,o,t,a,l,c,0),o}function Wh(i,e,t,n,s){let r;if(s===_p(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=th(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=th(o/n|0,i[o],i[o+1],r);return r&&Ws(r,r.next)&&(Ur(r),r=r.next),r}function ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ws(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Dr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&dp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sp(i,n,s,r):ip(i)){e.push(l.i,i.i,c.i),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rp(ls(i),e),Dr(i,e,t,n,s,r,2)):o===2&&op(i,e,t,n,s,r):Dr(ls(i),e,t,n,s,r,1);break}}}function ip(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&hr(s,a,r,l,o,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),g=oc(f,p,e,t,n),v=oc(x,m,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&hr(a,u,l,h,c,d,S.x,S.y)&&qt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&hr(a,u,l,h,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&hr(a,u,l,h,c,d,S.x,S.y)&&qt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&hr(a,u,l,h,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ws(n,s)&&qh(n,t,t.next,s)&&Nr(n,s)&&Nr(s,n)&&(e.push(n.i,t.i,s.i),Ur(t),Ur(t.next),t=i=s),t=t.next}while(t!==i);return ls(t)}function op(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let l=Yh(o,a);o=ls(o,o.next),l=ls(l,l.next),Dr(o,e,t,n,s,r,0),Dr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Wh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pp(c))}s.sort(lp);for(let r=0;r<s.length;r++)t=cp(s[r],t);return t}function lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cp(i,e){let t=up(i,e);if(!t)return e;let n=Yh(t,i);return ls(n,n.next),ls(t,t.next)}function up(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ws(i,t))return t;do{if(Ws(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Nr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&hp(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function hp(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function dp(i,e,t,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fp(s)}function fp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function hr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Xh(i,e,t,n,s,r,o,a)}function mp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gp(i,e)&&(Nr(i,e)&&Nr(e,i)&&xp(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Ws(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ws(i,e){return i.x===e.x&&i.y===e.y}function qh(i,e,t,n){let s=zo(qt(i,e,t)),r=zo(qt(i,e,n)),o=zo(qt(t,n,i)),a=zo(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Bo(i,t,e)||r===0&&Bo(i,n,e)||o===0&&Bo(t,i,n)||a===0&&Bo(t,e,n))}function Bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zo(i){return i>0?1:i<0?-1:0}function gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Nr(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function xp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yh(i,e){let t=ac(i.i,i.x,i.y),n=ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function th(i,e,t,n){let s=ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lc=class{static triangulate(e,t,n=2){return np(e,t,n)}},ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nh(e),ih(n,e);let o=e.length;t.forEach(nh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ih(n,t[l]);let a=lc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fr=class i extends _t{constructor(e=new Hs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vp,S,y=!1,A,M,_,b;if(g){S=g.getSpacedPoints(u),y=!0,d=!1;let q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,q),M=new D,_=new D,b=new D}d||(m=0,f=0,p=0,x=0);let R=a.extractPoints(c),E=R.shape,P=R.holes;!ss.isClockWise(E)&&(E=E.reverse());for(let q=0,se=P.length;q<se;q++){let Q=P[q];ss.isClockWise(Q)&&(P[q]=Q.reverse())}function L(q){let Q=10000000000000001e-36,_e=q[0];for(let ue=1;ue<=q.length;ue++){let $=ue%q.length,ce=q[$],ke=ce.x-_e.x,Je=ce.y-_e.y,$e=ke*ke+Je*Je,N=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(_e.x),Math.abs(_e.y)),dt=Q*N*N;if($e<=dt){q.splice($,1),ue--;continue}_e=ce}}L(E),P.forEach(L);let O=P.length,z=E;for(let q=0;q<O;q++){let se=P[q];E=E.concat(se)}function J(q,se,Q){return se||nt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(se,Q)}let G=E.length;function j(q,se,Q){let _e,ue,$,ce=q.x-se.x,ke=q.y-se.y,Je=Q.x-q.x,$e=Q.y-q.y,N=ce*ce+ke*ke,dt=ce*$e-ke*Je;if(Math.abs(dt)>Number.EPSILON){let et=Math.sqrt(N),at=Math.sqrt(Je*Je+$e*$e),ve=se.x-ke/et,It=se.y+ce/et,Ze=Q.x-$e/at,tt=Q.y+Je/at,C=((Ze-ve)*$e-(tt-It)*Je)/(ce*$e-ke*Je);_e=ve+ce*C-q.x,ue=It+ke*C-q.y;let w=_e*_e+ue*ue;if(w<=2)return new me(_e,ue);$=Math.sqrt(w/2)}else{let et=!1;ce>Number.EPSILON?Je>Number.EPSILON&&(et=!0):ce<-Number.EPSILON?Je<-Number.EPSILON&&(et=!0):Math.sign(ke)===Math.sign($e)&&(et=!0),et?(_e=-ke,ue=ce,$=Math.sqrt(N)):(_e=ce,ue=ke,$=Math.sqrt(N/2))}return new me(_e/$,ue/$)}let W=[];for(let q=0,se=z.length,Q=se-1,_e=q+1;q<se;q++,Q++,_e++)Q===se&&(Q=0),_e===se&&(_e=0),W[q]=j(z[q],z[Q],z[_e]);let K=[],ge,ye=W.concat();for(let q=0,se=O;q<se;q++){let Q=P[q];ge=[];for(let _e=0,ue=Q.length,$=ue-1,ce=_e+1;_e<ue;_e++,$++,ce++)$===ue&&($=0),ce===ue&&(ce=0),ge[_e]=j(Q[_e],Q[$],Q[ce]);K.push(ge),ye=ye.concat(ge)}let Be;if(m===0)Be=ss.triangulateShape(z,P);else{let q=[],se=[];for(let Q=0;Q<m;Q++){let _e=Q/m,ue=f*Math.cos(_e*Math.PI/2),$=p*Math.sin(_e*Math.PI/2)+x;for(let ce=0,ke=z.length;ce<ke;ce++){let Je=J(z[ce],W[ce],$);Fe(Je.x,Je.y,-ue),_e===0&&q.push(Je)}for(let ce=0,ke=O;ce<ke;ce++){let Je=P[ce];ge=K[ce];let $e=[];for(let N=0,dt=Je.length;N<dt;N++){let et=J(Je[N],ge[N],$);Fe(et.x,et.y,-ue),_e===0&&$e.push(et)}_e===0&&se.push($e)}}Be=ss.triangulateShape(q,se)}let B=Be.length,re=p+x;for(let q=0;q<G;q++){let se=d?J(E[q],ye[q],re):E[q];y?(_.copy(A.normals[0]).multiplyScalar(se.x),M.copy(A.binormals[0]).multiplyScalar(se.y),b.copy(S[0]).add(_).add(M),Fe(b.x,b.y,b.z)):Fe(se.x,se.y,0)}for(let q=1;q<=u;q++)for(let se=0;se<G;se++){let Q=d?J(E[se],ye[se],re):E[se];y?(_.copy(A.normals[q]).multiplyScalar(Q.x),M.copy(A.binormals[q]).multiplyScalar(Q.y),b.copy(S[q]).add(_).add(M),Fe(b.x,b.y,b.z)):Fe(Q.x,Q.y,h/u*q)}for(let q=m-1;q>=0;q--){let se=q/m,Q=f*Math.cos(se*Math.PI/2),_e=p*Math.sin(se*Math.PI/2)+x;for(let ue=0,$=z.length;ue<$;ue++){let ce=J(z[ue],W[ue],_e);Fe(ce.x,ce.y,h+Q)}for(let ue=0,$=P.length;ue<$;ue++){let ce=P[ue];ge=K[ue];for(let ke=0,Je=ce.length;ke<Je;ke++){let $e=J(ce[ke],ge[ke],_e);y?Fe($e.x,$e.y+S[u-1].y,S[u-1].x+Q):Fe($e.x,$e.y,h+Q)}}}he(),Re();function he(){let q=s.length/3;if(d){let se=0,Q=G*se;for(let _e=0;_e<B;_e++){let ue=Be[_e];le(ue[2]+Q,ue[1]+Q,ue[0]+Q)}se=u+m*2,Q=G*se;for(let _e=0;_e<B;_e++){let ue=Be[_e];le(ue[0]+Q,ue[1]+Q,ue[2]+Q)}}else{for(let se=0;se<B;se++){let Q=Be[se];le(Q[2],Q[1],Q[0])}for(let se=0;se<B;se++){let Q=Be[se];le(Q[0]+G*u,Q[1]+G*u,Q[2]+G*u)}}n.addGroup(q,s.length/3-q,0)}function Re(){let q=s.length/3,se=0;xe(z,se),se+=z.length;for(let Q=0,_e=P.length;Q<_e;Q++){let ue=P[Q];xe(ue,se),se+=ue.length}n.addGroup(q,s.length/3-q,1)}function xe(q,se){let Q=q.length;for(;--Q>=0;){let _e=Q,ue=Q-1;ue<0&&(ue=q.length-1);for(let $=0,ce=u+m*2;$<ce;$++){let ke=G*$,Je=G*($+1),$e=se+_e+ke,N=se+ue+ke,dt=se+ue+Je,et=se+_e+Je;te($e,N,dt,et)}}}function Fe(q,se,Q){l.push(q),l.push(se),l.push(Q)}function le(q,se,Q){ae(q),ae(se),ae(Q);let _e=s.length/3,ue=v.generateTopUV(n,s,_e-3,_e-2,_e-1);Me(ue[0]),Me(ue[1]),Me(ue[2])}function te(q,se,Q,_e){ae(q),ae(se),ae(_e),ae(se),ae(Q),ae(_e);let ue=s.length/3,$=v.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Me($[0]),Me($[1]),Me($[3]),Me($[1]),Me($[2]),Me($[3])}function ae(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function Me(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,e.options)}},vp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new me(r,o),new me(a,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-h),new me(d,1-p),new me(x,1-g)]:[new me(a,1-l),new me(u,1-h),new me(f,1-p),new me(m,1-g)]}};function yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ki=class i extends aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Or=class i extends _t{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new D,d=new me,f=new D,p=new D,x=new D,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let S=n+v*u*s,y=Math.sin(S),A=Math.cos(S);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*A,o.push(h.x,h.y,h.z),d.x=v/t,d.y=M/(e.length-1),a.push(d.x,d.y);let _=l[3*M+0]*y,b=l[3*M+1],R=l[3*M+0]*A;c.push(_,b,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,A=y,M=y+e.length,_=y+e.length+1,b=y+1;r.push(A,M,b),r.push(_,b,M)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*d-o;for(let S=0;S<c;S++){let y=S*h-r;p.push(y,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let S=v+c*g,y=v+c*(g+1),A=v+1+c*(g+1),M=v+1+c*g;f.push(S,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Br=class i extends _t{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new D,p=new me;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,y=v+n+1,A=v+n+2,M=v+1;a.push(S,y,M),a.push(y,A,M)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ut=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,d=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=o+S*a,A=e*Math.cos(y),M=Math.sqrt(e*e-A*A),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let R=b/t,E=s+R*r;h.x=-M*Math.cos(E),h.y=A,h.z=M*Math.sin(E),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-S),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=u[g][v+1],y=u[g][v],A=u[g+1][v],M=u[g+1][v+1];(g!==0||o>0)&&f.push(S,y,M),(g!==n-1||l<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ft=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ei=class i extends _t{constructor(e=new Pr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new me,u=new D,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),v(),g()}function m(S){u=e.getPointAt(S/t,u);let y=o.normals[S],A=o.binormals[S];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+b*A.x,l.y=R*y.y+b*A.y,l.z=R*y.z+b*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let A=(s+1)*(S-1)+(y-1),M=(s+1)*S+(y-1),_=(s+1)*S+y,b=(s+1)*(S-1)+y;p.push(A,M,b),p.push(M,_,b)}}function v(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sh(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Zh={clone:ps,merge:_n},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ha=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fa=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=e,a=2*t-n;break;case sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,l=2*n-t;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+v*o[c+A]+S*o[l+A]+y*o[h+A];return r}},pa=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ma=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,v=h[g],S=h[g+1],y=e*d+p*2,A=u[y],M=u[y+1],_=Tp(n,t,v,A,s);r[p]=Jh(_,x,S,M,m)}return r}};function Jh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function wp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Tp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Jh(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=wp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ko(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ko(this.settings)&&(rh(this.settings.inTangents,e),rh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ko(this.settings)&&(oh(this.settings.inTangents,e),oh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ff(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ea;var Vi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=gr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var _a=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="number";var va=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},zr=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=gr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="vector";var Ma=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$h=new Ma,Sa=class{constructor(e){this.manager=e!==void 0?e:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=new D,Vo=new Tn,ei=new D,kr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Vo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Go,Vo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new D,ah=new me,lh=new me,xn=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,ah,lh),t.subVectors(lh,ah)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ci=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gr=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Ps=1,Xs=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Rs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new xn(Rs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new xn(Rs,Ps,e,t);o.layers=this.layers,this.add(o);let a=new xn(Rs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new xn(Rs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new xn(Rs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ba=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",Ap=new RegExp("["+kc+"]","g"),Gc="[^"+kc+"]",Ep="[^"+kc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),Lp=new RegExp("^"+Cp+Rp+Pp+Ip+"$"),Dp=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],cc=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Lp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(t.objectIndex)||Ho.includes(s)||Ho.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=cc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Yc=class Yc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Yc.prototype.isMatrix2=!0;var uc=Yc;function Vc(i,e,t,n){let s=Np(n);switch(t){case Rc:return i*e;case La:return i*e/s.components*s.byteLength;case Da:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case Na:return i*e*2/s.components*s.byteLength;case Pc:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case Ua:return i*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case za:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Ga:case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case $r:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(i){switch(i){case Un:case Tc:return{byteLength:1,components:1};case Js:case Ac:case Fn:return{byteLength:2,components:1};case Pa:case Ia:return{byteLength:2,components:4};case An:case Ra:case Sn:return{byteLength:4,components:1};case Ec:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _d(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gp(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ANISOTROPY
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,km=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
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
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:Qp,beginnormal_vertex:jp,bsdfs:em,iridescence_fragment:tm,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:um,common:hm,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:_m,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Em,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Gm,lights_fragment_end:Vm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:jm,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:o0,normal_pars_fragment:a0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:v0,dithering_pars_fragment:y0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:w0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:E0,skinning_pars_vertex:C0,skinning_vertex:R0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:k0,background_vert:G0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:$0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:j0,linedashed_frag:eg,meshbasic_vert:tg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:ug,meshphysical_vert:hg,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:_g,sprite_vert:vg,sprite_frag:yg},to=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:cs});r.uniforms.tEquirect.value=t;let o=new Yt(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=Jt),new Xs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},pl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new Yt(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ri||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ml(i,e,t){return new to(i,{minFilter:hs,generateMipmaps:e,type:Fn,colorSpace:Mi,depthBuffer:t})}function Ks(i,e,t){return new Vt({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:dn,blending:cs,depthTest:!1,depthWrite:!1})}function Kh(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qh(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mg=256,jh=256,Sg=512,$c=class{constructor(e){this._cubeMapGenerator=new pl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Qr(6/r),16),Mg),a=Math.min(2*o,jh),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ml(o,!1,!1),n.texture.minFilter=Jt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bg());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ri||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Qr(s),jh),Sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bg(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},di={basic:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:_n([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:_n([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:_n([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:_n([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:_n([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:_n([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:_n([Le.common,Le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:_n([Le.lights,Le.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};di.physical={uniforms:_n([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var dl={r:0,b:0,g:0},wg=new ft,vd=new ot;vd.set(-1,0,0,0,1,0,0,0,1);function Tg(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Ri||_===Xi||_===Wr||_===Xr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(A):M=e.get(M)}return M}function m(A){let M=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let b=A.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new $c(i)),_.renderTarget=p.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(A){let M=!1,_=x(A);_===null?S(o,a):_&&_.isColor&&(S(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new Yt(new zi(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:ps(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Tt,(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Yt(new Gt(2,2),new Vt({name:"BackgroundMaterial",uniforms:ps(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xt.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,M){A.getRGB(dl,zc(i)),t.buffers.color.setClear(dl.r,dl.g,dl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,S(o,a)},render:g,addToRenderList:v,dispose:y}}function Ag(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,F,L,O,z){let J=!1,G=h(P,O,L,F);r!==G&&(r=G,c(r.object)),J=f(P,O,L,z),J&&p(P,O,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(P,F,L,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,F,L,O){let z=O.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let G=P.isInstancedMesh===!0?P.id:0,j=J[G];j===void 0&&(j={},J[G]=j);let W=j[L.id];W===void 0&&(W={},j[L.id]=W);let K=W[z];return K===void 0&&(K=d(l()),W[z]=K),K}function d(P){let F=[],L=[],O=[];for(let z=0;z<t;z++)F[z]=0,L[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,F,L,O){let z=r.attributes,J=F.attributes,G=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let ge=z[W],ye=J[W];if(ye===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),ge===void 0||ge.attribute!==ye||ye&&ge.data!==ye.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function p(P,F,L,O){let z={},J=F.attributes,G=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let ge=J[W];ge===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));let ye={};ye.attribute=ge,ge&&ge.data&&(ye.data=ge.data),z[W]=ye,G++}r.attributes=z,r.attributesNum=G,r.index=O}function x(){let P=r.newAttributes;for(let F=0,L=P.length;F<L;F++)P[F]=0}function m(P){g(P,0)}function g(P,F){let L=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;L[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),z[P]!==F&&(i.vertexAttribDivisor(P,F),z[P]=F)}function v(){let P=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==P[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function S(P,F,L,O,z,J,G){G===!0?i.vertexAttribIPointer(P,F,L,z,J):i.vertexAttribPointer(P,F,L,O,z,J)}function y(P,F,L,O){x();let z=O.attributes,J=L.getAttributes(),G=F.defaultAttributeValues;for(let j in J){let W=J[j];if(W.location>=0){let K=z[j];if(K===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let ge=K.normalized,ye=K.itemSize,Be=e.get(K);if(Be===void 0)continue;let B=Be.buffer,re=Be.type,he=Be.bytesPerElement,Re=re===i.INT||re===i.UNSIGNED_INT||K.gpuType===Ra;if(K.isInterleavedBufferAttribute){let xe=K.data,Fe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,le=K.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)g(W.location+te,xe.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let te=0;te<W.locationSize;te++)m(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,B);for(let te=0;te<W.locationSize;te++)S(W.location+te,ye/W.locationSize,re,ge,Fe*he,(le+ye/W.locationSize*te)*he,Re)}else{if(K.isInstancedBufferAttribute){for(let xe=0;xe<W.locationSize;xe++)g(W.location+xe,K.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<W.locationSize;xe++)m(W.location+xe);i.bindBuffer(i.ARRAY_BUFFER,B);for(let xe=0;xe<W.locationSize;xe++)S(W.location+xe,ye/W.locationSize,re,ge,ye*he,ye/W.locationSize*xe*he,Re)}}else if(G!==void 0){let ge=G[j];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(W.location,ge);break;case 3:i.vertexAttrib3fv(W.location,ge);break;case 4:i.vertexAttrib4fv(W.location,ge);break;default:i.vertexAttrib1fv(W.location,ge)}}}}v()}function A(){R();for(let P in n){let F=n[P];for(let L in F){let O=F[L];for(let z in O){let J=O[z];for(let G in J)u(J[G].object),delete J[G];delete O[z]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let L in F){let O=F[L];for(let z in O){let J=O[z];for(let G in J)u(J[G].object),delete J[G];delete O[z]}}delete n[P.id]}function _(P){for(let F in n){let L=n[F];for(let O in L){let z=L[O];if(z[P.id]===void 0)continue;let J=z[P.id];for(let G in J)u(J[G].object),delete J[G];delete z[P.id]}}}function b(P){for(let F in n){let L=n[F],O=P.isInstancedMesh===!0?P.id:0,z=L[O];if(z!==void 0){for(let J in z){let G=z[J];for(let j in G)u(G[j].object),delete G[j];delete z[J]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function R(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Eg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==$n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Sn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:A,samples:M}}function Rg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,S=v*4,y=g.clippingState||null;l.value=y,y=u(p,d,S,f);for(let A=0;A!==S;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=f;S!==x;++S,y+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ed=256,Pg=3,Ig=20,yd=256,Md=16,Lg=3,Dg=new D,Ng=new Qe,gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Ng));let m=new Xs(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ed,Qr(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===Xi?this._setSize(e.image.length===0?ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ml(e,!1,!1),n=Math.log2(e)-Pg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ug(),this._integrationMaterial=Fg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Md);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Lg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ug(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function Fg(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function Og(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function Bg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wr||f===Xr)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new to(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Wr||f===Xr,x=f===Ri||f===Xi;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new gl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new gl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Wr?d.mapping=Ri:f===Xr&&(d.mapping=Xi),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?Bs:Os,y=new S(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,R=0;b<v;b+=3){let E=_[b+0],P=_[b+1],F=_[b+2];A[R++]=E,A[R++]=P,A[R++]=P,A[R++]=F,A[R++]=F,A[R++]=E}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let R=_+0,E=_+1,P=_+2;A[b++]=R,A[b++]=E,A[b++]=E,A[b++]=P,A[b++]=P,A[b++]=R}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Gg(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*A*4*h),_=new yr(M,y,A,h);_.type=Sn,_.needsUpdate=!0;let b=S*4;for(let E=0;E<h;E++){let P=m[E],F=g[E],L=v[E],O=y*A*4*E;for(let z=0;z<P.count;z++){let J=z*b;f===!0&&(s.fromBufferAttribute(P,z),M[O+J+0]=s.x,M[O+J+1]=s.y,M[O+J+2]=s.z,M[O+J+3]=0),p===!0&&(s.fromBufferAttribute(F,z),M[O+J+4]=s.x,M[O+J+5]=s.y,M[O+J+6]=s.z,M[O+J+7]=0),x===!0&&(s.fromBufferAttribute(L,z),M[O+J+8]=s.x,M[O+J+9]=s.y,M[O+J+10]=s.z,M[O+J+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new me(y,A)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wg(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Xg={[gc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[Mc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function qg(i,e,t,n,s,r){let o=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new _t;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let h=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(u,h),f=new Ci(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],y=!1,A=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=o.width,b=o.height;S.length>0&&a===null&&(a=new rn(_,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(_,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new kn(_,b),r===!0&&(c.format=ci,c.type=ds)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let P=S[E];P.setSize&&P.setSize(_,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===li&&S.length===0)return!1;if(v=_,_!==null){let b=_.width,R=_.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=li,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),b=(_-A)/1e3;A=_;let R=o,E=a;for(let P=0;P<S.length;P++){let F=S[P];F.enabled!==!1&&(F.render(M,E,R,b),F.needsSwap!==!1&&(R=E,E=E===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},xt.getTransfer(p)===Tt&&(h.defines.SRGB_TRANSFER="");let P=Xg[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Sd=new Mn,bd=new kn(1,1),wd=new Tr(1),Td=new yr,Ad=new ia,Ed=new wr,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),an(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),an(t,n)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),an(t,n)}}function ex(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(bd):r=Sd,t.setTexture2D(e||r,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ad,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(wd):r=Ed,t.setTextureCube(e||r,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Td,s)}function dx(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return hx}}function fx(i,e){i.uniform1fv(this.addr,e)}function px(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function mx(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function gx(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function xx(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _x(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yx(i,e){i.uniform1iv(this.addr,e)}function Mx(i,e){i.uniform2iv(this.addr,e)}function Sx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function wx(i,e){i.uniform1uiv(this.addr,e)}function Tx(i,e){i.uniform2uiv(this.addr,e)}function Ax(i,e){i.uniform3uiv(this.addr,e)}function Ex(i,e){i.uniform4uiv(this.addr,e)}function Cx(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(bd):o=Sd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Rx(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ad,r[o])}function Px(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(wd):o=Ed;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ix(i,e,t){let n=this.cache,s=e.length,r=_l(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Td,r[o])}function Lx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dx(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function od(i,e){i.seq.push(e),i.map[e.id]=e}function Dx(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),o=Zc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){od(t,c===void 0?new Kc(a,i,e):new Qc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new jc(a),od(t,h)),t=h}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Dx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nx=37297,Ux=0;function Fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ld=new ot;function Ox(i){xt._getMatrix(ld,xt.workingColorSpace,i);let e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fx(i.getShaderSource(e),a)}else return r}function Bx(i,e){let t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[gc]:"Linear",[xc]:"Reinhard",[_c]:"Cineon",[vc]:"ACESFilmic",[Mc]:"AgX",[Sc]:"Neutral",[yc]:"Custom"};function kx(i,e){let t=zx[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fl=new D;function Gx(){xt.getLuminanceCoefficients(fl);let i=fl.x.toFixed(4),e=fl.y.toFixed(4),t=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Hx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function eo(i){return i!==""}function ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(Xx,qx)}function qx(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eu(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(Yx,Zx)}function Zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Jx={[Vr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[Xi]:"ENVMAP_MODE_REFRACTION"};function Qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function e_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jx[i.combine]||"ENVMAP_BLENDING_NONE"}function t_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$x(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Qx(t),h=e_(t),d=Vx(t),f=Hx(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(eo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(eo).join(`
`),m.length>0&&(m+=`
`)):(x=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?ht.tonemapping_pars_fragment:"",t.toneMapping!==li?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),o=eu(o),o=ud(o,t),o=hd(o,t),a=eu(a),a=ud(a,t),a=hd(a,t),o=dd(o),a=dd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===En?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===En?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,S=g+m+a,y=ad(s,s.VERTEX_SHADER,v),A=ad(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",O=P.trim(),z=F.trim(),J=L.trim(),G=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let W=cd(s,y,"vertex"),K=cd(s,A,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+W+`
`+K)}else O!==""?it("WebGLProgram: Program Info Log:",O):(z===""||J==="")&&(j=!1);j&&(E.diagnostics={runnable:G,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(y),s.deleteShader(A),_=new $s(s,p),b=Wx(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Nx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var n_=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function i_(i){return i===qi||i===$r||i===Kr}function s_(i,e,t,n,s,r){let o=new Mr,a=new tu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,E,P,F){let L=E.fog,O=P.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||z,J),j=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=K!==void 0?K.length:0,ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let Be,B,re,he;if(j){let Ie=di[j];Be=Ie.vertexShader,B=Ie.fragmentShader}else{Be=_.vertexShader,B=_.fragmentShader;let Ie=a.getVertexShaderStage(_),ct=a.getFragmentShaderStage(_);a.update(_,Ie,ct),re=Ie.id,he=ct.id}let Re=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,le=P.isBatchedMesh===!0,te=!!_.map,ae=!!_.matcap,Me=!!G,q=Me&&G.isPMREMTexture===!0,se=!!_.aoMap,Q=!!_.lightMap,_e=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,$=!!_.displacementMap,ce=!!_.emissiveMap,ke=!!_.metalnessMap,Je=!!_.roughnessMap,$e=_.anisotropy>0,N=_.clearcoat>0,dt=_.diffuseRoughness>0,et=_.dispersion>0,at=_.retroreflectivity>0,ve=_.iridescence>0,It=_.sheen>0,Ze=_.transmission>0,tt=$e&&!!_.anisotropyMap,C=N&&!!_.clearcoatMap,w=N&&!!_.clearcoatNormalMap,V=N&&!!_.clearcoatRoughnessMap,de=dt&&!!_.diffuseRoughnessMap,oe=ve&&!!_.iridescenceMap,be=ve&&!!_.iridescenceThicknessMap,Te=It&&!!_.sheenColorMap,ne=It&&!!_.sheenRoughnessMap,ie=!!_.specularMap,we=!!_.specularColorMap,Ge=!!_.specularIntensityMap,I=Ze&&!!_.transmissionMap,ee=Ze&&!!_.thicknessMap,fe=!!_.gradientMap,Se=!!_.alphaMap,Ce=_.alphaTest>0,Pe=!!_.alphaHash,st=!!_.extensions,pe=li;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(pe=i.toneMapping);let lt=q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,qe={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:B,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:le,batchingColor:le&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:ae,envMap:Me,envMapMode:Me&&G.mapping,envMapPMREM:q,envMapMaxLod:q?lt.length-1:null,envMapSize:q?lt[0].width:null,aoMap:se,lightMap:Q,bumpMap:_e,normalMap:ue,displacementMap:$,emissiveMap:ce,normalMapObjectSpace:ue&&_.normalMapType===Rh,normalMapTangentSpace:ue&&_.normalMapType===Ic,packedNormalMap:ue&&_.normalMapType===Ic&&i_(_.normalMap.format),metalnessMap:ke,roughnessMap:Je,anisotropy:$e,anisotropyMap:tt,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:dt,diffuseRoughnessMap:de,dispersion:et,retroreflection:at,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:be,sheen:It,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:we,specularIntensityMap:Ge,transmission:Ze,transmissionMap:I,thicknessMap:ee,gradientMap:fe,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:Pe,combine:_.combine,mapUv:te&&f(_.map.channel),aoMapUv:se&&f(_.aoMap.channel),lightMapUv:Q&&f(_.lightMap.channel),bumpMapUv:_e&&f(_.bumpMap.channel),normalMapUv:ue&&f(_.normalMap.channel),displacementMapUv:$&&f(_.displacementMap.channel),emissiveMapUv:ce&&f(_.emissiveMap.channel),metalnessMapUv:ke&&f(_.metalnessMap.channel),roughnessMapUv:Je&&f(_.roughnessMap.channel),anisotropyMapUv:tt&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:we&&f(_.specularColorMap.channel),specularIntensityMapUv:Ge&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:ee&&f(_.thicknessMap.channel),alphaMapUv:Se&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||$e),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(te||Se),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:ce&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dt,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=d[_.type],R;if(b){let E=di[b];R=Zh.clone(E.uniforms)}else R=_.uniforms;return R}function S(_,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new t_(i,b,_,s),c.push(R),u.set(b,R)),R}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function r_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function o_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=a(d,f,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,f,p,x,m,g){let v=a(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||o_),n.length>1&&n.sort(f||pd),s.length>1&&s.sort(f||pd)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function a_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new md,i.set(n,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Qe};break;case"SpotLight":t={position:new D,direction:new D,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function c_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var u_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d_(i){let e=new l_,t=c_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ft,o=new ft;function a(c){let u=0,h=0,d=0,f=0,p=0,x=0,m=0,g=0,v=0,S=0,y=0,A=0,M=0,_=0,b=0,R=0;c.sort(h_);for(let P=0,F=c.length;P<F;P++){let L=c[P],O=L.color,z=L.intensity,J=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qi?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*z,h+=O.g*z,d+=O.b*z;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,K=t.get(L);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=G;let ge=W.getViewportCount();for(let ye=0;ye<ge;ye++)n.sunShadowMatrix[x+ye]=W.getMatrix(ye),n.sunShadowCascade[x+ye]=W._cascadeData[ye];x+=ge,p++}n.sun[f]=j,f++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,K=t.get(L);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=j,m++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(O).multiplyScalar(z),j.distance=J,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[v]=j;let W=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,W.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=W.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=G,_++}v++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(O).multiplyScalar(z),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=j,S++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let W=L.shadow,K=t.get(L);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=j,g++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(z),j.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[y]=j,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=b,n.version=u_++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function gd(i){let e=new d_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gd(i),e.set(s,[a])):r>=o.length?(a=new gd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],x_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],xd=new ft,jr=new D,Jc=new D;function __(i,e,t){let n=new os,s=new me,r=new me,o=new At,a=new ha,l=new da,c={},u=t.maxTextureSize,h={[ai]:dn,[dn]:ai,[Dt]:Dt},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let g=this.type;this.render=function(M,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===hh&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=M.length;O<z;O++){let J=M[O],G=J.shadow;if(G===void 0){it("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qs){if(J.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new rn(s.x,s.y,{format:qi,type:Fn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new kn(s.x,s.y,Sn),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=ii,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt}else J.isPointLight?(G.map=new to(s.x),G.map.depthTexture=new Tr(s.x,An)):(G.map=new rn(s.x,s.y),G.map.depthTexture=new kn(s.x,s.y,An)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=ii,this.type===Vr?(G.map.depthTexture.compareFunction=W?Dc:Lc,G.map.depthTexture.minFilter=Jt,G.map.depthTexture.magFilter=Jt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,b);let ge=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let ye=0;ye<K;ye++){let Be=G.getCamera(ye);if(J.isPointLight){let B=G.camera,re=G.matrix,he=J.distance||B.far;he!==B.far&&(B.far=he,B.updateProjectionMatrix()),jr.setFromMatrixPosition(J.matrixWorld),B.position.copy(jr),Jc.copy(B.position),Jc.add(g_[ye]),B.up.copy(x_[ye]),B.lookAt(Jc),B.updateMatrixWorld(),re.makeTranslation(-jr.x,-jr.y,-jr.z),xd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G._frustum.setFromProjectionMatrix(xd,B.coordinateSystem,B.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(G.map),i.clear());let B=G.getViewport(ye);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o)}n=G.getFrustum(ye),y(_,b,Be,J,ge,this.type)}G.isPointLightShadow!==!0&&this.type===qs&&v(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,P)};function v(M,_){let b=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new rn(s.x,s.y,{format:qi,type:Fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function S(M,_,b,R){let E=null,P=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=E.uuid,L=_.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let z=O[L];z===void 0&&(z=E.clone(),O[L]=z,_.addEventListener("dispose",A)),E=z}if(E.visible=_.visible,E.wireframe=_.wireframe,R===qs?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:h[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=b}return E}function y(M,_,b,R,E,P){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===qs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let O=e.update(M),z=M.material;if(Array.isArray(z)){let J=O.groups;for(let G=0,j=J.length;G<j;G++){let W=J[G],K=z[W.materialIndex];if(K&&K.visible){let ge=S(M,K,R,P);M.onBeforeShadow(i,M,_,b,O,ge,W),i.renderBufferDirect(b,null,O,ge,M,W),M.onAfterShadow(i,M,_,b,O,ge,W)}}}else if(z.visible){let J=S(M,z,R,P);M.onBeforeShadow(i,M,_,b,O,J,null),i.renderBufferDirect(b,null,O,J,M,null),M.onAfterShadow(i,M,_,b,O,J,null)}}let L=M.children;for(let O=0,z=L.length;O<z;O++)y(L[O],_,b,R,E,P)}function A(M){M.target.removeEventListener("dispose",A);for(let b in c){let R=c[b],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function v_(i,e){function t(){let I=!1,ee=new At,fe=null,Se=new At(0,0,0,0);return{setMask:function(Ce){fe!==Ce&&!I&&(i.colorMask(Ce,Ce,Ce,Ce),fe=Ce)},setLocked:function(Ce){I=Ce},setClear:function(Ce,Pe,st,pe,lt){lt===!0&&(Ce*=pe,Pe*=pe,st*=pe),ee.set(Ce,Pe,st,pe),Se.equals(ee)===!1&&(i.clearColor(Ce,Pe,st,pe),Se.copy(ee))},reset:function(){I=!1,fe=null,Se.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,fe=null,Se=null,Ce=null;return{setReversed:function(Pe){if(ee!==Pe){let st=e.get("EXT_clip_control");Pe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ee=Pe;let pe=Ce;Ce=null,this.setClear(pe)}},getReversed:function(){return ee},setTest:function(Pe){Pe?xe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!I&&(i.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(ee&&(Pe=kh[Pe]),Se!==Pe){switch(Pe){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,ee&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){I=!1,fe=null,Se=null,Ce=null,ee=!1}}}function s(){let I=!1,ee=null,fe=null,Se=null,Ce=null,Pe=null,st=null,pe=null,lt=null;return{setTest:function(qe){I||(qe?xe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!I&&(i.stencilMask(qe),ee=qe)},setFunc:function(qe,Ie,ct){(fe!==qe||Se!==Ie||Ce!==ct)&&(i.stencilFunc(qe,Ie,ct),fe=qe,Se=Ie,Ce=ct)},setOp:function(qe,Ie,ct){(Pe!==qe||st!==Ie||pe!==ct)&&(i.stencilOp(qe,Ie,ct),Pe=qe,st=Ie,pe=ct)},setLocked:function(qe){I=qe},setClear:function(qe){lt!==qe&&(i.clearStencil(qe),lt=qe)},reset:function(){I=!1,ee=null,fe=null,Se=null,Ce=null,Pe=null,st=null,pe=null,lt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,y=null,A=null,M=null,_=null,b=new Qe(0,0,0),R=0,E=!1,P=null,F=null,L=null,O=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let K=null,ge={},ye=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),B=new At().fromArray(ye),re=new At().fromArray(Be);function he(I,ee,fe,Se){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(I,Pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<fe;st++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ee+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let Re={};Re[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(Ls),ue(!1),$(hc),xe(i.CULL_FACE),Q(cs);function xe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Fe(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function le(I,ee){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ee&&d[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),d[i.DRAW_FRAMEBUFFER]=ee,d[i.READ_FRAMEBUFFER]=ee,!0):d[I]===ee?!1:(i.bindFramebuffer(I,ee),d[I]=ee,!0)}function te(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function ae(I,ee){let fe=p,Se=!1;if(I){fe=f.get(ee),fe===void 0&&(fe=[],f.set(ee,fe));let Ce=I.textures;if(fe.length!==Ce.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,st=Ce.length;Pe<st;Pe++)fe[Pe]=i.COLOR_ATTACHMENT0+Pe;fe.length=Ce.length,Se=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(fe)}function Me(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let q={[Nn]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[fh]:i.FUNC_REVERSE_SUBTRACT};q[ph]=i.MIN,q[mh]=i.MAX;let se={[Ta]:i.ZERO,[Zs]:i.ONE,[gh]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[xh]:i.ONE_MINUS_SRC_COLOR,[us]:i.ONE_MINUS_SRC_ALPHA,[Mh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Aa]:i.CONSTANT_ALPHA,[Ea]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(I,ee,fe,Se,Ce,Pe,st,pe,lt,qe){if(I===cs){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),I!==Wi){if(I!==g||qe!==E){if((v!==Nn||A!==Nn)&&(i.blendEquation(i.FUNC_ADD),v=Nn,A=Nn),qe)switch(I){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",I);break}S=null,y=null,M=null,_=null,b.set(0,0,0),R=0,g=I,E=qe}return}Ce=Ce||ee,Pe=Pe||fe,st=st||Se,(ee!==v||Ce!==A)&&(i.blendEquationSeparate(q[ee],q[Ce]),v=ee,A=Ce),(fe!==S||Se!==y||Pe!==M||st!==_)&&(i.blendFuncSeparate(se[fe],se[Se],se[Pe],se[st]),S=fe,y=Se,M=Pe,_=st),(pe.equals(b)===!1||lt!==R)&&(i.blendColor(pe.r,pe.g,pe.b,lt),b.copy(pe),R=lt),g=I,E=!1}function _e(I,ee){I.side===Dt?Fe(i.CULL_FACE):xe(i.CULL_FACE);let fe=I.side===dn;ee&&(fe=!fe),ue(fe),I.blending===Ys&&I.transparent===!1?Q(cs):Q(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let Se=I.stencilWrite;a.setTest(Se),Se&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function $(I){I!==ch?(xe(i.CULL_FACE),I!==F&&(I===hc?i.cullFace(i.BACK):I===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),F=I}function ce(I){I!==L&&(G&&i.lineWidth(I),L=I)}function ke(I,ee,fe){I?(xe(i.POLYGON_OFFSET_FILL),(O!==ee||z!==fe)&&(O=ee,z=fe,o.getReversed()&&(ee=-ee,fe=-fe),i.polygonOffset(ee,fe))):Fe(i.POLYGON_OFFSET_FILL)}function Je(I){I?xe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function $e(I){I===void 0&&(I=i.TEXTURE0+J-1),K!==I&&(i.activeTexture(I),K=I)}function N(I,ee,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+J-1:fe=K);let Se=ge[fe];Se===void 0&&(Se={type:void 0,texture:void 0},ge[fe]=Se),(Se.type!==I||Se.texture!==ee)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(I,ee||Re[I]),Se.type=I,Se.texture=ee)}function dt(){let I=ge[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function ve(){try{i.texSubImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function It(){try{i.texSubImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function de(){try{i.texImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function oe(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function be(I,ee){h[I]!==ee&&(i.pixelStorei(I,ee),h[I]=ee)}function Te(I){B.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),B.copy(I))}function ne(I){re.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),re.copy(I))}function ie(I,ee){let fe=c.get(ee);fe===void 0&&(fe=new WeakMap,c.set(ee,fe));let Se=fe.get(I);Se===void 0&&(Se=i.getUniformBlockIndex(ee,I.name),i.uniformBlockBinding(ee,Se,Se),fe.set(I,Se))}function we(I,ee,fe){let Ce=c.get(ee).get(I);l[Ce]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,fe),l[Ce]=fe)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,ge={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,y=null,A=null,M=null,_=null,b=new Qe(0,0,0),R=0,E=!1,P=null,F=null,L=null,O=null,z=null,B.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Fe,bindFramebuffer:le,getBoundFramebuffer:te,drawBuffers:ae,useProgram:Me,setBlending:Q,setMaterial:_e,setFlipSided:ue,setCullFace:$,setLineWidth:ce,setPolygonOffset:ke,setScissorTest:Je,activeTexture:$e,bindTexture:N,unbindTexture:dt,compressedTexImage2D:et,compressedTexImage3D:at,texImage2D:V,texImage3D:de,pixelStorei:be,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:we,texStorage2D:C,texStorage3D:w,texSubImage2D:ve,texSubImage3D:It,compressedTexSubImage2D:Ze,compressedTexSubImage3D:tt,scissor:Te,viewport:ne,reset:Ge}}function y_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):vr("canvas")}function v(C,w,V){let de=1,oe=tt(C);if((oe.width>V||oe.height>V)&&(de=V/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let be=Math.floor(de*oe.width),Te=Math.floor(de*oe.height);d===void 0&&(d=g(be,Te));let ne=w?g(be,Te):d;return ne.width=be,ne.height=Te,ne.getContext("2d").drawImage(C,0,0,be,Te),it("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+be+"x"+Te+")."),ne}else return"data"in C&&it("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function S(C){return C.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,V,de,oe,be=!1){if(C!==null){if(i[C]!==void 0)return i[C];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8),V===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),V===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),w===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8),V===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),V===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),V===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let ie=be?xr:xt.getTransfer(oe);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=ie===Tt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),V===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(C,w){let V;return C?w===null||w===An||w===ds?V=i.DEPTH24_STENCIL8:w===Sn?V=i.DEPTH32F_STENCIL8:w===Js&&(V=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===An||w===ds?V=i.DEPTH_COMPONENT24:w===Sn?V=i.DEPTH_COMPONENT32F:w===Js&&(V=i.DEPTH_COMPONENT16),V}function b(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==zt&&C.minFilter!==Jt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),x.register(C,w,w)}function E(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function P(C){L(C.target)}function F(C){O(C.target)}function L(C){C.removeEventListener("dispose",P),E(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function O(C){C.removeEventListener("dispose",F),E(C),j(C)}function z(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):L(w))}p.clear(),h.clear()}function J(C){let w=n.get(C);if(w.__webglInit===void 0)return;let V=C.source,de=f.get(V);if(de){let oe=de[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&G(C),Object.keys(de).length===0&&f.delete(V)}n.remove(C)}function G(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let V=C.source,de=f.get(V);delete de[w.__cacheKey],o.memory.textures--}function j(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&L(V),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let be=0;be<w.__webglFramebuffer[oe].length;be++)i.deleteFramebuffer(w.__webglFramebuffer[oe][be]);else i.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[oe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=C.textures;for(let oe=0,be=de.length;oe<be;oe++){let Te=n.get(de[oe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(de[oe])}n.remove(C)}let W=0;function K(){W=0}function ge(){return W}function ye(C){W=C}function Be(){let C=W;return C>=s.maxTextures&&it("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function B(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function re(C,w){let V=n.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let de=C.image;if(de===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,C,w);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function he(C,w){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Q(V,C,w);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Re(C,w){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Q(V,C,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function xe(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){_e(V,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Fe={[Fi]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},le={[zt]:i.NEAREST,[Ca]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},te={[Ih]:i.NEVER,[Nc]:i.ALWAYS,[Lh]:i.LESS,[Lc]:i.LEQUAL,[Dh]:i.EQUAL,[Dc]:i.GEQUAL,[Nh]:i.GREATER,[Uh]:i.NOTEQUAL};function ae(C,w){let V=w.magFilter,de=w.minFilter;if(w.type===Sn&&w.format!==ii&&w.format!==ci&&e.has("OES_texture_float_linear")===!1&&((V!==zt||de!==zt&&de!==Ca)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=zt,de=de!==zt&&de!==Jt&&w.mipmaps.length>0?Ca:zt),i.texParameteri(C,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,le[V]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,le[de]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zt||w.minFilter!==wc&&w.minFilter!==hs||w.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),R(w));let de=w.source,oe=f.get(de);oe===void 0&&(oe={},f.set(de,oe));let be=B(w);if(be!==C.__cacheKey){oe[be]===void 0&&(oe[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[be].usedTimes++;let Te=oe[C.__cacheKey];Te!==void 0&&(oe[C.__cacheKey].usedTimes--,Te.usedTimes===0&&G(w)),C.__cacheKey=be,C.__webglTexture=oe[be].texture}return V}function q(C,w,V){return Math.floor(Math.floor(C/V)/w)}function se(C,w,V,de){let be=C.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,de,w.data);else{be.sort((Ge,I)=>Ge.start-I.start);let Te=0;for(let Ge=1;Ge<be.length;Ge++){let I=be[Te],ee=be[Ge],fe=I.start+I.count,Se=q(ee.start,w.width,4),Ce=q(I.start,w.width,4);ee.start<=fe+1&&Se===Ce&&q(ee.start+ee.count-1,w.width,4)===Se?I.count=Math.max(I.count,ee.start+ee.count-I.start):(++Te,be[Te]=ee)}be.length=Te+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ge=0,I=be.length;Ge<I;Ge++){let ee=be[Ge],fe=Math.floor(ee.start/4),Se=Math.ceil(ee.count/4),Ce=fe%w.width,Pe=Math.floor(fe/w.width),st=Se,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,st,pe,V,de,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Q(C,w,V){let de=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=i.TEXTURE_3D);let oe=Me(C,w),be=w.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+V);let Te=n.get(be);if(be.version!==Te.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pe=xt.getPrimaries(xt.workingColorSpace),lt=w.colorSpace===Pi?null:xt.getPrimaries(w.colorSpace),qe=w.colorSpace===Pi||pe===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,s.maxTextureSize);ie=Ze(w,ie);let we=r.convert(w.format,w.colorSpace),Ge=r.convert(w.type),I=M(w.internalFormat,we,Ge,w.normalized,w.colorSpace,w.isVideoTexture);ae(de,w);let ee,fe=w.mipmaps,Se=w.isVideoTexture!==!0,Ce=Te.__version===void 0||oe===!0,Pe=be.dataReady,st=b(w,ie);if(w.isDepthTexture)I=_(w.format===ci,w.type),Ce&&(Se?t.texStorage2D(i.TEXTURE_2D,1,I,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,I,ie.width,ie.height,0,we,Ge,null));else if(w.isDataTexture)if(fe.length>0){Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,st,I,fe[0].width,fe[0].height);for(let pe=0,lt=fe.length;pe<lt;pe++)ee=fe[pe],Se?Pe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,we,Ge,ee.data):t.texImage2D(i.TEXTURE_2D,pe,I,ee.width,ee.height,0,we,Ge,ee.data);w.generateMipmaps=!1}else Se?(Ce&&t.texStorage2D(i.TEXTURE_2D,st,I,ie.width,ie.height),Pe&&se(w,ie,we,Ge)):t.texImage2D(i.TEXTURE_2D,0,I,ie.width,ie.height,0,we,Ge,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,I,fe[0].width,fe[0].height,ie.depth);for(let pe=0,lt=fe.length;pe<lt;pe++)if(ee=fe[pe],w.format!==$n)if(we!==null)if(Se){if(Pe)if(w.layerUpdates.size>0){let qe=Vc(ee.width,ee.height,w.format,w.type);for(let Ie of w.layerUpdates){let ct=ee.data.subarray(Ie*qe/ee.data.BYTES_PER_ELEMENT,(Ie+1)*qe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ie,ee.width,ee.height,1,we,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,we,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,I,ee.width,ee.height,ie.depth,0,ee.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,ie.depth,we,Ge,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,I,ee.width,ee.height,ie.depth,0,we,Ge,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,st,I,fe[0].width,fe[0].height);for(let pe=0,lt=fe.length;pe<lt;pe++)ee=fe[pe],w.format!==$n?we!==null?Se?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,we,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,I,ee.width,ee.height,0,ee.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Pe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,we,Ge,ee.data):t.texImage2D(i.TEXTURE_2D,pe,I,ee.width,ee.height,0,we,Ge,ee.data)}else if(w.isDataArrayTexture)if(Se){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,I,ie.width,ie.height,ie.depth),Pe)if(w.layerUpdates.size>0){let pe=Vc(ie.width,ie.height,w.format,w.type);for(let lt of w.layerUpdates){let qe=ie.data.subarray(lt*pe/ie.data.BYTES_PER_ELEMENT,(lt+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ie.width,ie.height,1,we,Ge,qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,we,Ge,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,ie.width,ie.height,ie.depth,0,we,Ge,ie.data);else if(w.isData3DTexture)Se?(Ce&&t.texStorage3D(i.TEXTURE_3D,st,I,ie.width,ie.height,ie.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,we,Ge,ie.data)):t.texImage3D(i.TEXTURE_3D,0,I,ie.width,ie.height,ie.depth,0,we,Ge,ie.data);else if(w.isFramebufferTexture){if(Ce)if(Se)t.texStorage2D(i.TEXTURE_2D,st,I,ie.width,ie.height);else{let pe=ie.width,lt=ie.height;for(let qe=0;qe<st;qe++)t.texImage2D(i.TEXTURE_2D,qe,I,pe,lt,0,we,Ge,null),pe>>=1,lt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==pe){pe.appendChild(ie),h.add(w),pe.onpaint=ct=>{let jt=ct.changedElements;for(let Hn of h)jt.includes(Hn.image)&&(Hn.needsUpdate=!0)},pe.requestPaint();return}let lt;try{lt=pe.getElementImageDefaultSize(ie)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;pe.requestPaint();return}let qe=Math.ceil(lt.width),Ie=Math.ceil(lt.height);if(qe===0||Ie===0)return;(Ce||C.__width!==qe||C.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=qe,C.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:qe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(Se&&Ce){let pe=tt(fe[0]);t.texStorage2D(i.TEXTURE_2D,st,I,pe.width,pe.height)}for(let pe=0,lt=fe.length;pe<lt;pe++)ee=fe[pe],Se?Pe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we,Ge,ee):t.texImage2D(i.TEXTURE_2D,pe,I,we,Ge,ee);w.generateMipmaps=!1}else if(Se){if(Ce){let pe=tt(ie);t.texStorage2D(i.TEXTURE_2D,st,I,pe.width,pe.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ge,ie)}else t.texImage2D(i.TEXTURE_2D,0,I,we,Ge,ie);S(w)&&w.mipmapsAutoUpdate===!0&&y(de),Te.__version=be.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function _e(C,w,V){if(w.image.length!==6)return;let de=Me(C,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let be=n.get(oe);if(oe.version!==be.__version||de===!0){t.activeTexture(i.TEXTURE0+V);let Te=xt.getPrimaries(xt.workingColorSpace),ne=w.colorSpace===Pi?null:xt.getPrimaries(w.colorSpace),ie=w.colorSpace===Pi||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,Ge=w.image[0]&&w.image[0].isDataTexture,I=[];for(let Ie=0;Ie<6;Ie++)!we&&!Ge?I[Ie]=v(w.image[Ie],!0,s.maxCubemapSize):I[Ie]=Ge?w.image[Ie].image:w.image[Ie],I[Ie]=Ze(w,I[Ie]);let ee=I[0],fe=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),Ce=M(w.internalFormat,fe,Se,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,st=be.__version===void 0||de===!0,pe=oe.dataReady,lt=b(w,ee);ae(i.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(Ce=_(w.format===ci,w.type),st)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ee.width,ee.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,ee.width,ee.height,0,fe,Se,null)}else if(we){Pe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Ce,ee.width,ee.height);for(let Ie=0;Ie<6;Ie++){qe=I[Ie].mipmaps;for(let ct=0;ct<qe.length;ct++){let jt=qe[ct];w.format!==$n?fe!==null?Pe?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,jt.width,jt.height,fe,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,Ce,jt.width,jt.height,0,jt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,jt.width,jt.height,fe,Se,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,Ce,jt.width,jt.height,0,fe,Se,jt.data)}}}else{if(qe=w.mipmaps,Pe&&st){qe.length>0&&lt++;let Ie=tt(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Ce,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ge){Pe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,I[Ie].width,I[Ie].height,fe,Se,I[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,I[Ie].width,I[Ie].height,0,fe,Se,I[Ie].data);for(let ct=0;ct<qe.length;ct++){let Hn=qe[ct].image[Ie].image;Pe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,Hn.width,Hn.height,fe,Se,Hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,Ce,Hn.width,Hn.height,0,fe,Se,Hn.data)}}else{Pe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,fe,Se,I[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,fe,Se,I[Ie]);for(let ct=0;ct<qe.length;ct++){let jt=qe[ct];Pe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,fe,Se,jt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,Ce,fe,Se,jt.image[Ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),be.__version=oe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ue(C,w,V,de,oe,be){let Te=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),ie=M(V.internalFormat,Te,ne,V.normalized,V.colorSpace),we=n.get(w),Ge=n.get(V);if(Ge.__renderTarget=w,!we.__hasExternalTextures){let I=Math.max(1,w.width>>be),ee=Math.max(1,w.height>>be);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,be,ie,I,ee,w.depth,0,Te,ne,null):t.texImage2D(oe,be,ie,I,ee,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,Ge.__webglTexture,0,at(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,Ge.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(C,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let de=w.depthTexture,oe=de&&de.isDepthTexture?de.type:null,be=_(w.stencilBuffer,oe),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(w),be,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(w),be,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,be,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let de=w.textures;for(let oe=0;oe<de.length;oe++){let be=de[oe],Te=r.convert(be.format,be.colorSpace),ne=r.convert(be.type),ie=M(be.internalFormat,Te,ne,be.normalized,be.colorSpace);ve(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(w),ie,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(C,w,V){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(w.depthTexture);oe.__renderTarget=w;let be=de?w.depthTexture.image[0]:w.depthTexture.image;(!oe.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),de?xe(w.depthTexture,0):re(w.depthTexture,0);let Te=oe.__webglTexture,ne=at(w),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,we=w.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ii)ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,we,ie,Te,0);else if(w.depthTexture.format===ci)ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,we,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(C){let w=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let de=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=de}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let de=0;de<6;de++)ce(w.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?ce(w.__webglFramebuffer[0],C,0):ce(w.__webglFramebuffer,C,0);else if(V){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=i.createRenderbuffer(),$(w.__webglDepthbuffer[de],C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,be)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$(w.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,w,V){let de=n.get(C);w!==void 0&&ue(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ke(C)}function $e(C){let w=C.texture,V=n.get(C),de=n.get(w);C.addEventListener("dispose",F),R(C);let oe=C.textures,be=C.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=w.version,o.memory.textures++),be){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)V.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else V.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)V.__webglFramebuffer[ne]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,ie=oe.length;ne<ie;ne++){let we=n.get(oe[ne]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ve(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){let ie=oe[ne];V.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let we=r.convert(ie.format,ie.colorSpace),Ge=r.convert(ie.type),I=M(ie.internalFormat,we,Ge,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),ee=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),$(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)ue(V.__webglFramebuffer[ne][ie],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else ue(V.__webglFramebuffer[ne],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ie=oe.length;ne<ie;ne++){let we=oe[ne],Ge=n.get(we),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ge.__webglTexture),ae(I,we),ue(V.__webglFramebuffer,C,we,i.COLOR_ATTACHMENT0+ne,I,0),S(we)&&y(I)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,de.__webglTexture),ae(ne,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)ue(V.__webglFramebuffer[ie],C,w,i.COLOR_ATTACHMENT0,ne,ie);else ue(V.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ne,0);S(w)?y(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ke(C)}function N(C){let w=C.textures;for(let V=0,de=w.length;V<de;V++){let oe=w[V];if(S(oe)&&oe.mipmapsAutoUpdate===!0){let be=A(C),Te=n.get(oe).__webglTexture;t.bindTexture(be,Te),y(be),t.unbindTexture()}}}let dt=[];function et(C){if(C.samples>0){if(ve(C)===!1){let w=C.textures,V=C.width,de=C.height,oe=i.COLOR_BUFFER_BIT,be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),ne=w.length>1;if(ne)for(let we=0;we<w.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<w.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Ge=n.get(w[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,V,de,0,0,V,de,oe,i.NEAREST),l===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&dt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let we=0;we<w.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Ge=n.get(w[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function ve(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ze(C,w){let V=C.colorSpace,de=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Mi&&V!==Pi&&(xt.getTransfer(V)===Tt?(de!==$n||oe!==Un)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",V)),w}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=K,this.getTextureUnits=ge,this.setTextureUnits=ye,this.setTexture2D=re,this.setTexture2DArray=he,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=Je,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ve,this.dispose=z}function M_(i,e){function t(n,s=Pi){let r,o=xt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Pc)return i.RGB;if(n===$n)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===La)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===qr||n===Yr||n===Zr||n===Jr)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Va||n===Ha||n===Wa||n===$r||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ga)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===ul||n===Kr||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:S_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new iu,g={},v=t.getContextAttributes(),S=null,y=null,A=[],M=[],_=new me,b=null,R=null,E=new xn;E.viewport=new At;let P=new xn;P.viewport=new At;let F=[E,P],L=new ba,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let re=A[B];return re===void 0&&(re=new Fs,A[B]=re),re.getTargetRaySpace()},this.getControllerGrip=function(B){let re=A[B];return re===void 0&&(re=new Fs,A[B]=re),re.getGripSpace()},this.getHand=function(B){let re=A[B];return re===void 0&&(re=new Fs,A[B]=re),re.getHandSpace()};function J(B){let re=M.indexOf(B.inputSource);if(re===-1)return;let he=A[re];he!==void 0&&(he.update(B.inputSource,B.frame,c||o),he.dispatchEvent({type:B.type,data:B.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let B=0;B<A.length;B++){let re=M[B];re!==null&&(M[B]=null,A[B].disconnect(re))}O=null,z=null,m.reset();for(let B in g)delete g[B];if(e.setRenderTarget(S),f=null,d=null,h=null,s=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Re=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?ci:ii,Re=v.stencil?ds:An);let Fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rn(d.textureWidth,d.textureHeight,{format:$n,type:Un,depthTexture:new kn(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(B){for(let re=0;re<B.removed.length;re++){let he=B.removed[re],Re=M.indexOf(he);Re>=0&&(M[Re]=null,A[Re].disconnect(he))}for(let re=0;re<B.added.length;re++){let he=B.added[re],Re=M.indexOf(he);if(Re===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=M.length){M.push(he),Re=Fe;break}else if(M[Fe]===null){M[Fe]=he,Re=Fe;break}if(Re===-1)break}let xe=A[Re];xe&&xe.connect(he)}}function W(B,re){re===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(re.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let re=B.near,he=B.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(he=m.depthFar)),L.near=P.near=E.near=re,L.far=P.far=E.far=he,(O!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,z=L.far),L.layers.mask=B.layers.mask|6,E.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Re=B.parent,xe=L.cameras;W(L,Re);for(let Fe=0;Fe<xe.length;Fe++)W(xe[Fe],Re);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),K(B,L,Re)};function K(B,re,he){he===null?B.matrix.copy(re.matrixWorld):(B.matrix.copy(he.matrixWorld),B.matrix.invert(),B.matrix.multiply(re.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(re.projectionMatrix),B.projectionMatrixInverse.copy(re.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ns*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(B){return g[B]};let ge=null;function ye(B,re){if(u=re.getViewerPose(c||o),p=re,u!==null){let he=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Re=!1;he.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let te=0;te<he.length;te++){let ae=he[te],Me=null;if(f!==null)Me=f.getViewport(ae);else{let se=h.getViewSubImage(d,ae);Me=se.viewport,te===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let q=F[te];q===void 0&&(q=new xn,q.layers.enable(te),q.viewport=new At,F[te]=q),q.matrix.fromArray(ae.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ae.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Me.x,Me.y,Me.width,Me.height),te===0&&(L.matrix.copy(q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(q)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let te=h.getDepthInformation(he[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let te=0;te<he.length;te++){let ae=he[te].camera;if(ae){let Me=g[ae];Me||(Me=new Ar,g[ae]=Me);let q=h.getCameraImage(ae);Me.sourceTexture=q}}}}for(let he=0;he<A.length;he++){let Re=M[he],xe=A[he];Re!==null&&xe!==void 0&&xe.update(Re,re,c||o)}ge&&ge(B,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let Be=new _d;Be.setAnimationLoop(ye),this.setAnimationLoop=function(B){ge=B},this.dispose=function(){}}},w_=new ft,Cd=new ot;Cd.set(-1,0,0,0,1,0,0,0,1);function T_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,e,t,n){let s={},r={};function o(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,S){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)u(b[R],M,R,A);else u(b,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,y,A){if(d(v,S,y,A)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let E=_[R],P=x(E,!0);h(E,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,A){let M=v.value,_=S+"_"+y;if(Array.isArray(M)){A[_]===void 0&&(A[_]=[]);let b=A[_],R=!1;for(let E=0;E<M.length;E++)f(M[E],b,E)===!0&&(R=!0);return R}return f(M,A,_)}function f(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let A=S[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,A=16;for(let _=0,b=S.length;_<b;_++){let R=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,P=R.length;E<P;E++){let F=R[E],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(S[_])||Array.isArray(F.value),z=y;for(let G=0,j=L.length;G<j;G++){let W=L[G],K=x(W,O),ge=y%A,ye=ge%K.boundary,Be=ge+ye;y+=ye,Be!==0&&A-Be<K.storage&&(y+=A-Be),G===0&&(z=y),y+=K.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((y-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let M=y%A;return M>0&&(y+=A-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var E_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function C_(){return hi===null&&(hi=new rs(E_,16,16,qi,Fn),hi.name="DFG_LUT",hi.minFilter=Jt,hi.magFilter=Jt,hi.wrapS=ti,hi.wrapT=ti,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var xl=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Ua,Na,Da]),g=new Set([Un,An,Js,ds,Pa,Ia]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,_=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,F=null,L=null,O=null,z=null;this._outputColorSpace=sn;let J=0,G=0,j=null,W=-1,K=null,ge=new At,ye=new At,Be=null,B=new Qe(0),re=0,he=t.width,Re=t.height,xe=1,Fe=null,le=null,te=new At(0,0,he,Re),ae=new At(0,0,he,Re),Me=!1,q=new os,se=new ra,Q=!1,_e=!1,ue=new ft,$=new D,ce=new At,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function $e(){return j===null?xe:1}let N=n;function dt(T,U){return t.getContext(T,U)}let et,at,ve,It,Ze,tt,C,w,V,de,oe,be,Te,ne,ie,we,Ge,I,ee,fe,Se,Ce,Pe;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),N===null){let U="webgl2";if(N=dt(U,T),N===null)throw dt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),nt("WebGLRenderer: "+T.message),T}function st(){et=new zg(N),et.init(),Se=new M_(N,et),at=new Cg(N,et,e,Se),ve=new v_(N,et),at.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),L=N.createFramebuffer(),O=N.createFramebuffer(),z=N.createFramebuffer(),It=new Vg(N),Ze=new r_,tt=new y_(N,et,ve,Ze,at,Se,It),C=new Bg(E),w=new Gp(N),Ce=new Ag(N,w),V=new kg(N,w,It,Ce),de=new Wg(N,V,w,Ce,It),I=new Hg(N,at,tt),ie=new Rg(Ze),oe=new s_(E,C,et,at,Ce,ie),be=new T_(E,Ze),Te=new a_,ne=new f_(et),Ge=new Tg(E,C,ve,de,p,l),we=new __(E,de,at),Pe=new A_(N,It,at,ve),ee=new Eg(N,et,It),fe=new Gg(N,et,It),It.programs=oe.programs,E.capabilities=at,E.extensions=et,E.properties=Ze,E.renderLists=Te,E.shadowMap=we,E.state=ve,E.info=It}x!==Un&&(R=new qg(x,t.width,t.height,a,s,r));let pe=new su(E,N);this.xr=pe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(he,Re,!1))},this.getSize=function(T){return T.set(he,Re)},this.setSize=function(T,U,Z=!0){if(pe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}he=T,Re=U,t.width=Math.floor(T*xe),t.height=Math.floor(U*xe),Z===!0&&(t.style.width=T+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(he*xe,Re*xe).floor()},this.setDrawingBufferSize=function(T,U,Z){he=T,Re=U,xe=Z,t.width=Math.floor(T*Z),t.height=Math.floor(U*Z),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===Un){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ge)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,U,Z,H){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,U,Z,H),ve.viewport(ge.copy(te).multiplyScalar($e()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,U,Z,H){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,U,Z,H),ve.scissor(ye.copy(ae).multiplyScalar($e()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){ve.setScissorTest(Me=T)},this.setOpaqueSort=function(T){Fe=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Z=!0){let H=0;if(T){let Y=!1;if(j!==null){let Ae=j.texture.format;Y=m.has(Ae)}if(Y){let Ae=j.texture.type,Ve=g.has(Ae),Ee=Ge.getClearColor(),De=Ge.getClearAlpha(),Ke=Ee.r,rt=Ee.g,gt=Ee.b;Ve?(v[0]=Ke,v[1]=rt,v[2]=gt,v[3]=De,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=Ke,S[1]=rt,S[2]=gt,S[3]=De,N.clearBufferiv(N.COLOR,0,S))}else H|=N.COLOR_BUFFER_BIT}U&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),R!==null&&R.dispose(),Ge.dispose(),Te.dispose(),ne.dispose(),tt.dispose(),Ze.dispose(),C.dispose(),de.dispose(),V.dispose(),Ce.dispose(),Pe.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",_u),pe.removeEventListener("sessionend",vu),$i.stop()};function lt(T){T.preventDefault(),Uc("WebGLRenderer: Context Lost."),P=!0}function qe(){Uc("WebGLRenderer: Context Restored."),P=!1;let T=It.autoReset,U=we.enabled,Z=we.autoUpdate,H=we.needsUpdate,Y=we.type;st(),It.autoReset=T,we.enabled=U,we.autoUpdate=Z,we.needsUpdate=H,we.type=Y}function Ie(T){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){let U=T.target;U.removeEventListener("dispose",ct),jt(U)}function jt(T){Hn(T),Ze.remove(T)}function Hn(T){let U=Ze.get(T).programs;U!==void 0&&(U.forEach(function(Z){oe.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Z,H,Y,Ae){U===null&&(U=ke);let Ve=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=lf(T,U,Z,H,Y);ve.setMaterial(H,Ve);let De=Z.index,Ke=1;if(H.wireframe===!0){if(De=V.getWireframeAttribute(Z),De===void 0)return;Ke=2}let rt=Z.drawRange,gt=Z.attributes.position,We=rt.start*Ke,mt=(rt.start+rt.count)*Ke;Ae!==null&&(We=Math.max(We,Ae.start*Ke),mt=Math.min(mt,(Ae.start+Ae.count)*Ke)),De!==null?(We=Math.max(We,0),mt=Math.min(mt,De.count)):gt!=null&&(We=Math.max(We,0),mt=Math.min(mt,gt.count));let Zt=mt-We;if(Zt<0||Zt===1/0)return;Ce.setup(Y,H,Ee,Z,De);let Nt,Lt=ee;if(De!==null&&(Nt=w.get(De),Lt=fe,Lt.setIndex(Nt)),Y.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*$e()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(Y.isLine){let fn=H.linewidth;fn===void 0&&(fn=1),ve.setLineWidth(fn*$e()),Y.isLineSegments?Lt.setMode(N.LINES):Y.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else Y.isPoints?Lt.setMode(N.POINTS):Y.isSprite&&Lt.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let fn=Y._multiDrawStarts,He=Y._multiDrawCounts,yn=Y._multiDrawCount,wt=De?w.get(De).bytesPerElement:1,Ki=Ze.get(H).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)Ki.setValue(N,"_gl_DrawID",pn),Lt.render(fn[pn]/wt,He[pn])}else if(Y.isInstancedMesh)Lt.renderInstances(We,Zt,Y.count);else if(Z.isInstancedBufferGeometry){let fn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,He=Math.min(Z.instanceCount,fn);Lt.renderInstances(We,Zt,He)}else Lt.render(We,Zt)};function xu(T,U,Z,H){F!==null&&T.isNodeMaterial&&F.setObject(H,T),Q===!0&&ie.setState(T,Z,!1),T.transparent===!0&&T.side===Dt&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,sr(T,U,H),T.side=ai,T.needsUpdate=!0,sr(T,U,H),T.side=Dt):sr(T,U,H)}this.compile=function(T,U,Z=null){Z===null&&(Z=T),F!==null&&F.renderStart(T,U,Z),M=ne.get(Z),M.init(U),b.push(M),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),_e=this.localClippingEnabled,Q=ie.init(this.clippingPlanes,_e),Q===!0&&ie.setGlobalState(this.clippingPlanes,U),F!==null&&we.render(M.state.shadowsArray,Z,U);let H=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let Ve=0;Ve<Ae.length;Ve++){let Ee=Ae[Ve];xu(Ee,Z,U,Y),H.add(Ee)}else xu(Ae,Z,U,Y),H.add(Ae)}),M=b.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(T,U,Z=null){let H=this.compile(T,U,Z);return new Promise(Y=>{function Ae(){if(H.forEach(function(Ve){let De=Ze.get(Ve).currentProgram;(De===void 0||De.isReady())&&H.delete(Ve)}),H.size===0){Y(T);return}setTimeout(Ae,10)}et.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Rl=null;function of(T){Rl&&Rl(T)}function _u(){$i.stop()}function vu(){$i.start()}let $i=new _d;$i.setAnimationLoop(of),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(T){Rl=T,pe.setAnimationLoop(T),T===null?$i.stop():$i.start()},pe.addEventListener("sessionstart",_u),pe.addEventListener("sessionend",vu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,U);let Z=pe.enabled===!0&&pe.isPresenting===!0,H=R!==null&&(j===null||Z)&&R.begin(E,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(U),U=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,U,j),M=ne.get(T,b.length),M.init(U),M.state.textureUnits=tt.getTextureUnits(),b.push(M),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?se.setFromArrayCamera(U):q.setFromProjectionMatrix(ue,zn,U.reversedDepth),_e=this.localClippingEnabled,Q=ie.init(this.clippingPlanes,_e),A=Te.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ve=E.xr.getDepthSensingMesh();Ve!==null&&Pl(Ve,U,-1/0,E.sortObjects)}Pl(T,U,0,E.sortObjects),A.finish(),F!==null&&F.updateLights(M.state.lightsArray),E.sortObjects===!0&&A.sort(Fe,le),Je=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Je&&Ge.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Q===!0&&ie.beginShadows();let Y=M.state.shadowsArray;if(we.render(Y,T,U),Q===!0&&ie.endShadows(),(H&&R.hasRenderPass())===!1){let Ve=A.opaque,Ee=A.transmissive;if(M.setupLights(),U.isArrayCamera){let De=U.cameras;if(Ee.length>0)for(let Ke=0,rt=De.length;Ke<rt;Ke++){let gt=De[Ke];Mu(Ve,Ee,T,gt)}Je&&Ge.render(T);for(let Ke=0,rt=De.length;Ke<rt;Ke++){let gt=De[Ke];yu(A,T,gt,gt.viewport)}}else Ee.length>0&&Mu(Ve,Ee,T,U),Je&&Ge.render(T),yu(A,T,U)}j!==null&&G===0&&(tt.updateMultisampleRenderTarget(j),tt.updateRenderTargetMipmap(j)),H&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,U),Ce.resetDefaultState(),W=-1,K=null,b.pop(),b.length>0?(M=b[b.length-1],tt.setTextureUnits(M.state.textureUnits),Q===!0&&ie.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function Pl(T,U,Z,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ve=U.isArrayCamera?se:q;if(!T.frustumCulled||T.intersectsFrustum(Ve)){H&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);let Ee=de.update(T),De=T.material;De.visible&&A.push(T,Ee,De,Z,ce.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Ve=U.isArrayCamera?se:q;if(!T.frustumCulled||T.intersectsFrustum(Ve)){let Ee=de.update(T),De=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ce.copy(Ee.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(De)){let Ke=Ee.groups;for(let rt=0,gt=Ke.length;rt<gt;rt++){let We=Ke[rt],mt=De[We.materialIndex];mt&&mt.visible&&A.push(T,Ee,mt,Z,ce.z,We,U)}}else De.visible&&A.push(T,Ee,De,Z,ce.z,null,U)}}}let Ae=T.children;for(let Ve=0,Ee=Ae.length;Ve<Ee;Ve++)Pl(Ae[Ve],U,Z,H)}function yu(T,U,Z,H){let{opaque:Y,transmissive:Ae,transparent:Ve}=T;M.setupLightsView(Z),Q===!0&&ie.setGlobalState(E.clippingPlanes,Z),H&&ve.viewport(ge.copy(H)),Y.length>0&&ho(Y,U,Z),Ae.length>0&&ho(Ae,U,Z),Ve.length>0&&ho(Ve,U,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Mu(T,U,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let We=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new rn(1,1,{generateMipmaps:!0,type:We?Fn:Un,minFilter:hs,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ae=M.state.transmissionRenderTarget[H.id],Ve=H.viewport||ge;Ae.setSize(Ve.z*E.transmissionResolutionScale,Ve.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),De=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(Ae),E.getClearColor(B),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),Je&&Ge.render(Z);let rt=E.toneMapping;E.toneMapping=li;let gt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Q===!0&&ie.setGlobalState(E.clippingPlanes,H),ho(T,Z,H),tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae),et.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let mt=0,Zt=U.length;mt<Zt;mt++){let Nt=U[mt],{object:Lt,geometry:fn,material:He,group:yn}=Nt;if(He.side===Dt&&Lt.layers.test(H.layers)){let wt=He.side;He.side=dn,He.needsUpdate=!0,Su(Lt,Z,H,fn,He,yn),He.side=wt,He.needsUpdate=!0,We=!0}}We===!0&&(tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae))}E.setRenderTarget(Ee,De,Ke),E.setClearColor(B,re),gt!==void 0&&(H.viewport=gt),E.toneMapping=rt}function ho(T,U,Z){let H=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Ae=T.length;Y<Ae;Y++){let Ve=T[Y],{object:Ee,geometry:De,group:Ke}=Ve,rt=Ve.material;rt.allowOverride===!0&&H!==null&&(rt=H),Ee.layers.test(Z.layers)&&Su(Ee,U,Z,De,rt,Ke)}}function Su(T,U,Z,H,Y,Ae){F!==null&&Y.isNodeMaterial&&F.setObject(T,Y),T.onBeforeRender(E,U,Z,H,Y,Ae),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(E,U,Z,H,T,Ae),Y.transparent===!0&&Y.side===Dt&&Y.forceSinglePass===!1?(Y.side=dn,Y.needsUpdate=!0,E.renderBufferDirect(Z,U,H,Y,T,Ae),Y.side=ai,Y.needsUpdate=!0,E.renderBufferDirect(Z,U,H,Y,T,Ae),Y.side=Dt):E.renderBufferDirect(Z,U,H,Y,T,Ae),T.onAfterRender(E,U,Z,H,Y,Ae)}function bu(T){let U=0;for(let Z of T)Z.texture!==null&&U++;return U}function sr(T,U,Z){U.isScene!==!0&&(U=ke);let H=Ze.get(T),Y=M.state.lights,Ae=M.state.shadowsArray,Ve=Y.state.version,Ee=oe.getParameters(T,Y.state,Ae,U,Z,M.state.lightProbeGridArray),De=oe.getProgramCacheKey(Ee),Ke=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let rt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,rt),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",ct),Ke=new Map,H.programs=Ke,H.programVariants=new Map);let gt=Ke.get(De);if(gt!==void 0){if(H.currentProgram===gt&&H.lightsStateVersion===Ve)return Tu(T,Ee),gt}else Ee.uniforms=oe.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,Z,Ee),T.onBeforeCompile(Ee,E),gt=oe.acquireProgram(Ee,De),Ke.set(De,gt),H.uniforms=Ee.uniforms;let We=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=ie.uniform),Tu(T,Ee),H.needsLights=uf(T),H.lightsStateVersion=Ve,H.needsLights&&(We.ambientLightColor.value=Y.state.ambient,We.sunLights.value=Y.state.sun,We.sunLightShadows.value=Y.state.sunShadow,We.directionalLights.value=Y.state.directional,We.directionalLightShadows.value=Y.state.directionalShadow,We.spotLights.value=Y.state.spot,We.spotLightShadows.value=Y.state.spotShadow,We.rectAreaLights.value=Y.state.rectArea,We.ltc_1.value=Y.state.rectAreaLTC1,We.ltc_2.value=Y.state.rectAreaLTC2,We.pointLights.value=Y.state.point,We.pointLightShadows.value=Y.state.pointShadow,We.hemisphereLights.value=Y.state.hemi,We.sunShadowMatrix.value=Y.state.sunShadowMatrix,We.sunShadowCascade.value=Y.state.sunShadowCascade,We.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,We.spotLightMatrix.value=Y.state.spotLightMatrix,We.spotLightMap.value=Y.state.spotLightMap,We.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=bu(M.state.lightProbeGridArray),H.currentProgram=gt,H.uniformsList=null,gt}function af(T,U,Z,H,Y){let Ae=Ze.get(T),Ve=Ae.currentProgram.id+","+H+","+Y,Ee=Ae.programVariants.get(Ve);return Ee===void 0?(Ee=sr(T,U,Z),Ae.programVariants.set(Ve,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=H,Ae.toneMapping=Y),Ee}function wu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=$s.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Tu(T,U){let Z=Ze.get(T);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function lf(T,U,Z,H,Y){U.isScene!==!0&&(U=ke),tt.resetTextureUnits();let Ae=U.fog,Ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Ee=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xt.workingColorSpace,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ke=C.get(H.envMap||Ve,De),rt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),We=!!Z.morphAttributes.position,mt=!!Z.morphAttributes.normal,Zt=!!Z.morphAttributes.color,Nt=li;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Nt=E.toneMapping);let Lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,fn=Lt!==void 0?Lt.length:0,He=Ze.get(H),yn=M.state.lights;if(Q===!0&&(_e===!0||T!==K)){let Ot=T===K&&H.id===W;ie.setState(H,T,Ot)}let wt=!1,Ki=!1;H.version===He.__version?He.needsLights&&He.lightsStateVersion!==yn.state.version||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Ke||H.fog===!0&&He.fog!==Ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ie.numPlanes||He.numIntersection!==ie.numIntersection)||He.vertexAlphas!==rt||He.vertexTangents!==gt||He.morphTargets!==We||He.morphNormals!==mt||He.morphColors!==Zt||He.morphTargetsCount!==fn||He.numLightProbeGrids!==bu(M.state.lightProbeGridArray)?wt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Nt)&&(Ki=!0):(wt=!0,He.__version=H.version);let pn=He.currentProgram;(wt===!0||Ki===!0)&&(pn=Ki===!0?af(H,U,Y,Ee,Nt):sr(H,U,Y),F&&H.isNodeMaterial&&F.onUpdateProgram(H,pn,He));let fo=!1,Ii=!1,Qi=!1,vt=pn.getUniforms(),un=He.uniforms;if(ve.useProgram(pn.program)&&(fo=!0,Ii=!0,Qi=!0),H.id!==W&&(W=H.id,Ii=!0),fo||K!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(N,"projectionMatrix",T.projectionMatrix),vt.setValue(N,"viewMatrix",T.matrixWorldInverse);let nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(N,$.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&vt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Ii=!0,Qi=!0)}if(He.needsLights&&(yn.state.sunShadowMap.length>0&&vt.setValue(N,"sunShadowMap",yn.state.sunShadowMap,tt),yn.state.directionalShadowMap.length>0&&vt.setValue(N,"directionalShadowMap",yn.state.directionalShadowMap,tt),yn.state.spotShadowMap.length>0&&vt.setValue(N,"spotShadowMap",yn.state.spotShadowMap,tt),yn.state.pointShadowMap.length>0&&vt.setValue(N,"pointShadowMap",yn.state.pointShadowMap,tt)),Y.isSkinnedMesh){vt.setOptional(N,Y,"bindMatrix"),vt.setOptional(N,Y,"bindMatrixInverse");let Ot=Y.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),vt.setValue(N,"boneTexture",Ot.boneTexture,tt))}Y.isBatchedMesh&&(vt.setOptional(N,Y,"batchingTexture"),vt.setValue(N,"batchingTexture",Y._matricesTexture,tt),vt.setOptional(N,Y,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",Y._indirectTexture,tt),vt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",Y._colorsTexture,tt));let Wn=Z.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&I.update(Y,Z,pn),(Ii||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,vt.setValue(N,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(un.envMapIntensity.value=U.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=C_()),Ii){if(vt.setValue(N,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&cf(un,Qi),Ae&&H.fog===!0&&be.refreshFogUniforms(un,Ae),be.refreshMaterialUniforms(un,H,xe,Re,M.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){let Ot=y,nn=0;for(let Qn of M.state.lightProbeGridArray)Qn.texture!==null&&(Ot.textures[nn]=Qn.texture,Ot.min[nn]=Qn.boundingBox.min,Ot.max[nn]=Qn.boundingBox.max,Ot.resolution[nn]=Qn.resolution,Ot.intensity[nn]=Qn.intensity,nn++);for(let Qn in Ot)Ot[Qn].length=nn;un.probesSH.value=Ot.textures,un.probesMin.value=Ot.min,un.probesMax.value=Ot.max,un.probesResolution.value=Ot.resolution,un.probesIntensity.value=Ot.intensity}$s.upload(N,wu(He),un,tt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($s.upload(N,wu(He),un,tt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&vt.setValue(N,"center",Y.center),vt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(N,"normalMatrix",Y.normalMatrix),vt.setValue(N,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let Ot=H.uniformsGroups;for(let nn=0,Qn=Ot.length;nn<Qn;nn++){let Eu=Ot[nn];Pe.update(Eu,pn),Pe.bind(Eu,pn)}}return pn}function cf(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function uf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,U,Z){let H=Ze.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ze.get(T.texture).__webglTexture=U,Ze.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Z=Ze.get(T);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Z=0){j=T,J=U,G=Z;let H=null,Y=!1,Ae=!1;if(T){let Ee=Ze.get(T);if(Ee.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(N.FRAMEBUFFER,Ee.__webglFramebuffer),ge.copy(T.viewport),ye.copy(T.scissor),Be=T.scissorTest,ve.viewport(ge),ve.scissor(ye),ve.setScissorTest(Be),W=-1;return}else if(Ee.__webglFramebuffer===void 0)tt.setupRenderTarget(T);else if(Ee.__hasExternalTextures)tt.rebindTextures(T,Ze.get(T.texture).__webglTexture,Ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let rt=T.depthTexture;if(Ee.__boundDepthTexture!==rt){if(rt!==null&&Ze.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(T)}}let De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ae=!0);let Ke=Ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[U])?H=Ke[U][Z]:H=Ke[U],Y=!0):T.samples>0&&tt.useMultisampledRTT(T)===!1?H=Ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?H=Ke[Z]:H=Ke,ge.copy(T.viewport),ye.copy(T.scissor),Be=T.scissorTest}else ge.copy(te).multiplyScalar(xe).round(),ye.copy(ae).multiplyScalar(xe).round(),Be=Me;if(Z!==0&&(H=L),ve.bindFramebuffer(N.FRAMEBUFFER,H)&&ve.drawBuffers(T,H),ve.viewport(ge),ve.scissor(ye),ve.setScissorTest(Be),Y){let Ee=Ze.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,Z)}else if(Ae){let Ee=U;for(let De=0;De<T.textures.length;De++){let Ke=Ze.get(T.textures[De]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+De,Ke.__webglTexture,Z,Ee)}}else if(T!==null&&Z!==0){let Ee=Ze.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,Z)}W=-1};function Au(T){let U=Ze.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=at.textureFormatReadable(T.format),U.__typeReadable=at.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Z,H,Y,Ae,Ve,Ee=0){if(!(T&&T.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(De=De[Ve]),Array.isArray(De)&&(De=De[0]),De){let Ke=ve.getBoundFramebuffer(N.READ_FRAMEBUFFER);ve.bindFramebuffer(N.READ_FRAMEBUFFER,De);try{let rt=T.textures[Ee],gt=rt.format,We=rt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee);let mt=Au(rt);if(mt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&Z>=0&&Z<=T.height-Y&&N.readPixels(U,Z,H,Y,Se.convert(gt),Se.convert(We),Ae)}finally{ve.bindFramebuffer(N.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,U,Z,H,Y,Ae,Ve,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ve!==void 0&&(De=De[Ve]),Array.isArray(De)&&(De=De[0]),De)if(U>=0&&U<=T.width-H&&Z>=0&&Z<=T.height-Y){let Ke=ve.getBoundFramebuffer(N.READ_FRAMEBUFFER);ve.bindFramebuffer(N.READ_FRAMEBUFFER,De);let rt=T.textures[Ee],gt=rt.format,We=rt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee);let mt=Au(rt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),N.readPixels(U,Z,H,Y,Se.convert(gt),Se.convert(We),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(N.READ_FRAMEBUFFER,Ke);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zh(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Zt),N.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Z=0){let H=Math.pow(2,-Z),Y=Math.floor(T.image.width*H),Ae=Math.floor(T.image.height*H),Ve=U!==null?U.x:0,Ee=U!==null?U.y:0;tt.setTexture2D(T,0),ve.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Ve,Ee,Y,Ae),ve.unbindTexture()},this.copyTextureToTexture=function(T,U,Z=null,H=null,Y=0,Ae=0){let Ve,Ee,De,Ke,rt,gt,We,mt,Zt,Nt=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if(Z!==null)Ve=Z.max.x-Z.min.x,Ee=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,Ke=Z.min.x,rt=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let vt=Math.pow(2,-Y);Ve=Math.floor(T.width*vt),Ee=Math.floor(T.height*vt),T.isDataArrayTexture?De=Nt.depth:T.isData3DTexture?De=Math.floor(Nt.depth*vt):De=1,Ke=0,rt=0,gt=0}H!==null?(We=H.x,mt=H.y,Zt=H.z):(We=0,mt=0,Zt=0);let Lt=Se.convert(U.format),fn=Se.convert(U.type),He;U.isData3DTexture?(tt.setTexture3D(U,0),He=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(tt.setTexture2DArray(U,0),He=N.TEXTURE_2D_ARRAY):(tt.setTexture2D(U,0),He=N.TEXTURE_2D),ve.activeTexture(N.TEXTURE0),ve.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let yn=ve.getParameter(N.UNPACK_ROW_LENGTH),wt=ve.getParameter(N.UNPACK_IMAGE_HEIGHT),Ki=ve.getParameter(N.UNPACK_SKIP_PIXELS),pn=ve.getParameter(N.UNPACK_SKIP_ROWS),fo=ve.getParameter(N.UNPACK_SKIP_IMAGES);ve.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),ve.pixelStorei(N.UNPACK_SKIP_ROWS,rt),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,gt);let Ii=T.isDataArrayTexture||T.isData3DTexture,Qi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let vt=Ze.get(T),un=Ze.get(U),Wn=Ze.get(vt.__renderTarget),Ot=Ze.get(un.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let nn=0;nn<De;nn++)Ii&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ze.get(T).__webglTexture,Y,gt+nn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ze.get(U).__webglTexture,Ae,Zt+nn)),N.blitFramebuffer(Ke,rt,Ke+Ve,rt+Ee,We,mt,We+Ve,mt+Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Ze.has(T)){let vt=Ze.get(T),un=Ze.get(U);ve.bindFramebuffer(N.READ_FRAMEBUFFER,O),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let Wn=0;Wn<De;Wn++)Ii?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,Y,gt+Wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,Y),Qi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,Ae,Zt+Wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,Ae),Y!==0?N.blitFramebuffer(Ke,rt,Ke+Ve,rt+Ee,We,mt,We+Ve,mt+Ee,N.COLOR_BUFFER_BIT,N.NEAREST):Qi?N.copyTexSubImage3D(He,Ae,We,mt,Zt+Wn,Ke,rt,Ve,Ee):N.copyTexSubImage2D(He,Ae,We,mt,Ke,rt,Ve,Ee);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qi?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(He,Ae,We,mt,Zt,Ve,Ee,De,Lt,fn,Nt.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(He,Ae,We,mt,Zt,Nt.width,Nt.height,De,Lt,Nt.data):N.texSubImage3D(He,Ae,We,mt,Zt,Ve,Ee,De,Lt,fn,Nt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ae,We,mt,Ve,Ee,Lt,fn,Nt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ae,We,mt,Nt.width,Nt.height,Lt,Nt.data):N.texSubImage2D(N.TEXTURE_2D,Ae,We,mt,Ve,Ee,Lt,fn,Nt);ve.pixelStorei(N.UNPACK_ROW_LENGTH,yn),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,Ki),ve.pixelStorei(N.UNPACK_SKIP_ROWS,pn),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,fo),Ae===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(He),ve.unbindTexture()},this.initRenderTarget=function(T){Ze.get(T).__webglFramebuffer===void 0&&tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?tt.setTextureCube(T,0):T.isData3DTexture?tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?tt.setTexture2DArray(T,0):tt.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){J=0,G=0,j=null,ve.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var R_=(()=>{let e=new Uint8Array(262144),t=1234567,n=new Uint8Array(256*256);for(let r=0;r<256*256;r++)t=t*16807%2147483647,n[r]=t%256;for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4;e[a]=n[r*256+o],e[a+1]=n[(r+256-17)%256*256+(o+256-37)%256],e[a+3]=255}let s=new rs(e,256,256);return s.wrapS=s.wrapT=Fi,s.minFilter=s.magFilter=Jt,s.needsUpdate=!0,s})(),Oe={uDawn:{value:0},uNz:{value:R_},uSkyT:{value:null},uSkyT2:{value:null},uSkyVP:{value:new ft},uTime:{value:0},uPass:{value:0},uSunVP:{value:new ft},uSh:{value:null},uL:{value:new D(.6,.55,-.45).normalize()},uSunC:{value:new Qe(.5,.35,1.1)},uSkyA:{value:new Qe(.07,.064,.155)},uGndA:{value:new Qe(.056,.038,.06)},uFogC:{value:new Qe(.016,.013,.045)},uFogW:{value:new Qe(.1,.055,.23)},uFogD:{value:.034},uP0:{value:new D},uP0C:{value:new Qe(2.4,.95,.22)},uP1:{value:new D(0,-9,0)},uP1C:{value:new Qe(4.2,2.15,.76)},uP2:{value:new D},uP2C:{value:new Qe(1.5,.85,3.6)},uP3:{value:new D},uP3C:{value:new Qe(2.6,2.3,4.2)},uLook:{value:new me},uOpen:{value:1},uFire:{value:1},uJit:{value:new me}};Oe.uSnow={value:0},Oe.uTw={value:new D(.17,1,.0175)};var no=`
uniform sampler2D uNz;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 p=floor(x),f=x-p;f=f*f*(3.-2.*f);vec2 uv=p.xy+vec2(37.,17.)*p.z+f.xy;vec2 r=textureLod(uNz,(uv+.5)/256.,0.).yx;return mix(r.x,r.y,f.z);}
float fb(vec3 p){return ns(p)*.5+ns(p*2.03+7.)*.27+ns(p*4.1+3.)*.15+ns(p*8.3)*.08;}`,P_=`
uniform mat4 uSunVP;uniform float uTime,uCount;uniform int uPass;uniform vec2 uJit;in vec3 aO;out float vI;
#ifdef GRASS
in vec4 iA; in vec4 iB;
#endif
#ifdef LEAF
in vec3 iPos;in vec3 iN;in vec4 iB;
#endif
#ifdef USE_COL
in vec3 col;
#endif
out vec3 vW,vN,vO,vC;out vec2 vU;
${no}
void main(){vec3 p=position,n=normal;vU=uv;vC=vec3(1);vO=aO;vI=0.;vec4 w;
#ifdef USE_COL
 vC=col;
#endif
#ifdef GRASS
 float h=iB.x,a=iB.y;float t=uv.y;vec3 r=vec3(iA.x,iA.y,iA.z);float g=ns(vec3(r.x*.35-uTime*.9,r.z*.35+uTime*.25,uTime*.3));float wn=(g-.35)*.9+.12*sin(uTime*3.+iB.w*40.);
 vec2 dir=vec2(cos(a),sin(a));vec2 lean=dir*iB.z+vec2(.9,.2)*wn;float k=t*t;vec3 q=vec3(dir.y*p.x*iA.w,0,-dir.x*p.x*iA.w);
 q.xz+=lean*h*k*.75;q.y=h*(t-.28*dot(lean,lean)*k);w=vec4(r+q,1.);n=normalize(vec3(lean.x*.55+q.x*3.,1.,lean.y*.55+.25));vC=vec3(t,iB.w,g);vO=w.xyz;
#elif defined(LEAF)
 float sw=ns(iPos*.4+vec3(uTime*.5,0,0))-.5;vec3 c=(modelMatrix*vec4(iPos,1.)).xyz+vec3(sw*.12,sin(uTime*2.+iB.w*30.)*.012,0);
 float ro=iB.y+sin(uTime*2.3+iB.w*50.)*.10;vec2 e=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*p.xy*iB.x;vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 w=vec4(c+R*e.x+U*e.y*iB.z,1.);n=normalize(iN+.35*(R*e.x+U*e.y)/iB.x);vC=vec3(iB.w,0,0);vO=iPos;
#else
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;n=mat3(instanceMatrix)*n;vC=vec3(fract(sin(float(gl_InstanceID)*12.9)*4375.),0,0);vI=float(gl_InstanceID)/max(uCount,1.);
 #endif
 w=modelMatrix*vec4(p,1.);n=mat3(modelMatrix)*n;
#endif
 vW=w.xyz;vN=normalize(n);gl_Position=projectionMatrix*viewMatrix*w;if(uPass==0)gl_Position.xy+=uJit*gl_Position.w;}`,ru=`
uniform vec3 uL,uFogC,uFogW;uniform float uFogD;
vec3 fogCol(vec3 d){float s=max(dot(d,uL),0.);return mix(uFogC,uFogW,clamp(pow(s,2.6)*.95+.18*smoothstep(-.4,.6,dot(d,uL)),0.,1.));}
float fogAmt(vec3 a,vec3 b){vec3 d=b-a;float l=length(d);float hh=max((a.y+b.y)*.5,0.);float x=max(l-2.2,0.)*uFogD*(.35+1.2*exp(-hh*.22));return 1.-exp(-x);}`,I_=`
precision highp float;precision highp sampler2D;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
in vec3 vW,vN,vO,vC;in vec2 vU;in float vI;uniform float uPw,uCount;uniform sampler2D uSkyT,uSkyT2;uniform mat4 uSkyVP;
uniform int uPass,uKind;uniform float uTime,uWear,uGloss,uId,uEm,uAlpha,uFire,uOpen,uScale;uniform vec3 uCol,uCol2,uSunC,uSkyA,uGndA,uP0,uP0C,uP1,uP1C,uP2,uP2C,uP3,uP3C;uniform vec2 uLook;uniform mat4 uSunVP;uniform sampler2D uSh,uMap;
${no}${ru}
float shadow(vec3 p,vec3 n){vec4 q=uSunVP*vec4(p+n*.018,1.);vec3 s=q.xyz/q.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;float a=h3(p*91.)*6.28;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));float r=0.;vec2 o[6]=vec2[6](vec2(.2,.9),vec2(-.8,.3),vec2(.7,-.3),vec2(-.3,-.8),vec2(.1,.1),vec2(-.4,.6));for(int i=0;i<6;i++)r+=step(s.z-.0016,textureLod(uSh,s.xy+R*o[i]*.0011,0.).r);return r/6.;}
uniform float uDawn;
vec3 cloudsky(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.150,.066,.235),vec3(.034,.025,.092),smoothstep(.0,.24,y));c=mix(c,vec3(.006,.006,.020),smoothstep(.16,.65,y));
 float az=atan(d.x,-d.z);float s=max(dot(d,uL),0.);
 vec3 q=vec3(d.xz/(y+.22)*1.3,1.);q.x+=uTime*.01;float n=fb(q*1.5+fb(q*3.)*.8);c+=vec3(.05,.028,.095)*smoothstep(.46,.75,n)*smoothstep(.02,.22,y)*(1.-smoothstep(.45,.8,y))*.8;
 vec3 sp=floor(d*220.);float st=step(.9972,h3(sp))*smoothstep(.16,.4,y);c+=vec3(.75,.7,1.)*st*(.35+.45*sin(uTime*2.+h3(sp+3.)*40.));
 if(uDawn>0.){vec3 a=mix(vec3(.98,.36,.10),vec3(.72,.22,.19),smoothstep(0.,.13,y));a=mix(a,vec3(.27,.13,.29),smoothstep(.09,.30,y));a=mix(a,vec3(.060,.075,.24),smoothstep(.26,.70,y));a+=vec3(1.05,.42,.10)*pow(s,6.)*.55+vec3(1.6,.95,.42)*pow(s,70.)*1.1;a+=vec3(.55,.17,.12)*smoothstep(.44,.74,n)*smoothstep(.03,.18,y)*(1.-smoothstep(.45,.85,y))*(.5+.9*pow(s,2.));c=mix(c,a,uDawn);}
 // skyline: three depths of towers with lit windows
 for(int i=0;i<3;i++){float f=float(i);float cw=.050-.007*f;float x=az+f*.37+.013;float id=floor(x/cw);float u=fract(x/cw);float r=h3(vec3(id,f*7.,2.));float w=.62+.34*h3(vec3(id,f,5.));float hh=.045+.17*r*r*(1.-.16*f)+.02*f*0.;float in_=step(abs(u-.5),w*.5);float top=hh-.014*step(.6,h3(vec3(id,f,9.)))*step(.18,abs(u-.5));
  if(h3(vec3(id,f,11.))>.72)top+=.030*step(abs(u-.5),.035);
  float m=in_*smoothstep(top+.0012,top-.0012,d.y);vec3 bc=mix(vec3(.060,.034,.115),vec3(.013,.010,.030),f*.5);bc=mix(bc,vec3(.13,.062,.21),smoothstep(.07,-.01,d.y)*.5);bc=mix(bc,mix(mix(vec3(.30,.13,.20),vec3(.085,.050,.115),f*.5),vec3(.80,.30,.13),smoothstep(.10,-.01,d.y)*.55),uDawn);
  vec2 wq=vec2(u*w*8.+f,d.y*(150.-20.*f));vec2 wi=floor(wq),wf=fract(wq);float on=step(.60,h3(vec3(wi+id*13.,f+3.)))*step(.22,wf.x)*step(wf.x,.80)*step(.3,wf.y)*step(wf.y,.78);vec3 wc=mix(vec3(1.0,.62,.28),vec3(.62,.52,1.1),step(.68,h3(vec3(wi,id))));bc+=wc*on*(1.-.7*uDawn)*(.16+.22*f)*(.5+.5*h3(vec3(wi.yx,id)));c=mix(c,bc,m);}
 // one very tall stepped tower
 {float x=(az-.17)*1.0;float h=.0;float ax=abs(x);float tp=ax<.0016?.47:ax<.0045?.40:ax<.0085?.335:ax<.013?.265:ax<.018?.19:ax<.024?.12:0.;float m=smoothstep(tp+.0015,tp-.0015,d.y)*step(.001,tp);vec3 bc=mix(vec3(.040,.026,.080),vec3(.105,.058,.185),smoothstep(-.02,.02,x));bc=mix(bc,mix(vec3(.17,.085,.16),vec3(.44,.19,.17),smoothstep(-.02,.02,x)),uDawn);vec2 wq=vec2(x*620.,d.y*210.);vec2 wf=fract(wq);float on=step(.45,h3(vec3(floor(wq),4.)))*step(.25,wf.x)*step(.35,wf.y);bc+=mix(vec3(.9,.72,.5),vec3(.6,.5,1.1),step(.5,h3(vec3(floor(wq),8.))))*on*.24;bc+=vec3(1.6,.5,1.2)*smoothstep(.006,.0,abs(d.y-.468))*step(ax,.002);c=mix(c,bc,m);}
 c=mix(c,mix(vec3(.13,.060,.20),vec3(.92,.35,.13),uDawn),smoothstep(.075,-.01,d.y)*.6);return c;}
void main(){
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW);vec3 base=uCol;float al=uAlpha,gloss=uGloss,em=uEm;vec3 emc=vec3(0);float edgeId=uId;
#ifdef LEAF
 vec4 tx=texture(uMap,vU);if(tx.a<.5)discard;
#endif
 if(uKind==2&&vU.y<0.){float s=abs(fract(vU.x*9.)-.5)*2.;if(-vU.y>.55+.45*sqrt(max(0.,1.-s*s)))discard;}
 if(uPass==1){o0=vec4(1);o1=vec4(0);return;}
 vec3 dv=-V;
 if(uKind==14){vec4 q=uSkyVP*vec4(vW-cameraPosition,0.);vec2 k=clamp(q.xy/q.w*.5+.5,.001,.999);vec3 sk=textureLod(uSkyT,k,0.).rgb;if(uDawn>0.)sk=mix(sk,textureLod(uSkyT2,k,0.).rgb,uDawn);o0=vec4(sk,1.);o1=vec4(0,1,0,0);return;}
 if(uKind==10){o0=vec4(cloudsky(normalize(vW-cameraPosition)),1);o1=vec4(0,1,0,0);return;}
 if(!gl_FrontFacing)N=-N;
 vec3 O=vO*uScale;float br=fb(O*vec3(7.,22.,7.));float n1=fb(O*9.),n2=ns(O*42.);
#ifdef GRASS
 base=mix(vec3(.035,.075,.030),mix(vec3(.115,.165,.05),vec3(.33,.30,.10),vC.y*.75+vC.z*.35),smoothstep(.05,1.,vC.x));base*=.75+.6*vC.z;edgeId=0.;
#elif defined(LEAF)
 base=mix(uCol,uCol2,clamp(vC.x*.8+tx.r*.5-.15+(n1-.5)*.8,0.,1.));edgeId=0.;
#else
 base*=vC==vec3(1)?vec3(1):(.82+.36*vC.x)*vec3(1.);
 if(uKind==0||uKind==3){ if(uKind==3){vec4 t=texture(uMap,vU);base=mix(base,t.rgb,t.a);} base*=.86+.28*br;
  if(uWear>0.){float w=n1*.66+n2*.24+ns(O*130.)*.10;float th=.745-uWear*.17;float ch=smoothstep(th,th+.012,w);float hl=smoothstep(th-.022,th-.006,w)*(1.-ch);base=mix(base,base*1.35+.05,hl*.7);base=mix(base,uCol2*(.6+.8*n2),ch);gloss*=1.-ch*.6;
   float st=smoothstep(.55,.8,ns(vec3(O.x*30.,O.y*3.,O.z*30.)))*smoothstep(.4,.7,n1);base=mix(base,base*vec3(.55,.42,.32),st*uWear*.9);}}
 if(uKind==1){float g=ns(vec3(O.x*3.,O.y*60.,O.z*60.)+n1*3.);float g2=ns(vec3(O.x*9.,O.y*160.,O.z*160.));base=mix(uCol,uCol2,g*.65+g2*.35);base*=.8+.4*br;}
 if(uKind==2){float s=step(.5,fract(vU.x*4.5));base=mix(uCol,uCol2,s)*(.72+.42*br);float d=smoothstep(.5,.85,fb(vec3(vU*vec2(9.,3.),2.)));base=mix(base,base*vec3(.6,.54,.44),d);}
 if(uKind==7){vec2 q=vU*vec2(uEm,6.);em=0.;float a=step(.68,fract(q.x)),b=step(.68,fract(q.y));base=mix(uCol,uCol2,.55*a+.45*b)*(.8+.35*n2)*(.85+.3*br);}
 if(uKind==9){float p=smoothstep(.45,.62,fb(vW*vec3(1.3,1.,1.3)));base=mix(vec3(.13,.17,.06),vec3(.34,.27,.15),max(p*.5,smoothstep(1.7,.9,length((vW.xz-vec2(0.,.1))*vec2(.62,1.)))));base*=.7+.6*n1;edgeId=0.;}
 if(uKind==8){emc=uCol*.30;base*=.85+.3*n1;}
 if(uKind==4){float on=clamp((uPw*1.12-vI)*9.,0.,1.);emc=uCol*em*(uCount>0.?on*(1.+1.4*on*(1.-on)):uPw);base=mix(vec3(.05,.045,.06),base*.1,on);}
 if(uKind==13){vec4 t=texture(uMap,vU);emc=t.rgb*uEm*uPw;em=0.;al=t.a*uAlpha*(uKind==13?mix(.10,1.,min(uPw,1.)):1.);base=vec3(0.);}
 if(uKind==12){float r=vU.x;float a_=vU.y;float rg=.5+.5*sin(r*46.+sin(a_*9.)*1.2);emc=mix(vec3(.018,.010,.060),vec3(.30,.15,.95),pow(r,3.2))*(.55+.45*rg)+vec3(.85,.42,.62)*pow(max(0.,sin(a_*3.1416)),14.)*pow(r,6.)*.35;emc*=.62*uPw;base=vec3(.012);}
 if(uKind==11){emc=texture(uMap,vU).rgb*em*uPw;base=vec3(.02);}
 if(uKind==5){float r=length(vO.xy)/.075;float f=fb(vec3(vO.xy*34.-vec2(0.,uTime*2.6),uTime*1.4));emc=mix(vec3(1.15,.20,.02),vec3(1.75,.72,.12),smoothstep(.35,.75,f+.25-r*.35-vO.y*3.))*uFire*(.55+.7*f);base=vec3(.05);}
 if(uKind==6){vec2 q=vO.xy/uScale0;float r=length(q);vec2 l=uLook*.30;float ir=length(q-l);vec3 g=mix(vec3(2.3,1.45,.50),vec3(1.7,.66,.10),smoothstep(.1,.72,ir));g=mix(g,vec3(.28,.09,.03),smoothstep(.66,.80,ir));g*=.86+.24*ns(vec3(atan(q.y-l.y,q.x-l.x)*9.,ir*3.,0.));g=mix(g,vec3(.03,.015,.01),smoothstep(.30,.27,ir));g=mix(vec3(.02,.018,.02),g,smoothstep(1.0,.86,r));
   vec2 hq=q-vec2(.26,.34);g=mix(g,vec3(2.2),smoothstep(.15,.12,length(hq)));hq=q+vec2(.30,.32);g+=vec3(.35)*smoothstep(.12,.05,length(hq));emc=g*.40;base=vec3(.02);}
#endif
 float sh=shadow(vW,N);float cs=smoothstep(.36,.60,ns(vec3(vW.xz*.42+vec2(uTime*.05+3.,1.),2.)));
#ifdef GRASS
 sh*=mix(.22,1.,cs);base*=mix(.72,1.,cs);
#endif
 if(uKind==9)sh*=mix(.25,1.,cs);float wob=(fb(O*13.)-.45)*.34;float nl=dot(N,uL);
#ifdef GRASS
 nl=max(nl,.25+.35*vC.x);float lit=smoothstep(.0,.28,nl)*sh;float lit2=vC.x;
#elif defined(LEAF)
 float lit=smoothstep(-.05,.22,nl+wob*.8)*mix(.55,1.,sh);float lit2=smoothstep(.4,.7,nl+wob);
#else
 float lit=smoothstep(.0,.075,nl+wob*.55)*sh;float lit2=smoothstep(.5,.6,nl+wob);
#endif
 vec3 amb=mix(uGndA,uSkyA,N.y*.5+.5);amb*=.82+.18*smoothstep(-.15,-.05,dot(N,normalize(vec3(-uL.x,.4,-uL.z)))+wob);
 vec3 c=base*(amb+uSunC*lit*(.78+.24*lit2));
 vec3 d0=uP0-vW;float a0=1./(1.+dot(d0,d0)*22.);c+=base*uP0C*uFire*a0*smoothstep(-.1,.35,dot(N,normalize(d0))+wob*.4);
 vec3 d1=uP1-vW;float a1=1./(1.+dot(d1,d1)*3.6);c+=base*uP1C*a1*smoothstep(-.15,.25,dot(N,normalize(d1))+wob*.4);
 vec3 d2=uP2-vW;float a2=1./(1.+dot(d2,d2)*3.2);c+=base*uP2C*a2*smoothstep(-.1,.3,dot(N,normalize(d2))+wob*.4);vec3 d3=uP3-vW;float a3=1./(1.+dot(d3,d3)*26.);c+=base*uP3C*a3*smoothstep(-.1,.3,dot(N,normalize(d3))+wob*.4);
 float nv=max(dot(N,V),0.);float rim=smoothstep(.62,.80,1.-nv+wob*.25)*smoothstep(-.35,.45,nl)*sh;c+=(base*.7+.10)*uSunC*rim*.42;
#ifndef GRASS
#ifndef LEAF
 if(gloss>0.){vec3 H=normalize(uL+V);float s=pow(max(dot(N,H),0.),mix(14.,130.,gloss));c+=uSunC*smoothstep(.45,.6,s+wob*.35)*gloss*.62*sh;
  vec3 R=reflect(-V,N);float fr=.08+.92*pow(1.-nv,4.);vec3 e=mix(vec3(.05,.03,.05),mix(vec3(.34,.20,.62),vec3(.10,.10,.30),smoothstep(.05,.6,R.y)),smoothstep(-.12,.08,R.y+wob*.25));c=mix(c,e*(.35+base),gloss*(.10+.5*fr));
  float wd=smoothstep(.80,.86,max(dot(N,normalize(vec3(-.55,.62,.55))),0.)+wob*.18);c+=vec3(.95,.62,.40)*wd*gloss*.12;}
#endif
#endif
#if defined(LEAF)||defined(GRASS)
 float tr=pow(max(dot(dv,uL),0.),2.5);c+=base*uSunC*tr*.55*sh;
#endif
#ifdef GLASS
 {float f=pow(1.-nv,2.2);vec3 H=normalize(uL+V);float s=smoothstep(.55,.75,pow(max(dot(N,H),0.),30.));float rb=smoothstep(.75,.95,sin(vU.x*6.2832*8.));c=mix(vec3(.20,.17,.34),vec3(.62,.50,.95),f)+uSunC*s;al=clamp(.045+f*.62+s*.8+rb*.10,0.,.95)*uAlpha;edgeId=0.;}
#endif
 c+=emc;float fa=fogAmt(cameraPosition,vW);c=mix(c,fogCol(dv),fa);
#ifdef TRANSP
 o0=vec4(c,al);o1=vec4(0.);
#else
 o0=vec4(c,1.);o1=vec4(N,edgeId);
#endif
}`;function L_(i){let e=(t,n)=>{if(i.split(t).length!==2)throw Error("snowy: "+t);i=i.replace(t,()=>n)};return e("uniform float uDawn;","uniform float uDawn,uSnow,uSnK;uniform vec3 uTw;"),e("float x=(az-.17)*1.0;","float x=az-uTw.x;"),e("ax<.024?.12:0.;float m=","ax<.024?.12:0.;tp*=uTw.y;float m="),e("abs(d.y-.468)","abs(d.y-.468*uTw.y)"),e("step(ax,.002);c=mix(c,bc,m);}",`step(ax,.002);c=mix(c,bc,m);
  vec2 q=vec2(x,d.y-.47*uTw.y-uTw.z*.62)/uTw.z;float r=length(q),a=abs(mod(atan(q.x,q.y)+.62832,1.25664)-.62832);vec2 p=r*vec2(cos(a),sin(a));float s=smoothstep(-.05,.05,-.66*p.y-.247*(p.x-1.));c+=vec3(1.1,.62,.22)*exp(-r*r*.42)*.55*(1.-.6*uDawn);c=mix(c,mix(vec3(2.7,1.75,.62),vec3(1.7,1.0,.30),uDawn),s);}`),e("float on=clamp((uPw*1.12-vI)*9.,0.,1.);emc=uCol*em*","float on=clamp((uPw*1.12-vI)*9.,0.,1.);vec3 kc=uCol;if(uCount>0.){float q=mod(floor(vI*uCount+.5),3.);kc=(q<.5?vec3(1.,.075,.05):q<1.5?vec3(.05,.80,.13):vec3(1.,.50,.10))*(.62+.46*smoothstep(.2,.8,.5+.5*sin(uTime*1.7+q*2.1)));}emc=kc*em*"),e(" float sh=shadow(vW,N);",`#if !defined(GRASS)&&!defined(LEAF)
 if(uKind==15){vec3 q=vO*52.;float rim=1.-max(dot(N,V),0.);N=normalize(N+(vec3(ns(q),ns(q+17.),ns(q+31.))-.5)*.62);base=mix(uCol,uCol2,smoothstep(.40,.72,n1)*.45)*(.90+.16*br+.16*(ns(q*1.7)-.5));emc=uCol*uEm+vec3(.50,.58,.95)*rim*rim*rim*.20+vec3(.55,.55,.75)*step(.988,h3(floor(O*70.)))*.35;}
 else if(uSnow>0.&&uSnK>0.&&N.y>.34&&(uKind<4||uKind==7)){float g=fb(vW*vec3(1.7,2.6,1.7)+4.)*.72+ns(vW*9.)*.28,th=mix(.80,uKind==3?.30:.16,uSnow);float k=smoothstep(th,th+.085,g+(N.y-.75)*.35)*smoothstep(.34,.62,N.y)*uSnK;base=mix(base,(uKind==3?vec3(.235,.25,.345):vec3(.60,.64,.80))*(.80+.4*n1),k);gloss*=1.-k;if(k>.5&&edgeId>0.)edgeId=uId;}
#endif
 float sh=shadow(vW,N);`),i}function Ne(i={}){let e={...Oe},t=(n,s)=>e[n]={value:s};return t("uCol",new Qe(i.c??"#888").convertSRGBToLinear?new Qe(i.c??"#888"):0),t("uCol2",new Qe(i.c2??"#4a3a30")),t("uKind",i.kind??0),t("uWear",i.wear??0),t("uGloss",i.gloss??0),t("uId",i.id??.5),t("uEm",i.em??0),t("uAlpha",i.alpha??1),t("uScale",i.scale??1),t("uMap",i.map??null),t("uScale0",i.s0??1),t("uPw",i.pw??1),t("uCount",i.count??0),t("uSnK",i.snk??1),new Vt({glslVersion:En,uniforms:e,vertexShader:P_,fragmentShader:L_(I_).replace("uniform vec2 uLook;","uniform vec2 uLook;uniform float uScale0;"),defines:i.def??{},side:i.side??ai,transparent:!!i.transp,depthWrite:!i.transp,blending:Wi,blendSrc:i.transp?Hr:Zs,blendDst:i.transp?us:Ta,blendEquation:Nn})}var io=new D;function Gn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let c=.5*o/(o+a),u=1-io.angleTo(i)/l;return Math.sign(io[t])===1?u*c:a/(o+a)+c+c*(1-u)}var yt=class i extends zi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new D,m=.5/o;for(let g=0,v=0;g<h.length;g+=3,v+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=Gn(x,c,"z","y",r,n),f[v+1]=1-Gn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Gn(x,c,"z","y",r,n),f[v+1]=1-Gn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-Gn(x,c,"x","z",r,e),f[v+1]=Gn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Gn(x,c,"x","z",r,e),f[v+1]=1-Gn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Gn(x,c,"x","y",r,e),f[v+1]=1-Gn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=Gn(x,c,"x","y",r,e),f[v+1]=1-Gn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ue=(i,e,t)=>new D(i,e,t);function k(i,e,t,n,s){i.attributes.aO||i.setAttribute("aO",i.attributes.position.clone());let r=new Yt(i,e);return t&&r.position.set(...t),n&&r.rotation.set(...n),s&&s.add(r),r}var ln=(i,e=48)=>new Or(i.map(t=>new me(t[0],t[1])),e),fi=(i,e,t=40,n=12)=>new Ei(new Ai(i.map(s=>Ue(...s))),t,e,n);function Ht(i,e,t=30,n=16){let s=new Ai(i.map(a=>Ue(...a))),r=new Ei(s,t,1,n),o=r.attributes.position;for(let a=0;a<=t;a++){let l=s.getPointAt(a/t),c=e(a/t);for(let u=0;u<=n;u++){let h=a*(n+1)+u;o.setXYZ(h,l.x+(o.getX(h)-l.x)*c,l.y+(o.getY(h)-l.y)*c,l.z+(o.getZ(h)-l.z)*c)}}return r.computeVertexNormals(),r}var Wt={enamel:Ne({c:"#b9c6a6",c2:"#4a3024",wear:.52,gloss:.42,scale:2.2,id:.2}),blue:Ne({c:"#33566a",c2:"#3a2a24",wear:.45,gloss:.4,scale:3,id:.35}),red:Ne({c:"#9a4a2e",c2:"#3d2a22",wear:.62,gloss:.3,scale:2,id:.5}),cream:Ne({c:"#cdb884",c2:"#6a4028",wear:.6,gloss:.2,scale:2,id:.6}),brass:Ne({c:"#a87a34",c2:"#4d3218",wear:.4,gloss:.75,scale:4,id:.7}),steel:Ne({c:"#8d8d80",c2:"#5b3c28",wear:.5,gloss:.55,scale:3.5,id:.8}),dark:Ne({c:"#2e2a28",c2:"#5a3c28",wear:.4,gloss:.35,scale:3,id:.9}),wood:Ne({c:"#8a5a34",c2:"#4d2c1a",kind:1,gloss:.08,scale:1.6,id:.42}),rubber:Ne({c:"#38322d",gloss:.12,id:.95}),alu:Ne({c:"#a9a89a",c2:"#54493e",wear:.38,gloss:.85,scale:4,id:.15}),scarf:Ne({c:"#d39a34",c2:"#9c3520",kind:7,em:26,id:.28}),scarft:Ne({c:"#d39a34",c2:"#9c3520",kind:7,em:4,id:.29,side:Dt})};function ou(i,e,t,n,s,r=.0065,o=0,a=Math.PI*2){for(let l=0;l<e;l++){let c=o+(a-o)*l/e;k(new Ut(r,8,6),s,[Math.sin(c)*t,n,Math.cos(c)*t],0,i)}}function D_(i){let e=new ze,t=Wt;k(new yt(.078,.082,.034,3,.012),t.steel,[0,.045,0],0,e),k(new yt(.055,.05,.012,2,.005),t.cream,[0,.048,-.019],0,e),k(new Ct(.024,.028,.03,16),t.brass,[0,-.004,0],0,e),e.f=[];for(let n=0;n<4;n++){let s=n==3,r=s?[.036,.032,.026]:[.038-.003*Math.abs(n-1),.03,.024],o=new ze;s?(o.position.set(-i*.04,.03,.004),o.rotation.set(0,0,i*.95)):(o.position.set((n-1)*.0265,.086,0),o.rotation.z=(1-n)*.05),e.add(o);let a=o,l=[];for(let c=0;c<3;c++){let u=new ze;a.add(u),k(new Ct(.0092-c*8e-4,.0092-c*8e-4,.0225,12),t.brass,0,[0,0,Math.PI/2],u);let h=.0102-c*.001;k(new as(h,r[c]-.012,4,10),c==2?t.rubber:t.steel,[0,r[c]*.5,0],0,u);let d=new ze;d.position.y=r[c],u.add(d),a=d,l.push(u)}e.f.push(l)}return e.curl=(n,s=n)=>e.f.forEach((r,o)=>r.forEach((a,l)=>a.rotation.x=o==3?s*(l?.75:.55):(n+(o-1)*.06)*(l==0?.8:1.05))),e.curl(.4),e}var cM=Ue(0,1,0);function Rd(i,e){let t=Wt,n={L1:.425,L2:.41},s=(l,c,u)=>{let h=new ze;return i.add(h),k(new Ct(c,c*.9,l-.05,18),t.steel,[0,l/2,0],0,h),k(new Ct(c*1.32,c*1.2,.05,18),t.red,[0,.075,0],0,h),k(new Ct(c*1.18,c*1.28,.022,18),t.brass,[0,l-.055,0],0,h),u?(k(new Ct(c*.42,c*.42,l*.52,10),t.brass,[0,l*.5,-c*1.45],0,h),k(new Ct(c*.62,c*.62,l*.24,10),t.dark,[0,l*.36,-c*1.45],0,h)):k(fi([[c*.9,.05,-c],[c*1.7,l*.35,-c*1.3],[c*1.4,l*.7,-c*1.1],[c*.7,l-.04,-c*.6]],.0055,20,8),t.dark,0,0,h),h};n.u=s(n.L1,.03,1),n.f=s(n.L2,.026,0);let r=(l,c)=>{let u=new ze;i.add(u),k(new Ct(l,l,c,28),t.steel,0,[Math.PI/2,0,0],u);for(let h of[-1,1])k(new Ct(l*.72,l*.8,.012,24),t.cream,[0,0,h*(c/2+.004)],[Math.PI/2,0,0],u),k(new Ct(l*.24,l*.24,.014,12),t.brass,[0,0,h*(c/2+.012)],[Math.PI/2,0,0],u);return u};n.el=r(.04,.05),n.h=D_(e),i.add(n.h);let o=new Tn,a=new ft;return n.set=(l,c,u,h,d)=>{let f=c.clone().sub(l),p=Math.min(f.length(),n.L1+n.L2-.004);f.normalize();let x=(n.L1*n.L1+p*p-n.L2*n.L2)/(2*p),m=Math.sqrt(Math.max(0,n.L1*n.L1-x*x)),g=u.clone().addScaledVector(f,-u.dot(f)).normalize(),v=l.clone().addScaledVector(f,x).addScaledVector(g,m),S=(R,E,P)=>{R.position.copy(E);let F=P.clone().sub(E).normalize(),L=F.clone().cross(g.clone().cross(F).normalize()).normalize(),O=g.clone().cross(F).normalize();a.makeBasis(O,F,O.clone().cross(F)),R.quaternion.setFromRotationMatrix(a)};S(n.u,l,v),S(n.f,v,c),n.el.position.copy(v);let y=c.clone().sub(v).normalize(),A=g.clone().cross(y).normalize();a.makeBasis(y,y.clone().cross(A).negate(),A),n.el.quaternion.setFromRotationMatrix(a),n.h.position.copy(c);let M=h?h.clone().normalize():A.clone(),_=d?d.clone().normalize():null,b;if(_){let R=_.addScaledVector(M,-_.dot(M)).normalize();b=R.clone().cross(M),a.makeBasis(M,b,R)}else b=y.clone().addScaledVector(M,-y.dot(M)).normalize(),a.makeBasis(M,b,M.clone().cross(b));return n.h.quaternion.setFromRotationMatrix(a),v},n}function Pd(){let i=Wt,e=new ze,t=new ze;e.add(t),e.body=t,k(ln([[0,-.29],[.17,-.29],[.196,-.275],[.2,-.26],[.2,-.13],[.207,-.122],[.2,-.114],[.202,.06],[.209,.068],[.202,.076],[.2,.19],[.19,.215],[.15,.236],[.075,.246],[0,.246]],64),i.red,0,0,t),k(new Ct(.2045,.2045,.05,64,1,!0),i.cream,[0,.128,0],0,t),ou(t,22,.204,.178,i.brass,.0055),ou(t,22,.204,-.24,i.brass,.0055);let n=new ze;n.position.set(0,-.045,.182),t.add(n),e.fd=n,k(new Ct(.098,.104,.05,40),i.dark,0,[Math.PI/2,0,0],n),k(new Ft(.086,.011,12,48),i.brass,[0,0,.026],0,n),k(new In(.079,40),Ne({kind:5,id:.33}),[0,0,.0262],0,n);for(let a=-2;a<=2;a++){let l=a*.029,c=Math.sqrt(.08*.08-l*l);k(new as(.0048,c*2-.01,4,8),i.dark,[l,0,.034],0,n)}k(new as(.0048,.15,4,8),i.dark,[0,0,.036],[0,0,Math.PI/2],n);for(let a=0;a<8;a++){let l=a/8*6.283+.39;k(new Ut(.0062,8,6),i.brass,[Math.cos(l)*.099,Math.sin(l)*.099,.024],0,n)}k(new yt(.03,.05,.03,2,.006),i.brass,[.106,0,.012],0,n),k(fi([[-.19,-.18,.06],[-.245,-.1,.07],[-.235,.05,.06],[-.17,.14,.05]],.011,24,10),i.brass,0,0,t),k(new Ct(.032,.032,.022,24),i.brass,[-.135,.02,.168],[Math.PI/2,0,0],t),k(new In(.025,24),i.cream,[-.135,.02,.1795],0,t),k(new yt(.003,.02,.002,1,5e-4),i.dark,[-.135,.026,.181],[0,0,-.6],t);for(let a of[-1,1])k(new Ct(.03,.034,.08,18),i.dark,[a*.215,.155,0],[0,0,Math.PI/2],t),k(new Ut(.062,28,20),i.steel,[a*.262,.155,0],0,t),k(new Ct(.05,.056,.02,28),i.cream,[a*.312,.155,0],[0,0,Math.PI/2],t),k(new Ct(.017,.017,.02,14),i.brass,[a*.326,.155,0],[0,0,Math.PI/2],t);e.A=[Rd(t,-1),Rd(t,1)],e.sh=[Ue(-.262,.155,0),Ue(.262,.155,0)],e.neck=[];for(let a=0;a<9;a++){let l=k(new Ft(.043-.004*Math.abs(a-4)*.4,.0105,10,28),a%2?i.dark:i.steel,0,0,t);l.dyn=1,e.neck.push(l)}{let a=new Ft(.108,.05,18,72),l=a.attributes.position;for(let u=0;u<l.count;u++){let h=l.getX(u),d=l.getY(u),f=l.getZ(u),p=Math.atan2(d,h),x=1+.1*Math.sin(p*5+f*60)+.05*Math.sin(p*11),m=Math.hypot(h,d),g=(m-.108)*x;l.setXYZ(u,Math.cos(p)*(.108+g)*1.08,Math.sin(p)*(.108+g),f*x*.86+.012*Math.sin(p*2+1))}a.computeVertexNormals(),e.scarf=k(a,i.scarf,[0,.262,.008],[-Math.PI/2+.14,0,0],t);let c=new Gt(.085,.27,6,20);c.translate(0,-.135,0),e.tail=k(c,i.scarft,[.085,.262,.125],[0,.25,0],t),e.tail.dyn=1,c.userData.o=c.attributes.position.array.slice()}let s=new ze;s.scale.setScalar(1.16),t.add(s),e.head=s,k(ln([[0,-.15],[.115,-.15],[.15,-.146],[.156,-.138],[.15,-.128],[.176,-.085],[.192,-.03],[.19,.025],[.17,.075],[.135,.108],[.098,.122],[.092,.13],[.088,.122],[0,.12]],72),i.enamel,0,0,s),k(new Ft(.15,.009,10,64),i.blue,[0,-.142,0],[Math.PI/2,0,0],s),ou(s,26,.187,-.052,i.steel,.0038),k(Ht([[0,-.075,.15],[0,-.07,.225],[0,-.035,.285],[0,.03,.325],[0,.065,.352]],a=>.047-.026*Math.pow(a,.8)+(a>.93?.004:0),36,20),i.enamel,0,0,s),k(new Ft(.0235,.006,8,24),i.blue,[0,.066,.353],0,s).lookAt(s.localToWorld(Ue(0,.4,.62))),k(new Ft(.049,.007,8,28),i.brass,[0,-.074,.176],0,s);let r=new ze;s.add(r),e.lid=r,k(ln([[0,.176],[.03,.174],[.066,.16],[.088,.138],[.092,.13],[.086,.126],[0,.126]],48),i.enamel,0,0,r),k(new Ft(.09,.0055,8,48),i.blue,[0,.131,0],[Math.PI/2,0,0],r),k(ln([[0,.218],[.014,.216],[.021,.203],[.018,.19],[.008,.183],[.012,.174]],24),i.wood,0,0,r);{let a=[];for(let c=0;c<=20;c++){let u=Math.PI*(c/20);a.push([Math.cos(u)*.196,.03+Math.sin(u)*.262,-.012])}k(fi(a,.0085,60,10),i.dark,0,0,s);let l=[];for(let c=0;c<=10;c++){let u=Math.PI*(.36+.28*c/10);l.push([Math.cos(u)*.196,.03+Math.sin(u)*.262,-.012])}k(Ht(l,c=>.017+.006*Math.sin(c*Math.PI),30,14),i.wood,0,0,s);for(let c of[-1,1])k(new Ct(.023,.023,.02,20),i.brass,[c*.192,.03,-.012],[0,0,Math.PI/2],s)}e.lids=[];for(let a of[-1,1]){let l=new ze;l.position.set(a*.08,.022,.142),l.rotation.set(-.1,a*.3,0),s.add(l),k(new Ct(.064,.07,.066,40,1,!0),i.dark,[0,0,.012],[Math.PI/2,0,0],l),k(new Ft(.063,.0105,12,48),i.brass,[0,0,.045],0,l),k(new In(.056,48),Ne({kind:6,id:.05,s0:.056}),[0,0,.034],0,l);for(let u=0;u<6;u++){let h=u/6*6.283;k(new Ut(.0042,8,6),i.dark,[Math.cos(h)*.063,Math.sin(h)*.063,.0555],0,l)}let c=u=>{let h=new Ut(.0585,32,16,0,Math.PI*2,0,Math.PI/2),d=k(h,i.enamel,[0,0,.028],0,l);return d.dyn=1,d};e.lids.push([c(1),c(0)])}let o=Ne({def:{GLASS:1,TRANSP:1},transp:1,alpha:.55,id:0});for(let a of[-1,1]);return e.setLids=(a,l)=>e.lids.forEach(([c,u])=>{c.rotation.x=ui.lerp(.35,-1.02,a),u.rotation.x=Math.PI+1.05-l*.62}),e}function Ld(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Id(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=Id(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Id(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Sn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new $t(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var N_=new Float64Array(1),dM=new Int32Array(N_.buffer);var au=7,pi=()=>(au=au*16807%2147483647,au/2147483647),cn=(i,e)=>i+(e-i)*pi(),Xt=new Pn,Ml=(i,e,t)=>(i.attributes.aO||i.setAttribute("aO",i.attributes.position.clone()),new Bi(i,e,t)),lu=(i,e)=>0;var Sl=new Pn;{let i=new Ut(400,48,32);k(i,Ne({kind:10,id:0,side:dn}),0,0,Sl).frustumCulled=!1;let e=k(i,Ne({kind:14,id:0,side:dn}),0,0,Xt);e.frustumCulled=!1,e.noShadow=!0,e.dyn=1}var Ye={};{let i=new Gt(240,240,2,2);i.rotateX(-Math.PI/2);let e=i.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,lu(e.getX(t),e.getZ(t)));i.computeVertexNormals(),k(i,Ne({kind:9,id:0}),0,0,Xt)}function U_(i,e,t,n=.011){let s=new _t,r=[],o=[],a=[],l=4;for(let x=0;x<=l;x++){let m=x/l,g=(1-Math.pow(m,1.7))*.5;r.push(-g,0,0,g,0,0),o.push(0,m,1,m),x<l&&a.push(x*2,x*2+1,x*2+2,x*2+1,x*2+3,x*2+2)}let c=new Gr;c.setAttribute("position",new Xe(r,3)),c.setAttribute("normal",new Xe(r.map((x,m)=>m%3==1?1:0),3)),c.setAttribute("uv",new Xe(o,2)),c.setIndex(a);let u=new Float32Array(i*4),h=new Float32Array(i*4),d=0,f=0;for(;d<i&&f++<i*20;){let x=e();if(!x)continue;let[m,g,v]=x,S=Math.abs(Math.abs(m)-1.62)<.2&&Math.abs(g)<.3?.28:lu(m,g)-.02;u.set([m,S,g,n*(v||1)*cn(.7,1.4)],d*4),h.set([t*cn(.45,1.25)*(v||1),cn(0,6.283),cn(.05,.5),pi()],d*4),d++}c.setAttribute("aO",c.attributes.position.clone()),c.setAttribute("iA",new bi(u,4)),c.setAttribute("iB",new bi(h,4)),c.instanceCount=d;let p=new Yt(c,Ne({def:{GRASS:1},id:0,side:Dt}));return p.frustumCulled=!1,Xt.add(p),p.noShadow=!0,p}{let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#241f2b",e.fillRect(0,0,1024,1024);for(let r=0;r<8;r++)for(let o=0;o<8;o++){let a=cn(-10,14);e.fillStyle=`rgb(${50+a},${44+a},${58+a})`,e.fillRect(o*128+3+r%2*64,r*128+3,122,122),e.fillRect(o*128+3+r%2*64-1024,r*128+3,122,122)}let t=new Ti(i);t.colorSpace=sn,t.wrapS=t.wrapT=Fi,t.repeat.set(1,1);let n=new Gt(70,46),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)*19,s.getY(r)*12.5);k(n,Ne({kind:3,map:t,c:"#2c2734",c2:"#191520",wear:.25,gloss:.75,scale:.8,id:0}),[0,.018,-6],[-Math.PI/2,0,0],Xt),k(new yt(60,.16,.24,1,.02),Ne({c:"#6d6274",c2:"#3a3040",wear:.4,scale:.9,id:.21}),[0,.06,-8.1],0,Xt)}var Dd=Ne({c:"#6a5546",c2:"#33262a",kind:1,scale:.9,id:.22}),Nd=Ne({c:"#3f6b4e",c2:"#23413a",gloss:.1,wear:0,scale:2,id:.36,side:Dt});function so(i,e,t,n,s=1){let r=lu(i,e),o=Ue(i+n*t*.16,r+t,e);k(Ht([[i,r-.1,e],[i+n*t*.02,r+t*.35,e],[i+n*t*.08,r+t*.72,e],o.toArray()],d=>(.17-.075*d+(d<.05?.05:0))*s,26,12),Dd,0,0,Xt);for(let d=0;d<16;d++){let f=d/16;k(new Ft((.165-.072*f)*s,.014*s,5,14),Dd,[i+n*t*.16*Math.pow(f,1.8),r+t*f,e],[Math.PI/2,0,0],Xt)}let a=[],l=[],c=[],u=17;for(let d=0;d<u;d++){let f=d/u*6.283+cn(-.15,.15),p=cn(.15,.95)*(d%3==0?1.25:1),x=cn(1.7,2.3)*s,m=[];for(let v=0;v<=26;v++){let S=v/26,y=x*(S*.95),A=p*x*.62*S-1.05*x*Math.pow(S,2.1)*.62;m.push(Ue(o.x+Math.cos(f)*y,o.y+A,o.z+Math.sin(f)*y))}let g=Ue(-Math.sin(f),0,Math.cos(f));for(let v=2;v<=26;v++){let S=v/26,y=m[v],A=m[Math.min(26,v+1)].clone().sub(m[v-1]).normalize(),M=.52*s*Math.sin(Math.PI*Math.min(1,S*.86+.1))+.05;for(let _ of[-1,1]){let b=y.clone().addScaledVector(g,_*M*.8).addScaledVector(A,M*.62).add(Ue(0,-M*(.34+.3*S),0)),R=.026*s,E=a.length/3,P=y.clone().addScaledVector(A,-R),F=y.clone().addScaledVector(A,R),L=y.clone().lerp(b,.5).add(Ue(0,.03*s,0));for(let O of[P,F,L.clone().addScaledVector(A,-R*.9),L.clone().addScaledVector(A,R*.9),b])a.push(O.x,O.y,O.z),l.push(0,0);c.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4)}}k(new Ei(new Ai(m),20,.014*s,5),Nd,0,0,Xt)}let h=new _t;h.setAttribute("position",new Xe(a,3)),h.setAttribute("uv",new Xe(l,2)),h.setIndex(c),h.computeVertexNormals(),k(h,Nd,0,0,Xt)}so(-3.9,-4.2,2.55,-.5,.72);so(-5.9,-7,3.1,.6,.95);so(-9,-9.5,3.6,-.4,1.1);so(.9,-7.5,3,.5,.9);so(2.6,-9.5,3.4,-.5,1);{let i=Ne({c:"#8a5642",c2:"#3a2526",wear:.4,scale:2,id:.47});for(let[e,t,n]of[[1.62,-.05,.17]])k(ln([[0,0],[n*.7,0],[n,n*1.7],[n*1.1,n*1.75],[n*1.1,n*1.95],[n*.9,n*1.95],[n*.85,n*1.6],[0,n*1.6]],32),i,[e,0,t],0,Xt);U_(260,()=>{let e=pi()<.5,t=pi()*6.28,n=Math.sqrt(pi())*.13;return[1.62+Math.cos(t)*n,(e?-.05:.02)+Math.sin(t)*n,1]},.62,.022).position.y=0}var Kt=new ze;Xt.add(Kt);var Ud=Ne({c:"#9a6a3e",c2:"#5a3722",kind:1,scale:1.3,gloss:.06,id:.41}),er=Ne({c:"#7f5433",c2:"#472a1b",kind:1,scale:1.5,gloss:.05,id:.58}),F_=Ne({c:"#3f7470",c2:"#6d4a30",wear:.62,gloss:.1,scale:1.5,id:.66});for(let i=0;i<4;i++)k(new yt(2.36,.04,.15,2,.008),(i%2,Ud),[0,.93+cn(-.002,.002),-.24+i*.156],[0,cn(-.003,.003),0],Kt);for(let i=0;i<11;i++)k(new yt(.196,.86,.03,2,.007),F_,[-1.02+i*.204,.47,.235],[0,0,cn(-.006,.006)],Kt);k(new yt(2.3,.06,.05,2,.01),er,[0,.875,.25],0,Kt);k(new yt(2.3,.06,.05,2,.01),er,[0,.09,.25],0,Kt);for(let i of[-1.14,1.14])for(let e of[.24,-1.35])k(new yt(.075,e<0?2.8:2.62,.075,2,.012),er,[i,e<0?1.4:1.31,e],[0,0,cn(-.008,.008)],Kt);k(new yt(2.44,.07,.07,2,.01),er,[0,2.56,.24],0,Kt);k(new yt(2.44,.07,.07,2,.01),er,[0,2.78,-1.35],0,Kt);for(let i of[-1.14,0,1.14])k(new yt(.05,.05,1.72,2,.01),er,[i,2.68,-.55],[.137,0,0],Kt);Ye.roof=new ze;Kt.add(Ye.roof);{let t=new Gt(1,1,72,20),n=t.attributes.position,s=t.attributes.uv;for(let u=0;u<n.count;u++){let h=s.getX(u),d=1-s.getY(u),f=(h-.5)*2.8,p=.05*Math.sin(h*Math.PI*2)**2*Math.sin(d*Math.PI);n.setXYZ(u,f,2.86-.4*d-p+.01*Math.sin(h*40),-1.55+2.25*d)}t.computeVertexNormals();let r=Ne({c:"#b0472f",c2:"#dccb9c",kind:2,id:.77,side:Dt});k(t,r,0,0,Ye.roof);let o=new Gt(1,1,72,8),a=o.attributes.position,l=o.attributes.uv;for(let u=0;u<a.count;u++){let h=l.getX(u),d=1-l.getY(u);a.setXYZ(u,(h-.5)*2.8,2.46-.25*d+.01*Math.sin(h*40),.7+.022*Math.sin(h*26)*d),l.setXY(u,h,-d)}o.computeVertexNormals();let c=Ne({c:"#b0472f",c2:"#dccb9c",kind:2,id:.77,side:Dt});k(o,c,0,0,Ye.roof)}Ye.gar=new ze;Kt.add(Ye.gar);{let i=(()=>{let n=[],s=[];for(let o=0;o<2;o++)for(let a=0;a<5;a++){let l=.03*(1-a*.17),c=(.002+a*.0056)*(o?-1:1),u=11-a;for(let h=0;h<u;h++){let d=h/u*6.283+a*.7+o,f=3.7/u*.62,p=n.length/3,x=(g,v,S)=>n.push(Math.cos(v)*g,S,Math.sin(v)*g),m=1+.16*Math.sin(h*5.3+a);x(l*.12,d,c-.003),x(l*.72*m,d-f,c+.004),x(l*m,d-f*.5,c+.0015),x(l*.93*m,d,c+.0045),x(l*m,d+f*.5,c+.0015),x(l*.72*m,d+f,c+.004),s.push(p,p+2,p+1,p,p+3,p+2,p,p+4,p+3,p,p+5,p+4)}}let r=new _t;return r.setAttribute("position",new Xe(n,3)),r.setAttribute("uv",new Xe(new Float32Array(n.length/3*2),2)),r.setIndex(s),r.computeVertexNormals(),r})(),e=[];for(let[n,s,r]of[[-1.2,-.4,.17],[-.4,.4,.2],[.4,1.2,.17]])for(let o=0;o<20;o++){let a=o/20;e.push([n+(s-n)*a,2.47-4*r*a*(1-a),.6])}for(let n=0;n<13;n++)e.push([-1.14,2.45-n*.043,.6]),e.push([1.14,2.45-n*.043,.6]);let t=(n,s)=>{let r=e.filter((l,c)=>c%2==s),o=Ml(i,Ne({c:n,c2:n,id:0,scale:6,side:Dt}),r.length),a=new hn;r.forEach((l,c)=>{a.position.set(...l),a.rotation.set(pi()*6,pi()*6,0),a.scale.setScalar(cn(.9,1.25)),a.updateMatrix(),o.setMatrixAt(c,a.matrix)}),o.frustumCulled=!1,Ye.gar.add(o)};t("#d9701a",0),t("#e0a329",1)}{let i="M836 249H829Q829 222 812 200Q796 178 764 178Q747 178 735 198Q724 218 724 268Q724 317 735 338Q747 358 771 358Q795 358 812 343Q829 328 833 300H839Q835 333 816 349Q798 365 773 365Q723 365 697 341Q671 318 671 267Q671 217 696 194Q722 171 764 171Q787 171 809 183Q815 187 820 187Q824 187 827 183Q830 179 830 175H836ZM1054 182H1038V353H1054V360H972V353H988V265H923V353H940V360H857V353H874V182H857V175H940V182H923V258H988V182H972V175H1054ZM1273 353V360H1186V353H1206L1184 308H1117L1098 353H1124V360H1068V353H1090L1165 172H1173L1257 353ZM1120 301H1180L1148 233ZM1372 360H1290V353H1306V182H1290V175H1372V182H1356V353H1372Z",e="M743 357Q785 357 785 267Q785 225 774 201Q763 178 743 178Q723 178 711 202Q700 225 700 268Q700 310 711 334Q722 357 743 357ZM839 269Q839 314 812 339Q785 363 742 363Q699 363 673 339Q646 315 646 269Q646 224 673 198Q699 171 743 171Q787 171 813 197Q839 224 839 269ZM924 182V289Q951 289 961 278Q971 266 971 237Q971 207 961 195Q951 182 924 182ZM941 353V360H858V353H875V182H858V175H924Q1021 171 1021 238Q1021 267 997 283Q972 298 924 296V353ZM1143 353Q1193 353 1193 297H1199V360H1044V353H1061V182H1044V175H1196V231H1189Q1189 202 1178 192Q1166 182 1140 182H1110V261H1123Q1147 261 1153 255Q1160 249 1160 231H1166V297H1160Q1160 279 1153 273Q1147 268 1123 268H1110V353ZM1244 353H1270V360H1217V353H1237V196Q1227 182 1217 182V175H1279L1372 285V182H1345V175H1402V182H1378V363H1372L1244 205Z",t=document.createElement("canvas");t.width=2048,t.height=512;let n=t.getContext("2d"),s=new Ti(t);s.colorSpace=sn,Ye.word=o=>{let a=new Path2D(o?e:i);n.clearRect(0,0,2048,512),n.save(),n.translate(10,10),n.fillStyle="#5b1f16",n.fill(a),n.restore(),n.fillStyle="#e8cd86",n.fill(a),s.needsUpdate=!0},Ye.word(!1);let r=Ne({kind:3,map:s,c:"#3f7470",c2:"#6d4a30",wear:.62,gloss:.1,scale:1.5,id:.66});k(new Gt(2.2,.55),r,[0,.49,.2525],0,Kt)}var cu=Ne({def:{GLASS:1,TRANSP:1},transp:1,id:0,side:Dt});function Fd(i,e,t,n,s,r=Kt){let o=new ze;o.position.set(i,.951,e),o.tagDay=5,r.add(o),k(ln([[0,.004],[t*.9,.004],[t,.02],[t,n*.82],[t*.82,n*.93],[t*.82,n]],40),cu,0,0,o),k(new Ct(t*.92,t*.92,.05,36),Wt.red,[0,n+.02,0],0,o),k(new Ft(t*.92,.006,8,36),Wt.brass,[0,n-.002,0],[Math.PI/2,0,0],o);let a=Math.floor(n*200),l=Ml(new Ct(t*.36,t*.36,.016,16),Ne({c:s,c2:"#6a3f1e",wear:.35,scale:7,id:.45}),a),c=new hn;for(let u=0;u<a;u++){let h=pi()*6.283,d=Math.sqrt(pi())*t*.56;c.position.set(Math.cos(h)*d,.018+u/a*n*.68,Math.sin(h)*d),c.rotation.set(cn(-.7,.7),0,cn(-.7,.7)),c.updateMatrix(),l.setMatrixAt(u,c.matrix)}return o.add(l),o}Ye.pop=[Fd(-1.02,.05,.075,.23,"#c98d45"),Fd(-1,-.17,.065,.21,"#a8552c")];function yl(i,e,t=.8,n=1){let s=new ze;s.position.set(i,.951,e),Kt.add(s);let r=new ze;r.scale.setScalar(n),s.add(r);let o=l=>.034+.013*l/.125;if(t>.01){let l=.01+t*.095;k(ln([[0,.009],[o(.009)-.004,.009],[o(l)-.004,l]],32),Ne({c:"#b9682c",kind:8,c2:"#b9743a",gloss:.35,id:.61,scale:4}),0,0,r);let c=k(new In(o(l)-.0042,36),Ne({c:"#d99a5a",kind:8,c2:"#c98c50",gloss:.3,id:.64,scale:9}),[0,l+4e-4,0],[-Math.PI/2,0,0],r)}let a=k(ln([[0,.006],[.03,.006],[.034,0],[.036,.01],[o(.125),.125],[o(.125)-.003,.125],[.032,.012]],48),cu,0,0,r);return a.renderOrder=5,k(new Ft(o(.125)-.001,.0021,6,48),Ne({c:"#eef2e2",c2:"#fff",gloss:.5,id:0}),[0,.125,0],[Math.PI/2,0,0],r),s}Ye.pop.push(yl(-.1,.19,.84,1.2),yl(.1,.15,.86,1.2),yl(.27,.22,0,1),yl(.36,.2,0,1));{let i=new ze;i.position.set(.42,.951,-.12),Ye.stove=i,Kt.add(i),k(ln([[0,0],[.1,0],[.105,.02],[.09,.07],[.05,.085],[.05,.1],[.085,.115],[.085,.125],[0,.125]],40),Wt.brass,0,0,i);for(let e=0;e<3;e++){let t=e*2.094;k(fi([[Math.cos(t)*.09,.03,Math.sin(t)*.09],[Math.cos(t)*.13,.12,Math.sin(t)*.13],[Math.cos(t)*.09,.165,Math.sin(t)*.09]],.007,14,8),Wt.dark,0,0,i)}k(ln([[0,.17],[.1,.17],[.125,.19],[.128,.33],[.136,.337],[.136,.345],[.122,.342],[.118,.2],[0,.185]],44),Wt.alu,0,0,i),k(fi([[-.12,.31,0],[-.17,.325,0],[-.17,.27,0],[-.12,.26,0]],.009,16,8),Wt.dark,0,0,i),k(fi([[.12,.31,0],[.17,.325,0],[.17,.27,0],[.12,.26,0]],.009,16,8),Wt.dark,0,0,i)}{let i=new ze;i.position.set(-.93,2.02,.05),Kt.add(i),Ye.lan=i,k(fi([[0,.4,0],[0,.24,0]],.004,6,6),Wt.dark,0,0,i),k(ln([[0,.22],[.03,.215],[.045,.18],[.08,.155],[.085,.145],[0,.145]],32),Wt.red,0,0,i),k(ln([[.048,.145],[.062,.09],[.052,.03],[.046,.02]],32),cu,0,0,i),k(new Ut(.018,14,10),Ye.lanM=Ne({c:"#ffcf7a",kind:4,em:6.5,id:.03}),[0,.075,0],0,i).scale.y=1.7,k(ln([[0,-.05],[.06,-.05],[.068,-.03],[.06,.01],[.045,.022],[0,.022]],32),Wt.red,0,0,i);for(let e of[-1,1])k(fi([[e*.055,0,0],[e*.088,.08,0],[e*.055,.16,0]],.0045,14,6),Wt.brass,0,0,i)}k(new yt(.34,.012,.26,1,.004),Ne({c:"#b9b08e",c2:"#8c3a28",kind:7,em:7,id:.52}),[-.44,.957,.14],[0,.22,0],Kt);var Rt=Pd();Xt.add(Rt);Rt.position.set(-.45,1.2,-.54);var bl=[];{let i=()=>{let e=new Vt({glslVersion:En,transparent:!0,depthWrite:!1,uniforms:{uPass:Oe.uPass,o:{value:0},s:{value:0},k:{value:new Qe(1,1,1)}},vertexShader:"out vec2 u;void main(){u=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0,0,0,1);c.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*c;}",fragmentShader:`precision highp float;layout(location=0) out vec4 a;layout(location=1) out vec4 b;in vec2 u;uniform int uPass;uniform float o,s;uniform vec3 k;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){if(uPass==1)discard;float r=length(u);float q=n(u*2.2+s)*.6+n(u*4.6+s*1.7)*.3+n(u*9.+s)*.1;float al=smoothstep(1.,.1,r+(q-.5)*1.1)*o*(.4+.9*q);a=vec4(k,al);b=vec4(0);}`}),t=new Yt(new Gt(2,2),e);return t.frustumCulled=!1,t.renderOrder=9,Xt.add(t),t};for(let e=0;e<22;e++)bl.push(i())}var vn=new ze;Xt.add(vn);{let e=.1357142857142857,t=e/2,n=Math.PI/2,s=Ne({c:"#7a52ff",kind:4,em:3.1,id:0}),r=Ne({c:"#ff9a5c",kind:4,em:2.6,id:0}),o=Wt.dark,a=Ne({kind:12,id:0,side:Dt});Ye.neonM=[s,r,a];let l=(u,h,d,f,p=30)=>{let x=[];for(let m=0;m<=p;m++){let g=d+(f-d)*m/p;x.push([u+Math.cos(g)*.95,h+Math.sin(g)*.95])}return x.push([u,h]),x},c=[l(-t-.95,t,0,n),l(t,t+.95,-n,0),l(t+.95,-t,Math.PI,Math.PI*1.5),l(-t,-t-.95,n,Math.PI)];for(let u of c){let h=new Vs;for(let d=0;d<u.length;d++){let f=u[d],p=u[(d+1)%u.length];h.add(new Gs(Ue(f[0],f[1],0),Ue(p[0],p[1],0)))}k(new Ei(h,u.length*3,.021,8,!0),s,0,0,vn)}for(let[u,h,d]of[[-t-.95,t,0],[t,t+.95,-n],[t+.95,-t,Math.PI],[-t,-t-.95,n]]){let f=new Br(.001,.95,40,24,d,n),p=f.attributes.position,x=f.attributes.uv;for(let m=0;m<p.count;m++){let g=p.getX(m),v=p.getY(m),S=Math.atan2(v,g)-d;S=(S%(2*Math.PI)+2*Math.PI)%(2*Math.PI),S>5&&(S=0),x.setXY(m,Math.hypot(g,v)/.95,S/n)}k(f,a,[u,h,-.04],0,vn)}k(new yt(e*.8,e*.8,.03,1,.006),r,[0,0,.004],0,vn);for(let u of[-.62,.62])k(new Ct(.022,.026,3.4,10),o,[u,-.9,-.1],0,vn);for(let u of[-.55,.55])k(new yt(1.7,.035,.03,1,.006),o,[0,u,-.1],0,vn);vn.position.set(-.756,1.7,-2.31),vn.rotation.y=.33}{let i=Ne({c:"#ffc27a",kind:4,em:3,id:0,count:24}),e=Wt.dark;Ye.bulbM=i;let t=[];for(let[a,l,c]of[[-1.2,-.4,.13],[-.4,.4,.15],[.4,1.2,.13]]){let u=[];for(let h=0;h<=8;h++){let d=h/8,f=[a+(l-a)*d,2.33-4*c*d*(1-d),.4];u.push(f),h<8&&t.push(f)}k(fi(u,.0045,24,5),e,0,0,Kt)}let n=new Ut(.021,12,9),s=Ml(n,i,t.length),r=Ml(new Ct(.01,.012,.026,8),e,t.length),o=new hn;t.forEach((a,l)=>{o.position.set(a[0],a[1]-.045,a[2]),o.scale.set(1,1.25,1),o.updateMatrix(),s.setMatrixAt(l,o.matrix),o.position.y+=.034,o.scale.set(1,1,1),o.updateMatrix(),r.setMatrixAt(l,o.matrix)}),s.frustumCulled=r.frustumCulled=!1,Kt.add(s,r)}var On=new ze;Xt.add(On);{k(new yt(.092,.186,.012,3,.01),Wt.dark,0,0,On);let i=document.createElement("canvas");i.width=256,i.height=520;let e=i.getContext("2d");e.fillStyle="#e9e2ff",e.fillRect(0,0,256,520),e.fillStyle="#6d4aff",e.fillRect(0,0,256,86),e.fillStyle="#fff";let t=(l,c,u,h,d)=>{e.fillStyle=d,e.beginPath(),e.roundRect(l,c,u,h,18),e.fill()};t(18,112,160,58,"#fff"),t(78,190,160,58,"#b9f3c4"),t(18,268,190,58,"#fff"),t(78,346,160,58,"#b9f3c4"),t(18,446,220,46,"#6d4aff");let n=new Ti(i);n.colorSpace=sn;let s=Ye.phM=Ne({kind:11,map:n,c:"#fff",em:1.25,id:.02});k(new Gt(.082,.172),s,[0,0,.0068],0,On),k(new yt(.028,.028,.006,2,.004),Wt.steel,[.024,.07,-.008],0,On);let r=Ye.phL=Ne({c:"#9a7cff",kind:4,em:2.4,id:0,side:Dt}),o=.017,a=o/14;for(let[l,c,u]of[[-a-o,a,0],[a,a+o,-Math.PI/2],[a+o,-a,Math.PI],[-a,-a-o,Math.PI/2]])k(new In(o,14,u,Math.PI/2),r,[l,c+.008,-.0068],0,On);On.scale.setScalar(1.28)}{let i=document.createElement("canvas");i.width=1536,i.height=316;let e=i.getContext("2d"),t=new Ti(i);t.colorSpace=sn,t.generateMipmaps=!1,t.minFilter=Jt,Ye.name=(r,o)=>{let a=i.width,l=i.height,c=m=>`600 ${m}px Kanit, system-ui, sans-serif`;e.clearRect(0,0,a,l),e.textAlign="left",e.textBaseline="alphabetic",e.lineJoin="round";let u=248;for(e.font=c(u);u>40&&e.measureText(r||" ").width>a-150;)u-=4,e.font=c(u);let h=e.measureText(r).width,d=(a-h)/2,f=l/2+u*.35,p=(m,g,v)=>{e.shadowColor="#ff5fb0",e.shadowBlur=m,e.strokeStyle=g,e.lineWidth=v,e.strokeText(r,d,f),o&&(e.beginPath(),e.moveTo(d+h+18,f-u*.74),e.lineTo(d+h+18,f+u*.04),e.lineCap="round",e.stroke())},x=Math.max(.55,u/248);p(35*x,"rgba(255,50,150,.40)",17*x),p(17*x,"#ff86c4",7*x),p(0,"#ffc4e2",3.2*x),t.needsUpdate=!0},Ye.name("YOUR NAME"),Ye.signM=Ne({kind:13,map:t,em:2.3,id:0,transp:1,def:{TRANSP:1}});let n=Ye.sign=new ze;Xt.add(n);let s=k(new Gt(2.3,.472),Ye.signM,[0,0,.05],0,n);s.renderOrder=6;for(let r of[-1.25,-.42,.42,1.25])k(new Ct(.012,.014,.46,8),Wt.dark,[r*.9,-.02,-.03],0,n);for(let r of[-.225,.225])k(new yt(2.46,.028,.028,1,.006),Wt.dark,[0,r,-.02],0,n)}{let i=document.createElement("canvas");i.width=1024,i.height=1024;let e=i.getContext("2d"),t=(s,r,o,a,l,c)=>{e.save(),e.translate(s,r),e.scale(o,a);let u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,l.replace("A",c)),u.addColorStop(1,l.replace("A",0)),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()};t(512,330,470,330,"rgba(122,82,255,A)",.55),t(330,300,170,360,"rgba(255,110,50,A)",.42),t(512,300,330,330,"rgba(255,80,170,A)",.34);for(let s=0;s<11;s++)t(120+s*78,250+cn(-20,40),40,cn(200,360),"rgba(255,170,100,A)",.2);t(512,560,420,150,"rgba(255,90,170,A)",.35),e.globalCompositeOperation="destination-out";for(let s=0;s<120;s++)e.fillStyle=`rgba(0,0,0,${cn(.05,.26)})`,e.fillRect(0,pi()*1024,1024,cn(1,7));let n=new Ti(i);n.colorSpace=sn,k(new Gt(5.6,4.6),Ye.wetM=Ne({kind:13,map:n,em:.5,id:0,transp:1,def:{TRANSP:1}}),[0,.026,2.45],[-Math.PI/2,0,0],Xt).renderOrder=2}function Od(){let i=[];Xt.traverse(e=>{e.children&&e.children.length&&i.push(e)});for(let e of i){let t=new Map;for(let n of e.children)!n.isMesh||n.isInstancedMesh||n.dyn||n.noShadow||n.children.length||n.renderOrder||!n.material.uniforms||!n.material.uniforms.uKind||n.geometry.isInstancedBufferGeometry||(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n));for(let[n,s]of t){if(s.length<2)continue;let r=s.map(l=>{l.updateMatrix();let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let u of Object.keys(c.attributes))["position","normal","uv","aO"].includes(u)||c.deleteAttribute(u);return c.attributes.uv||c.setAttribute("uv",new Xe(new Float32Array(c.attributes.position.count*2),2)),c.applyMatrix4(l.matrix),c}),o=Ld(r,!1);if(!o)continue;let a=new Yt(o,n);s.forEach(l=>e.remove(l)),e.add(a)}}}var O_={desk:{p:[-.35,1.22,5.05],l:[-.86,1.62,-.45],f:40,sx:0,ss:1},end:{p:[-1.16,1.36,5.25],l:[-1.4,1.6,-.45],f:41,sx:0,ss:1},mob:{p:[-.42,1.4,4.8],l:[-.36,1.2,-.45],f:52,sx:-.4,ss:.8}},hu={desk:[-1.72,0,.2,1,.62,-1],tab:[-.86,0,.6,.7,.42,-1],mob:[.31,0,.56,.66,-.42,1],end:[.72,.74,-.66,1,-.34,1],mobend:[.5,.8,-.66,.9,-.2,1],card:[.8,0,.56,.88,-.42,1]},Bd=(i,e,t)=>hu[e==="end"?i==="mob"?"mobend":"end":i==="desk"&&t<1.55?"tab":i],uu=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bn=(i,e,t)=>(t=uu((t-i)/(e-i)),t*t*(3-2*t));function du(i,e,t){let n=i<.95?"mob":t==="end"?"end":"desk",s=O_[n],r=s.p.slice(),o=s.l.slice();if(n==="desk"&&i<1.55){let l=uu((1.55-i)/.6);o[0]+=l*.52,r[0]+=l*.18}if(n==="end"&&i<1.62){let l=uu((1.62-i)/.6);o[0]+=l*.62,r[0]+=l*.3,o[2]-=0,r[2]+=l*1.15,r[1]+=l*.1}let a=.16*(1-bn(0,7,e));return r[2]+=a*1.6,r[1]+=a*.12,{kind:n,as:i,p:r,l:o,f:s.f,sx:s.sx,ss:s.ss}}var B_=ui.lerp,ms=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Yi=(i,e,t)=>(t=ms((t-i)/(e-i)),t*t*(3-2*t)),zd=i=>{i=ms(i);let e=1.9;return 1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2)},Et=(i,e)=>i+(e-i)*Math.random(),oo=[],Mt={hit:-99,open:0,was:0,t:0,dt:0,flash:new Qe(0,0,0),st:{},kind:"desk",d:0},ir=new Pn,gs={tD:{value:null},o:{value:new me(1,1)},g:{value:new At(2,2,3,3)}},fu="uniform vec4 g;float hid(){vec2 S=gl_FragCoord.xy/o*2.-1.,E=smoothstep(vec2(0),vec2(.05,.03),min(S-g.xy,g.zw-S));return 1.-.97*E.x*E.y;}",wl="float eye(vec2 q){float n=textureLod(tD,q,0.).r*2.-1.;return 720./(900.4-n*899.6);}",Tl={glslVersion:En,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wi,blendEquation:Nn,blendSrc:Zs,blendDst:us},tr=240,kt={p:new Float32Array(tr*3),c:new Float32Array(tr*4),s:new Float32Array(tr*2),v:Array.from({length:tr},()=>({l:0,m:1,x:0,y:0,z:0,g:0,k:0,a:1})),i:0};function nr(i,e,t,n,s,{g:r=0,drag:o=0,add:a=0,a:l=1}={}){let c=kt.i=(kt.i+1)%tr,u=kt.v[c];Object.assign(u,{l:t,m:t,x:e[0],y:e[1],z:e[2],g:r,k:o,a:l}),kt.p.set(i,c*3),kt.c.set([s[0],s[1],s[2],l],c*4),kt.s.set([n,a],c*2)}function z_(i){let e=0;for(let t=0;t<tr;t++){let n=kt.v[t];if(n.l<=0){kt.c[t*4+3]=0;continue}e=1,n.l-=i;let s=Math.exp(-n.k*i);n.x*=s,n.y=n.y*s-n.g*i,n.z*=s,kt.p[t*3]+=n.x*i,kt.p[t*3+1]+=n.y*i,kt.p[t*3+2]+=n.z*i;let r=1-ms(n.l/n.m);kt.c[t*4+3]=n.a*(1-r*r)}if(!(!e&&!kt.on)){kt.on=e,kt.o.visible=!0;for(let t of["position","c","s"])kt.o.geometry.attributes[t].needsUpdate=!0}}{let i=new _t;i.setAttribute("position",new $t(kt.p,3)),i.setAttribute("c",new $t(kt.c,4)),i.setAttribute("s",new $t(kt.s,2)),kt.o=new wi(i,new Vt({...Tl,uniforms:gs,vertexShader:"in vec4 c;in vec2 s;uniform vec2 o;out vec4 k;out float z,ad;void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;z=-v.z;k=c;ad=s.y;if(c.a<=0.)gl_Position=vec4(2,2,2,1);gl_PointSize=max(1.5,s.x*o.y*projectionMatrix[1][1]/max(z,.3));}",fragmentShader:`precision highp float;precision highp sampler2D;in vec4 k;in float z,ad;out vec4 r;uniform sampler2D tD;uniform vec2 o;${wl}${fu}void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);if(d>1.||eye(gl_FragCoord.xy/o)<z-.12)discard;float a=mix(smoothstep(1.,.55,d),exp(-d*d*6.)+.25*(1.-d),ad)*k.a*(z>18.?hid():1.);r=vec4(k.rgb*a,a*(1.-ad));}`})),kt.o.frustumCulled=!1,ir.add(kt.o)}var Zi=6,Pt={A:Array.from({length:Zi},()=>new At(0,0,0,-99)),C:Array.from({length:Zi},()=>new At(1,1,1,1)),n:0,next:0,said:Array(Zi).fill(1),i:0},ro=[[1,.66,.16],[1,.2,.42],[.22,1,.45],[.58,.36,1],[1,.27,.14],[.24,.72,1]];{let t=[],n=[],s=[];for(let o=0;o<Zi;o++)for(let a=0;a<96;a++){let l=1-2*(a+.5)/96,c=a*2.39996,u=Math.sqrt(1-l*l),h=Math.random();for(let d=0;d<8;d++)t.push(0,0,0),n.push(Math.cos(c)*u,l,Math.sin(c)*u),s.push(o,d,h,a/96)}let r=new _t;r.setAttribute("position",new Xe(t,3)),r.setAttribute("dir",new Xe(n,3)),r.setAttribute("q",new Xe(s,4)),Pt.o=new wi(r,new Vt({...Tl,uniforms:{...gs,uTime:Oe.uTime,A:{value:Pt.A},C:{value:Pt.C}},vertexShader:`in vec3 dir;in vec4 q;uniform float uTime;uniform vec2 o;uniform vec4 A[${Zi}],C[${Zi}];out vec4 k;out float big;void main(){big=0.;int b=int(q.x+.5);vec4 a=A[b],c=C[b];float t=uTime-a.w-q.y*.017,sc=abs(c.w),al=0.;bool willow=c.w<0.;vec3 p=a.xyz,col=vec3(1.,.80,.46);
   if(t>0.&&t<.85){float u=1.-t/.85;p.y-=sc*2.6*u*u;p.x+=sin(t*19.)*.03;al=q.w<.02?.9-.2*q.y:0.;}
   else if(t>=.85){float e=t-.85,L=willow?2.5:1.75;p+=dir*sc*(1.-exp(-3.4*e))*(.80+.20*q.z);p.y-=sc*(willow?.30:.17)*e*e;al=(1.-smoothstep(L*.42,L*(.72+.28*q.z),e))*(1.-.11*q.y);if(e>.7)al*=.45+.55*sin(e*38.+q.z*99.);col=mix(vec3(1.,.97,.90),c.rgb,smoothstep(.0,.20,e));}
   vec4 v=viewMatrix*vec4(p,1.);gl_Position=al>0.?projectionMatrix*v:vec4(2,2,2,1);k=vec4(col,max(al,0.));float sz=sc*.060*(1.-.07*q.y);if(q.w<.003&&q.y<.5&&t>.85){float e=t-.85;big=1.;sz=sc*2.3;k=vec4(mix(vec3(1.,.9,.8),c.rgb,smoothstep(0.,.15,e)),.42*exp(-e*2.7)*smoothstep(0.,.03,e));gl_Position=projectionMatrix*viewMatrix*vec4(a.xyz,1.);}gl_PointSize=max(2.,sz*o.y*projectionMatrix[1][1]/max(-v.z,1.));}`,fragmentShader:`precision highp float;precision highp sampler2D;in vec4 k;in float big;out vec4 r;uniform sampler2D tD;uniform vec2 o;${wl}${fu}void main(){float d=length(gl_PointCoord*2.-1.);if(d>1.||eye(gl_FragCoord.xy/o)<18.)discard;vec3 c=big>.5?k.rgb*exp(-d*d*5.)*(1.-d):mix(k.rgb,vec3(1),smoothstep(.30,.0,d)*.35)*(smoothstep(.55,.05,d)*1.15+exp(-d*d*4.)*.30*(1.-d));r=vec4(c*k.a*hid(),0.);}`})),Pt.o.frustumCulled=!1,Pt.o.visible=!1,ir.add(Pt.o)}var Vd=(i,e,t,n)=>new D(e,t,.5).unproject(i).sub(i.position).normalize().multiplyScalar(n).add(i.position),kd={desk:[[-.86,0,.5,.86],[-.5,-.05,.62,.9]],end:[[-.8,0,.56,.88],[.62,.95,.4,.66]],mob:[[.2,.8,.36,.5],[-.8,.8,.84,.95]],mob0:[[-.75,.75,.64,.88]]};function Gd(i,e){let t=Mt.kind==="mob"?Mt.d<.8?"mob0":"mob":Mt.kind,n=kd[t][Math.random()<.68?0:kd[t].length-1],s=Pt.i=(Pt.i+1)%Zi,r=Vd(i,Et(n[0],n[1]),Et(n[2],n[3]),28),o=ro[Math.random()*ro.length|0],a=Math.random()<.22;Pt.A[s].set(r.x,r.y,r.z,e+20),Pt.C[s].set(...a?ro[0]:o,(Mt.kind==="mob"?Et(2.1,3.3):Et(2.8,4.3))*(a?-1:1)),Pt.said[s]=0}var Qt={on:0,t0:0,seen:{}},tn=null,k_=new D(-1.9,.95,.5);function G_(i){let e=new Map;for(let t of[...i.children])t.isMesh&&(e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t));for(let[t,n]of e){if(n.length<2)continue;let s=[],r=[];for(let l of n){l.updateMatrix();let c=(l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone()).applyMatrix4(l.matrix);s.push(c.attributes.position.array),r.push(c.attributes.normal.array),i.remove(l),l.geometry.dispose()}let o=l=>{let c=new Float32Array(l.reduce((h,d)=>h+d.length,0)),u=0;for(let h of l)c.set(h,u),u+=h.length;return new $t(c,3)},a=new _t;a.setAttribute("position",o(s)),a.setAttribute("normal",o(r)),i.add(new Yt(a,t))}}function V_(){let i=new Pn,e=new Ci(-3.05,2.95,1.86,-.26,-10,10);e.position.set(0,-.1,1),e.lookAt(0,0,0),e.updateMatrixWorld();let t=(x,m=0)=>new Vt({glslVersion:En,side:Dt,uniforms:{c:{value:new Qe().setStyle(x,Mi)},e:{value:m},l:{value:k_}},vertexShader:"out vec3 N,W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;N=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision highp float;in vec3 N,W;out vec4 o;uniform vec3 c,l;uniform float e;float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;float k=dot(n,normalize(vec3(-.30,.80,.52)))*.5+.5;k=smoothstep(.34,.86,k+(h(W*26.)-.5)*.10);vec3 q=mix(c*vec3(.34,.30,.60)+vec3(.02,.01,.05),c*vec3(1.04,.98,1.10),k);float w=max(0.,1.-distance(W,l)*.52);q+=c*vec3(1.25,.62,.20)*w*w*(.55+.45*dot(n,normalize(l-W)));q+=vec3(.42,.34,.78)*pow(1.-abs(n.z),3.)*.32;o=vec4(mix(q,c*1.35,e),1.);}"}),n={fur:t("#c99a63"),dark:t("#6b4428"),red:t("#d22a26"),gold:t("#f4bb3e"),white:t("#f6f1ea"),skin:t("#e9b48c"),wood:t("#a32220"),sack:t("#8a6236"),green:t("#2f9a58"),blk:t("#241a22"),lamp:t("#ffd27a",1),r:t("#ff4a3a",1),g:t("#3fe06c",1),y:t("#ffc648",1)},s=(x,m,g,v,S,y,A=0)=>{let M=k(new Ut(1,22,16),S,x,[0,0,A],y);return M.scale.set(m,g,v),M},r=x=>{let m=new ze;m.position.x=x,i.add(m);let g=new ze;m.add(g),s([0,.78,0],.4,.215,.19,n.fur,g,.04),s([-.03,1,0],.165,.2,.13,n.fur,g),s([.3,.8,0],.17,.17,.14,n.fur,g),k(Ht([[.32,.8,0],[.47,.74,0],[.6,.84,0],[.66,1.02,0],[.7,1.17,0]],S=>.105-.05*S,26,12),n.fur,0,0,g),s([.785,1.19,0],.135,.07,.062,n.fur,g,-.22),s([.875,1.15,0],.062,.05,.052,n.fur,g,-.1),s([.7,1.275,.03],.018,.045,.02,n.dark,g,.4),s([.795,1.222,.055],.014,.016,.012,n.blk,g),s([.7,1.235,0],.07,.035,.055,n.dark,g,.3),k(Ht([[-.38,.84,0],[-.5,.8,0],[-.56,.66,0]],S=>.018-.006*S,10,6),n.fur,0,0,g),s([-.565,.63,0],.022,.05,.022,n.dark,g);{let S=new Ut(1,24,10,0,Math.PI*2,0,1.25);k(S,n.red,[-.03,.8,0],0,g).scale.set(.27,.42,.235),k(new Ft(1,.055,6,40),n.gold,[-.03,.932,0],[Math.PI/2,0,0],g).scale.set(.258,.224,.4)}k(new Ft(.128,.02,8,24),n.red,[.545,.8,0],[0,1.15,.55],g),s([.62,.7,.02],.032,.032,.032,n.gold,g),k(new Ft(.064,.01,6,20),n.red,[.8,1.182,0],[0,1.35,0],g);let v=[[.27,.085],[.25,-.085],[-.24,.085],[-.26,-.085]].map(([S,y],A)=>{let M=new ze;M.position.set(S,.72,y),g.add(M),k(Ht([[0,0,0],[.012,-.16,0],[0,-.31,0]],b=>.072-.034*b,8,8),n.fur,0,0,M);let _=new ze;return _.position.y=-.31,M.add(_),k(Ht([[0,0,0],[0,-.14,0],[.01,-.28,0]],b=>.036-.01*b,8,8),n.fur,0,0,_),s([.025,-.3,0],.048,.026,.036,n.dark,_),[M,_,A]});return{g:m,b:g,legs:v,x}},o=[r(1.78),r(.42)],a=new ze;i.add(a);{let x=new Hs;x.moveTo(-2.62,.98),x.quadraticCurveTo(-2.7,.44,-2.22,.36),x.lineTo(-1.3,.36),x.quadraticCurveTo(-.86,.4,-.86,.86),x.quadraticCurveTo(-.85,.99,-.99,.97),x.quadraticCurveTo(-1.1,.62,-1.42,.62),x.lineTo(-1.98,.64),x.quadraticCurveTo(-2.24,.66,-2.4,1.02),x.quadraticCurveTo(-2.52,1.1,-2.62,.98);let m=new Fr(x,{depth:.42,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:14});m.translate(0,0,-.21),k(m,n.wood,0,0,a);for(let g of[-.2,.2]){k(Ht([[-2.62,.2,g],[-2.2,.115,g],[-1.4,.115,g],[-.92,.13,g],[-.7,.28,g],[-.8,.42,g],[-.9,.36,g]],()=>.024,40,8),n.gold,0,0,a);for(let v of[-2.15,-1.32])k(Ht([[v,.12,g],[v+.03,.4,g]],()=>.018,4,6),n.gold,0,0,a)}k(Ht([[-2.6,.99,.245],[-2.64,.56,.245],[-2.2,.4,.245],[-1.32,.4,.245],[-.93,.48,.245],[-.88,.92,.245]],()=>.017,40,6),n.gold,0,0,a)}s([-2.2,.98,-.02],.3,.34,.24,n.sack,a),s([-2.16,1.31,0],.09,.07,.08,n.sack,a),k(new yt(.17,.17,.17,1,.02),n.green,[-1.93,1.17,-.06],[0,.4,.3],a),k(new yt(.15,.13,.15,1,.02),n.gold,[-2.34,1.3,.05],[0,.2,-.4],a);let l=new ze;l.position.set(-1.52,.6,.02),a.add(l),s([0,.24,0],.215,.275,.2,n.red,l),s([.015,.13,0],.222,.05,.206,n.blk,l),s([.215,.13,.02],.022,.042,.05,n.gold,l),s([.02,.6,0],.125,.13,.12,n.skin,l),s([.075,.525,0],.125,.135,.118,n.white,l),s([.15,.605,0],.03,.026,.026,n.skin,l),s([.105,.645,.075],.013,.016,.01,n.blk,l),k(Ht([[0,.68,0],[-.03,.82,0],[-.13,.92,0],[-.26,.88,0]],x=>.128-.095*x,16,12),n.red,0,0,l);let c=k(new Ft(.115,.034,8,24),n.white,[.005,.695,0],[Math.PI/2,.1,0],l);s([-.275,.865,0],.045,.045,.045,n.white,l),k(Ht([[.1,.38,.15],[.26,.27,.17],[.4,.33,.14]],x=>.062-.012*x,12,8),n.red,0,0,l),s([.425,.345,.135],.045,.04,.04,n.blk,l);let u=new ze;u.position.set(-.06,.42,.16),l.add(u),k(Ht([[0,0,0],[-.06,.15,.05],[-.02,.33,.05]],x=>.064-.014*x,12,8),n.red,0,0,u),s([-.015,.375,.05],.045,.05,.04,n.white,u),s([-.8,1.06,.05],.05,.066,.05,n.lamp,a),k(Ht([[-.86,.92,.05],[-.8,1.17,.05]],()=>.01,4,6),n.gold,0,0,a);let h=(x,m,g)=>{let v=[(x[0]+m[0])/2,(x[1]+m[1])/2-g,(x[2]+m[2])/2];k(Ht([x,v,m],()=>.0095,20,5),n.dark,0,0,a);for(let S=1;S<6;S++){let y=S/6,A=1-y,M=[0,1,2].map(_=>A*A*x[_]+2*A*y*(v[_]*2-(x[_]+m[_])/2)+y*y*m[_]);s([M[0],M[1]-.028,M[2]+.01],.027,.036,.027,[n.r,n.g,n.y][S%3],a)}};h([-1.09,.94,.15],[.12,.84,.2],.13),h([.62,.86,.17],[1.5,.84,.2],.1),i.updateMatrixWorld(!0);let d=[];i.traverse(x=>{x.isMesh||d.push(x)}),d.forEach(G_);let f=new rn(960,338,{samples:4,depthBuffer:!0}),p=new Yt(new Gt(1,1),new Vt({...Tl,uniforms:{...gs,t:{value:f.texture},m:{value:new ft},f:{value:1},uTime:Oe.uTime},vertexShader:"out vec2 u;uniform mat4 m;void main(){u=uv;gl_Position=m*vec4(position,1.);}",fragmentShader:`precision highp float;precision highp sampler2D;in vec2 u;out vec4 r;uniform sampler2D tD,t;uniform vec2 o;uniform float f,uTime;${wl}${fu}void main(){if(eye(gl_FragCoord.xy/o)<18.)discard;vec2 q=(u-.5)*1.3+.5,w=vec2(sin(q.y*61.+q.x*23.),sin(q.x*83.-q.y*31.))*.0011;vec4 c=vec4(0);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)c=texture(t,q+w);c.rgb=mix(c.rgb,c.a*vec3(.30,.18,.46),.10);vec2 G=(q-vec2(.285,.52))*vec2(2.84,1.);float e=smoothstep(.5,.30,max(abs(u.x-.5),abs(u.y-.5)));c.rgb+=vec3(1.,.60,.22)*exp(-dot(G,G)*7.)*.34*e*(1.-c.a*.7);r=c*f*hid();}`}));p.frustumCulled=!1,p.visible=!1,ir.add(p),tn={s:i,cm:e,rt:f,q:p,C:o,sa:l,wv:u}}function H_(i,e,t,n){let s=Mt.st,r=Mt.kind==="mob";if(!Qt.on){let A=s.place==="end"?"end":"hero",M=s.sleigh;M||!s.still&&!Qt.seen[A]&&(s.dawn||0)<.05&&(A==="end"?t>=.95:Mt.d<1.1)?(Qt.wait??(Qt.wait=n),(M||n-Qt.wait>(A==="end"?2.2:3.2))&&(Qt.on=1,Qt.t0=n,Qt.seen[A]=1,Qt.wait=null,s.sleigh=0,oo.push("sleigh"))):Qt.wait=null}if(!Qt.on||!tn){tn&&(tn.q.visible=!1);return}let o=r?8.5:10.5,a=(n-Qt.t0)/o;if(a>=1||s.still){a>=1&&(Qt.on=0),tn.q.visible=!1,Qt.x=null;return}let l=r?.8:ms(.42*1.8/t,.3,.52),c=l*t/2.84,u=A=>r?.745+.035*Math.sin(A*5.2):s.place==="end"?.6+.12*Math.sin(A*3.6+.4):.6+.13*Math.sin(A*4.2+.1),h=A=>B_(-1.2-l*.5,1.2+l*.5,A),d=h(a),f=u(a)+.008*Math.sin(n*5),p=(Qt.x=d,Qt.y=f),x=(u(a+.01)-u(a-.01))/((h(a+.01)-h(a-.01))*t),m=Math.atan(x)*.9,g=Math.cos(m),v=Math.sin(m),S=l*1.3,y=c*1.3;if(tn.C.forEach((A,M)=>{let _=n*8.2+M*1.9;A.b.position.y=.035*Math.sin(_),A.b.rotation.z=.055*Math.sin(_+.8);for(let[b,R,E]of A.legs){let P=_+(E<2?0:2.6)+E%2*.55;b.rotation.z=.62*Math.sin(P)+(E<2?.18:-.1),R.rotation.z=E<2?-.55-.55*Math.cos(P):.5+.5*Math.cos(P+.5),E<2&&(R.rotation.z*=1)}}),tn.wv.rotation.z=.25*Math.sin(n*7),tn.sa.position.y=.6+.012*Math.sin(n*8.2),i.setRenderTarget(tn.rt),i.setClearColor(0,0),i.clear(),i.render(tn.s,tn.cm),tn.q.material.uniforms.m.value.set(S*g,-y*v/t*1,0,d,S*v*t,y*g,0,f,0,0,0,0,0,0,0,1),tn.q.visible=!0,Mt.dt>0)for(let A=0;A<2;A++){let M=Vd(e,d+(-.4*l+Et(-.05,.03)*l)*g,f-.12*c+Et(-.25,.2)*c+-.4*l*v*t,30),_=Math.random();nr([M.x,M.y,M.z],[Et(-.5,.1),Et(-.35,.1),0],Et(.9,2.2),Et(.05,.13)*(r?1.15:1),_<.6?[1,.8,.42]:_<.85?[1,.95,.86]:[.8,.7,1],{add:1,g:.18,drag:.5,a:.95})}}function Hd(i,e,t,n,s,r){{let a=n.gift=new ze;a.position.set(-.775,.952,.125),a.rotation.y=.3,e.add(a);let l=Ne({c:"#1f7d4c",c2:"#0f4a30",wear:.05,scale:4,id:.27}),c=Ne({c:"#ffc23a",kind:8,c2:"#e08f1c",gloss:.35,scale:5,id:.66}),u=n.box=new ze;a.add(u),k(new yt(.168,.132,.168,2,.008),l,[0,.066,0],0,u),k(new yt(.04,.134,.173,1,.004),c,[0,.066,0],0,u),k(new yt(.173,.134,.04,1,.004),c,[0,.066,0],0,u);let h=n.glow=k(new Gt(.15,.15),Ne({c:"#ffd98a",kind:4,em:3.2,id:0}),[0,.1345,0],[-Math.PI/2,0,0],u);h.dyn=1,h.noShadow=1;let d=n.lid=new ze;d.position.set(0,.132,-.092),u.add(d),k(new yt(.188,.044,.188,2,.008),l,[0,.018,.092],0,d),k(new yt(.042,.046,.193,1,.004),c,[0,.018,.092],0,d),k(new yt(.193,.046,.042,1,.004),c,[0,.018,.092],0,d);for(let f of[-1,1])k(new Ft(.034,.0125,10,26),c,[f*.038,.064,.092],[0,.35*f,f*.62],d).scale.set(1.25,.8,1),k(Ht([[0,.05,.092],[f*.03,.052,.125],[f*.05,.042,.165]],x=>.01+.002*x,8,6),c,0,0,d);k(new Ut(.0175,14,10),c,[0,.058,.092],0,d)}n.face=new ze,t.head.add(n.face);let o=k(s(.08,9),r.s3,[0,0,0],0,n.face);o.scale.set(1.25,1.12,.42),o.dyn=1,n.face.visible=!1,V_()}var Wd=()=>Qt.on&&Qt.x!=null?[Qt.x,Qt.y]:null,Vn={B:null,m:Array.from({length:3},()=>new ft),k:{value:0}};function Xd(i){Vn.B=i;let e=[],t=[];i.forEach((r,o)=>{let a=[54,40,34][o];for(let l=0;l<a;l++){let c=1-2*(l+.5)/a,u=Math.sqrt(1-c*c),h=l*2.39996+o;e.push(Math.cos(h)*u*r.r*1.035,c*r.r*1.035,Math.sin(h)*u*r.r*1.035),t.push(o,Math.random(),Math.random())}});let n=new _t;n.setAttribute("position",new Xe(e,3)),n.setAttribute("q",new Xe(t,3));let s=Vn.o=new wi(n,new Vt({...Tl,uniforms:{...gs,uTime:Oe.uTime,m:{value:Vn.m},f:Vn.k},vertexShader:"in vec3 q;uniform mat4 m[3];uniform float uTime,f;uniform vec2 o;out float a,z;void main(){int i=int(q.x+.5);vec4 w=m[i]*vec4(position,1.),v=viewMatrix*w;vec3 n=normalize(w.xyz-(m[i]*vec4(0,0,0,1)).xyz);float c=dot(n,normalize(cameraPosition-w.xyz)),s=max(0.,sin(uTime*(.8+1.9*q.y)+q.z*50.));a=pow(s,14.)*smoothstep(.12,.4,c)*f;z=-v.z;gl_Position=a>.01?projectionMatrix*v:vec4(2,2,2,1);gl_PointSize=max(5.,(.030+.030*q.y)*o.y*projectionMatrix[1][1]/max(z,.3));}",fragmentShader:`precision highp float;precision highp sampler2D;in float a,z;out vec4 r;uniform sampler2D tD;uniform vec2 o;${wl}void main(){vec2 p=abs(gl_PointCoord*2.-1.);if(eye(gl_FragCoord.xy/o)<z-.10)discard;float d=length(p),s=exp(-d*d*34.)*1.3+max(0.,1.-d)*(exp(-p.x*22.)+exp(-p.y*22.))*.55*(1.-d);r=vec4(vec3(.93,.96,1.)*min(1.,s)*a,0.);}`}));s.frustumCulled=!1,ir.add(s)}var qd=i=>{Mt.hit=i,oo.push("robot")};function Yd(i,e,t,n,s,r){Mt.dt=ms(e-Mt.t,0,.05),Mt.t=e,Mt.st=t,Mt.kind=n.kind,Mt.d=i,z_(Mt.dt);{let o=zd((i-5.35)/.42),a=r.gift;a.visible=o>.01,Mt.open+=((t.gift?1:0)-Mt.open)*(1-Math.exp(-Mt.dt*(t.gift?9:5)));let l=Mt.open,c=(e+1.2)%5.2,u=l<.1&&i>5.9?Math.max(0,1-Math.abs(c-.32)/.32):0;if(a.scale.setScalar(Math.max(.01,o)),r.box.position.y=.03*u,r.box.rotation.z=.1*u*Math.sin(e*30),r.lid.rotation.x=-1.95*zd(l)*(l>.02?1:0),r.lid.position.y=.132+.02*Math.sin(Math.PI*ms(l)),r.glow.visible=l>.05,t.gift&&!Mt.was&&o>.5){r.gift.updateMatrixWorld(!0);let h=Ue(0,.16,0).applyMatrix4(r.gift.matrixWorld);for(let d=0;d<78;d++){let f=Et(0,6.28),p=Math.pow(Math.random(),.6)*.62,x=ro[d%ro.length];nr([h.x,h.y,h.z],[Math.cos(f)*p,Et(1,2.5),Math.sin(f)*p+.25],Et(.9,1.9),Et(.007,.016),d%3?x:[1,.86,.5],{g:2.6,drag:1.1,add:d%3?0:1})}}Mt.was=t.gift?1:0}{let o=e-Mt.hit,a=o>=0&&o<3.2,l=r.hat,c=s.head;if(l.position.set(0,.212,-.012),l.rotation.set(-.1,0,.07),r.face.visible=!1,a){let u=Yi(.32,.55,o)*Math.exp(-Math.max(0,o-.55)*1.9);c.rotation.x-=.42*Math.exp(-o*5.5)*Yi(0,.05,o),c.rotation.y+=.46*Math.sin((o-.32)*17)*u,c.rotation.z+=.1*Math.sin((o-.32)*17+1)*u,o<.62&&s.setLids(.86*(1-Yi(.45,.62,o)),.55),s.updateMatrixWorld(!0);let h=1-Yi(.5,1.5,o);if(r.face.visible=h>.03,r.face.position.set(0,.015-.05*Yi(.3,1.4,o),.178),r.face.scale.setScalar(Math.max(.02,h)*(1+.25*Math.exp(-o*14))),o<.05&&!Mt.puff){Mt.puff=1;let f=Ue(0,.02,.24).applyMatrix4(c.matrixWorld);for(let p=0;p<46;p++){let x=Et(0,6.28),m=Et(.25,1.25);nr([f.x,f.y,f.z],[Math.cos(x)*m,Math.sin(x)*m+.25,Et(.1,.8)],Et(.5,1.1),Et(.01,.026),[.93,.95,1],{g:2.4,drag:1.6})}}if(o>.36&&o<1.25&&Math.random()<Mt.dt*46){let f=Ue(Et(-.1,.1),Et(-.06,.08),.2).applyMatrix4(c.matrixWorld),p=Math.sign(Math.cos((o-.32)*17));nr([f.x,f.y,f.z],[p*Et(.5,1.2),Et(0,.7),Et(.1,.5)],Et(.4,.8),Et(.007,.017),[.93,.95,1],{g:2.6,drag:1})}let d=ms(o/1.95);if(d<1){let f=Ue(0,.212,-.012).applyMatrix4(c.matrixWorld),p=f.add(Ue(.2*Math.sin(Math.PI*d),.4*4*d*(1-d),.3*Math.sin(Math.PI*d)));l.position.copy(c.worldToLocal(p)),l.rotation.set(-.1-.35*Math.sin(Math.PI*d),0,.07-6.283*Yi(0,1,d))}else{let f=o-1.95;l.position.y-=.03*Math.exp(-f*7)*Math.cos(f*22),l.rotation.z+=.16*Math.exp(-f*4)*Math.cos(f*15)}}else Mt.puff=0}{let o=Mt.flash.setRGB(0,0,0);if(Pt.n)for(let a=0;a<Zi;a++){let l=e+20-Pt.A[a].w-.85;if(l>0&&l<1.6){let c=Math.exp(-l*3.4)*.085,u=Pt.C[a];o.r+=u.x*c,o.g+=u.y*c,o.b+=u.z*c,Pt.said[a]||(Pt.said[a]=1,oo.push("boom"))}}Oe.uSkyA.value.add(o)}}function Zd(i,e,t,n,s){let r=Mt.st,o=Mt.t;if(tn){let a=gs.g.value;if(s&&s.visible){let l=s.position,c=s.scale.x,u=Ue(l.x-1.22*c,l.y-.23*c,l.z).project(e),h=Ue(l.x+1.22*c,l.y+.23*c,l.z).project(e);a.set(u.x,u.y,h.x,h.y)}else a.set(2,2,3,3)}gs.tD.value=t.depthTexture,i.getDrawingBufferSize(gs.o.value),H_(i,e,n,o),Pt.n=r.ny&&!r.still&&(r.dawn||0)<.25?r.ny:0,Pt.n&&o>Pt.next&&(Gd(e,o),Pt.n>1&&Math.random()<.5&&Gd(e,o+Et(.05,.3)),Pt.next=o+(Pt.n>1?Et(.28,.7):Et(1.1,2.9)*(Mt.d<1.5?1.5:1))),Pt.o.visible=!r.still&&(r.dawn||0)<.6&&Pt.A.some(a=>o+20-a.w<4&&o+20-a.w>-1),kt.o.visible=!!kt.on&&!r.still,Vn.B&&(Vn.B.forEach((a,l)=>Vn.m[l].copy(a.b.matrixWorld)),Vn.o.visible=Vn.B[0].g.parent.visible&&Vn.B[0].g.visible,Vn.k.value=(1-Yi(.35,.8,r.dawn||0))*(.55+.45*Yi(4,7,Mt.d))),!(!Pt.o.visible&&!kt.o.visible&&!tn.q.visible&&!Vn.o.visible)&&(i.setRenderTarget(null),i.render(ir,e))}async function Jd(i,e,t){t.gift.visible=t.glow.visible=t.face.visible=!0;let n=[Pt.o.visible,tn.q.visible];Pt.o.visible=tn.q.visible=!0,await i.compileAsync(ir,e),await i.compileAsync(tn.s,tn.cm),[Pt.o.visible,tn.q.visible]=n}var lo=oo,je=ui.lerp,wn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),St=(i,e,t)=>(t=wn((t-i)/(e-i)),t*t*(3-2*t)),Ji=i=>{i=wn(i);let e=1.7;return 1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2)},pu=(i,e=0)=>Math.sin(i*1+e)*.5+Math.sin(i*2.3+e*1.7+1.3)*.3+Math.sin(i*5.1+e*.6+.4)*.2,bt={};function ao(i,e,t=0){let n=new Ut(i,t?84:44,t?56:30);n.rotateY(Math.PI/2);let s=n.attributes.position,r=new D;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);let a=r.clone().normalize(),l=1+.03*Math.sin(a.x*4.1+e)*Math.cos(a.y*3.7+e*2)+.018*Math.sin(a.z*7.3+a.x*5+e)+.01*Math.sin(a.y*13+a.z*11+e*3)+(t?.016*Math.sin(a.x*21+e)*Math.sin(a.y*19+e*2)*Math.sin(a.z*23):0);r.multiplyScalar(l),s.setXYZ(o,r.x,r.y,r.z)}return n.computeVertexNormals(),n}function X_(i,e,t,n,s){let r=new ki(1,0),o=r.attributes.position,a=r.attributes.normal,l=new D;for(let x=0;x<o.count;x++)l.fromBufferAttribute(o,x).normalize().multiplyScalar(.5).add(Ue(0,.55,0)).normalize(),a.setXYZ(x,l.x,l.y,l.z);let c=o.clone();for(let x=0;x<c.array.length;x++)c.array[x]*=.02;r.setAttribute("aO",c);let u=new Bi(r,n,t),h=new hn,d=Ue(0,1,0),f=e*7919|0,p=()=>(f=(f*16807+11)%2147483647,f/2147483647);for(let x=0;x<t;x++){let m=1-2*(x+.5)/t,g=Math.sqrt(1-m*m),v=x*2.39996+p()*.7,S=Ue(Math.cos(v)*g,m+(p()-.5)*.08,Math.sin(v)*g).normalize(),y=i*(.04+.085*Math.pow(p(),2.2));h.position.copy(S).multiplyScalar(i*1.004-y*.18),h.quaternion.setFromUnitVectors(d,S),h.rotateY(p()*6.28),h.scale.set(y*(1+p()*.7),y*.72,y),h.updateMatrix(),u.setMatrixAt(x,h.matrix)}return u.frustumCulled=!1,s.add(u),u}function Al(i,e,t,n,s,r=0,o=150){let l=[],c=[],u=[];for(let d=0;d<=o;d++){let f=d/o,p=je(i,e,f),x=Math.sqrt(wn(Math.min(f,1-f)*o/7)),m=t*(.8+.42*pu(p*6.1,r))*x,g=(n*.35+n*1.1*Math.pow(wn(.5+.62*pu(p*10.7,r+2)),2.2))*x,v=s*(.85+.25*pu(p*7,r+4))*x;for(let S=0;S<=14;S++){let y=S/14*6.2832,A=Math.sin(y);l.push(p,A>0?A*m:A*g,Math.cos(y)*v*(A<0?1+A*.45:1)),c.push(f,S/14)}}for(let d=0;d<o;d++)for(let f=0;f<14;f++){let p=d*15+f,x=p+14+1;u.push(p,x,p+1,x,x+1,p+1)}let h=new _t;return h.setAttribute("position",new Xe(l,3)),h.setAttribute("uv",new Xe(c,2)),h.setIndex(u),h.computeVertexNormals(),h}var $d=()=>{let i=new ze,e=bt.twig;k(Ht([[0,0,0],[.12,.02,.01],[.25,.012,.02],[.37,.045,.02]],t=>.0125-.005*t,22,8),e,0,0,i);for(let[t,n]of[[[.3,.026,.02],[.37,.115,.03]],[[.335,.034,.02],[.43,.085,.045]],[[.34,.036,.02],[.435,.01,.03]]])k(Ht([t,[(t[0]+n[0])/2,(t[1]+n[1])/2+.008,(t[2]+n[2])/2],n],s=>.0075-.0035*s,8,6),e,0,0,i);return i};function q_(){let i=new ze,e=s=>.034+.013*s/.125,t=.09;k(ln([[0,.009],[e(.009)-.004,.009],[e(t)-.004,t]],28),Ne({c:"#c8743a",kind:8,c2:"#b9743a",gloss:.35,id:.61,scale:4}),0,0,i),k(new In(e(t)-.0042,28),Ne({c:"#d99a5a",kind:8,c2:"#c98c50",gloss:.3,id:.64,scale:9}),[0,t+4e-4,0],[-Math.PI/2,0,0],i);let n=k(ln([[0,.006],[.03,.006],[.034,0],[.036,.01],[e(.125),.125],[e(.125)-.003,.125],[.032,.012]],36),Ne({def:{GLASS:1,TRANSP:1},transp:1,id:0,side:Dt}),0,0,i);return n.renderOrder=5,k(new Ft(e(.125)-.001,.0026,6,36),Ne({c:"#eef2e2",c2:"#fff",gloss:.5,id:0}),[0,.125,0],[Math.PI/2,0,0],i),i}var X={};function Qd(i,e,t,n){let s=(h,d=.15)=>Ne({c:"#d3def8",c2:"#b3c2ee",kind:15,em:d,scale:2.2,id:h});bt={s1:s(.83),s2:s(.86),s3:s(.89),eye:Ne({c:"#0d090f",c2:"#171017",gloss:.1,scale:6,id:.97,snk:0}),iris:Ne({c:"#a4541f",kind:8,c2:"#7c3a14",gloss:.4,scale:9,id:.97}),shine:Ne({c:"#ffffff",kind:4,em:1.9,id:0}),blush:Ne({c:"#f3a7b4",c2:"#e58c9e",kind:15,em:.1,scale:3,id:.89}),berry:Ne({c:"#4a1220",c2:"#2c0a14",scale:4,id:.58,snk:0}),tongue:Ne({c:"#e2737c",kind:8,c2:"#c95560",scale:4,id:.57}),cap:Ne({c:"#c23a2a",c2:"#ecdcab",kind:2,id:.71,snk:0,side:Dt}),puff:Ne({c:"#ff9a24",kind:8,c2:"#e56a10",scale:7,id:.48}),lay:s(.8,.12),coal:Ne({c:"#17141a",c2:"#3a3340",wear:.2,gloss:.45,scale:6,id:.97,snk:0}),nose:Ne({c:"#ff7d1f",kind:8,c2:"#e8590c",gloss:.12,scale:6,id:.55}),twig:Ne({c:"#5b4231",c2:"#2c1f1a",kind:1,scale:3,id:.44}),felt:Ne({c:"#b51f1c",c2:"#7c1010",wear:.05,scale:3,id:.31}),fur:Ne({c:"#ece6da",c2:"#b9b3c4",kind:15,em:.03,scale:6,id:.38}),wool:Ne({c:"#b8382a",c2:"#ead9a8",kind:2,id:.73,side:Dt}),wet:Ne({c:"#655d92",c2:"#4c4676",gloss:.8,scale:1.4,id:0})};for(let h in Wt)Wt[h].uniforms.uSnK.value=0;let r=X.A=new ze;i.add(r);let o=X.B=[[.3,.27,1.1],[.215,.66,2.6],[.176,.966,4.2]].map(([h,d,f],p)=>{let x=new ze;r.add(x);let m=k(ao(h,f,1),bt["s"+(p+1)],0,0,x);return m.dyn=1,X_(h,f,[330,230,190][p],bt["s"+(p+1)],m),{g:x,b:m,r:h,y:d}});Xd(X.B);let a=X.F=new ze;r.add(a);let l=(h,d,f=.176)=>[Math.sin(h)*Math.cos(d)*f,Math.sin(d)*f,Math.cos(h)*Math.cos(d)*f];X.coals=[];let c=(h,d,f,p=a)=>{let x=new ki(d,1),m=k(x,bt.coal,h,[f*9,f*5,0],p);m.dyn=m.noShadow=1,X.coals.push({c:m,at:f,p:h})};X.on=l,X.eyes=[-1,1].map(h=>{let d=new ze;a.add(d);let f=new ze;d.add(f);let p=k(new Ut(.0385,28,20),bt.eye,0,0,f);p.scale.set(.9,1.16,.5);let x=k(new Ut(.0245,22,16),bt.iris,[0,-.0165,.0085],0,f);x.scale.set(1,.74,.5);let m=k(new Ut(.0125,14,12),bt.shine,[-.0115,.0165,.0165],0,f);m.scale.z=.45;let g=k(new Ut(.006,12,10),bt.shine,[.0125,-.0055,.019],0,f);g.scale.z=.45;let v=k(Ht([[-.034,-.013,.002],[-.019,.012,.01],[0,.021,.013],[.019,.012,.01],[.034,-.013,.002]],y=>.0085-.0035*Math.abs(y*2-1),24,10),bt.eye,0,0,d),S=k(Ht([[-.024,0,0],[0,.005,.004],[.024,0,0]],y=>.0072-.003*Math.abs(y*2-1),14,8),bt.eye,0,0,d);for(let y of[p,x,m,g,v,S])y.noShadow=1,y.dyn=1;return{g:d,o:f,c:v,b:S,s:h}}),X.cheek=new ze,a.add(X.cheek);for(let h of[-1,1]){let d=k(new Ut(.03,16,12),bt.blush,l(h*.8,-.13,.17),[0,h*.8,0],X.cheek);d.scale.set(1.1,.72,.3),d.noShadow=1}{let h=new ki(.0118,1);h.setAttribute("aO",h.attributes.position.clone());let d=X.mouth=new Bi(h,bt.coal,7);d.frustumCulled=!1,a.add(d);let f=X.open=new ze;a.add(f);let p=k(new Ut(.05,26,16),bt.berry,0,0,f);p.scale.set(1.22,.7,.2);let x=k(new Ut(.027,18,12),bt.tongue,[0,-.02,.0075],0,f);x.scale.set(1.08,.6,.24),p.noShadow=x.noShadow=1}{let h=X.cap=new ze;r.add(h);let d=(p,x)=>{let m=ln(p,64),g=m.attributes.uv,v=p.length;for(let S=0;S<g.count;S++)g.setXY(S,g.getX(S)*6/4.5,x[S%v]);return m};k(d([[.17,0],[.17,.03],[.158,.07],[.128,.103],[.08,.124],[.03,.131],[0,.132]],[0,.1,.2,.3,.4,.5,.6]),bt.cap,0,0,h),k(d([[.171,.004],[.189,-.022],[.203,-.058]],[-.001,-.5,-1]),bt.cap,0,0,h);let f=k(ao(.03,5,1),bt.puff,[0,.148,0],0,h);for(let p=0;p<14;p++){let x=p*2.4,m=1-2*(p+.5)/14,g=Math.sqrt(1-m*m);k(new ki(.0115,0),bt.puff,[Math.cos(x)*g*.027,.148+m*.024,Math.sin(x)*g*.027],[x,m*3,0],h)}}{let h=ln([[0,-.024],[.022,-.024],[.0285,-.02],[.029,0],[.0255,.03],[.0262,.034],[.0205,.075],[.021,.079],[.013,.13],[.005,.172],[0,.176]],20);h.rotateX(Math.PI/2),X.nose=new ze,r.add(X.nose);let d=k(h,bt.nose,0,0,X.nose);d.dyn=1}let u=X.bt=new ze;r.add(u),[[.1,.12],[0,0],[-.11,-.1]].forEach(([h],d)=>c([0,h,Math.sqrt(.215*.215-h*h)+.002],.0175,4.6+d*.1,u)),X.arm=[$d(),$d()],X.arm.forEach(h=>r.add(h));{let h=X.sc=new ze;r.add(h);let d=new Ft(.128,.042,16,72),f=d.attributes.position,p=d.attributes.uv;for(let g=0;g<f.count;g++){let v=f.getX(g),S=f.getY(g),y=f.getZ(g),A=Math.atan2(S,v),M=1+.12*Math.sin(A*4+y*50)+.05*Math.sin(A*9),_=Math.hypot(v,S),b=(_-.128)*M;f.setXYZ(g,Math.cos(A)*(.128+b),Math.sin(A)*(.128+b),y*M*.95),p.setXY(g,p.getX(g)*2.45,Math.abs(p.getY(g)))}d.computeVertexNormals(),k(d,bt.wool,0,[-Math.PI/2+.1,0,0],h).dyn=1;let x=new Gt(.088,.3,5,18);x.translate(0,-.15,0);let m=x.attributes.uv;for(let g=0;g<m.count;g++)m.setXY(g,(1-m.getY(g))*1.35+.03,.5);X.tail=k(x,bt.wool,[.062,-.005,.166],[0,.18,.08],h),X.tail.dyn=1,x.userData.o=x.attributes.position.array.slice()}X.cup=new ze,r.add(X.cup),X.cup.add(q_());{let h=new In(.6,64),d=h.attributes.position;for(let f=1;f<d.count;f++){let p=Math.atan2(d.getY(f),d.getX(f)),x=.84+.13*Math.sin(p*3+.6)+.07*Math.sin(p*5+2);d.setXY(f,d.getX(f)*x,d.getY(f)*x*.8)}X.pud=k(h,bt.wet,[0,.027,.04],[-Math.PI/2,0,0],r),X.pud.dyn=1}X.roof=new ze,n.roof.add(X.roof),k(Al(-1.43,1.43,.085,.095,.095,1.2),bt.lay,[0,2.485,.715],0,X.roof).dyn=1,X.sg=n.sign,X.sign=new ze,n.sign.add(X.sign),k(Al(-1.25,1.25,.05,.03,.04,5.1,120),bt.lay,[0,.24,-.02],0,X.sign).dyn=1,X.top=new ze,e.add(X.top),k(Al(-1.19,1.19,.055,.045,.055,8.3,120),bt.lay,[0,2.595,.24],0,X.top).dyn=1,X.bar=new ze,e.add(X.bar),[[-1.18,-.56,2],[-.4,.03,6],[.12,1.18,9]].forEach(([h,d,f])=>{k(Al(h,d,.026,.05,.034,f,Math.round((d-h)*60)),bt.lay,[0,.95,.322],0,X.bar).dyn=1});{let h=X.hat=new ze;h.position.set(0,.212,-.012),h.rotation.set(-.1,0,.07),t.head.add(h),k(Ht([[0,0,0],[.002,.075,0],[.014,.15,0],[.06,.212,.008],[.128,.222,.02],[.178,.176,.034],[.196,.116,.046]],p=>je(.122,.022,Math.pow(p,.72)),48,22),bt.felt,0,0,h);let d=new Ft(.12,.034,14,64),f=d.attributes.position;for(let p=0;p<f.count;p++){let x=f.getX(p),m=f.getY(p),g=f.getZ(p),v=Math.atan2(m,x),S=Math.hypot(x,m),y=1+.1*Math.sin(v*11)+.08*Math.sin(v*7+g*80);f.setXYZ(p,Math.cos(v)*(.12+(S-.12)*y),Math.sin(v)*(.12+(S-.12)*y),g*y)}d.computeVertexNormals(),k(d,bt.fur,[0,.006,0],[Math.PI/2,0,0],h),k(ao(.044,7),bt.fur,[.198,.09,.05],0,h)}Hd(i,e,t,X,ao,bt),X.sb=new ze,i.add(X.sb),k(ao(.052,3),bt.s3,0,0,X.sb).dyn=1;{let d=new Float32Array(2700),f=new Float32Array(900*4),p=77,x=()=>(p=p*16807%2147483647,p/2147483647);for(let g=0;g<900;g++){let v=g%9===0;d[g*3]=-7+13*x(),d[g*3+1]=x()*6,d[g*3+2]=v?2.2+2.2*x():-8+10.5*x(),f.set([.28+.34*x(),.5+1.1*x(),x()*6.28,v?.01+.01*x():.011+.017*x()],g*4)}let m=new _t;m.setAttribute("position",new $t(d,3)),m.setAttribute("q",new $t(f,4)),X.fm=new Vt({glslVersion:En,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:Oe.uTime,tD:{value:null},o:{value:new me(1,1)},k:{value:1},rf:{value:0},c:{value:new Qe(1,1,1)}},vertexShader:`in vec4 q;uniform float uTime,rf;uniform vec2 o;out float z,a;void main(){vec3 p=position;p.y=mod(p.y-uTime*q.x,6.)-.1;p.x+=.16*sin(uTime*q.y+q.z)+.10*sin(uTime*.37+p.y*1.3);p.x=mod(p.x-uTime*.10+7.,13.)-7.;p.z+=.10*cos(uTime*q.y*.8+q.z);vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;z=-v.z;
    float s=q.w*o.y*projectionMatrix[1][1]/max(z,.3);float in_=step(abs(p.x),1.38)*step(-1.5,p.z)*step(p.z,.66)*step(p.y,2.75)*rf;a=min(1.,s/1.6)*(1.-in_)*smoothstep(14.,6.,z)*mix(1.,.42,smoothstep(3.4,1.4,z))*smoothstep(.0,.15,p.y);gl_PointSize=max(1.6,s*mix(1.,1.9,smoothstep(3.4,1.4,z)));}`,fragmentShader:"precision highp float;precision highp sampler2D;in float z,a;out vec4 r;uniform sampler2D tD;uniform vec2 o;uniform float k;uniform vec3 c;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);if(d>1.)discard;float n=textureLod(tD,gl_FragCoord.xy/o,0.).r*2.-1.,e=720./(900.4-n*899.6);if(e<z-.05)discard;r=vec4(c,smoothstep(1.,mix(.15,.55,step(3.,z)),d)*a*k);}"}),X.fl=new wi(m,X.fm),X.fl.frustumCulled=!1,X.fs=new Pn,X.fs.add(X.fl)}}var Kd=(i,e)=>{i.visible=e>.01,i.scale.setScalar(Math.max(.01,e))};function jd(i,e,t,n,s){var Fe;let r=t.dawn||0,o=t.wave||0,a=t.still?hu.card:Bd(n.kind,t.place,n.as),l=X.A,c=St(.05,.86,r),u=1-c,h=St(5.2,5.8,i);Oe.uSnow.value=je(.34,1,St(0,6.2,i))*(1-.93*St(0,.75,r)),Oe.uTw.value.set(...n.kind==="end"?[.5,.615,.0175]:n.kind==="mob"?[.15,.8,.015]:[-.262,.7,.0175]);let d=(le,te)=>{le.visible=te>.02,le.scale.set(1,Math.max(.02,te),Math.max(.02,Math.sqrt(te)))},f=St(.7,3.2,i)*u,p=.55+.45*St(0,5,i);for(let[le,te]of[[X.roof,2.485],[X.sign,.24],[X.top,2.595],[X.bar,.95]]){let ae=le===X.top?p*u*(1-St(.9,1.5,i)):le===X.bar?p*u:f;d(le,ae);for(let Me of le.children){let q=le.scale;Me.position.y=te/q.y,Me.position.z=(Fe=Me.userData).z??(Fe.z=Me.position.z),Me.position.z=Me.userData.z/q.z}}let x=a[3],m=a[4],g=a[5],v=St(.7,1.75,i),S=wn((i-2)/.62),y=wn((i-3.05)/.62),A=h*u*Math.sin(e*1.25)*.022,M=(1-Math.abs(1-2*S))*0;l.position.set(a[0],a[1],a[2]),l.rotation.set(0,m+(t.on,0),0),l.scale.setScalar(x),l.visible=i>.7;let _=le=>(le>=1,0),b=Math.exp(-Math.max(0,i-2.62)*9)*(i>2.62?1:0)*.1+Math.exp(-Math.max(0,i-3.67)*9)*(i>3.67?1:0)*.07,R=1+.42*Math.sin(Math.PI*Math.min(1,c*1.02))*.55+.25*c,E=(le,te,ae,Me,q=1)=>{let se=X.B[le];se.g.position.set(te,ae,Me),se.g.scale.set(q*R*(1+b*.6),q*Math.max(.03,u)*(1-b),q*R*(1+b*.6)),se.g.visible=q>.02&&c<.985};{let te=(.34+.66*v)*St(.7,.82,i),ae=g*(1-v)*1.75;E(0,ae,.3*te*(u*.9+0)-0*(1-b),0,te),X.B[0].b.rotation.z=-ae/.3*1.35}let P=e-(t.toss??-9),F=(le,te,ae,Me)=>{let q=St(0,1,te),se=g*(1-q)*.85,Q=je(.18,ae*u,q)+Me*4*te*(1-te)*(te<1?1:0);E(le,se+A*ae*le,Q-b*.05*le,0,te>0?je(.55,1,q):0),X.B[le].b.rotation.z=-g*(1-q)*4.2};F(1,S,.66,.42),F(2,y,.966,.46);let L=t.aim==="bot"?3.1:2.5,O=(St(.36,.56,P)*(1-St(L-.5,L,P))+(1-Math.min(1,P))*0)*h*u,z=St(.02,.15,r)*(1-St(.7,.88,c)),J=O*Math.abs(Math.sin(e*11.5)),G=(t.mon||0)*h,j=Wd(),W,K;{let le=Math.floor(e/1.9),te=q=>{let se=Math.sin(q*127.1)*43758.5;return se-Math.floor(se)},ae=St(0,.16,e/1.9-le),Me=(q,se)=>je(te(le-1+se),te(le+se),ae)*2-1;W=.75*Me(0,.31),K=.45*Me(0,.77)}if(O>.02&&t.aim==="bot"){let le=Ue(-.48,1.75,-.45).applyMatrix4(X.A.matrixWorld.clone().invert());W=je(W,wn(le.x*1.5,-1,1),O),K=je(K,-.35,O)}j&&(X.pj=(X.pj||Ue(0,0,0)).set(a[0],a[1]+a[3],a[2]).project(n.cam),W=wn((j[0]-X.pj.x)*1.6,-1,1),K=wn((X.pj.y-j[1])*1.2,-1,.4)),W=je(W,t.mx||0,G),K=je(K,t.my||0,G),W=je(W,.55,z*(1-G)),K=je(K,-.75,z*(1-G));let ge=1-Math.exp(-Math.min(.1,Math.abs(e-(X.tl??e)))*11);if(X.tl=e,X.gx=je(X.gx??W,W,ge),X.gy=je(X.gy??K,K,ge),t.still&&(X.gx=.1,X.gy=0),W=X.gx,K=X.gy,O>.02||z>.02)for(let le of[1,2]){let te=X.B[le].g.position;te.y+=J*.016*le,te.x+=z*.0035*Math.sin(e*41+le)}let ye=X.B[2].g.position,Be=W*.34*h*u,B=(.05*Math.sin(e*.8)+.05+.05*O*Math.sin(e*5.7))*h*u,re=(K*.13+.05*z-.17*O)*h*u;X.F.position.copy(ye),X.F.rotation.set(-.02+re,Be,B),X.F.scale.set(je(1,1.12,c),je(1,.4,c),je(1,1.12,c)),X.F.visible=c<.93,X.B[2].b.rotation.y=Be,y>=1&&(X.B[2].b.rotation.z=B,X.B[2].b.rotation.x=re);{let le=e%3.7,te=O<.3?Math.max(0,1-Math.abs(le-.12)/.1,le<2?1-Math.abs(le-.42)/.09:0):0,ae=St(.35,.65,O);X.eyes.forEach((Me,q)=>{let se=X.on(Me.s*.385+W*.085,.2-K*.06,.171);Me.g.position.set(...se),Me.g.rotation.set(-.12,Me.s*.34+W*.08,0),Kd(Me.g,Ji((i-4-.12*q)/.16)),Me.o.scale.set((1+.1*te)*(1+.1*z)*Math.max(.01,1-ae),Math.max(.07,1-.93*wn(te))*(1+.16*z)*Math.max(.01,1-ae),1);let Q=Math.max(.01,ae);Me.c.scale.set(Q,Q*(1+.1*J),Q),Me.c.position.y=.004*J,Me.b.scale.setScalar(Math.max(.01,z)),Me.b.position.set(Me.s*.002,.062+.004*Math.sin(e*9+q),.004),Me.b.rotation.z=-Me.s*.46})}X.cheek.visible=i>4.05;{let le=X.mouth,te=X.mo||(X.mo=new hn),ae=.96+.1*o;for(let q=0;q<7;q++){let se=(q-3)/3,Q=q/7*6.2832+.45,_e=se*.56*ae,ue=-.5+.31*se*se*ae,$=.345*Math.cos(Q),ce=-.415+(.165+.04*J)*Math.sin(Q),ke=se*.4,Je=-.44-.13*se*se+.03*Math.sin(se*7+e*13)*z,$e=X.on(je(je(_e,ke,z),$,O),je(je(ue,Je,z),ce,O),.177);te.position.set(...$e),te.rotation.set(q*2.1,q,0),te.scale.setScalar(Math.max(.001,Ji((i-4.24-q*.05)/.16))),te.updateMatrix(),le.setMatrixAt(q,te.matrix)}le.instanceMatrix.needsUpdate=!0,le.visible=i>4.2;let Me=X.on(0,-.415,.17);X.open.position.set(...Me),X.open.rotation.set(.415,0,0),X.open.visible=O>.04,X.open.scale.set(Math.max(.01,O),Math.max(.01,O*(.9+.24*J)),1)}if(z>.25&&t.dt>0&&Math.random()<t.dt*7){let le=Ue((Math.random()-.5)*.24,.1+Math.random()*.05,.15).add(ye).applyMatrix4(l.matrixWorld);nr([le.x,le.y,le.z],[0,-.06,.02],1.1,.011*x,[.7,.84,1],{g:.55,a:.9})}for(let{c:le,at:te}of X.coals)Kd(le,Ji((i-te)/.16)*(1-St(.8,.97,c)));X.bt.position.copy(X.B[1].g.position),X.bt.scale.set(1,Math.max(.05,u),R),X.bt.visible=c<.95;{let le=Ji((i-4.44)/.22),te=St(.45,.95,c),ae=Ue(0,.004,.168+.1*(1-wn(le))).applyEuler(X.F.rotation).add(ye);X.nose.visible=le>.01,X.nose.position.set(je(ae.x,-.17,te),Math.max(.05,je(ae.y,.05,te)),je(ae.z,.38,te)),X.nose.rotation.set(je(-.06,.05,te),Be+je(0,-1.95,te),B),X.nose.scale.setScalar(Math.max(.01,Math.min(1.15,le*1.15)*je(1,1.05,te)))}let he=P<.3?St(0,.26,P):P<.46?1-St(.3,.42,P)*1.9:P<.9?-.9*(1-St(.46,.9,P)):0,Re=(.1+.12*Math.sin(e*1.6)+.22*J+.55*z*(1+.2*Math.sin(e*23)))*h+o*(.75+.32*Math.sin(e*5.2))+(1-o)*h*St(6.4,7,i)*St(.55,.75,Math.sin(e*.55))*(.6+.3*Math.sin(e*6)),xe=1-St(.72,.95,c);X.arm.forEach((le,te)=>{let ae=te?1:-1,Me=Ji((i-4.88-.14*te)/.24),q=te?je(.2+Re,-.35,c)+he*1.25:je(je(.12,.42,St(6.3,6.8,i)),-.3,c);le.visible=Me*xe>.01,le.position.set(ae*.155*(1+(1-wn(Me))*.8)*je(1,1.3,c),Math.max(.03,.735*u),.03),le.rotation.set(0,te?-.18:Math.PI+.42,ae*q),le.scale.setScalar(Math.max(.01,Math.min(1,Me)*xe))});{let le=wn((i-6.28)/.4),te=1-Math.pow(1-le,2),ae=le>=1?0:Math.abs(Math.cos(le*4.7))*(1-le)*.55,Me=St(.4,.95,c),q=Ue(-.01,.112,-.034).applyEuler(X.F.rotation).add(ye),se=X.cap;se.visible=le>.01,se.position.set(je(q.x,.34,Me),Math.max(.06,je(q.y+ae+.018*O*J+.022*z,.06,Me)),je(q.z,.14,Me)),se.rotation.set(je(-.27+re,-.05,Me),Be+je(0,.5,Me),je(B+.13+(1-te)*1.6,-.34,Me)),se.scale.setScalar(Math.max(.01,Math.min(1,le*5)))}{let le=wn((i-6.05)/.55),te=Ji(le),ae=St(.3,.95,c);X.sc.visible=le>.01,X.sc.position.set(A*.8+je(0,-.1,ae),Math.max(.034,.838*u+(1-te)*.55),je(0,.16,ae)),X.sc.rotation.set(je(0,0,ae),Be*.4+je(0,.7,ae),B*.5),X.sc.scale.set(je(.8+.2*te,1.12,ae),je(.8+.2*te,.62,ae),je(.8+.2*te,1.12,ae));let Me=X.tail.geometry,q=Me.attributes.position,se=Me.userData.o;for(let Q=0;Q<q.count;Q++){let _e=-se[Q*3+1]/.3,ue=St(.35,1,ae);q.setXYZ(Q,se[Q*3]*(1-.1*_e)+.012*Math.sin(e*1.7-_e*2)*_e*(1-ue)+.03*_e*ue,je(se[Q*3+1],.03,ue),je(.02*Math.sin(_e*4-e*1.8)*_e+.055*Math.sin(_e*2.2),_e*.27,ue))}q.needsUpdate=!0,Me.computeVertexNormals()}{let le=Ji((i-6.55)/.35),te=St(.35,.85,c),ae=X.arm[0],Me=Ue(.385,.055,.03).applyEuler(ae.rotation).add(ae.position);X.cup.visible=le>.01,X.cup.position.set(je(Me.x,-.4,te),je(Me.y-.045,.022,te),je(Me.z+.02,.24,te)),X.cup.rotation.set(0,0,.03*Math.sin(e*1.3)*u),X.cup.scale.setScalar(Math.max(.01,le*1.45))}{let le=St(.12,.95,c);X.pud.visible=le>.01,X.pud.scale.set(Math.max(.01,le)*1.05,Math.max(.01,le)*1.05,1)}if(X.sb.visible=!1,P>0&&P<.95){l.updateMatrixWorld(!0);let le=Ue(.4,.06,.03).applyMatrix4(X.arm[1].matrixWorld);if(X.sb.visible=!0,P<.36)X.sb.position.copy(le),X.sb.scale.setScalar(x*Ji(P/.16)||.01),X.from=le;else{let te=t.aim==="bot",ae=wn((P-.36)/(te?.34:.46)),Me=X.from||le,q=Ue(...n.p),se=Ue(...n.l).sub(q).normalize(),Q=te?s.head.localToWorld(Ue(0,.01,.21)):q.clone().addScaledVector(se,.62);X.sb.position.lerpVectors(Me,Q,te?ae:ae*ae*.55+ae*.45),X.sb.position.y+=(te?.34:.42)*4*ae*(1-ae)*(te?.5:.25),X.sb.scale.setScalar(je(x,te?1.3:1.5,ae)),X.sb.rotation.set(e*9,e*7,0),ae>=1&&(X.sb.visible=!1,X.did||(X.did=1,te?qd(e):lo.push("screen")))}}else X.did=0;Yd(i,e,t,n,s,X),X.fm.uniforms.k.value=(.5+.42*St(0,3,i))*(1-St(.05,.55,r)),X.fm.uniforms.rf.value=i>.9?1:0,X.fm.uniforms.c.value.setRGB(je(.86,1,r),je(.87,.93,r),je(1,.9,r))}function ef(i,e,t,n){Zd(i,e,t,n,X.sg);let s=X.fm.uniforms;s.k.value<.01||(s.tD.value=t.depthTexture,i.getDrawingBufferSize(s.o.value),X.fl.geometry.setDrawRange(0,n<.95?520:900),i.setRenderTarget(null),i.render(X.fs,e))}async function tf(i,e){for(let t of[X.A,X.roof,X.sign,X.top,X.bar,X.sb,X.cup,X.sc,X.nose,X.pud,...X.arm,...X.B.map(n=>n.g)])t.visible=!0;await Jd(i,e,X),await i.compileAsync(X.fs,e)}var nf=(i,e,t)=>Math.min(t,Math.max(e,i)),co=i=>[...i].sort((e,t)=>e-t)[i.length>>1];async function Z_({canvas:i,phone:e,force:t,onfail:n}){let s=sf(i,{shadow:e?1024:2048}),r={lx:0,ly:0,on:0,ping:0,peek:0,px:0,py:0},o={lx:0,ly:0,on:0,peek:0,px:0,py:0},a=e?35e4:55e4,l=e?15e5:28e5,c=e?27e5:37e5,u=l,h=l,d=l,f=0,p=0,x=1,m=1,g=!1,v=0,S=0,y="rest",A=0,M=0,_=0,b=0,R=0,E=null,P=0,F=!1,L=()=>{if(!g){g=!0,n();try{s.dispose()}catch{}}};i.addEventListener("webglcontextlost",B=>{B.preventDefault(),L()});let O=()=>Math.min(l,f*p),z=B=>{let re=Math.sqrt(B/(x*m));s.size(x*re,m*re)},J=()=>{x=i.clientWidth||innerWidth,m=i.clientHeight||innerHeight;let B=Math.min(devicePixelRatio||1,e?3:2),re=x*m*B*B,he=B*Math.min(1,Math.sqrt(c/re)),Re=Math.round(x*he),xe=Math.round(m*he);(Re!==f||xe!==p)&&(f=Re,p=xe,s.out(Re,xe)),s.max=O(),u=Math.min(u,d),h=Math.max(u,Math.min(h,l)),z(y==="rest"?h:u)};if(s.setTier(e?"lo":"hi"),u=h=1,J(),u=h=Math.min(O(),e?1e6:l),J(),await s.warm(),g)return null;let G=B=>new Promise(re=>setTimeout(re,B)),j=await new Promise(B=>{let re=[],he=0,Re=xe=>{he&&re.push(xe-he),he=xe,re.length<9?requestAnimationFrame(Re):B(Math.min(40,co(re)))};requestAnimationFrame(Re),setTimeout(()=>B(16.7),700)}),W=s.renderer.getContext(),K=new Uint8Array(4),ge=async()=>{let B=[];for(let re=0;re<20;re++){let he=performance.now();if(s.draw(6.6+re*.015,1+re*.03,r,{moving:!0}),W.readPixels(0,0,1,1,W.RGBA,W.UNSIGNED_BYTE,K),g)return 0;if(B.push(performance.now()-he),re===3&&co(B)>450||re>=7&&co(B.slice(-4))>co(B.slice(-8,-4))*.9)break;re%2&&await G(0)}return co(B.slice(-4))/1.7},ye=0;if(t)+t>1&&(u=h=+t,z(h));else{if(ye=await ge(),!ye)return null;let B=he=>ye*(.35+.65*he/(s.w*s.h)),re=he=>nf(s.w*s.h*(he/ye-.35)/.65,a,O());if(!e&&ye>17&&B(a)>15&&(s.setTier("lo"),await s.warm(),ye=await ge(),!ye))return null;if(B(a)>42)return L(),null;ye>17&&(u=re(15),h=Math.max(u,re(25))),J()}let Be=()=>{M=0,_=0,b=0};return{toss(B){return S-(r.toss??-9)<1.3||B==="bot"&&S-(r.at??-9)<2.6?!1:(r.toss=S,r.aim=B,B==="bot"&&(r.at=S),lo.push("throw"),!0)},shoot(B,re){let he=document.createElement("canvas");he.width=B,he.height=re;try{s.out(B,re),s.max=B*re,s.size(B,re),s.draw(7,S,{lx:.04,ly:.05,on:1,ping:0,peek:0,px:0,py:0,dawn:0,wave:1,place:"hero",still:1},{n:6}),he.getContext("2d").drawImage(i,0,0,B,re)}finally{f=p=0,J(),z(y==="rest"?h:u),v=0,Be()}return he},st:o,fit:J,ping(){r.ping=1},name:(B,re)=>s.name(B,re),word:B=>s.word(B),get info(){return{w:s.w,h:s.h,out:[f,p],tier:s.tier,mode:y,move:Math.round(u/1e3),rest:Math.round(h/1e3),ema:+M.toFixed(1),beat:+j.toFixed(1),check:+ye.toFixed(1),pageSlow:P>0}},stop:L,frame(B,re,he){if(g)return!1;let Re=B-v,xe=S-(r.toss??-9)<1.1;if(Re<(he||xe||r.ping>.02?10.4:30))return!1;v=B;let Fe=nf(Re/1e3,.001,.1);S+=Fe;let le=1-Math.exp(-Fe*6);for(let ae of["lx","ly","on","peek"])r[ae]+=(o[ae]-r[ae])*le;for(let ae of["mx","my","mon"])r[ae]=(r[ae]||0)+((o[ae]||0)-(r[ae]||0))*Math.min(1,le*1.5);r.dt=Fe;let te=1-Math.exp(-Fe*2.6);if(r.px+=(o.px-r.px)*te,r.py+=(o.py-r.py)*te,r.ping*=Math.exp(-Fe*2.4),!t)if(he?(A=0,y!=="move"&&(y="move",u!==h&&z(u),Be())):y!=="rest"&&(A+=Re)>260&&(y="rest",F&&(F=!1,u=Math.min(d,u*1.3),h=Math.max(h,u)),(u!==h||s.w*s.h<h*.97)&&z(h),Be()),y==="move"&&!he)Be();else if(Re<250&&++_>4){M=M?M+(Re-M)*.14:Re,b+=Re,P>0&&(P-=Re);let ae=y==="move"?Math.max(24,j*1.45):Math.max(46,j*1.4);if(b>400&&M>ae){if(E&&E.n>1&&M>E.ema*.88)u=E.move,h=E.rest,d=E.cap,E=null,P=12e3,z(y==="rest"?h:u),Be();else if(P<=0)if((y==="rest"?h:u)>a*1.02)E=E&&M>E.ema*.88?{...E,n:E.n+1}:{ema:M,move:u,rest:h,cap:d,mode:y,n:1},y==="rest"?(h=Math.max(a,h*.7),u=Math.min(u,h)):(d=u*.92,u=Math.max(a,u*.68)),z(y==="rest"?h:u),Be();else{if(M>70&&++R>4)return L(),!1;Be()}}else b>900&&M<=ae&&(E&&E.mode===y&&(E=null),y==="move"&&M<Math.max(18.5,j*1.1)&&u<Math.min(d,O())*.95&&(F=!0),b=0)}else Re>=250&&Be();for(r.dawn=o.dawn||0,r.wave=o.wave||0,r.place=o.place,r.gift=o.gift,r.ny=o.ny,o.sleigh&&(r.sleigh=1,o.sleigh=0),s.draw(re,S,r,{moving:he||xe});lo.length;){let ae=lo.shift();o.onev&&o.onev(ae)}return!0}}}var pt=ui.lerp,gu=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),uo=i=>{i=gu(i);let e=1.55;return 1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2)},mu=(i,e,t)=>{let n=(t-i)/(e-i);return n<=0?0:n>=1?1:n<.1?.85:n<.2?.05:n<.3?.6:n<.42?0:n<.55?1:n<.63?.25:.95};Qd(Xt,Kt,Rt,Ye);Od();vn.rotation.y=.33;var J_=vn.position.y,NM=new Tn,rf=new ft,UM=new ri,El={uP0C:Oe.uP0C.value.clone(),uP1C:Oe.uP1C.value.clone(),uP2C:Oe.uP2C.value.clone(),uP3C:Oe.uP3C.value.clone()},Kn=(i,e)=>{i.uniforms.uPw.value=e},Cl={lx:0,ly:0,on:0};function $_(i,e,t,n){Oe.uTime.value=e+20;let s=1-.16*(Math.sin(e*37)>.93&&Math.sin(e*.9)>.55?1:0),r=(i-.65)/1.15,o=gu((i-1.55)/1.05),a=bn(1.95,2.85,i),l=(i-2.05)/.62,c=mu(2.66,3,i)*s,u=uo((i-3.55)/.5),h=bn(3.95,4.7,i),d=bn(4.95,5.55,i),f=mu(5.55,6.05,i)*s,p=t.wave||0,x=t.dawn||0,m=bn(5.55,6.3,i)*(1-p),g=uo((i-6.05)/.6),v=.55*bn(1.7,3,i)+.45*bn(5.6,6.6,i),S=1-a;Ye.roof.visible=r>0,Ye.roof.position.y=(1-uo(r))*1.7,Ye.roof.rotation.z=(1-gu(r))*.1,Kn(Ye.bulbM,o),Kn(Ye.lanM,mu(1.75,2.2,i)),Ye.sign.visible=l>0,Ye.sign.position.set(n.sx,2.76-(n.ss<1?.045:0)+(1-uo(l))*1.25,.66),Ye.sign.scale.setScalar(n.ss),Kn(Ye.signM,c),Ye.stove.visible=u>.01,Ye.stove.scale.setScalar(Math.max(.01,u)),Ye.pop.forEach((Q,_e)=>{let ue=uo((i-4.3-.14*_e)/.36);Q.visible=ue>.01,Q.scale.setScalar(Math.max(.01,ue))}),vn.visible=d>0,vn.position.y=J_-(1-d)*2.9,Ye.neonM.forEach(Q=>Kn(Q,f)),Ye.gar.visible=g>.01,Ye.gar.position.y=(1-g)*1.1,Ye.wetM.visible=v>.01,Kn(Ye.wetM,v),Ye.wetM.uniforms.uAlpha.value=v;let y=bn(2,2.7,i);Oe.uP0C.value.copy(El.uP0C).multiplyScalar(y),Oe.uP1C.value.copy(El.uP1C).multiplyScalar(o),Oe.uP2C.value.copy(El.uP2C).multiplyScalar(f),Oe.uP3C.value.copy(El.uP3C).multiplyScalar(m);let A=bn(1.2,2.8,i);Oe.uSunC.value.setRGB(pt(pt(.62,.5,A),3.4,x),pt(pt(.62,.35,A),1.62,x),pt(pt(1.15,1.1,A),.62,x)),Oe.uDawn.value=x,Oe.uSkyA.value.setRGB(pt(.07,.27,x),pt(.064,.2,x),pt(.155,.34,x)),Oe.uGndA.value.setRGB(pt(.056,.22,x),pt(.038,.125,x),pt(.06,.115,x)),Oe.uFogC.value.setRGB(pt(.016,.2,x),pt(.013,.095,x),pt(.045,.13,x)),Oe.uFogW.value.setRGB(pt(.1,.85,x),pt(.055,.33,x),pt(.23,.12,x)),Oe.uFogD.value=pt(.034,.017,x),x>0&&(Kn(Ye.bulbM,o*(1-.72*x)),Kn(Ye.signM,c*(1-.35*x)),Ye.neonM.forEach(Q=>Kn(Q,f*(1-.55*x))),Oe.uP1C.value.multiplyScalar(1-.8*x),Oe.uP2C.value.multiplyScalar(1-.8*x),Kn(Ye.wetM,v*(1-x)),Ye.wetM.uniforms.uAlpha.value=v*(1-x)),Cl.on=t.on*a,Cl.lx=t.lx,Cl.ly=t.ly;let M=Cl,_=Math.max(M.on,1-m);Rt.body.position.set(0,Math.sin(e*(2.1-.9*S))*(.004+.004*S)-.012*S,0),Rt.body.rotation.set(.05+.012*Math.sin(e*.9)+.07*S,-.2,.02),Rt.updateMatrixWorld(!0);let b=Rt.body.matrixWorld.clone().invert(),R=Q=>Q.clone().applyMatrix4(b),E=Q=>Q.clone().transformDirection(b),P=Ue(-.84,1.555+.006*Math.sin(e*1.6),-.1),F=Ue(.4,.42,-.5).normalize(),L=Ue(.1,.9,.42);L.addScaledVector(F,-L.dot(F)).normalize();let O=L.clone().cross(F),z=P.clone().addScaledVector(L,-.128).addScaledVector(F,-.03),G=Ue(-.83,.992,-.02).lerp(z,m);G.x-=.1*Math.sin(Math.PI*m),G.z+=.06*Math.sin(Math.PI*m);let j=Ue(.93,0,.3).lerp(O,m),W=Ue(.05,-1,.12).lerp(F,m);Rt.A[0].set(Rt.sh[0],R(G),Ue(-.9,pt(-.1,-.8,m),pt(-.35,.15,m)),E(j),E(W)),Rt.A[0].h.curl(pt(.13,.42,m),pt(.2,.75,m)),On.visible=m>.02,On.visible&&(rf.makeBasis(O,L,F),On.quaternion.setFromRotationMatrix(rf),On.position.copy(G).addScaledVector(L,.128).addScaledVector(F,.03),On.scale.setScalar(1.28*bn(0,.35,m))),Kn(Ye.phM,m),Kn(Ye.phL,m);{let Q=Math.sin(e*5.2),_e=Ue(-.06+.004*Math.sin(e*1.3),.992,-.05),ue=Ue(.15+.035*Q,1.63,.24),$=_e.lerp(ue,p);$.x+=.16*Math.sin(Math.PI*p),$.z+=.1*Math.sin(Math.PI*p),Rt.A[1].set(Rt.sh[1],R($),Ue(.9,pt(-.15,-.95,p),pt(-.35,-.05,p)),E(Ue(.95,0,-.25).lerp(Ue(.97,-.2-.2*Q,0),p)),E(Ue(-.05,-1,.12).lerp(Ue(0,0,1),p))),Rt.A[1].h.curl(pt(.14+.05*Math.sin(e*2.2),.03,p),pt(.2,.05,p))}let K=.12+M.lx*.62*M.on,ge=.05+M.ly*.3*M.on,ye=pt(-.56,K,_),Be=pt(.2,ge,_);ye=pt(ye,-.22,S)+.02*Math.sin(e*1.1)*a,Be=pt(Be,.46,S)+.02*Math.sin(e*.8);let B=Ue(-.035,.56-.055*S+.01*Math.sin(e*(2.1-.9*S)+1),.07+.055*S);Rt.head.position.copy(B),Rt.head.rotation.set(Be,ye,.05+.02*Math.sin(e*.7),"YXZ");let re=Ue(0,.235,0),he=B.clone().add(Ue(0,-.174,0).applyEuler(Rt.head.rotation)),Re=new ks(re,re.clone().add(Ue(0,.07,0)),he.clone().add(Ue(0,-.06,0).applyEuler(Rt.head.rotation)),he);Rt.neck.forEach((Q,_e)=>{let ue=_e/8;Q.position.copy(Re.getPoint(ue)),Q.quaternion.setFromUnitVectors(Ue(0,0,1),Re.getTangent(ue))});let xe=(e+1.5)%4.2,Fe=Math.min(1,Math.abs(xe-3.4)/.1),le=t.peek||0;Rt.setLids(pt(.02+.34*le,.9*Fe,bn(.35,1,a)),.55*bn(.5,1,a)),Oe.uLook.value.set(pt(pt(-.42,.05,1-m),M.lx*.75,M.on),pt(pt(-.48,0,1-m),-M.ly*.65,M.on));let te=Math.max(0,Math.sin(e*15))*Math.max(0,Math.sin(e*1.3+.6))*.6*h+(t.ping||0);Rt.lid.position.y=te*.026,Rt.lid.rotation.z=te*.07*Math.sin(e*31);{let Q=Rt.tail.geometry,_e=Q.attributes.position,ue=Q.userData.o;for(let $=0;$<_e.count;$++){let ce=-ue[$*3+1]/.27;_e.setZ($,.03*Math.sin(ce*4+ue[$*3]*20-e*1.8)*ce+.035*ce-.03*ce*ce),_e.setX($,ue[$*3]*(1-.12*ce)+.012*Math.sin(e*1.6-ce*2)*ce)}_e.needsUpdate=!0}Ye.lan.rotation.z=.03*Math.sin(e*1.5),Oe.uFire.value=pt(.03,.95+.1*Math.sin(e*11)+.07*Math.sin(e*17.3),y),Rt.updateMatrixWorld(!0),Rt.fd.getWorldPosition(Oe.uP0.value).add(Ue(.02,0,.14)),Oe.uP1.value.set(-.4,2.06,.92),vn.updateMatrixWorld(!0),vn.getWorldPosition(Oe.uP2.value).add(Ue(.35,.05,.75)),Oe.uP3.value.copy(P).addScaledVector(F,.1);let ae=new D(0,.075,.4).applyMatrix4(Rt.head.matrixWorld),Me=bn(4.7,5.3,i),q=[[ae,6,.2,.26*h,.8,Ue(-.05,0,.05)],[Ue(.1,1.12,.15),5,.16,.26*Me,.8,Ue(0,0,0)],[Ue(-.1,1.12,.19),5,.16,.26*Me,.8,Ue(0,0,0)],[Ue(.42,1.3,-.12),6,.26,.34*h,.9,Ue(0,0,0)]],se=0;for(let[Q,_e,ue,$,ce,ke]of q)for(let Je=0;Je<_e;Je++){let $e=((e*.36+Je/_e+se*.13)%1+1)%1,N=bl[se++];if(N.visible=$>.004,!N.visible)continue;N.position.set(Q.x+ke.x*$e*2+.05*Math.sin($e*6+Je*2.1)*$e+.06*$e*$e,Q.y+$e*ce*.62,Q.z+ke.z*$e*2),N.scale.setScalar(ue*(.13+$e*.9));let dt=N.material.uniforms;dt.o.value=$*Math.pow(Math.sin(Math.PI*Math.min(1,$e*1.02)),1.2)*(1-$e*.5),dt.s.value=Je*3.7+$e*1.2+se,dt.k.value.setRGB(.42,.32,.72)}jd(i,e,t,n,Rt)}var K_={max:{AO:12,VOL:18,DOF:64,SEC:8,RI:3},hi:{AO:8,VOL:9,DOF:44,SEC:8,RI:3},lo:{AO:0,VOL:0,DOF:16,SEC:4,RI:2}};function sf(i,{shadow:e=2048,mark:t}={}){let n=t||(()=>{}),s=new xl({canvas:i,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__st7keep});s.setPixelRatio(1),s.autoClear=!1,s.outputColorSpace=Mi,s.debug.checkShaderErrors=!!window.__st7keep;let r={type:Fn,minFilter:Jt,magFilter:Jt,depthBuffer:!1},o=0,a=0,l,c,u,h,d,f,p,x=!0,m="",g={},v=0,S=new rn(e,e,{count:2});S.depthTexture=new kn(e,e,An),S.depthTexture.minFilter=S.depthTexture.magFilter=zt,Oe.uSh.value=S.depthTexture;let y=new xn(40,1,.4,900),A=new Ci(-5,5,5,-5,.1,36),M=new xn(50,1,1,900),_=new Pn,b=new Ci(-1,1,1,-1,0,1),R=new Yt(new Gt(2,2));R.frustumCulled=!1,_.add(R);let E={value:new me},P={value:1},F=($,ce,ke)=>new Vt({glslVersion:En,depthTest:!1,depthWrite:!1,uniforms:{px:E,SC:P,uNz:Oe.uNz,...ce},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0,1);}",fragmentShader:`precision highp float;precision highp sampler2D;out vec4 o;in vec2 u;uniform vec2 px;uniform float SC;
#define TX(s,q) textureLod(s,q,0.)
`+$,...ke}),L={tC:{value:null},tN:{value:null},tD:{value:null},uSh:Oe.uSh,iVP:{value:new ft},vM:{value:new ft},uSunVP:Oe.uSunVP,cp:{value:Ue(0,0,0)},uSunC:Oe.uSunC,uL:Oe.uL,uFogC:Oe.uFogC,uFogW:Oe.uFogW,uFogD:Oe.uFogD,uTime:Oe.uTime,uVol:{value:.0115}},O={t:{value:null},fo:{value:5.6},ap:{value:1.3},mr:{value:16}},z={t:{value:null}},J=$=>({comp:F(`uniform sampler2D tC,tN,tD,uSh;uniform mat4 iVP,uSunVP;uniform vec3 cp,uSunC;uniform float uTime,uVol;uniform mat4 vM;${no}${ru}
vec3 wp(vec2 q){vec4 p=iVP*vec4(q*2.-1.,TX(tD,q).r*2.-1.,1.);return p.xyz/p.w;}
void main(){vec3 c=TX(tC,u).rgb;vec4 n=TX(tN,u);vec3 P=wp(u);float d=distance(P,cp);vec3 dir=(P-cp)/d;float fade=exp(-d*.10);
#if ${$.AO}>0
 if(d<60.){float ao=0.,rad=.17/d*1.15;float a=h3(vec3(gl_FragCoord.xy,uTime))*6.283;vec3 N=n.xyz;for(int i=0;i<${$.AO};i++){float t=(float(i)+.5)/${$.AO}.;float an=a+float(i)*2.4;vec2 q=u+vec2(cos(an),sin(an)*px.y/px.x)*rad*sqrt(t);vec3 v=wp(q)-P;float l=max(length(v),1e-4);ao+=max(0.,dot(v/l,N)-.12)*smoothstep(.45,.10,l);}ao=1.-clamp(ao/${$.AO}.*1.9,0.,.72);c*=mix(vec3(1),mix(vec3(.55,.50,.52),vec3(1),ao)*ao,fade*(n.a>0.?1.:.55));}
#endif
 vec2 e=px*SC*1.05*(.75+.7*ns(P*9.));float id=n.a,ed=0.,cx=0.;mat3 vr=mat3(vM);vec3 nv=vr*n.xyz;
 for(int i=0;i<4;i++){vec2 D=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);vec2 q=u+D*e;vec4 m=TX(tN,q);if(id>0.){float dd=distance(wp(q),cp);float nr=step(d,dd+.02+d*.004);ed=max(ed,step(.01,abs(id-m.a))*.95*nr);ed=max(ed,smoothstep(.45,.95,1.-dot(m.xyz,n.xyz))*.75*step(.001,m.a));ed=max(ed,smoothstep(.02+d*.012,.05+d*.03,dd-d)*.95);vec4 m2=TX(tN,u+D*e*2.6);if(abs(m2.a-id)<.01)cx+=dot((vr*m2.xyz-nv).xy,D);}}
 float ln=ed*smoothstep(16.,4.,d)*(.55+.6*ns(P*23.));c=mix(c,c*c*.35+vec3(.018,.012,.010)*.8,clamp(ln,0.,.92));
 if(id>0.){float k=smoothstep(.28,.6,cx)*smoothstep(.35,.6,ns(P*31.))*fade*(1.-ed);c+=c*k*.42+k*.02;}
 float mx=min(d,13.),v=0.;
#if ${$.VOL}>0
 float j=h3(vec3(gl_FragCoord.xy,uTime*7.));for(int i=0;i<${$.VOL};i++){vec3 q=cp+dir*mx*(float(i)+j)/${$.VOL}.;vec4 s=uSunVP*vec4(q,1.);vec3 z=s.xyz*.5+.5;float li=(z.x<0.||z.x>1.||z.y<0.||z.y>1.)?.75:step(z.z-.002,TX(uSh,z.xy).r);v+=li*(.5+.8*ns(q*1.1+vec3(uTime*.25,0,0)))*exp(-max(q.y,0.)*.10);}v*=mx/${$.VOL}.;
#else
 v=mx*.68;
#endif
 float ph=.10+.90*pow(max(dot(dir,uL),0.),3.);c+=uSunC*v*uVol*ph*vec3(1.,.90,.68);o=vec4(c,min(d,200.));}`,L,{transparent:!0,blending:Wi,blendEquation:Nn,blendSrc:Aa,blendDst:Ea,blendAlpha:1}),dof:F(`uniform sampler2D t;uniform float fo,ap,mr;float C(float d){return clamp(ap*abs(1./fo-1./max(d,.05)),0.,1.);}
void main(){vec4 c=TX(t,u);float cc=C(c.a);vec3 s=c.rgb;float w=1.;float ro=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)*6.283;for(int i=1;i<${$.DOF};i++){float r=sqrt(float(i)/${$.DOF}.);float a=float(i)*2.39996+ro*.25;vec2 q=u+vec2(cos(a),sin(a))*r*mr*SC*px;vec4 m=TX(t,q);float k=C(m.a);if(m.a>c.a)k=min(k,cc*1.6);float x=smoothstep(r-.10,r+.06,k);vec3 col=min(m.rgb,vec3(6.));float b=x*(1.+.6*max(0.,dot(col,vec3(.33))-1.)*k);s+=col*b;w+=b;}o=vec4(s/w,cc);}`,O),kuw:F(`uniform sampler2D t;void main(){float R=max(3.*SC,1.6);vec3 best=vec3(0);float tw=0.;for(int s=0;s<${$.SEC};s++){float a=float(s)*${(6.28319/$.SEC).toFixed(5)}${$.SEC<8?"+.4":""};vec2 d=vec2(cos(a),sin(a)),p=vec2(-d.y,d.x);vec3 m=vec3(0),v=vec3(0);float n=0.;for(int i=0;i<${$.RI};i++)for(int j=-1;j<=1;j++){float rr=${$.RI==3?"float(i)*.5+.12":"float(i)*.75+.25"};vec2 q=(d*rr+p*float(j)*.30*(rr+.18)${$.SEC<8?"*1.5":""})*R;vec3 c=min(TX(t,u+q*px).rgb,vec3(5.));m+=c;v+=c*c;n+=1.;}m/=n;v=abs(v/n-m*m);float w=max(1./(1.+pow(dot(v,vec3(1))*900.,3.)),1e-6);best+=m*w;tw+=w;}o=vec4(best/tw,1.);}`,z)}),G=F("uniform sampler2D t;void main(){vec3 s=vec3(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=max(TX(t,u+vec2(i,j)*px*2.).rgb-1.05,0.);o=vec4(min(s/9.,vec3(3.)),1);}",{t:{value:null}}),j=F("uniform sampler2D t;uniform vec2 d;void main(){vec3 s=vec3(0);float w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/22.);s+=TX(t,u+d*float(i)).rgb*g;w+=g;}o=vec4(s/w,1);}",{t:{value:null},d:{value:new me}}),W={value:1},K={value:new me(1,1)},ge=F(`uniform sampler2D t,b;uniform float uTime,uDs,So,uVg;uniform vec2 ts;${no}
vec3 sharp(vec2 uv){vec2 p=uv*ts,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(c-1.)/ts,m=(c+w2/w)/ts,d=(c+2.)/ts;
 float k0=w.x*w.y,k1=w0.x*w.y,k2=w3.x*w.y,k3=w.x*w0.y,k4=w.x*w3.y;vec3 M=TX(t,m).rgb,A=TX(t,vec2(a.x,m.y)).rgb,B=TX(t,vec2(d.x,m.y)).rgb,C=TX(t,vec2(m.x,a.y)).rgb,D=TX(t,vec2(m.x,d.y)).rgb;
 vec3 s=(M*k0+A*k1+B*k2+C*k3+D*k4)/(k0+k1+k2+k3+k4);return clamp(s,min(M,min(min(A,B),min(C,D))),max(M,max(max(A,B),max(C,D))));}
// smooths stair-steps by averaging along each edge, never across it
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}vec3 F(vec2 q){vec3 c=TX(t,q).rgb;return c/(1.+lu(c));}
vec3 edge(vec2 uv){vec2 e=1./ts;vec3 s=sharp(uv);s/=1.+lu(s);float a=lu(F(uv+vec2(-.75,.75)*e)),b1=lu(F(uv+vec2(.75,.75)*e)),c=lu(F(uv+vec2(-.75,-.75)*e)),d=lu(F(uv+vec2(.75,-.75)*e)),m=lu(s),lo=min(m,min(min(a,b1),min(c,d))),hi=max(m,max(max(a,b1),max(c,d)));
 vec2 g=vec2((c+d)-(a+b1),(b1+d)-(a+c));float line=smoothstep(.75,1.25,length(g)/max(hi-lo,1e-4)),k=1./(min(abs(g.x),abs(g.y))+max((a+b1+c+d)*.02,.004));g=clamp(g*k,-4.,4.)*e;
 vec3 p1=F(uv-g*.5),p2=F(uv+g*.5),A=.5*(F(uv-g*.1667)+F(uv+g*.1667)),B=A*.5+.25*(p1+p2);float v1=lu(p1)-m,v2=lu(p2)-m;if(v1*v2>0.)line*=1.-smoothstep(.15,.45,min(abs(v1),abs(v2))/max(hi-lo,1e-4));float lb=lu(B);vec3 r=(lb<lo||lb>hi)?A:B;s=mix(s,r,line*smoothstep(.10,.24,(hi-lo)/max(hi,.06)));return s/max(1.-lu(s),.02);}
vec3 tm(vec3 x){x*=.9135;return x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);}
void main(){vec3 c=edge(u)+TX(b,u).rgb*1.05;c=pow(clamp(tm(c),0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.90*uDs);c=mix(c,c*c*(3.-2.*c),.58);c=c*vec3(1.0,.985,1.035)+vec3(.014,.010,.026)*(1.-l);vec2 q=u-.5;c*=1.-uVg*pow(dot(q*vec2(1.05,.95),q*vec2(1.05,.95))*1.9,1.35);
 vec2 g=gl_FragCoord.xy/So;float pa=ns(vec3(g*.55,1.))*.5+ns(vec3(g*.18,4.))*.5;c*=.972+.056*pa;c+=(h3(vec3(g,1.+floor(uTime*12.)))-.5)*.016;o=vec4(c,1);}`,{t:{value:null},b:{value:null},uTime:Oe.uTime,uDs:{value:1},So:W,ts:K,uVg:{value:.62}}),ye=!1;function Be($,ce){ye=!0,s.setSize(Math.round($),Math.round(ce),!1),W.value=Math.min(ce,$*1.25)/900}let B=new Map,re=F("uniform sampler2D t;void main(){o=texture(t,u);}",{t:{value:null}}),he=($,ce)=>{R.material=$,s.setRenderTarget(ce),s.render(_,b)};function Re($){m=$,g[$]||(g[$]=J(K_[$])),x=!0}function xe($,ce){if($=Math.max(64,Math.round($)),ce=Math.max(64,Math.round(ce)),$===o&&ce===a)return;o=$,a=ce,K.value.set($,ce),ye||(s.setSize($,ce,!1),W.value=Math.min(ce,$*1.25)/900);let ke=c,Je=$+"x"+ce,$e=B.get(Je);if($e)B.delete(Je),B.set(Je,$e),[l,c,u,h,d,f]=$e;else{let N=(dt,et,at)=>new rn(dt,et,at);if(l=N($,ce,{...r,count:2,depthBuffer:!0}),l.depthTexture=new kn($,ce,An),c=N($,ce,r),u=N($,ce,r),h=N($,ce,r),d=N($>>2,ce>>2,r),f=N($>>2,ce>>2,r),B.set(Je,[l,c,u,h,d,f]),B.size>2){let dt=B.keys().next().value;B.get(dt).forEach(et=>{et.depthTexture&&et.depthTexture.dispose(),et.dispose()}),B.delete(dt)}}E.value.set(1/$,1/ce),P.value=Math.min(ce,$*1.25)/900,ke&&!x&&Math.abs(ke.width/ke.height-$/ce)<.02?(re.uniforms.t.value=ke.texture,he(re,c)):x=!0}let Fe="",le="",te=null,ae=0,Me=[[0,-.17],[-.25,.17],[.25,-.39],[-.38,-.06],[.13,.28],[-.13,-.28],[.38,.06],[-.06,.39]],q=0;Oe.uL.value.set(.62,.5,-.6).normalize();{let $=Ue(0,1.4,-.6);A.position.copy($).addScaledVector(Oe.uL.value,18),A.lookAt($),A.updateProjectionMatrix(),A.updateMatrixWorld(!0),Oe.uSunVP.value.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)}function se($,ce){let ke=[(o/a).toFixed(2),$.kind,ae].join(),Je=ke!==Fe;if(!Je&&(!ce||ke===le))return;let $e=Math.max(1,Math.sqrt(ae/(o*a)))*1.12,N=()=>new rn(Math.round(o*$e),Math.round(a*$e),r),dt=Math.tan($.f*Math.PI/360)*1.12;M.fov=Math.atan(dt)*360/Math.PI,M.aspect=o/a,M.position.set(...$.p),M.lookAt(...$.l),M.updateProjectionMatrix(),M.updateMatrixWorld(!0);let et=Oe.uDawn.value,at=(It,Ze)=>{It&&It.dispose();let tt=N();return Oe.uDawn.value=Ze,s.setRenderTarget(tt),s.setClearColor(0,1),s.clear(),Oe.uPass.value=0,s.render(Sl,M),tt};Je&&(p=at(p,0),Oe.uSkyT.value=p.texture,Fe=ke),ce&&ke!==le?(te=at(te,1),Oe.uSkyT2.value=te.texture,le=ke):te||(Oe.uSkyT2.value=p.texture),Oe.uDawn.value=et;let ve=M.matrixWorldInverse.clone();ve.setPosition(0,0,0),Oe.uSkyVP.value.multiplyMatrices(M.projectionMatrix,ve)}let Q=[];Xt.traverse($=>{$.noShadow&&Q.push($)});function _e($,ce,ke,{n:Je=1,moving:$e=!1}={}){let N=o/a,dt=du(N,$,ke.place),et=g[m];y.fov=dt.f,y.aspect=N;for(let at=0;at<Je;at++){if(y.position.set(dt.p[0]+(ke.px||0)*.075,dt.p[1]-(ke.py||0)*.035,dt.p[2]),y.lookAt(...dt.l),y.updateProjectionMatrix(),y.updateMatrixWorld(!0),dt.cam=y,$_($,ce+at*.012,ke,dt),se(du(N,7,ke.place),ke.dawn>0),x||Je>1||v++%($e?2:3)===0){n("shadow"),Q.forEach(Ze=>Ze.visible=!1),Oe.uPass.value=1;let It=Oe.uSh.value;Oe.uSh.value=null,s.setRenderTarget(S),s.clear(),s.render(Xt,A),Oe.uSh.value=It,Oe.uPass.value=0,Q.forEach(Ze=>Ze.visible=!0)}n("scene");let ve=Me[q++&7];Oe.uJit.value.set(ve[0]*2/o,ve[1]*2/a),s.setRenderTarget(l),s.setClearColor(0,0),s.clear(),s.render(Xt,y),L.tC.value=l.textures[0],L.tN.value=l.textures[1],L.tD.value=l.depthTexture,L.iVP.value.copy(y.projectionMatrix).multiply(y.matrixWorldInverse).invert(),L.vM.value.copy(y.matrixWorldInverse),L.cp.value.copy(y.position),et.comp.blendAlpha=x?1:Je>1?1/(at+1):$e?.72:.28,n("comp"),he(et.comp,c),x=!1}O.t.value=c.texture,O.fo.value=y.position.distanceTo(Rt.position)*1,O.ap.value=1.3,n("dof"),he(et.dof,u),z.t.value=u.texture,n("paint"),he(et.kuw,h),n("glow"),G.uniforms.t.value=h.texture,he(G,d);for(let at=0;at<2;at++){let ve=at?6.6:2;j.uniforms.t.value=d.texture,j.uniforms.d.value.set(ve*4*P.value/o,0),he(j,f),j.uniforms.t.value=f.texture,j.uniforms.d.value.set(0,ve*4*P.value/a),he(j,d)}n("final"),ge.uniforms.t.value=h.texture,ge.uniforms.b.value=d.texture,ge.uniforms.uVg.value=pt(.62,.24,ke.dawn||0),ge.uniforms.uDs.value=pt(.8,1,bn(.8,2.4,$)),he(ge,null),ef(s,y,l,N),n("")}async function ue(){Re(m||"hi");for(let ce of[Ye.roof,Ye.sign,Ye.stove,Ye.gar,vn,On,...Ye.pop,...bl])ce.visible=!0;await tf(s,y),await s.compileAsync(Xt,y);let $=[...Object.values(g[m]),G,j,ge];for(let ce of $)R.material=ce,await s.compileAsync(_,b);R.material=ge,await s.compileAsync(Sl,M)}return{draw:_e,size:xe,setTier:Re,warm:ue,get tier(){return m},get w(){return o},get h(){return a},name:($,ce)=>Ye.name($,ce),word:$=>Ye.word($),set max($){ae=$},out:Be,set sc($){P.value=$,W.value=$},renderer:s,dispose(){s.dispose(),s.forceContextLoss&&s.forceContextLoss()}}}export{du as camera,sf as create,Z_ as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
