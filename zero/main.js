(()=>{var up=0,Tf=1,fp=2;var Es=1,dp=2,Fo=3,nr=0,bn=1,Mi=2,Nr=0,Oo=1,Af=2,Ef=3,Rf=4,pp=5;var Ur=100,mp=101,gp=102,xp=103,_p=104,yp=200,vp=201,Mp=202,Sp=203,Cf=204,If=205,bp=206,wp=207,Tp=208,Ap=209,Ep=210,Rp=211,Cp=212,Ip=213,Pp=214,Pc=0,Lc=1,Dc=2,xo=3,Nc=4,Uc=5,Fc=6,Oc=7,fh=0,Lp=1,Dp=2,rs=0,Pf=1,Lf=2,Df=3,Fr=4,Nf=5,Uf=6,Ff=7,df="attached",Np="detached",Of=300,Rs=301,ir=302,sl=303,rl=304,_o=1e3,ts=1001,Bc=1002,Xe=1003,dh=1004;var Bf=1005;var Mn=1006,Up=1007;var Or=1008;var Kn=1009,kf=1010,zf=1011,Bo=1012,ph=1013,Vi=1014,Ln=1015,Hi=1016,mh=1017,gh=1018,Br=1020,Gf=35902,Vf=35899,Hf=1021,Wf=1022,Si=1023,ns=1026,os=1027,xh=1028,_h=1029,sr=1030,yh=1031;var vh=1033,ol=33776,al=33777,ll=33778,cl=33779,Mh=35840,Sh=35841,bh=35842,wh=35843,Th=36196,Ah=37492,Eh=37496,Rh=37488,Ch=37489,hl=37490,Ih=37491,Ph=37808,Lh=37809,Dh=37810,Nh=37811,Uh=37812,Fh=37813,Oh=37814,Bh=37815,kh=37816,zh=37817,Gh=37818,Vh=37819,Hh=37820,Wh=37821,Xh=36492,qh=36494,Yh=36495,Zh=36283,Jh=36284,ul=36285,$h=36286;var ba=2300,kc=2301,Cc=2302,pf=2303,mf=2400,gf=2401,xf=2402;var Fp=3200;var fl=0,Op=1,li="",dn="srgb",wa="srgb-linear",Ta="linear",Ie="srgb";var Ic=7680;var Bp=519,kp=512,zp=513,Gp=514,Xf=515,Vp=516,Hp=517,qf=518,Yf=519,Wp=35044,Zf=35048;var Jf="300 es",_i=2e3,yo=2001;function qg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Yg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yg.Float16Array=Float16Array);function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){let n=Aa("canvas");return n.style.display="block",n}var Md={},vo=null;function $f(...n){let t="THREE."+n.shift();vo?vo("log",t,...n):console.log(t,...n)}function qp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=qp(n);let t="THREE."+n.shift();if(vo)vo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Kt(...n){n=qp(n);let t="THREE."+n.shift();if(vo)vo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function es(...n){let t=n.join(" ");t in Md||(Md[t]=!0,Xt(...n))}function Yp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zp={[Pc]:Pc,[Dc]:Fc,[Nc]:Nc,[xo]:Uc,[Lc]:Lc,[Fc]:Dc,[Oc]:Oc,[Uc]:xo},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,ya=Math.PI/180,Mo=180/Math.PI;function rr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function Kf(n,t){return(n%t+t)%t}function Jg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $g(n,t,e){return n!==t?(e-n)/(t-n):0}function va(n,t,e){return(1-e)*n+e*t}function Kg(n,t,e,i){return va(n,t,1-Math.exp(-e*i))}function jg(n,t=1){return t-Math.abs(Kf(n,t*2)-t)}function Qg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function tx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ex(n,t){return n+Math.floor(Math.random()*(t-n+1))}function nx(n,t){return n+Math.random()*(t-n)}function ix(n){return n*(.5-Math.random())}function sx(n){n!==void 0&&(Sd=n);let t=Sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rx(n){return n*ya}function ox(n){return n*Mo}function ax(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function lx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function cx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $p(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var kr={DEG2RAD:ya,RAD2DEG:Mo,generateUUID:rr,clamp:ue,euclideanModulo:Kf,mapLinear:Jg,inverseLerp:$g,lerp:va,damp:Kg,pingpong:jg,smoothstep:Qg,smootherstep:tx,randInt:ex,randFloat:nx,randFloatSpread:ix,seededRandom:sx,degToRad:rx,radToDeg:ox,isPowerOfTwo:ax,ceilPowerOfTwo:lx,floorPowerOfTwo:dl,setQuaternionFromProperEuler:cx,normalize:$p,denormalize:Jp},lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==f||c!==u||h!==p){let x=l*f+c*u+h*p+d*g;x<0&&(f=-f,u=-u,p=-p,g=-g,x=-x);let m=1-a;if(x<.9995){let y=Math.acos(x),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+f*a,c=c*m+u*a,h=h*m+p*a,d=d*m+g*a}else{l=l*m+f*a,c=c*m+u*a,h=h*m+p*a,d=d*m+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-a*u,t[e+2]=c*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bu.copy(this).projectOnVector(t),this.sub(Bu)}reflect(t){return this.sub(Bu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new D,bd=new Jn,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],g=s[0],x=s[3],m=s[6],y=s[1],S=s[4],M=s[7],b=s[2],w=s[5],_=s[8];return r[0]=o*g+a*y+l*b,r[3]=o*x+a*S+l*w,r[6]=o*m+a*M+l*_,r[1]=c*g+h*y+d*b,r[4]=c*x+h*S+d*w,r[7]=c*m+h*M+d*_,r[2]=f*g+u*y+p*b,r[5]=f*x+u*S+p*w,r[8]=f*m+u*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=e*d+i*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(t,e)),this}rotate(t){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-t)),this}translate(t,e){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ku=new re,wd=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hx(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:t,whitePoint:i,transfer:Ta,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var Me=hx();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{eo===void 0&&(eo=Aa("canvas")),eo.width=t.width,eo.height=t.height;let s=eo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=eo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ux=0,So=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zu(s[o].image)):r.push(zu(s[o]))}else r=zu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var fx=0,Gu=new D,Sn=class n extends is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ts,s=ts,r=Mn,o=Or,a=Si,l=Kn,c=n.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=rr(),this.name="",this.source=new So(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Of;Sn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(u+1)/2,b=(m+1)/2,w=(h+f)/4,_=(d+g)/4,v=(p+x)/4;return S>M&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=_/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=v/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=_/r,s=v/r),this.set(i,s,r,e),this}let y=Math.sqrt((x-p)*(x-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(d-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new So(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Gc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,p,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,p,g,x)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/no.setFromMatrixColumn(t,0).length(),r=1/no.setFromMatrixColumn(t,1).length(),o=1/no.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f+g*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f-g*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,g=a*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-g*d}else if(t.order==="XZY"){let f=o*l,u=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dx,t,px)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),qs.crossVectors(i,ei),qs.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),qs.crossVectors(i,ei)),qs.normalize(),jl.crossVectors(ei,qs),s[0]=qs.x,s[4]=jl.x,s[8]=ei.x,s[1]=qs.y,s[5]=jl.y,s[9]=ei.y,s[2]=qs.z,s[6]=jl.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],g=i[6],x=i[10],m=i[14],y=i[3],S=i[7],M=i[11],b=i[15],w=s[0],_=s[4],v=s[8],C=s[12],T=s[1],E=s[5],I=s[9],L=s[13],U=s[2],O=s[6],z=s[10],k=s[14],Y=s[3],H=s[7],$=s[11],nt=s[15];return r[0]=o*w+a*T+l*U+c*Y,r[4]=o*_+a*E+l*O+c*H,r[8]=o*v+a*I+l*z+c*$,r[12]=o*C+a*L+l*k+c*nt,r[1]=h*w+d*T+f*U+u*Y,r[5]=h*_+d*E+f*O+u*H,r[9]=h*v+d*I+f*z+u*$,r[13]=h*C+d*L+f*k+u*nt,r[2]=p*w+g*T+x*U+m*Y,r[6]=p*_+g*E+x*O+m*H,r[10]=p*v+g*I+x*z+m*$,r[14]=p*C+g*L+x*k+m*nt,r[3]=y*w+S*T+M*U+b*Y,r[7]=y*_+S*E+M*O+b*H,r[11]=y*v+S*I+M*z+b*$,r[15]=y*C+S*L+M*k+b*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],g=t[7],x=t[11],m=t[15],y=l*u-c*f,S=a*u-c*d,M=a*f-l*d,b=o*u-c*h,w=o*f-l*h,_=o*d-a*h;return e*(g*y-x*S+m*M)-i*(p*y-x*b+m*w)+s*(p*S-g*b+m*_)-r*(p*M-g*w+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],g=t[13],x=t[14],m=t[15],y=e*a-i*o,S=e*l-s*o,M=e*c-r*o,b=i*l-s*a,w=i*c-r*a,_=s*c-r*l,v=h*g-d*p,C=h*x-f*p,T=h*m-u*p,E=d*x-f*g,I=d*m-u*g,L=f*m-u*x,U=y*L-S*I+M*E+b*T-w*C+_*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(a*L-l*I+c*E)*O,t[1]=(s*I-i*L-r*E)*O,t[2]=(g*_-x*w+m*b)*O,t[3]=(f*w-d*_-u*b)*O,t[4]=(l*T-o*L-c*C)*O,t[5]=(e*L-s*T+r*C)*O,t[6]=(x*M-p*_-m*S)*O,t[7]=(h*_-f*M+u*S)*O,t[8]=(o*I-a*T+c*v)*O,t[9]=(i*T-e*I-r*v)*O,t[10]=(p*w-g*M+m*y)*O,t[11]=(d*M-h*w-u*y)*O,t[12]=(a*C-o*E-l*v)*O,t[13]=(e*E-i*C+s*v)*O,t[14]=(g*S-p*b-x*y)*O,t[15]=(h*b-d*S+f*y)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,g=o*h,x=o*d,m=a*d,y=l*c,S=l*h,M=l*d,b=i.x,w=i.y,_=i.z;return s[0]=(1-(g+m))*b,s[1]=(u+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(f+m))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(p+S)*_,s[9]=(x-y)*_,s[10]=(1-(f+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=no.set(s[0],s[1],s[2]).length(),a=no.set(s[4],s[5],s[6]).length(),l=no.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Di.copy(this);let c=1/o,h=1/a,d=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,e.setFromRotationMatrix(Di),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=_i,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===_i)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=_i,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===_i)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===yo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},no=new D,Di=new le,dx=new D(0,0,0),px=new D(1,1,1),qs=new D,jl=new D,ei=new D,Ad=new le,Ed=new Jn,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mx=0,Rd=new D,io=new Jn,vs=new le,Ql=new D,ca=new D,gx=new D,xx=new Jn,Cd=new D(1,0,0),Id=new D(0,1,0),Pd=new D(0,0,1),Ld={type:"added"},_x={type:"removed"},so={type:"childadded",child:null},Vu={type:"childremoved",child:null},Hu=!0,Wu=!0,Ke=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new yi,i=new Jn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Wu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.multiply(io),this}rotateOnWorldAxis(t,e){return io.setFromAxisAngle(t,e),this.quaternion.premultiply(io),this}rotateX(t){return this.rotateOnAxis(Cd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ql.copy(t):Ql.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(ca,Ql,this.up):vs.lookAt(Ql,ca,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),io.setFromRotationMatrix(vs),this.quaternion.premultiply(io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),so.child=t,this.dispatchEvent(so),so.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_x),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,gx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,xx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu=t}};Ke.DEFAULT_UP=new D(0,1,0);var pn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},yx={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Xu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=Kf(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xu(o,r,t+1/3),this.g=Xu(o,r,t),this.b=Xu(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=Kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Me.workingToColorSpace(In.copy(this),t),Math.round(ue(In.r*255,0,255))*65536+Math.round(ue(In.g*255,0,255))*256+Math.round(ue(In.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=dn){Me.workingToColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Tr),Ni.s===0&&(Ni.h=Tr.h),Tr.s===0&&(Tr.h=Ni.h);let i=va(Ni.h,Tr.h,e),s=va(Ni.s,Tr.s,e),r=va(Ni.l,Tr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Qt;Qt.NAMES=Kp;var Oi=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new D,Ms=new D,qu=new D,Ss=new D,ro=new D,oo=new D,Dd=new D,Yu=new D,Zu=new D,Ju=new D,$u=new Ae,Ku=new Ae,ju=new Ae,Ca=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),Ms.subVectors(i,e),qu.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(Ms),l=Ui.dot(qu),c=Ms.dot(Ms),h=Ms.dot(qu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return $u.setScalar(0),Ku.setScalar(0),ju.setScalar(0),$u.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,i),ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($u,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(ju,r.z),o}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),Ms.subVectors(t,e),Ui.cross(Ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Ui.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ro.subVectors(s,i),oo.subVectors(r,i),Yu.subVectors(t,i);let l=ro.dot(Yu),c=oo.dot(Yu);if(l<=0&&c<=0)return e.copy(i);Zu.subVectors(t,s);let h=ro.dot(Zu),d=oo.dot(Zu);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ro,o);Ju.subVectors(t,r);let u=ro.dot(Ju),p=oo.dot(Ju);if(p>=0&&u<=p)return e.copy(r);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(oo,a);let x=h*p-u*d;if(x<=0&&d-h>=0&&u-p>=0)return Dd.subVectors(r,s),a=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(Dd,a);let m=1/(x+g+f);return o=g*m,a=f*m,e.copy(i).addScaledVector(ro,o).addScaledVector(oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ha),ec.subVectors(this.max,ha),ao.subVectors(t.a,ha),lo.subVectors(t.b,ha),co.subVectors(t.c,ha),!Qu(vx,ao,lo,co,ec)))return!1;Ys.subVectors(lo,ao),Zs.subVectors(co,lo),Ar.subVectors(ao,co);let e=[0,-Ys.z,Ys.y,0,-Zs.z,Zs.y,0,-Ar.z,Ar.y,Ys.z,0,-Ys.x,Zs.z,0,-Zs.x,Ar.z,0,-Ar.x,-Ys.y,Ys.x,0,-Zs.y,Zs.x,0,-Ar.y,Ar.x,0];return Qu(e,ao,lo,co,ec)?(nc.crossVectors(Ys,Zs),e=[nc.x,nc.y,nc.z],Qu(e,ao,lo,co,ec)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bs=[new D,new D,new D,new D,new D,new D,new D,new D],Fi=new D,tc=new Vn,ao=new D,lo=new D,co=new D,Ys=new D,Zs=new D,Ar=new D,ha=new D,ec=new D,nc=new D,Er=new D,vx=[1,0,0,0,1,0,0,0,1];function Qu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Er.fromArray(n,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sn=new D,ic=new lt,Mx=0,si=class extends is{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wp,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?jf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ic.fromBufferAttribute(this,e),ic.applyMatrix3(t),this.setXY(e,ic.x,ic.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}};var $s=class extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wo=class extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sx=new Vn,ua=new D,tf=new D,Bi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(tf)),this.expandByPoint(ua.copy(t.center).sub(tf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bx=0,xi=new le,ef=new Ke,ho=new D,ni=new Vn,fa=new Vn,ji=new D,sc=new D,rc=new D,ke=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qg(t)?wo:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return ef.lookAt(t),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(sc.addVectors(this.boundingBox.min,ni.min),rc.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(sc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(sc.addVectors(ni.min,fa.min),rc.addVectors(ni.max,fa.max),ni.expandByPoint(sc),ni.expandByPoint(rc)):(ni.expandByPoint(fa.min),ni.expandByPoint(fa.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ji));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ji.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(t,c),ji.add(ho)),s=Math.max(s,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new D,l[C]=new D;let h=new D,d=new D,f=new D,u=new lt,p=new lt,g=new lt,x=new D,m=new D;function y(C,T,E){c[C]=c[T]=c[E]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),d.sub(h),f.sub(h),p.sub(u),g.sub(u);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(I),a[C].add(x),a[T].add(x),a[E].add(x),l[C].add(m),l[T].add(m),l[E].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,T=S.length;C<T;++C){let E=S[C],I=E.start,L=E.count;for(let U=I,O=Math.min(t.count,I+L);U<O;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new D,b=new D,w=new D,_=new D;function v(C){w.fromBufferAttribute(s,C),_.copy(w);let T=a[C];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),b.crossVectors(_,T);let I=b.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,T=i.count;C<T;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new si(f,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nf=new D,wx=new D,Tx=new re,ii=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nf.subVectors(i,e).cross(wx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tx.getNormalMatrix(t),s=this.coplanarPoint(nf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ax=0,ss=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Oo,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=If,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ws=new D,sf=new D,oc=new D,ac=new D,To=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sf.copy(t).add(e).multiplyScalar(.5),oc.copy(e).sub(t).normalize(),ac.copy(this.origin).sub(sf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oc),a=ac.dot(this.direction),l=-ac.dot(oc),c=ac.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sf).addScaledVector(oc,f),u}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,g=e.y-o.y,x=e.z-o.z,m=i.x-o.x,y=i.y-o.y,S=i.z-o.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(h),_,v,C,T,E,I,L,U,O,z,k,Y;if(M>=b&&M>=w?(C=l,I=d,O=p,Y=m,l>=0?(_=c,v=h,T=f,E=u,L=g,U=x,z=y,k=S):(_=h,v=c,T=u,E=f,L=x,U=g,z=S,k=y)):b>=w?(C=c,I=f,O=g,Y=y,c>=0?(_=h,v=l,T=u,E=d,L=x,U=p,z=S,k=m):(_=l,v=h,T=d,E=u,L=p,U=x,z=m,k=S)):(C=h,I=u,O=x,Y=S,h>=0?(_=l,v=c,T=d,E=f,L=p,U=g,z=m,k=y):(_=c,v=l,T=f,E=d,L=g,U=p,z=y,k=m)),C===0)return null;let H=_/C,$=v/C,nt=1/C,st=T-H*I,Ot=E-$*I,Z=L-H*O,dt=U-$*O,pt=z-H*Y,Et=k-$*Y,ut=pt*dt-Et*Z,Yt=st*Et-Ot*pt,Fe=Z*Ot-dt*st;if(s){if(ut<0||Yt<0||Fe<0)return null}else if((ut<0||Yt<0||Fe<0)&&(ut>0||Yt>0||Fe>0))return null;let Zt=ut+Yt+Fe;if(Zt===0)return null;let de=nt*(ut*I+Yt*O+Fe*Y);return(Zt>0?de<0:de>0)?null:this.at(de/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nd=new le,Rr=new To,lc=new Bi,Ud=new D,cc=new D,hc=new D,uc=new D,Fd=new D,Od=new D,Bd=new D,fc=new lt,dc=new lt,pc=new lt,rf=new Ae,mc=new Ae,kd=new D,gc=new D,we=class extends Ke{constructor(t=new ke,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){mc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(rf.fromBufferAttribute(o[c],e),a?mc.addScaledVector(rf,d):mc.addScaledVector(rf.sub(i),d))}i.add(mc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(lc.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(lc,Ud)===null||Rr.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=o[x.materialIndex],y=Math.max(x.start,u.start),S=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let M=y,b=S;M<b;M+=3){let w=a.getX(M),_=a.getX(M+1),v=a.getX(M+2);s=xc(this,m,t,i,c,h,d,w,_,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let x=p,m=g;x<m;x+=3){let y=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);s=xc(this,o,t,i,c,h,d,y,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=o[x.materialIndex],y=Math.max(x.start,u.start),S=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let M=y,b=S;M<b;M+=3){let w=M,_=M+1,v=M+2;s=xc(this,m,t,i,c,h,d,w,_,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let x=p,m=g;x<m;x+=3){let y=x,S=x+1,M=x+2;s=xc(this,o,t,i,c,h,d,y,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Ex(n,t,e,i,s,r,o,a){let l;if(t.side===bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===nr,a),l===null)return null;gc.copy(a),gc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(gc);return c<e.near||c>e.far?null:{distance:c,point:gc.clone(),object:n}}function xc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,cc),n.getVertexAttribute("position",l,hc),n.getVertexAttribute("position",c,uc);let h=Ex(n,t,e,i,cc,hc,uc,kd);if(h){let d=new D;Ca.getBarycoord(kd,cc,hc,uc,d),s&&(n.getVertexAttribute("uv",a,fc),n.getVertexAttribute("uv",l,dc),n.getVertexAttribute("uv",c,pc),h.uv=new lt().addScaledVector(fc,d.x).addScaledVector(dc,d.y).addScaledVector(pc,d.z)),r&&(n.getVertexAttribute("uv1",a,fc),n.getVertexAttribute("uv1",l,dc),n.getVertexAttribute("uv1",c,pc),h.uv1=new lt().addScaledVector(fc,d.x).addScaledVector(dc,d.y).addScaledVector(pc,d.z)),o&&(n.getVertexAttribute("normal",a,Fd),n.getVertexAttribute("normal",l,Od),n.getVertexAttribute("normal",c,Bd),h.normal=new D().addScaledVector(Fd,d.x).addScaledVector(Od,d.y).addScaledVector(Bd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ca.getNormal(cc,hc,uc,f.normal),h.face=f,h.barycoord=d}return h}var da=new Ae,zd=new Ae,Gd=new Ae,Vd=new Ae,pa=new Ae,_c=new D,of=new Bi,Hd=new le,af=new To,Ia=class extends we{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_c),this.boundingSphere.expandByPoint(_c)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),of.copy(this.boundingSphere),of.applyMatrix4(s),t.ray.intersectsSphere(of)!==!1&&(Hd.copy(s).invert(),af.copy(t.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&af.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,af)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(pa.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,pa),i.x=pa.x,i.y=pa.y,i.z=pa.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;zd.fromBufferAttribute(s.attributes.skinIndex,t),Gd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(da.copy(e),e.set(0,0,0,0)):(da.set(e.x,e.y,e.z,1),e.set(0,0,0)),da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gd.getComponent(r);if(o!==0){let a=zd.getComponent(r);Vd.copy(da).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Vd,o)}}return e.isVector4&&(e.w=da.w),e.applyMatrix4(this.bindMatrixInverse)}},Ao=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Eo=class extends Sn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Xe,h=Xe,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new le,Rx=new le,Pa=class n{constructor(t=[],e=[]){this.uuid=rr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new le;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Rx;Wd.multiplyMatrices(a,e[r]),Wd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Eo(e,t,t,Si,Ln);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Xt("Skeleton: No bone found with UUID:",r),o=new Ao),this.bones.push(o),this.boneInverses.push(new le().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Ro=class extends si{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},uo=new le,Xd=new le,yc=[],qd=new Vn,Cx=new le,ma=new we,ga=new Bi,ki=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ro(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,uo),qd.copy(t.boundingBox).applyMatrix4(uo),this.boundingBox.union(qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,uo),ga.copy(t.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,uo),Xd.multiplyMatrices(i,uo),ma.matrixWorld=Xd,ma.raycast(t,yc);for(let o=0,a=yc.length;o<a;o++){let l=yc[o];l.instanceId=r,l.object=this,e.push(l)}yc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,xh,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cr=new Bi,Ix=new lt(.5,.5),vc=new D,Ks=class{constructor(t=new ii,e=new ii,i=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],g=r[9],x=r[10],m=r[11],y=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,u-h,m-p,b-y).normalize(),s[1].setComponents(c+o,u+h,m+p,b+y).normalize(),s[2].setComponents(c+a,u+d,m+g,b+S).normalize(),s[3].setComponents(c-a,u-d,m-g,b-S).normalize(),i)s[4].setComponents(l,f,x,M).normalize(),s[5].setComponents(c-l,u-f,m-x,b-M).normalize();else if(s[4].setComponents(c-l,u-f,m-x,b-M).normalize(),e===_i)s[5].setComponents(c+l,u+f,m+x,b+M).normalize();else if(e===yo)s[5].setComponents(l,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=Ix.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vc.x=s.normal.x>0?t.max.x:t.min.x,vc.y=s.normal.y>0?t.max.y:t.min.y,vc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new le,Hc=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ks),i[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ks),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Co=class extends ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wc=new D,Xc=new D,Zd=new le,xa=new To,Mc=new Bi,lf=new D,Jd=new D,qc=class extends Ke{constructor(t=new ke,e=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Wc.fromBufferAttribute(e,s-1),Xc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Wc.distanceTo(Xc);t.setAttribute("lineDistance",new jt(i,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,t.ray.intersectsSphere(Mc)===!1)return;Zd.copy(s).invert(),xa.copy(t.ray).applyMatrix4(Zd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,x=p-1;g<x;g+=c){let m=h.getX(g),y=h.getX(g+1),S=Sc(this,t,xa,l,m,y,g);S&&e.push(S)}if(this.isLineLoop){let g=h.getX(p-1),x=h.getX(u),m=Sc(this,t,xa,l,g,x,p-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,x=p-1;g<x;g+=c){let m=Sc(this,t,xa,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=Sc(this,t,xa,l,p-1,u,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Wc.fromBufferAttribute(a,s),Xc.fromBufferAttribute(a,r),e.distanceSqToSegment(Wc,Xc,lf,Jd)>i)return;lf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(lf);if(!(c<t.near||c>t.far))return{distance:c,point:Jd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var $d=new D,Kd=new D,La=class extends qc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)$d.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$d.distanceTo(Kd);t.setAttribute("lineDistance",new jt(i,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Da=class extends Sn{constructor(t=[],e=Rs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends Sn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Sn{constructor(t,e,i=Vi,s,r,o,a=Xe,l=Xe,c,h=ns,d=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new So(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends zi{constructor(t,e=Vi,i=Rs,s,r,o=Xe,a=Xe,l,c=ns){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ua=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function p(g,x,m,y,S,M,b,w,_,v,C){let T=M/_,E=b/v,I=M/2,L=b/2,U=w/2,O=_+1,z=v+1,k=0,Y=0,H=new D;for(let $=0;$<z;$++){let nt=$*E-L;for(let st=0;st<O;st++){let Ot=st*T-I;H[g]=Ot*y,H[x]=nt*S,H[m]=U,c.push(H.x,H.y,H.z),H[g]=0,H[x]=0,H[m]=w>0?1:-1,h.push(H.x,H.y,H.z),d.push(st/_),d.push(1-$/v),k+=1}}for(let $=0;$<v;$++)for(let nt=0;nt<_;nt++){let st=f+nt+O*$,Ot=f+nt+O*($+1),Z=f+(nt+1)+O*($+1),dt=f+(nt+1)+O*$;l.push(st,Ot,dt),l.push(Ot,Z,dt),Y+=6}a.addGroup(u,Y,C),u+=Y,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var As=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,g=[],x=i/2,m=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(u,2));function y(){let M=new D,b=new D,w=0,_=(e-t)/i;for(let v=0;v<=r;v++){let C=[],T=v/r,E=T*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,U=L*l+a,O=Math.sin(U),z=Math.cos(U);b.x=E*O,b.y=-T*i+x,b.z=E*z,d.push(b.x,b.y,b.z),M.set(O,_,z).normalize(),f.push(M.x,M.y,M.z),u.push(L,1-T),C.push(p++)}g.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let T=g[C][v],E=g[C+1][v],I=g[C+1][v+1],L=g[C][v+1];(t>0||C!==0)&&(h.push(T,E,L),w+=3),(e>0||C!==r-1)&&(h.push(E,I,L),w+=3)}c.addGroup(m,w,0),m+=w}function S(M){let b=p,w=new lt,_=new D,v=0,C=M===!0?t:e,T=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,x*T,0),f.push(0,T,0),u.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let U=I/s*l+a,O=Math.cos(U),z=Math.sin(U);_.x=C*z,_.y=x*T,_.z=C*O,d.push(_.x,_.y,_.z),f.push(0,T,0),w.x=O*.5+.5,w.y=z*.5*T+.5,u.push(w.x,w.y),p++}for(let I=0;I<s;I++){let L=b+I,U=E+I;M===!0?h.push(U,U+1,L):h.push(U+1,U,L),v+=3}c.addGroup(m,v,M===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fa=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new D,M=new D,b=new D;for(let w=0;w<e.length;w+=3)u(e[w+0],S),u(e[w+1],M),u(e[w+2],b),l(S,M,b,y)}function l(y,S,M,b){let w=b+1,_=[];for(let v=0;v<=w;v++){_[v]=[];let C=y.clone().lerp(M,v/w),T=S.clone().lerp(M,v/w),E=w-v;for(let I=0;I<=E;I++)I===0&&v===w?_[v][I]=C:_[v][I]=C.clone().lerp(T,I/E)}for(let v=0;v<w;v++)for(let C=0;C<2*(w-v)-1;C++){let T=Math.floor(C/2);C%2===0?(f(_[v][T+1]),f(_[v+1][T]),f(_[v][T])):(f(_[v][T+1]),f(_[v+1][T+1]),f(_[v+1][T]))}}function c(y){let S=new D;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new D;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=x(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;o.push(M,1-b)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],b=o[y+4],w=Math.max(S,M,b),_=Math.min(S,M,b);w>.9&&_<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,S){let M=y*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let y=new D,S=new D,M=new D,b=new D,w=new lt,_=new lt,v=new lt;for(let C=0,T=0;C<r.length;C+=9,T+=6){y.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),v.set(o[T+4],o[T+5]),b.copy(y).add(S).add(M).divideScalar(3);let E=x(b);g(w,T+0,y,E),g(_,T+2,S,E),g(v,T+4,M,E)}}function g(y,S,M,b){b<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=b/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Oa=class n extends Fa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,l=new le;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ue(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Io=class extends oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends Io{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var jd=new D,Qd=new D,cf=new Qf,hf=new Qf,uf=new Qf,Po=class extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qd.subVectors(s[0],s[1]).add(s[0]),c=Qd);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),cf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,g,x),hf.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,g,x),uf.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,g,x)}else this.curveType==="catmullrom"&&(cf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),hf.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),uf.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(cf.calc(l),hf.calc(l),uf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Px(n,t){let e=1-n;return e*e*t}function Lx(n,t){return 2*(1-n)*n*t}function Dx(n,t){return n*n*t}function Ma(n,t,e,i){return Px(n,t)+Lx(n,e)+Dx(n,i)}function Nx(n,t){let e=1-n;return e*e*e*t}function Ux(n,t){let e=1-n;return 3*e*e*n*t}function Fx(n,t){return 3*(1-n)*n*n*t}function Ox(n,t){return n*n*n*t}function Sa(n,t,e,i,s){return Nx(n,t)+Ux(n,e)+Fx(n,i)+Ox(n,s)}var Ba=class extends oi{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sa(t,s.x,r.x,o.x,a.x),Sa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends oi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sa(t,s.x,r.x,o.x,a.x),Sa(t,s.y,r.y,o.y,a.y),Sa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends oi{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends oi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends oi{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ma(t,s.x,r.x,o.x),Ma(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends oi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ma(t,s.x,r.x,o.x),Ma(t,s.y,r.y,o.y),Ma(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(tp(a,l.x,c.x,h.x,d.x),tp(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Po,CubicBezierCurve:Ba,CubicBezierCurve3:Zc,EllipseCurve:Io,LineCurve:ka,LineCurve3:Jc,QuadraticBezierCurve:za,QuadraticBezierCurve3:Ga,SplineCurve:Va}),Kc=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new $c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ka(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new za(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ba(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Va(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Io(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lo=class extends Ha{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ha().fromJSON(s))}return this}};function Bx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=jp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Hx(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=n[f],p=n[f+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Wa(r,o,e,a,l,c,0),o}function jp(n,t,e,i,s){let r;if(s===t_(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ep(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ep(o/i|0,n[o],n[o+1],r);return r&&Do(r,r.next)&&(qa(r),r=r.next),r}function Pr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Do(e,e.next)||We(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Wa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Zx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?zx(n,i,s,r):kx(n)){t.push(l.i,n.i,c.i),qa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Gx(Pr(n),t),Wa(n,t,e,i,s,r,2)):o===2&&Vx(n,t,e,i,s,r):Wa(Pr(n),t,e,i,s,r,1);break}}}function kx(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&_a(s,a,r,l,o,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),p=Math.min(h,d,f),g=Math.max(a,l,c),x=Math.max(h,d,f),m=_f(u,p,t,e,i),y=_f(g,x,t,e,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=m&&M&&M.z<=y;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&_a(a,h,l,d,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=g&&M.y>=p&&M.y<=x&&M!==s&&M!==o&&_a(a,h,l,d,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&_a(a,h,l,d,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=g&&M.y>=p&&M.y<=x&&M!==s&&M!==o&&_a(a,h,l,d,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Gx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Do(i,s)&&tm(i,e,e.next,s)&&Xa(i,s)&&Xa(s,i)&&(t.push(i.i,e.i,s.i),qa(e),qa(e.next),e=n=s),e=e.next}while(e!==n);return Pr(e)}function Vx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kx(o,a)){let l=em(o,a);o=Pr(o,o.next),l=Pr(l,l.next),Wa(o,t,e,i,s,r,0),Wa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Hx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=jp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push($x(c))}s.sort(Wx);for(let r=0;r<s.length;r++)e=Xx(s[r],e);return e}function Wx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Xx(n,t){let e=qx(n,t);if(!e)return t;let i=em(e,n);return Pr(i,i.next),Pr(e,e.next)}function qx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Do(n,e))return e;do{if(Do(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Qp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Xa(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Yx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Yx(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function Zx(n,t,e,i){let s=n;do s.z===0&&(s.z=_f(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jx(s)}function Jx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function _f(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $x(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Qp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function _a(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Qp(n,t,e,i,s,r,o,a)}function Kx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!jx(n,t)&&(Xa(n,t)&&Xa(t,n)&&Qx(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||Do(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Do(n,t){return n.x===t.x&&n.y===t.y}function tm(n,t,e,i){let s=wc(We(n,t,e)),r=wc(We(n,t,i)),o=wc(We(e,i,n)),a=wc(We(e,i,t));return!!(s!==r&&o!==a||s===0&&bc(n,e,t)||r===0&&bc(n,i,t)||o===0&&bc(e,n,i)||a===0&&bc(e,t,i))}function bc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wc(n){return n>0?1:n<0?-1:0}function jx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&tm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xa(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function Qx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function em(n,t){let e=yf(n.i,n.x,n.y),i=yf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ep(n,t,e,i){let s=yf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var vf=class{static triangulate(t,e,i=2){return Bx(t,e,i)}},Ir=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];np(t),ip(i,t);let o=t.length;e.forEach(np);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ip(i,e[l]);let a=vf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function np(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ip(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ya=class n extends ke{constructor(t=new Lo([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:e_,S,M=!1,b,w,_,v;if(m){S=m.getSpacedPoints(h),M=!0,f=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,tt),w=new D,_=new D,v=new D}f||(x=0,u=0,p=0,g=0);let C=a.extractPoints(c),T=C.shape,E=C.holes;!Ir.isClockWise(T)&&(T=T.reverse());for(let tt=0,_t=E.length;tt<_t;tt++){let ft=E[tt];Ir.isClockWise(ft)&&(E[tt]=ft.reverse())}function L(tt){let ft=10000000000000001e-36,Ut=tt[0];for(let wt=1;wt<=tt.length;wt++){let ae=wt%tt.length,Ht=tt[ae],me=Ht.x-Ut.x,ye=Ht.y-Ut.y,Ee=me*me+ye*ye,B=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Ut.x),Math.abs(Ut.y)),en=ft*B*B;if(Ee<=en){tt.splice(ae,1),wt--;continue}Ut=Ht}}L(T),E.forEach(L);let U=E.length,O=T;for(let tt=0;tt<U;tt++){let _t=E[tt];T=T.concat(_t)}function z(tt,_t,ft){return _t||Kt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(_t,ft)}let k=T.length;function Y(tt,_t,ft){let Ut,wt,ae,Ht=tt.x-_t.x,me=tt.y-_t.y,ye=ft.x-tt.x,Ee=ft.y-tt.y,B=Ht*Ht+me*me,en=Ht*Ee-me*ye;if(Math.abs(en)>Number.EPSILON){let ge=Math.sqrt(B),De=Math.sqrt(ye*ye+Ee*Ee),mt=_t.x-me/ge,Je=_t.y+Ht/ge,Jt=ft.x-Ee/De,ie=ft.y+ye/De,P=((Jt-mt)*Ee-(ie-Je)*ye)/(Ht*Ee-me*ye);Ut=mt+Ht*P-tt.x,wt=Je+me*P-tt.y;let A=Ut*Ut+wt*wt;if(A<=2)return new lt(Ut,wt);ae=Math.sqrt(A/2)}else{let ge=!1;Ht>Number.EPSILON?ye>Number.EPSILON&&(ge=!0):Ht<-Number.EPSILON?ye<-Number.EPSILON&&(ge=!0):Math.sign(me)===Math.sign(Ee)&&(ge=!0),ge?(Ut=-me,wt=Ht,ae=Math.sqrt(B)):(Ut=Ht,wt=me,ae=Math.sqrt(B/2))}return new lt(Ut/ae,wt/ae)}let H=[];for(let tt=0,_t=O.length,ft=_t-1,Ut=tt+1;tt<_t;tt++,ft++,Ut++)ft===_t&&(ft=0),Ut===_t&&(Ut=0),H[tt]=Y(O[tt],O[ft],O[Ut]);let $=[],nt,st=H.concat();for(let tt=0,_t=U;tt<_t;tt++){let ft=E[tt];nt=[];for(let Ut=0,wt=ft.length,ae=wt-1,Ht=Ut+1;Ut<wt;Ut++,ae++,Ht++)ae===wt&&(ae=0),Ht===wt&&(Ht=0),nt[Ut]=Y(ft[Ut],ft[ae],ft[Ht]);$.push(nt),st=st.concat(nt)}let Ot;if(x===0)Ot=Ir.triangulateShape(O,E);else{let tt=[],_t=[];for(let ft=0;ft<x;ft++){let Ut=ft/x,wt=u*Math.cos(Ut*Math.PI/2),ae=p*Math.sin(Ut*Math.PI/2)+g;for(let Ht=0,me=O.length;Ht<me;Ht++){let ye=z(O[Ht],H[Ht],ae);Yt(ye.x,ye.y,-wt),Ut===0&&tt.push(ye)}for(let Ht=0,me=U;Ht<me;Ht++){let ye=E[Ht];nt=$[Ht];let Ee=[];for(let B=0,en=ye.length;B<en;B++){let ge=z(ye[B],nt[B],ae);Yt(ge.x,ge.y,-wt),Ut===0&&Ee.push(ge)}Ut===0&&_t.push(Ee)}}Ot=Ir.triangulateShape(tt,_t)}let Z=Ot.length,dt=p+g;for(let tt=0;tt<k;tt++){let _t=f?z(T[tt],st[tt],dt):T[tt];M?(_.copy(b.normals[0]).multiplyScalar(_t.x),w.copy(b.binormals[0]).multiplyScalar(_t.y),v.copy(S[0]).add(_).add(w),Yt(v.x,v.y,v.z)):Yt(_t.x,_t.y,0)}for(let tt=1;tt<=h;tt++)for(let _t=0;_t<k;_t++){let ft=f?z(T[_t],st[_t],dt):T[_t];M?(_.copy(b.normals[tt]).multiplyScalar(ft.x),w.copy(b.binormals[tt]).multiplyScalar(ft.y),v.copy(S[tt]).add(_).add(w),Yt(v.x,v.y,v.z)):Yt(ft.x,ft.y,d/h*tt)}for(let tt=x-1;tt>=0;tt--){let _t=tt/x,ft=u*Math.cos(_t*Math.PI/2),Ut=p*Math.sin(_t*Math.PI/2)+g;for(let wt=0,ae=O.length;wt<ae;wt++){let Ht=z(O[wt],H[wt],Ut);Yt(Ht.x,Ht.y,d+ft)}for(let wt=0,ae=E.length;wt<ae;wt++){let Ht=E[wt];nt=$[wt];for(let me=0,ye=Ht.length;me<ye;me++){let Ee=z(Ht[me],nt[me],Ut);M?Yt(Ee.x,Ee.y+S[h-1].y,S[h-1].x+ft):Yt(Ee.x,Ee.y,d+ft)}}}pt(),Et();function pt(){let tt=s.length/3;if(f){let _t=0,ft=k*_t;for(let Ut=0;Ut<Z;Ut++){let wt=Ot[Ut];Fe(wt[2]+ft,wt[1]+ft,wt[0]+ft)}_t=h+x*2,ft=k*_t;for(let Ut=0;Ut<Z;Ut++){let wt=Ot[Ut];Fe(wt[0]+ft,wt[1]+ft,wt[2]+ft)}}else{for(let _t=0;_t<Z;_t++){let ft=Ot[_t];Fe(ft[2],ft[1],ft[0])}for(let _t=0;_t<Z;_t++){let ft=Ot[_t];Fe(ft[0]+k*h,ft[1]+k*h,ft[2]+k*h)}}i.addGroup(tt,s.length/3-tt,0)}function Et(){let tt=s.length/3,_t=0;ut(O,_t),_t+=O.length;for(let ft=0,Ut=E.length;ft<Ut;ft++){let wt=E[ft];ut(wt,_t),_t+=wt.length}i.addGroup(tt,s.length/3-tt,1)}function ut(tt,_t){let ft=tt.length;for(;--ft>=0;){let Ut=ft,wt=ft-1;wt<0&&(wt=tt.length-1);for(let ae=0,Ht=h+x*2;ae<Ht;ae++){let me=k*ae,ye=k*(ae+1),Ee=_t+Ut+me,B=_t+wt+me,en=_t+wt+ye,ge=_t+Ut+ye;Zt(Ee,B,en,ge)}}}function Yt(tt,_t,ft){l.push(tt),l.push(_t),l.push(ft)}function Fe(tt,_t,ft){de(tt),de(_t),de(ft);let Ut=s.length/3,wt=y.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);be(wt[0]),be(wt[1]),be(wt[2])}function Zt(tt,_t,ft,Ut){de(tt),de(_t),de(Ut),de(_t),de(ft),de(Ut);let wt=s.length/3,ae=y.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);be(ae[0]),be(ae[1]),be(ae[3]),be(ae[1]),be(ae[2]),be(ae[3])}function de(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function be(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return n_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $c[s.type]().fromJSON(s)),new n(i,t.options)}},e_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],g=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-d),new lt(f,1-p),new lt(g,1-m)]:[new lt(a,1-l),new lt(h,1-d),new lt(u,1-p),new lt(x,1-m)]}};function n_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lr=class n extends ke{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,f=new lt,u=new D,p=new D,g=new D,x=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-x,u.z=m*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:x=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-x,u.z=m*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(p)}for(let y=0;y<=e;y++){let S=i+y*h*s,M=Math.sin(S),b=Math.cos(S);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*b,o.push(d.x,d.y,d.z),f.x=y/e,f.y=w/(t.length-1),a.push(f.x,f.y);let _=l[3*w+0]*M,v=l[3*w+1],C=l[3*w+0]*b;c.push(_,v,C)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let M=S+y*t.length,b=M,w=M+t.length,_=M+t.length+1,v=M+1;r.push(b,w,v),r.push(_,v,w)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Za=class n extends Fa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ln=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let y=m*f-o;for(let S=0;S<c;S++){let M=S*d-r;p.push(M,-y,0),g.push(0,0,1),x.push(S/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let S=y+c*m,M=y+c*(m+1),b=y+1+c*(m+1),w=y+1+c*m;u.push(S,M,w),u.push(M,b,w)}this.setIndex(u),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ja=class n extends ke{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new D,p=new lt;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let m=r+x/i*o;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let g=0;g<s;g++){let x=g*(i+1);for(let m=0;m<i;m++){let y=m+x,S=y,M=y+i+1,b=y+i+2,w=y+1;a.push(S,M,w),a.push(M,b,w)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $a=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,f=new D,u=[],p=[],g=[],x=[];for(let m=0;m<=i;m++){let y=[],S=m/i,M=o+S*a,b=t*Math.cos(M),w=Math.sqrt(t*t-b*b),_=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let C=v/e,T=s+C*r;d.x=-w*Math.cos(T),d.y=b,d.z=w*Math.sin(T),p.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),x.push(C+_,1-S),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let S=h[m][y+1],M=h[m][y],b=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&u.push(S,M,w),(m!==i-1||l<Math.PI)&&u.push(M,b,w)}this.setIndex(u),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ka=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new D,u=new D,p=new D;for(let g=0;g<=i;g++){let x=o+g/i*a;for(let m=0;m<=s;m++){let y=m/s*r;u.x=(t+e*Math.cos(x))*Math.cos(y),u.y=(t+e*Math.cos(x))*Math.sin(y),u.z=e*Math.sin(x),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(g/i)}}for(let g=1;g<=i;g++)for(let x=1;x<=s;x++){let m=(s+1)*g+x-1,y=(s+1)*(g-1)+x-1,S=(s+1)*(g-1)+x,M=(s+1)*g+x;l.push(m,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ja=class n extends ke{constructor(t=new Ga(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new lt,h=new D,d=[],f=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(u,2));function g(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),y(),m()}function x(S){h=t.getPointAt(S/e,h);let M=o.normals[S],b=o.binormals[S];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,v=Math.sin(_),C=-Math.cos(_);l.x=C*M.x+v*b.x,l.y=C*M.y+v*b.y,l.z=C*M.z+v*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let M=1;M<=s;M++){let b=(s+1)*(S-1)+(M-1),w=(s+1)*S+(M-1),_=(s+1)*S+M,v=(s+1)*(S-1)+M;p.push(b,w,v),p.push(w,_,v)}}function y(){for(let S=0;S<=e;S++)for(let M=0;M<=s;M++)c.x=S/e,c.y=M/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new $c[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(sp(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=zr(n[e]);for(let s in i)t[s]=i[s]}return t}function sp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function i_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function t0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var nm={clone:zr,merge:Dn},s_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s_,this.fragmentShader=r_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=i_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jc=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qa=class extends ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qc=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},th=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gf:r=t,a=2*e-i;break;case xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:o=t,l=2*i-e;break;case xf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),g=p*p,x=g*p,m=-f*x+2*f*g-f*p,y=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*p+1,S=(-1-u)*x+(1.5+u)*g+.5*p,M=u*x-u*g;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+y*o[c+b]+S*o[l+b]+M*o[d+b];return r}},nh=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},ih=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sh=class extends js{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),g=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*g+o[l+x]*p;return r}let f=a*2,u=t-1;for(let p=0;p!==a;++p){let g=o[c+p],x=o[l+p],m=u*f+p*2,y=d[m],S=d[m+1],M=t*f+p*2,b=h[M],w=h[M+1],_=a_(i,e,y,b,s);r[p]=im(_,g,S,w,x)}return r}};function im(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function o_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function a_(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=im(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=o_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Tc(t.settings)&&(i.settings={inTangents:fo(t.settings.inTangents,Array),outTangents:fo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case Cc:e=this.InterpolantFactoryMethodSmooth;break;case pf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return pf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Tc(this.settings)&&(rp(this.settings.inTangents,t),rp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Tc(this.settings)&&(op(this.settings.inTangents,t),op(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let g=e[d+p];if(g!==e[f+p]||g!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function op(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=kc;var Qs=class extends ai{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=ba;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};rh.prototype.ValueTypeName="color";var oh=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};oh.prototype.ValueTypeName="number";var ah=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},tl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends ai{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=ba;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};lh.prototype.ValueTypeName="vector";var ch=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sm=new ch,hh=class{constructor(t){this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hh.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Dr=class extends No{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ff=new le,ap=new D,lp=new D,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ff.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ff,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===yo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ff)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ac=new D,Ec=new Jn,Qi=new D,nl=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ac,Ec,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ac,Ec,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Js=new D,cp=new lt,hp=new lt,Zn=class extends nl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,cp,hp),e.subVectors(hp,cp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mf=class extends el{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends No{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gi=class extends nl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sf=class extends el{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var po=-90,mo=1,Uo=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(po,mo,t,e);s.layers=this.layers,this.add(s);let r=new Zn(po,mo,t,e);r.layers=this.layers,this.add(r);let o=new Zn(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new Zn(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new Zn(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new Zn(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},uh=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var e0="\\[\\]\\.:\\/",l_=new RegExp("["+e0+"]","g"),n0="[^"+e0+"]",c_="[^"+e0.replace("\\.","")+"]",h_=/((?:WC+[\/:])*)/.source.replace("WC",n0),u_=/(WCOD+)?/.source.replace("WCOD",c_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",n0),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",n0),p_=new RegExp("^"+h_+u_+f_+d_+"$"),m_=["material","materials","bones","map"],Rc=["__proto__","constructor","prototype"],bf=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(t){let e=p_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);m_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rc.includes(i)||Rc.includes(e.objectIndex)||Rc.includes(s)||Rc.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=bf;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r3=new Float32Array(1);var wf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function i0(n,t,e,i){let s=g_(i);switch(e){case Hf:return n*t;case xh:return n*t/s.components*s.byteLength;case _h:return n*t/s.components*s.byteLength;case sr:return n*t*2/s.components*s.byteLength;case yh:return n*t*2/s.components*s.byteLength;case Wf:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case vh:return n*t*4/s.components*s.byteLength;case ol:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:case wh:return Math.max(n,16)*Math.max(t,8)/4;case Mh:case bh:return Math.max(n,8)*Math.max(t,8)/2;case Th:case Ah:case Rh:case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eh:case hl:case Ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xh:case qh:case Yh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zh:case Jh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ul:case $h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g_(n){switch(n){case Kn:case kf:return{byteLength:1,components:1};case Bo:case zf:case Hi:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Vi:case ph:case Ln:return{byteLength:4,components:1};case Gf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Am(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function b_(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I_=`#ifdef USE_AOMAP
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
#endif`,P_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L_=`#ifdef USE_BATCHING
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
#endif`,D_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,B_=`#ifdef USE_BUMPMAP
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y_=`#define PI 3.141592653589793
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
} // validated`,Z_=`vec3 transformedNormal = objectNormal;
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
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ey=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hy=`#ifdef USE_GRADIENTMAP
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
}`,uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,py=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,my=`#ifdef USE_ANISOTROPY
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
#endif`,gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,My=`uniform sampler2D dfgLUT;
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
}`,Sy=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oy=`#if defined( USE_MORPHCOLORS )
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
#endif`,By=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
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
#endif`,zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$y=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wv=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Iv=`#if DEPTH_PACKING == 3200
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
}`,Pv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define TOON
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
}`,$v=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,t2=`uniform vec3 color;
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
}`,e2=`uniform float rotation;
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
}`,n2=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:w_,alphahash_pars_fragment:T_,alphamap_fragment:A_,alphamap_pars_fragment:E_,alphatest_fragment:R_,alphatest_pars_fragment:C_,aomap_fragment:I_,aomap_pars_fragment:P_,batching_pars_vertex:L_,batching_vertex:D_,begin_vertex:N_,beginnormal_vertex:U_,bsdfs:F_,iridescence_fragment:O_,bumpmap_pars_fragment:B_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:z_,clipping_planes_pars_vertex:G_,clipping_planes_vertex:V_,color_fragment:H_,color_pars_fragment:W_,color_pars_vertex:X_,color_vertex:q_,common:Y_,defaultnormal_vertex:Z_,displacementmap_pars_vertex:J_,displacementmap_vertex:$_,emissivemap_fragment:K_,emissivemap_pars_fragment:j_,colorspace_fragment:Q_,colorspace_pars_fragment:ty,envmap_fragment:ey,envmap_common_pars_fragment:ny,envmap_pars_fragment:iy,envmap_pars_vertex:sy,envmap_physical_pars_fragment:my,envmap_vertex:ry,fog_vertex:oy,fog_pars_vertex:ay,fog_fragment:ly,fog_pars_fragment:cy,gradientmap_pars_fragment:hy,lightmap_pars_fragment:uy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:dy,lights_pars_begin:py,lights_toon_fragment:gy,lights_toon_pars_fragment:xy,lights_phong_fragment:_y,lights_phong_pars_fragment:yy,lights_physical_fragment:vy,lights_physical_pars_fragment:My,lights_fragment_begin:Sy,lights_fragment_maps:by,lights_fragment_end:wy,lightprobes_pars_fragment:Ty,logdepthbuf_fragment:Ay,logdepthbuf_pars_fragment:Ey,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Cy,map_fragment:Iy,map_pars_fragment:Py,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Fy,morphcolor_vertex:Oy,morphnormal_vertex:By,morphtarget_pars_vertex:ky,morphtarget_vertex:zy,normal_fragment_begin:Gy,normal_fragment_maps:Vy,normal_pars_fragment:Hy,normal_pars_vertex:Wy,normal_vertex:Xy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:Jy,iridescence_pars_fragment:$y,opaque_fragment:Ky,packing:jy,premultiplied_alpha_fragment:Qy,project_vertex:tv,dithering_fragment:ev,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:ov,shadowmap_vertex:av,shadowmask_pars_fragment:lv,skinbase_vertex:cv,skinning_pars_vertex:hv,skinning_vertex:uv,skinnormal_vertex:fv,specularmap_fragment:dv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:xv,transmission_pars_fragment:_v,uv_pars_fragment:yv,uv_pars_vertex:vv,uv_vertex:Mv,worldpos_vertex:Sv,background_vert:bv,background_frag:wv,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Ev,cube_frag:Rv,depth_vert:Cv,depth_frag:Iv,distance_vert:Pv,distance_frag:Lv,equirect_vert:Dv,equirect_frag:Nv,linedashed_vert:Uv,linedashed_frag:Fv,meshbasic_vert:Ov,meshbasic_frag:Bv,meshlambert_vert:kv,meshlambert_frag:zv,meshmatcap_vert:Gv,meshmatcap_frag:Vv,meshnormal_vert:Hv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:qv,meshphysical_vert:Yv,meshphysical_frag:Zv,meshtoon_vert:Jv,meshtoon_frag:$v,points_vert:Kv,points_frag:jv,shadow_vert:Qv,shadow_frag:t2,sprite_vert:e2,sprite_frag:n2},gl=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Nr});r.uniforms.tEquirect.value=e;let o=new we(s,r),a=e.minFilter;return e.minFilter===Or&&(e.minFilter=Mn),new Uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Qh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new we(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rs||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tu(n,t,e){return new gl(n,{minFilter:Or,generateMipmaps:t,type:Hi,colorSpace:wa,depthBuffer:e})}function Go(n,t,e){return new mn({name:n,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:bn,blending:Nr,depthTest:!1,depthWrite:!1})}function rm(n){return Go(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function om(n){return Go(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i2=256,am=256,s2=512,o0=class{constructor(t){this._cubeMapGenerator=new Qh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dl(6/r),16),i2),a=Math.min(2*o,am),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=tu(o,!1,!1),i.texture.minFilter=Mn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r2());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),am),s2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r2(){return Go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ls={basic:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Dn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Dn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Qt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Dn([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Dn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Dn([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Dn([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Dn([It.common,It.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Dn([It.lights,It.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ls.physical={uniforms:Dn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Kh={r:0,b:0,g:0},o2=new le,Em=new re;Em.set(-1,0,0,0,1,0,0,0,1);function a2(n,t,e,i,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,p=null;function g(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Rs||_===ir||_===sl||_===rl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=x(b):w=t.get(w)}return w}function x(b){let w=b.background,_=u.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(b,_));let v=b.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==v){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new o0(n)),_.renderTarget=p.fromTexture(w,v,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function m(b){let w=!1,_=g(b);_===null?S(o,a):_&&_.isColor&&(S(_,1),w=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,w){let _=g(w);_&&_.isCubeTexture?(c===void 0&&(c=new we(new $n(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:zr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o2.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=Me.getTransfer(_.colorSpace)!==Ie,(h!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new we(new ln(2,2),new mn({name:"BackgroundMaterial",uniforms:zr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Me.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,w){b.getRGB(Kh,t0(n)),e.buffers.color.setClear(Kh.r,Kh.g,Kh.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:m,addToRenderList:y,dispose:M}}function l2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(E,I,L,U,O){let z=!1,k=d(E,U,L,I);r!==k&&(r=k,c(r.object)),z=u(E,U,L,O),z&&p(E,U,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(E,I,L,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function d(E,I,L,U){let O=U.wireframe===!0,z=i[I.id];z===void 0&&(z={},i[I.id]=z);let k=E.isInstancedMesh===!0?E.id:0,Y=z[k];Y===void 0&&(Y={},z[k]=Y);let H=Y[L.id];H===void 0&&(H={},Y[L.id]=H);let $=H[O];return $===void 0&&($=f(l()),H[O]=$),$}function f(E){let I=[],L=[],U=[];for(let O=0;O<e;O++)I[O]=0,L[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:E,attributes:{},index:null}}function u(E,I,L,U){let O=r.attributes,z=I.attributes,k=0,Y=L.getAttributes();for(let H in Y)if(Y[H].location>=0){let nt=O[H],st=z[H];if(st===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function p(E,I,L,U){let O={},z=I.attributes,k=0,Y=L.getAttributes();for(let H in Y)if(Y[H].location>=0){let nt=z[H];nt===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor));let st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),O[H]=st,k++}r.attributes=O,r.attributesNum=k,r.index=U}function g(){let E=r.newAttributes;for(let I=0,L=E.length;I<L;I++)E[I]=0}function x(E){m(E,0)}function m(E,I){let L=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;L[E]=1,U[E]===0&&(n.enableVertexAttribArray(E),U[E]=1),O[E]!==I&&(n.vertexAttribDivisor(E,I),O[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==E[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function S(E,I,L,U,O,z,k){k===!0?n.vertexAttribIPointer(E,I,L,O,z):n.vertexAttribPointer(E,I,L,U,O,z)}function M(E,I,L,U){g();let O=U.attributes,z=L.getAttributes(),k=I.defaultAttributeValues;for(let Y in z){let H=z[Y];if(H.location>=0){let $=O[Y];if($===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&($=E.instanceColor)),$!==void 0){let nt=$.normalized,st=$.itemSize,Ot=t.get($);if(Ot===void 0)continue;let Z=Ot.buffer,dt=Ot.type,pt=Ot.bytesPerElement,Et=dt===n.INT||dt===n.UNSIGNED_INT||$.gpuType===ph;if($.isInterleavedBufferAttribute){let ut=$.data,Yt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Fe=$.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Zt=0;Zt<H.locationSize;Zt++)m(H.location+Zt,ut.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Zt=0;Zt<H.locationSize;Zt++)x(H.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Zt=0;Zt<H.locationSize;Zt++)S(H.location+Zt,st/H.locationSize,dt,nt,Yt*pt,(Fe+st/H.locationSize*Zt)*pt,Et)}else{if($.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)m(H.location+ut,$.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ut=0;ut<H.locationSize;ut++)x(H.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ut=0;ut<H.locationSize;ut++)S(H.location+ut,st/H.locationSize,dt,nt,st*pt,st/H.locationSize*ut*pt,Et)}}else if(k!==void 0){let nt=k[Y];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(H.location,nt);break;case 3:n.vertexAttrib3fv(H.location,nt);break;case 4:n.vertexAttrib4fv(H.location,nt);break;default:n.vertexAttrib1fv(H.location,nt)}}}}y()}function b(){C();for(let E in i){let I=i[E];for(let L in I){let U=I[L];for(let O in U){let z=U[O];for(let k in z)h(z[k].object),delete z[k];delete U[O]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let L in I){let U=I[L];for(let O in U){let z=U[O];for(let k in z)h(z[k].object),delete z[k];delete U[O]}}delete i[E.id]}function _(E){for(let I in i){let L=i[I];for(let U in L){let O=L[U];if(O[E.id]===void 0)continue;let z=O[E.id];for(let k in z)h(z[k].object),delete z[k];delete O[E.id]}}}function v(E){for(let I in i){let L=i[I],U=E.isInstancedMesh===!0?E.id:0,O=L[U];if(O!==void 0){for(let z in O){let k=O[z];for(let Y in k)h(k[Y].object),delete k[Y];delete O[z]}delete L[U],Object.keys(L).length===0&&delete i[I]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function c2(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function h2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let v=_===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==Ln&&!v&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:w}}function u2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ii,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,x=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let y=r?0:i,S=y*4,M=m.clippingState||null;l.value=M,M=h(p,f,S,u);for(let b=0;b!==S;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=u+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,M=u;S!==g;++S,M+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}var lm=256,f2=3,d2=20,Rm=256,Cm=16,p2=3,m2=new D,g2=new Qt,or=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=m2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(g2));let x=new Uo(i,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lm,dl(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===ir?this._setSize(t.image.length===0?lm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=tu(t,!1,!1),i=Math.log2(t)-f2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x2(),this._integrationMaterial=_2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-p2)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Rm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function x2(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rm}u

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
	`)}function _2(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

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
	`)}function y2(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d2}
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
	`)}function v2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===sl||u===rl)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new gl(p.height);return g.fromEquirectangularTexture(n,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===sl||u===rl,g=u===Rs||u===ir;if(p||g){let x=e.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new or(n)),x=p?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new or(n)),x=p?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function a(f,u){return u===sl?f.mapping=Rs:u===rl&&(f.mapping=ir),f}function l(f){let u=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function M2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&es("WebGLRenderer: "+i+" extension not supported."),s}}}function S2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let x in g)t.update(g[x],n.ARRAY_BUFFER)}function d(p){let g=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let y=g!==null?g.count:x.count-1,S=x.count>=65535?wo:$s,M=new S(Math.ceil(y/3)*6,1),b=M.array;if(g!==null){let _=g.array;m=g.version;for(let v=0,C=0;v<y;v+=3){let T=_[v+0],E=_[v+1],I=_[v+2];b[C++]=T,b[C++]=E,b[C++]=E,b[C++]=I,b[C++]=I,b[C++]=T}}else{m=x.version;for(let _=0,v=0;_<y;_+=3){let C=_+0,T=_+1,E=_+2;b[v++]=C,b[v++]=T,b[v++]=T,b[v++]=E,b[v++]=E,b[v++]=C}}M.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function f(p){let g=r.get(p);if(g){let x=p.index;x!==null&&g.version<x.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function b2(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*o,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let g=0;for(let x=0;x<u;x++)g+=f[x];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function T2(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let C=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*b*4*d),_=new Ea(w,M,b,d);_.type=Ln,_.needsUpdate=!0;let v=S*4;for(let T=0;T<d;T++){let E=x[T],I=m[T],L=y[T],U=M*b*4*T;for(let O=0;O<E.count;O++){let z=O*v;u===!0&&(s.fromBufferAttribute(E,O),w[U+z+0]=s.x,w[U+z+1]=s.y,w[U+z+2]=s.z,w[U+z+3]=0),p===!0&&(s.fromBufferAttribute(I,O),w[U+z+4]=s.x,w[U+z+5]=s.y,w[U+z+6]=s.z,w[U+z+7]=0),g===!0&&(s.fromBufferAttribute(L,O),w[U+z+8]=s.x,w[U+z+9]=s.y,w[U+z+10]=s.z,w[U+z+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new lt(M,b)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function A2(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var E2={[Pf]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[Df]:"CINEON_TONE_MAPPING",[Fr]:"ACES_FILMIC_TONE_MAPPING",[Uf]:"AGX_TONE_MAPPING",[Ff]:"NEUTRAL_TONE_MAPPING",[Nf]:"CUSTOM_TONE_MAPPING"};function R2(n,t,e,i,s,r){let o=new Gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ke;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let d=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,d),u=new Gi(-1,1,1,-1,0,1),p=null,g=null,x=!1,m,y=null,S=[],M=!1,b=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let v=0;v<S.length;v++){let C=S[v];C.setSize&&C.setSize(w,_)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let _=o.width,v=o.height;S.length>0&&a===null&&(a=new Gn(_,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(_,v,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(T=>T.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new zi(_,v),r===!0&&(c.format=os,c.type=Br)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let T=0;T<S.length;T++){let E=S[T];E.setSize&&E.setSize(_,v),C&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,_){if(x||w.toneMapping===rs&&S.length===0)return!1;if(y=_,_!==null){let v=_.width,C=_.height;(o.width!==v||o.height!==C)&&this.setSize(v,C)}return M===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=rs,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,x=!0;let _=performance.now(),v=(_-b)/1e3;b=_;let C=o,T=a;for(let E=0;E<S.length;E++){let I=S[E];I.enabled!==!1&&(I.render(w,T,C,v),I.needsSwap!==!1&&(C=T,T=T===a?l:a))}if(p!==w.outputColorSpace||g!==w.toneMapping){p=w.outputColorSpace,g=w.toneMapping,d.defines={},Me.getTransfer(p)===Ie&&(d.defines.SRGB_TRANSFER="");let E=E2[g];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(f,u),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Im=new Sn,Pm=new zi(1,1),Lm=new Na(1),Dm=new Ea,Nm=new Vc,Um=new Da,cm=[],hm=[],um=new Float32Array(16),fm=new Float32Array(9),dm=new Float32Array(4);function Vo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cm[s];if(r===void 0&&(r=new Float32Array(s),cm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eu(n,t){let e=hm[t];e===void 0&&(e=new Int32Array(t),hm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function C2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function P2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function L2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function D2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;dm.set(i),n.uniformMatrix2fv(this.addr,!1,dm),hn(e,i)}}function N2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;fm.set(i),n.uniformMatrix3fv(this.addr,!1,fm),hn(e,i)}}function U2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;um.set(i),n.uniformMatrix4fv(this.addr,!1,um),hn(e,i)}}function F2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function O2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function B2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function k2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function z2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function G2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function V2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function H2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function nu(n){return n.version===0&&(n.compareFunction=Yf,n.needsUpdate=!0),n}function W2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nu(Pm):r=Im,e.setTexture2D(t||r,s)}function X2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nm,s)}function q2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nu(Lm):r=Um,e.setTextureCube(t||r,s)}function Y2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dm,s)}function Z2(n){switch(n){case 5126:return C2;case 35664:return I2;case 35665:return P2;case 35666:return L2;case 35674:return D2;case 35675:return N2;case 35676:return U2;case 5124:case 35670:return F2;case 35667:case 35671:return O2;case 35668:case 35672:return B2;case 35669:case 35673:return k2;case 5125:return z2;case 36294:return G2;case 36295:return V2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}function J2(n,t){n.uniform1fv(this.addr,t)}function $2(n,t){let e=Vo(t,this.size,2);n.uniform2fv(this.addr,e)}function K2(n,t){let e=Vo(t,this.size,3);n.uniform3fv(this.addr,e)}function j2(n,t){let e=Vo(t,this.size,4);n.uniform4fv(this.addr,e)}function Q2(n,t){let e=Vo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tM(n,t){let e=Vo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function eM(n,t){let e=Vo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nM(n,t){n.uniform1iv(this.addr,t)}function iM(n,t){n.uniform2iv(this.addr,t)}function sM(n,t){n.uniform3iv(this.addr,t)}function rM(n,t){n.uniform4iv(this.addr,t)}function oM(n,t){n.uniform1uiv(this.addr,t)}function aM(n,t){n.uniform2uiv(this.addr,t)}function lM(n,t){n.uniform3uiv(this.addr,t)}function cM(n,t){n.uniform4uiv(this.addr,t)}function hM(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nu(Pm):o=Im;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function uM(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nm,r[o])}function fM(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nu(Lm):o=Um;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function dM(n,t,e){let i=this.cache,s=t.length,r=eu(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dm,r[o])}function pM(n){switch(n){case 5126:return J2;case 35664:return $2;case 35665:return K2;case 35666:return j2;case 35674:return Q2;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}var a0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z2(e.type)}},l0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pM(e.type)}},c0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},s0=/(\w+)(\])?(\[|\.)?/g;function pm(n,t){n.seq.push(t),n.map[t.id]=t}function mM(n,t,e){let i=n.name,s=i.length;for(s0.lastIndex=0;;){let r=s0.exec(i),o=s0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pm(e,c===void 0?new a0(a,n,t):new l0(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new c0(a),pm(e,d)),e=d}}}var ko=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);mM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function mm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gM=37297,xM=0;function _M(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gm=new re;function yM(n){Me._getMatrix(gm,Me.workingColorSpace,n);let t=`mat3( ${gm.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_M(n.getShaderSource(t),a)}else return r}function vM(n,t){let e=yM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var MM={[Pf]:"Linear",[Lf]:"Reinhard",[Df]:"Cineon",[Fr]:"ACESFilmic",[Uf]:"AgX",[Ff]:"Neutral",[Nf]:"Custom"};function SM(n,t){let e=MM[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jh=new D;function bM(){Me.getLuminanceCoefficients(jh);let n=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function TM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function AM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ml(n){return n!==""}function _m(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ym(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function h0(n){return n.replace(EM,RM)}function RM(n,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return h0(e)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(n){return n.replace(CM,IM)}function IM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var PM={[Es]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function LM(n){return PM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DM={[ir]:"ENVMAP_MODE_REFRACTION"};function NM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":DM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UM={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function FM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":UM[n.combine]||"ENVMAP_BLENDING_NONE"}function OM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=LM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=NM(e),d=FM(e),f=wM(e),u=TM(r),p=s.createProgram(),g,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ml).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ml).join(`
`),x.length>0&&(x+=`
`)):(g=[Mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),x=[Mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?fe.tonemapping_pars_fragment:"",e.toneMapping!==rs?SM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,vM("linearToOutputTexel",e.outputColorSpace),bM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ml).join(`
`)),o=h0(o),o=_m(o,e),o=ym(o,e),a=h0(a),a=_m(a,e),a=ym(a,e),o=vm(o),a=vm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=m+g+o,S=m+x+a,M=mm(s,s.VERTEX_SHADER,y),b=mm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(b)||"",U=E.trim(),O=I.trim(),z=L.trim(),k=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,b);else{let H=xm(s,M,"vertex"),$=xm(s,b,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+H+`
`+$)}else U!==""?Xt("WebGLProgram: Program Info Log:",U):(O===""||z==="")&&(Y=!1);Y&&(T.diagnostics={runnable:k,programLog:U,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:x}})}s.deleteShader(M),s.deleteShader(b),_=new ko(s,p),v=AM(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,gM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var BM=0,u0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new f0(t),e.set(t,i)),i}},f0=class{constructor(t){this.id=BM++,this.code=t,this.usedTimes=0}};function kM(n){return n===sr||n===hl||n===ul}function zM(n,t,e,i,s,r){let o=new Ra,a=new u0,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,C,T,E,I){let L=T.fog,U=E.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||O,z),Y=f[_.type],H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,nt=$!==void 0?$.length:0,st=0;U.morphAttributes.position!==void 0&&(st=1),U.morphAttributes.normal!==void 0&&(st=2),U.morphAttributes.color!==void 0&&(st=3);let Ot,Z,dt,pt;if(Y){let Ct=ls[Y];Ot=Ct.vertexShader,Z=Ct.fragmentShader}else{Ot=_.vertexShader,Z=_.fragmentShader;let Ct=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Ct,he),dt=Ct.id,pt=he.id}let Et=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Yt=E.isInstancedMesh===!0,Fe=E.isBatchedMesh===!0,Zt=!!_.map,de=!!_.matcap,be=!!k,tt=be&&k.isPMREMTexture===!0,_t=!!_.aoMap,ft=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,ae=!!_.displacementMap,Ht=!!_.emissiveMap,me=!!_.metalnessMap,ye=!!_.roughnessMap,Ee=_.anisotropy>0,B=_.clearcoat>0,en=_.diffuseRoughness>0,ge=_.dispersion>0,De=_.retroreflectivity>0,mt=_.iridescence>0,Je=_.sheen>0,Jt=_.transmission>0,ie=Ee&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,A=B&&!!_.clearcoatNormalMap,G=B&&!!_.clearcoatRoughnessMap,rt=en&&!!_.diffuseRoughnessMap,Q=mt&&!!_.iridescenceMap,gt=mt&&!!_.iridescenceThicknessMap,Mt=Je&&!!_.sheenColorMap,K=Je&&!!_.sheenRoughnessMap,j=!!_.specularMap,yt=!!_.specularColorMap,Ft=!!_.specularIntensityMap,N=Jt&&!!_.transmissionMap,J=Jt&&!!_.thicknessMap,ot=!!_.gradientMap,ct=!!_.alphaMap,Tt=_.alphaTest>0,Rt=!!_.alphaHash,ee=!!_.extensions,at=rs;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(at=n.toneMapping);let ce=tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Gt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Ot,fragmentShader:Z,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Fe,batchingColor:Fe&&E._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&E.instanceColor!==null,instancingMorph:Yt&&E.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Zt,matcap:de,envMap:be,envMapMode:be&&k.mapping,envMapPMREM:tt,envMapMaxLod:tt?ce.length-1:null,envMapSize:tt?ce[0].width:null,aoMap:_t,lightMap:ft,bumpMap:Ut,normalMap:wt,displacementMap:ae,emissiveMap:Ht,normalMapObjectSpace:wt&&_.normalMapType===Op,normalMapTangentSpace:wt&&_.normalMapType===fl,packedNormalMap:wt&&_.normalMapType===fl&&kM(_.normalMap.format),metalnessMap:me,roughnessMap:ye,anisotropy:Ee,anisotropyMap:ie,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:en,diffuseRoughnessMap:rt,dispersion:ge,retroreflection:De,iridescence:mt,iridescenceMap:Q,iridescenceThicknessMap:gt,sheen:Je,sheenColorMap:Mt,sheenRoughnessMap:K,specularMap:j,specularColorMap:yt,specularIntensityMap:Ft,transmission:Jt,transmissionMap:N,thicknessMap:J,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Oo&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:Tt,alphaHash:Rt,combine:_.combine,mapUv:Zt&&u(_.map.channel),aoMapUv:_t&&u(_.aoMap.channel),lightMapUv:ft&&u(_.lightMap.channel),bumpMapUv:Ut&&u(_.bumpMap.channel),normalMapUv:wt&&u(_.normalMap.channel),displacementMapUv:ae&&u(_.displacementMap.channel),emissiveMapUv:Ht&&u(_.emissiveMap.channel),metalnessMapUv:me&&u(_.metalnessMap.channel),roughnessMapUv:ye&&u(_.roughnessMap.channel),anisotropyMapUv:ie&&u(_.anisotropyMap.channel),clearcoatMapUv:P&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(_.sheenRoughnessMap.channel),specularMapUv:j&&u(_.specularMap.channel),specularColorMapUv:yt&&u(_.specularColorMap.channel),specularIntensityMapUv:Ft&&u(_.specularIntensityMap.channel),transmissionMapUv:N&&u(_.transmissionMap.channel),thicknessMapUv:J&&u(_.thicknessMap.channel),alphaMapUv:ct&&u(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(wt||Ee),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(Zt||ct),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:st,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Zt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ht&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mi,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function g(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)v.push(C),v.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(x(v,_),m(v,_)),v.push(_.customProgramCacheKey),v.join()}function x(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let v=f[_.type],C;if(v){let T=ls[v];C=nm.clone(T.uniforms)}else C=_.uniforms;return C}function S(_,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new OM(n,v,_,s),c.push(C),h.set(v,C)),C}function M(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function GM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function VM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Sm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,g,x,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=x,y.group=m),t++,y}function l(f,u,p,g,x,m,y){y.reversedDepth===!0&&(x=-x);let S=a(f,u,p,g,x,m);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,u,p,g,x,m){let y=a(f,u,p,g,x,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||VM),i.length>1&&i.sort(u||Sm),s.length>1&&s.sort(u||Sm)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function HM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new bm,n.set(i,[o])):s>=r.length?(o=new bm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function WM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Qt};break;case"SpotLight":e={position:new D,direction:new D,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function XM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var qM=0;function YM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ZM(n){let t=new WM,e=XM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new le,o=new le;function a(c){let h=0,d=0,f=0,u=0,p=0,g=0,x=0,m=0,y=0,S=0,M=0,b=0,w=0,_=0,v=0,C=0;c.sort(YM);for(let E=0,I=c.length;E<I;E++){let L=c[E],U=L.color,O=L.intensity,z=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===sr?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*O,d+=U.g*O,f+=U.b*O;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=k;let nt=H.getViewportCount();for(let st=0;st<nt;st++)i.sunShadowMatrix[g+st]=H.getMatrix(st),i.sunShadowCascade[g+st]=H._cascadeData[st];g+=nt,p++}i.sun[u]=Y,u++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[x]=$,i.directionalShadowMap[x]=k,i.directionalShadowMatrix[x]=L.shadow.matrix,b++}i.directional[x]=Y,x++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(U).multiplyScalar(O),Y.distance=z,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[y]=Y;let H=L.shadow;if(L.map&&(i.spotLightMap[v]=L.map,v++,H.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=H.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=k,_++}y++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(U).multiplyScalar(O),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=Y,S++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let H=L.shadow,$=e.get(L);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(O),Y.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[M]=Y,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let T=i.hash;(T.sunLength!==u||T.directionalLength!==x||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==_||T.numSpotMaps!==v)&&(i.sun.length=u,i.directional.length=x,i.spot.length=y,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+v-C,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=C,T.sunLength=u,T.directionalLength=x,T.pointLength=m,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=_,T.numSpotMaps=v,i.version=qM++)}function l(c,h){let d=0,f=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(M.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function wm(n){let t=new ZM(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function JM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wm(n),t.set(s,[a])):r>=o.length?(a=new wm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var $M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,jM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],QM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Tm=new le,pl=new D,r0=new D;function tS(n,t,e){let i=new Ks,s=new lt,r=new lt,o=new Ae,a=new Qc,l=new th,c={},h=e.maxTextureSize,d={[nr]:bn,[bn]:nr,[Mi]:Mi},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:$M,fragmentShader:KM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new we(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(w,_,v){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===dp&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=n.getRenderTarget(),T=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Nr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=w.length;U<O;U++){let z=w[U],k=z.shadow;if(k===void 0){Xt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Fo){if(z.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Gn(s.x,s.y,{format:sr,type:Hi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new zi(s.x,s.y,Ln),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=ns,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xe,k.map.depthTexture.magFilter=Xe}else z.isPointLight?(k.map=new gl(s.x),k.map.depthTexture=new Na(s.x,Vi)):(k.map=new Gn(s.x,s.y),k.map.depthTexture=new zi(s.x,s.y,Vi)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=ns,this.type===Es?(k.map.depthTexture.compareFunction=H?qf:Xf,k.map.depthTexture.minFilter=Mn,k.map.depthTexture.magFilter=Mn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xe,k.map.depthTexture.magFilter=Xe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,v);let nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let st=0;st<$;st++){let Ot=k.getCamera(st);if(z.isPointLight){let Z=k.camera,dt=k.matrix,pt=z.distance||Z.far;pt!==Z.far&&(Z.far=pt,Z.updateProjectionMatrix()),pl.setFromMatrixPosition(z.matrixWorld),Z.position.copy(pl),r0.copy(Z.position),r0.add(jM[st]),Z.up.copy(QM[st]),Z.lookAt(r0),Z.updateMatrixWorld(),dt.makeTranslation(-pl.x,-pl.y,-pl.z),Tm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Tm,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,st),n.clear();else{st===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(st);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}i=k.getFrustum(st),M(_,v,Ot,z,nt,this.type)}k.isPointLightShadow!==!0&&this.type===Fo&&y(k,v),k.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(C,T,E)};function y(w,_){let v=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(s.x,s.y,{format:sr,type:Hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,v,f,g,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,v,u,g,null)}function S(w,_,v,C){let T=null,E=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)T=E;else if(T=v.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=T.uuid,L=_.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let O=U[L];O===void 0&&(O=T.clone(),U[L]=O,_.addEventListener("dispose",b)),T=O}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Fo?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=v}return T}function M(w,_,v,C,T,E){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Fo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let U=t.update(w),O=w.material;if(Array.isArray(O)){let z=U.groups;for(let k=0,Y=z.length;k<Y;k++){let H=z[k],$=O[H.materialIndex];if($&&$.visible){let nt=S(w,$,C,E);w.onBeforeShadow(n,w,_,v,U,nt,H),n.renderBufferDirect(v,null,U,nt,w,H),w.onAfterShadow(n,w,_,v,U,nt,H)}}}else if(O.visible){let z=S(w,O,C,E);w.onBeforeShadow(n,w,_,v,U,z,null),n.renderBufferDirect(v,null,U,z,w,null),w.onAfterShadow(n,w,_,v,U,z,null)}}let L=w.children;for(let U=0,O=L.length;U<O;U++)M(L[U],_,v,C,T,E)}function b(w){w.target.removeEventListener("dispose",b);for(let v in c){let C=c[v],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function eS(n,t){function e(){let N=!1,J=new Ae,ot=null,ct=new Ae(0,0,0,0);return{setMask:function(Tt){ot!==Tt&&!N&&(n.colorMask(Tt,Tt,Tt,Tt),ot=Tt)},setLocked:function(Tt){N=Tt},setClear:function(Tt,Rt,ee,at,ce){ce===!0&&(Tt*=at,Rt*=at,ee*=at),J.set(Tt,Rt,ee,at),ct.equals(J)===!1&&(n.clearColor(Tt,Rt,ee,at),ct.copy(J))},reset:function(){N=!1,ot=null,ct.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,ot=null,ct=null,Tt=null;return{setReversed:function(Rt){if(J!==Rt){let ee=t.get("EXT_clip_control");Rt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),J=Rt;let at=Tt;Tt=null,this.setClear(at)}},getReversed:function(){return J},setTest:function(Rt){Rt?ut(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(Rt){ot!==Rt&&!N&&(n.depthMask(Rt),ot=Rt)},setFunc:function(Rt){if(J&&(Rt=Zp[Rt]),ct!==Rt){switch(Rt){case Pc:n.depthFunc(n.NEVER);break;case Lc:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case xo:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Uc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=Rt}},setLocked:function(Rt){N=Rt},setClear:function(Rt){Tt!==Rt&&(Tt=Rt,J&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){N=!1,ot=null,ct=null,Tt=null,J=!1}}}function s(){let N=!1,J=null,ot=null,ct=null,Tt=null,Rt=null,ee=null,at=null,ce=null;return{setTest:function(Gt){N||(Gt?ut(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Gt){J!==Gt&&!N&&(n.stencilMask(Gt),J=Gt)},setFunc:function(Gt,Ct,he){(ot!==Gt||ct!==Ct||Tt!==he)&&(n.stencilFunc(Gt,Ct,he),ot=Gt,ct=Ct,Tt=he)},setOp:function(Gt,Ct,he){(Rt!==Gt||ee!==Ct||at!==he)&&(n.stencilOp(Gt,Ct,he),Rt=Gt,ee=Ct,at=he)},setLocked:function(Gt){N=Gt},setClear:function(Gt){ce!==Gt&&(n.clearStencil(Gt),ce=Gt)},reset:function(){N=!1,J=null,ot=null,ct=null,Tt=null,Rt=null,ee=null,at=null,ce=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,y=null,S=null,M=null,b=null,w=null,_=null,v=new Qt(0,0,0),C=0,T=!1,E=null,I=null,L=null,U=null,O=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Y>=2);let $=null,nt={},st=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),Z=new Ae().fromArray(st),dt=new Ae().fromArray(Ot);function pt(N,J,ot,ct){let Tt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(N,Rt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<ot;ee++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(J+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Rt}let Et={};Et[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(xo),wt(!1),ae(Tf),ut(n.CULL_FACE),ft(Nr);function ut(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Yt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Fe(N,J){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===J&&f[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),f[n.DRAW_FRAMEBUFFER]=J,f[n.READ_FRAMEBUFFER]=J,!0):f[N]===J?!1:(n.bindFramebuffer(N,J),f[N]=J,!0)}function Zt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function de(N,J){let ot=p,ct=!1;if(N){ot=u.get(J),ot===void 0&&(ot=[],u.set(J,ot));let Tt=N.textures;if(ot.length!==Tt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,ee=Tt.length;Rt<ee;Rt++)ot[Rt]=n.COLOR_ATTACHMENT0+Rt;ot.length=Tt.length,ct=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,ct=!0);ct&&n.drawBuffers(ot)}function be(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let tt={[Ur]:n.FUNC_ADD,[mp]:n.FUNC_SUBTRACT,[gp]:n.FUNC_REVERSE_SUBTRACT};tt[xp]=n.MIN,tt[_p]=n.MAX;let _t={[yp]:n.ZERO,[vp]:n.ONE,[Mp]:n.SRC_COLOR,[Cf]:n.SRC_ALPHA,[Ep]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[If]:n.ONE_MINUS_SRC_ALPHA,[Ap]:n.ONE_MINUS_DST_COLOR,[wp]:n.ONE_MINUS_DST_ALPHA,[Rp]:n.CONSTANT_COLOR,[Cp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,J,ot,ct,Tt,Rt,ee,at,ce,Gt){if(N===Nr){x===!0&&(Yt(n.BLEND),x=!1);return}if(x===!1&&(ut(n.BLEND),x=!0),N!==pp){if(N!==m||Gt!==T){if((y!==Ur||b!==Ur)&&(n.blendEquation(n.FUNC_ADD),y=Ur,b=Ur),Gt)switch(N){case Oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Af:n.blendFunc(n.ONE,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case Oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Af:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ef:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}S=null,M=null,w=null,_=null,v.set(0,0,0),C=0,m=N,T=Gt}return}Tt=Tt||J,Rt=Rt||ot,ee=ee||ct,(J!==y||Tt!==b)&&(n.blendEquationSeparate(tt[J],tt[Tt]),y=J,b=Tt),(ot!==S||ct!==M||Rt!==w||ee!==_)&&(n.blendFuncSeparate(_t[ot],_t[ct],_t[Rt],_t[ee]),S=ot,M=ct,w=Rt,_=ee),(at.equals(v)===!1||ce!==C)&&(n.blendColor(at.r,at.g,at.b,ce),v.copy(at),C=ce),m=N,T=!1}function Ut(N,J){N.side===Mi?Yt(n.CULL_FACE):ut(n.CULL_FACE);let ot=N.side===bn;J&&(ot=!ot),wt(ot),N.blending===Oo&&N.transparent===!1?ft(Nr):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ct=N.stencilWrite;a.setTest(ct),ct&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function ae(N){N!==up?(ut(n.CULL_FACE),N!==I&&(N===Tf?n.cullFace(n.BACK):N===fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),I=N}function Ht(N){N!==L&&(k&&n.lineWidth(N),L=N)}function me(N,J,ot){N?(ut(n.POLYGON_OFFSET_FILL),(U!==J||O!==ot)&&(U=J,O=ot,o.getReversed()&&(J=-J,ot=-ot),n.polygonOffset(J,ot))):Yt(n.POLYGON_OFFSET_FILL)}function ye(N){N?ut(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function Ee(N){N===void 0&&(N=n.TEXTURE0+z-1),$!==N&&(n.activeTexture(N),$=N)}function B(N,J,ot){ot===void 0&&($===null?ot=n.TEXTURE0+z-1:ot=$);let ct=nt[ot];ct===void 0&&(ct={type:void 0,texture:void 0},nt[ot]=ct),(ct.type!==N||ct.texture!==J)&&($!==ot&&(n.activeTexture(ot),$=ot),n.bindTexture(N,J||Et[N]),ct.type=N,ct.texture=J)}function en(){let N=nt[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function De(){try{n.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function mt(){try{n.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Je(){try{n.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function A(){try{n.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function rt(){try{n.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Q(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function gt(N,J){d[N]!==J&&(n.pixelStorei(N,J),d[N]=J)}function Mt(N){Z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function K(N){dt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function j(N,J){let ot=c.get(J);ot===void 0&&(ot=new WeakMap,c.set(J,ot));let ct=ot.get(N);ct===void 0&&(ct=n.getUniformBlockIndex(J,N.name),n.uniformBlockBinding(J,ct,ct),ot.set(N,ct))}function yt(N,J,ot){let Tt=c.get(J).get(N);l[Tt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,ot),l[Tt]=ot)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,nt={},f={},l={},u=new WeakMap,p=[],g=null,x=!1,m=null,y=null,S=null,M=null,b=null,w=null,_=null,v=new Qt(0,0,0),C=0,T=!1,E=null,I=null,L=null,U=null,O=null,Z.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Yt,bindFramebuffer:Fe,getBoundFramebuffer:Zt,drawBuffers:de,useProgram:be,setBlending:ft,setMaterial:Ut,setFlipSided:wt,setCullFace:ae,setLineWidth:Ht,setPolygonOffset:me,setScissorTest:ye,activeTexture:Ee,bindTexture:B,unbindTexture:en,compressedTexImage2D:ge,compressedTexImage3D:De,texImage2D:G,texImage3D:rt,pixelStorei:gt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:yt,texStorage2D:P,texStorage3D:A,texSubImage2D:mt,texSubImage3D:Je,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ie,scissor:Mt,viewport:K,reset:Ft}}function nS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,g=new FinalizationRegistry(P=>p.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return x?new OffscreenCanvas(P,A):Aa("canvas")}function y(P,A,G){let rt=1,Q=ie(P);if((Q.width>G||Q.height>G)&&(rt=G/Math.max(Q.width,Q.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(rt*Q.width),Mt=Math.floor(rt*Q.height);f===void 0&&(f=m(gt,Mt));let K=A?m(gt,Mt):f;return K.width=gt,K.height=Mt,K.getContext("2d").drawImage(P,0,0,gt,Mt),Xt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+gt+"x"+Mt+")."),K}else return"data"in P&&Xt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function S(P){return P.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,A,G,rt,Q,gt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Mt;rt&&(Mt=t.get("EXT_texture_norm16"),Mt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.R16_EXT),G===n.SHORT&&Mt&&(K=Mt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),A===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RG16_EXT),G===n.SHORT&&Mt&&(K=Mt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGB16_EXT),G===n.SHORT&&Mt&&(K=Mt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),A===n.RGBA){let j=gt?Ta:Me.getTransfer(Q);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=j===Ie?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGBA16_EXT),G===n.SHORT&&Mt&&(K=Mt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,A){let G;return P?A===null||A===Vi||A===Br?G=n.DEPTH24_STENCIL8:A===Ln?G=n.DEPTH32F_STENCIL8:A===Bo&&(G=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Br?G=n.DEPTH_COMPONENT24:A===Ln?G=n.DEPTH_COMPONENT32F:A===Bo&&(G=n.DEPTH_COMPONENT16),G}function v(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xe&&P.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=new WeakRef(P);i.get(P).__ref=A,p.add(A),g.register(P,A,A)}function T(P){let A=i.get(P).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function E(P){L(P.target)}function I(P){U(P.target)}function L(P){P.removeEventListener("dispose",E),T(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function U(P){P.removeEventListener("dispose",I),T(P),Y(P)}function O(){for(let P of p){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):L(A))}p.clear(),d.clear()}function z(P){let A=i.get(P);if(A.__webglInit===void 0)return;let G=P.source,rt=u.get(G);if(rt){let Q=rt[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(P),Object.keys(rt).length===0&&u.delete(G)}i.remove(P)}function k(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let G=P.source,rt=u.get(G);delete rt[A.__cacheKey],o.memory.textures--}function Y(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&L(G),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let gt=0;gt<A.__webglFramebuffer[Q].length;gt++)n.deleteFramebuffer(A.__webglFramebuffer[Q][gt]);else n.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[Q]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let rt=P.textures;for(let Q=0,gt=rt.length;Q<gt;Q++){let Mt=i.get(rt[Q]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(rt[Q])}i.remove(P)}let H=0;function $(){H=0}function nt(){return H}function st(P){H=P}function Ot(){let P=H;return P>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function Z(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function dt(P,A){let G=i.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let rt=P.image;if(rt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(G,P,A);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function pt(P,A){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ft(G,P,A);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function Et(P,A){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ft(G,P,A);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function ut(P,A){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Ut(G,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let Yt={[_o]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},Fe={[Xe]:n.NEAREST,[dh]:n.NEAREST_MIPMAP_NEAREST,[Bf]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Up]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},Zt={[kp]:n.NEVER,[Yf]:n.ALWAYS,[zp]:n.LESS,[Xf]:n.LEQUAL,[Gp]:n.EQUAL,[qf]:n.GEQUAL,[Vp]:n.GREATER,[Hp]:n.NOTEQUAL};function de(P,A){let G=A.magFilter,rt=A.minFilter;if(A.type===Ln&&A.format!==ns&&A.format!==os&&t.has("OES_texture_float_linear")===!1&&((G!==Xe||rt!==Xe&&rt!==dh)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Xe,rt=rt!==Xe&&rt!==Mn&&A.mipmaps.length>0?dh:Xe),n.texParameteri(P,n.TEXTURE_WRAP_S,Yt[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Yt[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Yt[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Fe[G]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Fe[rt]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xe||A.minFilter!==Bf&&A.minFilter!==Or||A.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function be(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E),C(A));let rt=A.source,Q=u.get(rt);Q===void 0&&(Q={},u.set(rt,Q));let gt=Z(A);if(gt!==P.__cacheKey){Q[gt]===void 0&&(Q[gt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[gt].usedTimes++;let Mt=Q[P.__cacheKey];Mt!==void 0&&(Q[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(A)),P.__cacheKey=gt,P.__webglTexture=Q[gt].texture}return G}function tt(P,A,G){return Math.floor(Math.floor(P/G)/A)}function _t(P,A,G,rt){let gt=P.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,rt,A.data);else{gt.sort((Ft,N)=>Ft.start-N.start);let Mt=0;for(let Ft=1;Ft<gt.length;Ft++){let N=gt[Mt],J=gt[Ft],ot=N.start+N.count,ct=tt(J.start,A.width,4),Tt=tt(N.start,A.width,4);J.start<=ot+1&&ct===Tt&&tt(J.start+J.count-1,A.width,4)===ct?N.count=Math.max(N.count,J.start+J.count-N.start):(++Mt,gt[Mt]=J)}gt.length=Mt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ft=0,N=gt.length;Ft<N;Ft++){let J=gt[Ft],ot=Math.floor(J.start/4),ct=Math.ceil(J.count/4),Tt=ot%A.width,Rt=Math.floor(ot/A.width),ee=ct,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,Rt,ee,at,G,rt,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function ft(P,A,G){let rt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=n.TEXTURE_3D);let Q=be(P,A),gt=A.source;e.bindTexture(rt,P.__webglTexture,n.TEXTURE0+G);let Mt=i.get(gt);if(gt.version!==Mt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let at=Me.getPrimaries(Me.workingColorSpace),ce=A.colorSpace===li?null:Me.getPrimaries(A.colorSpace),Gt=A.colorSpace===li||at===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let j=y(A.image,!1,s.maxTextureSize);j=Jt(A,j);let yt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),N=w(A.internalFormat,yt,Ft,A.normalized,A.colorSpace,A.isVideoTexture);de(rt,A);let J,ot=A.mipmaps,ct=A.isVideoTexture!==!0,Tt=Mt.__version===void 0||Q===!0,Rt=gt.dataReady,ee=v(A,j);if(A.isDepthTexture)N=_(A.format===os,A.type),Tt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,N,j.width,j.height,0,yt,Ft,null));else if(A.isDataTexture)if(ot.length>0){ct&&Tt&&e.texStorage2D(n.TEXTURE_2D,ee,N,ot[0].width,ot[0].height);for(let at=0,ce=ot.length;at<ce;at++)J=ot[at],ct?Rt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,yt,Ft,J.data):e.texImage2D(n.TEXTURE_2D,at,N,J.width,J.height,0,yt,Ft,J.data);A.generateMipmaps=!1}else ct?(Tt&&e.texStorage2D(n.TEXTURE_2D,ee,N,j.width,j.height),Rt&&_t(A,j,yt,Ft)):e.texImage2D(n.TEXTURE_2D,0,N,j.width,j.height,0,yt,Ft,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ct&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,N,ot[0].width,ot[0].height,j.depth);for(let at=0,ce=ot.length;at<ce;at++)if(J=ot[at],A.format!==Si)if(yt!==null)if(ct){if(Rt)if(A.layerUpdates.size>0){let Gt=i0(J.width,J.height,A.format,A.type);for(let Ct of A.layerUpdates){let he=J.data.subarray(Ct*Gt/J.data.BYTES_PER_ELEMENT,(Ct+1)*Gt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Ct,J.width,J.height,1,yt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,j.depth,yt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,N,J.width,J.height,j.depth,0,J.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,j.depth,yt,Ft,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,N,J.width,J.height,j.depth,0,yt,Ft,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ct&&Tt&&e.texStorage2D(n.TEXTURE_2D,ee,N,ot[0].width,ot[0].height);for(let at=0,ce=ot.length;at<ce;at++)J=ot[at],A.format!==Si?yt!==null?ct?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,yt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,at,N,J.width,J.height,0,J.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Rt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,yt,Ft,J.data):e.texImage2D(n.TEXTURE_2D,at,N,J.width,J.height,0,yt,Ft,J.data)}else if(A.isDataArrayTexture)if(ct){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,N,j.width,j.height,j.depth),Rt)if(A.layerUpdates.size>0){let at=i0(j.width,j.height,A.format,A.type);for(let ce of A.layerUpdates){let Gt=j.data.subarray(ce*at/j.data.BYTES_PER_ELEMENT,(ce+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,j.width,j.height,1,yt,Ft,Gt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,yt,Ft,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,yt,Ft,j.data);else if(A.isData3DTexture)ct?(Tt&&e.texStorage3D(n.TEXTURE_3D,ee,N,j.width,j.height,j.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,yt,Ft,j.data)):e.texImage3D(n.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,yt,Ft,j.data);else if(A.isFramebufferTexture){if(Tt)if(ct)e.texStorage2D(n.TEXTURE_2D,ee,N,j.width,j.height);else{let at=j.width,ce=j.height;for(let Gt=0;Gt<ee;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,N,at,ce,0,yt,Ft,null),at>>=1,ce>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),d.add(A),at.onpaint=he=>{let nn=he.changedElements;for(let Pi of d)nn.includes(Pi.image)&&(Pi.needsUpdate=!0)},at.requestPaint();return}let ce;try{ce=at.getElementImageDefaultSize(j)}catch(he){if(he.name!=="InvalidStateError")throw he;at.requestPaint();return}let Gt=Math.ceil(ce.width),Ct=Math.ceil(ce.height);if(Gt===0||Ct===0)return;(Tt||P.__width!==Gt||P.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Gt,P.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Gt,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ct&&Tt){let at=ie(ot[0]);e.texStorage2D(n.TEXTURE_2D,ee,N,at.width,at.height)}for(let at=0,ce=ot.length;at<ce;at++)J=ot[at],ct?Rt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,yt,Ft,J):e.texImage2D(n.TEXTURE_2D,at,N,yt,Ft,J);A.generateMipmaps=!1}else if(ct){if(Tt){let at=ie(j);e.texStorage2D(n.TEXTURE_2D,ee,N,at.width,at.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ft,j)}else e.texImage2D(n.TEXTURE_2D,0,N,yt,Ft,j);S(A)&&A.mipmapsAutoUpdate===!0&&M(rt),Mt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ut(P,A,G){if(A.image.length!==6)return;let rt=be(P,A),Q=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let gt=i.get(Q);if(Q.version!==gt.__version||rt===!0){e.activeTexture(n.TEXTURE0+G);let Mt=Me.getPrimaries(Me.workingColorSpace),K=A.colorSpace===li?null:Me.getPrimaries(A.colorSpace),j=A.colorSpace===li||Mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ft=A.image[0]&&A.image[0].isDataTexture,N=[];for(let Ct=0;Ct<6;Ct++)!yt&&!Ft?N[Ct]=y(A.image[Ct],!0,s.maxCubemapSize):N[Ct]=Ft?A.image[Ct].image:A.image[Ct],N[Ct]=Jt(A,N[Ct]);let J=N[0],ot=r.convert(A.format,A.colorSpace),ct=r.convert(A.type),Tt=w(A.internalFormat,ot,ct,A.normalized,A.colorSpace),Rt=A.isVideoTexture!==!0,ee=gt.__version===void 0||rt===!0,at=Q.dataReady,ce=v(A,J);de(n.TEXTURE_CUBE_MAP,A);let Gt;if(A.isDepthTexture){if(Tt=_(A.format===os,A.type),ee)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,J.width,J.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,J.width,J.height,0,ot,ct,null)}else if(yt){Rt&&ee&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Tt,J.width,J.height);for(let Ct=0;Ct<6;Ct++){Gt=N[Ct].mipmaps;for(let he=0;he<Gt.length;he++){let nn=Gt[he];A.format!==Si?ot!==null?Rt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,nn.width,nn.height,ot,nn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,Tt,nn.width,nn.height,0,nn.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,nn.width,nn.height,ot,ct,nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,Tt,nn.width,nn.height,0,ot,ct,nn.data)}}}else{if(Gt=A.mipmaps,Rt&&ee){Gt.length>0&&ce++;let Ct=ie(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Tt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ft){Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,N[Ct].width,N[Ct].height,ot,ct,N[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,N[Ct].width,N[Ct].height,0,ot,ct,N[Ct].data);for(let he=0;he<Gt.length;he++){let Pi=Gt[he].image[Ct].image;Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,Pi.width,Pi.height,ot,ct,Pi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,Tt,Pi.width,Pi.height,0,ot,ct,Pi.data)}}else{Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot,ct,N[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Tt,ot,ct,N[Ct]);for(let he=0;he<Gt.length;he++){let nn=Gt[he];Rt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,ot,ct,nn.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,Tt,ot,ct,nn.image[Ct])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),gt.__version=Q.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function wt(P,A,G,rt,Q,gt){let Mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=w(G.internalFormat,Mt,K,G.normalized,G.colorSpace),yt=i.get(A),Ft=i.get(G);if(Ft.__renderTarget=A,!yt.__hasExternalTextures){let N=Math.max(1,A.width>>gt),J=Math.max(1,A.height>>gt);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,gt,j,N,J,A.depth,0,Mt,K,null):e.texImage2D(Q,gt,j,N,J,0,Mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),mt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Q,Ft.__webglTexture,0,De(A)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,Q,Ft.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(P,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let rt=A.depthTexture,Q=rt&&rt.isDepthTexture?rt.type:null,gt=_(A.stencilBuffer,Q),Mt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(A),gt,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(A),gt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,gt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,P)}else{let rt=A.textures;for(let Q=0;Q<rt.length;Q++){let gt=rt[Q],Mt=r.convert(gt.format,gt.colorSpace),K=r.convert(gt.type),j=w(gt.internalFormat,Mt,K,gt.normalized,gt.colorSpace);mt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(A),j,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(A),j,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,j,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(P,A,G){let rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(A.depthTexture);Q.__renderTarget=A;let gt=rt?A.depthTexture.image[0]:A.depthTexture.image;(!Q.__webglTexture||gt.width!==A.width||gt.height!==A.height)&&(gt.width=A.width,gt.height=A.height,A.depthTexture.needsUpdate=!0),rt?ut(A.depthTexture,0):dt(A.depthTexture,0);let Mt=Q.__webglTexture,K=De(A),j=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,yt=A.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ns)mt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,j,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,yt,j,Mt,0);else if(A.depthTexture.format===os)mt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,j,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,yt,j,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(P){let A=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",Q)};rt.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=rt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)Ht(A.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Ht(A.__webglFramebuffer[0],P,0):Ht(A.__webglFramebuffer,P,0);else if(G){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=n.createRenderbuffer(),ae(A.__webglDepthbuffer[rt],P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,gt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ae(A.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(P,A,G){let rt=i.get(P);A!==void 0&&wt(rt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&me(P)}function Ee(P){let A=P.texture,G=i.get(P),rt=i.get(A);P.addEventListener("dispose",I),C(P);let Q=P.textures,gt=P.isWebGLCubeRenderTarget===!0,Mt=Q.length>1;if(Mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=A.version,o.memory.textures++),gt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let j=0;j<A.mipmaps.length;j++)G.__webglFramebuffer[K][j]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let K=0,j=Q.length;K<j;K++){let yt=i.get(Q[K]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&mt(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let yt=r.convert(j.format,j.colorSpace),Ft=r.convert(j.type),N=w(j.internalFormat,yt,Ft,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=De(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),de(n.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)wt(G.__webglFramebuffer[K][j],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else wt(G.__webglFramebuffer[K],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let K=0,j=Q.length;K<j;K++){let yt=Q[K],Ft=i.get(yt),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Ft.__webglTexture),de(N,yt),wt(G.__webglFramebuffer,P,yt,n.COLOR_ATTACHMENT0+K,N,0),S(yt)&&M(N)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),de(K,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)wt(G.__webglFramebuffer[j],P,A,n.COLOR_ATTACHMENT0,K,j);else wt(G.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,K,0);S(A)?M(K):A.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&me(P)}function B(P){let A=P.textures;for(let G=0,rt=A.length;G<rt;G++){let Q=A[G];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let gt=b(P),Mt=i.get(Q).__webglTexture;e.bindTexture(gt,Mt),M(gt),e.unbindTexture()}}}let en=[];function ge(P){if(P.samples>0){if(mt(P)===!1){let A=P.textures,G=P.width,rt=P.height,Q=n.COLOR_BUFFER_BIT,gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(P),K=A.length>1;if(K)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Ft=i.get(A[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,G,rt,0,0,G,rt,Q,n.NEAREST),l===!0&&(en.length=0,en.push(n.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&en.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Ft=i.get(A[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function De(P){return Math.min(s.maxSamples,P.samples)}function mt(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Je(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Jt(P,A){let G=P.colorSpace,rt=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==wa&&G!==li&&(Me.getTransfer(G)===Ie?(rt!==Si||Q!==Kn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",G)),A}function ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=st,this.setTexture2D=dt,this.setTexture2DArray=pt,this.setTexture3D=Et,this.setTextureCube=ut,this.rebindTextures=ye,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=mt,this.dispose=O}function iS(n,t){function e(i,s=li){let r,o=Me.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kf)return n.BYTE;if(i===zf)return n.SHORT;if(i===Bo)return n.UNSIGNED_SHORT;if(i===ph)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===Wf)return n.RGB;if(i===Si)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===xh)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===yh)return n.RG_INTEGER;if(i===vh)return n.RGBA_INTEGER;if(i===ol||i===al||i===ll||i===cl)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mh||i===Sh||i===bh||i===wh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Eh||i===Rh||i===Ch||i===hl||i===Ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rh)return r.COMPRESSED_R11_EAC;if(i===Ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hl)return r.COMPRESSED_RG11_EAC;if(i===Ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ph||i===Lh||i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Gh||i===Vh||i===Hh||i===Wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ph)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xh||i===qh||i===Yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xh)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zh||i===Jh||i===ul||i===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rS=`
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

}`,d0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:sS,fragmentShader:rS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p0=class extends is{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,g=typeof XRWebGLBinding<"u",x=new d0,m={},y=e.getContextAttributes(),S=null,M=null,b=[],w=[],_=new lt,v=null,C=null,T=new Zn;T.viewport=new Ae;let E=new Zn;E.viewport=new Ae;let I=[T,E],L=new uh,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=b[Z];return dt===void 0&&(dt=new bo,b[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=b[Z];return dt===void 0&&(dt=new bo,b[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=b[Z];return dt===void 0&&(dt=new bo,b[Z]=dt),dt.getHandSpace()};function z(Z){let dt=w.indexOf(Z.inputSource);if(dt===-1)return;let pt=b[dt];pt!==void 0&&(pt.update(Z.inputSource,Z.frame,c||o),pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<b.length;Z++){let dt=w[Z];dt!==null&&(w[Z]=null,b[Z].disconnect(dt))}U=null,O=null,x.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(S),u=null,f=null,d=null,s=null,M=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Et=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?os:ns,Et=y.stencil?Br:Vi);let Yt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:Si,type:Kn,depthTexture:new zi(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Gn(u.framebufferWidth,u.framebufferHeight,{format:Si,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(Z){for(let dt=0;dt<Z.removed.length;dt++){let pt=Z.removed[dt],Et=w.indexOf(pt);Et>=0&&(w[Et]=null,b[Et].disconnect(pt))}for(let dt=0;dt<Z.added.length;dt++){let pt=Z.added[dt],Et=w.indexOf(pt);if(Et===-1){for(let Yt=0;Yt<b.length;Yt++)if(Yt>=w.length){w.push(pt),Et=Yt;break}else if(w[Yt]===null){w[Yt]=pt,Et=Yt;break}if(Et===-1)break}let ut=b[Et];ut&&ut.connect(pt)}}function H(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,pt=Z.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),L.near=E.near=T.near=dt,L.far=E.far=T.far=pt,(U!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,O=L.far),L.layers.mask=Z.layers.mask|6,T.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let Et=Z.parent,ut=L.cameras;H(L,Et);for(let Yt=0;Yt<ut.length;Yt++)H(ut[Yt],Et);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,L,Et)};function $(Z,dt,pt){pt===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Mo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let nt=null;function st(Z,dt){if(h=dt.getViewerPose(c||o),p=dt,h!==null){let pt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Et=!1;pt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let Zt=0;Zt<pt.length;Zt++){let de=pt[Zt],be=null;if(u!==null)be=u.getViewport(de);else{let _t=d.getViewSubImage(f,de);be=_t.viewport,Zt===0&&(t.setRenderTargetTextures(M,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(M))}let tt=I[Zt];tt===void 0&&(tt=new Zn,tt.layers.enable(Zt),tt.viewport=new Ae,I[Zt]=tt),tt.matrix.fromArray(de.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(de.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(be.x,be.y,be.width,be.height),Zt===0&&(L.matrix.copy(tt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(tt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let Zt=d.getDepthInformation(pt[0]);Zt&&Zt.isValid&&Zt.texture&&x.init(Zt,s.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let Zt=0;Zt<pt.length;Zt++){let de=pt[Zt].camera;if(de){let be=m[de];be||(be=new Ua,m[de]=be);let tt=d.getCameraImage(de);be.sourceTexture=tt}}}}for(let pt=0;pt<b.length;pt++){let Et=w[pt],ut=b[pt];Et!==null&&ut!==void 0&&ut.update(Et,dt,c||o)}nt&&nt(Z,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Ot=new Am;Ot.setAnimationLoop(st),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},oS=new le,Fm=new re;Fm.set(-1,0,0,0,1,0,0,0,1);function aS(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,t0(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&u(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,y,S):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===bn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===bn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,M=y.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(oS.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Fm),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=S*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function u(x,m,y){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lS(n,t,e,i){let s={},r={};function o(y,S){let M=S.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",x));let b=S.program;i.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=n.createBuffer(),M=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,_=M.length;w<_;w++){let v=M[w];if(Array.isArray(v))for(let C=0,T=v.length;C<T;C++)h(v[C],w,C,b);else h(v,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,M,b){if(f(y,S,M,b)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let v=0;for(let C=0;C<_.length;C++){let T=_[C],E=g(T,!0);d(T,y.__data,v),v+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function d(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,b){let w=y.value,_=S+"_"+M;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let v=b[_],C=!1;for(let T=0;T<w.length;T++)u(w[T],v,T)===!0&&(C=!0);return C}return u(w,b,_)}function u(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let b=S[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,b=16;for(let _=0,v=S.length;_<v;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,E=C.length;T<E;T++){let I=C[T],L=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(S[_])||Array.isArray(I.value),O=M;for(let k=0,Y=L.length;k<Y;k++){let H=L[k],$=g(H,U),nt=M%b,st=nt%$.boundary,Ot=nt+st;M+=st,Ot!==0&&b-Ot<$.storage&&(M+=b-Ot),k===0&&(O=M),M+=$.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((M-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let w=M%b;return w>0&&(M+=b-w),y.__size=M,y.__cache={},this}function g(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(y){let S=y.target;S.removeEventListener("dispose",x),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var cS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function hS(){return as===null&&(as=new Eo(cS,16,16,sr,Hi),as.name="DFG_LUT",as.minFilter=Mn,as.magFilter=Mn,as.wrapS=ts,as.wrapT=ts,as.generateMipmaps=!1,as.needsUpdate=!0),as}var zo=class{constructor(t={}){let{canvas:e=Xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Kn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=u,x=new Set([vh,yh,_h]),m=new Set([Kn,Vi,Bo,Br,mh,gh]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,_=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,L=null,U=null,O=null;this._outputColorSpace=dn;let z=0,k=0,Y=null,H=-1,$=null,nt=new Ae,st=new Ae,Ot=null,Z=new Qt(0),dt=0,pt=e.width,Et=e.height,ut=1,Yt=null,Fe=null,Zt=new Ae(0,0,pt,Et),de=new Ae(0,0,pt,Et),be=!1,tt=new Ks,_t=new Hc,ft=!1,Ut=!1,wt=new le,ae=new D,Ht=new Ae,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ee(){return Y===null?ut:1}let B=i;function en(R,F){return e.getContext(R,F)}let ge,De,mt,Je,Jt,ie,P,A,G,rt,Q,gt,Mt,K,j,yt,Ft,N,J,ot,ct,Tt,Rt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),B===null){let F="webgl2";if(B=en(F,R),B===null)throw en(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(R){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Kt("WebGLRenderer: "+R.message),R}function ee(){ge=new M2(B),ge.init(),ct=new iS(B,ge),De=new h2(B,ge,t,ct),mt=new eS(B,ge),De.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),L=B.createFramebuffer(),U=B.createFramebuffer(),O=B.createFramebuffer(),Je=new w2(B),Jt=new GM,ie=new nS(B,ge,mt,Jt,De,ct,Je),P=new v2(T),A=new b_(B),Tt=new l2(B,A),G=new S2(B,A,Je,Tt),rt=new A2(B,G,A,Tt,Je),N=new T2(B,De,ie),j=new u2(Jt),Q=new zM(T,P,ge,De,Tt,j),gt=new aS(T,Jt),Mt=new HM,K=new JM(ge),Ft=new a2(T,P,mt,rt,p,l),yt=new tS(T,rt,De),Rt=new lS(B,Je,De,mt),J=new c2(B,ge,Je),ot=new b2(B,ge,Je),Je.programs=Q.programs,T.capabilities=De,T.extensions=ge,T.properties=Jt,T.renderLists=Mt,T.shadowMap=yt,T.state=mt,T.info=Je}g!==Kn&&(C=new R2(g,e.width,e.height,a,s,r));let at=new p0(T,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(R){R===void 0||R===ut||(ut=R,this.setSize(pt,Et,!1))},this.getSize=function(R){return R.set(pt,Et)},this.setSize=function(R,F,X=!0){if(at.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=R,Et=F,e.width=Math.floor(R*ut),e.height=Math.floor(F*ut),X===!0&&(e.style.width=R+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(pt*ut,Et*ut).floor()},this.setDrawingBufferSize=function(R,F,X){pt=R,Et=F,ut=X,e.width=Math.floor(R*X),e.height=Math.floor(F*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(g===Kn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(nt)},this.getViewport=function(R){return R.copy(Zt)},this.setViewport=function(R,F,X,V){R.isVector4?Zt.set(R.x,R.y,R.z,R.w):Zt.set(R,F,X,V),mt.viewport(nt.copy(Zt).multiplyScalar(Ee()).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,F,X,V){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,F,X,V),mt.scissor(st.copy(de).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){mt.setScissorTest(be=R)},this.setOpaqueSort=function(R){Yt=R},this.setTransparentSort=function(R){Fe=R},this.getClearColor=function(R){return R.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,X=!0){let V=0;if(R){let W=!1;if(Y!==null){let St=Y.texture.format;W=x.has(St)}if(W){let St=Y.texture.type,Bt=m.has(St),bt=Ft.getClearColor(),Pt=Ft.getClearAlpha(),qt=bt.r,ne=bt.g,ve=bt.b;Bt?(y[0]=qt,y[1]=ne,y[2]=ve,y[3]=Pt,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=qt,S[1]=ne,S[2]=ve,S[3]=Pt,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}F&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),C!==null&&C.dispose(),Ft.dispose(),Mt.dispose(),K.dispose(),ie.dispose(),Jt.dispose(),P.dispose(),rt.dispose(),G.dispose(),Tt.dispose(),Rt.dispose(),Q.dispose(),at.dispose(),at.removeEventListener("sessionstart",ud),at.removeEventListener("sessionend",fd),Sr.stop()};function ce(R){R.preventDefault(),$f("WebGLRenderer: Context Lost."),E=!0}function Gt(){$f("WebGLRenderer: Context Restored."),E=!1;let R=Je.autoReset,F=yt.enabled,X=yt.autoUpdate,V=yt.needsUpdate,W=yt.type;ee(),Je.autoReset=R,yt.enabled=F,yt.autoUpdate=X,yt.needsUpdate=V,yt.type=W}function Ct(R){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let F=R.target;F.removeEventListener("dispose",he),nn(F)}function nn(R){Pi(R),Jt.remove(R)}function Pi(R){let F=Jt.get(R).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,X,V,W,St){F===null&&(F=me);let Bt=W.isMesh&&W.matrixWorld.determinantAffine()<0,bt=Hg(R,F,X,V,W);mt.setMaterial(V,Bt);let Pt=X.index,qt=1;if(V.wireframe===!0){if(Pt=G.getWireframeAttribute(X),Pt===void 0)return;qt=2}let ne=X.drawRange,ve=X.attributes.position,zt=ne.start*qt,xe=(ne.start+ne.count)*qt;St!==null&&(zt=Math.max(zt,St.start*qt),xe=Math.min(xe,(St.start+St.count)*qt)),Pt!==null?(zt=Math.max(zt,0),xe=Math.min(xe,Pt.count)):ve!=null&&(zt=Math.max(zt,0),xe=Math.min(xe,ve.count));let $e=xe-zt;if($e<0||$e===1/0)return;Tt.setup(W,V,bt,X,Pt);let Ue,Ne=J;if(Pt!==null&&(Ue=A.get(Pt),Ne=ot,Ne.setIndex(Ue)),W.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*Ee()),Ne.setMode(B.LINES)):Ne.setMode(B.TRIANGLES);else if(W.isLine){let En=V.linewidth;En===void 0&&(En=1),mt.setLineWidth(En*Ee()),W.isLineSegments?Ne.setMode(B.LINES):W.isLineLoop?Ne.setMode(B.LINE_LOOP):Ne.setMode(B.LINE_STRIP)}else W.isPoints?Ne.setMode(B.POINTS):W.isSprite&&Ne.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let En=W._multiDrawStarts,kt=W._multiDrawCounts,zn=W._multiDrawCount,Re=Pt?A.get(Pt).bytesPerElement:1,br=Jt.get(V).currentProgram.getUniforms();for(let Rn=0;Rn<zn;Rn++)br.setValue(B,"_gl_DrawID",Rn),Ne.render(En[Rn]/Re,kt[Rn])}else if(W.isInstancedMesh)Ne.renderInstances(zt,$e,W.count);else if(X.isInstancedBufferGeometry){let En=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,kt=Math.min(X.instanceCount,En);Ne.renderInstances(zt,$e,kt)}else Ne.render(zt,$e)};function hd(R,F,X,V){I!==null&&R.isNodeMaterial&&I.setObject(V,R),ft===!0&&j.setState(R,X,!1),R.transparent===!0&&R.side===Mi&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,la(R,F,V),R.side=nr,R.needsUpdate=!0,la(R,F,V),R.side=Mi):la(R,F,V)}this.compile=function(R,F,X=null){X===null&&(X=R),I!==null&&I.renderStart(R,F,X),w=K.get(X),w.init(F),v.push(w),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),R!==X&&R.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Ut=this.localClippingEnabled,ft=j.init(this.clippingPlanes,Ut),ft===!0&&j.setGlobalState(this.clippingPlanes,F),I!==null&&yt.render(w.state.shadowsArray,X,F);let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let St=W.material;if(St)if(Array.isArray(St))for(let Bt=0;Bt<St.length;Bt++){let bt=St[Bt];hd(bt,X,F,W),V.add(bt)}else hd(St,X,F,W),V.add(St)}),w=v.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(R,F,X=null){let V=this.compile(R,F,X);return new Promise(W=>{function St(){if(V.forEach(function(Bt){let Pt=Jt.get(Bt).currentProgram;(Pt===void 0||Pt.isReady())&&V.delete(Bt)}),V.size===0){W(R);return}setTimeout(St,10)}ge.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Fu=null;function Gg(R){Fu&&Fu(R)}function ud(){Sr.stop()}function fd(){Sr.start()}let Sr=new Am;Sr.setAnimationLoop(Gg),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(R){Fu=R,at.setAnimationLoop(R),R===null?Sr.stop():Sr.start()},at.addEventListener("sessionstart",ud),at.addEventListener("sessionend",fd),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(R,F);let X=at.enabled===!0&&at.isPresenting===!0,V=C!==null&&(Y===null||X)&&C.begin(T,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,F,Y),w=K.get(R,v.length),w.init(F),w.state.textureUnits=ie.getTextureUnits(),v.push(w),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?_t.setFromArrayCamera(F):tt.setFromProjectionMatrix(wt,_i,F.reversedDepth),Ut=this.localClippingEnabled,ft=j.init(this.clippingPlanes,Ut),b=Mt.get(R,_.length),b.init(),_.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Bt=T.xr.getDepthSensingMesh();Bt!==null&&Ou(Bt,F,-1/0,T.sortObjects)}Ou(R,F,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Yt,Fe),ye=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ye&&Ft.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),ft===!0&&j.beginShadows();let W=w.state.shadowsArray;if(yt.render(W,R,F),ft===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){let Bt=b.opaque,bt=b.transmissive;if(w.setupLights(),F.isArrayCamera){let Pt=F.cameras;if(bt.length>0)for(let qt=0,ne=Pt.length;qt<ne;qt++){let ve=Pt[qt];pd(Bt,bt,R,ve)}ye&&Ft.render(R);for(let qt=0,ne=Pt.length;qt<ne;qt++){let ve=Pt[qt];dd(b,R,ve,ve.viewport)}}else bt.length>0&&pd(Bt,bt,R,F),ye&&Ft.render(R),dd(b,R,F)}Y!==null&&k===0&&(ie.updateMultisampleRenderTarget(Y),ie.updateRenderTargetMipmap(Y)),V&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,F),Tt.resetDefaultState(),H=-1,$=null,v.pop(),v.length>0?(w=v[v.length-1],ie.setTextureUnits(w.state.textureUnits),ft===!0&&j.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,I!==null&&I.renderEnd()};function Ou(R,F,X,V){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Bt=F.isArrayCamera?_t:tt;if(!R.frustumCulled||R.intersectsFrustum(Bt)){V&&Ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);let bt=rt.update(R),Pt=R.material;Pt.visible&&b.push(R,bt,Pt,X,Ht.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let Bt=F.isArrayCamera?_t:tt;if(!R.frustumCulled||R.intersectsFrustum(Bt)){let bt=rt.update(R),Pt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ht.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ht.copy(bt.boundingSphere.center)),Ht.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(Pt)){let qt=bt.groups;for(let ne=0,ve=qt.length;ne<ve;ne++){let zt=qt[ne],xe=Pt[zt.materialIndex];xe&&xe.visible&&b.push(R,bt,xe,X,Ht.z,zt,F)}}else Pt.visible&&b.push(R,bt,Pt,X,Ht.z,null,F)}}}let St=R.children;for(let Bt=0,bt=St.length;Bt<bt;Bt++)Ou(St[Bt],F,X,V)}function dd(R,F,X,V){let{opaque:W,transmissive:St,transparent:Bt}=R;w.setupLightsView(X),ft===!0&&j.setGlobalState(T.clippingPlanes,X),V&&mt.viewport(nt.copy(V)),W.length>0&&$l(W,F,X),St.length>0&&$l(St,F,X),Bt.length>0&&$l(Bt,F,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function pd(R,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let zt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Gn(1,1,{generateMipmaps:!0,type:zt?Hi:Kn,minFilter:Or,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let St=w.state.transmissionRenderTarget[V.id],Bt=V.viewport||nt;St.setSize(Bt.z*T.transmissionResolutionScale,Bt.w*T.transmissionResolutionScale);let bt=T.getRenderTarget(),Pt=T.getActiveCubeFace(),qt=T.getActiveMipmapLevel();T.setRenderTarget(St),T.getClearColor(Z),dt=T.getClearAlpha(),dt<1&&T.setClearColor(16777215,.5),T.clear(),ye&&Ft.render(X);let ne=T.toneMapping;T.toneMapping=rs;let ve=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ft===!0&&j.setGlobalState(T.clippingPlanes,V),$l(R,X,V),ie.updateMultisampleRenderTarget(St),ie.updateRenderTargetMipmap(St),ge.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let xe=0,$e=F.length;xe<$e;xe++){let Ue=F[xe],{object:Ne,geometry:En,material:kt,group:zn}=Ue;if(kt.side===Mi&&Ne.layers.test(V.layers)){let Re=kt.side;kt.side=bn,kt.needsUpdate=!0,md(Ne,X,V,En,kt,zn),kt.side=Re,kt.needsUpdate=!0,zt=!0}}zt===!0&&(ie.updateMultisampleRenderTarget(St),ie.updateRenderTargetMipmap(St))}T.setRenderTarget(bt,Pt,qt),T.setClearColor(Z,dt),ve!==void 0&&(V.viewport=ve),T.toneMapping=ne}function $l(R,F,X){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,St=R.length;W<St;W++){let Bt=R[W],{object:bt,geometry:Pt,group:qt}=Bt,ne=Bt.material;ne.allowOverride===!0&&V!==null&&(ne=V),bt.layers.test(X.layers)&&md(bt,F,X,Pt,ne,qt)}}function md(R,F,X,V,W,St){I!==null&&W.isNodeMaterial&&I.setObject(R,W),R.onBeforeRender(T,F,X,V,W,St),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(T,F,X,V,R,St),W.transparent===!0&&W.side===Mi&&W.forceSinglePass===!1?(W.side=bn,W.needsUpdate=!0,T.renderBufferDirect(X,F,V,W,R,St),W.side=nr,W.needsUpdate=!0,T.renderBufferDirect(X,F,V,W,R,St),W.side=Mi):T.renderBufferDirect(X,F,V,W,R,St),R.onAfterRender(T,F,X,V,W,St)}function gd(R){let F=0;for(let X of R)X.texture!==null&&F++;return F}function la(R,F,X){F.isScene!==!0&&(F=me);let V=Jt.get(R),W=w.state.lights,St=w.state.shadowsArray,Bt=W.state.version,bt=Q.getParameters(R,W.state,St,F,X,w.state.lightProbeGridArray),Pt=Q.getProgramCacheKey(bt),qt=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=P.get(R.envMap||V.environment,ne),V.envMapRotation=V.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",he),qt=new Map,V.programs=qt,V.programVariants=new Map);let ve=qt.get(Pt);if(ve!==void 0){if(V.currentProgram===ve&&V.lightsStateVersion===Bt)return _d(R,bt),ve}else bt.uniforms=Q.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,X,bt),R.onBeforeCompile(bt,T),ve=Q.acquireProgram(bt,Pt),qt.set(Pt,ve),V.uniforms=bt.uniforms;let zt=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=j.uniform),_d(R,bt),V.needsLights=Xg(R),V.lightsStateVersion=Bt,V.needsLights&&(zt.ambientLightColor.value=W.state.ambient,zt.sunLights.value=W.state.sun,zt.sunLightShadows.value=W.state.sunShadow,zt.directionalLights.value=W.state.directional,zt.directionalLightShadows.value=W.state.directionalShadow,zt.spotLights.value=W.state.spot,zt.spotLightShadows.value=W.state.spotShadow,zt.rectAreaLights.value=W.state.rectArea,zt.ltc_1.value=W.state.rectAreaLTC1,zt.ltc_2.value=W.state.rectAreaLTC2,zt.pointLights.value=W.state.point,zt.pointLightShadows.value=W.state.pointShadow,zt.hemisphereLights.value=W.state.hemi,zt.sunShadowMatrix.value=W.state.sunShadowMatrix,zt.sunShadowCascade.value=W.state.sunShadowCascade,zt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,zt.spotLightMatrix.value=W.state.spotLightMatrix,zt.spotLightMap.value=W.state.spotLightMap,zt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=gd(w.state.lightProbeGridArray),V.currentProgram=ve,V.uniformsList=null,ve}function Vg(R,F,X,V,W){let St=Jt.get(R),Bt=St.currentProgram.id+","+V+","+W,bt=St.programVariants.get(Bt);return bt===void 0?(bt=la(R,F,X),St.programVariants.set(Bt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=V,St.toneMapping=W),bt}function xd(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=ko.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function _d(R,F){let X=Jt.get(R);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Hg(R,F,X,V,W){F.isScene!==!0&&(F=me),ie.resetTextureUnits();let St=F.fog,Bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,bt=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Me.workingColorSpace,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,qt=P.get(V.envMap||Bt,Pt),ne=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ve=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!X.morphAttributes.position,xe=!!X.morphAttributes.normal,$e=!!X.morphAttributes.color,Ue=rs;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=T.toneMapping);let Ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,En=Ne!==void 0?Ne.length:0,kt=Jt.get(V),zn=w.state.lights;if(ft===!0&&(Ut===!0||R!==$)){let Oe=R===$&&V.id===H;j.setState(V,R,Oe)}let Re=!1,br=!1;V.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==zn.state.version||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==qt||V.fog===!0&&kt.fog!==St||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==j.numPlanes||kt.numIntersection!==j.numIntersection)||kt.vertexAlphas!==ne||kt.vertexTangents!==ve||kt.morphTargets!==zt||kt.morphNormals!==xe||kt.morphColors!==$e||kt.morphTargetsCount!==En||kt.numLightProbeGrids!==gd(w.state.lightProbeGridArray)?Re=!0:(kt.outputColorSpace!==bt||kt.toneMapping!==Ue)&&(br=!0):(Re=!0,kt.__version=V.version);let Rn=kt.currentProgram;(Re===!0||br===!0)&&(Rn=br===!0?Vg(V,F,W,bt,Ue):la(V,F,W),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Rn,kt));let Kl=!1,Xs=!1,wr=!1,Te=Rn.getUniforms(),fn=kt.uniforms;if(mt.useProgram(Rn.program)&&(Kl=!0,Xs=!0,wr=!0),V.id!==H&&(H=V.id,Xs=!0),Kl||$!==R){mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",R.projectionMatrix),Te.setValue(B,"viewMatrix",R.matrixWorldInverse);let an=Te.map.cameraPosition;an!==void 0&&an.setValue(B,ae.setFromMatrixPosition(R.matrixWorld)),De.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Te.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Xs=!0,wr=!0)}if(kt.needsLights&&(zn.state.sunShadowMap.length>0&&Te.setValue(B,"sunShadowMap",zn.state.sunShadowMap,ie),zn.state.directionalShadowMap.length>0&&Te.setValue(B,"directionalShadowMap",zn.state.directionalShadowMap,ie),zn.state.spotShadowMap.length>0&&Te.setValue(B,"spotShadowMap",zn.state.spotShadowMap,ie),zn.state.pointShadowMap.length>0&&Te.setValue(B,"pointShadowMap",zn.state.pointShadowMap,ie)),W.isSkinnedMesh){Te.setOptional(B,W,"bindMatrix"),Te.setOptional(B,W,"bindMatrixInverse");let Oe=W.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Te.setValue(B,"boneTexture",Oe.boneTexture,ie))}W.isBatchedMesh&&(Te.setOptional(B,W,"batchingTexture"),Te.setValue(B,"batchingTexture",W._matricesTexture,ie),Te.setOptional(B,W,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",W._indirectTexture,ie),Te.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",W._colorsTexture,ie));let Li=X.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&N.update(W,X,Rn),(Xs||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,Te.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(fn.envMapIntensity.value=F.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=hS()),Xs){if(Te.setValue(B,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&Wg(fn,wr),St&&V.fog===!0&&gt.refreshFogUniforms(fn,St),gt.refreshMaterialUniforms(fn,V,ut,Et,w.state.transmissionRenderTarget[R.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Oe=M,an=0;for(let Ki of w.state.lightProbeGridArray)Ki.texture!==null&&(Oe.textures[an]=Ki.texture,Oe.min[an]=Ki.boundingBox.min,Oe.max[an]=Ki.boundingBox.max,Oe.resolution[an]=Ki.resolution,Oe.intensity[an]=Ki.intensity,an++);for(let Ki in Oe)Oe[Ki].length=an;fn.probesSH.value=Oe.textures,fn.probesMin.value=Oe.min,fn.probesMax.value=Oe.max,fn.probesResolution.value=Oe.resolution,fn.probesIntensity.value=Oe.intensity}ko.upload(B,xd(kt),fn,ie)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ko.upload(B,xd(kt),fn,ie),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Te.setValue(B,"center",W.center),Te.setValue(B,"modelViewMatrix",W.modelViewMatrix),Te.setValue(B,"normalMatrix",W.normalMatrix),Te.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Oe=V.uniformsGroups;for(let an=0,Ki=Oe.length;an<Ki;an++){let vd=Oe[an];Rt.update(vd,Rn),Rt.bind(vd,Rn)}}return Rn}function Wg(R,F){R.ambientLightColor.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Xg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,F,X){let V=Jt.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Jt.get(R.texture).__webglTexture=F,Jt.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let X=Jt.get(R);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,X=0){Y=R,z=F,k=X;let V=null,W=!1,St=!1;if(R){let bt=Jt.get(R);if(bt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(B.FRAMEBUFFER,bt.__webglFramebuffer),nt.copy(R.viewport),st.copy(R.scissor),Ot=R.scissorTest,mt.viewport(nt),mt.scissor(st),mt.setScissorTest(Ot),H=-1;return}else if(bt.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(bt.__hasExternalTextures)ie.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ne=R.depthTexture;if(bt.__boundDepthTexture!==ne){if(ne!==null&&Jt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);let qt=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?V=qt[F][X]:V=qt[F],W=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?V=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[X]:V=qt,nt.copy(R.viewport),st.copy(R.scissor),Ot=R.scissorTest}else nt.copy(Zt).multiplyScalar(ut).round(),st.copy(de).multiplyScalar(ut).round(),Ot=be;if(X!==0&&(V=L),mt.bindFramebuffer(B.FRAMEBUFFER,V)&&mt.drawBuffers(R,V),mt.viewport(nt),mt.scissor(st),mt.setScissorTest(Ot),W){let bt=Jt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,X)}else if(St){let bt=F;for(let Pt=0;Pt<R.textures.length;Pt++){let qt=Jt.get(R.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,qt.__webglTexture,X,bt)}}else if(R!==null&&X!==0){let bt=Jt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bt.__webglTexture,X)}H=-1};function yd(R){let F=Jt.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=De.textureFormatReadable(R.format),F.__typeReadable=De.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,X,V,W,St,Bt,bt=0){if(!(R&&R.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let qt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);try{let ne=R.textures[bt],ve=ne.format,zt=ne.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let xe=yd(ne);if(xe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-V&&X>=0&&X<=R.height-W&&B.readPixels(F,X,V,W,ct.convert(ve),ct.convert(zt),St)}finally{mt.bindFramebuffer(B.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,F,X,V,W,St,Bt,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(F>=0&&F<=R.width-V&&X>=0&&X<=R.height-W){let qt=mt.getBoundFramebuffer(B.READ_FRAMEBUFFER);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let ne=R.textures[bt],ve=ne.format,zt=ne.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+bt);let xe=yd(ne);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,$e),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),B.readPixels(F,X,V,W,ct.convert(ve),ct.convert(zt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(B.READ_FRAMEBUFFER,qt);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yp(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,$e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer($e),B.deleteSync(Ue),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,X=0){let V=Math.pow(2,-X),W=Math.floor(R.image.width*V),St=Math.floor(R.image.height*V),Bt=F!==null?F.x:0,bt=F!==null?F.y:0;ie.setTexture2D(R,0),mt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Bt,bt,W,St),mt.unbindTexture()},this.copyTextureToTexture=function(R,F,X=null,V=null,W=0,St=0){let Bt,bt,Pt,qt,ne,ve,zt,xe,$e,Ue=R.isCompressedTexture?R.mipmaps[St]:R.image;if(X!==null)Bt=X.max.x-X.min.x,bt=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,qt=X.min.x,ne=X.min.y,ve=X.isBox3?X.min.z:0;else{let Te=Math.pow(2,-W);Bt=Math.floor(R.width*Te),bt=Math.floor(R.height*Te),R.isDataArrayTexture?Pt=Ue.depth:R.isData3DTexture?Pt=Math.floor(Ue.depth*Te):Pt=1,qt=0,ne=0,ve=0}V!==null?(zt=V.x,xe=V.y,$e=V.z):(zt=0,xe=0,$e=0);let Ne=ct.convert(F.format),En=ct.convert(F.type),kt;F.isData3DTexture?(ie.setTexture3D(F,0),kt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ie.setTexture2DArray(F,0),kt=B.TEXTURE_2D_ARRAY):(ie.setTexture2D(F,0),kt=B.TEXTURE_2D),mt.activeTexture(B.TEXTURE0),mt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let zn=mt.getParameter(B.UNPACK_ROW_LENGTH),Re=mt.getParameter(B.UNPACK_IMAGE_HEIGHT),br=mt.getParameter(B.UNPACK_SKIP_PIXELS),Rn=mt.getParameter(B.UNPACK_SKIP_ROWS),Kl=mt.getParameter(B.UNPACK_SKIP_IMAGES);mt.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),mt.pixelStorei(B.UNPACK_SKIP_ROWS,ne),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,ve);let Xs=R.isDataArrayTexture||R.isData3DTexture,wr=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let Te=Jt.get(R),fn=Jt.get(F),Li=Jt.get(Te.__renderTarget),Oe=Jt.get(fn.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Li.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let an=0;an<Pt;an++)Xs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,W,ve+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,St,$e+an)),B.blitFramebuffer(qt,ne,qt+Bt,ne+bt,zt,xe,zt+Bt,xe+bt,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Jt.has(R)){let Te=Jt.get(R),fn=Jt.get(F);mt.bindFramebuffer(B.READ_FRAMEBUFFER,U),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Li=0;Li<Pt;Li++)Xs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,W,ve+Li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,W),wr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,St,$e+Li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,St),W!==0?B.blitFramebuffer(qt,ne,qt+Bt,ne+bt,zt,xe,zt+Bt,xe+bt,B.COLOR_BUFFER_BIT,B.NEAREST):wr?B.copyTexSubImage3D(kt,St,zt,xe,$e+Li,qt,ne,Bt,bt):B.copyTexSubImage2D(kt,St,zt,xe,qt,ne,Bt,bt);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else wr?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(kt,St,zt,xe,$e,Bt,bt,Pt,Ne,En,Ue.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(kt,St,zt,xe,$e,Ue.width,Ue.height,Pt,Ne,Ue.data):B.texSubImage3D(kt,St,zt,xe,$e,Bt,bt,Pt,Ne,En,Ue):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,St,zt,xe,Bt,bt,Ne,En,Ue.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,St,zt,xe,Ue.width,Ue.height,Ne,Ue.data):B.texSubImage2D(B.TEXTURE_2D,St,zt,xe,Bt,bt,Ne,En,Ue);mt.pixelStorei(B.UNPACK_ROW_LENGTH,zn),mt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re),mt.pixelStorei(B.UNPACK_SKIP_PIXELS,br),mt.pixelStorei(B.UNPACK_SKIP_ROWS,Rn),mt.pixelStorei(B.UNPACK_SKIP_IMAGES,Kl),St===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(kt),mt.unbindTexture()},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),mt.unbindTexture()},this.resetState=function(){z=0,k=0,Y=null,mt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var it=(n,t)=>({x:n,y:t}),se=(n,t,e)=>Math.max(t,Math.min(e,n)),Ho=n=>it(n%64+.5,Math.floor(n/64)+.5),qe=n=>Math.floor(n.x)+64*Math.floor(n.y),Dt=(n,t)=>Math.hypot(t.x-n.x,t.y-n.y),ze=n=>()=>(n=n*16807%2147483647)/2147483647,Ce=[it(10.5,28.5),it(53.5,28.5)],ci=[it(5.4,23.6),it(58.6,23.6)],Gr=[it(38,10),it(26,30)];var xl=[[0,30,64,30],[4,10,60,10],[18,0,18,44],[46,0,46,44],[0,38,64,38]],ar=(n,t)=>n>=29&&n<35&&!(t>=8&&t<12||t>=27&&t<33),lr=[[7,14,6,3],[11,17,4,2],[20.5,17,3,6],[24,21,4,2],[25,4,5,2],[26,36,4,2],[5,35,3,2],[12,40,5,1.8],[4,5,4,2],[13,4,4,2]].flatMap(([n,t,e,i],s)=>[0,1].map(r=>({x:r?64-n:n,y:t,w:e,h:i,i:s}))),m0=(n,t,e=0)=>Math.abs(n.x-t.x)<t.w/2+e&&Math.abs(n.y-t.y)<t.h/2+e,uS=Array.from({length:2816},(n,t)=>{let e=Ho(t),{x:i,y:s}=e;return i>=29&&i<35?ar(i,s)?2:4:lr.some(r=>m0(e,r))||i<1.1||i>62.9||s<1.1||s>42.9?3:xl.some(([r,o,a,l])=>i>=r-1.51&&i<=a+1.51&&s>=o-1.51&&s<=l+1.51)?1:0}),cs={tiles:uS,ore:ci,posts:Gr},g0=()=>cs;var iu=n=>n.cargo?1:se((n.work||0)/3.3,0,1);function Om({put:n}){let t=ze(391);for(let e=0;e<5;e++)for(let i=0;i<7;i++){let s=(i-3)/3,r=(e-2)/2,o=new Oa(1,0),a=.117+t()*.048,l=.31+.21*(1-Math.min(1,s*s+r*r))+.13*t();n(o,-.391+s*.578+(t()-.5)*.042,l-.183,r*.428,a*1.18,.173+t()*.039,a,[6574910,10846021,5457209,8285260,5785142][Math.floor(t()*5)],[t()*.6,t()*2,t()*.8],0)}for(let e=0;e<16;e++){let i=new Za(1,0),s=t()-.5,r=t()-.5;n(i,-.4+s,.54-.47*(s*s+r*r),r*.72,.065,.071,.075,16758326,[t(),t(),t()],-2)}}function Bm({box:n,rod:t,pad:e,led:i,tube:s}){n(1.309,.94,0,.118,.354,1.128,12220451,0),n(1.37,.923,0,.041,.31,.632,2369064,1);for(let c=0;c<7;c++)n(1.402,.795+c*.044,0,.029,.017,.602,4408135,1);e(1.328,.669,0,.226,.168,1.682,4408135,1),n(1.253,1.534,0,.269,.088,1.326,12220451,0),n(1.303,1.41,0,.052,.058,1.184,2369064,1),n(1.281,1.118,0,.036,.042,1.181,2369064,1),n(-.398,1.084,0,1.493,.057,1.23,4408135,1);for(let c=0;c<6;c++)n(-1.057+c*.242,1.119,0,.114,.029,1.167,6509378,1);for(let c of[-1,1]){n(1.294,1.266,c*.548,.052,.322,.059,12220451,0),t([1.298,1.126,c*.08],[1.298,1.319,c*.401],.013,2369064),n(1.385,.963,c*.469,.056,.177,.278,4408135,1);for(let h of[-1,1])i(1.424,.958,c*.469+h*.062,.03,.096,.089,16767624);n(1.396,.692,c*.686,.112,.127,.164,14789708,0);for(let h=0;h<4;h++)n(1.45,.676,c*(.124+h*.139),.016,.161,.066,14789708,-1,[c*.36,0,0]);n(.817,.915,.581*c,.483,.378,.054,12220451,0),n(.819,1.266,.588*c,.562,.322,.041,4408135,1),n(.83,1.271,.615*c,.487,.242,.029,1454147),n(.693,1.024,.614*c,.122,.04,.028,2369064,1);for(let h of[.63,1.055])t([h,.755,.832*c],[h,1.169,.832*c],.017,14789708),n(h,.788,.783*c,.089,.049,.17,2369064,1);t([.63,1.169,.832*c],[1.055,1.169,.832*c],.02,14789708);for(let h of[.41,.632])t([h,.794,.944*c],[h,.264,.976*c],.016,4408135);for(let h=0;h<4;h++)n(.523,.266+h*.147,.965*c,.24,.027,.046,14789708,0);s(.337,1.344,.674*c,.052,.64,4408135,.052,10,1),t([.337,1.652,.674*c],[.244,1.724,.674*c],.052,2369064,.05,1,10),n(-.421,1.449,c*.7,1.695,.065,.141,6706242,1);for(let h=0;h<4;h++){let d=-1.084+h*.367;n(d,1.077,c*.741,.194,.13,.028,4408135,1,[c*.22,0,.01]),n(d,1.082,c*.766,.082,.137,.025,14789708,0,[c*.22,0,-.48]),n(d,1.329,c*.748,.065,.066,.04,4408135,1)}i(-1.264,.912,c*.539,.038,.065,.193,12199186),n(-1.231,.573,c*.722,.065,.391,.39,2369064,1,[0,0,-.1])}}var At=[{name:"北境联军",code:"NORTH",hue:"#ffc15c",resource:"合金",tag:"护住矿线，用炮火开路",deploy:"展开基地",seed:"移动指挥车",skill:"天穹齐射",tip:"视野内延迟 2 秒落弹，重创建筑与密集敌军",requires:"tech",color:16756274},{name:"零号研究所",code:"HELIX",hue:"#77ebff",resource:"算力",tag:"维持电网，让火力失效",deploy:"接入智核",seed:"休眠智核",skill:"静电封锁",tip:"切断目标区域电力，令敌军失能 8 秒",requires:"tech",color:4316927},{name:"感染群落",code:"FEVER",hue:"#ff8269",resource:"血肉",tag:"吞噬战场，唤起下一波尸潮",deploy:"唤醒尸群",seed:"源患者",skill:"尸潮奔袭",tip:"消耗 60 狂躁，从最近的巢区召来尸潮，现有同伴狂奔",requires:"choir",color:16729382}],Nt={},hs=[[],[],[]];function km(n,t,e,i,s,r,o,a,l,c){let h={id:n+t,side:n,key:t,name:e,cost:i,time:s,hp:r,rad:o,needs:a?a.split(" "):[],tip:l,slot:hs[n].length,speed:0,power:0,...c};Nt[h.id]=h,hs[n].push(h)}var gn=(n,t,e,i,s,r,o,a,l,c,h={})=>km(n,t,e,i,s,r,o,l,c,{house:!0,power:a,...h}),xn=(n,t,e,i,s,r,o,a,l,c,h={})=>km(n,t,e,i,s,r,o,l,c,{factory:l.split(" ")[0],speed:a,body:o<.52?"inf":"armor",count:1,...h}),Cs={};function _n(n,t,e,i,s,r,o={}){return Cs[n]={name:t,damage:e,reach:i,cd:s,kind:r,...o},{gun:n}}var fS=_n("mg","双联机枪",11,7,.23,"bullet",{soft:1.45,aa:!0}),zm=_n("rifle","突击步枪",14,5.6,.56,"bullet",{soft:1.32,aa:!0}),Gm=_n("pulse","脉冲步枪",19,6,.65,"laser",{aa:!0}),dS=_n("arc","电弧线圈",41,7,1.34,"arc",{chain:3,aa:!0}),Vm=_n("claw","传染撕咬",16,.53,.69,"bite",{virus:!0}),Hm=_n("spit","腐蚀唾液",32,7,1.32,"acid",{acid:!0,aa:!0,velocity:13});gn(0,"hq","战地指挥部",0,4,2650,2.02,0,"","展开装甲车体，升起指挥塔。解锁燃气电厂。",zm);gn(0,"grid","燃气电厂",150,6,680,1.23,85,"hq","接通 85 电力，解锁野战兵营。");gn(0,"camp","野战兵营",185,7,760,1.42,-8,"grid","训练先锋步枪兵。装甲车间完工后增训猎车兵。");xn(0,"inf","先锋步枪兵",65,4,112,.35,3.25,"camp","快速占点，小队齐射可拦截无人机。",zm);gn(0,"mine","精炼厂",235,8,850,1.56,-12,"camp grid","建在琥珀矿附近。完工后在这里生产矿车。");xn(0,"truck","履带矿车",155,6,410,.73,3.3,"mine","自动开采并卸货，每趟运回 100 合金。",{miner:!0});gn(0,"tower","机枪堡",185,8,630,1.03,-12,"camp grid","守桥和矿线。装甲车间建成后，可在最近的机枪堡前部署一道燃烧带。",fS);gn(0,"plant","装甲车间",365,12,1170,1.85,-20,"mine camp truck","解锁坦克、兵营猎车兵和机枪堡燃烧封锁。");xn(0,"at","猎车兵",140,6,100,.37,2.91,"camp plant","肩射导弹对空、反甲，避开近身尸群。",_n("rocket","猎隼导弹",77,8.5,2.6,"missile",{hard:1.86,velocity:15,aa:!0}));xn(0,"tank","砾岩坦克",315,11,620,.91,2.8,"plant","重型履带装甲。爆破弹击散密集地面部队。",_n("shell","滑膛炮",95,7.6,2.2,"shell",{splash:1.85,hard:1.24,velocity:23}));gn(0,"tech","火控中心",420,14,923,1.48,-25,"plant grid","校准榴弹炮，解锁长弓自行炮和天穹齐射。");xn(0,"arty","长弓自行炮",390,14,285,.88,2.25,"plant tech","攻城主力，需步兵掩护。近身 3 格内无法开炮。",_n("how","远程榴弹炮",146,13,4.3,"lob",{splash:2.7,min:3,structure:1.7,velocity:10}));gn(1,"hq","中央智核",0,4,2090,2,0,"","建立研究网络，接通后可修建聚变堆。",Gm);gn(1,"grid","聚变堆",155,6,595,1.28,82,"hq","供能 82。在线时，所有部队脱战 5 秒开始回盾。");gn(1,"mine","光子阵列",250,7,720,1.36,-9,"grid","把富余电力转为算力。重复建设收益递减。");gn(1,"camp","打印站",190,7,730,1.46,-11,"mine","打印合成人，与机港联合制造切割机甲。");xn(1,"inf","脉冲卫士",80,4,100,.35,3.55,"camp","反步兵与对空。受伤时撤退等待回盾。",Gm);gn(1,"tower","电弧塔",235,8,605,1,-18,"camp grid","余电达到 18 时，6 格内出现 5 个地面目标会自动放电，减速敌军并给附近友军补盾。8 格内双塔联动对步兵放电伤害从 44 升至 84。冷却 23 秒。",dS);gn(1,"air","无人机港",340,11,920,1.76,-22,"mine camp","生产无人机，解锁打印站重型机甲。");xn(1,"drone","蜂鸟无人机",135,5,127,.51,6.3,"air","飞越河道偷袭矿车。避免正面接近防空。",{..._n("beam","双束激光",16,5.8,.62,"laser",{aa:!0}),fly:!0,body:"air"});gn(1,"tech","量子实验室",410,13,920,1.47,-26,"air camp","解锁霜线专员、引力投射车、静电封锁。");xn(1,"frost","霜线专员",145,6,98,.37,3.16,"camp tech","低温雾团减速，阻断快速冲锋。",_n("ice","冻雾发射器",25,7.1,1.25,"ice",{splash:2.2,chill:3,aa:!0}));xn(1,"mech","切割机甲",310,11,420,.84,3.15,"camp air","持续光束切开车体和建筑。",_n("cut","相位切割器",37,7.4,.64,"laser",{structure:1.45,hard:1.35}));xn(1,"orb","引力投射车",365,13,290,.85,2.6,"air tech","引力弹聚拢地面敌人，配合电弧塔。",_n("orb","坍缩弹",111,11.8,3.52,"orb",{splash:3,pull:!0,velocity:12}));gn(2,"hq","感染源",0,4,2480,2.06,0,"","唤醒身边的行尸。尸群可以感染人类并夺取聚集区。",Hm);xn(2,"inf","游荡尸群",85,6,80,.32,3.2,"hq","每次唤醒 4 人。撕咬感染，染疫的人类步兵死亡时转化。",{...Vm,count:4});gn(2,"pit","腐化坑",145,6,740,1.35,0,"hq","分解血肉，并吞噬周围 14 格内的遗骸。");xn(2,"runner","疾行者",102,5,99,.34,5.15,"pit","每次唤醒 2 人。自动扑击步兵和矿车，命中后减速。侧移可躲，冰冻或失能可打断。",{..._n("tear","撕裂扑击",24,.59,.65,"bite",{virus:!0}),count:2});gn(2,"choir","尖啸巢",240,9,840,1.52,0,"pit","积攒狂躁，达到 60 点时可指定尸潮奔袭方向。");xn(2,"howl","尖啸者",140,6,145,.4,3.6,"choir","6 格内移速和攻速提高 25%。单选后消耗 20 狂躁，解除范围内减速并奔袭 4 秒。冷却 24 秒，无法解除失能。",Vm);xn(2,"spit","喷吐者",96,5,106,.4,3.46,"pit choir","向空中和地面喷吐酸液，使目标承伤提高 35%。",Hm);xn(2,"bomb","膨爆者",127,6,139,.48,4.7,"choir","扑入敌阵自爆。用于打破紧密防守。",_n("boom","膨爆",230,.64,1,"fire",{splash:2.6,suicide:!0}));gn(2,"forge","血肉熔炉",385,12,1020,1.8,0,"pit choir","孵化大型变异体，配合控点可唤醒暴君。");xn(2,"brute","破门者",236,8,610,.74,3.14,"forge","盾臂正面抵消 55% 枪弹、坦克炮和榴弹伤害，耐燃烧。用重拳摧毁机枪堡，注意侧翼的猎车兵。",_n("maul","破门重拳",81,.93,1.4,"bite",{structure:2.1,splash:1.18}));xn(2,"gas","携疫者",225,8,241,.5,3.05,"choir forge","远程扩散疫病，染疫步兵死亡转化。",_n("virus","疫雾",46,8.4,2.25,"acid",{splash:2.45,virus:!0,velocity:12,aa:!0}));xn(2,"rex","暴君",490,17,1270,1.05,2.8,"forge post","需要占领聚集区。正面抵消 35% 枪炮伤害，耐燃烧。巨力震地使敌人减速。",_n("crusher","震地",121,1.23,1.5,"bite",{splash:2,chill:2}));Nt["2brute"].guard=.55;Nt["2rex"].guard=.35;var cr=(n,t)=>t==="post"?"占领一处聚集区":At[n].milestones?.[t]?.name??Nt[n+t].name,Wm=[["hq","grid","camp","inf","mine","truck","plant","tank","tech","arty"],["hq","grid","mine","camp","inf","air","drone","mech","grid2","tech","orb"],["hq","pit","runner","choir","spit","wave","forge","brute","post","rex"]];Object.assign(At[0],{atlas:"north",meter:Xm,summary:n=>"矿车卸货 "+n.truckLoads+" 次",portrait:"inf",start:1350,limit:70,cooldown:82,rule:"artillery",plan:["grid","camp","mine","truck","plant","tower","grid","tech"],policy:["inf","tank","at","arty","tank","inf","at","tank"]});Object.assign(At[1],{atlas:"lab",meter:Xm,summary:n=>"累计算力 "+Math.floor(n.income),portrait:"inf",start:1350,limit:70,cooldown:69,rule:"pulse",shield:!0,plan:["grid","mine","camp","air","grid","tower","tech"],policy:["inf","drone","mech","frost","orb","mech","drone"]});Object.assign(At[2],{atlas:"horde",meter:({team:n})=>({name:"狂躁",value:Math.floor(n.fury)}),summary:n=>"发动 "+n.waves+" 波尸潮　同化 "+n.converted+" 人　回收 "+n.reclaimed+" 具遗骸　扑击命中 "+(n.tackles||0)+" / "+(n.leaps||0),skillCost:"60",portrait:"runner",start:565,limit:110,cooldown:52,rule:"horde",swarm:!0,plan:["pit","choir","forge","pit"],policy:["inf","runner","spit","brute","spit","bomb","gas","rex","howl","inf"]});function Xm({on:n,supply:t,load:e}){return{name:"电",value:t,max:e,alert:!n}}function qm(n){let t=At[n.team.side];return[{name:t.resource,value:Math.floor(n.team.money)},t.meter?.(n),{name:"军",value:n.pop,max:n.limit}].filter(Boolean)}var Ym=new WeakMap;function Zm(n){let t=Ym.get(n);if(t?.rev===n.rev)return t;let e=g0(n.map),i=new Uint8Array(2816);for(let r of n.all)if(Nt[r.type].house&&r.hp>0){let o=Nt[r.type].rad;for(let a=Math.max(0,Math.floor(r.x-o));a<=r.x+o&&a<64;a++)for(let l=Math.max(0,Math.floor(r.y-o));l<=r.y+o&&l<44;l++)(a+.5-r.x)**2+(l+.5-r.y)**2<o*o&&(i[a+l*64]=1)}let s={tiles:e.tiles,block:i,rev:n.rev};return Ym.set(n,s),s}function yl(n,t,e){if(e<0||e>=2816)return!1;if(t.fly)return!0;if(n.block[e])return!1;let i=n.tiles[e];return t.boat?i===2||i===4:i!==3&&i!==5&&(i!==2||t.amph)}function us(n,t,e){return e.x>0&&e.x<64&&e.y>0&&e.y<44&&yl(Zm(n),t,qe(e))}function vl(n,t,e,i=10){if(us(n,t,e))return it(e.x,e.y);for(let s=.7;s<=i;s+=.65)for(let r=0;r<6.28;r+=.6/s){let o=it(e.x+s*Math.cos(r),e.y+s*Math.sin(r));if(us(n,t,o))return o}}var y0=2816,x0=new Int32Array(y0),_l=new Float32Array(y0),su=new Uint8Array(y0),pS=[1,-1,64,-64,65,-63,63,-65];function mS(n,t,e){let i=n.length;for(;i>0&&n[i-1>>1][1]>e;)n[i]=n[i-1>>1],i=i-1>>1;n[i]=[t,e]}function gS(n){let t=n[0][0],e=n.pop();if(n.length){let i=0;for(;i*2+1<n.length;){let s=i*2+1;if(s+1<n.length&&n[s+1][1]<n[s][1]&&s++,e[1]<=n[s][1])break;n[i]=n[s],i=s}n[i]=e}return t}function xS(n,t,e,i=.35){let s=Nt[t.type],r=Zm(n);if(s.fly)return[it(e.x,e.y)];let o=qe(t),a=qe(e),l=yl(r,s,a)&&i<=1,c=[[o,0]];x0.fill(-1),_l.fill(1/0),su.fill(0),_l[o]=0;let h=o,d=1/0;for(;c.length;){let u=gS(c);if(su[u])continue;su[u]=1;let p=Ho(u),g=Dt(p,e);if(g<d&&(d=g,h=u),l&&u===a||!l&&g<Math.max(1,i)){h=u;break}for(let x=0;x<8;x++){let m=u+pS[x];if(su[m]||!yl(r,s,m)||Math.abs(m%64-u%64)>1||x>=4&&(!yl(r,s,u+(m%64-u%64))||!yl(r,s,u+(m>u?64:-64))))continue;let y=_l[u]+(x>=4?1.414:1)*(r.tiles[m]===1?.88:1);y>=_l[m]||(_l[m]=y,x0[m]=u,mS(c,m,y+Math.hypot(m%64+.5-e.x,Math.floor(m/64)+.5-e.y)))}}let f=[];for(let u=h;u!==o&&u>=0;u=x0[u])f.push(Ho(u));return h===a&&l&&(f[0]=it(e.x,e.y)),f.reverse()}function Ml(n,t,e,i,s){let r=Nt[t.type];if(Dt(t,e)<=i)return!0;(!t.path||t.rev!==n.rev||Dt(t.goal,e)>2||!t.path.length&&n.clock>t.retry)&&(t.path=xS(n,t,e,i),t.stalled=!t.path.length,t.goal=it(e.x,e.y),t.rev=n.rev,t.retry=n.clock+2);let o=g0(n.map).tiles[qe(t)],a=r.speed*s*(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(!r.fly&&(o===1||o===4)?1.18:1);for(;a>0&&t.path.length;){let l=t.path[0],c=Dt(t,l);if(c<.01){t.path.shift();continue}let h=Math.min(c,a);if(t.angle=Math.atan2(l.y-t.y,l.x-t.x),t.walk=!0,t.x+=(l.x-t.x)*h/c,t.y+=(l.y-t.y)*h/c,a-=h,h>=c&&t.path.shift(),Dt(t,e)<=i)return!0}return!t.path.length&&(Dt(t,e)<i+1.4||t.stalled)}var _0=n=>n.miner?1.04:n.body==="armor"&&n.side!==2?n.rad*1.23:n.rad;function Jm(n,t,e){let i=new Map,s=t.filter(u=>u.hp>0&&!u.build&&Nt[u.type].speed&&!Nt[u.type].miner);if(s.length<2)return i;let r=s.reduce((u,p)=>it(u.x+p.x/s.length,u.y+p.y/s.length),it(0,0)),o=Math.atan2(e.y-r.y,e.x-r.x),a=Math.cos(o),l=Math.sin(o),c=[],h=s.map(u=>({a:u,rad:_0(Nt[u.type]),lateral:u.y*a-u.x*l}));h.sort((u,p)=>p.rad-u.rad||u.lateral-p.lateral);let d=Math.min(9,Math.max(3,Math.sqrt(h.reduce((u,p)=>u+4*p.rad**2,0))*1.28)),f=0;for(let u of h){let p=u.rad*2+.17,g=c.at(-1);(!g||g.width+p>d||g.radius>u.rad*1.55)&&(g={width:0,units:[],radius:u.rad,front:f},c.push(g),f+=p),g.width+=p,g.units.push(u)}for(let u of c){let p=-u.width/2,g=f/2-u.front-u.radius-.085;u.units.sort((x,m)=>x.lateral-m.lateral);for(let{a:x,rad:m}of u.units){p+=m+.085;let y=it(se(e.x+g*a-p*l,1,63),se(e.y+g*l+p*a,1,43));i.set(x,vl(n,Nt[x.type],y,5)||e),p+=m+.085}}return i}function $m(n,t,e){let i=Nt[t.type],s=Nt[e.type];if(!!i.fly!=!!s.fly||s.house||e.in||e.hp<=0)return;let r=t.x-e.x,o=t.y-e.y,a=t.team===e.team?(_0(i)+_0(s))*(i.side===2?.91:1.035):(i.rad+s.rad)*.89;if(Math.abs(r)>a||Math.abs(o)>a)return;let l=Math.hypot(r,o);if(l>=a)return;if(i.miner&&s.miner&&t.team===e.team&&!!t.cargo!=!!e.cargo){let g=l?o/l:1,x=l?-r/l:0;for(let[m,y]of[[t,1],[e,-1]]){let S=it(m.x+g*y*.073,m.y+x*y*.073);us(n,i,S)&&(m.x=S.x,m.y=S.y)}return}let c=l?Math.atan2(o,r):t.id,h=Math.min((a-l)*.42,i.miner||s.miner?.065:.49),d=Math.cos(c)*h,f=Math.sin(c)*h,p=t.team===e.team&&t.walk&&e.walk&&l>0&&i.body==="armor"&&s.body==="armor"?Math.min(.062,h*.65):0;if(p){let g=it(t.x+o/l*p,t.y-r/l*p);us(n,i,g)&&(t.x=g.x,t.y=g.y)}!t.deploy&&us(n,i,it(t.x+d,t.y+f))&&(t.x+=d,t.y+=f),!e.deploy&&us(n,s,it(e.x-d,e.y-f))&&(e.x-=d,e.y-=f)}var un=Object.freeze({wind:.42,flight:.28,radius:1.06,range:5.4,cooldown:7,damage:42});function v0(n,t){return se((n-t-un.wind)/un.flight,0,1)}function Km(n,t,e,i){let s=Math.ceil(Dt(e,i)/.17);for(let r=1;r<=s;r++)if(!us(n,t,it(e.x+(i.x-e.x)*r/s,e.y+(i.y-e.y)*r/s)))return!1;return!0}function jm(n,t,e){let i=Nt[e.type],s=Dt(t,e);if(t.type!=="2runner"||t.cd>0||t.hold||t.chill>0||t.emp>n.clock||t.nextLeap>n.clock||i.fly||i.house||!i.miner&&i.body!=="inf"||e.hp<=0||e.team===t.team||s<2.55||s>un.range)return!1;let r=1-(i.rad+.25)/s,o=it(t.x+(e.x-t.x)*r,t.y+(e.y-t.y)*r);if(!Km(n,Nt[t.type],t,o))return!1;t.leap={...o,radius:un.radius+i.rad*.5,from:it(t.x,t.y),t:n.clock,id:e.id},t.nextLeap=n.clock+un.cooldown,t.path=null;let a=n.teams[t.team];return a.leaps=(a.leaps||0)+1,!0}function Qm(n,t,e,i){let s=t.leap;if(!s)return!1;if(t.chill>0||t.emp>n.clock||t.hold||t.cmds[0]?.cmd==="move")return delete t.leap,!1;let r=v0(n.clock,s.t);if(!r)return!0;let o=it(s.from.x+(s.x-s.from.x)*r,s.from.y+(s.y-s.from.y)*r);if(!Km(n,Nt[t.type],t,o))return delete t.leap,!0;if(t.x=o.x,t.y=o.y,r<1-1e-6)return!0;delete t.leap,t.landed=n.clock,t.cd=.46;let a=n.all.find(c=>c.id===s.id),l=a&&a.hp>0&&a.team!==t.team&&Dt(t,a)<=un.radius+Nt[a.type].rad*.5;if(i(n,"claws",t,.34,{tx:a&&l?a.x:t.x,ty:a&&l?a.y:t.y,contact:!!l,h:.12}),l){let c=n.teams[t.team];c.tackles=(c.tackles||0)+1,e(n,t.team,a,un.damage,{virus:!0,kind:"bite",chill:.85})}return!0}var bi={range:9.5,half:3.6,width:1.06,arm:.95,span:6.5,delay:46};function Vr(n,t=0,e=0){return{x:n.x-t*n.b+e*n.a,y:n.y+t*n.a+e*n.b}}function ru(n,t){let e=Dt(n,t);return{x:t.x,y:t.y,a:e?(t.x-n.x)/e:1,b:e?(t.y-n.y)/e:0,from:n.id}}function t1(n,t,e=0,i=bi.width){let s=t.x-n.x,r=t.y-n.y,o=Math.max(0,Math.abs(r*n.a-s*n.b)-bi.half),a=Math.max(0,Math.abs(s*n.a+r*n.b)-i);return o*o+a*a<=e*e}function Sl(n,t){return!n.on||!n.list.some(e=>e.type==="0plant"&&!e.build&&e.hp>0&&!(e.emp>t))?[]:n.list.filter(e=>e.type==="0tower"&&!e.build&&e.hp>0&&!(e.emp>t))}function M0(n,t,e,i=!1){let s=t.team;if(!t.on)return"供电不足，先补建电厂";if(!t.have.has("plant"))return"需要装甲车间";if(!t.list.some(a=>a.type==="0plant"&&!a.build&&a.hp>0&&!(a.emp>n.clock)))return"装甲车间失能";let r=Sl(t,n.clock).sort((a,l)=>Dt(a,e)-Dt(l,e))[0];if(!r)return"需要可工作的机枪堡";if(s.lineReady>n.clock)return"补充燃烧弹中 · "+Math.ceil(s.lineReady-n.clock)+" 秒";if(Dt(r,e)>bi.range)return"请点机枪堡射程圈内的地面";if(ar(e.x,e.y))return"请瞄准桥面或陆地";let o={...ru(r,e),i:r.team};return i?s.ambush=o:e1(n,s,o),""}function e1(n,t,e){delete t.ambush;let i=n.clock+bi.arm;(n.lines??=[]).push({...e,start:i,end:i+bi.span}),t.lineReady=n.clock+bi.delay,t.barrages=(t.barrages||0)+1}var S0=2.45;function ou(n){return{...n,...Vr(n,0,2.15)}}function n1(n,t,e){let i=t.team,s=i.ambush;if(!s)return;if(!t.have.has("plant")||!t.list.some(a=>a.id===s.from&&a.hp>0))return delete i.ambush,"机枪堡或车间已失去，预设解除";if(s.paused=!Sl(t,n.clock).some(a=>a.id===s.from),s.paused)return;let r=ou(s),o=0;for(let a of n.all){let l=Nt[a.type];if(!(a.team===s.i||a.hp<=0||l.house||l.fly||!e(n,a))&&t1(r,a,0,S0)&&++o===3)return e1(n,i,s),"敌群进入预设区，机枪堡开火"}}function i1(n,t,e){if(n.lines?.length){n.lines=n.lines.filter(i=>n.clock<i.end+1.6);for(let i of n.lines)if(!(n.clock<i.start))for(let s of n.all){let r=Nt[s.type];if(s.team===i.i||r.fly||r.house||s.hp<=0)continue;let o=n.clock<i.end&&t1(i,s,r.rad*.66);if(o&&(s.burning=n.clock+1.5),o||s.burning>n.clock){let a=r.body==="armor"?4:r.side===2?54:28;e(n,i.i,s,t*a*(o?1:.65),{kind:"burn"})}}}}function s1(n,t,e){if(!e.length||t.team.lineReady>n.clock)return;let i=t.list.find(s=>Nt[s.type].key==="hq");if(!(!i||i.hp<=0))for(let s of Sl(t,n.clock)){let r=e.filter(c=>!Nt[c.type].fly&&Dt(c,s)<8);if(r.length<5)continue;let o=r.sort((c,h)=>Dt(c,s)-Dt(h,s))[0],a=se(3/Math.max(1,Dt(o,i)),0,.65),l={x:o.x+(i.x-o.x)*a,y:o.y+(i.y-o.y)*a};if(!M0(n,t,l))return}}var xt=n=>Nt[n.type],rn=n=>xt(n).key,Pe=n=>!!n&&n.hp>0&&!n.build&&!n.sleep,fi=(n,t)=>n.all.find(e=>e.id===t),Xr=(n,t=0)=>n.all.filter(e=>e.team===t&&e.hp>0),Wi=(n,t=0)=>Xr(n,t).filter(e=>Pe(e)&&xt(e).speed&&!xt(e).miner),Xo=(n,t)=>t.reduce((e,i)=>!e||Dt(n,i)<Dt(n,e)?i:e,null),hi=(n,t=0)=>n.all.find(e=>e.team===t&&rn(e)==="hq");function Nn(n,t,e,i=.45,s={}){n.headless||n.fx.push({kind:t,x:e.x,y:e.y,t:n.clock,life:i,...s})}function ui(n,t,e=!1){n.logs.unshift({text:t,warn:e,t:n.clock}),n.logs.length=Math.min(7,n.logs.length)}function wl(n,t,e,i,s=0){let r=n.teams[t],o=Nt[r.side+e],a={id:++n.uid,team:t,type:o.id,x:i.x,y:i.y,hp:o.hp*(s?.25:1),max:o.hp,shield:!s&&At[r.side].shield?o.hp*.32:0,build:s,q:[],cmds:[],cd:0,angle:t?Math.PI-.35:.33,lastHit:-10};return n.all.push(a),o.house&&n.rev++,a}function b0(n=0,t=n===0?2:0,e=0){let i={version:3,clock:0,frame:0,uid:0,rev:0,difficulty:e,won:null,started:!1,all:[],lost:[],scars:[],logs:[],fx:[],shots:[],lines:[],events:[],groups:{},known:Array(2816).fill(0),posts:Gr.map((s,r)=>({...s,name:r?"南站":"北站",owner:-1,meter:0}))};i.teams=[n,t].map((s,r)=>({side:s,code:At[s].code,progress:At[s].initialProgress?.()??{},money:At[s].start,kills:0,deaths:0,converted:0,reclaimed:0,income:0,fury:0,waves:0,ability:0,unlocks:[],seen:[],first:{},truckLoads:0,raids:0,prod:0,attack:[139,94][e],firstWave:[132,87][e],auto:0}));for(let s=0;s<2;s++)wl(i,s,"hq",Ce[s]).sleep=!0;return l1(i),i}function on(n,t=0){let e=n.teams[t],i=Xr(n,t),s=new Set,r=0,o=0,a=0;for(let h of i){let d=xt(h);!d.house&&!h.temp&&a++;for(let f of h.q)a+=Nt[f.type].count;Pe(h)&&(s.add(d.key),d.power>0&&!Ge(n,h)&&(r+=d.power),d.power<0&&(o-=d.power))}let l=n.posts.filter(h=>h.owner===t);l.length&&s.add("post");let c=At[e.side].milestones;if(c&&s.has("hq"))for(let[h,d]of Object.entries(c))d.met({team:e,sites:l,list:i,clock:n.clock})&&s.add(h);return{team:e,list:i,have:s,supply:r,load:o,pop:a,sites:l,limit:At[e.side].limit,on:r>=o}}function Is(n,t,e){let i=n.teams[t];i.money+=e,i.income+=e}function r1(n){if(n.started)return!1;n.started=!0;for(let t of n.all)t.sleep=!1,t.build=xt(t).time,t.hp=t.max*.25;return!0}var Ge=(n,t)=>t.emp>n.clock;function Tl(n,t){return n.needs.filter(e=>!t.have.has(e)).map(e=>cr(n.side,e))}var Al=(n,t)=>n.key!=="hq"&&!Tl(n,t).length;function fs(n,t,e,i=on(n,t)){let s=Tl(e,i);if(e.side!==i.team.side||e.key==="hq")return"无法建造";if(s.length)return"需要"+s.join("、");if(i.team.money<e.cost)return At[e.side].resource+"不足 · 还差 "+Math.ceil(e.cost-i.team.money);if(e.house&&i.list.filter(r=>r.build).length>=2)return"两组施工人员正在忙碌";if(!e.house){if(i.pop+e.count>i.limit)return"达到单位上限";if(!i.list.some(r=>Pe(r)&&rn(r)===e.factory&&r.q.length<6))return"队列已满"}return""}var w0=n=>rn(n)==="hq"?10.7:At[xt(n).side].swarm?8:6.5;function Xi(n,t,e,i){let s=e.rad;return i.x<s+1||i.x>64-s-1||i.y<s+1||i.y>44-s-1?"请留在港区内":!n.all.some(r=>r.team===t&&Pe(r)&&xt(r).house&&Dt(r,i)<=w0(r))&&!n.posts.some(r=>r.owner===t&&Dt(r,i)<6)?"请靠近基地或己方聚集区":i.x+s>29&&i.x-s<35||lr.some(r=>m0(i,r,s))?"桥梁、水道或建筑遮挡":ci.some(r=>Dt(r,i)<s+1.26)||Gr.some(r=>Dt(r,i)<s+1.5)?"请避开矿区与信号站":n.all.some(r=>r.hp>0&&!xt(r).fly&&Dt(r,i)<s+xt(r).rad+.24)?"占地冲突，换块空地":""}function au(n,t,e,i){let s=fs(n,t,e)||Xi(n,t,e,i);return s||(n.teams[t].money-=e.cost,wl(n,t,e.key,i,e.time),"")}function Hr(n,t,e,i){let s=on(n,t),r=fs(n,t,e,s);if(r)return r;let o=s.list.filter(a=>Pe(a)&&rn(a)===e.factory&&a.q.length<6).sort((a,l)=>(l.id===i)-(a.id===i)||a.q.length-l.q.length)[0];return o.q.push({type:e.id,left:e.time}),s.team.lastFactory=o.id,s.team.money-=e.cost,""}function T0(n,t,e){if(!t?.q[e])return;let[i]=t.q.splice(e,1);n.teams[t.team].money+=Nt[i.type].cost}function o1(n,t){if(!(!t||!xt(t).house||rn(t)==="hq"||t.hp<=0)){for(n.teams[t.team].money+=Math.round(xt(t).cost*(t.build?.85:.5*t.hp/t.max));t.q.length;)T0(n,t,0);t.sold=!0,t.hp=0,n.rev++}}function jn(n,t,e,i,s=null,r=!1){let o=s||e==="hold"||e==="stop"?null:Jm(n,t,i);for(let a of t){if(!Pe(a))continue;if(xt(a).house){a.rally=e==="stop"?null:it(i.x,i.y);continue}if(r||(a.cmds=[],a.path=null,a.target=null,a.hold=!1,(e==="move"||e==="stop"||e==="hold")&&delete a.leap),e==="hold"||e==="stop"){a.hold=e==="hold";continue}if(xt(a).miner){a.mine=Xo(i,ci);continue}let l=o?.get(a)||it(se(i.x,.5,64-.5),se(i.y,.5,44-.5));a.cmds.length<16&&a.cmds.push({...l,cmd:e,id:s?.id})}}function a1(n,t,e){let i=t.team?-1:1;for(let s=0;s<e.count;s++){let r=vl(n,e,it(t.x+i*(xt(t).rad+1),t.y+(s-(e.count-1)*.5)*.88));if(r||(r=vl(n,e,t,20)),!r)continue;let o=wl(n,t.team,e.key,r);!e.miner&&t.rally&&jn(n,[o],"attack",t.rally),Nn(n,"spawn",o,.7,{f:e.side})}}function _S(n,t,e){let i=Xo(t,n.all.filter(o=>o.team===t.team&&Pe(o)&&rn(o)==="mine"));if(!i)return;let s=t.cargo?i:t.mine||Xo(i,ci),r=t.cargo?xt(i).rad+1:1.84;if(Dt(t,s)>r){Ml(n,t,s,r-.46,e);return}t.cargo?(Is(n,t.team,100),t.cargo=!1,t.path=null,n.teams[t.team].truckLoads++,Nn(n,"money",t,1.1,{text:"+100"})):(t.work=(t.work||0)+e)>3.3&&(t.work=0,t.cargo=!0,t.path=null)}function l1(n){for(let t=0;t<n.known.length;t++)n.known[t]===2&&(n.known[t]=1);for(let t of[...Xr(n),...n.posts.filter(e=>e.owner===0)]){let e=t.type?rn(t)==="hq"?14:xt(t).house?8:Math.max(8,(Cs[xt(t).gun]?.reach||4)+2):9;for(let i=Math.max(0,Math.floor(t.y-e));i<Math.min(44,t.y+e);i++){let s=Math.sqrt(Math.max(0,e*e-(i+.5-t.y)**2));n.known.fill(2,64*i+Math.max(0,Math.floor(t.x-s)),64*i+Math.min(64,Math.ceil(t.x+s)))}}}var hr=(n,t)=>t.team===0||n.known[qe(t)]===2;function c1(n,t=0){let e=on(n,t),i=e.team,s=i.side,r=!e.on&&Nt[s+"grid"]?"grid":Wm[s].find(h=>h==="grid2"?e.list.filter(d=>rn(d)==="grid"&&Pe(d)).length<2:h==="wave"?!i.waves:h==="post"?!e.sites.length:!e.have.has(h)&&(!i.seen.includes(h)||Nt[s+h]?.house||h==="truck"));if(!r)return{title:"摧毁敌方核心",body:"全选部队，进攻小地图上的红色核心。"};if(r==="wave")return{title:"发动尸潮",body:"狂躁达到 60 后，向对岸指定奔袭目标。",skill:!0};if(r==="post")return{post:!0,title:"夺下一座聚集区",body:"让地面单位在金色圆环内驻留 6 秒。"};let o=Nt[s+(r==="grid2"?"grid":r)],a=o.needs.find(h=>!e.have.has(h)&&At[s].milestones?.[h]);if(a){let h=At[s].milestones[a];return{title:h.name,body:h.tip||o.tip}}let l=e.list.find(h=>h.build&&h.type===o.id||h.q.some(d=>d.type===o.id));return{title:l?(o.house?"正在建造":"正在集结")+o.name:r==="hq"?At[s].deploy:(o.house?"建造":"召集")+o.name,body:o.tip,d:o,busy:!!l}}function El(n,t,e){return Xo(e,[hi(n,t),...n.posts.filter(i=>i.owner===t)].filter(Boolean))}function A0(n,t,e){return t.list.find(i=>i!==e&&i.type===e.type&&!i.build&&!Ge(n,i)&&i.hp>0&&Dt(i,e)<=8)}function h1(n,t,e,i=!1){return!Number.isFinite(e.x+e.y)||e.x<0||e.x>=64||e.y<0||e.y>=44?"请选择战场内的地面":M0(n,on(n,t),e,i)}var qo=6;function lu(n,t){return Wi(n,t.team).filter(e=>Dt(t,e)<=qo&&!Ge(n,e))}function E0(n,t,e){if(!Pe(e)||e.team!==t||e.type!=="2howl"||!n.all.includes(e)||n.won!==null)return"请先选中尖啸者";if(Ge(n,e))return"尖啸者已失能";if(e.nextCry>n.clock)return"恢复中 · "+Math.ceil(e.nextCry-n.clock)+" 秒";let i=n.teams[t];if(i.fury<20)return"狂躁不足 20";let s=lu(n,e).filter(r=>r.chill>0||!(r.rage>=4));if(!s.length)return"范围内已在奔袭";i.fury-=20,i.cries=(i.cries||0)+1,e.nextCry=n.clock+24,e.screamed=n.clock;for(let r of s)r.chill=0,r.rage=Math.max(r.rage||0,4);return Nn(n,"cry",e,.78,{r:qo,h:1.42,count:s.length}),""}function Wo(n,t,e){let i=on(n,t),s=i.team,r=s.side,o=At[r];if(!i.have.has(o.requires))return"需要"+cr(r,o.requires);if(!i.on)return"电网离线";if(Nt[r+o.requires]&&!i.list.some(a=>rn(a)===o.requires&&Pe(a)&&!Ge(n,a)))return cr(r,o.requires)+"已失能";if(s.ability>n.clock)return"恢复中 · "+Math.ceil(s.ability-n.clock)+" 秒";if(o.cast){let a=o.cast({s:n,i:t,p:e,team:s,stats:i,army:Wi(n,t),income:l=>Is(n,t,l)});if(a)return a}else if(o.swarm){if(s.fury<60)return"狂躁不足 60";s.fury-=60,s.waves++;let a=El(n,t,e),l=12+Math.min(s.waves*3,12);for(let c=0;c<l;c++)n.events.push({i:t,f:r,x:a.x,y:a.y,post:n.posts.indexOf(a),to:it(e.x,e.y),runner:c%4===0,due:n.clock+.15*c});for(let c of Wi(n,t))c.rage=16;t?(n.danger=it(a.x,a.y),ui(n,"第 "+s.waves+" 波尸潮 · "+(a.name||"东岸")+"方向，"+l+" 名感染者",!0)):ui(n,"第 "+s.waves+" 波尸潮 · "+l+" 名追猎者奔向猎场")}else{if(!t&&n.known[qe(e)]!==2)return"需要目标区域视野";n.events.push({i:t,f:r,x:e.x,y:e.y,due:n.clock+(r===0?2:.7)}),t&&ui(n,"敌军发动"+o.skill,!0)}return s.ability=n.clock+o.cooldown,""}function yS(n,t){if(t.f===2){if(t.post>=0&&n.posts[t.post]?.owner!==t.i)return;let e=t.runner?"runner":"inf",i=Nt["2"+e],s=vl(n,i,it(t.x+Math.cos(t.due*21)*2.4,t.y+Math.sin(t.due*21)*2.4));if(!s||n.all.length>=300)return;let r=wl(n,t.i,e,s);r.temp=n.clock+49,r.rage=16,jn(n,[r],"attack",t.to),Nn(n,"spawn",s,.51,{f:2});return}Nn(n,t.f?"emp":"blast",t,1.3,{r:5});for(let e of[...n.all])e.team!==t.i&&Dt(e,t)<5+xt(e).rad&&(t.f===0?Wr(n,t.i,e,540):(e.emp=n.clock+8,e.shield=0))}function Wr(n,t,e,i,s={},r){if(!e||e.hp<=0)return;let o=xt(e),a=n.teams[t];if(s.virus&&o.body==="inf"&&!At[o.side].swarm&&(e.disease=n.clock+7),s.acid&&(e.acid=n.clock+6),s.chill&&(e.chill=s.chill),o.body==="inf"&&(i*=s.soft||1),o.house&&(i*=s.structure||(s.kind==="bullet"||s.virus?.55:1)),o.body==="armor"&&(i*=s.hard||(["bullet","bite"].includes(s.kind)?.7:1)),r&&o.guard&&(s.kind==="bullet"||s.kind==="shell"||s.kind==="lob")&&Number.isFinite(r.sx)&&Math.cos(Math.atan2(r.sy-e.y,r.sx-e.x)-e.angle)>.34&&(i*=1-o.guard,e.blocked=n.clock),e.acid>n.clock&&(i*=1.35),t===1&&!n.difficulty&&(i*=.79),e.shield>0){let l=Math.min(e.shield,i);e.shield-=l,i-=l}if(e.lastHit=n.clock,e.hp-=i,!e.team&&o.house&&n.clock>(n.warn||0)&&(n.danger=it(e.x,e.y),n.warn=n.clock+10,ui(n,o.name+" 正遭到攻击 · 空格定位",!0)),!(e.hp>0)&&(a.kills++,n.teams[e.team].deaths++,!e.temp&&!o.house&&n.lost.length<80&&n.lost.push({x:e.x,y:e.y,id:e.id,due:n.clock+36}),At[a.side].swarm&&!e.temp&&(Is(n,t,o.house?75:21),a.fury=Math.min(a.fury+4,100),e.disease>n.clock&&n.all.length<300))){let l=wl(n,t,"inf",e);l.temp=n.clock+46,l.rage=7,a.converted++,Nn(n,"turn",l,1.2)}}function u1(n,t){let e=Cs[t.k],i=fi(n,t.to),s=e.kind==="missile"&&i?i:t;if(e.splash){Nn(n,e.kind==="acid"?"acidBurst":e.kind==="orb"?"orbBurst":e.kind==="ice"?"emp":"blast",s,.59,{r:e.splash});for(let r of n.all.slice()){if(r.team===t.i||r.hp<=0||xt(r).fly&&!e.aa)continue;let o=Dt(r,s);if(!(o>e.splash+xt(r).rad)){if(e.pull&&!xt(r).house&&o>.8){let a=it((r.x+s.x)*.5,(r.y+s.y)*.5);us(n,xt(r),a)&&Object.assign(r,a,{path:null})}Wr(n,t.i,r,e.damage*(t.to===r.id?1:.64),e,t)}}}else i&&i.team!==t.i&&Wr(n,t.i,i,e.damage,e,t);if(e.chain&&i){let r=[i];for(let o=0;o<e.chain;o++){let a=r.at(-1),l=Xo(a,n.all.filter(c=>c.team!==t.i&&c.hp>0&&!r.includes(c)&&Dt(a,c)<3.8));if(!l)break;Nn(n,"arc",a,.28,{tx:l.x,ty:l.y}),Wr(n,t.i,l,e.damage*.7,e),r.push(l)}}}function vS(n,t,e,i){let s=xt(t),r=i.velocity?Dt(t,e)/i.velocity:0;t.fired=n.clock,t.cd=i.cd/(t.rage>0?1.42:t.howl?1.25:1);let o={i:t.team,to:e.id,k:s.gun,sx:t.x,sy:t.y,x:e.x,y:e.y,due:n.clock+r},a={tank:1.93,arty:2.87,tower:1.14,at:.82,inf:.87,frost:.87}[s.key]||0,l=Math.min(a,Dt(t,e)*.76);Nn(n,i.kind,it(t.x+Math.cos(t.angle)*l,t.y+Math.sin(t.angle)*l),r||.19,{tx:e.x,ty:e.y,emitter:s.id==="1mech"||s.id==="1drone"?t.id:void 0,air:s.fly,up:xt(e).fly,h:s.key==="arty"?2.71:s.house||s.key==="tank"?1.35:s.body==="inf"?1:.95}),r?n.shots.push(o):u1(n,o),i.suicide&&(t.hp=0)}var R0=n=>n.on?1:.26,C0=(n,t)=>n.on||t.power>=0?1:.55;function MS(n,t,e,i,s){let r=i.team;if(t.repair&&t.hp<t.max&&r.money>s*9&&(t.hp=Math.min(t.max,t.hp+s*32),r.money-=s*9),t.hp>=t.max&&(t.repair=!1),Ge(n,t))return;let o=e.key;if(At[e.side].shield&&o==="mine"&&i.on){let l=i.list.filter(c=>Pe(c)&&rn(c)==="mine").length;Is(n,t.team,s*(10+se(i.supply-i.load,0,118)*.099)/Math.pow(l,.68))}if(o==="pit"){let l=i.list.filter(c=>Pe(c)&&rn(c)==="pit").length;Is(n,t.team,s*9/l**.66)}let a=t.q[0];if(a&&(a.left-=s*R0(i))<=0){let l=Nt[a.type];t.q.shift(),a1(n,t,l),t.team||ui(n,l.name+" 到位"+(l.count>1?" × "+l.count:""))}}function SS(n,t,e,i){let s=xt(t),r=i.team;if(t.walk=!1,t.cd-=e,t.rage>0&&(t.rage-=e),t.chill>0&&(t.chill-=e),t.build){let h=Math.min(t.build,e*C0(i,s));t.build-=h,t.hp=Math.min(t.max,t.hp+h*t.max*.75/s.time),t.build<1e-6&&(t.build=0,Nn(n,"spawn",t,1,{f:s.side}),t.team||ui(n,s.name+" 已就绪"),s.key==="hq"&&At[r.side].swarm&&a1(n,t,Nt[r.side+"inf"]));return}if(s.house&&MS(n,t,s,i,e),t.leap&&Qm(n,t,Wr,Nn)||Ge(n,t)||s.house&&!i.on&&s.power<0)return;if(At[s.side].shield&&i.on&&n.clock-t.lastHit>5&&(t.shield=Math.min(t.max*.32,t.shield+e*t.max*.045)),s.miner){_S(n,t,e);return}if(t.type==="1tower"&&i.supply-i.load>=18&&!(t.discharge>n.clock)){let h=n.all.filter(d=>d.team!==t.team&&d.hp>0&&!xt(d).house&&!xt(d).fly&&Dt(d,t)<=6);if(h.length>=5){let d=A0(n,i,t);d&&Nn(n,"arc",t,.62,{tx:d.x,ty:d.y,h:2.7}),t.discharge=n.clock+23,r.discharges=(r.discharges||0)+1;for(let f of i.list)Dt(t,f)<=7&&(f.shield=Math.min(f.max*.32,f.shield+h.length*14));Nn(n,"emp",t,.76,{r:6});for(let f of h)Nn(n,"arc",t,.35,{tx:f.x,ty:f.y,h:2.7}),f.chill=3.25,Wr(n,t.team,f,d&&xt(f).body==="inf"?84:44)}}let o=t.cmds[0],a=o?.id&&fi(n,o.id),l=()=>{t.cmds.shift(),t.path=null};if(o?.id&&(!a||a.hp<=0)){l();return}if(o?.cmd==="move"){Ml(n,t,o,.4,e)&&l();return}let c=Cs[s.gun];if(c){let h=f=>f&&f.hp>0&&f.team!==t.team&&(!xt(f).fly||c.aa),d=a||fi(n,t.target);if(a&&!h(a)){l();return}if(!a&&(!h(d)||n.frame%6===t.id%6||Dt(t,d)>c.reach+5)){let f=1/0;d=null;for(let u of n.all){if(!h(u))continue;let p=Dt(t,u)-xt(u).rad-s.rad;if(p<(c.min||0)&&c.min||p>c.reach+(t.hold||s.house?0:At[s.side].swarm?5:2.4))continue;let x=(s.id==="2runner"&&!(t.nextLeap>n.clock)&&p>c.reach&&(xt(u).miner||xt(u).body==="inf")?-2.1:0)+p+(p>c.reach?4:0)+(xt(u).house&&!xt(u).gun?3:0);x<f&&(d=u,f=x)}t.target=d?.id}if(d){let f=Dt(t,d)-xt(d).rad-s.rad;if(t.angle=Math.atan2(d.y-t.y,d.x-t.x),f<=c.reach&&(!c.min||f>=c.min)){t.cd<=0&&vS(n,t,d,c);return}if(f>c.reach&&s.speed&&!t.hold){if(s.id==="2runner"&&jm(n,t,d))return;Ml(n,t,d,xt(d).rad+s.rad+c.reach*.88,e);return}if(a){l();return}}}o&&Ml(n,t,o,.43,e)&&l()}function bS(n,t){for(let e of n.posts){let i=new Set;for(let r of n.all)!Pe(r)||xt(r).house||xt(r).miner||xt(r).fly||Dt(e,r)>2.8||i.add(r.team);let[s]=i;i.size===1&&e.owner!==s?(e.candidate!==s&&(e.meter=0,e.candidate=s),e.meter+=t/6,e.meter>=1&&(e.owner=s,e.meter=0,ui(n,(s?"敌方":"我方")+"夺取"+e.name,!!s))):(!i.size||i.size===1)&&(e.meter=Math.max(0,e.meter-t/4)),e.owner>=0&&Is(n,e.owner,t*5)}}function bl(n,t,e,i=Ce[t]){let s=e.key==="mine"&&e.side===0;for(let r=0;r<135;r++){let o=4+r%5*1.38,a=2.39996*r+(s?3.3:e.key==="tower"?.17:1.34),l=it(i.x+(t?-1:1)*Math.cos(a)*o,i.y+Math.sin(a)*o);if(!Xi(n,t,e,l))return l}}function wS(n,t,e){let i=t.list.filter(c=>c.type===e.id&&c.hp>0),s=Ce[1],r=i.length>1&&i.filter(c=>c.y<26).length<(n.posts[0].owner===0?2:1),o=r?it(s.x-4,s.y-7):it(s.x-8,s.y+1.5),a=1/0,l;for(let c=s.x-9;c<=s.x+3;c+=.5)for(let h=s.y-6;h<=s.y+6;h+=.5){let d=it(c,h),f=Dt(d,o),u=Dt(d,s),p=i.filter(x=>Dt(x,d)<=8),g=f*.9+u*.7-(r?1.5:5)*p.length+p.reduce((x,m)=>x+Math.max(0,4.6-Dt(m,d))*2,0);r&&!p.length||g>=a||Xi(n,1,e,d)||(a=g,l=d)}return l}function TS(n,t){let e=t.team,i=e.side,s=m=>Nt[i+m],r=m=>t.list.filter(y=>rn(y)===m).length;if(At[i].think)return At[i].think({s:n,st:t,train:m=>Hr(n,1,s(m)),build:m=>{let y=s(m),S=bl(n,1,y);return S&&au(n,1,y,S)},power:m=>Wo(n,1,m),army:Wi(n,1),order:jn});let{policy:o}=At[i],l=At[n.teams[0].side].swarm&&(i===0||i===1),c=l&&i===1&&n.difficulty&&t.have.has("camp"),h=c&&(r("tower")<2||r("grid")<2),d=l?i===0?["grid","camp","mine","truck","tower","plant",...n.difficulty?["truck"]:[],"tank","grid","tower","tech"]:["grid","mine","camp","tower","grid",...n.difficulty?["mine","tower"]:[],"air",...n.difficulty?["tower","grid"]:["tower"],...c&&n.posts[0].owner===0?["tower"]:[],"tech"]:At[i].plan,f=m=>t.list.flatMap(y=>y.q).filter(y=>y.type===i+m).length;if(l){let m=Wi(n).filter(y=>Dt(y,Ce[1])<14||t.list.some(S=>Dt(S,y)<8));if(m.length>=4){e.underAttack=n.clock+4;for(let y of t.list)xt(y).house&&y.hp<y.max&&(h&&(y.hp>y.max*.4||rn(y)!=="hq")?y.repair=!1:e.money>90&&(y.repair=!0));if(i===1&&t.have.has("tech")){let y=m.slice().sort((S,M)=>Dt(S,Ce[1])-Dt(M,Ce[1]))[0];Wo(n,1,y)}}}let p=c&&r("grid")<2&&t.list.some(m=>m.type==="1tower"||m.type==="1air")?"grid":d.find((m,y)=>r(m)+t.list.flatMap(S=>S.q).filter(S=>S.type===i+m).length<d.slice(0,y+1).filter(S=>S===m).length);if(p&&!fs(n,1,s(p),t)){let m=s(p);if(m.house){let y;if(l&&p==="tower"){let S=[it(45.3,31),i===1&&n.difficulty?it(48.7,27.3):it(51,23.5),c?it(51.5,31.4):it(48.4,29.4),it(47,32.4)];y=c&&r("tower")?wS(n,t,m):S.find(M=>!Xi(n,1,m,M))}c&&p==="grid"&&r("tower")>=2&&(y=[it(57,31),it(56,26),it(58,28)].find(S=>!Xi(n,1,m,S))),c&&p==="tech"&&(y=[it(58,30),it(56,33),it(59,28),it(54,34)].find(S=>!Xi(n,1,m,S))),c&&p==="air"&&(y=[it(57,32),it(59,26),it(59,34)].find(S=>!Xi(n,1,m,S))),y??=bl(n,1,m),y&&au(n,1,m,y)}else Hr(n,1,m)}if(l&&i===0&&t.have.has("plant")&&r("tank")<(n.difficulty?3:1)&&!f("tank")&&e.money>=315&&Hr(n,1,s("tank")),l&&i===1&&!h&&t.have.has("air")&&r("drone")<(c&&n.clock>155&&r("tower")>=2?3:2)&&!f("drone")&&Hr(n,1,s("drone")),(!h||e.money>490)&&(e.money>490||!p||t.pop<(l?2:4))&&t.pop<(n.difficulty?61:37))for(let m=0;m<o.length;m++){let y=s(o[e.prod++%o.length]);if(!Hr(n,1,y))break}let g=Wi(n,1);if(c&&n.posts[0].owner===0&&!(e.retake>n.clock)&&!(e.underAttack>n.clock)&&t.on){let m=g.filter(y=>!xt(y).fly&&!y.cmds.length&&Dt(y,Ce[1])<15).sort((y,S)=>xt(S).speed-xt(y).speed).slice(0,2);if(m.length){jn(n,m,"attack",n.posts[0]);for(let y of m)y.patrolUntil=n.clock+15;e.retake=n.clock+32,e.patrols=(e.patrols||0)+1}}let x=c?hi(n,0):null;if(c&&x&&n.clock>=180&&!(e.nextWing>n.clock)&&t.on&&t.list.filter(m=>m.type==="1tower"&&Pe(m)&&!Ge(n,m)).length>=2){let m=g.filter(y=>xt(y).fly&&Dt(y,Ce[1])<15&&!y.cmds.some(S=>S.id&&S.id===x?.id));if(m.length>=(e.sorties>=2?3:2)&&hi(n,1)?.hp>hi(n,1)?.max*.5){let y=hi(n,0);y&&(jn(n,m,"move",it(6,39)),jn(n,m,"move",it(2.5,29),null,!0),jn(n,m,"focus",y,y,!0),e.sorties=(e.sorties||0)+1,e.nextWing=n.clock+38,ui(n,"研究所无人机越河突袭 · 保护感染源",!0))}}if(n.clock>=e.attack&&g.length&&!(e.underAttack>n.clock)){let m=g.filter(M=>!(c&&xt(M).fly&&M.cmds.some(b=>b.id&&b.id===x?.id))&&!(M.patrolUntil>n.clock)&&(!M.cmds.length||Dt(M,Ce[1])<13)),y=!n.difficulty&&!e.raids?m.slice(0,Math.ceil(m.length*.42)):m,S=c&&n.posts[0].owner===0||e.raids%3===1;if(S&&jn(n,y,"attack",it(43,10)),jn(n,y,"attack",S?it(23,10):it(26,30),null,S),jn(n,y,"attack",Ce[0],null,!0),At[i].shield){let M=y.filter(w=>xt(w).fly),b=Xr(n).find(w=>rn(w)==="grid");b&&jn(n,M,"focus",b,b)}e.raids++,e.attack=n.clock+(n.difficulty?38:57)}if(!At[i].swarm&&(n.clock>e.attack-28||e.raids)){let m=Xo(Ce[1],Wi(n));m&&g.some(y=>Dt(y,m)<9)&&Wo(n,1,m)}}function qr(n){let t=n.teams[1];return t.waveHeld?1/0:Math.ceil(t.firstWave-n.clock-1e-7)}function AS(n,t){let e=t.team,i=At[e.side];if(!i.swarm||i.think||!t.have.has("hq"))return;if(!(t.have.has(i.requires)&&t.list.some(r=>rn(r)===i.requires&&Pe(r)&&!Ge(n,r)))){!e.waveHeld&&qr(n)<=25&&ui(n,"尸潮集结中断 · 趁机巩固防线",!0),e.waveHeld=!0;return}e.waveHeld&&(e.waveHeld=!1,e.firstWave=Math.max(e.firstWave,n.clock+18)),!(n.clock+1e-7<e.firstWave)&&(Wo(n,1,Ce[0])?(e.waveHeld=!0,ui(n,"尸潮尚未成形 · 暂时解除警报",!0)):e.firstWave=n.clock+(n.difficulty?65:86))}function f1(n,t=.05){if(n.won!==null||!n.started)return;n.clock+=t,n.frame++,n.fx=n.fx.filter(r=>n.clock-r.t<r.life),n.shots=n.shots.filter(r=>n.clock<r.due?!0:(u1(n,r),!1)),n.events=n.events.filter(r=>n.clock<r.due?!0:(yS(n,r),!1)),i1(n,t,Wr);let e=n.teams.map((r,o)=>on(n,o));AS(n,e[1]);let i=n1(n,e[0],hr);i&&ui(n,i),n.frame%16===0&&e[1].team.side===0&&At[e[0].team.side].swarm&&s1(n,e[1],Wi(n));for(let[r,o]of e.entries()){let a=o.team;if(!o.have.has("hq"))continue;At[a.side].update?.({s:n,i:r,team:a,stats:o,dt:t,income:c=>Is(n,r,c)});let l=At[a.side].baseIncome??(r?n.difficulty?3:1.8:3.5);l&&Is(n,r,t*l);for(let c of o.have)a.seen.includes(c)||(a.seen.push(c),a.first[c]=Math.round(n.clock*20)/20);if(!r&&a.track&&o.have.has(a.track)&&(ui(n,"目标达成 · "+Nt[a.side+a.track].name),delete a.track),At[a.side].swarm&&(a.fury=Math.min(100,a.fury+t*(.46+(o.have.has("choir")?.24:0)+.25*o.sites.length)),n.frame%6===0)){let c=o.list.filter(d=>rn(d)==="pit"&&Pe(d)),h=o.list.filter(d=>rn(d)==="howl"&&Pe(d)&&!Ge(n,d));for(let d of o.list)xt(d).house||(d.howl=!Ge(n,d)&&h.some(f=>Dt(d,f)<=qo));if(r&&n.difficulty&&a.fury>=20&&qr(n)>12){for(let d of h)if(lu(n,d).filter(f=>f.chill>0).length>=3&&!E0(n,r,d))break}for(let d of n.lost)!d.used&&c.some(f=>Dt(d,f)<14)&&(d.used=!0,Is(n,r,32),a.reclaimed++,Nn(n,"money",d,1,{text:"+32"}))}if(r)n.clock>a.auto&&(TS(n,o),a.auto=n.clock+(n.difficulty?2.5:3.9));else{let c=hs[a.side].filter(h=>Al(h,o)&&!a.unlocks.includes(h.key));c.length&&(a.unlocks.push(...c.map(h=>h.key)),ui(n,"解锁 · "+c.map(h=>h.name).join(" / ")))}}n.lost=n.lost.filter(r=>r.due>n.clock&&!r.used);let s=n.all.slice();for(let r=0;r<s.length;r++){let o=s[r];if(o.temp<n.clock&&(o.hp=0),!(o.hp<=0)&&(SS(n,o,t,e[o.team]),!xt(o).house))for(let a=0;a<r;a++)$m(n,o,s[a])}for(let r of n.all)if(r.hp<=0){let o=xt(r);o.house&&n.rev++,r.sold||(Nn(n,o.body==="inf"?"down":"blast",r,.8,{r:o.rad*1.59}),(o.house||o.body==="armor")&&(n.scars.push({x:r.x,y:r.y,t:n.clock,r:o.rad}),n.scars.length>48&&n.scars.shift()))}n.all=n.all.filter(r=>r.hp>0),hi(n)?hi(n,1)||(n.won=!0):n.won=!1,bS(n,t),!n.headless&&n.frame%5===0&&l1(n)}function d1(n){if(n?.version!==3||n.teams?.length!==2||!Array.isArray(n.all)||!Array.isArray(n.known)||n.known.length!==2816)throw Error("无法识别战局");let t=structuredClone(n);for(let[e,i]of t.teams.entries()){let s=i.code?At.findIndex(r=>r.code===i.code):i.side;if(!At[s])throw Error("此版本缺少存档所用阵营");if(s!==i.side)for(let r of t.all.filter(o=>o.team===e))for(let o of[r,...r.q])o.type=s+o.type.slice(String(i.side).length);for(let r of t.events)r.i===e&&(r.f=s);i.side=s,i.code=At[s].code,i.first??={},i.track&&!Nt[s+i.track]&&delete i.track,i.progress??=At[s].initialProgress?.()??{}}for(let e of t.all)if(!Nt[e.type]||e.q.some(i=>!Nt[i.type]))throw Error("存档兵种不可用");return t}function m1(n,t,e){let i="#ffcf76",s="#ff8060",r="#77efdc",o=(g,x,m,y,S)=>{n.fillStyle=S,n.fillRect(g,x,m,y)},a=(g,x,m=1,y=[])=>{n.setLineDash(y),n.beginPath();for(let[S,M]of g)n.lineTo(S,M);n.strokeStyle=x,n.lineWidth=m,n.stroke(),n.setLineDash([])},l=(g,x,m,y,S=18)=>{n.font="bold "+S+"px system-ui",n.fillStyle=y,n.textAlign="center",n.fillText(m,g,x)},c=(g,x,m,y)=>{n.save(),n.translate(g,x),n.rotate(Math.PI/4),o(-m,-m,2*m,2*m,y),n.restore()};o(0,0,640,440,"#172732");for(let g=0;g<44;g++)for(let x=0;x<64;x++)t.known[g*64+x]&&o(x*10,g*10,10,10,"#203740");for(let[g,x,m,y]of xl){let S=[[g*10,x*10],[m*10,y*10]];a(S,"#42606b",28),a(S,"#273a46",26),a(S,"#6b8185",1,[7,8])}o(290,0,60,440,"#0a1d29");for(let g=0;g<440;g+=10)if(ar(32,g/10))for(let x=0;x<3;x++)a([[296+x*17,g+6],[300+x*17,g+4],[305+x*17,g+6]],"#20465d",1);for(let g of[289,351])o(g-1,0,2,440,"#496474");for(let[g,x]of[[100,40],[300,60]]){o(279,g-x/2,82,x,"#566169");for(let m of[-1,1])a([[279,g+m*(x/2-1)],[361,g+m*(x/2-1)]],i,3,[8,5]);a([[279,g],[361,g]],"#aeb2ab",1,[5,4])}for(let g of lr){let x=10*(g.x-g.w/2),m=10*(g.y-g.h/2);o(x,m,g.w*10,g.h*10,"#49616b"),o(x+1,m+1,g.w*10-2,g.h*10-2,"#11232e");for(let y=4;y<10*g.w-2;y+=5)o(x+y,m+3,1,10*g.h-6,"#26404a")}for(let g=0;g<=640;g+=40)o(g,0,1,440,"#7bbbd924");for(let g=0;g<=440;g+=40)o(0,g,640,1,"#7bbbd924");for(let g=0;g<16;g++)o(g*40,0,2,7,"#8db1b9");for(let g=1;g<11;g++)o(0,g*40,7,2,"#8db1b9");for(let g of ci)c(10*g.x,10*g.y,6,i);for(let g of t.all){if(!hr(t,g))continue;let x=xt(g);if(x.key==="hq")continue;let m=x.house?8:4,y=g.team?s:r;o(g.x*10-m,g.y*10-m,2*m,2*m,y),x.house&&o(g.x*10-m+2,g.y*10-m+2,2*m-4,2*m-4,"#203640")}let h=10*e.origin.x,d=10*e.origin.y,f=e.origin===t.posts[0],u=f?100:300,p=h<290?[[h,d],[172,u]]:[[h,d],[412,u],[190,u]];a(p,"#ff7d55",3,[10,6]);for(let g of h<290?[205]:[395,315,210])a([[g+8,u-8],[g,u],[g+8,u+8]],"#ff9d79",5);for(let g of[Ce[0],Ce[1],...t.posts]){let x=g.x*10,m=g.y*10,y=g===Ce[0]||g.owner===0?r:g===Ce[1]||g.owner===1?s:i,S=e.origin.x===g.x&&e.origin.y===g.y,M=g.name||(g===Ce[0]?"我方基地":"感染源");n.beginPath(),n.arc(x,m,22,0,Math.PI*2),n.strokeStyle=y,n.lineWidth=2,n.stroke(),c(x,m,10,y),c(x,m,5,"#10232b");let b=S?80:60;a([[x,m-22],[x,m-b]],y,1.6);let w=S?126:100;o(x-w/2,m-b-15,w,30,"#09141cf7"),l(x,m-b+7,M,y,19),S&&l(x,m-b-24,"▲ 出发点",s,16)}l(320,f?151:365,f?"北桥":"南桥","#e3eff3"),l(469,419,"虚线为可能的进攻方向","#ffb399",16)}function Yo(n,t,e){let i,s=0,r=(o,a,l,c=0)=>{s++,(!i||a<i.left)&&(i={unit:o.id,left:a,remaining:l,wait:c})};for(let o of t.list){o.type===e.id&&o.build&&r(o,o.build/C0(t,e),o.build);let a=Math.max(0,(o.emp||0)-n.clock);for(let l of o.q){let c=a+l.left/R0(t);l.type===e.id&&r(o,c,l.left,a),a=c}}if(i)return{...i,count:s,seconds:Math.max(1,Math.ceil(i.left-1e-6))}}function P0(n,t){let e=[],i=new Set,s=t.side;function r(o){if(i.has(o))return;i.add(o);let a=Nt[s+o],l=n.have.has(o);if(!l&&a)for(let c of a.needs)r(c);e.push({key:o,item:a,done:l,name:cr(s,o)})}for(let o of t.needs)r(o);return e}function L0(n,t){if(!t||t.side!==n.teams[0].side||t.key==="hq"||!n.started||n.won!==null)return!1;let e=n.teams[0];return on(n).have.has(t.key)?!1:(e.track=t.key,!0)}function g1(n,t){let e=n.posts.filter(s=>s.owner!==0).sort((s,r)=>Dt(s,Ce[0])-Dt(r,Ce[0]))[0];if(!e)return;let i=t.list.filter(s=>Pe(s)&&xt(s).speed&&!xt(s).fly&&!xt(s).miner).length;return{title:"占领"+e.name,body:i?"派地面兵进金圈，守满 6 秒。敌人在圈内时暂停计时。":"先生产地面部队，矿车和飞行器不能占站。",post:e,action:"定位"+e.name}}function I0(n,t,e){let i=At[e.side],s=Yo(n,t,e);if(s){let l=fi(n,s.unit),c=Ge(n,l)&&!l.build?"失能中":s.wait>.05?"排队中":e.house?"施工中":"生产中";return{d:e,busy:!0,job:s,title:e.name+" · "+s.seconds+" 秒",body:c+"。"+(s.wait>.05?"已计入前方队列与暂停时间。":e.tip),action:"定位"}}if(e.key==="hq")return{d:e,title:i.deploy,body:i.tag+"。点击下方插画开始。"};let r=fs(n,0,e,t),o=e.house?"建造":i.swarm?"唤醒":e.miner?"制造":e.body==="inf"?"训练":"生产",a=e.tip;return r?a=r+"。"+(r.includes("不足")?t.have.has("truck")?"等矿车卸货，或取消未完成的训练。":"可等待收入，或取消未完成的训练。":r.includes("队列")?"选生产设施，点队列里的 × 取消订单。":"等空位或调整队列。"):e.power<0&&Nt[e.side+"grid"]&&t.supply-t.load+e.power<0?a="完工将缺电 "+(t.load-t.supply-e.power)+"。建议先补建"+Nt[e.side+"grid"].name+"。":e.id==="0truck"?a="自动运矿。保住矿车、精炼厂和兵营，就能造装甲车间。":e.id==="0inf"?a=t.have.has("mine")?"选中步枪兵，点南站金圈占领。坦克掩护时能更久守住桥口。":"步枪兵能抢占南站。也可以先建精炼厂，攒钱出车。":e.id==="0plant"&&(a="兵营、精炼厂和矿车已齐。完工后可造坦克和猎车兵。"),{d:e,title:o+e.name,body:a,reason:r,action:r?"查看条件":e.house?"选址":o}}function D0(n,t=on(n)){let e=t.team,i=e.side,s=Nt[i+e.track],r=s&&!t.have.has(s.key)?s:null,o=c1(n);if(!n.started||!t.have.has("hq"))return I0(n,t,Nt[i+"hq"]);if(!t.on&&Nt[i+"grid"]){let a=I0(n,t,Nt[i+"grid"]),l=t.list.filter(h=>xt(h).power>0&&h.emp>n.clock),c=t.load-t.supply;if(l.reduce((h,d)=>h+xt(d).power,0)>=c&&!a.busy){let h=0,d=l.sort((f,u)=>f.emp-u.emp).find(f=>(h+=xt(f).power)>=c);return{title:"电源失能 · "+Math.ceil(d.emp-n.clock)+" 秒",body:"电源恢复后自动联网。防御停机，队列减速。",action:"定位",job:{unit:d.id},emergency:!0,pin:r}}return{...a,emergency:!0,pin:r,title:"缺电 "+c+" · "+a.title,body:a.reason||"防御停机，队列减速。优先接通电源。"}}if(r||o.d){let a=r||o.d,l=P0(t,a),c=l.filter(f=>!f.done),h=c.find(f=>!f.item||Al(f.item,t)&&!Yo(n,t,f.item))||c[0];return h?.key==="post"?{...g1(n,t),pin:r}:h&&!h.item?{title:h.name,body:At[i].milestones[h.key]?.tip||a.tip,pin:r}:{...I0(n,t,h?.item||a),pin:r,needs:l}}if(o.skill){let a=Number(At[i].skillCost)||0,l=Math.max(0,Math.ceil(a-e.fury));return{...o,action:l?"定位南站":"指定目标",body:l?"还差 "+l+" 狂躁。"+(n.posts[1].owner===0?"南站正加速积攒。守住它，援军可从这里出发。":"抢占南站能加快积攒，也能让尸潮从前线出发。"):"指定猎场。尸潮从最近的己方据点或感染源出发。",post:l?n.posts[1]:null}}return o.post?g1(n,t):{...o,action:"定位敌方",post:Ce[1]}}function Rl(n,t=on(n)){if(!At[n.teams[1].side].swarm)return;let e=Nt[t.team.side+"tower"],i=El(n,1,Ce[0]),s=t.team.side===0&&t.have.has("tower")&&t.have.has("plant"),r=i?.name?i:n.posts.find(c=>c.owner===1)||n.posts[1],o=qr(n),a,l;if(!t.on)a="先恢复供电。当前炮塔停火，队列减速。",l="恢复供电";else if(!e||!t.have.has("tower"))a="防御塔建在基地靠桥的一侧，步兵撤到塔后，让尸群在路口集中。",l=e?"准备"+e.name:"查看防线";else if(t.team.side===1){let c=t.supply-t.load;a=c<18?"余电还差 "+(18-c)+"。补聚变堆，给电弧塔留出 18 余电。":"5 个敌人靠近触发放电。两座塔相距 8 格以内能增强放电。",l=c<18?"补建聚变堆":"查看电弧塔"}else s?(a=t.team.ambush?"已设伏。三个可见地面敌人进入虚线区时开火。可重新选址。":t.team.lineReady>n.clock?"燃烧弹正在补充，先用坦克守桥。可利用这段时间派兵夺站。":"把火带预设在机枪堡前。三个可见地面敌人进入虚线区后自动开火，此时才开始冷却。",l=t.team.lineReady>n.clock?"冷却 "+Math.ceil(t.team.lineReady-n.clock)+" 秒":t.team.ambush?"重新设伏":"预设火带"):(a="步枪兵在机枪堡后排开，车间完工后可向桥头施放燃烧封锁。",l="准备装甲车间");return{text:a,action:l,origin:i,station:r,line:s,wait:o,tower:e}}var Zi=10333109,Cl=12766929,Tn=6518405,je=3359566,wn=2108214,Zo=1055267,Il=406337,ur=9544364,qi=2682342;var ds=[-1,1],Yi=Math.PI,ES=[0,0,Yi/2];function Jo(n){return{plate:(i,s,r,o=Zi,a=2,l=.014)=>{let c=new Lo(i.map(x=>new lt(...x))),h=r-2*l,d=new Ya(c,{depth:h,bevelEnabled:!0,bevelSegments:1,bevelSize:l,bevelThickness:l});d.computeBoundingBox();let{min:f,max:u}=d.boundingBox,p=d.attributes.uv,g=d.attributes.position;for(let x=0;x<g.count;x++){let m=(g.getX(x)-f.x)/(u.x-f.x),y=(g.getY(x)-f.y)/(u.y-f.y),S=(g.getZ(x)-f.z)/(u.z-f.z),M=Math.abs(d.attributes.normal.getZ(x))>.8;p.setXY(x,M?m:(m+y)*.5,M?y:S)}n.put(d,0,0,s-h/2,1,1,1,o,void 0,a)},pivot:(i,s,r,o,a)=>{for(let[l,c,h]of[[0,1,je],[.026,.82,Tn],[.048,.7,wn],[.065,.38,ur],[.074,.2,Il]])n.rod([i,s,r+l*a],[i,s,r+(l+.028)*a],o*c,h,o*c,1,14);for(let l=0;l<6;l++){let c=l*Yi/3;n.box(i+Math.cos(c)*o*.59,s+Math.sin(c)*o*.59,r+.08*a,.023,.023,.022,ur)}}}}function RS(n){let{rod:t,led:e,box:i,tube:s}=n,{plate:r}=Jo(n);r([[-.48,.28],[-.3,.1],[.22,.14],[.46,.4],[.53,.85],[.12,1.078],[-.49,.93]],0,.788,je,1,.038),r([[-.41,.78],[-.21,1.042],[.161,1.104],[.61,.937],[.53,.739],[.18,.653]],0,.686,Zi,2,.035),r([[-.19,1.05],[.16,1.114],[.63,.94],[.61,.895],[.106,1.03]],0,.344,Cl),r([[.29,.818],[.65,.89],[.618,.672],[.438,.543],[.24,.6]],0,.61,Zo,1),r([[.343,.68],[.51,.5],[.456,.237],[.286,.166],[.008,.234]],0,.548,Tn),i(.65,.8,0,.047,.094,.49,Il,1,[0,0,-.19]),e(.677,.815,0,.026,.032,.401,qi),i(.464,.381,0,.11,.204,.34,wn,1,[0,0,-.26]);for(let o=0;o<5;o++)i(.534,.387,(o-2)*.062,.033,.161,.022,je,0,[0,0,-.26]);for(let o of ds){let a=o*.422;r([[-.49,.851],[-.264,.982],[.114,.96],[.462,.806],[.407,.494],[.255,.291],[-.127,.375],[-.418,.511]],a,.18,Zi),r([[-.115,.447],[.397,.528],[.29,.213],[.097,.103],[-.248,.239]],a,.103,je,1),i(.474,.548,o*.369,.116,.13,.133,je,1,[0,0,-.26]),e(.538,.555,o*.37,.036,.049,.097,qi),r([[-.685,.343],[-.632,.97],[-.485,1.034],[-.382,.866],[-.444,.301]],o*.263,.293,Tn);for(let l=0;l<7;l++)i(-.691+l*.006,.48+l*.069,o*.261,.058,.036,.243,Zo,1,[0,0,.16]);t([-.471,.97,o*.34],[-.51,1.267,o*.34],.022,wn,.012),t([-.015,.695,a],[-.015,.695,.91*o],.222,wn,.213,1,16),r([[-.467,.98],[.046,1.013],[.322,.882],[.423,.452],[.228,.441],[-.024,.529],[-.398,.471]],o*.758,.465,je,1,.029),r([[-.495,.884],[-.398,1.029],[.091,1.065],[.352,.924],[.454,.58],[.14,.492],[-.181,.522],[-.412,.653]],o*.784,.492,Cl,2,.026),r([[-.389,.67],[-.235,.885],[.213,.861],[.292,.645],[.024,.549]],o*1.045,.041,Zi,2,.009);for(let l=0;l<4;l++)i(-.307+l*.072,1.069+l*.004,.803*o,.04,.032,.302,wn,1,[0,0,.07]);for(let l of ds)i(.008+l*.074,.718,1.076*o,.182,.044,.019,624260,-1,[0,0,.613*l]);for(let[l,c]of[[-.377,.74],[.312,.707],[.196,.922],[-.272,.951]])i(l,c,1.047*o,.032,.031,.029,wn,1);i(.386,.826,.79*o,.033,.119,.245,wn,1,[0,0,.295]);for(let l=-1;l<2;l++)i(.414,.83,(.77+l*.062)*o,.033,.072,.029,Tn,1,[0,0,.295]);t([-.097,.638,.807*o],[.047,-.008,.967*o],.148,wn,.16,1,12),t([-.263,.552,.927*o],[-.061,.074,1.029*o],.056,je,.045,1,10),t([.092,.548,.918*o],[.168,.175,1.033*o],.067,ur,.047,0,10),r([[-.159,.411],[.055,.351],[.202,.108],[.088,-.058],[-.13,-.023],[-.214,.162]],o*.966,.255,Tn,1)}s(0,.134,0,.326,.27,wn,.362,16,1),s(0,.105,0,.354,.071,ur,.354,16,1)}function CS(n){let{rod:t,led:e,box:i,tube:s}=n,{plate:r}=Jo(n),o=(a,l,c,h,d,f=1)=>t([a,0,0],[l,0,0],c,h,d,f,16);o(-.19,.67,.168,wn,.163),o(.33,.68,.145,je,.147),o(.637,.82,.176,Tn,.128),o(.815,.868,.131,Zo,.125),o(.862,.892,.076,qi,.076,-2);for(let a of ds){r([[-.223,.117],[-.152,.221],[.211,.22],[.446,.109],[.392,-.056],[.09,-.18],[-.18,-.11]],.175*a,.081,Zi,2,.018),r([[.335,.151],[.506,.177],[.671,.08],[.606,-.011],[.369,.011]],a*.148,.119,Tn);for(let l=0;l<3;l++)i(-.072+l*.072,.06,.227*a,.039,.145,.017,je,1,[0,0,-.34]);e(.459,.091,.215*a,.127,.021,.014,qi),t([.32,-.142,.112*a],[.717,-.11,.094*a],.036,ur,.032,1)}r([[-.162,.141],[-.102,.254],[.38,.263],[.557,.149],[.465,.131]],0,.313,Cl);for(let a=0;a<3;a++)o(.453+.071*a,.483+.071*a,.176,Zo,.176);s(.888,0,0,.059,.022,11534334,.059,16,-2,ES)}function IS(n,t){let{rod:e}=n,{plate:i,pivot:s}=Jo(n);e([0,0,0],[0,-.621,0],.177,wn,.125,1,14),i([[-.179,-.009],[.034,.107],[.21,.019],[.216,-.369],[.058,-.525],[-.122,-.487]],0,.345,Tn,1),i([[-.141,.012],[.101,.077],[.242,-.041],[.212,-.276],[.038,-.377],[-.137,-.28]],.12*t,.215,Zi),s(0,0,.212*t,.181,t),e([-.166,-.131,.111*t],[-.178,-.52,.111*t],.064,ur,.034,0,10)}function PS(n,t){let{rod:e,box:i,led:s}=n,{plate:r,pivot:o}=Jo(n);e([0,0,0],[0,-.683,0],.121,wn,.105,1,14),r([[-.214,-.158],[-.007,-.052],[.174,-.283],[.17,-.563],[-.068,-.631],[-.164,-.448]],0,.317,je,1),r([[.007,-.108],[.149,-.143],[.229,-.253],[.177,-.49],[.074,-.63],[-.074,-.516],[-.104,-.313]],.113*t,.17,Zi),r([[-.192,-.211],[-.117,-.146],[-.079,-.341],[-.058,-.53],[-.208,-.561]],.11*t,.161,Tn,1),r([[.096,.186],[.238,.049],[.204,-.164],[.102,-.212],[.07,.042]],0,.383,Cl),o(0,0,.18*t,.174,t);for(let a=0;a<3;a++)i(.104,-.292-a*.057,.208*t,.11,.025,.017,wn,1);s(.083,-.491,.21*t,.097,.026,.021,qi),e([-.157,-.161,0],[-.146,-.631,0],.047,ur,.037,0)}function LS(n,t){let{box:e}=n,{plate:i,pivot:s}=Jo(n);i([[-.247,-.177],[-.207,-.026],[-.081,.104],[.116,.09],[.269,-.081],[.273,-.183]],0,.383,je,1),i([[-.197,.029],[.049,.112],[.154,.074],[.27,-.081],[.153,-.138],[-.189,-.078]],0,.438,Zi),s(0,.003,.214*t,.099,t);for(let r of ds)i([[.109,-.211],[.166,-.071],[.291,-.066],[.409,-.164],[.394,-.211]],r*.128,.16,Tn,1,.009),e(.301,-.187,r*.126,.203,.042,.112,wn,1);e(-.149,-.19,0,.213,.04,.371,Zo,1)}function x1({group:n,box:t,rod:e},i,s){s(n,"thorax",i("helix:thorax",RS),0,1.317,0),e([0,1.31,-.571],[0,1.31,.571],.153,je,.153,1,16),t(0,1.308,0,.4,.213,.585,Tn,1);for(let a of ds){s(n,"upper"+a,i("helix:upper"+a,h=>IS(h,a)),0,1.31,a*.431);let l=n.children.at(-1);s(l,"lower",i("helix:shin"+a,h=>PS(h,a)),0,-.625,0);let c=l.children.at(-1);s(c,"sole",i("helix:shoe"+a,h=>LS(h,a)),0,-.68,0),s(n,"cutter"+a,i("helix:gun",CS),.041,1.309,.958*a)}Pl(n,{id:0},0,0,0)}function _1(n,t,e){let i=n.userData.motion??={blend:0,phase:(t.id||0)*.62};return i.blend+=(+!!t.walk-i.blend)*(1-Math.exp(-e*15)),i.phase+=e*(t.chill>0?.42:1)*11.36,i}function Pl(n,t,e,i,s){let{phase:r,blend:o}=_1(n,t,i),a=1-se((s-(t.fired??-2))/.27,0,1),l=1-se((s-(t.fired??-2)-.7)/.33,0,1),c=o*Math.sin(r)*.064,h=o*(.043*Math.cos(r*2)-.025)-.049*a;n.position.y=h;let d=n.getObjectByName("thorax");d.rotation.y=c*1.32,d.rotation.z=.044*a-.058*o+.009*Math.sin(e*2.2);for(let f of ds){let u=n.getObjectByName("upper"+f),p=u.getObjectByName("lower"),g=p.getObjectByName("sole"),x=(r/(Yi*2)+(f===1?.5:0))%1,m=se((x-.55)/.45,0,1),y=f*.128*(1-o)+o*(x<.55?.47-.94*x/.55:-.47*Math.cos(m*Yi)),S=u.position.y+h-.222-.24*o*Math.sin(m*Yi)**2,M=-p.position.y,b=-g.position.y,w=Math.acos(se((y*y+S*S-M*M-b*b)/(2*M*b),-1,1));u.rotation.z=Math.atan2(y,S)+Math.atan2(b*Math.sin(w),M+b*Math.cos(w)),p.rotation.z=-w,g.rotation.z=w-u.rotation.z-.21*o*Math.sin(m*Yi*2);let _=n.getObjectByName("cutter"+f);_.rotation.z=-.82*(1-l)+.046*f*o*Math.sin(r)+.06*a,_.rotation.y=f*(l?.142:-.046),_.position.x=.041-.081*a+f*c}}function DS(n){let{tube:t,box:e}=n;t(0,0,0,.091,.114,je,.069,18,1);for(let i=0;i<9;i++){let s=2*Yi*i/9,r=Math.cos(s),o=Math.sin(s);e(.234*r,0,.234*o,.309,.018,.083,je,1,[.24,-s,.023]),e(.365*r,.005,.365*o,.017,.026,.072,Tn,1,[0,-s,0])}}function NS(n){let{rod:t,ball:e,box:i}=n;e(0,0,0,.388,.335,.369,je,1);for(let s of ds)i(.02,0,s*.151,.236,.21,.068,Tn,1,[0,0,-.22]);t([.087,0,0],[.225,0,0],.156,Zo,.115,1,20),t([.206,0,0],[.228,0,0],.119,ur,.11,0,20),t([.228,0,0],[.256,0,0],.102,Il,.089,-1,20),e(.25,0,0,.06,.107,.107,qi,-2)}function y1(n,t,e){let{plate:i}=Jo(n),{group:s,box:r,led:o,rod:a,tube:l,put:c}=n;i([[-.621,.034],[-.319,.207],[.248,.199],[.476,.031],[.289,-.12],[-.293,-.098]],0,.402,je,1),i([[-.532,.112],[-.232,.257],[.154,.242],[.531,.077],[.492,.012],[.292,.021],[.08,.107]],0,.383,Cl,2,.018),i([[.304,.006],[.494,.024],[.477,-.085],[.261,-.144]],0,.312,Il,1),o(.51,-.02,0,.023,.037,.248,qi),e(s,"lens",t("helix:eye",NS),.202,-.22,0);for(let h of ds){i([[-.548,.027],[-.328,.187],[.113,.217],[.379,.054],[.301,-.092],[-.142,-.072]],h*.217,.065,Zi);for(let u=0;u<5;u++)r(-.33+u*.055,.084,h*.262,.028,.111,.022,je,1,[0,0,-.42]);r(.227,.062,h*.254,.126,.057,.023,Il,1,[0,0,-.412]),o(.232,.064,h*.269,.076,.016,.01,qi);let d=.794*h;a([0,.043,.148*h],[0,.091,d],.098,je,.083,1,10),a([-.269,.07,.18*h],[-.079,.078,.516*h],.045,Tn,.034,1),r(-.027,.149,.337*h,.306,.071,.323,Zi,2,[-.13*h,0,0]);let f=(u,p,g,x,m,y=2*Yi,S=0)=>{let M=[[u-.019,p-g/2],[u+.014,p-g/2],[u+.023,p-g*.23],[u+.023,p+g*.27],[u+.013,p+g/2],[u-.019,p+g/2],[u-.023,p+g*.22],[u-.023,p-g*.29],[u-.019,p-g/2]],b=new Lr(M.map(w=>new lt(...w)),Math.ceil(y*6),S,y);c(b,-.047,.111,d,1,1,1,x,void 0,m)};f(.436,.038,.159,je,1),f(.463,.046,.112,Zi,2);for(let u=0;u<6;u++){let p=u*Yi/3;f(.465,-.036,.045,qi,-2,.939,p),f(.454,.117,.026,Tn,1,.94,p),r(-.047+.462*Math.sin(p),.024,d+.462*Math.cos(p),.041,.154,.054,wn,1,[0,p,0])}for(let u of[0,2*Yi/3,4*Yi/3])a([-.047,-.028,d],[-.047+Math.sin(u)*.444,.098,d+Math.cos(u)*.444],.019,wn,.024,1);l(-.047,.016,d,.096,.187,je,.114,16,1),l(-.047,-.064,d,.065,.063,Tn,.087,16,1),l(-.047,-.096,d,.041,.022,qi,.043,12,-2),e(s,"fan"+h,t("helix:fan",DS),-.047,.164,d),a([-.094,-.015,h*.215],[-.017,-.192,h*.362],.06,je,.039,1),i([[-.242,-.227],[-.185,-.118],[.169,-.152],[.261,-.259],[.013,-.31]],h*.413,.169,Tn,1,.009);for(let u of ds){let p=-.231+u*.063;a([.044,p,.416*h],[.344,p,.416*h],.052,je,.044,1,12),a([.292,p,.416*h],[.354,p,.416*h],.061,wn,.055,1,12),o(.362,p,.416*h,.022,.046,.046,qi)}}}function cu(n,t,e,i,s){let{phase:r,blend:o}=_1(n,t,i);n.rotation.z=-.166*o+.025*Math.sin(r*.28),n.rotation.order="YXZ",n.rotation.x=.055*Math.cos(r*.21);let a=n.getObjectByName("lens");a.rotation.z=s-(t.fired??-10)<.79?-.35:-.139,a.rotation.y=s-(t.fired??-10)<.79?0:.45*Math.sin(r*.154);for(let l of ds)n.getObjectByName("fan"+l).rotation.y=e*32*l}var Ko=class extends Oi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new $n;t.deleteAttribute("uv");let e=new Pn({side:bn}),i=new Pn,s=new il(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ki(t,i,6),a=new Ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new we(t,$o(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new we(t,$o(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new we(t,$o(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new we(t,$o(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new we(t,$o(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new we(t,$o(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function $o(n){return new Qa({color:0,emissive:16777215,emissiveIntensity:n})}function Ll(n,t,e,i){let s=new Po(t.map(l=>new D(...l))),r=new ja(s,10,1,6,!1),o=r.attributes.position,a=[];for(let l=0;l<=10;l++){let c=l/10,h=s.getPointAt(c);for(let d=0;d<7;d++){let f=d+l*7,u=new D().fromBufferAttribute(o,f).sub(h),p=e*(.06+.94*Math.sin((c*.72+.28)*Math.PI)**.83),g=.8+.22*Math.cos(d*Math.PI/3+l*.68)+.24*c;u.multiplyScalar(p).add(h),o.setXYZ(f,u.x,u.y,u.z),a.push(g,g,g)}}r.setAttribute("color",new jt(a,3)),r.computeVertexNormals(),n(r,0,0,0,1,1,1,i)}function v1({put:n,ball:t,rod:e,box:i},s){t(s+.103,1.128,0,.166,.149,.199,1382169,7);for(let c of[-1,1]){e([s+.141,1.147,c*.066],[s-.035,1.167,c*.122],.016,2367266,.012),e([s+.123,1.102,c*.063],[s-.051,1.142,c*.115],.011,2367266,.011),e([s+.17,1.179,0],[s+.133,1.158,c*.08],.009,5327428,.006),e([s+.133,1.158,c*.08],[s+.159,1.102,c*.055],.007,5327428,.005);for(let h=0;h<3;h++){let d=c*(.011+h*.018);i(s+.184-.005*h,1.124,d,.009,.062-.008*h,.011,4472124,-1,[c*.14,c*.36,.06])}t(s+.117,1.212,.047*c,.012,.012,.02,16739102,-2)}let l=ze(539);t(s-.139,1.34,0,.145,.123,.15,2365719,7),e([s-.16,1.345,0],[s-.203,1.356,0],.073,7611422,.066,6,14);for(let c=0;c<32;c++){let h=6.283*c/32,d=Math.sin(h),f=Math.cos(h),u=.23+l()*.25;Ll(n,[[s-.17,1.35,f*.026],[s-.24,1.383+.045*d,f*.056],[s-.17-u*.59,1.37+.089*d,f*.078],[s-.17-u*.83,1.282+.098*d,f*.095-.035],[s-.18-u,1.27+d*.079+l()*.082,f*.105-.06+l()*.046]],.007+l()*.014,[3154465,1512730,3286052,2366234][c%4])}for(let c of[-1,1])for(let h=0;h<8;h++){let d=(.018+h*.011)*c;Ll(n,[[s-.06,1.342,d],[s+.045,1.365-h*.006,d],[s+.104,1.319-h*.007,d*1.52],[s+.127,1.243-.011*h,d*1.6]],.008,2498076)}}function M1({rod:n,box:t},e){for(let i of[-1,1]){let r=[[-.405,-.024,.112],[-.354,-.007,.118],[-.323,.016,.114],[-.264,.065,.109],[-.214,.068,.116],[-.164,.047,.114],[-.067,.027,.115],[.003,.01,.107]];for(let o=1;o<r.length;o++){let a=([l,c,h])=>[c+i*.024,l,(h+.005)*e];n(a(r[o-1]),a(r[o]),.01,14734780,.01,6,5)}}t(.021,-.551,e*.04,.276,.024,.165,5326660,7);for(let i=0;i<3;i++)t(.03+.026*i,-.501,e*.117,.014,.037,.011,11481633,6,[0,0,.34])}function S1({rod:n},t,e,i){let s=(r,o,a)=>[e[0]+(i[0]-e[0])*r+o,e[1]+(i[1]-e[1])*r-o*1.4,e[2]+t*a];n(s(.75,0,0),s(.87,0,0),.062,4791584,.055,6,12);for(let r of[-.018,0,.018])n(s(.01,r,.081),s(.29,r,.085),.009,14337965,.01,6,6),n(s(.29,r,.085),s(.77,r,.057),.01,14337965,.007,6,6)}var US=11577001,hu=6755874,Dl=2301481,jo=8681857,b1=7559004;function w1({rod:n,box:t},e){let[i,s,r]=e,o=(l,c=0,h=0)=>[i+.04+l*.22+c,s+l,r+h],a=(l,c,h,d,f=h,u=1)=>n(o(l),o(c),h,d,f,u,12);a(-.137,.137,.041,Dl),a(-.147,-.121,.057,jo),a(.089,.107,.052,jo),a(.111,.144,.061,Dl),a(.144,.306,.045,15143201,.045,-2),a(.29,.338,.052,Dl,.051),a(.342,.361,.034,jo,.012),a(.36,.488,.005,13749200,.001,-1);for(let l of[-1,1])n(o(.142,0,.041*l),o(.296,0,.041*l),.009,jo,.009,1),n(o(.146,.044*l),o(.291,.044*l),.007,hu);for(let l=0;l<6;l++){let c=.155+.021*l;n(o(c,.042,0),o(c,.039,l%2?.02:.014),.004,4330263)}for(let l=0;l<4;l++){let c=.044-l*.027;n(o(c,-.062,.042),o(c,.039,.037),.018,b1,.016),n(o(c,.039,.037),o(c,.049,-.032),.016,5388603,.012)}n(o(-.048,-.074,-.028),o(.034,.018,-.046),.025,b1,.019)}function T1({put:n,rod:t},e){let i=ze(860);for(let s=0;s<58;s++){let r=.66+s*4.96/57,o=Math.cos(r),a=Math.sin(r),l=i(),c=.235+.247*l,h=s%3?.11:.34,d=[9995396,11840170,5457484,13681854,9732996][s%5];Ll(n,[[e+.052*o,1.358,.068*a],[e+.146*o-.036,1.382+.04*l,.139*a],[e-.068+.208*o,1.224+.081*l,.211*a],[e-.137+.199*o,1.219-c*.47,.187*a+.04*Math.sin(s)],[e-.218+.178*o-h*l,1.222-c,.248*a+.075*Math.cos(s)]],.006+.015*i(),d)}for(let s of[-1,1]){for(let r=0;r<6;r++)Ll(n,[[e-.04,1.376,.036*s],[e+.092,1.359-.006*r,.08*s],[e+.096+.03*i(),1.266,.135*s],[e+.163-r*.019,1.254-i()*.254,.146*s]],.008+.002*i(),11706784);t([e+.122,1.247,s*.038],[e+.109,1.266,s*.087],.009,14768910,.004,-2)}}function A1({put:n,rod:t,box:e,ball:i}){let s=[US,8615809,11512237,8877950];for(let r=0;r<20;r++){let o=(d,f,u)=>{let p=.179+f*.079;return[Math.cos(d)*p-.174*f+.023,.773-f*(.341+u),Math.sin(d)*(p+.026+.035*Math.cos(9*d)*f)]},a=.62+r*.252,l=new ln(1,1,2,5),c=l.attributes.position;for(let d=0;d<c.count;d++){let f=Math.floor(d/3)/5,u=a+.129*(d%3);c.setXYZ(d,...o(u,f,.046*Math.sin(19*u)+.017*Math.cos(24*u)))}l.computeVertexNormals(),n(l,0,0,0,1,1,1,s[r%4],void 0,6);let h=l.clone();h.index.array.reverse(),h.computeVertexNormals(),n(h,0,0,0,1,1,1,6771802,void 0,6)}for(let r of[-1,1]){let o=[[.002,1.072,r*.124],[.16,1.064,r*.155],[.231,1.012,r*.149],[.282,.94,r*.133],[.24,.821,r*.104],[.219,.775,r*.043],[.212,.768,0]];for(let a=1;a<o.length;a++)t(o[a-1],o[a],.013,a<5?Dl:jo,.012,1);t([.217,.79,r*.124],[.238,.946,r*.072],.032,13022649,.057,6),t([.236,.96,r*.086],[.168,1.074,r*.177],.058,13615554,.036,6);for(let a=0;a<4;a++){let l=a*.026;t([.263-l*.523,.949-l,r*(.043+l)],[.245-l,.792-a*.036,r*(.032+l)],.017,hu,.002,6)}}t([.226,.803,-.083],[.28,.788,-.086],.046,Dl,.041),i(.28,.786,-.086,.028,.066,.06,jo,1)}function E1({box:n,rod:t},e){let i=[0,0,.58];n(.064,-.084,e*.159,.131,.139,.018,13417914,6,i),n(.064,-.084,e*.171,.036,.117,.013,hu,6,i),n(.064,-.084,e*.171,.12,.037,.013,hu,6,i),t([.28,-.218,e*.13],[.402,-.182,e*.103],.019,6823985,.008,6)}function R1({pad:n,box:t,rod:e,tube:i,led:s}){let f=[-1,1];n(1.487,1.102,0,.716,.823,1.49,6512452,0),t(1.78,1.41,0,.052,.438,1.427,3685438,1,[0,0,.286]),n(1.168,1.59,0,1.32,.105,1.618,6512452,0),t(1.772,1.61,0,.188,.087,1.625,11707781,0),t(1.845,.968,0,.074,.417,1.586,6512452,0),t(1.903,.921,0,.061,.354,.836,2171426,1),n(1.895,.591,0,.287,.21,1.942,3685438,1);for(let u=0;u<7;u++)t(1.943,.767+u*.048,0,.031,.021,.806,8487814,1);for(let u of f){t(1.847,1.359,.364*u,.054,.358,.623,1123888,-1,[0,0,.28]),t(1.842,1.45,.364*u,.015,.088,.605,4744311,1,[0,0,.28]),e([1.934,1.19,.08*u],[1.874,1.296,.384*u],.011,2171426),e([1.89,1.301,.209*u],[1.854,1.34,.567*u],.011,2171426);for(let p=0;p<3;p++)t(1.921,.704+u*.004,.564*u+u*p*.116,.043,.106,.094,14126113,0,[.38,0,0]),t(1.55,1.095+u*.001,u*(.813+p*.079),.632,.036,.069,6512452,0),t(1.327,1.064,.756*u,.088,.094,.026,14126113,0,[0,0,-.49]);t(1.913,.972,u*.606,.1,.231,.317,3685438,1);for(let p=0;p<2;p++){let g=u*(.54+p*.135);e([1.94,.973,g],[1.979,.973,g],.069,11707781,.067,1,12),e([1.981,.973,g],[1.992,.973,g],.055,16772543,.051,-2,12),e([2.01,.584,g],[2.01,1.121,g],.021,3685438,.021,1)}e([2.008,1.12,.752*u],[1.964,1.13,.394*u],.027,8487814,.029,1),n(1.841,.564,u*.531,.357,.161,.081,11707781,1),t(1.061,1.332,u*.75,1.02,.328,.044,1123888),t(1.521,1.338,u*.774,.053,.398,.05,11707781,0,[0,0,.25]),t(1.131,1.361,u*.775,.05,.368,.032,6512452,0),t(.826,1.13,u*.783,.483,.591,.026,6512452,0),t(.822,1.303,u*.802,.359,.2,.028,1123888),t(.696,1.108,u*.816,.137,.03,.039,8487814),e([.603,1.51,.809*u],[.602,.908,.807*u],.017,11707781,.019,1);for(let p of[.672,1.601])t(p,1.645,.662*u,.089,.083,.085,14126113);for(let p=0;p<3;p++){let g=(.208+p*.177)*u;t(1.44,1.708,g,.193,.136,.156,3685438,1),s(1.549,1.714,g,.032,.089,.111,16766850)}t(-.738,1.411,u*.835,2.085,.542,.05,6512452,0);for(let p=0;p<4;p++){let g=-1.501+p*.49;n(g,1.315,.891*u,.458,.55,.158,3685438,1),t(g,1.335,.975*u,.411,.473,.032,6512452,0);for(let x=0;x<5;x++)t(g,1.246+x*.059,.996*u,.309,.023,.017,3685438,1);t(g,1.16,.991*u,.368,.069,.03,p===2||p===3?14126113:8487814,0);for(let x of f)e([g+x*.171,1.538,.988*u],[g+x*.171,1.538,1.004*u],.015,11707781,.014,1,7)}i(.401,1.54,u*.827,.094,1.053,8487814,.091,18,1),i(.401,1.938,u*.827,.105,.216,3685438,.102,18,1),i(.401,2.061,u*.827,.084,.022,2171426);for(let p=0;p<4;p++)i(.401,1.322+p*.129,u*.827,.105,.029,11707781,.105,14,0);n(-1.171,1.894,u*.67,.379,.419,.285,3685438,1);for(let p=0;p<3;p++){let g=-1.419+p*.28;i(g,2.08,.689*u,.061,.432,8487814,.056,12,1),i(g,2.448,.689*u,.024,.745+p*.272,3685438,.013),s(g,2.826+p*.136,.689*u,.047,.057,.044,16728088)}for(let p=0;p<4;p++){let g=(p/3-.5)*2.74;e([g,.425,u*1.068],[g,.425,u*1.099],.236,3685438,.217,1,24),e([g,.425,u*1.095],[g,.425,u*1.126],.133,6512452,.121,0,18);for(let x=0;x<8;x++){let m=x*Math.PI/4,y=g+.169*Math.cos(m),S=.425+.169*Math.sin(m);e([y,S,1.096*u],[y,S,1.122*u],.019,11707781,.017,1,6)}}}i(.873,1.667,0,.321,.068,3685438,.298,16,1),i(.873,1.71,0,.273,.036,6512452,.265,16,0);for(let u of f)t(.881,1.737,u*.156,.256,.023,.066,11707781,0)}function C1({box:n,tube:t,rod:e},i){n(0,0,.224*i,.171,.121,.473,4277320,1),n(0,0,.486*i,.118,.099,.317,12025897,0),t(0,-.164,.624*i,.098,.55,5330008,.104,16,0),t(0,-.468,.624*i,.064,.242,10790051,.061,12,1),n(0,-.603,.624*i,.331,.061,.31,4737098,1);for(let s of[-1,1])e([s*.05,0,.109*i],[s*.05,-.158,.525*i],.023,10849124)}function Nl(n,t,e){let i=[],s=[],r=[],o=[];for(let c=0;c<n;c++)for(let h=0;h<=t;h++){let d=h/t,f=c/(n-1),u=Math.PI*(2*d-1),[p,g,x,m=1,y=m,S=m]=e(c,u,Math.cos(u),Math.sin(u));i.push(p,g,x),r.push(m,y,S),s.push(d,f);let M=c*(t+1)+h;h<t&&c<n-1&&o.push(M,M+t+1,M+1,M+1,M+t+1,M+t+2)}let a=new ke;a.setIndex(o);for(let[c,h,d]of[["position",i,3],["uv",s,2],["color",r,3]])a.setAttribute(c,new jt(h,d));a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<n;c++){let h=c*(t+1),d=new D().fromBufferAttribute(l,h).add(new D().fromBufferAttribute(l,h+t)).normalize();for(let f of[h,h+t])l.setXYZ(f,d.x,d.y,d.z)}return a}var wi=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),N0=(n,t)=>Math.sign(n)*Math.pow(Math.abs(n),t);function fr(n,t,e,i,s,r=1,o=!1){let a=Nl(t.length,e,(l,c,h,d)=>{let[f,u,p,g,x,m=1]=t[l],y=Math.sin(c*7+f*18)+Math.sin(c*4-f*47)*.63+.53*Math.sin(c*13+f*32),S=1+.032*r*y,M=r*.009*Math.sin(c*3+f*21),b=o&&l<=1?Math.abs(Math.cos(7*c+.38))**9*(l?.036:.081):0;return[u+g*S*N0(h,.86),f+M+b,p+x*S*N0(d,.86),m*(.95+.071*y*r)]});n(a,0,0,0,1,1,1,i,void 0,s)}function P1({put:n,rod:t,box:e},i){let{head:s,r,c:o,k:a,z:l,lab:c,giant:h,mask:d}=i,f=l&&!d&&!h,u=h?3:d?7:l?6:c?5:4,p=[[.546,.016,0,.14,.163,.43],[.582,.018,0,.173,.206,.95],[.623,.018,0,.17,.203,.87],[.656,.021,0,.165,.207,.67],[.677,.025,0,.182,.217,1],[.704,.026,0,.166,.2,.54],[.722,.029,0,.186,.206,.98],[.755,s*.23,0,.166,.194,.81],[.816,s*.31,0,.162,.19,.86],[.916,s*.44,0,.185,.218,1],[.95,s*.48,0,.19,.239,1],[.998,s*.54,0,.171,.264,.97],[1.037,s*.572,0,.146,.247,.85],[1.065,s*.61,0,.126,.195,.93],[1.08,s*.6,0,.095,.126,.63],[1.104,s*.6,0,.077,.074,.43]];for(let g of p)g[3]*=r,g[4]*=r;if(fr(n,p,32,o,u,1,f),!h){for(let g of[-1,1])if(t([s*.6,1.095,g*.096],[s*.4+.125,1.036,g*.123],.033,o,.049,u,11),t([s*.4+.125,1.036,g*.123],[.245,.951,.046*g],.048,o,.009,u,9),a==="runner")for(let x=0;x<3;x++){let m=.012+.044*x;t([m,1.092,g*.112],[m-.017,1.045,g*.254],.011,13680285,.011,6)}if(l&&!d){for(let g=0;g<5;g++){let x=.753+g*.05,m=.216+g*.013;t([m,x,.004],[m+.009,x+.051,.004],.009,3484710,.008),e(m+.013,x,.016,.009,.011,.011,12037796)}if(a!=="runner"&&a!=="howl")for(let g of[-1,1])e(.228,.89,.112*g,.023,.115,.096,o,6,[0,.38*g,.09*g]),e(.243,.923,.115*g,.027,.034,.102,o,6,[0,.38*g,.09*g])}}}function L1({put:n,box:t,rod:e},i,s){let{c:r,r:o,z:a,lab:l,mask:c,k:h}=i,d=a?h==="howl"?8155003:h==="runner"?9642018:c?r:4868935:r,f=a?c?7:6:l?5:4,u=[[-.475,-.028,.036,.053,.06,.47],[-.424,-.031,.04,.066,.071,.54],[-.38,-.019,.031,.082,.077,.83],[-.355,-.007,.026,.089,.088,1],[-.341,.005,.025,.082,.081,.6],[-.323,.016,.019,.092,.09,.86],[-.294,.043,.025,.083,.086,.82],[-.262,.065,.025,.093,.084,.63],[-.228,.069,.022,.094,.091,.86],[-.199,.056,.018,.101,.098,.69],[-.164,.047,.014,.105,.097,.94],[-.123,.031,.007,.112,.101,1],[-.07,.027,.005,.113,.105,1],[-.006,.01,0,.113,.106,.74],[.072,0,0,.091,.087,.58]];for(let g of u)g[2]*=s,g[3]*=o**.55,g[4]*=o**.58;fr(n,u,20,d,f,1.26);let p=[[-.579,.023,.042,.139,.081,.52],[-.55,.023,.043,.14,.083,.89],[-.536,.028,.044,.134,.079,.98],[-.522,.032,.044,.127,.074,1],[-.505,.029,.043,.124,.073,1],[-.477,-.008,.042,.097,.072,.91],[-.448,-.024,.041,.076,.069,.94],[-.407,-.028,.04,.082,.074,.85],[-.39,-.024,.041,.084,.077,1],[-.384,-.025,.041,.067,.072,.67]];for(let g of p)g[2]*=s,g[3]*=o**.5,g[4]*=o**.59;h==="runner"&&M1({box:t,rod:e},s),fr(n,p,18,h==="runner"?2498852:3683117,7,.24);for(let g=0;g<5;g++){let x=-.488+g*.018,m=.082-g*.006;e([m,x,.012*s],[m-.004,x+.006,.067*s],.005,7890515)}a||(t(.153,-.241,s*.024,.053,.132,.14,3553581,7,[.12*s,0,.04]),t(.175,-.238,s*.023,.032,.087,.09,r,0),t(.044,-.108,s*.111,.143,.132,.052,r,f),t(.043,-.067,s*.147,.146,.05,.026,r,f))}function I1({put:n},t,e,i,s,r,o){let a=new D(...t),l=new D(...e).sub(a),c=l.length(),h=Nl(i.length,16,(d,f,u,p)=>{let g=i[d]*s*(1+.053*Math.sin(f*6+d*1.34));return[g*u,c*d/(i.length-1),g*p,.81+.18*Math.cos(f*3+d*.8)]});h.applyQuaternion(new Jn().setFromUnitVectors(new D(0,1,0),l.normalize())),n(h,...t,1,1,1,r,void 0,o)}function D1(n,t,e,i,s){let{c:r,z:o,giant:a,fat:l,mask:c,skin:h,r:d,lab:f,k:u}=t,{ball:p,rod:g,box:x}=n,m=a?3:o?c?7:6:f?5:4;I1(n,[-.022,.09,-.01*e],i,[.03,.079,.114,.119,.11,.099,.112,.091,.1,.074,.092],d,r,m),p(...i,.16*d,.17*d,.167*d,r,m);let y=o&&!c&&!l&&u!=="runner"&&u!=="howl";if(u==="runner"&&S1(n,e,i,s),I1(n,i,s,[.071,.083,.087,.081,.073,.062,.058,.052,.045],d,y?h:r,y?-1:m),u==="runner")for(let _ of[-.038,0,.038])g([.015+_,.051,e*.091],[.082+_,-.087,e*.135],.009,12036768,.012,6),g([.082+_,-.087,e*.135],[.157+_,-.232,e*.156],.012,12036768,.009,6);let S=u==="runner"?4997188:o&&!c?h:3616293,[M,b,w]=s;if(p(M,b,w,.149*d,.119*d,.109*d,S,o?-1:7),u==="howl"&&(E1(n,e),e===1))return w1(n,s);if(!(!o||u==="brute")){if(u==="runner"){for(let _=0;_<4;_++){let v=(_-1.5)*.031,C=.102+.012*Math.cos(_*2),T=[M+.035,b+.006,w+e*v],E=[M+C,b+.025-_*.008,w+e*v*1.4],I=[M+C+.042,b-.012-_*.01,w+e*v*1.53];g(T,E,.018,S,.016),g(E,I,.016,5326414,.012),g(I,[I[0]-.007,I[1]-.046,I[2]],.011,2170139,.002)}g([M,b-.018,w-e*.026],[M+.046,b-.069,w-e*.074],.022,S,.014);return}for(let _=-1;_<3;_++){let v=M+.039*d,C=b+(.013-_*.004)*d,T=w+e*(_-.5)*.027*d,E=.104*d*(1-.089*Math.abs(_));g([v,C,T],[v+E*.64,C-.023,T+e*(_-.42)*.006],.016*d,S,.014*d),g([v+E*.64,C-.023,T+e*(_-.42)*.006],[v+E*.88,C-.066*d,T+e*(_-.42)*.009],.014*d,S,.008*d)}g([M,b-.019,w-e*.037],[M+.049,b-.064,w-e*.061],.019*d,S,.013*d)}}function U0(n,t){let{put:e,ball:i,rod:s,box:r}=n,{head:o,z:a,k:l,skin:c,variant:h,giant:d,mask:f}=t,u=9273712,p=a&&!d;s([o*.53,1.007,0],[o-.009,1.206,0],.093,c,.069,-1,14);let g=[[1.074,.063,.047,.023],[1.083,.037,.084,.051],[1.099,.021,.104,.073],[1.115,.009,.108,.082],[1.134,.003,.101,.089],[1.15,.001,.107,.092],[1.166,0,.107,.102],[1.176,-.001,.109,.11],[1.19,0,.111,.115],[1.201,-.002,.11,.112],[1.212,-.003,.108,.11],[1.224,-.004,.109,.111],[1.238,-.006,.119,.117],[1.253,-.009,.121,.119],[1.279,-.012,.119,.119],[1.308,-.014,.104,.106],[1.327,-.014,.082,.086],[1.342,-.012,.051,.051],[1.348,-.012,.001,.001]],x=Nl(g.length,36,(b,w,_,v)=>{let[C,T,E,I]=g[b],L=v*I,U=Math.abs(L),O=Math.max(0,_),z=wi(U,.047,.03)*wi(C,1.214,.02)*O,k=wi(U,.071,.031)*wi(C,1.179,.021)*O,Y=wi(L,0,.019)*wi(C,1.188,.043)*O,H=wi(C,1.16,.021)*wi(U,.073,.024)*O,$=wi(C,1.122,.022)*O*wi(L,0,.052),nt=(.9-.77*z-.28*H+.16*k-.58*$)*(.97+.12*Math.sin(w*5+C*41)),st=a?wi(L,-.063,.016)*O+.41*Math.max(0,Math.sin(w*18+C*87)*Math.cos(w*3-C*51)):.05;return[o+T+N0(_,.82)*E-.024*z+.013*k+.039*Y-(p?.023:.007)*H,C+.005*v,L,nt,nt*(1-.63*st),nt*(1-.48*st)]});e(x,0,0,0,1,1,1,c);for(let b of[-1,1])i(o-.007,1.187,b*.113,.043,.069,.034,c),i(o-.004,1.185,b*.128,.028,.041,.012,5584687),s([o+.118,1.232,.012*b],[o+.082,1.247,.088*b],.014,a?4206893:4797738,.006),i(o+.09,1.214,.049*b,.043,.034,.061,2366748),i(o+.111,1.214,.043*b,.013,.013,.028,a?16101206:9280663,a?-2:-1),s([o+.111,1.191,.016*b],[o+.137,1.171,.019*b],.012,c,.009),s([o+.13,1.169,b*.024],[o+.093,1.131,b*.062],.006,a?7223596:8278079,.004);if(a&&!f&&l!=="runner"){i(o+.117,1.125,0,.04,.063,.11,3345682);for(let b=-3;b<=3;b++){let w=b*.013;r(o+.135-.002*Math.abs(b),1.146-.002*Math.abs(b),w,.008,.012,.011,12430986),r(o+.128-.001*Math.abs(b),1.107+.002*Math.abs(b),w,.008,.008,.01,11838089)}for(let b of[-1,1])s([o+.126,1.131,.038*b],[o+.111,1.079,b*.045],.009,6825250,.003)}if(!a||f||d)return;let m=ze(518+h*321),y=l==="howl"?6706263:l==="runner"?2365975:h===3?4731179:3090727;if(h===1)return;let S=l==="howl"?.35:l==="runner"?.103:.108,M=Nl(10,32,(b,w,_,v)=>{let C=(1-b/9)*(1.82-.61*_+.12*Math.sin(w*9)),T=Math.sin(C),E=.69+.21*Math.sin(w*17+b*.24);return[o-.026+.142*_*T,1.223+.151*Math.cos(C),.134*v*T,E]});if(e(M,0,0,0,1,1,1,y,void 0,7),l!=="howl")for(let b=0;b<39;b++){let w=b*2*Math.PI/39,_=Math.cos(w),v=Math.sin(w),C=S*(.57+m()*.63)*(_>.71?.34:1),T=[o-.026+_*.102,1.307+m()*.04,v*.087],E=[o-.03+_*(.142+m()*.018),1.265+.037*_+m()*.021,v*.135],I=[E[0]-.06+m()*.059,E[1]-C,E[2]+v*.026+m()*.056-.031];s(T,E,.012,y,.016,7,7),s(E,I,.016,y,.001,7,6)}}function N1({put:n,box:t,pad:e,rod:i,ball:s,led:r},o){let{head:a,k:l,lab:c,c:h}=o,d=3356470,f=1974048,u=8488062;if(!c&&l==="inf"){let p=[[1.258,a-.021,0,.169,.148,.46],[1.27,a-.018,0,.177,.156,.9],[1.279,a-.023,0,.172,.158,.97],[1.31,a-.026,0,.163,.147,1],[1.349,a-.035,0,.142,.129,1.07],[1.375,a-.037,0,.113,.101,1.1],[1.391,a-.038,0,.071,.075,1],[1.401,a-.036,0,.001,.001,.88]];fr(n,p,28,6841414,4,.17);let g=Nl(9,24,(x,m,y,S)=>{let M=x/8,b=wi(m,0,.83),w=.099+.027*Math.sin(M*Math.PI/1.31)-.026*(1-M)**3,_=.74+.31*Math.sin(17*m+2*M);return[a+.023+w*y,1.057+.143*M-.034*b*M,w*S,.8*_,.83*_,.91*_]});n(g,0,0,0,1,1,1,3616555,void 0,7);for(let x of[-1,1]){i([a+.057,1.195,.105*x],[a+.082,1.105,.067*x],.015,f,.021,7),i([a+.14,1.159,.001*x],[a+.106,1.142,.066*x],.011,f,.013,7),i([a-.091,1.299,.142*x],[a+.089,1.301,.123*x],.022,f,.017,1,12);for(let m=0;m<3;m++)t(a-.056+m*.043,1.307,.159*x,.027,.035,.015,d,1)}e(a+.132,1.326,0,.072,.093,.078,d,1);for(let x of[-1,1])i([a+.087,1.339,.042*x],[a+.175,1.339,.042*x],.033,d,.031,1,14),i([a+.173,1.339,.042*x],[a+.179,1.339,.042*x],.022,13735498,.022,-2,12);i([a+.139,1.136,-.05],[a+.14,1.136,.042],.006,3679528)}for(let p of[-1,1]){for(let g=0;g<4;g++){let x=.239-Math.abs(g-1.5)*.007,m=.861+g*.048;t(x,m,p*.086,.032,.024,.146,h,c?2:4);for(let y=0;y<3;y++)t(x+.017,m,p*(.032+y*.047),.006,.026,.009,d,7)}e(.244,.794,.13*p,.115,.132,.111,h,c?2:4),t(.304,.798,.134*p,.013,.088,.065,f,1),t(.312,.81,.134*p,.011,.034,.039,u,1),i([-.122,1.076,.139*p],[.112,1.073,.18*p],.037,f,.032,7,12)}l==="inf"&&(t(.251,1.031,0,.022,.059,.099,d,1),r(.266,1.032,0,.008,.017,.068,c?5430783:16756022))}function U1(n,t){let{k:e}=t,{box:i,pad:s,rod:r,put:o}=n,a=e==="brute"?4736062:9126703;if(e==="brute"){let l=t.head,c=10261377,h=6576470;fr(o,[[1.235,l-.008,0,.195,.168,.47],[1.246,l-.008,0,.202,.171,1.35],[1.257,l-.009,0,.191,.165,.93],[1.34,l-.022,0,.17,.157],[1.352,l-.022,0,.166,.155,1.4],[1.36,l-.024,0,.159,.15,.71],[1.404,l-.028,0,.105,.11],[1.424,l-.027,0,.045,.051],[1.425,l-.027,0,.001,.001]],32,h,0,.105);for(let d=0;d<4;d++){let f=d*.097;fr(o,[[.664+f,.078,0,.312,.332,.28],[.692+f,.078,0,.325,.334,1.41],[.703+f,.078,0,.322,.341],[.772+f,.071,0,.31,.331,.95],[.793+f,.061,0,.281,.32,.31]],22,h,0,.24)}for(let d of[-1,1]){s(l-.031,1.2,d*.143,.191,.204,.062,h,0);for(let f=0;f<4;f++)r([l-.07+.061*f,1.265,d*.148],[l-.07+.061*f,1.265,d*.167],.012,c,.011,1,9);for(let f=0;f<3;f++){let u=(.397-.032*f)*d,p=1+f*.077;fr(o,[[p-.044,.074,u,.211,.186,.27],[p-.023,.074,u,.225,.195,1.55],[p-.011,.074,u,.221,.192],[p+.052,.057,u,.196,.169],[p+.087,.057,u,.124,.116],[p+.092,.057,u,.001,.001]],20,h,0,.17);for(let g=-1;g<=1;g++)r([.229,p+.012,u+.094*g],[.292-.025*Math.abs(g),p+.012,u+.094*g],.014,c,.014,1,8)}r([.091,1.101,d*.275],[.418,.744,.113*d],.036,3157803,.048,7)}for(let d=0;d<6;d++)i(.412,.855-d*.024,0,.091,.022,.081,9205858,1,[0,0,.3])}if(e==="bomb")for(let l=0;l<3;l++){let c=l*.089;fr(o,[[.708+c,.137,0,.27,.324],[.744+c,.137,0,.275,.339]],20,l===1?11768376:3681577,7,.136)}}var Ve=2238765,Le=7436413,di=12749617,F0=12633018,FS=11282972,Qo=2507605,Ps=15199469,ps=5695487,Ul=6777175,Un=[-1,1],OS=Math.PI;function dr(n,t){for(let e=0;e<n;e++){let i=e*2*OS/n;t(Math.cos(i),Math.sin(i),i,e)}}function F1(n,t,e){let{box:i,pad:s,led:r,tube:o,ring:a,rod:l,group:c,forge:h,mount:d,dish:f}=e;if(n==="mine"){s(0,.29,0,2.82,.39,2.48,Le,1);for(let u of Un){let p=u*.604;o(p,1.37,-.22,.584,2.14,Le,.584,32,0),o(p,2.565,-.22,.591,.34,Ve,.235,32,1),o(p,2.768,-.22,.227,.124,di,.227,16,1);for(let g=0;g<6;g++)a(p,.476+g*.373,-.22,.588,.037,g===4?di:Ve);dr(12,(g,x,m,y)=>{let S=p+g*.586,M=-.22+x*.586;i(S,1.37,M,.045,2.05,.043,Le,1),y<6&&i(S,1.76,M,.02,.228,.19,di,0,[0,-m,0])});for(let g of Un)i(p+.123*g,1.49,.412,.023,2.18,.042,F0);for(let g=0;g<15;g++)i(p,.482+.137*g,.418,.256,.029,.021,Le);i(u*.856,.686,.879,.468,.762,.691,Ul,1),r(u*.857,.896,1.241,.181,.096,.034,16757060),l([u*1.216,.29,.64],[u*1.214,2.802,.64],.065,Le)}for(let u of[-.54,.068]){i(0,2.901,u,2.69,.059,.075,di),i(0,3.227,u,2.69,.036,.045,di);for(let p=-6;p<=6;p++)i(p*.216,3.051,u,.034,.34,.035,Ve)}i(0,2.87,-.24,2.73,.076,.621,Le,1);for(let u=0;u<18;u++){let p=u/17;i(0,.31+1.13*p,1.519-.97*p,.948,.105,.113,Ve,1,[.88,0,0]),u%3===0&&i(0,.36+1.13*p,1.568-.97*p,1.02,.077,.076,di)}for(let u of Un)l([u*.52,.367,1.59],[u*.52,1.551,.53],.063,Le);return!0}if(n==="tech"){s(0,.54,0,2.41,.84,2.09,Ul,0),s(.341,.868,.22,1.24,.68,1.63,Le,1);for(let u of Un){for(let p of Un)l([u*.804,.754,p*.716],[u*.474,2.43,p*.397],.116,Le),l([u*.771,.843,p*.715],[-u*.43,2.34,p*.399],.04,Ve);i(.37+u*.616,.879,.614,.041,.421,.644,Ve,1),i(-.87,.942,.57*u,.496,.416,.771,4540745,1)}o(0,2.41,0,.919,.184,Le,.94,12,0),a(0,2.499,0,.929,.041,di),o(0,1.589,0,.481,1.71,Qo,.322,16,1);for(let u=0;u<7;u++)r(-.687+u*.224,.817,1.057,.151,.139,.04,16757058);return d(c,"radar",f(),0,2.519,0,1.68),!0}if(n==="plant"){s(0,.22,0,3.29,.418,2.751,Le,1);for(let u of Un){i(u*1.27,.946,0,.63,1.267,2.56,Ul,0);for(let p=0;p<5;p++)i(u*1.596,1,-1.084+p*.54,.08,1.333,.16,Ve,1);for(let p of Un)i(u*1.3,1.344,p*1.13,.17,2.54,.17,di,0),i(u*1.3,.623,p*1.13,.239,.87,.264,Ve,1);i(u*.74,.437,.343,.101,.064,2.914,Le),r(u*1.267,1.252,1.298,.26,.061,.021,16757826)}i(0,1.096,-.68,3.09,1.469,1.31,Ve,1),i(0,1.852,-.663,3.206,.104,1.52,Ul,0);for(let u=0;u<13;u++)i(u*.232-1.386,1.92,-.682,.076,.067,1.37,Le);for(let u of Un){let p=u*.163+.544;i(0,2.478,p,3.226,.086,.111,di,0),i(0,2.863,p,3.226,.126,.117,di,0);for(let g=0;g<12;g++)l([-1.58+g*.262,2.47,p],[-1.31+g*.262,2.88,p],.028,di);i(u*1.291,2.477,0,.113,.117,2.761,Ve)}i(.41,2.679,.548,.71,.478,.564,Le,1),l([.416,2.462,.566],[.416,1.579,.566],.018,Ve),i(.416,1.563,.566,.179,.22,.156,di),i(-1.25,1.944,.796,.686,.723,.766,di,0),i(-1.25,2.024,.809,.709,.223,.778,Qo),i(-1.25,2.32,.81,.74,.074,.82,Le),r(0,1.575,.036,1.654,.096,.069,16756550);for(let u of Un)i(u*.391,.571,.29,.23,.297,1.14,Ve,1);return s(0,.748,.146,.978,.277,1.06,Ul),!0}return!1}function O1(n,t,e){let{box:i,pad:s,led:r,tube:o,ball:a,ring:l,rod:c,group:h,forge:d,mount:f}=e;if(n==="grid"||n==="tower"){let u=n==="tower",p=u?2.83:2.123,g=u?.281:.612;o(0,.384,0,t,.511,Ps,t*.855,12,2),o(0,p/2+.39,0,g,p,Qo,g*.879,24,1);for(let x=0;x<5;x++){let m=.846+(p-.616)*x*.247;l(0,m,0,g*1.07,.096,Le),l(0,m+.076,0,g*1.096,.036,ps,void 0,!0)}if(dr(u?3:6,(x,m,y,S)=>{let M=u?.673:2.05;i(t*.72*x,.498+M*.46,t*.72*m,.24,M,.31,Ps,2,[0,-y,-.086]),r(t*.88*x,.47+M*.46,t*.88*m,.04,M*.57,.058,ps),u&&c([.74*x,.733,.74*m],[.28*x,1.557,.28*m],.069,Le)}),u){let x=d("coil",({ring:m,ball:y,rod:S})=>{y(0,0,0,.392,.411,.38,ps,-2);for(let M of Un)m(0,0,0,.53,.051,Ps,[1.031,M*.495,0]);dr(6,(M,b)=>S([M*.286,0,b*.286],[M*.614,.134,b*.614],.053,Le,.026))});f(h,"radar",x,0,p+.572,0)}else o(0,p+.439,0,.81,.108,Ps,.737,24,2),l(0,p+.511,0,.536,.057,ps,void 0,!0),o(0,p+.528,0,.406,.077,Qo,.406,24,1);return!0}if(n==="camp"||n==="air"){let u=n==="air";if(o(0,.39,0,t*.993,.461,Le,t,8,1),o(0,.669,0,t*.97,.16,Ps,t*.91,8,2),o(0,.774,0,t*.804,.074,Ve,t*.804,24,0),l(0,.825,0,t*.645,.023,ps,void 0,!0),dr(8,(p,g,x,m)=>{i(p*t*.942,.63,g*t*.942,.2,.421,.439,Ps,2,[0,-x,0]),r(p*t*.965,.861,g*t*.965,.16,.021,.281,ps)}),u){for(let p of Un)i(.418*p,.828,0,.154,.032,1.153,F0),i(p*.855,1.016,-1.054,.65,.56,.76,Ps,2),i(p*.855,1.076,-1.054,.67,.177,.79,Qo),r(p*.855,1.334,-1.054,.379,.033,.114,ps);i(0,.828,0,.839,.028,.147,F0)}else{for(let p of Un)c([p*.82,.82,0],[p*1.026,1.49,-.071],.178,Ps,.139,2,12),c([p*1.026,1.49,-.071],[p*.49,1.833,-.146],.139,Le,.069,1,12),a(p,1.48,0,.316,.341,.32,Ve),c([p*.49,1.833,-.146],[p*.35,1.246,.041],.057,ps,.005,-2,8);l(0,2.154,0,.818,.142,Ps),l(0,2.079,0,.768,.079,ps,void 0,!0);for(let p of Un)c([.555*p,.699,-.816],[.555*p,2.213,-.627],.092,Le);o(0,1.28,0,.189,.716,Qo,.268,14,2),a(0,1.763,0,.329,.355,.32,ps,-2)}return!0}return!1}function B1(n,t,e){if(n==="hq")return!1;let{tube:i,ring:s,rod:r,box:o,ball:a}=e,l=ze(173+n.length),c=9053986,h=16732694,d=12626822,f=n==="pit",u=n==="choir";if(i(0,.14,0,1.14*t,.28,Ve,.88*t,15,1),dr(21,(p,g,x,m)=>{let y=t*(1.12+l()*.47),S=[p*y,.075,g*y],M=.042;for(let w=0;w<4;w++){let _=x+.43*Math.sin(m+w*.82),v=(w+1)**2*.038*(.55+l());y*=.73;let C=[Math.cos(_)*y,v,Math.sin(_)*y];r(S,C,M,m%6?c:Ve,M*1.58,3),m%4===0&&r([S[0],S[1]+M,S[2]],[C[0],C[1]+M*1.5,C[2]],M*.165,h,M*.2,-2),M*=1.58,S=C}let b=.32+l()*.32;a(.86*t*p,b*.8,.86*t*g,.48,b,.43,c,3),f&&(r([p*t*.84,b,g*t*.84],[p*t*.63,.69+l()*.42,g*t*.63],.107,d,.012),a(p*t*.52,.47+l()*.18,g*t*.52,.21,.17,.19,h,-2))}),f)i(0,.46,0,t*.73,.11,Ve,t*.69,24,3),s(0,.54,0,t*.47,.036,h,void 0,!0),dr(9,(p,g,x,m)=>{let y=l()*.5,S=.48+l()*.21;a(p*y,S,g*y,.338,.481,.31,c,3),a(p*y+.092,S+.108,g*y+.085,.13,.22,.14,h,-2)});else if(u){o(0,.51,0,1.33,.77,1.33,Le,1);for(let p of Un)for(let g of Un)for(let x=0;x<5;x++){let m=.576-x*.075,y=.82+x*.441,S=m-.075,M=[p*m,y,g*m];r(M,[p*S,y+.441,g*S],.059,Le,.045,1),r(M,[p*S,y+.441,-g*S],.024,Ve),r(M,[-p*S,y+.441,g*S],.028,Ve),r(M,[p*m,y,-g*m],.023,Le)}i(0,1.87,0,.323,2.64,c,.12,12,3);for(let p=0;p<23;p++){let g=.68+p*.104,x=.59-p*.013,m=p*.446,y=[Math.cos(m)*x,g,Math.sin(m)*x];r(y,[Math.cos(m+.46)*x,g+.111,Math.sin(m+.46)*x],.098,c,.1,3),a(...y,.097,.161,.142,h,-2)}i(0,3.15,0,.451,.22,Le,.431,14,1),dr(4,(p,g,x,m)=>{let y=3.14+m%2*.39,S=M=>[p*M,y+.15*M,g*M];r(S(0),S(.863),.089,Le,.355,1,24),r(S(.853),S(.879),.31,Ve,.31,-1,24),r(S(.881),S(.915),.173,h,.117,-2,16)}),r([0,3.14,0],[0,4.05,0],.091,Le,.029),a(0,4.048,0,.128,.128,.128,h,-2)}else{i(0,.93,0,1.051,1.476,Le,.712,24,1),i(0,2.05,0,.712,.788,7357753,.899,24,0),i(0,2.453,0,.844,.047,Ve,.851),s(0,2.43,0,.893,.083,Ve),s(0,2.467,0,.694,.065,h,void 0,!0),dr(13,(p,g,x,m)=>{r([p*1.067,.36,g*1.067],[p*.718,1.72,g*.718],.073,Ve,.053,1),r([p*.718,1.72,g*.718],[p*.87,2.44,g*.87],.049,Ve,.062,1);let y=l()*1.18+.71,S=1.203-y*.209;a(p*S,y,g*S,.48,.76,.49,c,3),a(p*(S+.185),y,g*(S+.185),.184,.39,.18,h,-2),m%2&&r([p*.69,2.46,g*.69],[p*.87,2.68+l()*.711,g*.87],.146,c,.024,3)});for(let p of Un){i(p*.996,1.842,-.757,.183,2.66,Le,.166,18,1);for(let g=0;g<6;g++)s(p*.996,1.19+g*.354,-.757,.191,.04,g===5?FS:Ve)}}return!0}function uu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=k1(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let g=0;g<o[h].length;++g)u.push(o[h][g][f]);let p=k1(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function k1(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new si(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let g=h.getComponent(f,p);a.setComponent(f+d,p,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var BS=new Float64Array(1),WT=new Int32Array(BS.buffer);var Fl=new D;function Ti(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fl.copy(t),Fl[i]=0,Fl.normalize();let c=.5*o/(o+a),h=1-Fl.angleTo(n)/l;return Math.sign(Fl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var fu=class n extends $n{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,g=new D,x=.5/o;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[y+0]=Ti(g,c,"z","y",r,i),u[y+1]=1-Ti(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[y+0]=1-Ti(g,c,"z","y",r,i),u[y+1]=1-Ti(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[y+0]=1-Ti(g,c,"x","z",r,t),u[y+1]=Ti(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),u[y+0]=1-Ti(g,c,"x","z",r,t),u[y+1]=1-Ti(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),u[y+0]=1-Ti(g,c,"x","y",r,t),u[y+1]=1-Ti(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[y+0]=Ti(g,c,"x","y",r,t),u[y+1]=1-Ti(g,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var z1=n=>new Qt(n),pe=2238250,Lt=4475211,Vt=8818320,Ds=1128008,Fn=13292502,gr=15196102,Zr=11805464,Ol=16739098,pr=4717311,An=12877860,Ls=1513756,gu=[7566679,13753313,7810095],pu=[16758571,3537663,16726804],Yr,W1,O0=new Map;function X1(n,t,e){let i=document.createElement("canvas");i.width=3072,i.height=1536;let s=i.getContext("2d");s.fillStyle="white",s.fillRect(0,0,1536,1536),s.drawImage(n,0,0,1536,1536),s.drawImage(e,1536,0,1536,1536),s.fillStyle="#fff",s.fillRect(0,0,16,16);let r=new ri(i);r.colorSpace=dn,r.anisotropy=8,Yr=new Pn({map:r,vertexColors:!0,metalness:.19,roughness:.73});let o=r.clone();o.colorSpace=li,o.needsUpdate=!0,Yr.bumpMap=o,Yr.bumpScale=.026,Yr.metalness=.32,Yr.roughness=.63;let a=new Sn(t);a.wrapS=a.wrapT=_o,a.anisotropy=4,a.needsUpdate=!0,Yr.onBeforeCompile=l=>{l.uniforms.gritMap={value:a},l.vertexShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rawP=position;rawN=normal;clothMat=step(.5,uv.x);`),l.fragmentShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat; uniform sampler2D gritMap;
`+l.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 weights=pow(abs(normalize(rawN)),vec3(5.));
    weights/=max(.0001,dot(weights,vec3(1.)));
    vec3 sm=rawP*vec3(.421,.526,.468)+vec3(.212,.371,.219);
    float wearNoise=dot(weights,vec3(texture2D(gritMap,sm.zy).r,texture2D(gritMap,sm.xz).r,texture2D(gritMap,sm.xy).r));
    float chip=smoothstep(.65,.92,wearNoise);
    float muddy=(1.-smoothstep(.04,.48,rawP.y))*(.47+.38*wearNoise);
    diffuseColor.rgb*=clamp(.42+1.21*wearNoise,.5,1.41);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.265),chip*.55);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.63,.55,.42),muddy*.7);
    `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.61+.33*muddy-.24*chip+.16*(wearNoise-.4),.31,.93);roughnessFactor=mix(roughnessFactor,.87,clothMat);
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-.92*clothMat;`)},W1=new vi({vertexColors:!0})}function tn(n,t){if(O0.has(n))return O0.get(n);let e=[[],[]];function i(f,u,p,g,x,m,y,S,M=[0,0,0],b=-1){f.index&&(f=f.toNonIndexed()),f.scale(x,m,y).applyMatrix4(new le().makeRotationFromEuler(new yi(...M))).translate(u,p,g);let w=z1(S),_=[],v=f.attributes.uv;b>=0&&w.multiplyScalar(b>=4?[5.32,3.28,2.19,5.07][b-4]:b===0?2.2:b===1?1.95:b===3?1.7:1.15),b===3&&w.copy(z1(16767169)).multiplyScalar(1.65);for(let C=0;C<v.count;C++){let T=f.attributes.color;T?_.push(w.r*T.getX(C),w.g*T.getY(C),w.b*T.getZ(C)):_.push(w.r,w.g,w.b),b>=0?v.setXY(C,(b>=4?.5:0)+.01+b%2*.25+v.getX(C)*.23,.02+(1-Math.floor(b%4/2))*.5+v.getY(C)*.46):v.setXY(C,.002,.996)}f.setAttribute("color",new jt(_,3)),e[+(b===-2)].push(f)}let s=(f,u,p,g,x,m,y,S=-1,M)=>i(new $n,f,u,p,g,x,m,y,M,S),r=(f,u,p,g,x,m,y,S=0)=>i(new fu(g,x,m,2,Math.min(g,x,m)*.19),f,u,p,1,1,1,y,void 0,S),o=(f,u,p,g,x,m,y=g,S=24,M=-1,b)=>i(new As(y,g,x,S),f,u,p,1,1,1,m,b,M),a=(f,u,p,g,x,m,y,S=-1)=>i(new $a(.5,16,12),f,u,p,g,x,m,y,void 0,S),l=(f,u,p,g,x,m,y=[Math.PI/2,0,0],S=!1)=>i(new Ka(g,x,8,36),f,u,p,1,1,1,m,y,S?-2:-1);function c(f,u,p,g,x=p,m=-1,y=7){let S=new D(...f),M=new D(...u),b=S.clone().lerp(M,.5),w=new As(x,p,S.distanceTo(M),y);w.applyQuaternion(new Jn().setFromUnitVectors(new D(0,1,0),M.sub(S).normalize())),i(w,b.x,b.y,b.z,1,1,1,g,void 0,m)}let h=(f,u,p,g,x,m,y)=>s(f,u,p,g,x,m,y,-2),d=new pn;t({box:s,pad:r,ball:a,tube:o,rod:c,ring:l,led:h,put:i,group:d});for(let f=0;f<2;f++)if(e[f].length){let u=new we(uu(e[f]),f?W1:Yr);if(Nt[n]?.house){let p=0;u.geometry.userData.segments=e[f].map(g=>p+=g.attributes.position.count)}u.castShadow=!f,u.receiveShadow=!f,d.add(u)}return O0.set(n,d),d}var oe=[-1,1];function On(n,t,e,i,s,r,o=1){let a=e.clone();a.name=t,a.position.set(i,s,r),a.scale.setScalar(o),n.add(a)}function du(){return tn("dish",({put:n,box:t,tube:e,rod:i,ball:s,ring:r,led:o})=>{e(0,.131,0,.277,.219,Lt,.18,16,1);for(let f of oe)i([0,.155,.122*f],[.047,.524,.25*f],.077,Vt);let a=1.04,l=(f,u)=>[.06+f*Math.cos(a)+u*Math.sin(a),.676-f*Math.sin(a)+u*Math.cos(a),0],c=new Lr(Array.from({length:17},(f,u)=>new lt(u*.041,u*u*86e-5)),42),h=c.clone();h.scale(1,-1,1),h.rotateX(Math.PI),n(h,.06,.676,0,1,1,1,Lt,[0,0,-a],1),n(c,.06,.679,0,1,1,1,Fn,[0,0,-a],0),r(...l(0,.217),.658,.032,Vt,[mu/2,0,-a,"ZXY"]);let d=l(0,.691);mr(12,(f,u,p,g)=>{let x=l(f*.65,.217);x[2]=u*.65,i(x,[.06,.66,0],.011,Vt),g%4||i(x,d,.014,Lt)}),s(...d,.128,.123,.123,Lt),o(...l(0,.768),.044,.044,.044,Ol)})}function q1(n){return tn("gun"+n.id,({box:t,pad:e,rod:i,led:s,tube:r,ring:o})=>{let a=n.key,l=n.side,c=gu[l],h=["arty","heavy","ship","fort","orb"].includes(a);r(0,0,0,.48,.19,Lt,.42,12,0),e(-.07,.18,0,1.05,.36,.85,c),t(-.18,.373,0,.55,.025,.66,Fn,1);for(let d of oe){t(.01,.221,.424*d,.55,.23,.082,Vt,0),t(.14,.234,.468*d,.126,.19,.022,pu[l]);for(let f=0;f<4;f++)i([-.42+f*.07,.34,.36*d],[-.43+f*.07,.47,.48*d],.032,Lt)}if(i([-.21,.44,-.24],[.34,.47,-.24],.034,pe),t(-.09,.47,-.24,.22,.121,.115,Lt,1),s(.396,.26,.27,.1,.07,.22,pu[l]),a==="arty"){let d=(u,p=0,g=0)=>[.196+u*.872-p*.49,.213+u*.49+p*.872,g],f=(u,p,g,x,m=0,y=0,S=g,M=0)=>i(d(u,m,y),d(p,m,y),g,x,S,M,20);f(.01,2.186,.111,Lt,0,0,.072),f(.05,.605,.184,c,0,0,.145);for(let u=0;u<6;u++)f(.625+u*.096,.679+u*.096,.124,Vt);for(let u of oe){t(.223,.355,.208*u,.504,.402,.154,c,0,[0,0,.397]),f(.016,.889,.068,Lt,-.119,u*.103),f(.738,1.432,.041,Vt,-.115,u*.093);for(let p=0;p<4;p++)t(-.64,.174+p*.092,u*.266,.312,.079,.346,c,0);t(-.828,.322,.302*u,.057,.48,.398,Lt,1)}f(1.586,1.656,.09,An),f(1.853,2.174,.119,Vt);for(let u=0;u<3;u++)f(1.886+.089*u,1.931+.089*u,.123,Ls,0,0,.123,1);f(2.171,2.184,.078,Ls,0,0,.078,1);return}else if(["aa","at","jam","fort"].includes(a))for(let d of oe){t(.06,.33,d*.43,.94,.37,.4,c,0,[0,0,.25]);for(let f of[.31,.48])for(let u of[-.1,.1])i([.48,f,d*.43+u],[.56,f+.02,d*.43+u],.078,Ls)}else{let d=h?2.06:a==="tank"?1.65:1.09;for(let f of a==="tower"||a==="heavy"?oe:[0]){let u=f*.14;i([.27,.2,u],[d,.36,u],.081,Lt,.049),i([.42,.22,u],[.84,.267,u],.112,Vt,.081),i([d-.2,.34,u],[d,.36,u],.09,pe,.085),l===1&&s(d-.06,.424,u,.15,.03,.06,pr)}}if(a==="tank"){for(let f of oe){for(let u=0;u<4;u++){let p=.31-u*.171;t(p,.21,.445*f,.149,.249,.163,c,0,[.36*f,0,-.094]),t(p,.341,.486*f,.115,.026,.022,Vt,1),i([p,.21,.538*f],[p,.225,.548*f],.016,Fn)}for(let u=0;u<3;u++){let p=.041-.098*u;i([p,.26,.434*f],[p+.113,.491,.571*f],.041,Lt,.042,1,10),i([p+.102,.471,.56*f],[p+.122,.51,.585*f],.043,Ls,.043,1,10)}t(.426,.202,.255*f,.38,.26,.215,c,0,[.1*f,.51*f,.21]),i([-.37,.294,.29*f],[-.697,.32,.29*f],.022,Vt),t(-.631,.243,.14*f,.259,.239,.26,5787197,1);for(let u=0;u<3;u++)t(-.652,.235,.104*f,.23,.27,.024,pe,1,[0,u*.37,0])}r(-.154,.417,.136,.216,.094,Lt,.202,24,1),o(-.154,.481,.136,.185,.019,Vt),r(-.154,.472,.136,.165,.021,c,.153,24,0),t(-.193,.503,.157,.143,.026,.047,Lt,1),t(.144,.465,-.163,.209,.136,.187,Vt,0),t(.255,.474,-.163,.019,.069,.172,Ds),s(.27,.473,-.16,.011,.032,.109,16756826);let d=1.65;for(let f=0;f<5;f++){let u=.889+f*.113,p=.2+.16*(u-.27)/(d-.27);i([u,p,0],[u+.044,p+.004,0],.079,Lt,.079,0,16)}i([d,.36,0],[d+.018,.36,0],.055,Ls,.055,1,16)}else r(-.16,.396,.08,.18,.06,pe);i([-.44,.3,-.3],[-.52,.91,-.3],.013,pe)})}var mu=Math.PI,mr=(n,t)=>{for(let e=0;e<n;e++){let i=e*mu*2/n;t(Math.cos(i),Math.sin(i),i,e)}};function G1(n,t=!1,e=0){let i=n.side===2,s=t?"patient":n.key,r=n.side===1,o=["brute","rex"].includes(s),a=o||s==="bomb",l=["gas","spit"].includes(s),c={runner:10429479,inf:[4544361,8879210,10460555,5653049,5977656][e],gas:12880417,howl:12891579,brute:3686732,spit:5661491,bomb:8863001,rex:7352113,patient:4802378}[s]||pe,h=s==="howl"?9728891:s==="runner"?8484219:i?9470062:12092780,d=i?c:gu[n.side],f=i?Ol:pu[n.side],u=a?1.51:1,p=n.id+(t?"initial":"")+(e?"v"+e:"");return tn(p,({box:g,pad:x,tube:m,ball:y,rod:S,led:M,group:b,ring:w,put:_})=>{let v=i?.187+.015*e:.083,C=i?.233:.24,T={head:v,r:u,c:d,z:i,lab:r,giant:o,mask:l,fat:a,skin:h,k:s,variant:e};if(P1({put:_,rod:S,box:g},T),s==="runner"){let E=tn("mask"+p,I=>{U0(I,T),v1(I,v)});On(b,"mask",E,0,0,0)}else U0({put:_,rod:S,box:g,ball:y},T);for(let E of oe){let I=tn("stride"+p+E,U=>L1(U,T,E));On(b,"leg"+E,I,0,.576,u*.108*E);let L=tn("arms"+p+E,({ball:U,rod:O,box:z,led:k,put:Y,pad:H})=>{let $=i?[.16,-.261,.068*E]:[.084,-.235,.076*E],nt=i?[.467,E===1?-.184:-.094,.062*E]:[E===1?.195:.413,-.149,E===1?-.049:.29];if(D1({put:Y,box:z,ball:U,rod:O},T,E,$,nt),!i){for(let st=0;st<3;st++)z(.058,-.09-.041*st,E*.096,.139,.019,.085,Lt,1);for(let st=0;st<4;st++)z(nt[0]+st*.024-.039,nt[1]-.017,nt[2]+E*.046,.021,.07,.028,Lt)}if(s==="brute"){let[st,Ot,Z]=nt,dt=7759713;for(let pt=0;pt<3;pt++){let Et=pt*.077;O([st-.32+Et,Ot-.097+Et*.42,Z],[st-.23+Et,Ot-.065+Et*.42,Z],.167-pt*.012,dt,.144-pt*.011,0,16),O([st-.31+Et,Ot-.093+Et*.42,Z],[st-.3+Et,Ot-.088+Et*.42,Z],.167-pt*.012,Vt,.169-pt*.012,1,16)}H(st,Ot,Z,.208,.18,.222,4337965,7);for(let pt=-1.5;pt<2;pt++){let Et=Z+pt*.058,ut=st+.118-Math.abs(pt)*.012;H(ut,Ot+.017,Et,.089,.154,.058,4733490,7),H(ut-.024,Ot+.083,Et,.115,.071,.056,dt,0),O([ut-.02,Ot+.067,Et],[ut+.031,Ot+.066,Et],.013,Vt,.011,1,8)}if(E<0){let pt=Z-.005;H(st+.182,Ot-.058,pt,.06,.624,.355,dt,0);for(let Et of[-1,1]){z(st+.149,Ot-.058,pt+Et*.218,.05,.584,.103,dt,0,[0,Et*.55,0]);for(let ut=0;ut<4;ut++)O([st+.211,Ot+.195-.138*ut,pt+Et*.134],[st+.229,Ot+.195-.138*ut,pt+Et*.134],.013,Vt,.013,1)}z(st+.217,Ot+.086,pt,.015,.079,.302,4406329,1);for(let Et=-1;Et<2;Et++)z(st+.228,Ot+.086,pt+.063*Et,.011,.07,.032,11963217,0,[.38,0,0])}}if(s==="gas"&&E===1)for(let st=0;st<7;st++)U(.531+.051*Math.sin(st),-.167+.08*Math.cos(st),.09+.067*Math.sin(2*st),.091,.106,.095,13084461,0);if(!i){H(0,.012,E*.088,.208,.165,.094,d,r?2:0);for(let st of[-1,1])O([.093*st,-.052,E*.083],[.084*st,.07,E*.088],.013,Vt,.017,1);k(.01,.04,E*.151,.143,.026,.017,f)}});On(b,"arm"+E,L,i?.09:0,.979,C*u*E)}if(i){if(s==="inf"||t){let E=ze(341+e*71);for(let I=0;I<9;I++){let L=E()*.18-.07,U=.807+E()*.24;y(L,U,-.19,.056,.095,.057,d,3),S([L,U,.207],[L+.029,U-E()*.149,.23],.024,7414056,.006)}for(let I=0;I<6;I++){let L=I*1.05;S([Math.sin(L)*.17,.73,Math.cos(L)*.173],[Math.sin(L)*.21,.61-.16*E(),Math.cos(L)*.187],.047,d,.009,6)}S([v-.14,1.221,.045],[v-.05,1.303,.045],.065,d,.043,3),y(-.083,1.042,-.11,.29,.24,.22,Zr,3);for(let I=0;I<3;I++)y(-.176,1.093+I*.021,-.19+.07*I,.064,.073,.065,16729620,-2);if(e===2&&(g(.117,1.313,0,.183,.077,.247,Fn),g(.114,1.355,0,.051,.015,.124,Zr)),e===4)for(let I of oe)S([.014,1.03,I*.133],[-.159,1.215,I*.2],.06,gr,.004)}for(let E of oe)S([v*.55,.99,E*.084],[.16,.712,E*.077],.025,5384490,.008);if(s==="howl"&&(On(b,"mane",tn("mane",E=>T1(E,v)),0,0,0),A1({put:_,rod:S,box:g,ball:y})),s==="runner")for(let E of oe)S([.059,1.05,E*.101],[-.088,.694,E*.114],.009,4989984);if(s==="patient"){w(.123,1.084,0,.178,.041,An);for(let E=0;E<4;E++)g(-.082,.738+E*.075,0,.26,.042,.411,E===3?An:Lt)}if(l||s==="bomb"){y(v-.047,1.22,0,.37,.399,.357,d),y(v+.122,1.223,0,.156,.215,.276,pe),y(v+.183,1.153,0,.122,.138,.143,Lt,1);for(let E of oe){let I=s==="spit"?9808961:s==="gas"?14664263:16744750;S([v+.159,1.235,E*.064],[v+.211,1.235,E*.064],.054,Lt,.052,1,14),M(v+.215,1.235,E*.064,.015,.034,.051,I),S([v+.162,1.137,.034*E],[v+.205,1.121,.123*E],.046,Lt,.049,1,12),S([v+.205,1.121,.123*E],[v+.215,1.12,.146*E],.041,Vt),S([-.198,.819,E*.134],[.126,.775,E*.252],.021,pe),S([.126,.775,E*.252],[.311,1.112,E*.122],.021,Lt),S([-.185,1.083,E*.137],[.131,1.101,E*.149],.04,Lt,.038,1),S([.131,1.101,E*.149],[.277,.76,E*.166],.033,pe);for(let L=0;L<3;L++)g(-.037,.851+L*.051,E*.223,.164,.022,.041,Lt,1);s==="spit"&&(S([v+.171,1.127,E*.033],[v+.353,1.107,E*.036],.039,Lt,.032,0,12),S([v+.352,1.107,E*.036],[v+.402,1.101,E*.036],.029,I,.023,-2)),m(-.167*u,.922,E*.108,.102,.535,d,.104,12,0);for(let L of[.721,.963,1.116])m(-.167*u,L,E*.108,.105,.041,Lt)}}if(a){U1({put:_,rod:S,box:g,pad:x},T),s!=="brute"&&y(.152,.813,0,.637,.543,.654,d,s==="rex"?3:-1);for(let E of oe)if(y(.07,1.049,E*.347,.409,.356,.369,Lt,s==="rex"?3:0),s==="rex")for(let I=-2;I<=2;I++)S([I*.075,1.15,E*.34],[I*.15-.11,1.49-Math.abs(I)*.081,E*.56],.077,gr,.004)}if(s==="spit"||s==="bomb"||s==="rex")for(let E=0;E<7;E++){let I=.056*(E%3)+.075;y(-.138*u,.913+.16*Math.sin(E),Math.cos(E)*.189,I*1.6,I*1.8,I*1.63,s==="spit"?10928946:Ol,-2)}}else{let E=s==="inf"&&!r;N1({put:_,box:g,pad:x,rod:S,ball:y,led:M},T);for(let I of oe){S([-.142,.943,.147*I],[.083,1.083,.154*I],.039,Lt,.032,1),S([.083,1.083,.154*I],[.226,.87,.17*I],.035,Lt,.032,0);for(let L=0;L<3;L++)g(.163,.722+L*.044,.128*I,.064,.019,.137,Vt,1);g(-.089,1.332,.096*I,.118,.081,.121,pe,1),S([v+.026,1.219,I*.132],[v+.109,1.12,I*.062],.016,pe),E||S([v+.115,1.128,I*.059],[v+.17,1.11,I*.071],.038,Lt,.034,1,12),g(-.267,.937,I*.084,.046,.102,.098,4544064,0);for(let L=0;L<3;L++)g(-.297,.904+L*.03,I*.084,.021,.011,.061,Vt);s==="at"&&(S([-.079,1.199,I*.133],[-.309,.73,I*.219],.066,Lt,.068,0,14),S([-.079,1.199,I*.133],[-.068,1.22,I*.133],.073,An))}if(E||(g(v+.123,1.132,0,.068,.093,.14,pe,1),g(v+.101,1.24,0,.074,.1,.239,Ds,2),g(v+.06,1.357,0,.116,.113,.132,Lt,1)),r&&s!=="at"){for(let I=0;I<5;I++)g(.438+I*.033,.962,.137,.018,.024,.125,Vt,1);S([.303,1.026,.137],[.493,1.026,.137],.053,Lt,.046,1,12),S([.493,1.026,.137],[.51,1.026,.137],.044,pr,.039,-2,12),S([.832,.918,.137],[.965,.922,.137],.053,pe,.048,1,10)}x(-.132,.897,0,.25,.396,.344,Lt,1),g(.179,.91,0,.129,.35,.389,r?Fn:d,r?2:0);for(let I=-1;I<=1;I++)g(.248,.831,.122*I,.083,.15,.11,pe,0);for(let I of oe)S([-.225,.96,I*.157],[-.274,1.427,I*.148],.006,Lt),g(-.28,.904,I*.104,.062,.282,.086,d,0),g(-.041,.72,I*.207,.136,.135,.096,Lt,1),y(v,1.24,I*.136,.148,.145,.069,pe,0);if(s==="frost"?(y(v-.052,1.216,0,.324,.38,.376,gr,2),y(v+.098,1.211,0,.128,.204,.243,Ds),m(-.205,1.032,0,.142,.461,Fn,.142,12,2)):E||(y(v-.031,1.296,0,.33,.208,.35,d,r?2:0),g(v+.086,1.288,0,.232,.039,.311,pe),g(v-.085,1.395,0,.15,.028,.064,f)),E||M(v+.14,1.235,0,.031,.031,.174,f),s==="at"){S([-.43,1.074,.215],[.776,1.189,.215],.099,Lt,.106,0,16);for(let I of[-.39,.28,.73])S([I,1.113+I*.09,.215],[I+.06,1.117+I*.09,.215],.127,An);S([.786,1.19,.215],[.807,1.19,.215],.086,Ls)}else if(r)g(.354,.889,.137,.594,.141,.126,pe,0),S([.512,.9,.137],[.912,.92,.137],s==="frost"?.09:.036,Lt),g(.372,.994,.137,.224,.076,.084,Ds),g(.385,.752,.137,.08,.17,.084,Lt),M(.658,.941,.16,.242,.026,.043,f);else{x(.274,.904,.137,.316,.117,.096,Lt,1),x(.086,.9,.137,.164,.082,.089,pe,1),x(.39,.784,.137,.083,.177,.072,pe,1,[0,0,.18]),g(.402,.697,.137,.09,.026,.081,Lt,1,[0,0,.18]),S([.42,.91,.137],[.902,.91,.137],.025,Lt,.023,1,14),S([.412,.91,.137],[.677,.91,.137],.059,6904136,.055,1,8);for(let I of[-1,1]){for(let L=0;L<6;L++)g(.46+L*.038,.916,.137+.053*I,.024,.022,.011,Ls,1);g(.305,.904,.137+.049*I,.109,.034,.012,pe,1),g(.298,.9,.137+.054*I,.079,.018,.012,Fn,1)}for(let I=0;I<7;I++)g(.365+.039*I,.972,.137,.023,.019,.057,Lt,1);g(.263,.973,.137,.12,.042,.065,pe,1),S([.17,1.009,.137],[.345,1.009,.137],.041,pe,.042,1,14),S([.345,1.009,.137],[.35,1.009,.137],.032,7182759,.032,1,14),g(.708,.941,.137,.038,.118,.028,Lt,1);for(let I of[.692,.836,.868,.9])S([I,.91,.137],[I+.023,.91,.137],.037,pe,.037,1,12);S([.922,.91,.137],[.926,.91,.137],.022,1118481,.022,1,12)}}})}function V1(n,t=!1){let e=t?"mobile":n.key,i=e==="truck"?15181613:gu[n.side],s=!t&&e!=="truck",r=t?1.84:1.24,o=t?.883:.69;return tn(t?"mobile":n.id,a=>{let{box:l,ball:c,tube:h,pad:d,rod:f,led:u,ring:p,group:g}=a,x=n.side===1;if(e==="drone")return y1(a,tn,On);if(e==="mech")return x1(a,tn,On);d(0,.579,0,r*1.94,.56,o*1.68,i,x?2:0);for(let m of oe){let y=m*o,S=s?7:t?4:3,M=s?.204:t?.39:.345;if(e==="truck"){d(0,.372,y,2.39,.584,.354,pe,1);for(let b=0;b<17;b++){let w=(b-8)*.115;for(let _ of[.039,.712])l(w,_,y,.11,.064,.45,Lt,1)}for(let b of oe)for(let w=-5;w<=5;w++){let _=.31*w;l(b*(.894+.347*Math.cos(_)),.379+.342*Math.sin(_),y,.066,.104,.45,Lt,1,[0,0,_*b])}}if(s){d(0,.347,y,2.48,.518,.315,pe,1);for(let b=0;b<19;b++){let w=(b-9)*.118;l(w,.076,y,.112,.072,.448,Lt,1),l(w,.65,y,.112,.058,.432,Ls,1),l(w,.076,y+m*.222,.063,.029,.026,Vt)}for(let b of oe)for(let w=-4;w<=4;w++){let _=w*.341;l(b*(1.044+.228*Math.cos(_)),.339+.236*Math.sin(_),y,.081,.094,.442,Lt,1,[0,0,_*b])}l(.969,.83,m*.281,.62,.16,.59,i,0,[0,0,-.29]);for(let b=0;b<4;b++)l(.846+b*.081,.943-b*.024,m*.276,.042,.039,.45,Lt,1,[0,0,-.29]);l(.015,.798,y,1.231,.057,.396,Vt,0);for(let b=0;b<7;b++)l(-.501+b*.161,.842,y,.137,.049,.381,i,0);l(-.79,.84,y,.455,.215,.37,i,1);for(let b=0;b<3;b++)l(-.903+b*.123,.956,y,.032,.04,.358,Lt)}for(let b=0;b<S;b++){let w=(b/(S-1)-.5)*(s?2:t?2.74:1.76);if(f([w,M+.038,y-.184],[w,M+.038,y+.184],M,Ls,M,1,20),f([w,M+.038,y-.19],[w,M+.038,y+.19],M*.68,Vt,M*.68,0,16),f([w,M+.038,y-.209],[w,M+.038,y+.209],M*.31,pe),s)for(let _ of[-1,1])f([w,.26,y+_*.205],[w,.26,y+_*.234],.055,Vt,.051,1,12);s||mr(8,(_,v)=>l(w+_*M*.45,M+.038+M*.45*v,y+m*.195,.034,.031,.021,Fn))}if(l(0,.729,y,r*2,.108,.455,i,0),s)for(let b=0;b<10;b++)l((b-4.5)*.231,.609,y+m*.209,.212,.267,.084,i,0,[.18*m,0,0]),l((b-4.5)*.231,.624,y+m*.258,.091,.042,.014,Vt);for(let b=0;b<3;b++)l(r*.6-b*.142,.786,y,.059,.021,.29,An,0,[0,.45,0]);u(r,.68,y*.792,.068,.066,.145,16771512)}if(l(-r*.61,.875,0,.717,.055,o*1.39,Lt,1),s)if(e==="orb"){for(let m of oe)d(-.118,1.037,m*.63,1.846,.52,.416,Fn,2);for(let m=0;m<3;m++)p(.311*m-.265,1.326,0,.465,.069,m===1?14320383:Vt,[0,mu/2,0],m===1);c(0,1.31,0,.431,.436,.433,13731071,-2)}else{if(e==="arty")for(let m of oe)l(-.559,1.171,m*.593,1.186,.756,.289,Lt,0);On(g,"turret",q1(n),-.043,.926,0,e==="arty"?1.39:1.22);for(let m of oe)for(let y=0;y<4;y++)l(-1.046+y*.132,.917,m*.328,.068,.044,.42,Vt)}else{d(r*.631,1.09,0,r*.7,.811,o*1.62,i),l(r*.657,1.269,0,r*.73,.307,o*1.656,Ds),l(r*.646,1.493,0,r*.76,.108,o*1.77,i,0),l(r*.991,.82,0,.094,.294,o*1.15,pe,1),l(r*1.013,1.27,0,.041,.35,.056,i);for(let m of oe){for(let y=0;y<4;y++)l(r*.82-y*.146,.526,m*o*.56,.084,.225,.073,An,-1,[0,0,-.39]);f([r*.75,1.101,o*.8*m],[r*.869,1.321,o*1.112*m],.025,Vt),l(r*.87,1.35,o*1.1*m,.086,.211,.109,pe),u(r*.804,1.59,o*.59*m,.13,.092,.13,An)}if(t){R1({box:l,pad:d,tube:h,rod:f,led:u});for(let m of oe)for(let y of oe)On(g,"jack"+m+":"+y,tn("legmount"+m,S=>C1(S,m)),y*.913,.676,.973*m);for(let m of oe){for(let y=0;y<8;y++)l(-1.52+y*.245,1.683,m*.605,.074,.06,.284,Lt,1),l(-1.56+y*.244,1.172,m*.831,.07,.67,.08,Vt);for(let y=0;y<4;y++){let S=(y/3-.5)*2.74;for(let M=0;M<18;M++){let b=M*mu/9;l(S+.391*Math.sin(b),.426+.391*Math.cos(b),m*o,.083,.039,.39,2632493,1,[0,.1,-b])}}l(1.08,.828,m*.949,.72,.07,.193,Vt,1);for(let y=0;y<3;y++)l(1.11+.113*y,1.566,m*.095,.066,.023,.19,Lt);l(1.183,1.269,m*.745,.052,.375,.032,i),f([.455,.76,m*.72],[.455,1.88,m*.72],.074,Lt);for(let y=0;y<4;y++)h(.455,1.81-y*.074,m*.72,.083,.028,Vt);l(-1.58,1.737,.291*m,.28,.17,.391,Vt,0);for(let y=0;y<3;y++)l(.818,1.323,.811*m+y*.001,.128,.077,.069,pe)}l(-.923,1.69,0,1.28,.09,.972,Lt,1),h(-.469,1.737,0,.42,.093,Vt,.39,24,0),d(-.69,1.16,0,2.18,.991,1.492,i);for(let m of oe){l(-.684,1.316,m*.76,1.978,.277,.104,Lt,1);for(let y=0;y<3;y++)l(-.53+y*.263,1.318,m*.814,.159,.278,.044,An,-1,[0,0,-.59]);h(-1.24,1.91,m*.496,.021,1.722,Vt),u(-1.24,2.772,m*.496,.057,.072,.057,Zr)}On(g,"radar",du(),-.469,1.79,0,1.38)}else{l(-.402,.954,0,1.622,.244,1.347,i,0);for(let m of oe){l(-.403,1.174,m*.642,1.668,.519,.116,i,0,[m*.23,0,0]);for(let y=0;y<5;y++)l(-1.14+y*.351,1.161,.714*m,.082,.539,.062,i,-1,[m*.26,0,-.2]);l(-.407+.781*m,1.165,0,.079,.476,1.29,i,0)}Bm({box:l,rod:f,pad:d,led:u,tube:h}),On(g,"ore",tn("rocks",Om),0,1.114,0)}}})}function H1(n,t=!1){let e=n.key,i=n.side,s=gu[i],r=n.rad*.92,o=pu[i],a=ze(702+n.slot);return tn(n.id+(t?"pod":""),({box:l,pad:c,tube:h,ball:d,rod:f,ring:u,led:p,group:g,put:x})=>{let m={box:l,pad:c,tube:h,ball:d,rod:f,ring:u,led:p,group:g,put:x,forge:tn,mount:On,dish:du};if(i===2){if(B1(e,r,m))return;let _=3;h(0,.17,0,r,.34,Lt,r*.9,12,1);{c(.01,_*.37,-.18,r*1.4,_*.69,r*1.14,6579809,1);for(let v=0;v<5;v++)l(0,_*.1+v*_*.12,0,r*1.45,.09,r*1.21,pe);for(let v of oe)l(.53*v*r,_*.51,-.52*r,.2,_,.18,Vt,1,[0,0,v*.18])}mr(23,(v,C,T,E)=>{let I=[v*r*(1.3+a()*.3),.02,C*r*(1.3+a()*.3)],L=a();for(let z=1;z<=6;z++){let k=1-z/7,Y=[v*r*k*1.49+Math.sin(T+z)*.17,_*L*(1-k)**2+.17,C*r*k*1.46+Math.cos(z+T)*.15];f(I,Y,.014*z*z,5118496,.021*z*z,3,9),z>2&&E%2&&f([I[0],I[1]+.016*(z-1)**2,I[2]],[Y[0],Y[1]+.02*z*z,Y[2]],.022,Ol,.016,-2),I=Y}let U=_*(.54+L*.4),O=[v*r*.59,U,C*r*.59];d(...O,.69,.82,.65,s,3),E%3===0&&f(O,[v*r*.84,U+.3+L*.56,C*r*.84],.151,14465430,.001),E%2&&d(v*r*.7,U+.2,C*r*.7,.24,.25,.24,16738610,-2)});for(let v of oe){l(v*.926,2.23,-.8,.361,2.091,.37,Vt,1);for(let C=0;C<5;C++)l(v*.949,1.34+C*.36,-.592,.261,.186,.084,C===2?15874575:pe,C===2?-2:1)}On(g,"dish",du(),-.9,3.23,-.813,.56);{let v=0,C=_+.14-Math.abs(v);d(v,C,0,.83,1.12,.92,Zr,3),d(v,C,.318,.47,.69,.35,16732962,-2);for(let T of oe)for(let E=0;E<4;E++)f([v+.47*T,C-.42+E*.241,0],[v+.08*T,C-.56+E*.24,.59],.087,gr,.01)}return}if(h(0,.092,0,r*1.12,.184,pe,r*1.09,8,1),i===0&&F1(e,r,m)||i===1&&O1(e,r,m))return;if(i===1&&e==="hq"&&!t){h(0,.511,0,r*.961,.68,Fn,r*.829,12,2),h(0,1.12,0,r*.846,.573,Ds,r*.636,12,1),u(0,1.41,0,.961,.054,pr,void 0,!0),d(0,1.348,0,1.911,1.511,1.911,Ds,2),mr(10,(_,v,C,T)=>{let E=T%2?.998:1.808;l(_*r*.729,E/2+.411,v*r*.729,.318,E,.485,Fn,2,[0,-C,.214]),l(_*r*.823,E/2+.411,v*r*.823,.067,E*.86,.234,Lt,1,[0,-C,.214]),f([_*.918,1.367,v*.918],[_*.231,2.077,v*.231],.041,Vt,.021)});for(let _=0;_<3;_++)u(0,2.244+_*.162,0,.578+.23*_,.026,pr,void 0,!0);return}if(i===1){let _=e==="hq"||e==="tech",v=e==="air"||e==="camp",C=t?.75:v?.44:_?2.14:e==="tower"?2.52:1.68;if(h(0,.33,0,r,.35,Vt,r*.96,16,2),u(0,.51,0,r*.87,.038,pr,void 0,!0),h(0,C/2+.2,0,r*.54,C,Ds,r*.32,12,2),mr(e==="mine"?7:4,(T,E,I,L)=>{let U=e==="mine",O=U?.75:v?1.03:.9;if(l(T*r*.71,O/2+.39,E*r*.71,.41,O,.61,gr,2,[0,-I,-.21]),U||v){l(T*r*.9,O+.55,E*r*.9,U?.94:.66,.116,U?.54:1,Fn,2,[0,-I,.39]);for(let z=-2;z<=2;z++)l(T*r*.9-E*z*.093,O+.62,E*r*.9+T*z*.093,.81,.031,.079,2380667,-1,[0,-I,.39])}else f([T*r*.88,.7,E*r*.88],[T*r*.54,C+.54,E*r*.54],.153,Fn,.081,2,9),f([T*r*.73,.66,E*r*.73],[T*r*.47,C+.51,E*r*.47],.04,pr,.038,-2)}),v){if(h(0,.72,0,r*.66,.16,Lt,r*.69,24,1),u(0,.82,0,r*.56,.028,pr,void 0,!0),e==="camp")for(let T of oe)l(T*.56,1.24,0,.12,1.5,.47,Vt,2)}else{let T=_?.66:.42;d(0,C+.34,0,T*1.65,T*1.65,T*1.65,e==="tech"?11961087:pr,-2);let E=tn("torus"+e,({ring:I,box:L})=>{for(let U of oe)I(0,0,0,T*1.25,.085,Fn,[U*.55,0,.4]);mr(8,(U,O,z)=>L(U*T*1.48,0,O*T*1.48,.16,.19,.32,gr,2,[0,-z,0]))});On(g,"radar",E,0,C+.34,0)}return}let y=e==="tower",S=e==="hq",M=e==="camp",b=e==="grid",w=y?.65:M?1.05:1.33;c(0,.26,0,r*1.82,.35,r*1.76,Vt,1),c(0,w*.5+.36,0,r*1.65,w,r*1.4,s,0);for(let _ of oe){l(_*r*.783,.91,0,.26,1.16,r*1.48,Lt,1);for(let v=0;v<4;v++)l(_*r*.807,.91,r*(v*.42-.63),.31,1.31,.143,Vt,0),l(_*r*.81,.59,r*(v*.42-.63),.33,.14,.15,An)}if(y){On(g,"turret",q1(n),0,1.06,0,1.23),mr(14,(_,v,C,T)=>{for(let E=0;E<2;E++)l(_*r,.24+E*.21,v*r,.31,.2,.41,11969401,0,[0,-C,0])});return}if(M){for(let v=-4;v<=4;v++){let C=v*.245;l(Math.sin(C)*r*.98,1.31+Math.cos(C)*r*.98-r*.55,0,r*.255,.131,r*1.52,s,0,[0,0,-C]);for(let T of oe)l(Math.sin(C)*r*.98,1.31+Math.cos(C)*r*.98-r*.55,T*r*.74,r*.265,.174,.094,Lt,-1,[0,0,-C])}for(let v=-2;v<=2;v++)for(let C=-4;C<=4;C++){let T=C*.245;l(Math.sin(T)*r*.98,1.31+Math.cos(T)*r*.98-r*.55,v*r*.324,r*.27,.167,.046,Lt,-1,[0,0,-T])}if(M){l(0,1.31+.44*r+.121,0,.51,.04,.72,gr),l(0,1.31+.44*r+.151,0,.14,.03,.47,Zr),l(0,1.31+.44*r+.152,0,.39,.03,.126,Zr);for(let v of oe)for(let C=0;C<4;C++)c(v*r*.84,.423,r*(C*.39-.51),.332,.588,.44,8745808,1)}else{l(0,1.31+.46*r+.13,0,.846,.22,r*1.33,Lt,1);for(let v=-5;v<=5;v++)l(0,1.31+.46*r+.258,v*.178,.72,.075,.089,Vt)}}else{c(0,1.665,0,r*1.74,.195,r*1.54,Vt,0);for(let _ of oe){for(let v=-2;v<=2;v++)f([_*r*.834,1.71,v*r*.355],[_*r*.834,2.04,v*r*.355],.023,An);l(_*r*.834,2.035,0,.04,.046,r*1.46,An)}}for(let _ of oe){for(let v=0;v<6;v++){let C=r*(v*.236-.587);l(_*r*.856,.912,C,.15,.628,.15,Lt,0);for(let T=0;T<5;T++)l(_*r*.924,.69+T*.11,C,.034,.04,.121,Vt)}l(_*r*.93,.344,0,.159,.164,1.45*r,pe,1),f([_*r*.911,.46,-.74*r],[_*r*.911,.46,.747*r],.048,12029010)}if(b)for(let _ of oe){let v=_*r*.408,C=r*.655;h(v,1,C,r*.41,1.5,Vt,r*.377,32,1),h(v,1.77,C,r*.377,.096,Lt,r*.35,32);for(let T=0;T<5;T++)u(v,.447+T*.297,C,r*(.41-T*.007),.034,T===3?An:Vt);for(let T=0;T<8;T++)l(v,.52+T*.146,C+r*.405,.214,.03,.036,Fn);for(let T of oe)l(v+T*.114,1.003,C+r*.42,.029,1.2,.03,Vt);f([v,1.838,C],[v,2.14,C],.061,Vt),f([v,2.14,C],[v,2.14,-.12],.061,Vt),p(v+.23,1.413,C+r*.327,.081,.162,.065,o)}else if(S){c(0,1.067,r*.698,1.16*r,1.267,.78,Lt,1),l(0,.873,r*.704+.404,.84,1.122,.072,pe);for(let _ of oe){l(_*.204,.863,r*.708+.456,.375,1.01,.054,Vt,0),p(_*.203,1.095,r*.71+.498,.29,.112,.027,16762234),l(_*.539*r,1.11,r*.781,.211,1.57,.416,Vt,0);for(let v=0;v<4;v++)l(_*.536*r,.682+v*.194,r*.78+.224,.16,.084,.028,Lt);for(let v=0;v<4;v++)l(_*(.59+v*.12),1.001,r*.655+.4,.095,.76,.121,11049080,1)}for(let _=0;_<5;_++)l(0,.346-.076*_,r*.91+.263+_*.13,1.29,.076,.135,Vt,1);l(0,1.663,r*.847+.232,1.48,.097,.742,s,0),p(0,1.589,r*.847+.521,1.12,.041,.036,16756568)}else{l(0,.889,r*.717,r*1.19,1.116,.149,pe,1);for(let _ of oe){for(let v=0;v<4;v++){let C=r*.816+v*.166;l(_*r*.51,.311-v*.062,C,.253,.111,.213,Lt,1),l(_*r*.51,.372-v*.062,C,.18,.015,.055,An)}for(let v=0;v<5;v++)l(_*r*.647,.49+v*.172,r*.876,.1,.081,.035,v%2?pe:An,-1,[0,0,-.4])}p(0,1.527,r*.844,.74,.058,.049,16763761);for(let _=0;_<(M?7:4);_++)l(0,1.383-_*.119,r*.805,r*1.08,.09,.047,Lt,1);for(let _ of oe)l(r*.598*_,.88,r*.831,.106,1.09,.119,Vt),p(r*.6*_,1.51,r*.839,.16,.076,.119,o);for(let _=-4;_<=4;_++)l(_*r*.128,.435,r*.863,.083,.026,.261,_%2?An:pe,-1,[0,.35,0])}if(b){for(let _ of oe){let v=_*r*.41,C=-r*.37,T=_===1?3.3:2.71,E=.31;h(v,T/2,C,E,T,Vt,E*.81,20,1);for(let I=0;I<4;I++)h(v,T-.164*I,C,E*.91,.09,I%2?Zr:gr);h(v,T+.052,C,E*.76,.017,pe),u(v,T+.038,C,E*.841,.032,Lt);for(let I of oe)f([v+I*.146,1.79,C],[v+I*.146,1.787,C+.96],.116,I===1?Lt:13007397)}for(let _ of oe){let v=_*r*.396;h(v,1.85,.431,.321,.16,pe),u(v,1.95,.431,.33,.04,Vt);let C=tn("fan",({box:T,tube:E})=>{mr(7,(I,L,U)=>T(I*.157,0,L*.157,.26,.043,.103,Vt,-1,[.37,-U,0])),E(0,0,0,.074,.1,An)});On(g,"rotor",C,v,1.967,.431)}}else if(S){c(0,2.043,-.13,r*1.22,.81,r*1.02,s),c(0,2.36,-.13,r*1.31,.411,r*1.083,Ds,2);for(let _=-4;_<=4;_++)p(_*r*.137,2.35,r*.54-.1,r*.104,.139,.039,10083054);c(0,2.631,-.13,r*1.392,.176,r*1.147,Fn,0),On(g,"radar",du(),.11,2.753,-.1,1.08);for(let _ of oe){let v=r*.55*_,C=_===1?3.22:4.04;f([v,1.77,-.59],[v,C,-.59],.069,Vt,.021),p(v,C,-.59,.091,.094,.094,Ol),l(v,2.77,.35,.31,.136,.62,Lt,1);for(let T=0;T<6;T++)l(v,2.847,.1+T*.093,.281,.051,.039,Vt)}}})}function Ns(n,t=!1,e=0){let i=At[n.side].model;return i?i({d:n,initial:t,id:e,forge:tn}):t?n.side===0?V1(n,!0):n.side===2?G1(n,!0):H1(n,!0):n.house?H1(n):n.side===2||n.body==="inf"?G1(n,!1,n.id==="2inf"?e%5:0):V1(n)}var xu=Math.PI;function _u(n){let t=se(n,0,1);return t*t*(3-2*t)}var yu=(n,t,e)=>n+(t-n)*e;function kS(n,t,e,i,s,r){let o=n["shin"+t],a=n["foot"+t],l=n["thigh"+t],c=Math.hypot(o.position.x,o.position.y),h=Math.hypot(a.position.x,a.position.y),d=e+l.position.y-s,f=se(Math.hypot(i,d),Math.abs(c-h)+.001,c+h-1e-4),u=Math.acos(se((f*f-c*c-h*h)/(2*c*h),-1,1)),p=Math.atan2(i,d)+Math.atan2(h*Math.sin(u),c+h*Math.cos(u));l.rotation.z=p-Math.atan2(o.position.x,-o.position.y),o.rotation.z=p-u-Math.atan2(a.position.x,-a.position.y)-l.rotation.z,a.rotation.z=r-o.rotation.z-l.rotation.z}function Y1(n,t,e,i,s,r,o,a){let l=n.bones,c=n.cycle+t.id*.79,h=t.leap?e-t.leap.t:0,d=v0(e,t.leap?.t??e),f=1-_u((e-(t.landed??-10))/.24),u=t.leap?_u(h/un.wind)*(1-_u(d*4)):0,p=Math.sin(xu*d),g=1-i;if(l.ponytail){let S=se(e-(n.tailTime??e),0,.066);n.tailTime=e;let M=.48*g+.23*s-.29*i+.18*Math.cos(c*2)*i-.63*p+.57*f;n.vTail??=0;for(let b=S;b>0;b-=.008){let w=Math.min(.008,b);n.vTail+=((M-l.ponytail.rotation.z)*243-19*n.vTail)*w,l.ponytail.rotation.z+=n.vTail*w}l.ponytail.rotation.y=.22*Math.sin(c-.72)*i+.14*s}let x=.36+.28*i+u*.28+p*.38+f*.28+o*.25,m=.5+.5*Math.sin(c*2),y=.664-.19*u-.123*f+.008*s+.058*m*i+.036*p;l.pelvis.position.set(.035+.075*o-.058*u,y,0),l.pelvis.rotation.set(.024*i*Math.cos(c),.112*i*Math.sin(c),0),l.spine.rotation.set(.032*s+.068*i*Math.sin(c),-.33*g-.32*i*Math.sin(c)+.32*o,-x+.23*r),l.head.rotation.set(.042*s,.23*g+.23*i*Math.sin(c),x*.72-.043*s);for(let S of[-1,1]){let M=(c/(2*xu)+(S===1?.5:0))%1,b=.37,w=se((M-b)/(1-b),0,1),_=Math.sin(w*xu),v=M<b?.268-.536*M/b:-.268+.536*_u(w)-.116*Math.sin(w*2*xu),C=yu(-S*.161,v,i)+S*.086*(u+p),T=.146+.272*i*_*_+p*(S>0?.18:.28);kS(l,S,y,C,T,-i*.96*_+.13*v-p*.35);let E=se(-v*3.42,-1,1),I=yu(S*.78-.45,E*.98-.09,i),L=se(p+.67*o,0,1);l["shoulder"+S].rotation.set(S*(-.14-.3*u-.33*p),-.18*S+E*.08,yu(I-.66*u,.98+S*.12,L)-a*.94),l["forearm"+S].rotation.z=yu(.21+i*.13,-.35,L)-.18*u}return p*.71}function Z1(n,t,e,i,s,r,o){if(n==="brute"||n==="rex"){let a=n==="brute",l=s*s;t.spine.rotation.y+=a?-.23+.49*l:0,t.spine.rotation.z+=.09-.18*l;for(let c of[-1,1]){let h=a&&c===-1;t["shoulder"+c].rotation.z=(h?.22:-.5+.99*l)+i*c*e*(h?.065:.19)-o*.87,t["forearm"+c].rotation.z=h?.03:.24-.5*l}}if(n==="howl"||n==="spit"){let a=n==="howl"?.5+.5*Math.sin(r*3.6):s;t.spine.rotation.z+=.22*a,t.head.rotation.z+=.43*a;for(let l of[-1,1])t["shoulder"+l].rotation.x-=l*(.46+.19*a),t["shoulder"+l].rotation.z-=.68-.36*a,n==="howl"&&l===1&&(t.shoulder1.rotation.x=-.22,t.shoulder1.rotation.z=-.28+.1*a+.6*s,t.forearm1.rotation.z=.14+.14*a-.49*s)}}var B0=new WeakMap,ms=(n,t,e)=>kr.smoothstep(n,t,e),Jr=(...n)=>new D(...n);function J1(n,t){n.updateMatrixWorld(!0);let e=[["pelvis",-1,Jr(0,.6,0)],["spine",0,Jr(.01,.687,0)],["head",1,Jr(t?.147:.073,1.095,0)]];for(let l of[-1,1]){let c=n.getObjectByName("leg"+l).position,h=n.getObjectByName("arm"+l).position,d=e.length;e.push(["thigh"+l,0,c],["shin"+l,d,Jr(.056,.32,c.z+l*.023)],["foot"+l,d+1,Jr(-.018,.12,c.z+l*.04)],["shoulder"+l,1,h],["forearm"+l,d+3,Jr(h.x+(t?.16:.084),h.y-(t?.261:.235),h.z+l*.07)])}let i=!!n.getObjectByName("mask");i&&e.push(["ponytail",2,Jr(.001,1.35,0)]);let s=l=>l<=.605?l*1.219:.737495+(l-.605)*.922;for(let l of e){let c=l[2].clone();c.y=s(c.y),c.z*=.855,i&&(c.z*=/thigh|shin|foot/.test(l[0])?.94:.9),l[2]=c}let r=[[],[]],o=[];n.traverse(l=>{if(!l.isMesh)return;let c=l.parent.name,h=c.startsWith("leg"),d=c.startsWith("arm"),f=c.endsWith("-1")?3:8,u=l.material.isMeshBasicMaterial?1:0,p=l.geometry.clone().applyMatrix4(l.matrixWorld),g=p.attributes.position,x=new Uint16Array(g.count*4),m=new Float32Array(g.count*4);for(let y=0;y<g.count;y++){let S=g.getX(y),M=g.getY(y),b=g.getZ(y),w=0,_=1,v=ms(M,.62,.76);if(h){let O=M<.212;w=f+Number(O),_=w+1,v=1-ms(M,O?.075:.26,O?.164:.385)}else d?(w=f+3,_=w+1,v=t?ms(S,.202,.315):ms(S,.039,.137)*(1-ms(M,.84,.915))):c==="mane"?(w=1,_=2,v=1):c==="mask"?(w=1,_=2,v=ms(M,1.018,1.112)):M>1.07&&Math.abs(b)<.2&&S>-.06&&S<.406&&(w=1,_=2,v=ms(M,1.07,1.154));i&&c==="mask"&&S<0&&M>1.11&&(w=2,_=13,v=ms(-S,.015,.22));let C=i?h?.94:d?.9:c==="mask"?1:.91:1;g.setXYZ(y,S,s(M),b*.855*C);let T=p.attributes.normal,E=T.getY(y)/(M<=.605?1.219:.922),I=T.getZ(y)/(.855*C),L=T.getX(y),U=Math.hypot(L,E,I)||1;T.setXYZ(y,L/U,E/U,I/U),x[y*4]=w,x[y*4+1]=_,m[y*4]=1-v,m[y*4+1]=v}p.setAttribute("skinIndex",new $s(x,4)),p.setAttribute("skinWeight",new jt(m,4)),r[u].push(p),o[u]=l.material});let a={joints:e,layers:r.map((l,c)=>l.length?{geo:uu(l),mat:o[c]}:null).filter(Boolean)};return B0.set(n,a),a}function k0(n,t){n.getObjectByName("arm1")&&!B0.has(n)&&J1(n,t)}function vu(n,t){let{joints:e,layers:i}=B0.get(n)||J1(n,t),s=new pn,r=[],o={};for(let[l,c,h]of e){let d=new Ao;d.name=l,d.position.copy(h),c!==-1&&d.position.sub(e[c][2]),(r[c]||s).add(d),r.push(d),o[l]=d}s.updateMatrixWorld(!0);let a=new Pa(r);for(let l of i){let c=new Ia(l.geo,l.mat);c.bind(a,new le),c.castShadow=c.receiveShadow=!l.mat.isMeshBasicMaterial,c.frustumCulled=!1,s.add(c)}return s.rig={bones:o,skeleton:a,infected:t,cycle:0,blend:0},s}function Bl(n,t,e,i,s,r=0){let o=n.rig,a=o.bones,l=o.infected,c=t.type?.slice(1),d=(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(c==="runner"?20.6:c==="brute"||c==="rex"?8.15:l?12.7:11.9);o.blend+=((t.walk?1:0)-o.blend)*(1-Math.exp(-s*16));let f=o.blend*(1-r),u=Math.sin(e*3.15+t.id);o.cycle+=s*d;let p=o.cycle+t.id*.79,g=Math.sin(p),x=Math.cos(p),m=1-ms(i-(t.fired??-10),0,l?.45:.19),y=1-ms(i-t.lastHit,0,.24);a.pelvis.position.set(-m*(l?-.072:.048),.735+.006*u-f*(.016+.034*x*x),0),a.pelvis.rotation.set(.025*f*x,.11*f*g,0),a.spine.rotation.set((l?.13:.035)*Math.sin(p*.5)*f+.04*y,-g*f*.178+(l?.22:.03)*m,(l?-.135:-.021)-(l?.23:.12)*f+m*(l?-.26:.078)+.19*y+u*.018),a.head.rotation.set(l?.09*Math.cos(t.id):0,-.066*g*f+.09*u,.1*f+(l?.038:0)-.06*y);for(let S of[-1,1]){let M=S*g*f,b=Math.max(0,x*S)*f,w=.08+b*(l?.91:.78)+r*.43;a["thigh"+S].rotation.z=.048+M*(l?.68:.57)+.43*w+S*.041*(l?1:0),a["shin"+S].rotation.z=-w,a["foot"+S].rotation.z=.48*w-.52*M-.18*b,a["shoulder"+S].rotation.set(S*(.07*y+.38*r),-.12*M,l?-.26-.43*M+.21*Math.sin(e*3+t.id+S)+m*.58-r*.86:-.035*M+.039*m-r*.81),a["forearm"+S].rotation.z=l?.09+.34*M-.22*m:.036*M}if(l&&Z1(c,a,g,f,m,e,r),c==="howl"&&t.screamed!=null){let S=Math.sin(Math.PI*se((i-t.screamed)/.76,0,1))*(1-r);a.head.rotation.z+=.37*S,a.spine.rotation.z+=.29*S,a.shoulder1.rotation.z+=.61*S,a["shoulder-1"].rotation.z+=.75*S}n.position.y=c==="runner"?Y1(o,t,i,f,u,y,m,r)*(1-r):0,n.rotation.z=r*1.48,n.position.x=-r*.29}function $1(n,t){return se((n-t)/.46,0,1)**1.45}function K1(n,t,e){let i=n.attributes.position,s=0;for(let r=0;r<i.count;r++){let o=i.getY(r);o>.27&&(s=Math.max(s,(.79*i.getX(r)+.91*i.getZ(r))/t+.79*o))}return e===2?Math.min(1.437,s*.583):Math.min(1.99,s*.812)}function j1(n,t,e,i,s){let r=n.userData.segments||[n.attributes.position.count],{position:o,normal:a,color:l,uv:c}=n.attributes,h=[],d=[],f=[],u=[],p=1/t,g=new D(.79*p,.79,.91*p).normalize(),x=0,m=ze(8182);function y(T){let E=o.getX(T),I=o.getY(T),L=o.getZ(T),U=e+.225*(x-.5)-(.79*E+.91*L)*p-.79*I,O=v?1:U;return[E,I,L,a.getX(T),a.getY(T),a.getZ(T),l.getX(T),l.getY(T),l.getZ(T),c.getX(T),c.getY(T),O]}function S(T,E){let I=T[11]/(T[11]-E[11]),L=T.map((O,z)=>O+(E[z]-O)*I),U=.017+.035*Math.sin(17*L[0]+21*L[2])+.026*Math.sin(33*L[1]+13*L[0]);return L[0]-=U*g.x,L[1]-=U*g.y,L[2]-=U*g.z,L[11]=0,L}function M(T,E=!1){let[I,L,U,O,z,k,Y,H,$,nt,st,Ot]=T;if(h.push(I,L,U),E){d.push(...b);let Z=(.009+.029*x)*(T[3]||.6);f.push(Z*1.36,Z,Z*.819),u.push(.126+.074*Math.sin(1.62*I+U+x*7),.7+.12*Math.cos(L*3-U))}else{let dt=1-se(1-Ot*1.54,0,1)*(.78+.17*Math.sin(16*I+9*L+14*U));f.push(Y*dt,H*dt**1.22,$*dt**1.45),d.push(O,z,k),u.push(nt,st)}}let b;function w(T,E,I){let L=new D().fromArray(T),U=new D().fromArray(E),O=new D().fromArray(I),z=U.sub(L).cross(O.sub(L)).normalize();z.dot(g)<0&&z.negate(),b=z.addScaledVector(g,.13).normalize().toArray(),M(T,!0),M(E,!0),M(I,!0)}let _=0,v=!1;for(let T of r){x=m(),v=!0;for(let I=_;I<T;I++)if(o.getY(I)>.264){v=!1;break}let E=[];for(let I=_;I<T;I+=3){let L=[y(I),y(I+1),y(I+2)];if(L.every(k=>k[11]>=0)){M(L[0]),M(L[1]),M(L[2]);continue}if(L.every(k=>k[11]<0))continue;let U=[],O,z;for(let k=0;k<3;k++){let Y=L[k],H=L[(k+1)%3];Y[11]>=0?(U.push(Y),H[11]<0&&U.push(z=S(Y,H))):H[11]>=0&&U.push(O=S(Y,H))}O&&z&&E.push([O,z]);for(let k=1;k<U.length-1;k++)M(U[0]),M(U[k]),M(U[k+1])}if(E.length&&!i){let I=[0,0,0];for(let[z]of E)for(let k=0;k<3;k++)I[k]+=z[k]/E.length;I[1]>.42&&s.push(E[0][0]);let L=Math.min(.48,Math.max(...E.map(([z])=>Math.hypot(z[0]-I[0],z[1]-I[1],z[2]-I[2])))),U=(z,k,Y,H)=>{let $=[0,0,0,H],nt=L*Y;return $[0]=I[0]+k*(z[0]-I[0])-nt*g.x,$[1]=I[1]+k*(z[1]-I[1])-nt*g.y,$[2]=I[2]+k*(z[2]-I[2])-nt*g.z,$},O=U(I,0,.724,.081);for(let[z,k]of E){let Y=U(z,.83,.13,.74),H=U(k,.83,.13,.71),$=U(z,1,0,1.32),nt=U(k,1,0,1.27);w(O,Y,H),w(Y,$,nt),w(nt,H,Y)}}_=T}let C=new ke;for(let[T,E,I]of[["position",h,3],["normal",d,3],["uv",u,2],["color",f,3]])C.setAttribute(T,new jt(E,I));return C}function Q1(n,t,e,{rod:i,box:s,ball:r}){let o=ze(82+n.slot),a=new D(.79/n.rad,.79,.91/n.rad).normalize();for(let l=0;l<e.length;l+=Math.max(1,Math.floor(e.length/38))){let[c,h,d]=e[l];if(c<-.1&&d<-.1)continue;let f=(u,p=0)=>[c+u*a.x+.91*p,h+u*a.y,d+u*a.z-.79*p];if(n.side===2)i(f(-.12),f(.14,.1),.057,8856858,.01,3),l%4===0&&r(...f(.124,.096),.065,.074,.063,16599308,-2);else{let u=o(),p=o(),g=o();s(...f(-.039),.072+u*.179,.059+.071*p,.053+.1*g,l%2?3354411:4471601,1,[p,g,-u]),u>.51&&(i(f(-.181),f(.119),.021,4862242,.018,1),i(f(.119),f(.157,p*.188),.017,5520433,.011,1)),l%5===0&&i(f(-.019,-.018),f(.072,.022),.016,n.side===1?7720959:16740387,.009,-2)}}}var z0=new WeakMap,kl=n=>n.build||n.sleep?0:n.hp<=.33*n.max?2:n.hp<=.68*n.max?1:0;function ta(n,t,e){if(!e)return n;z0.has(n)||z0.set(n,[]);let i=z0.get(n);if(i[e])return i[e];let s=n.clone(),r=t.rad,o=K1(s.children.find(c=>c.isMesh).geometry,r,e),a=[];s.traverse(c=>{c.name==="radar"&&e===2&&(c.rotation.x=.86,c.position.y*=.61),c.name==="rotor"&&e===2&&(c.visible=!1),!(!c.isMesh||c.parent!==s)&&(c.geometry=j1(c.geometry,r,o,c.material.isMeshBasicMaterial,a),c.geometry.attributes.position.count||(c.visible=!1))});let l=tn("wound"+t.id+e,({rod:c,box:h,ball:d})=>{Q1(t,e,a,{rod:c,box:h,ball:d});let f=ze(334+t.slot*77+e);for(let u=0;u<e*11;u++){let p=(.06+.89*f())*r,g=(.72+.29*f())*r,x=.32+f()*.74;t.side===2?(c([p,x,g],[p+.22,x*.65,g+.24],.084,10238253,.018,3),d(p,x,g,.12,.12,.12,16731926,-2)):(h(p,.18,g,.25+f()*.3,.15+.22*f(),.14+f()*.37,u%2?4731430:2369066,1,[f(),f(),f()]),c([p,.21,g],[p+.22*f(),x,g+.12],.024,3286561),u%3===0&&c([p,.23,g],[p-.11,.25,g+.17],.022,t.side===1?7722751:16742187,.009,-2))}});return s.add(l.clone()),i[e]=s,s}function tg(n){let e=new ki(new $n,new Pn({roughness:.88,metalness:.32}),768),i=new Ke,s=new Qt;return e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,n.add(e),r=>{let o=0;for(let a=r.scars.length-1;a>=0&&o<768;a--){let l=r.scars[a],c=r.clock-l.t;if(r.known[qe(l)]!==2||c>24)continue;let h=l.r,d=ze(37+Math.round(l.x*40+l.y*130)),f=Math.min(1,(24-c)/4);for(let u=0;u<(h>1?32:12)&&o<768;u++){let p=d()*6.283,g=.44+d()*.76,x=Math.min(1,c/g),m=h*(.32+d()*.92)*x,y=(1-x)*h*(.74+x*3.8),S=h*(.04+d()*.092)*f;i.position.set(l.x+Math.cos(p)*m,S*.53+y,l.y+Math.sin(p)*m),i.scale.set(S*(.9+d()*2.6),S,S*(.42+d())),i.rotation.set(p+x*7,d()*3+x*6,p*.46+x*4),i.updateMatrix(),e.setMatrixAt(o,i.matrix),e.setColorAt(o++,s.setHex(u%3===0?7886663:u%4?3749432:7634045))}}e.count=o,e.visible=o>0,o&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}function eg(n){let t=new mn({transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`varying vec2 v;varying vec3 ink;
 void main(){
  ink=instanceColor;
  v=uv*2.-1.;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec2 v;varying vec3 ink;
 void main(){
   float r=length(v);
   float width=clamp(fwidth(r),.002,.18);
   float line=1.-smoothstep(width*.45,width*1.5,abs(r-.83));
   float cap=1.-smoothstep(.054,.082,min(abs(v.x),abs(v.y)));
   float ticks=cap*(1.-smoothstep(.022,.022+width,abs(r-.935)));
   float glow=1.-smoothstep(.0,.083+width,abs(r-.83));
   float opacity=clamp(line+.79*ticks+.21*glow,0.,1.);
   if(opacity<.01)discard;
   gl_FragColor=vec4(ink,opacity*(ink.g>.38?1.:.76));
   #include <colorspace_fragment>
 }`}),e=new ki(new ln(1,1),t,384);e.instanceMatrix.setUsage(Zf),e.frustumCulled=!1,e.renderOrder=2,n.add(e);let i=new Ke,s=new Qt;return i.rotation.x=-Math.PI/2,(r,o)=>{let a=0,l=new Set(o.ids);for(let{unit:c}of r.values()){if(!c||c.hp<=0||a===384)continue;let h=xt(c);if(!l.has(c.id)&&!c.sleep&&!(c.team&&(h.side!==2||h.house))&&!(c.rage>0&&h.body!=="inf"))continue;let d=2*(h.rad+.11)/.83;i.position.set(c.x,.057,c.y),i.scale.setScalar(d),i.updateMatrix(),e.setMatrixAt(a,i.matrix),e.setColorAt(a,s.setHex(c.rage>0?16730391:c.team?16736852:7667660)),a++}e.count=a,e.visible=a>0,a&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var G0=new WeakMap;function ng(n){if(!G0.has(n)){let t=new Vn().setFromObject(n);G0.set(n,Math.max(.1,t.max.y))}return G0.get(n)}function zS(n,t,e){let i=se(1-t/(n.key==="hq"?2.85:n.time),0,1);return e*(.044+.956*i)}function ig(n,t){let e=n.clone(),i={tint:{value:new Qt},seconds:{value:0},front:{value:-1},bio:{value:Number(At[t.side].swarm||!1)}},s=new mn({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 world;varying vec3 n;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec3 world;varying vec3 n;
  uniform vec3 tint;uniform float seconds,front,bio;
  void main(){
    float y=world.y;
    if(y<front)discard;
    float rim=pow(1.-abs(normalize(n).z),2.);
    float vein=sin(world.x*8.+sin(world.z*5.)+seconds*1.9)*cos(world.z*10.+y*8.-seconds);
    float line=fract(y*5.-seconds*.85+bio*vein*.52);
    float pulse=1.-smoothstep(.04,.19,y-front);
    float wave=front<0.?smoothstep(.78,1.,fract(y*.24-seconds*.46)):.0;
    float brightness=.27+.6*rim+smoothstep(.85,.97,line)*.27+pulse*1.6+wave*.33;
    float alpha=front<0.?.24:.082;
    gl_FragColor=vec4(tint*brightness+vec3(.47,.36,.18)*pulse,clamp(alpha+rim*.31+.69*pulse+.25*wave,0.,1.));
    #include <colorspace_fragment>
  }`});return e.traverse(r=>{r.isMesh&&(r.material=s,r.castShadow=r.receiveShadow=!1,r.renderOrder=4)}),{mesh:e,mat:s,uniforms:i}}function sg(n,t,e,i){let s=ig(n,e),r=new ii(new D(0,-1,0),0),o=new Map,a=new Map,l=ng(n);return i.add(s.mesh),t.traverse(c=>{if(!c.isMesh)return;let h=c.material;if(a.set(c,h),!o.has(h)){let d=h.clone();d.onBeforeCompile=h.onBeforeCompile,d.clippingPlanes=[r],d.clipShadows=!0,o.set(h,d)}c.material=o.get(h)}),s.uniforms.tint.value.setHex(At[e.side].color),{update(c,h){let d=zS(e,c,l);r.constant=d,s.uniforms.seconds.value=h,s.uniforms.front.value=d,s.mesh.rotation.copy(t.rotation),s.mesh.scale.copy(t.scale);for(let f of s.mesh.children)f.name==="radar"&&(f.rotation.y=h*.86)},dispose(){i.remove(s.mesh),s.mat.dispose();for(let[c,h]of a)c.material=h;for(let c of o.values())c.dispose()}}}var gs;function rg(n,t,e,i){let s=e.plan,r=e.cursor;if(gs&&(!s||gs.d!==s||!r)&&(n.remove(gs.mesh),gs.mat.dispose(),gs=null),!s||!r)return;if(!gs){let c=Ns(s);gs={...ig(c,s),d:s,height:ng(c)},n.add(gs.mesh)}let{mesh:o,uniforms:a}=gs;o.rotation.y=-.33,o.position.set(r.x,.025,r.y),a.seconds.value=i;let l=Xi(t,0,s,r);return a.tint.value.setHex(l?16721173:2490326),gs.height}var og=[];function ag(){let n=ze(41367),t=96;for(let e=0;e<4;e++){let r=function(a,l){let c=Math.floor(a),h=Math.floor(l),d=a-c,f=l-h;return d=d*d*(3-2*d),f=f*f*(3-2*f),(1-f)*((1-d)*s(c,h)+d*s(c+1,h))+f*((1-d)*s(c,h+1)+d*s(c+1,h+1))},i=new Float32Array(4096).map(()=>n()),s=(a,l)=>i[(a&63)+((l&63)<<6)],o=Array.from({length:3},()=>{let a=document.createElement("canvas");a.width=a.height=t;let l=a.getContext("2d");return{c:a,ctx:l,img:l.createImageData(t,t)}});for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=Math.hypot(l/t-.5,a/t-.5)*2,h=0;for(let g=0;g<5;g++){let x=3.4*2**g/t;h+=r(l*x,a*x)*.54**g}let d=se(1.16-c*1.47+(h-1)*.81,0,1)*se((1-c)*6,0,1),f=24+Math.max(0,74*(h-.51)-a*.31),u=(d*.66+h*.44)*d**.37,p=(l+a*t)*4;o[0].img.data.set([f,f*.948,f*.91,326*d],p),o[1].img.data.set([92+f,84+f,76+f,235*d],p),o[2].img.data.set([112+u*245,6+u**2*291,5+u**4*159,330*d],p)}for(let{c:a,ctx:l,img:c}of o)l.putImageData(c,0,0),og.push(a)}}function Us(n,t,e,i,s,r,o,a){r<=0||o<=0||(n.save(),n.globalAlpha=Math.min(1,o),n.translate(i,s),n.rotate(a),n.drawImage(og[3*(t&3)+e],-r,-r,2*r,2*r),n.restore())}function xr(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function GS(n,t){let e=xr(4096,2816),i=e.getContext("2d"),s=ze(738);i.scale(64,64);for(let o=0;o<64;o+=15)for(let a=0;a<44;a+=10)i.drawImage(t.wild,o,a,15,10);for(let o of[1,15,37,51])for(let a of[2,22,31])i.drawImage(t.paving,o,a,14,9.5);i.globalAlpha=.38;for(let o=0;o<1200;o++){let a=s()*64,l=s()*44,c=s()*1.4+.2,h=i.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,o%4?"#101b23":"#9aaeb0"),h.addColorStop(1,"#1e1c2200"),i.fillStyle=h,i.fillRect(a-c,l-c,c*2,c*2)}i.globalAlpha=1;for(let[o,a,l,c]of xl){let h=Math.hypot(l-o,c-a),d=Math.atan2(c-a,l-o),f=a===30?2.19:1.48;i.save(),i.translate(o,a),i.rotate(d),i.fillStyle="#303438ad",i.fillRect(0,-f-.21,h,2*f+.42);for(let u=0;u<h;u+=8)i.drawImage(t.paving,141,172,960,397,u,-f,8,f*2);i.fillStyle="#1f2935a8",i.fillRect(0,-f,h,f*2);for(let u of[-1,1]){i.fillStyle="#efd69891",i.fillRect(0,u*(f-.19),h,.077);for(let p=0;p<h;p+=1.65)i.fillRect(p,u*.092,.94,.052);for(let p=0;p<8;p++)i.fillStyle="#0a0c1218",i.fillRect(0,u*(s()+.46),h,.062)}for(let u=6;u<h;u+=13)i.fillStyle="#d4cfaf79",i.font="bold .62px monospace",i.fillText("➜",u,.98);i.restore()}i.font="900 1.44px monospace",i.fillStyle="#eadbb381",i.fillText("W–07",11.3,25.7),i.fillText("E–04",49,25.7);for(let o=0;o<3500;o++){let a=s()*64,l=s()*44;i.fillStyle=o%2?"#14121682":"#c5ada252",i.fillRect(a,l,s()*.13,s()*.064)}for(let o of[...lr,...ci,...Gr]){i.save(),i.translate(o.x,o.y),i.scale(o.w||2,o.h||2);let a=i.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,"#11131ac9"),a.addColorStop(1,"#11141500"),i.fillStyle=a,i.fillRect(-1,-1,2,2),i.restore()}for(let o of[10,30,38])for(let a=0;a<18;a++){let l=s()*64,c=o+(s()-.5)*2.4;i.save(),i.translate(l,c),i.rotate(s()*.24-.12),i.fillStyle="#0f141d26";for(let h=0;h<34;h++)for(let d of[-1,1])i.fillRect(.083*h,d*.35,.043,.148);i.restore()}for(let o=0;o<370;o++){let a=s()*64,l=s()*44;if(!cs.tiles[qe({x:a,y:l})]&&l<22)continue;i.save(),i.translate(a,l),i.scale(.2+s()*2,.08+s()*.48);let c=i.createLinearGradient(0,-1,0,1);c.addColorStop(0,"#19233091"),c.addColorStop(.86,"#a4c5d235"),c.addColorStop(1,"#ebf2da67"),i.fillStyle=c,i.beginPath();for(let h=0;h<25;h++){let d=h/24*Math.PI*2;i.lineTo(Math.cos(d)*(.75+s()*.3),Math.sin(d)*(.42+s()*.56))}i.closePath(),i.fill(),i.restore()}for(let o of[8,12,27.58,32.45,39.72])for(let a of[16,48]){i.save(),i.translate(a,o),i.scale(1,1.6);let l=i.createRadialGradient(0,0,.07,0,0,2.1);l.addColorStop(0,"#ffc26e68"),l.addColorStop(1,"#ffab4200"),i.fillStyle=l,i.fillRect(-2.1,-2.1,4.2,4.2),i.restore()}let r=new ri(e);return r.colorSpace=dn,r.anisotropy=8,r}var $r=5595239,Kr=2567218,Fs=15310899;function VS(n){return tn("port"+n,({box:t,rod:e,ring:i,led:s,tube:r,ball:o,pad:a})=>{if(n==="ore"){let l=ze(15);for(let c=0;c<42;c++){let h=c*2.4,d=l()*1.46,f=.17+l()*(.9-d*.52);r(Math.cos(h)*d,f*.45,Math.sin(h)*d,.259,f,c%3?9530682:13802822,.162,6,c%7?1:-2,[l()-.5,h,l()-.5])}}else if(n==="post"||n==="lamp"){let l=n==="post";if(!l){r(0,.36,0,.26,.7,$r,.194,12,1);for(let c=0;c<3;c++)r(0,.34+.14*c,0,.247-c*.014,.076,Fs)}l&&(r(0,.24,0,.7,.48,$r,.51,8,0),i(0,.42,0,.52,.044,Fs));for(let c of[-1,1])e([c*.093,0,0],[0,2.9,0],.071,Kr,.046),t(.32*c,2.89,0,.74,.071,.11,Kr),t(.622*c,2.9,0,.336,.126,.25,$r),s(.62*c,2.83,.076,.244,.104,.15,l?16760900:16772809),l&&t(0,2.1,.18*c,.86,.7,.064,Fs,0)}else if(n==="crane"){for(let l of[-1,1])for(let c of[-1,1])e([l*1.32,0,c*.68],[l*.84,3,c*.58],.112,Fs);t(0,3,0,2.62,.32,1.79,$r,0),a(-.55,3.7,0,1.37,1.41,1.38,Fs),t(-.54,4,.15,1.39,.46,1.13,2178896);for(let l of[-1,1]){e([-.64,3,l*.45],[1.12,5.45,l*.45],.105,Fs),e([1.12,5.45,l*.45],[5.34,4.8,l*.45],.032,Kr),t(2.26,4.7,l*.45,6.71,.173,.14,Fs,0),e([4.86,4.7,l*.45],[4.86,2.31,0],.023,Kr);for(let c=0;c<13;c++)e([-.69+c*.48,4.66,l*.45],[-.45+c*.48,4.15,l*.45],.036,$r);t(2.25,4.16,l*.45,6.64,.062,.056,Fs)}t(4.86,2.31,0,.5,.39,.25,Kr),s(1.12,5.51,0,.16,.13,.2,16730394)}else if(n==="rail"){for(let l=0;l<5;l++)t(.44*l-.88,.33,0,.08,.63,.14,$r);t(0,.56,0,2,.11,.12,Fs,0),t(0,.09,0,2,.18,.28,Kr,1)}else{let l=[10240811,3301751,12032603,7698772][n];t(0,.55,0,2.86,1.1,1.24,l,0);for(let c=-1;c<=1;c+=2){t(c*1.435,.53,0,.08,1.06,1.19,$r,1);for(let h=-1;h<=1;h+=2)t(c*1.482,.56,h*.27,.055,.97,.041,12238260);for(let h=-8;h<=8;h++)t(h*.152,.56,.622*c,.059,.96,.049,l);t(.65,.68,c*.66,.58,.24,.013,14010283,0),t(0,1.104,c*.63,2.95,.055,.042,Kr)}}})}function lg(n){let t=cs,e=n.foliage,i=ze(932),s=new pn,r=[],o=[],a=new Map,l=[],c=[[],[],[],[]],h=GS(t,n),d=h.clone();d.colorSpace=li,d.needsUpdate=!0;let f=new we(new ln(64,44),new Pn({map:h,roughness:.58,bumpMap:d,bumpScale:.095,metalness:.28}));f.rotation.x=-Math.PI/2,f.position.set(64/2,0,44/2),f.receiveShadow=!0,s.add(f);function u(M,b,w,_=0,v=0){let C=VS(M).clone();C.position.set(b,v,w),C.rotation.y=_,s.add(C)}for(let M of ci)u("ore",M.x,M.y);for(let M of Gr)u("post",M.x,M.y);for(let M of lr){let{x:b,y:w,w:_,h:v,i:C}=M;if(C===4||C===5){u("crane",b,w,(b>32?Math.PI:0)+(C===5?b>32?.98:-.98:0));continue}let T=v>_;for(let E=0;E<Math.max(1,Math.floor(Math.max(_,v)/3));E++)for(let I=0;I<Math.floor(Math.min(_,v)/1.21);I++){let L=E*3-(Math.max(_,v)>=6?1.5:0),U=I*1.3-(Math.min(_,v)>=2.43?.65:0);for(let O=0;O<1+(C+E+I)%2;O++)u((C+I+E+O)%4,b+(T?U:L),w+(T?L:U),T?1.57:0,O*1.13)}}for(let M of[29,35]){for(let b=1;b<44;b+=2)b>=8&&b<12||b>=27&&b<=33||u("rail",M,b,Math.PI/2);for(let b of[8,12,27,33]){u("lamp",M,b);for(let w=0;w<3&&M===29;w++)u("rail",M+1+w*2,b)}}for(let M of[16,48])for(let b of[8,12,27.58,32.45,39.72])u("lamp",M,b);for(let M=0;M<cs.tiles.length;M++){let b=Ho(M);cs.tiles[M]===2&&o.push(b),(b.x<1||b.x>63||b.y<1||b.y>43)&&cs.tiles[M]===3&&i()<.61&&c[0].push([b.x,b.y,2+i()*3])}for(let M=0;M<850;M++){let b=i()*64,w=i()*44,_=cs.tiles[qe({x:b,y:w})];!_&&(w<22||w>31||b<2||b>62||i()<.055)&&c[i()<.6?1:3].push([b,w,.39+i()**2*1.5]),!_&&w<21&&i()<.23&&c[0].push([b,w,2+i()*2]),_===1&&i()<.09&&c[3].push([b,w,.35+i()*.44])}let p=xr(1240,1240),g=p.getContext("2d");g.drawImage(e,0,0,1240,1240);let x=g.getImageData(0,0,1240,1240),m=x.data;for(let M=0;M<m.length;M+=4){let b=Math.min(m[M],m[M+2])-m[M+1];b>21&&(m[M+3]=Math.max(0,255-(b-21)*6),m[M]=Math.min(m[M],m[M+1]+22),m[M+2]=Math.min(m[M+2],m[M+1]+6))}g.putImageData(x,0,0);for(let[M,b]of c.entries()){let w=xr(600,600);w.getContext("2d").drawImage(p,M%2*620+10,Math.floor(M/2)*620+10,600,600,0,0,600,600);let _=new ri(w);_.colorSpace=dn,_.anisotropy=4;let v=new ln(1,1);v.rotateX(-.74);let C=new vi({map:_,side:Mi,alphaTest:.48,color:M===0?11189157:M===1?9734260:12434355});l.push(_,v,C),y(v,C,b.map(([T,E,I],L)=>new le().makeScale((L%2?-1:1)*I,I,I).setPosition(T,I*.34,E-.15*I)))}function y(M,b,w,_=!0){let v=new ki(M,b,w.length);w.forEach((C,T)=>v.setMatrixAt(T,C)),_&&r.push([v,w]),v.receiveShadow=!0,v.castShadow=_,s.add(v)}for(let[M,b]of a)y(M.geometry,M.material,b);let S;if(o.length){let M=xr(64,44),b=M.getContext("2d");for(let v=0;v<t.tiles.length;v++)t.tiles[v]===2&&(b.fillStyle="#fff",b.fillRect(v%64,Math.floor(v/64),1,1));let w=new ri(M);w.generateMipmaps=!1,w.minFilter=Mn,l.push(w),S=new mn({uniforms:{time:{value:0},alpha:{value:w}},vertexShader:"varying vec3 v;void main(){vec4 p=instanceMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 v;uniform float time;uniform sampler2D alpha;
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(dot(i,vec2(31.2,75.4))+vec4(0.,31.2,75.4,106.6))*43758.45);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
 void main(){
 vec2 uv=vec2(v.x/64.,1.-v.z/44.);
 float a0=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a0+=texture2D(alpha,uv+vec2(float(i)*.005,float(j)*.006)).a;
 float edge=a0/9.+noise(v.xz*5.)*.08+noise(v.xz*2.+time*.15)*.07;
 if(edge<.44)discard;
 vec2 p=v.xz*vec2(2.,8.);float a=noise(p+time*.52)*.6+noise(2.5*p-time)*.24+noise(p*.22+time*.2)*.36;
 vec3 col=mix(vec3(.014,.062,.077),vec3(.075,.235,.28),a)+smoothstep(.86,1.06,a)*.34;col+=vec3(.21,.28,.24)*(1.-smoothstep(.42,.88,edge));gl_FragColor=vec4(col,smoothstep(.44,.68,edge)*.99);
 #include <colorspace_fragment>
 }`,transparent:!0});let _=new ln(1.005,1.005);_.rotateX(-Math.PI/2),y(_,S,o.map(v=>new le().makeTranslation(v.x,.034,v.y)),!1)}return{g:s,sea:S,land:f,clearSites(M){for(let[b,w]of r){let _=0;for(let v of w){let C=v.elements[12],T=v.elements[14];M.some(E=>Math.abs(E.x-C)<E.r&&Math.abs(E.y-T)<E.r)||b.setMatrixAt(_++,v)}b.count=_,b.instanceMatrix.needsUpdate=!0,b.boundingSphere=null}},dispose(){for(let M of s.children)M.isInstancedMesh&&M.dispose();l.forEach(M=>M.dispose()),f.material.map.dispose(),f.material.dispose(),f.geometry.dispose(),S&&(s.children.at(-1).geometry.dispose(),S.dispose())}}}var cg=.727,Wn=Math.sin(cg),Mu=Math.cos(cg);function hg(n,t,e){let i=Math.max(t/64,e/(44*Wn),Math.min(t/(t<600?13:21),e/13)*n.z),s=t/(2*i),r=e/(2*Wn*i),o=.345*se((n.z-.48)*2.25,0,1),a=Math.cos(o),l=Math.sin(o),c=s*a+r*l,h=r*a+s*l;Object.assign(n,{w:t,h:e,dx:s,dy:r,u:i,a,b:l,extentX:c,extentY:h}),n.x=se(n.x,s*.88,64-s*.88),n.y=se(n.y,r*.88,44-r*.88)}function ug(n,t,e=0){let i=t.x-n.x,s=t.y-n.y;return it(n.w/2+(i*n.a-s*n.b)*n.u,n.h/2+((i*n.b+s*n.a)*Wn-e*Mu)*n.u)}function fg(n,t){let e=(t.x-n.w/2)/n.u,i=(t.y-n.h/2)/(Wn*n.u);return it(n.x+e*n.a+i*n.b,n.y-e*n.b+i*n.a)}function dg(n){let t=new Gn(1,1,{depthTexture:new zi(1,1),samples:0}),e=new lt,i={image:{value:t.texture},range:{value:t.depthTexture},pixel:{value:new lt},radius:{value:1},strength:{value:1}},s=new Oi,r=new Gi(-1,1,1,-1,0,2),o=new mn({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
 uniform sampler2D image, range;
 uniform vec2 pixel;
 uniform float radius,strength;
 vec3 color(vec2 p){return texture2D(image,p).rgb;}
 float depth(vec2 p){return texture2D(range,p).x*234.;}
 void main(){
 vec3 base=color(coord);
 float z=depth(coord),occlusion=0.;
 vec3 bloom=vec3(0.);
 // Paired taps cancel a constant depth slope on the ground.
 vec2 d=vec2(.766,.643);
 for(int j=0;j<7;j++){
 float r=(.11+.14*float(j));
 vec2 off=d*pixel*radius*r;
 float a=z-depth(coord+off),b=z-depth(coord-off);
 float slope=(a+b)*.5;
 float closeness=max(a,b);
 float occ=smoothstep(.014,.115,slope)*smoothstep(.01,.16,closeness)*(1.-smoothstep(.3,1.68,closeness));
 occlusion+=occ;
 bloom+=max(color(coord+off*.7)-.76,vec3(0.));
 d=mat2(.362,.932,-.932,.362)*d;
 }
 vec3 exposed=base*(1.-min(.61,occlusion*.119)*strength)+bloom*.115;
 float l=dot(exposed,vec3(.2126,.7152,.0722));
 exposed=mix(vec3(l),exposed,1.087);
 exposed*=mix(vec3(.81,.946,1.14),vec3(1.09,1.02,.89),smoothstep(.035,.52,l));
 exposed=exposed/(.8+exposed*.43);
 gl_FragColor=vec4(max(vec3(0.),exposed),1.);
 #include <colorspace_fragment>
 }`}),a=new we(new ln(2,2),o);return a.frustumCulled=!1,s.add(a),(l,c,h,d)=>{if(!d){n.render(l,c);return}n.getDrawingBufferSize(e),(t.width!==e.x||t.height!==e.y)&&t.setSize(e.x,e.y),i.pixel.value.set(1/e.x,1/e.y),i.radius.value=Math.max(3,h.u*n.getPixelRatio()*.38),i.strength.value=d===2?1:.9,n.setRenderTarget(t),n.render(l,c),n.setRenderTarget(null),n.render(s,r)}}var V0=n=>document.querySelector(n),_g,yg,vg,J0=Math.PI,ht={x:17,y:53,z:1,u:30},xs=new Map;var Ai,ea,pi;var Su,H0,Qn,Xn,kn,et,Bn;var HS,q0,W0,Y0;var na=n=>window.bundle?.[n]||"media/"+n,$0=1,pg,Mg,Z0;function K0(n){$0=n,Ai&&(Ai.shadowMap.enabled=n!==0,et.canvas.width=1)}var mg;function j0(){return mg??=(async()=>{let n={};return await Promise.all(["alloy","paving","weave"].map(async t=>{let e=new Image;e.src=na(t+".webp"),await e.decode(),n[t]=e})),X1(n.alloy,n.paving,n.weave),n})().catch(n=>{throw mg=null,n})}async function Sg(){let n=await j0();await Promise.all(["wild","foliage"].map(async a=>{let l=new Image;l.src=na(a+".webp"),await l.decode(),n[a]=l})),Ai=new zo({canvas:V0("#scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"}),Ai.shadowMap.enabled=!0,Ai.localClippingEnabled=!0,Ai.shadowMap.type=Es,ag(),vg=dg(Ai),pi=new Oi,pi.background=new Qt(1383971),ea=new Gi(-1,1,1,-1,1,235),H0=new Dr(14018047,9074523,1.32),Qn=new er(16769453,2.39),Qn.castShadow=!0,Qn.shadow.mapSize.set(2048,2048),Qn.shadow.bias=-23e-5,Qn.shadow.normalBias=.03,Object.assign(Qn.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:1,far:150}),pi.add(H0,Qn,Qn.target),et=V0("#hud").getContext("2d"),Bn=V0("#radar").getContext("2d"),HS=xr(64,44),q0=xr(64,44);let t=new Ko,e=new or(Ai);pi.environment=e.fromScene(t,.08).texture,pi.environmentIntensity=.34,e.dispose(),t.dispose();let i=new er(9292799,1.35);i.position.set(12,5,-6),pi.add(i),Qn.color.setHex(16767658),Qn.intensity=3.3,H0.intensity=1.05,Ai.toneMapping=Fr,Ai.toneMappingExposure=1.04,Su=lg(n),pi.add(Su.g),yg=tg(pi),_g=eg(pi);let s=xr(128,128),r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"#060604ea"),o.addColorStop(.47,"#08070abb"),o.addColorStop(1,"#110c0e00"),r.fillStyle=o,r.fillRect(0,0,128,128),Mg=new Pn({map:new ri(s),transparent:!0,depthWrite:!1}),Z0=new ln(1,1),Z0.rotateX(-J0/2)}function WS(n=Ce[0]){ht.z=1.06,ht.x=n.x+2,ht.y=n.y-1,Gl()}function Gl(){let n=et.canvas,t=Math.min(devicePixelRatio,innerWidth<750?1.5:[1,1.55,2][$0]);Xn=n.clientWidth,kn=n.clientHeight,!(!kn||!Xn)&&((n.width!==Math.round(Xn*t)||n.height!==Math.round(kn*t))&&(Ai.setPixelRatio(t),Ai.setSize(Xn,kn,!1),n.width=Math.round(Xn*t),n.height=Math.round(kn*t),et.setTransform(t,0,0,t,0,0)),hg(ht,Xn,kn))}var $t=(n,t=0)=>ug(ht,n,t),ks=n=>fg(ht,n),bg=(n,t)=>mi(ks(it(Xn/2+n,kn/2+t)));function wu(n,t=it(Xn/2,kn/2)){let e=ks(t);ht.z=se(ht.z*n,.38,3.1),Gl();let i=ks(t);ht.x+=e.x-i.x,ht.y+=e.y-i.y,Gl()}function mi(n){n&&(ht.x=n.x,ht.y=n.y,Gl())}var bu=n=>xt(n).fly?2.35:xt(n).house?xt(n).rad*.59:xt(n).body==="inf"?.58:.53;function wg(n,t){let e=null,i=1/0;for(let s of n.all){if(!hr(n,s))continue;let r=$t(s,bu(s)),o=xt(s),a=Dt(t,r)/(Math.max(14,ht.u*(o.rad+.15))*(o.house?1.1:1));a<=1.12&&a<i&&(i=a,e=s)}return e}function yn(n,t,e,i=1,s=!1){let r=$t(n);et.beginPath(),et.ellipse(r.x,r.y,t*ht.u,t*ht.u*Wn,0,0,7),s?(et.fillStyle=e,et.fill()):(et.lineWidth=i,et.strokeStyle=e,et.stroke())}function vn(n,t,e,i=1){et.strokeStyle=e,et.lineWidth=i,et.beginPath(),et.moveTo(n.x,n.y),et.lineTo(t.x,t.y),et.stroke()}function Ei(n,t,e="#fff"){et.font="bold 12px sans-serif",et.textAlign="center";let i=et.measureText(t).width;et.fillStyle="#0a1015da",et.fillRect(n.x-i/2-5,n.y-13,i+10,19),et.fillStyle=e,et.fillText(t,n.x,n.y)}function XS(n){if(Y0!==n.frame){let e=q0.getContext("2d"),i=e.createImageData(64,44);for(let s=0;s<n.known.length;s++)i.data[4*s]=4,i.data[4*s+1]=13,i.data[4*s+2]=21,i.data[4*s+3]=[179,110,0][n.known[s]];e.putImageData(i,0,0),Y0=n.frame}let t=$t(it(0,0));et.save(),et.translate(t.x,t.y),et.transform(ht.a,ht.b*Wn,-ht.b,ht.a*Wn,0,0),et.drawImage(q0,0,0,64*ht.u,44*ht.u),et.restore()}function Ye(n,t,e,i){if(t<=0)return;let s=et.createRadialGradient(n.x,n.y,0,n.x,n.y,t);s.addColorStop(0,"#fff3d8"),s.addColorStop(.25,e),s.addColorStop(1,e+"00"),et.globalAlpha=i,et.fillStyle=s,et.fillRect(n.x-t,n.y-t,2*t,2*t),et.globalAlpha=1}function zl(n,t,e,i=!1){let s=bi.half,r=i?S0:bi.width,o=[[-s,-r],[s,-r],[s,r],[-s,r]].map(([a,l])=>$t(Vr(n,a,l)));et.beginPath();for(let a of o)et.lineTo(a.x,a.y);if(et.closePath(),et.fillStyle=e,et.fill(),et.strokeStyle=t,et.lineWidth=1.6,et.stroke(),!i)for(let a=-3;a<=3;a++){let l=$t(Vr(n,a,-.64));vn(l,$t(Vr(n,a+.37,.38)),t,1.2)}}function qS(n,t){for(let e of n.lines||[]){if(n.clock>e.end||e.i&&n.known[qe(e)]!==2)continue;let i=n.clock-e.start,s=fi(n,e.from);if(i<0){let o=e.i?"#ff7560":"#ffb34a";if(zl(e,o,"#ff662322"),s){let a=1+i/bi.arm;for(let l=-3;l<=3;l++){let c=Vr(e,l*1.01,0),h=d=>$t(it(s.x+(c.x-s.x)*d,s.y+(c.y-s.y)*d),1.1*(1-d)+Math.sin(d*J0)*2.8);vn(h(Math.max(0,a-.067)),h(a),o,1.9),Ye(h(a),.212*ht.u,o,.95)}}Ei($t(e,.63),e.i?"燃烧弹来袭 · 立即分散":"封锁准备",o);continue}let r=Math.min(1,(e.end-n.clock)*2);for(let o=0;o<31;o++){let a=o*73.37%1,l=(o/30-.5)*6.95,c=.703*Math.sin(o*5.49),h=Vr(e,l,c);if(ar(h.x,h.y))continue;let d=$t(h,.09),f=(i*(1.38+a*.72)+a)%1,u=ht.u*(.68+.21*Math.sin(a*6.28+i*6));Ye(d,u*1.48,"#ff5c0e",r*.31),Us(et,o,0,d.x+f*f*u*.74,d.y-u*(.38+f*1.55),u*(.61+.63*f),r*.39*(1-f),a+f),et.save(),et.globalCompositeOperation="lighter",Us(et,o,2,d.x+f*u*.24,d.y-u*f*.83,u*(.8-f*.52),r*(.9-.65*f),a*3+f*.91),et.restore();let p=$t(h,f*(1.47+a));vn(it(p.x+u*.22*f,p.y),it(p.x+u*.25*f,p.y-.05*ht.u),"#ffc87f",.92)}}}function YS(n,t){qS(n,t),et.save();let e=(i,s,r,o,a)=>{if(!s||Math.abs(ht.x-i.x)>ht.extentX+4||Math.abs(ht.y-i.y)>ht.extentY+7)return;let l=$t(i,o);a&&Ye(l,r*ht.u*(.54+.12*Math.sin(t*15+i.y)),"#ff7112",s*.74);for(let c=0;c<7;c++){let h=(t*.45+c/7+i.x)%1,d=r*ht.u*(.19+h*.58),f=l.x+ht.u*(h*h*1.86+Math.sin(c*4)*.14),u=l.y-h*ht.u*r*2.95;Us(et,c,a?0:1,f,u,d*1.39,s*(1-h)*.88,c*2.63+h),a&&h<.36&&Us(et,c,2,f,u,d*1.59,s*(1-h/.36),c-h*3)}et.globalAlpha=1};for(let i of n.scars||[])n.clock-i.t<13&&n.known[qe(i)]===2&&e(i,1-(n.clock-i.t)/13,i.r,.16,!0);for(let i of n.all){let s=xt(i);if(!(i.build||!hr(n,i)))if((s.house||s.body==="armor")&&kl(i)){let r=kl(i)===2,o=s.house?it(i.x+.32*s.rad,i.y+.71*s.rad):i;e(o,1-i.hp/i.max,s.rad*.76,bu(i),r),r&&s.house&&e(it(i.x-.41*s.rad,i.y-.26*s.rad),.88,.55*s.rad,1.02,!0)}else i.type==="0grid"?e(it(i.x+.77,i.y-.5),.45,.8,2.52,!1):i.walk&&s.body==="armor"&&!s.boat&&s.side===0&&e(it(i.x-Math.cos(i.angle)*.91,i.y-Math.sin(i.angle)*.91),.32,.35,.08,!1)}for(let i of n.fx){if(n.known[qe(i)]!==2&&n.known[qe({x:i.tx,y:i.ty})]!==2)continue;let s=$t(i,i.air?2.5:i.h||.74),r=$t({x:i.tx,y:i.ty},i.up?2.38:.55),o=i.kind,a=(n.clock-i.t)/i.life,l=(i.r||.8)*ht.u;if(o==="claws"){let f=ht.u*(.4+.49*a);if(i.contact){for(let u=-1;u<=1;u++){let p=it(r.x+u*f*.22,r.y);vn(it(p.x-.3*f,p.y+.42*f),it(p.x+.35*f,p.y-.42*f),"#ff693d",2*(1-a)+.4)}Ye(r,f,"#e93216",1-a)}Us(et,1,0,s.x,s.y,f,.53*(1-a),a);continue}if(o==="cry"){let f=i.count>0?"#ff6751":"#ffbb85";for(let u of[a,a-.18,a-.36])u>0&&yn(i,i.r*u,f+Math.max(16,Math.round(216*(1-u))).toString(16),2.2);Ye(s,ht.u*(.5+a),f,.68*(1-a)),Ei(it(s.x,s.y-.7*ht.u-34-18*a),"破冰奔袭 × "+i.count,f);continue}if(o==="money"){Ei(it(s.x,s.y-a*33),i.text,"#ffe481");continue}if(o==="down")continue;if(["spawn","turn"].includes(o)){let f=o==="turn"||o==="down"?"#ff4825":At[i.f]?.hue||"#ffbb48";yn(i,.2+a*1.3,f+"77",2),Ye(s,ht.u*a,f,.49*(1-a)),o==="turn"&&Ei(it(s.x,s.y-a*34),"同化","#ff7e5a");continue}if(["acidBurst","orbBurst","boom","blast","spore","emp"].includes(o)){let f=o==="emp"?"#24cafa":o==="acidBurst"?"#a4db43":o==="orbBurst"?"#ce76ff":"#ff6b12";Ye(s,l*(.25+a)*1.52,f,Math.min(1,1.6-1.6*a)),yn(i,(i.r||.7)*a,f+"b0",1.6);for(let u=0;u<13;u++){let p=a*l*(.77+u%5*.15),g=Math.sin(u*43)*p,x=Math.cos(u*43)*p*Wn-l*a*.6;if(vn(it(s.x+g*.87,s.y+x*.87),it(s.x+g,s.y+x),"#ffde98",1.46),u%3===0){let m=s.x+g*.581,y=s.y+x*.741;Us(et,u,0,m,y,l*(.18+a*.713),Math.sin(Math.PI*a)*.87,u*3+a),(o==="boom"||o==="blast")&&Us(et,u,2,m,y,l*(.19+a*.9),Math.max(0,1.32-a*1.84),u*2.11+a*2)}}continue}let c={laser:"#50e6ff",arc:"#78eaff",ice:"#9bdfff",acid:"#beff43",heal:"#75ff85",drain:"#fa4671",spike:"#c9f75a",rail:"#ffe4d3"}[o]||"#ffaf40",h=f=>it(s.x+(r.x-s.x)*f,s.y+(r.y-s.y)*f-(o==="lob"?Math.sin(J0*f)*ht.u*3.4:0)),d=i.emitter&&xs.get(i.emitter)?.mesh;if(d){for(let f of[-1,1]){let u=i.air?d.localToWorld(new D(.365,-.23,f*.416)):d.getObjectByName("cutter"+f).localToWorld(new D(.892,0,0)),p=$t(it(u.x,u.z),u.y);vn(p,r,c+"65",5),vn(p,r,c,1.4),Ye(p,ht.u*.38,c,1-a)}continue}if(o==="arc"){let f=s;for(let u=1;u<11;u++){let p=h(u/10);p.y+=Math.sin(t*44+u*2)*5,vn(f,p,c,1.7),f=p}}else if(["laser","heal","drain","rail"].includes(o))vn(s,r,c+"65",6),vn(s,r,c,2);else if(o==="fire")for(let f=0;f<6;f++)Ye(h((a+f*.14)%1),ht.u*.72,"#ff6614",.68);else if(o==="bite")Ye(r,16,c,1-a);else{let f=h(a);vn(h(Math.max(0,a-.16)),f,c,2),o!=="bullet"&&Ye(f,9,c,1)}Ye(s,ht.u*.62,c,(1-a)*.78)}for(let i of n.events)i.f!==2&&(yn(i,5,i.i?"#ff6246":"#91ebff",2),Ei($t(i),"打击  "+Math.ceil(i.due-n.clock)+"s"));et.restore()}var Os="#71efc2",Bs="#ff6454",gg=0;function X0(n){n.assembly?.dispose(),pi.remove(n.root),n.mesh.rig?.skeleton.dispose()}function ZS(n,t,e){let i=se(t-gg,0,.08);if(gg=t,pg!==n){for(let o of xs.values())X0(o);xs.clear(),Y0=-1,pg=n,W0=-1}Object.assign(ea,{left:-ht.dx,right:ht.dx,top:ht.dy*Wn,bottom:-ht.dy*Wn}),ea.position.set(ht.x+75*Mu*ht.b,75*Wn,ht.y+75*Mu*ht.a),ea.lookAt(ht.x,0,ht.y),ea.updateProjectionMatrix(),Qn.position.set(ht.x-31,29,ht.y-21),Qn.target.position.set(ht.x,0,ht.y);let s=Math.max(12,ht.extentX+3,ht.extentY+3);Object.assign(Qn.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),Qn.shadow.camera.updateProjectionMatrix(),Su.sea.uniforms.time.value=t,W0!==n.rev&&(W0=n.rev,Su.clearSites(n.all.filter(o=>xt(o).house).map(o=>({...o,r:xt(o).rad+.44}))));let r=new Set;for(let o of n.all){if(!hr(n,o)||Math.abs(o.x-ht.x)>ht.extentX+3||Math.abs(o.y-ht.y)>ht.extentY+5)continue;r.add(o.id);let a=xs.get(o.id),l=xt(o),c=l.key,h=l.side===2,d=o.sleep||c==="hq"&&o.build>2.85,f=l.house?kl(o):0;if(!a||a.start!==d||f!==a.level){a&&X0(a);let M=new pn,b=ta(Ns(l,d,o.id),l,f),w=b.getObjectByName("arm1")?vu(b,h):b.clone(),_=new we(Z0,Mg);M.add(w,_),pi.add(M),_.position.y=.044,_.scale.setScalar(d&&h?2:l.rad*3.42),a={root:M,mesh:w,start:d,level:f,heading:-o.angle},l.house&&o.build&&!d&&(a.assembly=sg(b,w,l,M)),xs.set(o.id,a)}let{root:u,mesh:p}=a;a.unit=o;let g=d&&h?1.36:l.id==="2inf"?.94+o.id%6*.026:{rex:1.9,brute:1.45,bomb:1.18,howl:1.12}[c]||1,x=t*(o.rage>0?19:13)+o.id,m=o.walk?Math.sin(x):0;u.position.set(o.x,0,o.y),p.scale.set(g,g*(h&&l.house?1+.021*Math.sin(t*3+o.id):1),g),p.position.y=l.fly?2.1+.11*Math.sin(3*t):o.walk?.064*Math.abs(m):0;let y=l.house&&!d,S=y?-.33:-o.angle;if(a.heading+=Math.atan2(Math.sin(S-a.heading),Math.cos(S-a.heading))*(1-Math.exp(-i*14)),p.rotation.y=y?S:a.heading,p.rotation.z=h&&(!l.house||d)?-.055-.13*Math.max(0,o.cd)-Math.abs(m)*.088:0,a.assembly&&(o.build?a.assembly.update(o.build,t):(a.assembly.dispose(),a.assembly=null)),p.rig){Bl(p,o,t,n.clock,i);continue}if(l.id==="1mech"){Pl(p,o,t,i,n.clock);continue}if(l.id==="1drone"){cu(p,o,t,i,n.clock);continue}for(let M of p.children){let b=M.name;if(b==="ore"){let w=iu(o);M.visible=w>0,M.scale.y=Math.max(.01,w)}if(b==="radar"&&(M.rotation.y=t*.86),b.startsWith("jack")){let[w,_]=b.slice(4).split(":").map(Number),v=o.sleep?0:se((4-o.build)/.83,0,1);M.rotation.y=w*_*1.54*(1-v*v*(3-2*v)),M.position.y=.676+.24*(1-v),M.position.z=w*(.977+.18*v)}if(b==="turret"){let w=Math.max(0,1-(n.clock-(o.fired??-5))/.25);M.rotation.y=-o.angle-p.rotation.y,M.position.x=(l.house?0:-.043)-w*.145*Math.cos(M.rotation.y),M.position.z=w*.145*Math.sin(M.rotation.y)}b==="rotor"&&(M.rotation.y=t*14),b.startsWith("leg")&&(M.rotation.z=m*(b==="leg1"?1:-1)*.58),b.startsWith("arm")&&(M.rotation.z=(b==="arm1"?-1:1)*m*(h?.37:.095)+(h?.28*Math.sin(x*.45)+o.cd*.36:0))}}for(let[o,a]of xs)if(!r.has(o)){if(a.mesh.rig&&a.unit.hp<=0&&n.known[qe(a.unit)]===2&&(a.fellAt??=n.clock,n.clock-a.fellAt<1.28)){let l=$1(n.clock,a.fellAt);Bl(a.mesh,a.unit,t,n.clock,i,l),a.mesh.position.y-=Math.max(0,n.clock-a.fellAt-.82)*.8;continue}X0(a),xs.delete(o)}e.ghostHeight=rg(pi,n,e,t),yg(n),_g(xs,e),vg(pi,ea,ht,$0)}function JS(n){let t=Bn.canvas.width/64,e=Bn.canvas.height/44;Bn.setTransform(t,0,0,e,0,0);for(let s=0;s<2816;s++){let r=s%64,o=Math.floor(s/64);Bn.fillStyle=["#31423f","#545753","#173c4b","#202b2d","#a3916e"][cs.tiles[s]],Bn.fillRect(r,o,1,1),Bn.fillStyle=["#05101e99","#08111e52","#00000000"][n.known[s]],Bn.fillRect(r,o,1,1)}let i=(s,r,o)=>{Bn.fillStyle=o,Bn.fillRect(s.x-r,s.y-r,2*r,2*r)};for(let s of ci)i(s,1,"#ffbb3c");for(let s of n.posts)i(s,1.1,[Os,Bs][s.owner]||"#eee5c8");for(let s of n.all)(hr(n,s)||rn(s)==="hq")&&i(s,rn(s)==="hq"?1.6:xt(s).house?.91:.54,s.team?Bs:Os);Bn.strokeStyle="white",Bn.lineWidth=.36,Bn.beginPath();for(let s of[it(0,0),it(Xn,0),it(Xn,kn),it(0,kn)]){let r=ks(s);Bn.lineTo(r.x,r.y)}Bn.closePath(),Bn.stroke()}function Q0(n,t,e){Gl(),ZS(n,e,t),et.clearRect(0,0,Xn,kn);for(let o of n.scars){if(n.known[qe(o)]!==2||n.clock-o.t>50)continue;let a=$t(o),l=o.r*ht.u;et.save(),et.globalAlpha=Math.min(.54,(50-(n.clock-o.t))/9),et.translate(a.x,a.y),et.scale(1,Wn);let c=et.createRadialGradient(0,0,0,0,0,l*1.32);c.addColorStop(0,"#161213db"),c.addColorStop(.56,"#191516b9"),c.addColorStop(1,"#110d0b00"),et.fillStyle=c,et.fillRect(-l*1.4,-l*1.4,l*2.8,l*2.8);for(let h=0;h<23;h++)et.rotate(2.39),et.fillStyle=h%2?"#171515b3":"#322722a6",et.fillRect(l*(.18+h%8*.087),0,l*.147,l*.09);et.restore()}let i=et.createRadialGradient(Xn*.45,kn*.44,kn*.12,Xn*.45,kn*.44,Math.max(Xn,kn)*.72);i.addColorStop(0,"#ffedc905"),i.addColorStop(.53,"#0b1c310e"),i.addColorStop(1,"#000818aa"),et.fillStyle=i,et.fillRect(0,0,Xn,kn),XS(n),et.save(),et.globalCompositeOperation="screen";for(let o of[16,48])for(let a of[8,12,27.58,32.45,39.72])if(n.known[qe({x:o,y:a})]===2)for(let l of[-1,1])Ye($t({x:o+l*.622,y:a},2.87),ht.u*.56,"#ffb43c",.62);for(let o of n.all){if(!xs.has(o.id)||!xt(o).house||!Pe(o)||Ge(n,o))continue;let a=xt(o),l=a.rad;if(a.side===0&&(a.key==="camp"||a.key==="plant"||a.key==="hq"||a.key==="tech")){let c=it(o.x-.32*l,o.y+.88*l);Ye($t(c,1.56),ht.u*.58,"#ffb54c",.46),Ye($t(c,.21),ht.u*.81,"#ff912b",.19)}a.side===1&&Ye($t(o,l),ht.u*l,"#43baff",.16)}et.restore(),YS(n,e);for(let o of n.posts){let a=[Os,Bs][o.owner]||"#ffdc8c";yn(o,2.8,a+"9c",2),Ei($t(o,3.18),o.name+(o.meter?" "+Math.round(100*o.meter)+"%":o.owner===-1?" · 争夺":o.owner?" · 敌占":" · 我方"),a)}n.teams[0].side===0&&ht.z>.65&&Ei($t(ci[0],1.43),"琥珀矿","#ffd984");let s=on(n);if(t.plan){let o=[...s.sites.map(a=>[a,6]),...s.list.filter(a=>Pe(a)&&xt(a).house).map(a=>[a,w0(a)])];et.beginPath();for(let[a,l]of o){let c=$t(a),h=ht.u*l;et.moveTo(c.x+h,c.y),et.ellipse(c.x,c.y,h,h*Wn,0,0,Math.PI*2)}et.fillStyle=Os+"0f",et.fill(),et.save();for(let a=0;a<o.length;a++){let[l,c]=o[a],h=!1;et.beginPath();for(let d=0;d<=144;d++){let f=d*Math.PI/72,u=it(l.x+Math.cos(f)*c,l.y+Math.sin(f)*c);if(o.some(([g,x])=>l!==g&&Dt(g,u)<x)){h=!1;continue}let p=$t(u);h?et.lineTo(p.x,p.y):et.moveTo(p.x,p.y),h=!0}et.strokeStyle=Os+"ac",et.lineWidth=1.35,et.stroke()}et.restore()}for(let o of n.all){if(!xs.has(o.id))continue;let a=xt(o),l=a.side===2,c=t.ids.includes(o.id),h=o.team?Bs:Os,d=a.rad;if(o.leap){let p=o.leap,g=se((n.clock-p.t)/un.wind,0,1),x=o.team?"#ff6949":"#ffbd68";et.setLineDash([4,4]),vn($t(o),$t(p),x+"88",1.25),et.setLineDash([]);let m=p.radius??un.radius;yn(p,m,x+"7d",1.1),yn(p,m*(1-g*.77),x,1.65)}if(c){if(o.type==="2howl"&&t.ids.length===1&&(yn(o,qo,Ge(n,o)?"#88888896":"#ff835aba",1.75),!Ge(n,o)))for(let m of s.list)!xt(m).house&&Pe(m)&&Dt(o,m)<=qo&&!Ge(n,m)&&yn(m,xt(m).rad+.09,m.chill>0?"#9fe8ff":"#ff975891",1.6);if(o.type==="1tower"&&Pe(o)){for(let m of s.list)m!==o&&m.type===o.type&&Pe(m)&&Dt(o,m)<=8&&!Ge(n,m)&&vn($t(o,1.6),$t(m,1.6),s.supply-s.load>=18?"#89f3ff":"#ff7a43",2);yn(o,6,"#68ebff96",1.4)}let p=Cs[a.gun];et.setLineDash([5,5]),p&&t.ids.length===1&&!o.sleep&&yn(o,p.reach+d,h+"79");let g=o,x=t.ids.length<=4||t.ids[0]===o.id;for(let m of x?o.rally?[o.rally]:o.cmds:[])vn($t(g),$t(m),h,1.4),yn(m,.28,h),g=m;et.setLineDash([])}let f=$t(o,a.fly?3.24:a.house?d*1.3+1:d*1.4+1.14),u=se(ht.u*d*1.42,17,104);if(o.burning>n.clock){let p=$t(o,.52);Us(et,o.id,2,p.x,p.y,ht.u*.405,.74,e*4)}if(n.clock-o.blocked<.15){let p=$t(o,.98);Ye(p,ht.u*.45,"#ffdc8d",.96)}if(o.sleep){if(!a.side){let p=Math.cos(o.angle),g=Math.sin(o.angle);for(let x of[-1,1]){let m=it(o.x+2*p-x*.609*g,o.y+2*g+x*.609*p);Ye($t(m,.98),ht.u*.28,"#ffd082",.73),Ye($t(it(o.x+1.572*p-x*.38*g,o.y+1.572*g+x*.38*p),1.708),ht.u*.36,"#ffbd65",.52);let y=$t(it(m.x+p*.82,m.y+g*.82),.02);et.save(),et.translate(y.x,y.y),et.scale(1,Wn),et.rotate(o.angle+Math.atan2(ht.b,ht.a)),et.scale(1.94,.66),Ye(it(0,0),ht.u*.96,"#ffc26c",.24),et.restore()}}Ei($t(o,a.side===0?4.21:a.side===2?2.52:3.58),At[a.side].seed,"#ffe4a1");continue}if((c||o.team&&(!l||a.house)||o.build||o.hp<o.max-.01||o.q.length)&&(et.fillStyle="#090f14",et.fillRect(f.x-u/2-1,f.y-1,u+2,6),et.fillStyle=o.build?"#ffe286":h,et.fillRect(f.x-u/2,f.y,u*(o.build?1-o.build/a.time:o.hp/o.max),4),o.shield>0&&(et.fillStyle="#69dcff",et.fillRect(f.x-u/2,f.y-3,u*o.shield/(o.max*.32),2))),(Ge(n,o)||!s.on&&!o.team&&a.power<0)&&Ei(it(f.x,f.y-9),Ge(n,o)?"失能":"缺电",Bs),o.disease>n.clock&&Ei(it(f.x,f.y-7),"感染",Bs),l&&o.team&&!a.house){let p=$t(o,bu(o)+.72);Ye(p,ht.u*.33,"#ff3009",.29)}o.shield>0&&n.clock-o.lastHit<.3&&Ye($t(o,bu(o)),ht.u*(d+.56),"#42cffe",.46),a.house&&a.side===2&&!o.sleep&&Ye($t(o,d),ht.u*d,"#ff3413",.17+.06*Math.sin(e*6))}if(t.plan&&t.cursor){let o=t.cursor,a=t.plan,l=Xi(n,0,a,o),c=l?Bs:Os;yn(o,a.rad,c+"5b",1,!0),yn(o,a.rad,c,2);for(let d of[-1,1])for(let f of[-1,1]){let u=d*(a.rad+.06),p=f*(a.rad+.06),g=$t(it(o.x+u,o.y+p));vn(g,$t(it(o.x+u*.56,o.y+p)),c,2),vn(g,$t(it(o.x+u,o.y+p*.56)),c,2)}let h=$t(o,(t.ghostHeight||a.rad)+.28);if(h.y=Math.max(24,h.y),Ei(h,l||"可放置 · "+a.name,c),a.id==="1tower"){yn(o,8,"#7dd6ff8a",1.3);for(let d of s.list)d.type===a.id&&Pe(d)&&Dt(d,o)<=8&&!Ge(n,d)&&vn($t(o,1.5),$t(d,1.5),"#82edff",2)}}let r=n.teams[0].ambush;if(r&&!t.skill){let o=r.paused?"#ff8a67":"#ffcd6a";et.setLineDash([5,4]),zl(ou(r),o+"ae","#ffbd5814",!0),et.setLineDash([]),zl(r,o,"#ff8c2026"),Ei($t(r,.4),r.paused?"预设暂停":"预设 · 等待敌群",o)}if(t.skill==="line"||t.skill==="standby"){let o=Sl(s,n.clock);for(let a of o)yn(a,bi.range,"#ffb253c0",1.6);if(t.cursor&&o.length){let a=t.cursor,l=o.sort((h,d)=>Dt(a,h)-Dt(a,d))[0],c=Dt(a,l)<=bi.range&&!ar(a.x,a.y);t.skill==="standby"&&c&&(et.setLineDash([6,5]),zl(ou(ru(l,a)),"#ffcf8c","#ffbd581e",!0),et.setLineDash([])),zl(ru(l,a),c?"#ffb253":Bs,c?"#ff991922":"#ff33002c"),vn($t(l,1.2),$t(a),c?"#ffb253":Bs)}}else t.skill&&t.cursor&&yn(t.cursor,5,"#ffbb5c",2);if(t.marker&&e-t.marker.t<.7&&yn(t.marker,.23+(e-t.marker.t)*1.16,Os,2),t.box){let{a:o,b:a}=t.box;et.fillStyle="#65d7cc22",et.fillRect(o.x,o.y,a.x-o.x,a.y-o.y),et.strokeStyle=Os,et.strokeRect(o.x,o.y,a.x-o.x,a.y-o.y)}(n.frame%3===0||t.mapTime===void 0||e-t.mapTime>.14)&&(JS(n),t.mapTime=e)}function Tg(){let{x:n,y:t,z:e}=ht;return{x:n,y:t,z:e}}function Ag(n){let t=n.view;if(t&&[t.x,t.y,t.z].every(Number.isFinite)?(ht.z=se(t.z,.38,3.1),mi(t)):WS(),n.started)for(let e of n.all){let i=xt(e),s=Ns(i,e.sleep||i.key==="hq"&&e.build>2.85,e.id);k0(s,i.side===2),i.house&&ta(s,i,kl(e))}}var xg=0;function Eg(n){let t=++xg;if(!window.requestIdleCallback||navigator.deviceMemory<4)return;let e=n.teams.flatMap(r=>hs[r.side]||[]).filter(r=>r.side<3),i=[];for(let r of e)for(let o=0;o<(r.id==="2inf"?5:1);o++)i.push(()=>k0(Ns(r,!1,o),r.side===2));for(let r of[1,2])for(let o of e)o.house&&i.push(()=>ta(Ns(o),o,r));function s(r){t!==xg||!i.length||n.won!==null||((r.didTimeout||r.timeRemaining()>3)&&!document.hidden&&i.shift()(),requestIdleCallback(s,{timeout:550}))}requestIdleCallback(s,{timeout:550})}var KS=new As(.016,.039,3,10).rotateZ(-Math.PI/2).translate(1.5,0,0),jS=new vi({color:5569279}),Ri,_s,ia,Qe,ti,_r,Tu=0,gi=document.createElement("canvas");gi.tabIndex=0;gi.setAttribute("aria-label","拖动或按左右键旋转模型，滚轮缩放");function QS(){Ri=new zo({canvas:gi,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Ri.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.4),2)),Ri.shadowMap.enabled=!0,Ri.shadowMap.type=Es,Ri.toneMapping=Fr,Ri.toneMappingExposure=1.16,_s=new Oi,ia=new Gi(-1,1,1,-1,.01,40);let n=new or(Ri),t=new Ko;_s.environment=n.fromScene(t,.06).texture,n.dispose(),t.dispose(),_s.environmentIntensity=.49,_s.add(new Dr(13098495,5982528,1.09));for(let[c,h,d,f,u]of[[16768429,2.98,4,6,3],[8702719,4.7,-4,3,-5],[9940419,.73,0,1,4]]){let p=new er(c,h);p.position.set(d,f,u),d===4&&(p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.normalBias=.004,p.shadow.bias=-24e-5,_s.userData.key=p),_s.add(p)}_r=new pn,_s.add(_r),ti=new pn,_s.add(ti);let e=new we(new As(.728,.733,.021,96),new Pn({color:857886,roughness:.91,metalness:.08,envMapIntensity:.16}));e.position.y=-.012,e.receiveShadow=!0,ti.add(e);for(let c of[.58,.707]){let h=new we(new Ja(c-.004,c,96),new vi({transparent:!0,opacity:.62}));h.rotation.x=-Math.PI/2,h.position.y=.001,ti.add(h)}let i=[];for(let c=0;c<72;c++){let h=c*Math.PI/36;for(let d of[.666,c%6?.689:.705])i.push(d*Math.cos(h),.001,d*Math.sin(h))}let s=new ke;s.setAttribute("position",new jt(i,3));let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"#01060cf5"),a.addColorStop(.53,"#03081280"),a.addColorStop(1,"#01040900"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new we(new ln(1,1),new vi({transparent:!0,map:new ri(r),depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.002,ti.add(l),ti.add(new La(s,new Co({color:11977928})))}function Au(){Tu++,Qe&&(Qe.rig?.skeleton.dispose(),_r.remove(Qe),Qe=null),gi.remove()}async function Rg(n,t,e=0,i=!1){Au();let s=Tu;if(await j0(),!n.isConnected||s!==Tu)return;Ri||QS();let r=ta(Ns(t,i),t,i?0:e);if(Qe=r.getObjectByName("arm1")?vu(r,t.side===2):r.clone(),i&&t.id==="0hq")for(let v of Qe.children){if(!v.name.startsWith("jack"))continue;let[C,T]=v.name.slice(4).split(":").map(Number);v.rotation.y=C*T*1.54,v.position.y=.916}_r.add(Qe),_r.rotation.y=t.fly?.22:t.id==="1mech"||t.id==="2runner"?-.11:Qe.rig?.23:.48;let o=new Vn().setFromObject(Qe),a=o.max.y,l=Math.max(o.max.z-o.min.z,o.max.x-o.min.x),c=Math.max(a*1.22,l*.94)*(t.house&&!i?1.12:1),h=_s.userData.key,d=h.shadow.camera,f=c*.93;Object.assign(d,{top:f,bottom:-f,left:-f,right:f,near:.1,far:25}),h.shadow.normalBias=.0028*c,d.updateProjectionMatrix(),ti.children[3].scale.setScalar(Qe.rig?.63:1.12),ti.visible=!t.fly,ti.scale.setScalar(c*.916),ti.position.y=t.fly?-.28*c:Math.min(0,o.min.y);for(let v=1;v<=2;v++)ti.children[v].material.color.setHex(At[t.side].color);n.replaceChildren(gi);let u=t.fly?-.44:t.house&&!i?.49:Qe.rig?.145:.36,p=1,g,x=0,m=!1;gi.onpointerdown=v=>{g={x:v.clientX,y:v.clientY},gi.setPointerCapture(v.pointerId)},gi.onpointermove=v=>{g&&(_r.rotation.y+=(v.clientX-g.x)*.012,u=kr.clamp(u+(v.clientY-g.y)*.006,t.fly?-.51:.044,1.37),g={x:v.clientX,y:v.clientY})},gi.onlostpointercapture=()=>{g=null},gi.onwheel=v=>{v.preventDefault(),p=kr.clamp(p*Math.exp(-v.deltaY*.0018),.75,2.3)},gi.onkeydown=v=>{["ArrowLeft","ArrowRight"].includes(v.key)&&(_r.rotation.y+=v.key==="ArrowRight"?.24:-.24,v.preventDefault(),v.stopPropagation())};let y=n.parentElement.querySelector("[data-cargo]");y&&(y.onclick=()=>{let v=Qe.getObjectByName("ore");v.visible=!v.visible,y.textContent=v.visible?"空载":"满载"});let S=n.parentElement.querySelector("[data-leap],[data-strike]"),M=[];if(t.id==="1drone"||t.id==="1mech")for(let v of[-1,1]){let C=t.fly?Qe:Qe.getObjectByName("cutter"+v),T=new we(KS,jS);T.position.set(t.fly?.365:.892,t.fly?-.23:0,t.fly?.416*v:0),T.scale.setScalar(t.fly?.6:1),C.add(T),M.push(T)}let b=-100;S&&(S.onclick=()=>{b=performance.now()*.001});let w=n.parentElement.querySelector("[data-preview]");w&&(w.onclick=()=>{m=!m,w.textContent=m?"静止":Qe.rig||t.id==="1mech"?"行进":"旋转"});function _(v){if(s!==Tu||!n.isConnected||(requestAnimationFrame(_),document.hidden||v-x<30))return;let C=n.clientWidth,T=n.clientHeight;if(!C||!T)return;let E=x?Math.min(.065,(v-x)/1e3):0;x=v,(gi.width!==Math.floor(C*Ri.getPixelRatio())||gi.height!==Math.floor(T*Ri.getPixelRatio()))&&Ri.setSize(C,T,!1);let I=v*.001,L=I-b,U=t.id==="2runner",O=un.wind+un.flight,z=U&&L<O,k=U&&L<O+.55?Math.sin(Math.PI*L/(O+.55))**2:0,Y=C/T,H=Math.max(c*.521,l*.587/Y)*(1+.36*k)/p;Object.assign(ia,{left:-H*Y,right:H*Y,bottom:-H,top:H}),ia.updateProjectionMatrix();let $=t.fly?0:a*.49+.34*k+Math.max(0,p-1)*a*.173;ia.position.set(Math.cos(.43)*Math.cos(u)*12,$+Math.sin(u)*12,Math.sin(.43)*Math.cos(u)*12),ti.visible=!t.fly||u>.07,ia.lookAt(0,$,0),Qe.rig?Bl(Qe,{id:3,type:t.id,walk:m&&!z,lastHit:-10,leap:z?{t:b}:null,landed:U&&!z?b+O:-10,fired:U?-10:b},I,I,E):t.id==="1mech"?Pl(Qe,{id:3,walk:m,fired:b},I,E,I):(t.id==="1drone"&&cu(Qe,{id:3,fired:b},I,E,I),!g&&m&&(_r.rotation.y+=E*.57));for(let nt of M)nt.visible=I-b<.29;for(let nt of Qe.children)nt.name==="radar"&&(nt.rotation.y+=E*.6),nt.name==="rotor"&&(nt.rotation.y+=E*15);Qe.rig?ti.children[3].material.opacity=1-Math.min(1,Qe.position.y)*.84:ti.children[3].material.opacity=1,Ri.render(_s,ia)}requestAnimationFrame(_)}var _e=n=>document.querySelector(n),t3=n=>[...document.querySelectorAll(n)],te=(n,t,e="")=>'<button data-action="'+n+'" class="'+e+'">'+t+"</button>";function jr(n){try{return JSON.parse(localStorage.getItem("af3."+n))}catch{return null}}function Lu(n,t){try{return t==null?localStorage.removeItem("af3."+n):localStorage.setItem("af3."+n,JSON.stringify(t)),!0}catch{return!1}}function Yl(n){return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}var q=null,vt={},He=0,yr=2,Cg=!1,Wl=!1,Ws=jr("mute")||!1,Ci,sa=jr("quality")??1,Ig=0,Du=0,Eu=0,Pg="",rd=0,to=!0,Lg=-1,ra=1,Ru=-1,nd=0,Vs=new Set,Mr=_e("#hud"),Ii=_e("#modal"),Vl=_e("#radar"),Nu=new Audio(na("harbor.m4a")),Uu=new Audio(na("alarm.m4a"));Nu.loop=!0;Nu.volume=.26;Uu.volume=.47;for(let n of new Set([...At.map(t=>t.atlas),"cover"]))document.body.style.setProperty("--"+n,'url("'+na(n+".webp")+'")');function Zl(){t3('[data-action="mute"]').forEach(n=>n.textContent=Ws?"静音":"声音开"),Ws||!q||Ii.open?(Nu.pause(),Uu.pause()):Nu.play().catch(()=>{})}function od(){Ws||(Uu.currentTime=0,Uu.play().catch(()=>{}))}window.addEventListener("pointerdown",()=>{!Ws&&window.AudioContext&&(Ci??=new AudioContext,Ci.resume().catch(()=>{}))});function aa(n,t=.12,e=.035,i=!1){if(!Ci||Ws)return;let s=Ci.currentTime,r=Ci.createGain(),o=Ci.createOscillator();if(o.type=i?"triangle":"sine",o.frequency.setValueAtTime(n,s),o.frequency.exponentialRampToValueAtTime(n*.32,s+t),r.gain.setValueAtTime(e,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r).connect(Ci.destination),o.start(),o.stop(s+t),i){let a=Ci.createBuffer(1,Math.ceil(Ci.sampleRate*t),Ci.sampleRate),l=a.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=Math.random()*2-1;let c=Ci.createBufferSource(),h=Ci.createBiquadFilter();h.frequency.value=n*5,c.buffer=a,c.connect(h).connect(r),c.start()}}var vr=n=>'<div class="pic" style="background-image:var(--'+At[n.side].atlas+");background-position:"+n.slot%4*100/3+"% "+Math.floor(n.slot/4)*50+'%"></div>';function ad(n){let t=Cs[n.gun];return vr(n)+"<h3>"+n.name+"　<small>"+n.cost+" "+At[n.side].resource+" / "+n.time+" 秒</small></h3><p>"+n.tip+"</p><small>耐久 "+n.hp+(n.power?"　电力 "+(n.power>0?"+":"")+n.power:"")+(n.count>1?"　每批 "+n.count+" 人":"")+"</small><p>"+(t?t.name+" · "+t.damage+" 伤害 / "+t.cd+" 秒 · 射程 "+t.reach+"<br>":"")+(n.id==="2runner"?"飞扑 · "+un.damage+" 基础伤害 · 蓄势 "+un.wind+" 秒 · 冷却 "+un.cooldown+" 秒<br>":"")+"前置　"+(n.needs.map(e=>cr(n.side,e)).join(" ＋ ")||"起始核心")+(q&&He===n.side&&Tl(n,on(q)).length?'<br><span class="alert">尚缺　'+Tl(n,on(q)).join("、")+"</span>":"")+"</p>"}function Dg(n){if(!q||q.won!==null||He!==n.side||!q.started||n.key==="hq")return"";let t=on(q),e=P0(t,n),i=t.have.has(n.key),s=t.team.track===n.key;return'<section class="routePanel"><small>本局条件　'+e.filter(r=>r.done).length+" / "+e.length+'</small><div class="branches">'+e.map(r=>{let o=r.item&&Yo(q,t,r.item),a=(r.done?"✓ ":o?"◷ ":"◇ ")+r.name+(!r.done&&o?" "+o.seconds+"s":"");return r.item?te("info"+r.item.id,a,r.done?"done":""):"<span>"+a+"</span>"}).join("")+"</div>"+(i?"<b>已在战场部署</b>":s?te("unpin","停止追踪"):te("track"+n.id,"追踪"+n.name+"　→","gold"))+"</section>"}function Cu(n){n&&($i([n]),mi(n))}function Ng(){Yn();let n=D0(q);if(n.job)return Cu(fi(q,n.job.unit));if(n.post){mi(n.post),n.post.name&&Ze("选中地面部队，点击"+n.post.name+"金圈并守满 6 秒");return}if(n.skill)return oa("skill");if(n.reason&&n.d)return Iu(He,n.d.id);n.d&&cd(n.d)}function e3(){let n=on(q),t=Rl(q,n);if(!t)return;let e=t.origin?.name,i=t.wait>0&&t.wait<=25?"尸潮预警　"+t.wait+" 秒":"拦截尸潮",s=e?t.origin.name+"已被感染群落占领。":"敌方目前从东岸感染源增援。";ys(i,'<div class="brief"><div class="theater"><canvas width="640" height="440" id="board"></canvas><div><i></i>我军　<i></i>敌军　<i></i>聚集区</div></div><section><small>断潮港　 /　防守方案</small><h3>01　守住桥口</h3><p>'+t.text+"</p>"+te("intercept",t.action,"gold")+"<h3>02　切断兵源</h3><p>"+s+"派地面部队夺取"+t.station.name+"，独守 6 秒。"+(e?"占领后，尚未出现的援兵会中断。":"守住据点，迫使尸群从对岸出发。")+"</p>"+te("outpost","定位"+t.station.name)+te("close","返回战场")+"</section></div>",!0),m1(_e("#board").getContext("2d"),q,t)}function n3(){let n=on(q),t=Rl(q,n);if(Gs(),!t)return;if(!n.on)return Ng();let e=n.list.find(o=>o.type===t.tower?.id&&Pe(o));if(t.line&&e)return Cu(e),oa("standby");if(e&&He===1&&n.supply-n.load>=18)return Cu(e);let i=e?He===1?Nt["1grid"]:Nt["0plant"]:t.tower;if(!i)return mi(Ce[0]);let s=Yo(q,n,i);if(s)return Cu(fi(q,s.unit));let r=fs(q,0,i,n);if(!r)return cd(i);L0(q,i)?Ze("已追踪"+i.name+" · "+r):Ze(r)}function Ug(){let n=q.teams[0],t=Object.entries(n.first||{}).filter(([e])=>Nt[He+e]||e==="post");return t.length?'<details class="timeline"><summary>本局进度　'+t.length+" 项</summary><ol>"+t.map(([e,i])=>"<li><time>"+Yl(i)+"</time>　"+(e==="post"?"首次占站":Nt[He+e].name)+"</li>").join("")+"</ol></details>":""}function i3(n,t,e){let i=At[He],s=vt.plan,r=t.title,o=t.body,a="",l=t.pin?"追踪　"+t.pin.name:"下一步",c=q.teams[1],h=q.started&&At[c.side].swarm&&qr(q)<=25;if(!q.started)l="部署　/　01";else if(s)l="选址　/　"+s.name,r="确认建造位置",o="点战场放置，或用下方推荐位置。红色区域无法施工。",s.id==="1tower"&&(o="8 格内连线可联动。完工后剩余 "+(n.supply-n.load+s.power)+" 电力，放电需要 18。");else if(vt.skill||vt.go||vt.boxMode)l="战术指令",r=vt.skill?vt.skill==="standby"?"预设火带":vt.skill==="line"?"燃烧封锁":i.skill:vt.go?"指定进攻路线":"框选部队",o=vt.skill==="standby"?"在桥口点选火带位置。3 个可见地面敌人进入虚线区后自动开火。":vt.skill==="line"?"点击机枪堡圈内地面。火带垂直于炮塔射击方向。":vt.skill?i.tip:vt.go?"点击战场或小地图，部队沿途交战。":"拖动方框，松开选中。";else if(h&&!t.emergency){let u=Rl(q,n);l="警报　/　"+(u.origin?.name||"东岸"),r="拦截尸潮",o=u.text,a=te("defense","看方案")}else t.action&&(a=te("next",t.action));t.pin&&!e&&!h&&(a+=te("unpin","取消追踪"));let d=t.needs?.filter(u=>u.done&&t.d?.needs.includes(u.key))||[],f=!e&&!h&&d.length>=2&&!t.busy&&!t.reason?'<div class="requisites">'+d.map(u=>"<em>✓ "+u.name+"</em>").join("")+"</div>":"";zs("#guide",'<div class="directive"><div><small>'+l+"</small><b>"+r+"</b></div><div>"+a+"</div></div><span>"+o+"</span>"+f),_e("#guide").classList.toggle("urgent",!!t.emergency||!!h&&!e)}function ld(){_e("#teams").innerHTML=At.map((n,t)=>'<button data-action="side'+t+'" style="--hue:'+n.hue+'" class="faction '+(He===t?"on":"")+'">'+vr(Nt[t+n.portrait])+"<div><b>"+n.name+"</b><br><span>"+n.tag+"</span></div><small>"+n.code+"</small></button>").join(""),yr===He&&(yr=He===2?0:2),_e("#rival").innerHTML=At.map((n,t)=>t===He?"":'<option value="'+t+'" '+(yr===t?"selected":"")+">"+n.name+"</option>").join(""),_e("#resume").hidden=!jr("auto")&&!jr("manual"),Zl()}_e("#rival").onchange=n=>yr=+n.target.value;function ys(n,t,e=!1){Au(),Ii.className=e?"wide":"",Ii.innerHTML="<header><h2>"+n+"</h2>"+te("close","×")+"</header>"+t,Ii.open||Ii.showModal(),Vs.clear(),Zl(),_e("#tip").hidden=!0}function Gs(){Au(),Ii.close(),Zl(),Du=performance.now(),to=!0}var ql=!1;function Xl(n,t=0,e=n==="0hq"||n==="2hq"){let i=Nt[n],s=_e("#detail .showroom"),r=_e("#detail [data-action=preview]");ql=!0,r&&(r.textContent="查看原画"),s.innerHTML='<div class="shelf">模型载入中…</div><div class="tools">'+(i.key==="hq"?te("toggleBase",e?"展开后":"展开前"):"")+(i.miner?"<button data-cargo>空载</button>":"")+(i.house&&!e?te("damaged",t?"修复":"重损"):"")+"<button data-preview>"+(i.id==="1mech"||i.body==="inf"||i.side===2&&(!i.house||e)?"行进":"旋转")+"</button>"+(n==="2runner"?"<button data-leap>扑击</button>":i.id==="1mech"||i.id==="1drone"?"<button data-strike>开火</button>":i.side===2&&!i.house?"<button data-strike>攻击</button>":"")+"<small>拖动查看</small></div>",s.dataset.damage=String(t),s.dataset.initial=String(e),Rg(s.firstElementChild,i,t,e).catch(()=>{s.isConnected&&(s.innerHTML="<p>当前设备无法预览模型。</p>")})}function s3(n){let t=Nt[n],e=hs[t.side],i=e.findIndex(s=>s.id===n);ql=!0,ys(t.name+"　 /　"+At[t.side].name,'<nav class="pairNav">'+te("info"+n,"‹ 返回档案")+"<div>"+te("pair"+e[(i+e.length-1)%e.length].id,"上一项")+"<small>"+String(i+1).padStart(2,"0")+" / "+e.length+"</small>"+te("pair"+e[(i+1)%e.length].id,"下一项")+'</div></nav><section id="detail" class="paired"><div class="pairGrid"><div class="board">'+vr(t)+'<b>原画</b></div><div class="showcase" data-unit="'+n+'"><div class="showroom"></div><b>实机模型</b></div></div>'+ad(t).slice(vr(t).length)+Dg(t)+"</section>",!0),Xl(n)}function Iu(n=He,t=n+"hq",e=!1){ql=!1,ys("作战档案",At.map((i,s)=>te("atlas"+s,i.name,s===n?"on":"")).join("")+"<p>"+At[n].tag+"　 /　"+At[n].skill+" · "+At[n].tip+'</p><div class="catalog"><div class="gallery">'+hs[n].map(i=>te("info"+i.id,vr(i)+"<b>"+i.name+"</b>",i.id===t?"on":"")).join("")+'</div><section id="detail"><div data-unit="'+t+'" class="showcase">'+te("pair"+t,"并排对照","pairOpen")+te("preview","查看实机模型")+'<div class="showroom">'+vr(Nt[t])+"</div></div>"+ad(Nt[t]).slice(vr(Nt[t]).length)+Dg(Nt[t])+"</section></div><p>占领北站或南站需要地面战斗单位驻守 6 秒，可增加收入并扩展建造范围。摧毁对岸核心即胜利。</p>"+te("close",q?"返回战场":"返回部署"),!0),e&&Xl(t)}function Yn(){vt.plan=null,vt.skill=!1,vt.boxMode=!1,vt.go=!1,vt.box=null,vt.cursor=null,to=!0}function $i(n){Yn(),vt.ids=[...new Set(n.map(t=>t.id))],aa(490,.082,.017)}var Ji=()=>vt.ids.map(n=>fi(q,n)).filter(n=>n&&n.hp>0);function Ze(n){Pg=n,rd=performance.now()+2450,to=!0}function Qr(n="auto"){if(!q||q.won!==null)return!1;q.view=Tg();let t=Lu(n,q);return t||Ze("存储不可用，无法保存战局"),t}function Fg(){return["auto","manual"].map(n=>{let t=jr(n);return t?.version===3?te("load"+n,(n==="auto"?"自动":"手动")+" · "+At[t.teams[0].side].name+" "+Yl(t.clock)):""}).join("")}function Hl(){!q||q.won!==null||(Qr(),ys("战局暂停　"+Yl(q.clock),"<p>地面点击为沿途交战，右键强制移动。点敌人集火，点己方设施再点地面设集结点。拖框选兵，拖空白平移可用右键或触控。Shift 追加，Ctrl + 数字编队，数字调用。方向键平移，滚轮缩放，空格定位警报。</p>"+te("close","继续战斗","gold")+te("save","手动存档")+te("atlas","作战档案")+(q.started&&At[yr].swarm?te("defense","尸潮防守"):"")+Ug()+"<p>读取进度</p>"+Fg()+"<p>显示与节奏</p>"+te("grade","画质 · "+["流畅","标准","高"][sa])+te("rate","速度 × "+ra)+te("mute",Ws?"静音":"声音开")+"<hr>"+te("restart","重新开始")+te("menu","返回部署")))}function id(){Lu("auto",null);let n=q.teams[0];ys(q.won?"行动成功":"核心失守","<p>"+At[n.side].name+"　 /　"+Yl(q.clock)+"　击毁 "+n.kills+"　损失 "+n.deaths+"</p><p>"+(At[n.side].summary?.(n)??At[n.side].resource+"收入 "+Math.floor(n.income))+"</p>"+Ug()+te("again","再战一次","gold")+te("menu","返回部署")+te("review","查看战场"))}function Og(){Qr(),q=null,Gs(),_e("#battle").hidden=!0,_e("#menu").hidden=!1,ld()}async function td(n){if(!Wl){Wl=!0,Gs(),_e("#error").textContent="正在装载断潮港…";try{Cg||(await Sg(),K0(sa),Cg=!0),q=n,He=q.teams[0].side,yr=q.teams[1].side,_e("#menu").hidden=!0,_e("#battle").hidden=!1,_e("#error").textContent="",document.body.style.setProperty("--hue",At[He].hue),vt={ids:[],marker:null},Yn(),Ru=-1,nd=q.clock,ra=1,Eu=0,rd=0,Ag(n),$i([hi(q)]),sd(),Q0(q,vt,performance.now()/1e3),Du=performance.now(),Eg(n),Qr(),Zl()}catch(t){console.error(t),Og(),_e("#error").innerHTML='战区加载失败，请确认浏览器支持 WebGL 2。<a href="https://outbreak.mission-july.com/classic/">打开经典版</a>'}finally{Wl=!1}}}function cd(n){let t=fs(q,0,n);if(t)return Ze(t);if(n.house)Yn(),vt.plan=n,vt.cursor=bl(q,0,n),vt.cursor&&(Math.abs(vt.cursor.x-ht.x)>ht.dx-2||Math.abs(vt.cursor.y-ht.y)>ht.dy-2)&&mi(vt.cursor);else{let e=Hr(q,0,n,vt.ids[0]);if(e)return Ze(e);let i=fi(q,q.teams[0].lastFactory);i&&$i([i]),Ze(n.name+" 已加入队列"),aa(810,.15)}to=!0}function Bg(n){if(!vt.plan||!n)return;let t=au(q,0,vt.plan,n);if(t){Ze(t),vt.cursor=n;return}$i([q.all.at(-1)]),aa(178,.28,.09,!0),Ze("施工开始"),_e("#tip").hidden=!0}function oa(n){if(to=!0,n==="mute"){Ws=!Ws,Lu("mute",Ws),Zl();return}if(n==="close"){if(q?.won!=null){Gs();return}Gs();return}if(n.startsWith("side"))return He=+n.slice(4),ld();if(n.startsWith("pair"))return s3(n.slice(4));if(n==="toggleBase")return Xl(_e("#detail .showcase").dataset.unit,0,_e("#detail .showroom").dataset.initial!=="true");if(n==="preview"||n==="damaged"){let e=_e("#detail .showcase").dataset.unit;return n==="damaged"?Xl(e,Number(_e("#detail .showroom").dataset.damage)?0:2,!1):ql?Iu(Nt[e].side,e):Xl(e)}if(n.startsWith("atlas"))return Iu(n.length===5?He:Number(n.slice(5)));if(n.startsWith("info"))return Iu(Nt[n.slice(4)].side,n.slice(4),ql);if(n==="resume")return ys("继续作战",Fg());if(n==="start"&&jr("auto"))return ys("开始新战局？","<p>将覆盖自动存档。手动存档保持不变。</p>"+te("new","确认进入","gold")+te("close","取消"));if(n==="start"||n==="new")return td(b0(He,yr,_e("#level").selectedIndex));if(n.startsWith("load")){let e=jr(n.slice(4));if(e?.version===3)try{return td(d1(e))}catch(i){return ys("无法读档",i.message)}return ys("无法读档","此存档不可用。")}if(!q)return;if(q.won!==null&&!["menu","again","review","pause","home","in","out"].includes(n))return id();let t=Ji()[0];switch(n){case"defense":return e3();case"intercept":return n3();case"outpost":{let e=Rl(q);Gs(),Yn(),e&&(mi(e.station),Ze("地面部队在金圈内独守 6 秒"));return}case"next":return Ng();case"unpin":delete q.teams[0].track,Ii.open&&Gs();return;case"pause":return q.won===null?Hl():id();case"menu":return Og();case"save":{let e=Qr("manual");Hl(),Ii.querySelector("h2").textContent=e?"已保存手动进度":"保存失败";break}case"restart":return ys("确认重新开始？","<p>将替换当前战局和自动存档。</p>"+te("again","重新部署","gold")+te("close","取消"));case"again":return td(b0(He,yr,q.difficulty));case"review":Gs();return;case"grade":return sa=(sa+1)%3,K0(sa),Lu("quality",sa),Hl();case"rate":return ra=ra===1?1.5:ra===1.5?.75:1,Hl();case"deploy":r1(q)&&(aa(126,.47,.16,!0),mi(Ce[0]),Qr());break;case"home":mi(hi(q)||Ce[0]);break;case"all":$i(Wi(q)),vt.ids.length||Ze("暂无作战部队");break;case"box":Yn(),vt.boxMode=!0;break;case"go":if(Ji().some(e=>xt(e).speed)||$i(Wi(q)),!vt.ids.length)return Ze("需要先生产作战单位");Yn(),vt.go=!0;break;case"cry":{let e=E0(q,0,t);e?Ze(e):(od(),Ze("已解除范围内减速 · 奔袭 4 秒"));return}case"hold":case"stop":jn(q,Ji(),n),Ze(n==="stop"?"已停止":"原地驻守");break;case"in":case"out":wu(n==="in"?1.24:.806);break;case"danger":mi(q.danger||q.posts[1]);break;case"cancel":Yn();break;case"auto":{let e=bl(q,0,vt.plan);e?Bg(e):Ze("推荐位置已满，请在战场空地选址");break}case"repair":t&&(t.repair=!t.repair);break;case"sell":t&&(o1(q,t),$i([]));break;case"disarm":delete q.teams[0].ambush,Ze("预设已解除，未消耗燃烧弹");return;case"standby":case"line":if(q.teams[0].lineReady>q.clock)return Ze("燃烧弹尚未补充");if(!on(q).on)return Ze("先恢复电网");Yn(),vt.skill=n;break;case"skill":Yn(),vt.skill=!0;break;default:if(n.startsWith("track")){let e=Nt[n.slice(5)];L0(q,e)&&(Gs(),Yn(),Ze("追踪目标 · "+e.name));return}n.startsWith("buy")&&cd(Nt[n.slice(3)]),n.startsWith("refund")&&t&&T0(q,t,+n.slice(6))}}document.addEventListener("click",n=>{let t=n.target.closest("[data-action]");t&&!Wl&&oa(t.dataset.action)});Ii.addEventListener("cancel",n=>{n.preventDefault(),oa("close")});function zs(n,t){let e=_e(n);e._html!==t&&(e.innerHTML=t,e._html=t)}function sd(){let n=on(q),t=n.team,e=q.teams[1],i=At[He],s=D0(q,n),r=Ji()[0],o=vt.skill||vt.plan||vt.go||vt.boxMode,a=b=>"<b>"+b+"</b>";zs("#metrics",qm(n).map(b=>'<span class="'+(b.alert?"alert":"")+'">'+b.name+" "+a(b.value)+(b.max==null?"":"/"+b.max)+"</span>").join("")+"<span>"+Yl(q.clock)+"</span>"),zs("#identity","<b>"+i.name+"</b><small>"+i.code+" / 07</small>"),i3(n,s,o);let l=q.started?hs[He].filter(b=>Al(b,n)):[Nt[He+"hq"]],c=l.map(b=>{let w=Yo(q,n,b),_=w?.count||0,v=w?.remaining||0,C=fs(q,0,b,n),T=!q.started;return'<button data-id="'+b.id+'" data-action="'+(T?"deploy":"buy"+b.id)+'" class="card '+(T?"big on":(C?"dim ":"")+(s.d===b&&!s.busy?"on":""))+'">'+vr(b)+'<div class="text">'+(T?i.deploy:b.name)+"<small><span>"+(T?"开始行动　→":"◆ "+b.cost)+"</span><span>"+b.time+"s</span></small></div>"+(_?"<i>× "+_+" · "+w.seconds+'s</i><u style="width:'+Math.round((1-v/b.time)*100)+'%"></u>':s.d===b&&!T?"<i>下一步</i>":"")+"</button>"}).join("");!l.length&&q.started&&hi(q)&&(c="<p>核心正在展开 · "+Math.ceil(hi(q).build)+" 秒</p>");let h=_e("#cards").dataset.next!==s.d?.id,d=_e("#cards"),f=l.map(b=>b.id).join();if(!l.length||d.dataset.batch!==f)d.dataset.batch=f,zs("#cards",c);else if(d._html!==c){let b=document.createElement("template");b.innerHTML=c;for(let[w,_]of Array.from(d.children).entries()){let v=b.content.children[w];_.className=v.className,_.innerHTML!==v.innerHTML&&_.replaceChildren(...v.childNodes)}d._html=c}if(h&&s.d){_e("#cards").dataset.next=s.d.id;let b=_e("#cards .on");b&&b.scrollIntoView({block:"nearest",inline:"nearest"})}let u="";if(q.started&&Pe(hi(q))&&!vt.plan&&!o&&l.length<=3&&innerHeight>620&&innerWidth>950&&(u='<div class="tactics"><small>战术提示</small><p>'+(["点建筑卡后在空地放置，或选推荐位置。尽快造出第一辆矿车，再守住基地东侧的路口。","用富余电力制造算力，保持供电可让部队脱战回盾。用无人机越过河道。","让行尸驻留南站 6 秒，夺取前线兵源。狂躁达到 60 后，从离目标最近的巢区发起奔袭。"][He]||i.tag)+"</p></div>"),r){let b=xt(r);if(u+=Ji().length>1?"已选择 "+Ji().length+" 个单位":(r.sleep?i.seed:b.name)+"　"+Math.ceil(r.hp)+" / "+r.max+(r.shield?"　盾 "+Math.ceil(r.shield):""),b.miner&&Ji().length===1&&(u+="<br>"+(r.cargo?"满载返程":r.work?"装矿中 · "+Math.floor(iu(r)*100)+"%":"空载采集")),r.type==="2howl"&&Ji().length===1){let w=lu(q,r);u+="<br>"+(Ge(q,r)?"尖啸失能":"覆盖 "+w.length+" · 减速 "+w.filter(_=>_.chill>0).length)+te("cry",r.nextCry>q.clock?"恢复 "+Math.ceil(r.nextCry-q.clock)+" 秒":"破冰奔袭 · 20 狂躁","gold")}r.type==="2runner"&&Ji().length===1&&(u+="<br>飞扑 · "+(r.leap?"已锁定落点":r.chill>0||Ge(q,r)?"受阻":r.hold?"驻守中":r.nextLeap>q.clock?Math.ceil(r.nextLeap-q.clock)+" 秒":"就绪")),b.house&&Pe(r)&&(r.type==="1tower"&&(u+="<br>"+(A0(q,n,r)?"双塔联动":"过载放电")+" · "+(n.supply-n.load<18?"需要 18 余电":r.discharge>q.clock?Math.ceil(r.discharge-q.clock)+" 秒":"就绪")),r.type==="0tower"&&!n.have.has("plant")&&(u+="<br>装甲车间解锁燃烧封锁"),r.hp<r.max&&(u+=te("repair",r.repair?"停止修理":"维修")),b.key!=="hq"&&(u+=te("sell","拆除"))),r.q.length&&(u+="<br>"+r.q.map((w,_)=>te("refund"+_,"× "+Nt[w.type].name)).join("")),r.build&&b.key!=="hq"&&(u+=te("sell","取消施工"))}zs("#focus",u);let p=He===0&&n.have.has("plant")&&n.have.has("tower");zs("#orders",(vt.plan?te("auto","推荐位置建造","gold"):"")+(vt.skill==="line"?te("standby","改为预设"):vt.skill==="standby"?te("line","改为手动"):"")+(t.ambush&&!o?te("disarm","撤伏"):"")+(o?te("cancel","取消"):(n.have.has(i.requires)?te("skill",i.skill+(t.ability>q.clock?" "+Math.ceil(t.ability-q.clock)+"s":i.skillCost?" "+i.skillCost:""),"on"):"")+(p?te("line","燃烧封锁"+(t.lineReady>q.clock?" "+Math.ceil(t.lineReady-q.clock)+"s":""),t.lineReady>q.clock?"":"fire-order"):"")+te("atlas","档案")));let g=El(q,1,Ce[0]),x=At[e.side].swarm,m=x?qr(q):Math.ceil(e.attack-q.clock),y=!q.started||q.won!==null?"":m<=25&&m>0?(x?(g?.name||"东岸")+" · 第 "+(e.waves+1)+" 波尸潮":"敌军即将出击")+"　"+m+" 秒":x&&m<=0?(g?.name||"东岸")+"尸潮正在集结":"";m>25&&(Ru=-1),q.started&&x&&m<=18&&Ru!==e.waves&&(Ru=e.waves,g&&(q.danger=it(g.x,g.y)),od());let S=x&&q.started&&m<=25&&q.won===null;_e("#warning").dataset.action=S?"defense":"danger";let M=q.logs.find(b=>b.warn&&q.clock-b.t<6);zs("#warning",S?y+"　防守方案 ›":M?.text||y),zs("#hint",performance.now()<rd?Pg:vt.plan?"点空地放置 · "+vt.plan.name:vt.skill?vt.skill==="standby"?"预设火带 · 3 个敌人进入虚线区时开火":vt.skill==="line"?"点击机枪堡圈内 · 横向燃烧 6.5 秒":"指定目标 · "+i.skill:vt.go?"点击战场或小地图进攻":vt.boxMode?"拖框选择部队":q.started?"":"点击「"+i.deploy+"」开始　·　现在可自由观察"),zs("#messages",q.logs.filter(b=>!b.warn&&q.clock-b.t<5).slice(0,2).map(b=>"<div>"+b.text+"</div>").join("")),to=!1,Lg=Ig}_e("#cards").addEventListener("pointerover",n=>{let t=n.target.closest("[data-id]");if(!t||n.pointerType==="touch")return;let e=Nt[t.dataset.id],i=fs(q,0,e);_e("#tip").innerHTML=ad(e)+(i&&q.started?'<p class="alert">'+i+"</p>":""),_e("#tip").hidden=!1});_e("#cards").onpointerleave=()=>_e("#tip").hidden=!0;_e("#cards").onclick=()=>_e("#tip").hidden=!0;function Jl(n,t=Mr){let e=t.getBoundingClientRect();return it(n.clientX-e.left,n.clientY-e.top)}var Hs=new Map,qn,Pu,ed;function kg(n,t=!1,e=!1,i=!1){let s=i?n:ks(n),r=i?null:wg(q,n),o=Ji();if(t&&(vt.plan||vt.skill||vt.boxMode||vt.go))return Yn();if(q.won===null){if(vt.plan)return Bg(s);if(vt.skill){let a=vt.skill==="line"||vt.skill==="standby"?h1(q,0,s,vt.skill==="standby"):Wo(q,0,s);if(!a&&vt.skill==="standby"&&Ze("火带已预设 · 等待敌群"),a)return Ze(a);At[He].swarm&&od(),Yn()}else if(!t&&r&&!r.team&&!vt.go){let a=ed?.id===r.id&&performance.now()-ed.time<345;ed={id:r.id,time:performance.now()},$i(a?Xr(q).filter(l=>l.type===r.type):e?[...o,r]:[r]);return}else if(o.length&&q.started){let a=r?.team===1?r:null;jn(q,o,a?"focus":t?"move":"attack",a||s,a,e),aa(330,.1),Yn()}else{$i([]);return}vt.marker={...s,t:performance.now()/1e3}}}Mr.oncontextmenu=n=>n.preventDefault();Mr.onpointerdown=n=>{n.isTrusted&&Mr.setPointerCapture(n.pointerId);let t=Jl(n);if(Hs.set(n.pointerId,t),Hs.size===2){Pu=Dt(...Hs.values()),qn=null,vt.box=null;return}qn={a:t,last:t,pan:!vt.boxMode&&(n.pointerType==="touch"||n.button!==0||n.altKey),right:n.button===2}};Mr.onpointermove=n=>{let t=Jl(n);if(Hs.has(n.pointerId)&&Hs.set(n.pointerId,t),Hs.size===2){let[e,i]=Hs.values(),s=Dt(e,i);s&&Pu&&wu(s/Pu,it((e.x+i.x)/2,(e.y+i.y)/2)),Pu=s;return}if((vt.plan||vt.skill)&&(vt.cursor=ks(t)),!(!qn||Dt(qn.a,t)<6&&!qn.moved)){if(qn.moved=!0,qn.pan){let e=ks(qn.last),i=ks(t);mi(it(ht.x+e.x-i.x,ht.y+e.y-i.y))}else vt.box={a:qn.a,b:t};qn.last=t}};Mr.onpointerup=n=>{if(Hs.delete(n.pointerId),!!qn){if(vt.box){let{a:t,b:e}=vt.box,i=Xr(q).filter(s=>{let r=$t(s,xt(s).fly?2:.5);return!xt(s).house&&(r.x-t.x)*(r.x-e.x)<=0&&(r.y-t.y)*(r.y-e.y)<=0});$i(n.shiftKey?Ji().concat(i):i)}else qn.moved||kg(Jl(n),qn.right,n.shiftKey);qn=null}};Mr.onpointercancel=n=>{Hs.delete(n.pointerId),qn=null,vt.box=null};Mr.onwheel=n=>{n.preventDefault(),wu(Math.exp(-n.deltaY*.0016),Jl(n))};Vl.oncontextmenu=n=>n.preventDefault();Vl.onpointerdown=n=>{let t=Jl(n,Vl),e=it(t.x/Vl.clientWidth*64,t.y/Vl.clientHeight*44);vt.skill||vt.go||n.button===2?kg(e,n.button===2,n.shiftKey,!0):mi(e)};window.addEventListener("keydown",n=>{if(!q||Ii.open)return;let t=n.key.toLowerCase();if(t==="escape"){vt.plan||vt.go||vt.skill||vt.boxMode?Yn():oa("pause");return}if(t.startsWith("arrow")){n.preventDefault(),Vs.add(t);return}if(n.repeat)return;if(/^\d$/.test(t)){n.preventDefault(),n.ctrlKey||n.metaKey?(q.groups[t]=vt.ids.slice(),Ze("已保存编队 "+t)):$i((q.groups[t]||[]).map(i=>fi(q,i)).filter(Boolean));return}if(t===" "&&n.target.matches?.("button:focus-visible"))return;let e={f:"all",h:"home",a:"go",g:"hold",s:"stop"," ":"danger","=":"in","-":"out",p:"pause"}[t];e&&(n.preventDefault(),oa(e))});window.onkeyup=n=>Vs.delete(n.key.toLowerCase());window.onblur=()=>Vs.clear();document.addEventListener("visibilitychange",()=>{document.hidden&&q?.won===null&&!Ii.open&&Hl()});window.addEventListener("pagehide",()=>Qr());function zg(n){requestAnimationFrame(zg),Ig=n;let t=Math.min(.16,(n-Du)/1e3);if(Du=n,!q||Ii.open||document.hidden||Wl)return;let e=t*665;if(Vs.size&&bg(e*(Vs.has("arrowright")-Vs.has("arrowleft")),e*(Vs.has("arrowdown")-Vs.has("arrowup"))),q.won===null){for(Eu+=t*ra;Eu>=.05;)f1(q),Eu-=.05,q.frame&&q.frame%300===0&&q.won===null&&Qr();q.won!==null&&(sd(),id());let i=q.fx.find(s=>s.t>nd&&q.known[qe(s)]===2);if(i){let s=["blast","missile","shell","lob"].includes(i.kind);aa(s?122:i.kind==="bite"?207:i.kind==="spawn"?830:520,s?.34:.127,s?.11:.031,i.kind!=="spawn"),nd=q.clock}}(to||n-Lg>210)&&sd(),Q0(q,vt,n/1e3)}ld();requestAnimationFrame(zg);})();
