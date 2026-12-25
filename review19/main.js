(()=>{async function Hc(n,t=()=>new Image,e=11e3){for(let i=0;i<3;i++){let r=t(),s;try{return r.src=n,await Promise.race([r.decode(),new Promise((o,a)=>{s=setTimeout(()=>a(Error("Image timeout")),e)})]),r}catch(o){if(r.removeAttribute("src"),i===2)throw o;await new Promise(a=>setTimeout(a,180*(i+1)))}finally{clearTimeout(s)}}}function Wc(n){let t=0,e=[];return async function(r){t>=n?await new Promise(s=>e.push(s)):t++;try{return await r()}finally{let s=e.shift();s?s():t--}}}var e2=0,Vd=1,n2=2;var Ss=1,i2=2,r0=3,Ks=0,Gn=1,_i=2,zo=0,s0=1,o0=2,Hd=3,Wd=4,r2=5;var Go=100,s2=101,o2=102,a2=103,l2=104,c2=200,f2=201,u2=202,h2=203,Xd=204,qd=205,d2=206,p2=207,m2=208,g2=209,x2=210,y2=211,_2=212,v2=213,M2=214,Rf=0,Cf=1,If=2,Oa=3,Pf=4,Lf=5,Df=6,Nf=7,cu=0,b2=1,S2=2,Zr=0,Yd=1,Zd=2,jd=3,Vo=4,Jd=5,$d=6,Kd=7,Id="attached",w2="detached",Qd=300,ws=301,Qs=302,Hl=303,Wl=304,Ws=1e3,Wr=1001,Uf=1002,on=1003,fu=1004;var tp=1005;var Bn=1006,T2=1007;var Ho=1008,ep=1008,vi=1009,np=1010,ip=1011,a0=1012,uu=1013,Tr=1014,Kn=1015,Ar=1016,hu=1017,du=1018,Wo=1020,rp=35902,sp=35899,op=1021,ap=1022,Mi=1023,qr=1026,jr=1027,pu=1028,mu=1029,to=1030,gu=1031;var xu=1033,Xl=33776,ql=33777,Yl=33778,Zl=33779,yu=35840,_u=35841,vu=35842,Mu=35843,bu=36196,Su=37492,wu=37496,Tu=37488,Au=37489,jl=37490,Eu=37491,Ru=37808,Cu=37809,Iu=37810,Pu=37811,Lu=37812,Du=37813,Nu=37814,Uu=37815,Fu=37816,Ou=37817,ku=37818,Bu=37819,zu=37820,Gu=37821,Vu=36492,Hu=36494,Wu=36495,Xu=36283,qu=36284,Jl=36285,Yu=36286;var ul=2300,Ff=2301,Af=2302,Pd=2303,Ld=2400,Dd=2401,Nd=2402;var A2=3200;var $l=0,E2=1,zi="",fn="srgb",hl="srgb-linear",dl="linear",ke="srgb";var Ef=7680;var R2=519,C2=512,I2=513,P2=514,lp=515,L2=516,D2=517,cp=518,fp=519,up=35044,Xo=35048;var hp="300 es",er=2e3,ka=2001;function h_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var d_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(d_.Float16Array=Float16Array);function p_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N2(){let n=pl("canvas");return n.style.display="block",n}var lm={},Ba=null;function ml(...n){let t="THREE."+n.shift();Ba?Ba("log",t,...n):console.log(t,...n)}function U2(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=U2(n);let t="THREE."+n.shift();if(Ba)Ba("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=U2(n);let t="THREE."+n.shift();if(Ba)Ba("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xr(...n){let t=n.join(" ");t in lm||(lm[t]=!0,Kt(...n))}function F2(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var O2={[Rf]:Rf,[If]:Df,[Pf]:Pf,[Oa]:Lf,[Cf]:Cf,[Df]:If,[Nf]:Nf,[Lf]:Oa},Yr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cm=1234567,al=Math.PI/180,za=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function dp(n,t){return(n%t+t)%t}function m_(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function g_(n,t,e){return n!==t?(e-n)/(t-n):0}function ll(n,t,e){return(1-e)*n+e*t}function x_(n,t,e,i){return ll(n,t,1-Math.exp(-e*i))}function y_(n,t=1){return t-Math.abs(dp(n,t*2)-t)}function __(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function v_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function M_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function b_(n,t){return n+Math.random()*(t-n)}function S_(n){return n*(.5-Math.random())}function w_(n){n!==void 0&&(cm=n);let t=cm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function T_(n){return n*al}function A_(n){return n*za}function E_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function R_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Kl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function C_(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),f=s((t+i)/2),c=o((t+i)/2),u=s((t-i)/2),h=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*c,l*u,l*h,a*f);break;case"YZY":n.set(l*h,a*c,l*u,a*f);break;case"ZXZ":n.set(l*u,l*h,a*c,a*f);break;case"XZX":n.set(a*c,l*p,l*d,a*f);break;case"YXY":n.set(l*d,a*c,l*p,a*f);break;case"ZYZ":n.set(l*p,l*d,a*c,a*f);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function mp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var rr={DEG2RAD:al,RAD2DEG:za,generateUUID:Jr,clamp:pe,euclideanModulo:dp,mapLinear:m_,inverseLerp:g_,lerp:ll,damp:x_,pingpong:y_,smoothstep:__,smootherstep:v_,randInt:M_,randFloat:b_,randFloatSpread:S_,seededRandom:w_,degToRad:T_,radToDeg:A_,isPowerOfTwo:E_,ceilPowerOfTwo:R_,floorPowerOfTwo:Kl,setQuaternionFromProperEuler:C_,normalize:mp,denormalize:pp},st=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],f=i[r+1],c=i[r+2],u=i[r+3],h=s[o+0],d=s[o+1],p=s[o+2],m=s[o+3];if(u!==m||l!==h||f!==d||c!==p){let x=l*h+f*d+c*p+u*m;x<0&&(h=-h,d=-d,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){let y=Math.acos(x),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+h*a,f=f*g+d*a,c=c*g+p*a,u=u*g+m*a}else{l=l*g+h*a,f=f*g+d*a,c=c*g+p*a,u=u*g+m*a;let y=1/Math.sqrt(l*l+f*f+c*c+u*u);l*=y,f*=y,c*=y,u*=y}}t[e]=l,t[e+1]=f,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],f=i[r+2],c=i[r+3],u=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+c*u+l*d-f*h,t[e+1]=l*p+c*h+f*u-a*d,t[e+2]=f*p+c*d+a*h-l*u,t[e+3]=c*p-a*u-l*h-f*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,f=a(i/2),c=a(r/2),u=a(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*c*u+f*d*p,this._y=f*d*u-h*c*p,this._z=f*c*p+h*d*u,this._w=f*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+f*d*p,this._y=f*d*u-h*c*p,this._z=f*c*p-h*d*u,this._w=f*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-f*d*p,this._y=f*d*u+h*c*p,this._z=f*c*p+h*d*u,this._w=f*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-f*d*p,this._y=f*d*u+h*c*p,this._z=f*c*p-h*d*u,this._w=f*c*u+h*d*p;break;case"YZX":this._x=h*c*u+f*d*p,this._y=f*d*u+h*c*p,this._z=f*c*p-h*d*u,this._w=f*c*u-h*d*p;break;case"XZY":this._x=h*c*u-f*d*p,this._y=f*d*u-h*c*p,this._z=f*c*p+h*d*u,this._w=f*c*u+h*d*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],f=e[2],c=e[6],u=e[10],h=i+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-f)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+f)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-f)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+f)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,f=e._z,c=e._w;return this._x=i*c+o*a+r*f-s*l,this._y=r*c+o*l+s*a-i*f,this._z=s*c+o*f+i*l-r*a,this._w=o*c-i*a-r*l-s*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let f=Math.acos(a),c=Math.sin(f);l=Math.sin(l*f)/c,e=Math.sin(e*f)/c,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,f=2*(o*r-a*i),c=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*f+o*u-a*c,this.y=i+l*c+a*f-s*u,this.z=r+l*u+s*c-o*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ed.copy(this).projectOnVector(t),this.sub(ed)}reflect(t){return this.sub(ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ed=new N,fm=new pi,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,a,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,f)}set(t,e,i,r,s,o,a,l,f){let c=this.elements;return c[0]=t,c[1]=r,c[2]=a,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],f=i[1],c=i[4],u=i[7],h=i[2],d=i[5],p=i[8],m=r[0],x=r[3],g=r[6],y=r[1],v=r[4],M=r[7],T=r[2],S=r[5],_=r[8];return s[0]=o*m+a*y+l*T,s[3]=o*x+a*v+l*S,s[6]=o*g+a*M+l*_,s[1]=f*m+c*y+u*T,s[4]=f*x+c*v+u*S,s[7]=f*g+c*M+u*_,s[2]=h*m+d*y+p*T,s[5]=h*x+d*v+p*S,s[8]=h*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],f=t[7],c=t[8];return e*o*c-e*a*f-i*s*c+i*a*l+r*s*f-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],f=t[7],c=t[8],u=c*o-a*f,h=a*l-c*s,d=f*s-o*l,p=e*u+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(r*f-c*i)*m,t[2]=(a*i-r*o)*m,t[3]=h*m,t[4]=(c*e-r*l)*m,t[5]=(r*s-a*e)*m,t[6]=d*m,t[7]=(i*l-f*e)*m,t[8]=(o*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),f=Math.sin(s);return this.set(i*l,i*f,-i*(l*o+f*a)+o+t,-r*f,r*l,-r*(-f*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nd.makeScale(t,e)),this}rotate(t){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nd.makeRotation(-t)),this}translate(t,e){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nd=new le,um=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I_(){let n={enabled:!0,workingColorSpace:hl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ke&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(r.r=Fa(r.r),r.g=Fa(r.g),r.b=Fa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?dl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hl]:{primaries:t,whitePoint:i,transfer:dl,toXYZ:um,fromXYZ:hm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:um,fromXYZ:hm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var Ee=I_();function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ya,Of=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ya===void 0&&(ya=pl("canvas")),ya.width=t.width,ya.height=t.height;let r=ya.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ya}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ms(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ms(e[i]/255)*255):e[i]=Ms(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},P_=0,Ga=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(id(r[o].image)):s.push(id(r[o]))}else s=id(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Of.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var L_=0,rd=new N,dn=class n extends Yr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wr,r=Wr,s=Bn,o=Ho,a=Mi,l=vi,f=n.DEFAULT_ANISOTROPY,c=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Jr(),this.name="",this.source=new Ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case Wr:t.x=t.x<0?0:1;break;case Uf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case Wr:t.y=t.y<0?0:1;break;case Uf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Qd;dn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,f=l[0],c=l[4],u=l[8],h=l[1],d=l[5],p=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(c-h)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(f+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(f+1)/2,M=(d+1)/2,T=(g+1)/2,S=(c+h)/4,_=(u+m)/4,b=(p+x)/4;return v>M&&v>T?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=_/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=b/s),this.set(i,r,s,e),this}let y=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-m)/y,this.z=(h-c)/y,this.w=Math.acos((f+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kf=class extends Yr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new dn({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ga(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends kf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gl=class extends dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bf=class extends dn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,a,l,f,c,u,h,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,f,c,u,h,d,p,m,x)}set(t,e,i,r,s,o,a,l,f,c,u,h,d,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=f,g[6]=c,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/_a.setFromMatrixColumn(t,0).length(),s=1/_a.setFromMatrixColumn(t,1).length(),o=1/_a.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),f=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*c,d=o*u,p=a*c,m=a*u;e[0]=l*c,e[4]=-l*u,e[8]=f,e[1]=d+p*f,e[5]=h-m*f,e[9]=-a*l,e[2]=m-h*f,e[6]=p+d*f,e[10]=o*l}else if(t.order==="YXZ"){let h=l*c,d=l*u,p=f*c,m=f*u;e[0]=h+m*a,e[4]=p*a-d,e[8]=o*f,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=m+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*c,d=l*u,p=f*c,m=f*u;e[0]=h-m*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=m-h*a,e[2]=-o*f,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*c,d=o*u,p=a*c,m=a*u;e[0]=l*c,e[4]=p*f-d,e[8]=h*f+m,e[1]=l*u,e[5]=m*f+h,e[9]=d*f-p,e[2]=-f,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*f,p=a*l,m=a*f;e[0]=l*c,e[4]=m-h*u,e[8]=p*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-f*c,e[6]=d*u+p,e[10]=h-m*u}else if(t.order==="XZY"){let h=o*l,d=o*f,p=a*l,m=a*f;e[0]=l*c,e[4]=-u,e[8]=f*c,e[1]=h*u+m,e[5]=o*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*c,e[10]=m*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D_,t,N_)}lookAt(t,e,i){let r=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),zs.crossVectors(i,Li),zs.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),zs.crossVectors(i,Li)),zs.normalize(),Xc.crossVectors(Li,zs),r[0]=zs.x,r[4]=Xc.x,r[8]=Li.x,r[1]=zs.y,r[5]=Xc.y,r[9]=Li.y,r[2]=zs.z,r[6]=Xc.z,r[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],f=i[12],c=i[1],u=i[5],h=i[9],d=i[13],p=i[2],m=i[6],x=i[10],g=i[14],y=i[3],v=i[7],M=i[11],T=i[15],S=r[0],_=r[4],b=r[8],E=r[12],w=r[1],A=r[5],R=r[9],C=r[13],L=r[2],U=r[6],O=r[10],F=r[14],W=r[3],G=r[7],j=r[11],Z=r[15];return s[0]=o*S+a*w+l*L+f*W,s[4]=o*_+a*A+l*U+f*G,s[8]=o*b+a*R+l*O+f*j,s[12]=o*E+a*C+l*F+f*Z,s[1]=c*S+u*w+h*L+d*W,s[5]=c*_+u*A+h*U+d*G,s[9]=c*b+u*R+h*O+d*j,s[13]=c*E+u*C+h*F+d*Z,s[2]=p*S+m*w+x*L+g*W,s[6]=p*_+m*A+x*U+g*G,s[10]=p*b+m*R+x*O+g*j,s[14]=p*E+m*C+x*F+g*Z,s[3]=y*S+v*w+M*L+T*W,s[7]=y*_+v*A+M*U+T*G,s[11]=y*b+v*R+M*O+T*j,s[15]=y*E+v*C+M*F+T*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],f=t[13],c=t[2],u=t[6],h=t[10],d=t[14],p=t[3],m=t[7],x=t[11],g=t[15],y=l*d-f*h,v=a*d-f*u,M=a*h-l*u,T=o*d-f*c,S=o*h-l*c,_=o*u-a*c;return e*(m*y-x*v+g*M)-i*(p*y-x*T+g*S)+r*(p*v-m*T+g*_)-s*(p*M-m*S+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],f=t[6],c=t[10];return e*(o*c-a*f)-i*(s*c-a*l)+r*(s*f-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],f=t[7],c=t[8],u=t[9],h=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],y=e*a-i*o,v=e*l-r*o,M=e*f-s*o,T=i*l-r*a,S=i*f-s*a,_=r*f-s*l,b=c*m-u*p,E=c*x-h*p,w=c*g-d*p,A=u*x-h*m,R=u*g-d*m,C=h*g-d*x,L=y*C-v*R+M*A+T*w-S*E+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*C-l*R+f*A)*U,t[1]=(r*R-i*C-s*A)*U,t[2]=(m*_-x*S+g*T)*U,t[3]=(h*S-u*_-d*T)*U,t[4]=(l*w-o*C-f*E)*U,t[5]=(e*C-r*w+s*E)*U,t[6]=(x*M-p*_-g*v)*U,t[7]=(c*_-h*M+d*v)*U,t[8]=(o*R-a*w+f*b)*U,t[9]=(i*w-e*R-s*b)*U,t[10]=(p*S-m*M+g*y)*U,t[11]=(u*M-c*S-d*y)*U,t[12]=(a*E-o*A-l*b)*U,t[13]=(e*A-i*E+r*b)*U,t[14]=(m*v-p*T-x*y)*U,t[15]=(c*T-u*v+h*y)*U,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,f=s*o,c=s*a;return this.set(f*o+i,f*a-r*l,f*l+r*a,0,f*a+r*l,c*a+i,c*l-r*o,0,f*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,f=s+s,c=o+o,u=a+a,h=s*f,d=s*c,p=s*u,m=o*c,x=o*u,g=a*u,y=l*f,v=l*c,M=l*u,T=i.x,S=i.y,_=i.z;return r[0]=(1-(m+g))*T,r[1]=(d+M)*T,r[2]=(p-v)*T,r[3]=0,r[4]=(d-M)*S,r[5]=(1-(h+g))*S,r[6]=(x+y)*S,r[7]=0,r[8]=(p+v)*_,r[9]=(x-y)*_,r[10]=(1-(h+m))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=_a.set(r[0],r[1],r[2]).length(),a=_a.set(r[4],r[5],r[6]).length(),l=_a.set(r[8],r[9],r[10]).length();s<0&&(o=-o),yr.copy(this);let f=1/o,c=1/a,u=1/l;return yr.elements[0]*=f,yr.elements[1]*=f,yr.elements[2]*=f,yr.elements[4]*=c,yr.elements[5]*=c,yr.elements[6]*=c,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,e.setFromRotationMatrix(yr),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,r,s,o,a=er,l=!1){let f=this.elements,c=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),d=(i+r)/(i-r),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===er)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ka)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return f[0]=c,f[4]=0,f[8]=h,f[12]=0,f[1]=0,f[5]=u,f[9]=d,f[13]=0,f[2]=0,f[6]=0,f[10]=p,f[14]=m,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=er,l=!1){let f=this.elements,c=2/(e-t),u=2/(i-r),h=-(e+t)/(e-t),d=-(i+r)/(i-r),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===er)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===ka)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return f[0]=c,f[4]=0,f[8]=0,f[12]=h,f[1]=0,f[5]=u,f[9]=0,f[13]=d,f[2]=0,f[6]=0,f[10]=p,f[14]=m,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_a=new N,yr=new ie,D_=new N(0,0,0),N_=new N(1,1,1),zs=new N,Xc=new N,Li=new N,dm=new ie,pm=new pi,nr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],f=r[5],c=r[9],u=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,f),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,f),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pm.setFromEuler(this),this.setFromQuaternion(pm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nr.DEFAULT_ORDER="XYZ";var xl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},U_=0,mm=new N,va=new pi,gs=new ie,qc=new N,Z0=new N,F_=new N,O_=new pi,gm=new N(1,0,0),xm=new N(0,1,0),ym=new N(0,0,1),_m={type:"added"},k_={type:"removed"},Ma={type:"childadded",child:null},sd={type:"childremoved",child:null},od=!0,ad=!0,Qe=class n extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new nr,i=new pi,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ie},normalMatrix:{value:new le}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=od,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.multiply(va),this}rotateOnWorldAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.premultiply(va),this}rotateX(t){return this.rotateOnAxis(gm,t)}rotateY(t){return this.rotateOnAxis(xm,t)}rotateZ(t){return this.rotateOnAxis(ym,t)}translateOnAxis(t,e){return mm.copy(t).applyQuaternion(this.quaternion),this.position.add(mm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gm,t)}translateY(t){return this.translateOnAxis(xm,t)}translateZ(t){return this.translateOnAxis(ym,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qc.copy(t):qc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Z0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Z0,qc,this.up):gs.lookAt(qc,Z0,this.up),this.quaternion.setFromRotationMatrix(gs),r&&(gs.extractRotation(r.matrixWorld),va.setFromRotationMatrix(gs),this.quaternion.premultiply(va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_m),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k_),sd.child=t,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_m),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Z0,t,F_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Z0,O_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let f=0,c=l.length;f<c;f++){let u=l[f];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,f=this.material.length;l<f;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),f=o(t.textures),c=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let f in a){let c=a[f];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=t}};Qe.DEFAULT_UP=new N(0,1,0);var bn=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},B_={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,i),g=this._getHandJoint(f,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let c=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;f.inputState.pinching&&h>d+p?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&h<=d-p&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},k2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Io={h:0,s:0,l:0};function ld(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=dp(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ld(o,s,t+1/3),this.g=ld(o,s,t),this.b=ld(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=fn){function i(s){s!==void 0&&parseFloat(s)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=k2[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Fa(t.r),this.g=Fa(t.g),this.b=Fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Ee.workingToColorSpace(jn.copy(this),t),Math.round(pe(jn.r*255,0,255))*65536+Math.round(pe(jn.g*255,0,255))*256+Math.round(pe(jn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(jn.copy(this),e);let i=jn.r,r=jn.g,s=jn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,f,c=(a+o)/2;if(a===o)l=0,f=0;else{let u=o-a;switch(f=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=f,t.l=c,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=fn){Ee.workingToColorSpace(jn.copy(this),t);let e=jn.r,i=jn.g,r=jn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(_r),this.setHSL(_r.h+t,_r.s+e,_r.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_r),t.getHSL(Io),_r.s===0&&(_r.h=Io.h),Io.s===0&&(Io.h=_r.h);let i=ll(_r.h,Io.h,e),r=ll(_r.s,Io.s,e),s=ll(_r.l,Io.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Xt;Xt.NAMES=k2;var Ui=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vr=new N,xs=new N,cd=new N,ys=new N,ba=new N,Sa=new N,vm=new N,fd=new N,ud=new N,hd=new N,dd=new Ce,pd=new Ce,md=new Ce,Ha=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),vr.subVectors(t,e),r.cross(vr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){vr.subVectors(r,e),xs.subVectors(i,e),cd.subVectors(t,e);let o=vr.dot(vr),a=vr.dot(xs),l=vr.dot(cd),f=xs.dot(xs),c=xs.dot(cd),u=o*f-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(f*l-a*c)*h,p=(o*c-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ys.x),l.addScaledVector(o,ys.y),l.addScaledVector(a,ys.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return dd.setScalar(0),pd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(t,e),pd.fromBufferAttribute(t,i),md.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(dd,s.x),o.addScaledVector(pd,s.y),o.addScaledVector(md,s.z),o}static isFrontFacing(t,e,i,r){return vr.subVectors(i,e),xs.subVectors(t,e),vr.cross(xs).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vr.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),vr.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ba.subVectors(r,i),Sa.subVectors(s,i),fd.subVectors(t,i);let l=ba.dot(fd),f=Sa.dot(fd);if(l<=0&&f<=0)return e.copy(i);ud.subVectors(t,r);let c=ba.dot(ud),u=Sa.dot(ud);if(c>=0&&u<=c)return e.copy(r);let h=l*u-c*f;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(i).addScaledVector(ba,o);hd.subVectors(t,s);let d=ba.dot(hd),p=Sa.dot(hd);if(p>=0&&d<=p)return e.copy(s);let m=d*f-l*p;if(m<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(Sa,a);let x=c*p-d*u;if(x<=0&&u-c>=0&&d-p>=0)return vm.subVectors(s,r),a=(u-c)/(u-c+(d-p)),e.copy(r).addScaledVector(vm,a);let g=1/(x+m+h);return o=m*g,a=h*g,e.copy(i).addScaledVector(ba,o).addScaledVector(Sa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mr):Mr.fromBufferAttribute(s,o),Mr.applyMatrix4(t.matrixWorld),this.expandByPoint(Mr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yc.copy(i.boundingBox)),Yc.applyMatrix4(t.matrixWorld),this.union(Yc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mr),Mr.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(j0),Zc.subVectors(this.max,j0),wa.subVectors(t.a,j0),Ta.subVectors(t.b,j0),Aa.subVectors(t.c,j0),!gd(z_,wa,Ta,Aa,Zc)))return!1;Gs.subVectors(Ta,wa),Vs.subVectors(Aa,Ta),Po.subVectors(wa,Aa);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-Po.z,Po.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,Po.z,0,-Po.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-Po.y,Po.x,0];return gd(e,wa,Ta,Aa,Zc)?(jc.crossVectors(Gs,Vs),e=[jc.x,jc.y,jc.z],gd(e,wa,Ta,Aa,Zc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new N,new N,new N,new N,new N,new N,new N,new N],Mr=new N,Yc=new oi,wa=new N,Ta=new N,Aa=new N,Gs=new N,Vs=new N,Po=new N,j0=new N,Zc=new N,jc=new N,Lo=new N,z_=[1,0,0,0,1,0,0,0,1];function gd(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Lo.fromArray(n,s);let a=r.x*Math.abs(Lo.x)+r.y*Math.abs(Lo.y)+r.z*Math.abs(Lo.z),l=t.dot(Lo),f=e.dot(Lo),c=i.dot(Lo);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>a)return!1}return!0}var Mn=new N,Jc=new st,G_=0,In=class extends Yr{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=up,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Zu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jc.fromBufferAttribute(this,e),Jc.applyMatrix3(t),this.setXY(e,Jc.x,Jc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mp(t,this.array)}};var Xs=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wa=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},V_=new oi,J0=new N,xd=new N,Fi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):V_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;J0.subVectors(t,this.center);let e=J0.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(J0,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(J0.copy(t.center).add(xd)),this.expandByPoint(J0.copy(t.center).sub(xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},H_=0,tr=new ie,yd=new Qe,Ea=new N,Di=new oi,$0=new oi,Vr=new N,$c=new N,Kc=new N,We=class n extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h_(t)?Wa:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new le().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tr.makeRotationFromQuaternion(t),this.applyMatrix4(tr),this}rotateX(t){return tr.makeRotationX(t),this.applyMatrix4(tr),this}rotateY(t){return tr.makeRotationY(t),this.applyMatrix4(tr),this}rotateZ(t){return tr.makeRotationZ(t),this.applyMatrix4(tr),this}translate(t,e,i){return tr.makeTranslation(t,e,i),this.applyMatrix4(tr),this}scale(t,e,i){return tr.makeScale(t,e,i),this.applyMatrix4(tr),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Di.setFromBufferAttribute(s),this.morphTargetsRelative?($c.addVectors(this.boundingBox.min,Di.min),Kc.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint($c),this.boundingBox.expandByPoint(Kc)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];$0.setFromBufferAttribute(a),this.morphTargetsRelative?($c.addVectors(Di.min,$0.min),Kc.addVectors(Di.max,$0.max),Di.expandByPoint($c),Di.expandByPoint(Kc)):(Di.expandByPoint($0.min),Di.expandByPoint($0.max))}Di.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Vr.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Vr));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let f=0,c=a.count;f<c;f++)Vr.fromBufferAttribute(a,f),l&&(Ea.fromBufferAttribute(t,f),Vr.add(Ea)),r=Math.max(r,i.distanceToSquared(Vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],f=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new N,l[E]=new N;let c=new N,u=new N,h=new N,d=new st,p=new st,m=new st,x=new N,g=new N;function y(E,w,A){f[E]=f[w]=f[A]=1,c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,A),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,A),u.sub(c),h.sub(c),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),a[E].add(x),a[w].add(x),a[A].add(x),l[E].add(g),l[w].add(g),l[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,w=v.length;E<w;++E){let A=v[E],R=A.start,C=A.count;for(let L=R,U=Math.min(t.count,R+C);L<U;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new N,T=new N,S=new N,_=new N;function b(E){S.fromBufferAttribute(r,E),_.copy(S);let w=a[E];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),T.crossVectors(_,w);let R=T.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,w=i.count;E<w;++E)f[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,f=new N,c=new N,u=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),m=t.getX(h+1),x=t.getX(h+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),c.subVectors(o,s),u.subVectors(r,s),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),f.fromBufferAttribute(i,x),a.add(c),l.add(c),f.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(x,f.x,f.y,f.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,s),u.subVectors(r,s),c.cross(u),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vr.fromBufferAttribute(t,e),Vr.normalize(),t.setXYZ(e,Vr.x,Vr.y,Vr.z)}toNonIndexed(){function t(a,l){let f=a.array,c=a.itemSize,u=a.normalized,h=new f.constructor(l.length*c),d=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let g=0;g<c;g++)h[p++]=f[d++]}return new In(h,c,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],f=t(l,i);e.setAttribute(a,f)}let s=this.morphAttributes;for(let a in s){let l=[],f=s[a];for(let c=0,u=f.length;c<u;c++){let h=f[c],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let f=o[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],c=[];for(let u=0,h=f.length;u<h;u++){let d=f[u];c.push(d.toJSON(t.data))}c.length>0&&(r[l]=c,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let c=r[f];this.setAttribute(f,c.clone(e))}let s=t.morphAttributes;for(let f in s){let c=[],u=s[f];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(e));this.morphAttributes[f]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let f=0,c=o.length;f<c;f++){let u=o[f];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=up,this.updateRanges=[],this.version=0,this.uuid=Jr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Jr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var si=new N,Xa=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Zu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ml("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ml("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mp(t,this.data.array)}},_d=new N,W_=new N,X_=new le,Ni=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=_d.subVectors(i,e).cross(W_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(_d),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||X_.getNormalMatrix(t),r=this.coplanarPoint(_d).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},q_=0,br=class extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=s0,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=qd,this.blendEquation=Go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ef,this.stencilZFail=Ef,this.stencilZPass=Ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ni().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qa=class extends br{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ra,K0=new N,Ca=new N,Ia=new N,Pa=new st,Q0=new st,B2=new ie,Qc=new N,tl=new N,tf=new N,bm=new st,vd=new st,Sm=new st,Ya=class extends Qe{constructor(t=new qa){if(super(),this.isSprite=!0,this.type="Sprite",Ra===void 0){Ra=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yl(e,5);Ra.setIndex([0,1,2,0,2,3]),Ra.setAttribute("position",new Xa(i,3,0,!1)),Ra.setAttribute("uv",new Xa(i,2,3,!1))}this.geometry=Ra,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ca.setFromMatrixScale(this.matrixWorld),B2.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ia.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ca.multiplyScalar(-Ia.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;ef(Qc.set(-.5,-.5,0),Ia,o,Ca,r,s),ef(tl.set(.5,-.5,0),Ia,o,Ca,r,s),ef(tf.set(.5,.5,0),Ia,o,Ca,r,s),bm.set(0,0),vd.set(1,0),Sm.set(1,1);let a=t.ray.intersectTriangle(Qc,tl,tf,!1,K0);if(a===null&&(ef(tl.set(-.5,.5,0),Ia,o,Ca,r,s),vd.set(0,1),a=t.ray.intersectTriangle(Qc,tf,tl,!1,K0),a===null))return;let l=t.ray.origin.distanceTo(K0);l<t.near||l>t.far||e.push({distance:l,point:K0.clone(),uv:Ha.getInterpolation(K0,Qc,tl,tf,bm,vd,Sm,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ef(n,t,e,i,r,s){Pa.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Q0.x=s*Pa.x-r*Pa.y,Q0.y=r*Pa.x+s*Pa.y):Q0.copy(Pa),n.copy(t),n.x+=Q0.x,n.y+=Q0.y,n.applyMatrix4(B2)}var vs=new N,Md=new N,nf=new N,rf=new N,Za=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Md.copy(t).add(e).multiplyScalar(.5),nf.copy(e).sub(t).normalize(),rf.copy(this.origin).sub(Md);let s=t.distanceTo(e)*.5,o=-this.direction.dot(nf),a=rf.dot(this.direction),l=-rf.dot(nf),f=rf.lengthSq(),c=Math.abs(1-o*o),u,h,d,p;if(c>0)if(u=o*l-a,h=o*a-l,p=s*c,u>=0)if(h>=-p)if(h<=p){let m=1/c;u*=m,h*=m,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+f}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+f;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+f;else h<=-p?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+f):h<=p?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+f):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+f);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Md).addScaledVector(nf,h),d}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let i=vs.dot(this.direction),r=vs.dot(vs)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,f=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return f>=0?(i=(t.min.x-h.x)*f,r=(t.max.x-h.x)*f):(i=(t.max.x-h.x)*f,r=(t.min.x-h.x)*f),c>=0?(s=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(s=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,a=this.direction,l=a.x,f=a.y,c=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,x=e.z-o.z,g=i.x-o.x,y=i.y-o.y,v=i.z-o.z,M=Math.abs(l),T=Math.abs(f),S=Math.abs(c),_,b,E,w,A,R,C,L,U,O,F,W;if(M>=T&&M>=S?(E=l,R=u,U=p,W=g,l>=0?(_=f,b=c,w=h,A=d,C=m,L=x,O=y,F=v):(_=c,b=f,w=d,A=h,C=x,L=m,O=v,F=y)):T>=S?(E=f,R=h,U=m,W=y,f>=0?(_=c,b=l,w=d,A=u,C=x,L=p,O=v,F=g):(_=l,b=c,w=u,A=d,C=p,L=x,O=g,F=v)):(E=c,R=d,U=x,W=v,c>=0?(_=l,b=f,w=u,A=h,C=p,L=m,O=g,F=y):(_=f,b=l,w=h,A=u,C=m,L=p,O=y,F=g)),E===0)return null;let G=_/E,j=b/E,Z=1/E,it=w-G*R,wt=A-j*R,Y=C-G*U,at=L-j*U,dt=O-G*W,yt=F-j*W,pt=dt*at-yt*Y,Vt=it*yt-wt*dt,Oe=Y*wt-at*it;if(r){if(pt<0||Vt<0||Oe<0)return null}else if((pt<0||Vt<0||Oe<0)&&(pt>0||Vt>0||Oe>0))return null;let jt=pt+Vt+Oe;if(jt===0)return null;let ce=Z*(pt*R+Vt*U+Oe*W);return(jt>0?ce<0:ce>0)?null:this.at(ce/jt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wm=new ie,Do=new Za,sf=new Fi,Tm=new N,of=new N,af=new N,lf=new N,Am=new N,Em=new N,Rm=new N,cf=new st,ff=new st,uf=new st,bd=new Ce,hf=new Ce,Cm=new N,df=new N,ge=class extends Qe{constructor(t=new We,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],a=r.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){hf.setScalar(0);for(let f=0,c=o.length;f<c;f++){let u=l[f];u!==0&&(bd.fromBufferAttribute(o[f],e),a?hf.addScaledVector(bd,u):hf.addScaledVector(bd.sub(i),u))}i.add(hf)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sf.copy(i.boundingSphere),sf.applyMatrix4(s),Do.copy(t.ray).recast(t.near),!(sf.containsPoint(Do.origin)===!1&&(Do.intersectSphere(sf,Tm)===null||Do.origin.distanceToSquared(Tm)>(t.far-t.near)**2))&&(wm.copy(s).invert(),Do.copy(t.ray).applyMatrix4(wm),!(i.boundingBox!==null&&Do.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Do)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,f=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=o[x.materialIndex],y=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=y,T=v;M<T;M+=3){let S=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);r=pf(this,g,t,i,f,c,u,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let y=a.getX(x),v=a.getX(x+1),M=a.getX(x+2);r=pf(this,o,t,i,f,c,u,y,v,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=o[x.materialIndex],y=Math.max(x.start,d.start),v=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let M=y,T=v;M<T;M+=3){let S=M,_=M+1,b=M+2;r=pf(this,g,t,i,f,c,u,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let y=x,v=x+1,M=x+2;r=pf(this,o,t,i,f,c,u,y,v,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function Y_(n,t,e,i,r,s,o,a){let l;if(t.side===Gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Ks,a),l===null)return null;df.copy(a),df.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(df);return f<e.near||f>e.far?null:{distance:f,point:df.clone(),object:n}}function pf(n,t,e,i,r,s,o,a,l,f){n.getVertexAttribute("position",a,of),n.getVertexAttribute("position",l,af),n.getVertexAttribute("position",f,lf);let c=Y_(n,t,e,i,of,af,lf,Cm);if(c){let u=new N;Ha.getBarycoord(Cm,of,af,lf,u),r&&(n.getVertexAttribute("uv",a,cf),n.getVertexAttribute("uv",l,ff),n.getVertexAttribute("uv",f,uf),c.uv=new st().addScaledVector(cf,u.x).addScaledVector(ff,u.y).addScaledVector(uf,u.z)),s&&(n.getVertexAttribute("uv1",a,cf),n.getVertexAttribute("uv1",l,ff),n.getVertexAttribute("uv1",f,uf),c.uv1=new st().addScaledVector(cf,u.x).addScaledVector(ff,u.y).addScaledVector(uf,u.z)),o&&(n.getVertexAttribute("normal",a,Am),n.getVertexAttribute("normal",l,Em),n.getVertexAttribute("normal",f,Rm),c.normal=new N().addScaledVector(Am,u.x).addScaledVector(Em,u.y).addScaledVector(Rm,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:l,c:f,normal:new N,materialIndex:0};Ha.getNormal(of,af,lf,h.normal),c.face=h,c.barycoord=u}return c}var el=new Ce,Im=new Ce,Pm=new Ce,Lm=new Ce,nl=new Ce,mf=new N,Sd=new Fi,Dm=new ie,wd=new Za,_l=class extends ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Id,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,mf),this.boundingBox.expandByPoint(mf)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,mf),this.boundingSphere.expandByPoint(mf)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(r),t.ray.intersectsSphere(Sd)!==!1&&(Dm.copy(r).invert(),wd.copy(t.ray).applyMatrix4(Dm),!(this.boundingBox!==null&&wd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(nl.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,nl),i.x=nl.x,i.y=nl.y,i.z=nl.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Id?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w2?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;Im.fromBufferAttribute(r.attributes.skinIndex,t),Pm.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(el.copy(e),e.set(0,0,0,0)):(el.set(e.x,e.y,e.z,1),e.set(0,0,0)),el.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Pm.getComponent(s);if(o!==0){let a=Im.getComponent(s);Lm.copy(el).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Lm,o)}}return e.isVector4&&(e.w=el.w),e.applyMatrix4(this.bindMatrixInverse)}},ja=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},qs=class extends dn{constructor(t=null,e=1,i=1,r,s,o,a,l,f=on,c=on,u,h){super(null,o,a,l,f,c,r,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nm=new ie,Z_=new ie,vl=class n{constructor(t=[],e=[]){this.uuid=Jr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ie;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Z_;Nm.multiplyMatrices(a,e[s]),Nm.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new qs(e,t,t,Mi,Kn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&(Kt("Skeleton: No bone found with UUID:",s),o=new ja),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}},Ja=class extends In{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},La=new ie,Um=new ie,gf=[],Fm=new oi,j_=new ie,il=new ge,rl=new Fi,zn=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ja(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,j_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,La),Fm.copy(t.boundingBox).applyMatrix4(La),this.boundingBox.union(Fm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,La),rl.copy(t.boundingSphere).applyMatrix4(La),this.boundingSphere.union(rl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(i),t.ray.intersectsSphere(rl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,La),Um.multiplyMatrices(i,La),il.matrixWorld=Um,il.raycast(t,gf);for(let o=0,a=gf.length;o<a;o++){let l=gf[o];l.instanceId=s,l.object=this,e.push(l)}gf.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(r*this.count),r,this.count,pu,Kn));let s=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},No=new Fi,J_=new st(.5,.5),xf=new N,Ys=class{constructor(t=new Ni,e=new Ni,i=new Ni,r=new Ni,s=new Ni,o=new Ni){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=er,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],f=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],m=s[9],x=s[10],g=s[11],y=s[12],v=s[13],M=s[14],T=s[15];if(r[0].setComponents(f-o,d-c,g-p,T-y).normalize(),r[1].setComponents(f+o,d+c,g+p,T+y).normalize(),r[2].setComponents(f+a,d+u,g+m,T+v).normalize(),r[3].setComponents(f-a,d-u,g-m,T-v).normalize(),i)r[4].setComponents(l,h,x,M).normalize(),r[5].setComponents(f-l,d-h,g-x,T-M).normalize();else if(r[4].setComponents(f-l,d-h,g-x,T-M).normalize(),e===er)r[5].setComponents(f+l,d+h,g+x,T+M).normalize();else if(e===ka)r[5].setComponents(l,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),No.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),No.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(No)}intersectsSprite(t){No.center.set(0,0,0);let e=J_.distanceTo(t.center);return No.radius=.7071067811865476+e,No.applyMatrix4(t.matrixWorld),this.intersectsSphere(No)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(xf.x=r.normal.x>0?t.max.x:t.min.x,xf.y=r.normal.y>0?t.max.y:t.min.y,xf.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(xf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Om=new ie,zf=class n{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Om.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ys),i[r].setFromProjectionMatrix(Om,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Ys),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $a=class extends br{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gf=new N,Vf=new N,km=new ie,sl=new Za,yf=new Fi,Td=new N,Bm=new N,Hf=class extends Qe{constructor(t=new We,e=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Gf.fromBufferAttribute(e,r-1),Vf.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Gf.distanceTo(Vf);t.setAttribute("lineDistance",new Yt(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yf.copy(i.boundingSphere),yf.applyMatrix4(r),yf.radius+=s,t.ray.intersectsSphere(yf)===!1)return;km.copy(r).invert(),sl.copy(t.ray).applyMatrix4(km);let a=s/r.getMaxScaleOnAxis(),l=a*a,f=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,x=p-1;m<x;m+=f){let g=c.getX(m),y=c.getX(m+1),v=_f(this,t,sl,l,g,y,m);v&&e.push(v)}if(this.isLineLoop){let m=c.getX(p-1),x=c.getX(d),g=_f(this,t,sl,l,m,x,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,x=p-1;m<x;m+=f){let g=_f(this,t,sl,l,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){let m=_f(this,t,sl,l,p-1,d,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _f(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Gf.fromBufferAttribute(a,r),Vf.fromBufferAttribute(a,s),e.distanceSqToSegment(Gf,Vf,Td,Bm)>i)return;Td.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(Td);if(!(f<t.near||f>t.far))return{distance:f,point:Bm.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var zm=new N,Gm=new N,Ml=class extends Hf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)zm.fromBufferAttribute(e,r),Gm.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+zm.distanceTo(Gm);t.setAttribute("lineDistance",new Yt(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bl=class extends dn{constructor(t=[],e=ws,i,r,s,o,a,l,f,c){super(t,e,i,r,s,o,a,l,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mi=class extends dn{constructor(t,e,i,r,s,o,a,l,f){super(t,e,i,r,s,o,a,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ir=class extends dn{constructor(t,e,i=Tr,r,s,o,a=on,l=on,f,c=qr,u=1){if(c!==qr&&c!==jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,r,s,o,a,l,c,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ga(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sl=class extends ir{constructor(t,e=Tr,i=ws,r,s,o=on,a=on,l,f=qr){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,r,s,o,a,l,f),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wl=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class n extends We{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],f=[],c=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2));function p(m,x,g,y,v,M,T,S,_,b,E){let w=M/_,A=T/b,R=M/2,C=T/2,L=S/2,U=_+1,O=b+1,F=0,W=0,G=new N;for(let j=0;j<O;j++){let Z=j*A-C;for(let it=0;it<U;it++){let wt=it*w-R;G[m]=wt*y,G[x]=Z*v,G[g]=L,f.push(G.x,G.y,G.z),G[m]=0,G[x]=0,G[g]=S>0?1:-1,c.push(G.x,G.y,G.z),u.push(it/_),u.push(1-j/b),F+=1}}for(let j=0;j<b;j++)for(let Z=0;Z<_;Z++){let it=h+Z+U*j,wt=h+Z+U*(j+1),Y=h+(Z+1)+U*(j+1),at=h+(Z+1)+U*j;l.push(it,wt,at),l.push(wt,Y,at),W+=6}a.addGroup(d,W,E),d+=W,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Tl=class n extends We{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],f=new N,c=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let d=i+u/e*r;f.x=t*Math.cos(d),f.y=t*Math.sin(d),o.push(f.x,f.y,f.z),a.push(0,0,1),c.x=(o[h]/t+1)/2,c.y=(o[h+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class n extends We{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let f=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],h=[],d=[],p=0,m=[],x=i/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function y(){let M=new N,T=new N,S=0,_=(e-t)/i;for(let b=0;b<=s;b++){let E=[],w=b/s,A=w*(e-t)+t;for(let R=0;R<=r;R++){let C=R/r,L=C*l+a,U=Math.sin(L),O=Math.cos(L);T.x=A*U,T.y=-w*i+x,T.z=A*O,u.push(T.x,T.y,T.z),M.set(U,_,O).normalize(),h.push(M.x,M.y,M.z),d.push(C,1-w),E.push(p++)}m.push(E)}for(let b=0;b<r;b++)for(let E=0;E<s;E++){let w=m[E][b],A=m[E+1][b],R=m[E+1][b+1],C=m[E][b+1];(t>0||E!==0)&&(c.push(w,A,C),S+=3),(e>0||E!==s-1)&&(c.push(A,R,C),S+=3)}f.addGroup(g,S,0),g+=S}function v(M){let T=p,S=new st,_=new N,b=0,E=M===!0?t:e,w=M===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,x*w,0),h.push(0,w,0),d.push(.5,.5),p++;let A=p;for(let R=0;R<=r;R++){let L=R/r*l+a,U=Math.cos(L),O=Math.sin(L);_.x=E*O,_.y=x*w,_.z=E*U,u.push(_.x,_.y,_.z),h.push(0,w,0),S.x=U*.5+.5,S.y=O*.5*w+.5,d.push(S.x,S.y),p++}for(let R=0;R<r;R++){let C=T+R,L=A+R;M===!0?c.push(L,L+1,C):c.push(L+1,L,C),b+=3}f.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Al=class n extends xi{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class n extends We{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),f(i),c(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new N,M=new N,T=new N;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],M),d(e[S+2],T),l(v,M,T,y)}function l(y,v,M,T){let S=T+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let E=y.clone().lerp(M,b/S),w=v.clone().lerp(M,b/S),A=S-b;for(let R=0;R<=A;R++)R===0&&b===S?_[b][R]=E:_[b][R]=E.clone().lerp(w,R/A)}for(let b=0;b<S;b++)for(let E=0;E<2*(S-b)-1;E++){let w=Math.floor(E/2);E%2===0?(h(_[b][w+1]),h(_[b+1][w]),h(_[b][w])):(h(_[b][w+1]),h(_[b+1][w+1]),h(_[b+1][w]))}}function f(y){let v=new N;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(y),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function c(){let y=new N;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let M=x(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(M,1-T)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],T=o[y+4],S=Math.max(v,M,T),_=Math.min(v,M,T);S>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let y=new N,v=new N,M=new N,T=new N,S=new st,_=new st,b=new st;for(let E=0,w=0;E<s.length;E+=9,w+=6){y.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),S.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),T.copy(y).add(v).add(M).divideScalar(3);let A=x(T);m(S,w+0,y,A),m(_,w+2,v,A),m(b,w+4,M,A)}}function m(y,v,M,T){T<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},$n=class n extends Ka{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,f;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),f=i[r]-o,f<0)a=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let c=i[r],h=i[r+1]-c,d=(o-c)/h;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new st:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new ie;for(let d=0;d<=t;d++){let p=d/t;r[d]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let f=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=f&&(f=c,i.set(1,0,0)),u<=f&&(f=u,i.set(0,1,0)),h<=f&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(pe(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qa=class extends Oi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),f=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=f-this.aY;l=h*c-d*u+this.aX,f=h*u+d*c+this.aY}return i.set(l,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wf=class extends Qa{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gp(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,f){r(o,a,f*(a-s),f*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,f,c,u){let h=(o-s)/f-(a-s)/(f+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+u)+(l-a)/u;h*=c,d*=c,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Vm=new N,Hm=new N,Ad=new gp,Ed=new gp,Rd=new gp,ai=class extends Oi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new N){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let f,c;this.closed||a>0?f=r[(a-1)%s]:(Hm.subVectors(r[0],r[1]).add(r[0]),f=Hm);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Vm.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Vm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),Ad.initNonuniformCatmullRom(f.x,u.x,h.x,c.x,p,m,x),Ed.initNonuniformCatmullRom(f.y,u.y,h.y,c.y,p,m,x),Rd.initNonuniformCatmullRom(f.z,u.z,h.z,c.z,p,m,x)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(f.x,u.x,h.x,c.x,this.tension),Ed.initCatmullRom(f.y,u.y,h.y,c.y,this.tension),Rd.initCatmullRom(f.z,u.z,h.z,c.z,this.tension));return i.set(Ad.calc(l),Ed.calc(l),Rd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wm(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function $_(n,t){let e=1-n;return e*e*t}function K_(n,t){return 2*(1-n)*n*t}function Q_(n,t){return n*n*t}function cl(n,t,e,i){return $_(n,t)+K_(n,e)+Q_(n,i)}function tv(n,t){let e=1-n;return e*e*e*t}function ev(n,t){let e=1-n;return 3*e*e*n*t}function nv(n,t){return 3*(1-n)*n*n*t}function iv(n,t){return n*n*n*t}function fl(n,t,e,i,r){return tv(n,t)+ev(n,e)+nv(n,i)+iv(n,r)}var El=class extends Oi{constructor(t=new st,e=new st,i=new st,r=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new st){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fl(t,r.x,s.x,o.x,a.x),fl(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xf=class extends Oi{constructor(t=new N,e=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(fl(t,r.x,s.x,o.x,a.x),fl(t,r.y,s.y,o.y,a.y),fl(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends Oi{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qf=class extends Oi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Oi{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(cl(t,r.x,s.x,o.x),cl(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Oi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(cl(t,r.x,s.x,o.x),cl(t,r.y,s.y,o.y),cl(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],f=r[o],c=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Wm(a,l.x,f.x,c.x,u.x),Wm(a,l.y,f.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new st().fromArray(r))}return this}},Yf=Object.freeze({__proto__:null,ArcCurve:Wf,CatmullRomCurve3:ai,CubicBezierCurve:El,CubicBezierCurve3:Xf,EllipseCurve:Qa,LineCurve:Rl,LineCurve3:qf,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Il,SplineCurve:Pl}),Zf=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),f=l===0?0:1-o/l;return a.getPointAt(f,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let f=0;f<l.length;f++){let c=l[f];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Yf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ll=class extends Zf{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Rl(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Cl(this.currentPoint.clone(),new st(t,e),new st(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new El(this.currentPoint.clone(),new st(t,e),new st(i,r),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let f=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+f,e+c,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let f=new Qa(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=f.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(f);let c=f.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},t0=class extends Ll{constructor(t){super(t),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Ll().fromJSON(r))}return this}};function rv(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=z2(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,f;if(i&&(s=cv(n,t,s,e)),n.length>80*e){a=n[0],l=n[1];let c=a,u=l;for(let h=e;h<r;h+=e){let d=n[h],p=n[h+1];d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p)}f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Dl(s,o,e,a,l,f,0),o}function z2(n,t,e,i,r){let s;if(r===vv(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Xm(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Xm(o/i|0,n[o],n[o+1],s);return s&&e0(s,s.next)&&(Ul(s),s=s.next),s}function Fo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(e0(e,e.next)||sn(e.prev,e,e.next)===0)){if(Ul(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Dl(n,t,e,i,r,s,o){if(!n)return;!o&&s&&pv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,f=n.next;if(s?ov(n,i,r,s):sv(n)){t.push(l.i,n.i,f.i),Ul(n),n=f.next,a=f.next;continue}if(n=f,n===a){o?o===1?(n=av(Fo(n),t),Dl(n,t,e,i,r,s,2)):o===2&&lv(n,t,e,i,r,s):Dl(Fo(n),t,e,i,r,s,1);break}}}function sv(n){let t=n.prev,e=n,i=n.next;if(sn(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,f=i.y,c=Math.min(r,s,o),u=Math.min(a,l,f),h=Math.max(r,s,o),d=Math.max(a,l,f),p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=h&&p.y>=u&&p.y<=d&&ol(r,a,s,l,o,f,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ov(n,t,e,i){let r=n.prev,s=n,o=n.next;if(sn(r,s,o)>=0)return!1;let a=r.x,l=s.x,f=o.x,c=r.y,u=s.y,h=o.y,d=Math.min(a,l,f),p=Math.min(c,u,h),m=Math.max(a,l,f),x=Math.max(c,u,h),g=Ud(d,p,t,e,i),y=Ud(m,x,t,e,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==o&&ol(a,c,l,u,f,h,v.x,v.y)&&sn(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==r&&M!==o&&ol(a,c,l,u,f,h,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==o&&ol(a,c,l,u,f,h,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==r&&M!==o&&ol(a,c,l,u,f,h,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function av(n,t){let e=n;do{let i=e.prev,r=e.next.next;!e0(i,r)&&V2(i,e,e.next,r)&&Nl(i,r)&&Nl(r,i)&&(t.push(i.i,e.i,r.i),Ul(e),Ul(e.next),e=n=r),e=e.next}while(e!==n);return Fo(e)}function lv(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xv(o,a)){let l=H2(o,a);o=Fo(o,o.next),l=Fo(l,l.next),Dl(o,t,e,i,r,s,0),Dl(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function cv(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,f=z2(n,a,l,i,!1);f===f.next&&(f.steiner=!0),r.push(gv(f))}r.sort(fv);for(let s=0;s<r.length;s++)e=uv(r[s],e);return e}function fv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function uv(n,t){let e=hv(n,t);if(!e)return t;let i=H2(e,n);return Fo(i,i.next),Fo(e,e.next)}function hv(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(e0(n,e))return e;do{if(e0(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,f=o.y,c=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&G2(r<f?i:s,r,l,f,r<f?s:i,r,e.x,e.y)){let u=Math.abs(r-e.y)/(i-e.x);Nl(e,n)&&(u<c||u===c&&(e.x>o.x||e.x===o.x&&dv(o,e)))&&(o=e,c=u)}e=e.next}while(e!==a);return o}function dv(n,t){return sn(n.prev,n,t.prev)<0&&sn(t.next,n,n.next)<0}function pv(n,t,e,i){let r=n;do r.z===0&&(r.z=Ud(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,mv(r)}function mv(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let f=0;f<e&&(a++,o=o.nextZ,!!o);f++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Ud(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function gv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function G2(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function ol(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&G2(n,t,e,i,r,s,o,a)}function xv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!yv(n,t)&&(Nl(n,t)&&Nl(t,n)&&_v(n,t)&&(sn(n.prev,n,t.prev)||sn(n,t.prev,t))||e0(n,t)&&sn(n.prev,n,n.next)>0&&sn(t.prev,t,t.next)>0)}function sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function e0(n,t){return n.x===t.x&&n.y===t.y}function V2(n,t,e,i){let r=Mf(sn(n,t,e)),s=Mf(sn(n,t,i)),o=Mf(sn(e,i,n)),a=Mf(sn(e,i,t));return!!(r!==s&&o!==a||r===0&&vf(n,e,t)||s===0&&vf(n,i,t)||o===0&&vf(e,n,i)||a===0&&vf(e,t,i))}function vf(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Mf(n){return n>0?1:n<0?-1:0}function yv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&V2(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Nl(n,t){return sn(n.prev,n,n.next)<0?sn(n,t,n.next)>=0&&sn(n,n.prev,t)>=0:sn(n,t,n.prev)<0||sn(n,n.next,t)<0}function _v(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function H2(n,t){let e=Fd(n.i,n.x,n.y),i=Fd(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Xm(n,t,e,i){let r=Fd(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ul(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vv(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Od=class{static triangulate(t,e,i=2){return rv(t,e,i)}},Uo=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];qm(t),Ym(i,t);let o=t.length;e.forEach(qm);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Ym(i,e[l]);let a=Od.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function qm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ym(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fl=class n extends We{constructor(t=new t0([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let f=t[a];o(f)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function o(a){let l=[],f=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Mv,v,M=!1,T,S,_,b;if(g){v=g.getSpacedPoints(c),M=!0,h=!1;let et=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(c,et),S=new N,_=new N,b=new N}h||(x=0,d=0,p=0,m=0);let E=a.extractPoints(f),w=E.shape,A=E.holes;!Uo.isClockWise(w)&&(w=w.reverse());for(let et=0,bt=A.length;et<bt;et++){let _t=A[et];Uo.isClockWise(_t)&&(A[et]=_t.reverse())}function C(et){let _t=10000000000000001e-36,Ut=et[0];for(let Ct=1;Ct<=et.length;Ct++){let fe=Ct%et.length,Jt=et[fe],_e=Jt.x-Ut.x,Te=Jt.y-Ut.y,De=_e*_e+Te*Te,z=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(Ut.x),Math.abs(Ut.y)),_n=_t*z*z;if(De<=_n){et.splice(fe,1),Ct--;continue}Ut=Jt}}C(w),A.forEach(C);let L=A.length,U=w;for(let et=0;et<L;et++){let bt=A[et];w=w.concat(bt)}function O(et,bt,_t){return bt||ne("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(bt,_t)}let F=w.length;function W(et,bt,_t){let Ut,Ct,fe,Jt=et.x-bt.x,_e=et.y-bt.y,Te=_t.x-et.x,De=_t.y-et.y,z=Jt*Jt+_e*_e,_n=Jt*De-_e*Te;if(Math.abs(_n)>Number.EPSILON){let ve=Math.sqrt(z),Ve=Math.sqrt(Te*Te+De*De),vt=bt.x-_e/ve,ln=bt.y+Jt/ve,ee=_t.x-De/Ve,ae=_t.y+Te/Ve,D=((ee-vt)*De-(ae-ln)*Te)/(Jt*De-_e*Te);Ut=vt+Jt*D-et.x,Ct=ln+_e*D-et.y;let I=Ut*Ut+Ct*Ct;if(I<=2)return new st(Ut,Ct);fe=Math.sqrt(I/2)}else{let ve=!1;Jt>Number.EPSILON?Te>Number.EPSILON&&(ve=!0):Jt<-Number.EPSILON?Te<-Number.EPSILON&&(ve=!0):Math.sign(_e)===Math.sign(De)&&(ve=!0),ve?(Ut=-_e,Ct=Jt,fe=Math.sqrt(z)):(Ut=Jt,Ct=_e,fe=Math.sqrt(z/2))}return new st(Ut/fe,Ct/fe)}let G=[];for(let et=0,bt=U.length,_t=bt-1,Ut=et+1;et<bt;et++,_t++,Ut++)_t===bt&&(_t=0),Ut===bt&&(Ut=0),G[et]=W(U[et],U[_t],U[Ut]);let j=[],Z,it=G.concat();for(let et=0,bt=L;et<bt;et++){let _t=A[et];Z=[];for(let Ut=0,Ct=_t.length,fe=Ct-1,Jt=Ut+1;Ut<Ct;Ut++,fe++,Jt++)fe===Ct&&(fe=0),Jt===Ct&&(Jt=0),Z[Ut]=W(_t[Ut],_t[fe],_t[Jt]);j.push(Z),it=it.concat(Z)}let wt;if(x===0)wt=Uo.triangulateShape(U,A);else{let et=[],bt=[];for(let _t=0;_t<x;_t++){let Ut=_t/x,Ct=d*Math.cos(Ut*Math.PI/2),fe=p*Math.sin(Ut*Math.PI/2)+m;for(let Jt=0,_e=U.length;Jt<_e;Jt++){let Te=O(U[Jt],G[Jt],fe);Vt(Te.x,Te.y,-Ct),Ut===0&&et.push(Te)}for(let Jt=0,_e=L;Jt<_e;Jt++){let Te=A[Jt];Z=j[Jt];let De=[];for(let z=0,_n=Te.length;z<_n;z++){let ve=O(Te[z],Z[z],fe);Vt(ve.x,ve.y,-Ct),Ut===0&&De.push(ve)}Ut===0&&bt.push(De)}}wt=Uo.triangulateShape(et,bt)}let Y=wt.length,at=p+m;for(let et=0;et<F;et++){let bt=h?O(w[et],it[et],at):w[et];M?(_.copy(T.normals[0]).multiplyScalar(bt.x),S.copy(T.binormals[0]).multiplyScalar(bt.y),b.copy(v[0]).add(_).add(S),Vt(b.x,b.y,b.z)):Vt(bt.x,bt.y,0)}for(let et=1;et<=c;et++)for(let bt=0;bt<F;bt++){let _t=h?O(w[bt],it[bt],at):w[bt];M?(_.copy(T.normals[et]).multiplyScalar(_t.x),S.copy(T.binormals[et]).multiplyScalar(_t.y),b.copy(v[et]).add(_).add(S),Vt(b.x,b.y,b.z)):Vt(_t.x,_t.y,u/c*et)}for(let et=x-1;et>=0;et--){let bt=et/x,_t=d*Math.cos(bt*Math.PI/2),Ut=p*Math.sin(bt*Math.PI/2)+m;for(let Ct=0,fe=U.length;Ct<fe;Ct++){let Jt=O(U[Ct],G[Ct],Ut);Vt(Jt.x,Jt.y,u+_t)}for(let Ct=0,fe=A.length;Ct<fe;Ct++){let Jt=A[Ct];Z=j[Ct];for(let _e=0,Te=Jt.length;_e<Te;_e++){let De=O(Jt[_e],Z[_e],Ut);M?Vt(De.x,De.y+v[c-1].y,v[c-1].x+_t):Vt(De.x,De.y,u+_t)}}}dt(),yt();function dt(){let et=r.length/3;if(h){let bt=0,_t=F*bt;for(let Ut=0;Ut<Y;Ut++){let Ct=wt[Ut];Oe(Ct[2]+_t,Ct[1]+_t,Ct[0]+_t)}bt=c+x*2,_t=F*bt;for(let Ut=0;Ut<Y;Ut++){let Ct=wt[Ut];Oe(Ct[0]+_t,Ct[1]+_t,Ct[2]+_t)}}else{for(let bt=0;bt<Y;bt++){let _t=wt[bt];Oe(_t[2],_t[1],_t[0])}for(let bt=0;bt<Y;bt++){let _t=wt[bt];Oe(_t[0]+F*c,_t[1]+F*c,_t[2]+F*c)}}i.addGroup(et,r.length/3-et,0)}function yt(){let et=r.length/3,bt=0;pt(U,bt),bt+=U.length;for(let _t=0,Ut=A.length;_t<Ut;_t++){let Ct=A[_t];pt(Ct,bt),bt+=Ct.length}i.addGroup(et,r.length/3-et,1)}function pt(et,bt){let _t=et.length;for(;--_t>=0;){let Ut=_t,Ct=_t-1;Ct<0&&(Ct=et.length-1);for(let fe=0,Jt=c+x*2;fe<Jt;fe++){let _e=F*fe,Te=F*(fe+1),De=bt+Ut+_e,z=bt+Ct+_e,_n=bt+Ct+Te,ve=bt+Ut+Te;jt(De,z,_n,ve)}}}function Vt(et,bt,_t){l.push(et),l.push(bt),l.push(_t)}function Oe(et,bt,_t){ce(et),ce(bt),ce(_t);let Ut=r.length/3,Ct=y.generateTopUV(i,r,Ut-3,Ut-2,Ut-1);Se(Ct[0]),Se(Ct[1]),Se(Ct[2])}function jt(et,bt,_t,Ut){ce(et),ce(bt),ce(Ut),ce(bt),ce(_t),ce(Ut);let Ct=r.length/3,fe=y.generateSideWallUV(i,r,Ct-6,Ct-3,Ct-2,Ct-1);Se(fe[0]),Se(fe[1]),Se(fe[3]),Se(fe[1]),Se(fe[2]),Se(fe[3])}function ce(et){r.push(l[et*3+0]),r.push(l[et*3+1]),r.push(l[et*3+2])}function Se(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return bv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Yf[r.type]().fromJSON(r)),new n(i,t.options)}},Mv={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],f=t[r*3],c=t[r*3+1];return[new st(s,o),new st(a,l),new st(f,c)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],f=t[i*3],c=t[i*3+1],u=t[i*3+2],h=t[r*3],d=t[r*3+1],p=t[r*3+2],m=t[s*3],x=t[s*3+1],g=t[s*3+2];return Math.abs(a-c)<Math.abs(o-f)?[new st(o,1-l),new st(f,1-u),new st(h,1-p),new st(m,1-g)]:[new st(a,1-l),new st(c,1-u),new st(d,1-p),new st(x,1-g)]}};function bv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ol=class n extends Ka{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Sr=class n extends We{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=pe(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],f=[],c=1/e,u=new N,h=new st,d=new N,p=new N,m=new N,x=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-x,d.z=g*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let y=0;y<=e;y++){let v=i+y*c*r,M=Math.sin(v),T=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),h.x=y/e,h.y=S/(t.length-1),a.push(h.x,h.y);let _=l[3*S+0]*M,b=l[3*S+1],E=l[3*S+0]*T;f.push(_,b,E)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,T=M,S=M+t.length,_=M+t.length+1,b=M+1;s.push(T,S,b),s.push(_,b,S)}this.setIndex(s),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},kl=class n extends Ka{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Le=class n extends We{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),f=a+1,c=l+1,u=t/a,h=e/l,d=[],p=[],m=[],x=[];for(let g=0;g<c;g++){let y=g*h-o;for(let v=0;v<f;v++){let M=v*u-s;p.push(M,-y,0),m.push(0,0,1),x.push(v/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+f*g,M=y+f*(g+1),T=y+1+f*(g+1),S=y+1+f*g;d.push(v,M,S),d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bl=class n extends We{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],f=[],c=[],u=t,h=(e-t)/r,d=new N,p=new st;for(let m=0;m<=r;m++){for(let x=0;x<=i;x++){let g=s+x/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),f.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}u+=h}for(let m=0;m<r;m++){let x=m*(i+1);for(let g=0;g<i;g++){let y=g+x,v=y,M=y+i+1,T=y+i+2,S=y+1;a.push(v,M,S),a.push(M,T,S)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var yi=class n extends We{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),f=0,c=[],u=new N,h=new N,d=[],p=[],m=[],x=[];for(let g=0;g<=i;g++){let y=[],v=g/i,M=o+v*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e,w=r+E*s;u.x=-S*Math.cos(w),u.y=T,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),x.push(E+_,1-v),y.push(f++)}c.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let v=c[g][y+1],M=c[g][y],T=c[g+1][y],S=c[g+1][y+1];(g!==0||o>0)&&d.push(v,M,S),(g!==i-1||l<Math.PI)&&d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bs=class n extends We{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],f=[],c=[],u=[],h=new N,d=new N,p=new N;for(let m=0;m<=i;m++){let x=o+m/i*a;for(let g=0;g<=r;g++){let y=g/r*s;d.x=(t+e*Math.cos(x))*Math.cos(y),d.y=(t+e*Math.cos(x))*Math.sin(y),d.z=e*Math.sin(x),f.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),u.push(g/r),u.push(m/i)}}for(let m=1;m<=i;m++)for(let x=1;x<=r;x++){let g=(r+1)*m+x-1,y=(r+1)*(m-1)+x-1,v=(r+1)*(m-1)+x,M=(r+1)*m+x;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ki=class n extends We{constructor(t=new Il(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,f=new st,c=new N,u=[],h=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function m(){for(let v=0;v<e;v++)x(v);x(s===!1?e:0),y(),g()}function x(v){c=t.getPointAt(v/e,c);let M=o.normals[v],T=o.binormals[v];for(let S=0;S<=r;S++){let _=S/r*Math.PI*2,b=Math.sin(_),E=-Math.cos(_);l.x=E*M.x+b*T.x,l.y=E*M.y+b*T.y,l.z=E*M.z+b*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let M=1;M<=r;M++){let T=(r+1)*(v-1)+(M-1),S=(r+1)*v+(M-1),_=(r+1)*v+M,b=(r+1)*(v-1)+M;p.push(T,S,b),p.push(S,_,b)}}function y(){for(let v=0;v<=e;v++)for(let M=0;M<=r;M++)f.x=v/e,f.y=M/r,d.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Yf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function qo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Zm(r))r.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Zm(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Qn(n){let t={};for(let e=0;e<n.length;e++){let i=qo(n[e]);for(let r in i)t[r]=i[r]}return t}function Zm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var W2={clone:qo,merge:Qn},wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wv,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qo(t.uniforms),this.uniformsGroups=Sv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(r.value);break;case"v2":this.uniforms[i].value=new st().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"m3":this.uniforms[i].value=new le().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jf=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends br{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zl=class extends br{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=cu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jf=class extends br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$f=class extends br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Da(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function bf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kf=class extends Zs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ld,endingEnd:Ld}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dd:s=t,a=2*e-i;break;case Nd:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dd:o=t,l=2*i-e;break;case Nd:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let f=(i-e)*.5,c=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(l-i),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(r-e),m=p*p,x=m*p,g=-h*x+2*h*m-h*p,y=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*p+1,v=(-1-d)*x+(1.5+d)*m+.5*p,M=d*x-d*m;for(let T=0;T!==a;++T)s[T]=g*o[c+T]+y*o[f+T]+v*o[l+T]+M*o[u+T];return s}},Qf=class extends Zs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,c=(i-e)/(r-e),u=1-c;for(let h=0;h!==a;++h)s[h]=o[f+h]*u+o[l+h]*c;return s}},tu=class extends Zs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},eu=class extends Zs{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-e)/(r-e),m=1-p;for(let x=0;x!==a;++x)s[x]=o[f+x]*m+o[l+x]*p;return s}let h=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[f+p],x=o[l+p],g=d*h+p*2,y=u[g],v=u[g+1],M=t*h+p*2,T=c[M],S=c[M+1],_=Ev(i,e,y,T,r);s[p]=X2(_,m,v,S,x)}return s}};function X2(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function Av(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function Ev(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let a=X2(s,t,e,i,r)-n;if(Math.abs(a)<1e-10)break;let l=Av(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Bi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),bf(t.settings)&&(i.settings={inTangents:Da(t.settings.inTangents,Array),outTangents:Da(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ul:e=this.InterpolantFactoryMethodDiscrete;break;case Ff:e=this.InterpolantFactoryMethodLinear;break;case Af:e=this.InterpolantFactoryMethodSmooth;break;case Pd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return Ff;case this.InterpolantFactoryMethodSmooth:return Af;case this.InterpolantFactoryMethodBezier:return Pd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;bf(this.settings)&&(jm(this.settings.inTangents,t),jm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;bf(this.settings)&&(Jm(this.settings.inTangents,t),Jm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&p_(r))for(let a=0,l=r.length;a!==l;++a){let f=r[a];if(isNaN(f)){ne("KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Af,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,f=t[a],c=t[a+1];if(f!==c&&(a!==1||f!==t[0]))if(r)l=!0;else{let u=a*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[h+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,f=0;f!==i;++f)e[l+f]=e[a+f];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,bf(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function jm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Jm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Ff;var js=class extends Bi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=ul;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Bi{constructor(t,e,i,r){super(t,e,i,r)}};nu.prototype.ValueTypeName="color";var iu=class extends Bi{constructor(t,e,i,r){super(t,e,i,r)}};iu.prototype.ValueTypeName="number";var ru=class extends Zs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),f=t*a;for(let c=f+a;f!==c;f+=4)pi.slerpFlat(s,0,o,f-a,o,f,l);return s}},Gl=class extends Bi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Bi{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ul;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Bi{constructor(t,e,i,r){super(t,e,i,r)}};su.prototype.ValueTypeName="vector";var ou=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,s===!1&&r.onStart!==void 0&&r.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return f.push(c,u),this},this.removeHandler=function(c){let u=f.indexOf(c);return u!==-1&&f.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=f.length;u<h;u+=2){let d=f[u],p=f[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},q2=new ou,au=class{constructor(t){this.manager=t!==void 0?t:q2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var n0=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oo=class extends n0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cd=new ie,$m=new N,Km=new N,Vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$m.setFromMatrixPosition(t.matrixWorld),e.position.copy($m),Km.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Km),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Cd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,f=r?r.y/s.y:0;t.coordinateSystem===ka||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+f,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+f,0,0,.5,.5,0,0,0,1),e.multiply(Cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sf=new N,wf=new pi,Hr=new N,ko=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sf,wf,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,wf,Hr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Sf,wf,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,wf,Hr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Hs=new N,Qm=new st,t2=new st,di=class extends ko{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,Qm,t2),e.subVectors(t2,Qm)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(al*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,f=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/f,r*=o.width/l,i*=o.height/f}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kd=class extends Vl{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}},Bo=class extends n0{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new kd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wr=class extends ko{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,o=s+f*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bd=class extends Vl{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends n0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Na=-90,Ua=1,i0=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new di(Na,Ua,t,e);r.layers=this.layers,this.add(r);let s=new di(Na,Ua,t,e);s.layers=this.layers,this.add(s);let o=new di(Na,Ua,t,e);o.layers=this.layers,this.add(o);let a=new di(Na,Ua,t,e);a.layers=this.layers,this.add(a);let l=new di(Na,Ua,t,e);l.layers=this.layers,this.add(l);let f=new di(Na,Ua,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let f of e)this.remove(f);if(t===er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,f,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},lu=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yp="\\[\\]\\.:\\/",Rv=new RegExp("["+yp+"]","g"),_p="[^"+yp+"]",Cv="[^"+yp.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",_p),Pv=/(WCOD+)?/.source.replace("WCOD",Cv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p),Nv=new RegExp("^"+Iv+Pv+Lv+Dv+"$"),Uv=["material","materials","bones","map"],Tf=["__proto__","constructor","prototype"],zd=class{constructor(t,e,i){let r=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rv,"")}static parseTrackName(t){let e=Nv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Uv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tf.includes(i)||Tf.includes(e.objectIndex)||Tf.includes(r)||Tf.includes(s)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===f){f=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let o=t[r];if(o===void 0){let f=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=zd;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m6=new Float32Array(1);var Gd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function vp(n,t,e,i){let r=Fv(i);switch(e){case op:return n*t;case pu:return n*t/r.components*r.byteLength;case mu:return n*t/r.components*r.byteLength;case to:return n*t*2/r.components*r.byteLength;case gu:return n*t*2/r.components*r.byteLength;case ap:return n*t*3/r.components*r.byteLength;case Mi:return n*t*4/r.components*r.byteLength;case xu:return n*t*4/r.components*r.byteLength;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _u:case Mu:return Math.max(n,16)*Math.max(t,8)/4;case yu:case vu:return Math.max(n,8)*Math.max(t,8)/2;case bu:case Su:case Tu:case Au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wu:case jl:case Eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ku:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vu:case Hu:case Wu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xu:case qu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jl:case Yu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fv(n){switch(n){case vi:case np:return{byteLength:1,components:1};case a0:case ip:case Ar:return{byteLength:2,components:1};case hu:case du:return{byteLength:2,components:4};case Tr:case uu:case Kn:return{byteLength:4,components:1};case rp:case sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pg(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Gv(n){let t=new WeakMap;function e(l,f){let c=l.array,u=l.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(f,d),n.bufferData(f,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,f,c){let u=f.array,h=f.updateRanges;if(n.bindBuffer(c,l),h.length===0)n.bufferSubData(c,0,u);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let m=h[d],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(l,f){return l.start-f.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let f=t.get(l);f&&(n.deleteBuffer(f.buffer),t.delete(l))}function a(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,f));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,f),c.version=l.version}}return{get:s,remove:o,update:a}}var Vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zv=`#ifdef USE_AOMAP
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
#endif`,jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jv=`#ifdef USE_BATCHING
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
#endif`,$v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eM=`#ifdef USE_IRIDESCENCE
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
#endif`,nM=`#ifdef USE_BUMPMAP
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
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uM=`#define PI 3.141592653589793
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
} // validated`,hM=`vec3 transformedNormal = objectNormal;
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
#endif`,dM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xM="gl_FragColor = linearToOutputTexel( gl_FragColor );",yM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_M=`#ifdef USE_ENVMAP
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
#endif`,vM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,SM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,EM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RM=`#ifdef USE_GRADIENTMAP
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
}`,CM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,DM=`#ifdef USE_ANISOTROPY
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
#endif`,NM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kM=`PhysicalMaterial material;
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
#endif`,BM=`uniform sampler2D dfgLUT;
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
}`,zM=`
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
#endif`,GM=`#if defined( RE_IndirectDiffuse )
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
#endif`,VM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,WM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$M=`#if defined( USE_POINTS_UV )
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
#endif`,KM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e4=`#if defined( USE_MORPHCOLORS )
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
#endif`,n4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i4=`#ifdef USE_MORPHTARGETS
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
#endif`,r4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o4=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l4=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c4=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f4=`#ifdef USE_NORMALMAP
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
#endif`,u4=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A4=`float getShadowMask() {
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
}`,E4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R4=`#ifdef USE_SKINNING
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
#endif`,C4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I4=`#ifdef USE_SKINNING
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
#endif`,P4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U4=`#ifdef USE_TRANSMISSION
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
#endif`,F4=`#ifdef USE_TRANSMISSION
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
#endif`,O4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V4=`uniform sampler2D t2D;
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
}`,H4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W4=`uniform float backgroundBlurriness;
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
}`,X4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y4=`#include <common>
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
}`,Z4=`#if DEPTH_PACKING == 3200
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
}`,j4=`#define DISTANCE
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
}`,J4=`#define DISTANCE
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
}`,$4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q4=`uniform float scale;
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
}`,tb=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#define LAMBERT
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
}`,rb=`#define LAMBERT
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
}`,sb=`#define MATCAP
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
}`,ob=`#define MATCAP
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
}`,ab=`#define NORMAL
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
}`,lb=`#define NORMAL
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
}`,cb=`#define PHONG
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
}`,fb=`#define PHONG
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
}`,ub=`#define STANDARD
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
}`,hb=`#define STANDARD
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
}`,db=`#define TOON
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
}`,pb=`#define TOON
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
}`,mb=`uniform float size;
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
}`,gb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,yb=`uniform vec3 color;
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
}`,_b=`uniform float rotation;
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
}`,vb=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Vv,alphahash_pars_fragment:Hv,alphamap_fragment:Wv,alphamap_pars_fragment:Xv,alphatest_fragment:qv,alphatest_pars_fragment:Yv,aomap_fragment:Zv,aomap_pars_fragment:jv,batching_pars_vertex:Jv,batching_vertex:$v,begin_vertex:Kv,beginnormal_vertex:Qv,bsdfs:tM,iridescence_fragment:eM,bumpmap_pars_fragment:nM,clipping_planes_fragment:iM,clipping_planes_pars_fragment:rM,clipping_planes_pars_vertex:sM,clipping_planes_vertex:oM,color_fragment:aM,color_pars_fragment:lM,color_pars_vertex:cM,color_vertex:fM,common:uM,defaultnormal_vertex:hM,displacementmap_pars_vertex:dM,displacementmap_vertex:pM,emissivemap_fragment:mM,emissivemap_pars_fragment:gM,colorspace_fragment:xM,colorspace_pars_fragment:yM,envmap_fragment:_M,envmap_common_pars_fragment:vM,envmap_pars_fragment:MM,envmap_pars_vertex:bM,envmap_physical_pars_fragment:DM,envmap_vertex:SM,fog_vertex:wM,fog_pars_vertex:TM,fog_fragment:AM,fog_pars_fragment:EM,gradientmap_pars_fragment:RM,lightmap_pars_fragment:CM,lights_lambert_fragment:IM,lights_lambert_pars_fragment:PM,lights_pars_begin:LM,lights_toon_fragment:NM,lights_toon_pars_fragment:UM,lights_phong_fragment:FM,lights_phong_pars_fragment:OM,lights_physical_fragment:kM,lights_physical_pars_fragment:BM,lights_fragment_begin:zM,lights_fragment_maps:GM,lights_fragment_end:VM,lightprobes_pars_fragment:HM,logdepthbuf_fragment:WM,logdepthbuf_pars_fragment:XM,logdepthbuf_pars_vertex:qM,logdepthbuf_vertex:YM,map_fragment:ZM,map_pars_fragment:jM,map_particle_fragment:JM,map_particle_pars_fragment:$M,metalnessmap_fragment:KM,metalnessmap_pars_fragment:QM,morphinstance_vertex:t4,morphcolor_vertex:e4,morphnormal_vertex:n4,morphtarget_pars_vertex:i4,morphtarget_vertex:r4,normal_fragment_begin:s4,normal_fragment_maps:o4,normal_pars_fragment:a4,normal_pars_vertex:l4,normal_vertex:c4,normalmap_pars_fragment:f4,clearcoat_normal_fragment_begin:u4,clearcoat_normal_fragment_maps:h4,clearcoat_pars_fragment:d4,iridescence_pars_fragment:p4,opaque_fragment:m4,packing:g4,premultiplied_alpha_fragment:x4,project_vertex:y4,dithering_fragment:_4,dithering_pars_fragment:v4,roughnessmap_fragment:M4,roughnessmap_pars_fragment:b4,shadowmap_pars_fragment:S4,shadowmap_pars_vertex:w4,shadowmap_vertex:T4,shadowmask_pars_fragment:A4,skinbase_vertex:E4,skinning_pars_vertex:R4,skinning_vertex:C4,skinnormal_vertex:I4,specularmap_fragment:P4,specularmap_pars_fragment:L4,tonemapping_fragment:D4,tonemapping_pars_fragment:N4,transmission_fragment:U4,transmission_pars_fragment:F4,uv_pars_fragment:O4,uv_pars_vertex:k4,uv_vertex:B4,worldpos_vertex:z4,background_vert:G4,background_frag:V4,backgroundCube_vert:H4,backgroundCube_frag:W4,cube_vert:X4,cube_frag:q4,depth_vert:Y4,depth_frag:Z4,distance_vert:j4,distance_frag:J4,equirect_vert:$4,equirect_frag:K4,linedashed_vert:Q4,linedashed_frag:tb,meshbasic_vert:eb,meshbasic_frag:nb,meshlambert_vert:ib,meshlambert_frag:rb,meshmatcap_vert:sb,meshmatcap_frag:ob,meshnormal_vert:ab,meshnormal_frag:lb,meshphong_vert:cb,meshphong_frag:fb,meshphysical_vert:ub,meshphysical_frag:hb,meshtoon_vert:db,meshtoon_frag:pb,points_vert:mb,points_frag:gb,shadow_vert:xb,shadow_frag:yb,sprite_vert:_b,sprite_frag:vb},ec=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new bl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gi(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:zo});s.uniforms.tEquirect.value=e;let o=new ge(r,s),a=e.minFilter;return e.minFilter===Ho&&(e.minFilter=Bn),new i0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},$u=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new i0(1,10,null),this._boxMesh=new ge(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ws||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z2(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Y2(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ku(n,t,e){return new ec(n,{minFilter:Ho,generateMipmaps:t,type:Ar,colorSpace:hl,depthBuffer:e})}function f0(n,t,e){return new pn({name:n,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Gn,blending:zo,depthTest:!1,depthWrite:!1})}function Y2(n){return f0(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Z2(n){return f0(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mb=256,j2=256,bb=512,Sp=class{constructor(t){this._cubeMapGenerator=new $u(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Kl(6/s),16),Mb),a=Math.min(2*o,j2),l=2/a,f=2/o,c=Math.max(Math.sqrt(Math.max(s*s-f*f/3-l*l/6,0)),.25*f);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ku(o,!1,!1),i.texture.minFilter=Bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sb());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===ws||t.mapping===Qs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Kl(r),j2),bb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ku(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sb(){return f0("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Kr={basic:{uniforms:Qn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Qn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Qn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Qn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Qn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Qn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Qn([Dt.points,Dt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Qn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Qn([Dt.common,Dt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Qn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Qn([Dt.sprite,Dt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Qn([Dt.common,Dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Qn([Dt.lights,Dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Kr.physical={uniforms:Qn([Kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var ju={r:0,b:0,g:0},wb=new ie,mg=new le;mg.set(-1,0,0,0,1,0,0,0,1);function Tb(n,t,e,i,r,s){let o=new Xt(0),a=r===!0?0:1,l,f,c=null,u=0,h=null,d=new WeakMap,p=null;function m(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let _=S.mapping;(_===ws||_===Qs||_===Hl||_===Wl)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(T):S=t.get(S)}return S}function x(T){let S=T.background,_=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));let b=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Sp(n)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(T){let S=!1,_=m(T);_===null?v(o,a):_&&_.isColor&&(v(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,S){let _=m(S);_&&_.isCubeTexture?(f===void 0&&(f=new ge(new gi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:qo(Kr.backgroundCube.uniforms),vertexShader:Kr.backgroundCube.vertexShader,fragmentShader:Kr.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=_,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(wb.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(mg),f.material.toneMapped=Ee.getTransfer(_.colorSpace)!==ke,(c!==_||u!==_.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,c=_,u=_.version,h=n.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ge(new Le(2,2),new pn({name:"BackgroundMaterial",uniforms:qo(Kr.background.uniforms),vertexShader:Kr.background.vertexShader,fragmentShader:Kr.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function v(T,S){T.getRGB(ju,xp(n)),e.buffers.color.setClear(ju.r,ju.g,ju.b,S,s)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,v(o,a)},render:g,addToRenderList:y,dispose:M}}function Ab(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(A,R,C,L,U){let O=!1,F=u(A,L,C,R);s!==F&&(s=F,f(s.object)),O=d(A,L,C,U),O&&p(A,L,C,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(A,R,C,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function f(A){return n.bindVertexArray(A)}function c(A){return n.deleteVertexArray(A)}function u(A,R,C,L){let U=L.wireframe===!0,O=i[R.id];O===void 0&&(O={},i[R.id]=O);let F=A.isInstancedMesh===!0?A.id:0,W=O[F];W===void 0&&(W={},O[F]=W);let G=W[C.id];G===void 0&&(G={},W[C.id]=G);let j=G[U];return j===void 0&&(j=h(l()),G[U]=j),j}function h(A){let R=[],C=[],L=[];for(let U=0;U<e;U++)R[U]=0,C[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:A,attributes:{},index:null}}function d(A,R,C,L){let U=s.attributes,O=R.attributes,F=0,W=C.getAttributes();for(let G in W)if(W[G].location>=0){let Z=U[G],it=O[G];if(it===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(it=A.instanceColor)),Z===void 0||Z.attribute!==it||it&&Z.data!==it.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function p(A,R,C,L){let U={},O=R.attributes,F=0,W=C.getAttributes();for(let G in W)if(W[G].location>=0){let Z=O[G];Z===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let it={};it.attribute=Z,Z&&Z.data&&(it.data=Z.data),U[G]=it,F++}s.attributes=U,s.attributesNum=F,s.index=L}function m(){let A=s.newAttributes;for(let R=0,C=A.length;R<C;R++)A[R]=0}function x(A){g(A,0)}function g(A,R){let C=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;C[A]=1,L[A]===0&&(n.enableVertexAttribArray(A),L[A]=1),U[A]!==R&&(n.vertexAttribDivisor(A,R),U[A]=R)}function y(){let A=s.newAttributes,R=s.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==A[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function v(A,R,C,L,U,O,F){F===!0?n.vertexAttribIPointer(A,R,C,U,O):n.vertexAttribPointer(A,R,C,L,U,O)}function M(A,R,C,L){m();let U=L.attributes,O=C.getAttributes(),F=R.defaultAttributeValues;for(let W in O){let G=O[W];if(G.location>=0){let j=U[W];if(j===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),j!==void 0){let Z=j.normalized,it=j.itemSize,wt=t.get(j);if(wt===void 0)continue;let Y=wt.buffer,at=wt.type,dt=wt.bytesPerElement,yt=at===n.INT||at===n.UNSIGNED_INT||j.gpuType===uu;if(j.isInterleavedBufferAttribute){let pt=j.data,Vt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Oe=j.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let jt=0;jt<G.locationSize;jt++)g(G.location+jt,pt.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let jt=0;jt<G.locationSize;jt++)x(G.location+jt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let jt=0;jt<G.locationSize;jt++)v(G.location+jt,it/G.locationSize,at,Z,Vt*dt,(Oe+it/G.locationSize*jt)*dt,yt)}else{if(j.isInstancedBufferAttribute){for(let pt=0;pt<G.locationSize;pt++)g(G.location+pt,j.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<G.locationSize;pt++)x(G.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let pt=0;pt<G.locationSize;pt++)v(G.location+pt,it/G.locationSize,at,Z,it*dt,it/G.locationSize*pt*dt,yt)}}else if(F!==void 0){let Z=F[W];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}y()}function T(){E();for(let A in i){let R=i[A];for(let C in R){let L=R[C];for(let U in L){let O=L[U];for(let F in O)c(O[F].object),delete O[F];delete L[U]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let R=i[A.id];for(let C in R){let L=R[C];for(let U in L){let O=L[U];for(let F in O)c(O[F].object),delete O[F];delete L[U]}}delete i[A.id]}function _(A){for(let R in i){let C=i[R];for(let L in C){let U=C[L];if(U[A.id]===void 0)continue;let O=U[A.id];for(let F in O)c(O[F].object),delete O[F];delete U[A.id]}}}function b(A){for(let R in i){let C=i[R],L=A.isInstancedMesh===!0?A.id:0,U=C[L];if(U!==void 0){for(let O in U){let F=U[O];for(let W in F)c(F[W].object),delete F[W];delete U[O]}delete C[L],Object.keys(C).length===0&&delete i[R]}}}function E(){w(),o=!0,s!==r&&(s=r,f(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:x,disableUnusedAttributes:y}}function Eb(n,t,e){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,c){c!==0&&(n.drawArraysInstanced(i,l,f,c),e.update(f,i,c))}function a(l,f,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,c);let h=0;for(let d=0;d<c;d++)h+=f[d];e.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Rb(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Mi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vi&&_!==Kn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",c=l(f);c!==f&&(Kt("WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:f,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Cb(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Ni,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||r;return r=h,i=u.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=c(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!x)s?c(null):f();else{let y=s?0:i,v=y*4,M=g.clippingState||null;l.value=M,M=c(p,h,v,d);for(let T=0;T!==v;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,h,d,p){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let g=d+m*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let v=0,M=d;v!==m;++v,M+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}var J2=256,Ib=3,Pb=20,gg=256,xg=16,Lb=3,Db=new N,Nb=new Xt,eo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $u(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=Db}=s,l=this._renderer;this._setSize(o);let f=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(Nb));let x=new i0(i,r,c);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(J2,Kl(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===Qs?this._setSize(t.image.length===0?J2:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ku(t,!1,!1),i=Math.log2(t)-Ib;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ku(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ub(),this._integrationMaterial=Fb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/xg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Lb)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(gg*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ob());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Ub(){return f0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gg}u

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
	`)}function Fb(){return f0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xg}},`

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
	`)}function Ob(){return f0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pb}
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
	`)}function kb(n){let t=new WeakMap,e=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Hl||d===Wl)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let m=new ec(p.height);return m.fromEquirectangularTexture(n,h),t.set(h,m),h.addEventListener("dispose",f),a(m.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Hl||d===Wl,m=d===ws||d===Qs;if(p||m){let x=e.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new eo(n)),x=p?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let y=h.image;return p&&y&&y.height>0||m&&y&&l(y)?(i===null&&(i=new eo(n)),x=p?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",c),x.texture):null}}}return h}function a(h,d){return d===Hl?h.mapping=ws:d===Wl&&(h.mapping=Qs),h}function l(h){let d=0,p=6;for(let m=0;m<p;m++)h[m]!==void 0&&d++;return d===p}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function Bb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Xr("WebGLRenderer: "+i+" extension not supported."),r}}}function zb(n,t,e,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let m=s.get(p);m&&(t.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function f(p,m){return r[m.id]!==void 0||(m.addEventListener("dispose",a),r[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(p){let m=p.attributes;for(let x in m)t.update(m[x],n.ARRAY_BUFFER)}function u(p){let m=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let y=m!==null?m.count:x.count-1,v=x.count>=65535?Wa:Xs,M=new v(Math.ceil(y/3)*6,1),T=M.array;if(m!==null){let _=m.array;g=m.version;for(let b=0,E=0;b<y;b+=3){let w=_[b+0],A=_[b+1],R=_[b+2];T[E++]=w,T[E++]=A,T[E++]=A,T[E++]=R,T[E++]=R,T[E++]=w}}else{g=x.version;for(let _=0,b=0;_<y;_+=3){let E=_+0,w=_+1,A=_+2;T[b++]=E,T[b++]=w,T[b++]=w,T[b++]=A,T[b++]=A,T[b++]=E}}M.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,M)}function h(p){let m=s.get(p);if(m){let x=p.index;x!==null&&m.version<x.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in r){let m=r[p].deref();m!==void 0&&l(m)}}return{get:f,update:c,getWireframeAttribute:h,dispose:d}}function Gb(n,t,e){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){n.drawElements(i,h,s,u*o),e.update(h,i,1)}function f(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,u*o,d),e.update(h,i,d))}function c(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x];e.update(m,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=f,this.renderMultiDraw=c}function Vb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Hb(n,t,e){let i=new WeakMap,r=new Ce;function s(o,a,l){let f=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=i.get(a);if(h===void 0||h.count!==u){let E=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let M=a.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*u),_=new gl(S,M,T,u);_.type=Kn,_.needsUpdate=!0;let b=v*4;for(let w=0;w<u;w++){let A=x[w],R=g[w],C=y[w],L=M*T*4*w;for(let U=0;U<A.count;U++){let O=U*b;d===!0&&(r.fromBufferAttribute(A,U),S[L+O+0]=r.x,S[L+O+1]=r.y,S[L+O+2]=r.z,S[L+O+3]=0),p===!0&&(r.fromBufferAttribute(R,U),S[L+O+4]=r.x,S[L+O+5]=r.y,S[L+O+6]=r.z,S[L+O+7]=0),m===!0&&(r.fromBufferAttribute(C,U),S[L+O+8]=r.x,S[L+O+9]=r.y,S[L+O+10]=r.z,S[L+O+11]=C.itemSize===4?r.w:1)}}h={count:u,texture:_,size:new st(M,T)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<f.length;m++)d+=f[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",f)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Wb(n,t,e,i,r){let s=new WeakMap;function o(f){let c=r.render.frame,u=f.geometry,h=t.get(f,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),s.get(f)!==c&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),s.set(f,c))),f.isSkinnedMesh){let d=f.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function l(f){let c=f.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var Xb={[Yd]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[jd]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[$d]:"AGX_TONE_MAPPING",[Kd]:"NEUTRAL_TONE_MAPPING",[Jd]:"CUSTOM_TONE_MAPPING"};function qb(n,t,e,i,r,s){let o=new Un(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,f=null,c=new We;c.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new jf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ge(c,u),d=new wr(-1,1,1,-1,0,1),p=null,m=null,x=!1,g,y=null,v=[],M=!1,T=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(S,_)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let _=o.width,b=o.height;v.length>0&&a===null&&(a=new Un(_,b,{type:Ar,depthBuffer:!1,stencilBuffer:!1}),l=new Un(_,b,{type:Ar,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&v.some(w=>w.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&f===null&&(f=new ir(_,b),s===!0&&(f.format=jr,f.type=Wo)),o.dispose(),o.depthTexture=E?f:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let w=0;w<v.length;w++){let A=v[w];A.setSize&&A.setSize(_,b),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(f)}},this.begin=function(S,_){if(x||S.toneMapping===Zr&&v.length===0)return!1;if(y=_,_!==null){let b=_.width,E=_.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Zr,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,x=!0;let _=performance.now(),b=(_-T)/1e3;T=_;let E=o,w=a;for(let A=0;A<v.length;A++){let R=v[A];R.enabled!==!1&&(R.render(S,w,E,b),R.needsSwap!==!1&&(E=w,w=w===a?l:a))}if(p!==S.outputColorSpace||m!==S.toneMapping){p=S.outputColorSpace,m=S.toneMapping,u.defines={},Ee.getTransfer(p)===ke&&(u.defines.SRGB_TRANSFER="");let A=Xb[m];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(y),S.render(h,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),c.dispose(),u.dispose()}}var yg=new dn,_g=new ir(1,1),vg=new Sl(1),Mg=new gl,bg=new Bf,Sg=new bl,$2=[],K2=[],Q2=new Float32Array(16),tg=new Float32Array(9),eg=new Float32Array(4);function u0(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=$2[r];if(s===void 0&&(s=new Float32Array(r),$2[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qu(n,t){let e=K2[t];e===void 0&&(e=new Int32Array(t),K2[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2fv(this.addr,t),Ln(e,t)}}function jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;n.uniform3fv(this.addr,t),Ln(e,t)}}function Jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4fv(this.addr,t),Ln(e,t)}}function $b(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,i))return;eg.set(i),n.uniformMatrix2fv(this.addr,!1,eg),Ln(e,i)}}function Kb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,i))return;tg.set(i),n.uniformMatrix3fv(this.addr,!1,tg),Ln(e,i)}}function Qb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(Pn(e,i))return;Q2.set(i),n.uniformMatrix4fv(this.addr,!1,Q2),Ln(e,i)}}function tS(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2iv(this.addr,t),Ln(e,t)}}function nS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;n.uniform3iv(this.addr,t),Ln(e,t)}}function iS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4iv(this.addr,t),Ln(e,t)}}function rS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2uiv(this.addr,t),Ln(e,t)}}function oS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;n.uniform3uiv(this.addr,t),Ln(e,t)}}function aS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4uiv(this.addr,t),Ln(e,t)}}function th(n){return n.version===0&&(n.compareFunction=fp,n.needsUpdate=!0),n}function lS(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=th(_g):s=yg,e.setTexture2D(t||s,r)}function cS(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||bg,r)}function fS(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=th(vg):s=Sg,e.setTextureCube(t||s,r)}function uS(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Mg,r)}function hS(n){switch(n){case 5126:return Yb;case 35664:return Zb;case 35665:return jb;case 35666:return Jb;case 35674:return $b;case 35675:return Kb;case 35676:return Qb;case 5124:case 35670:return tS;case 35667:case 35671:return eS;case 35668:case 35672:return nS;case 35669:case 35673:return iS;case 5125:return rS;case 36294:return sS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return lS;case 35679:case 36299:case 36307:return cS;case 35680:case 36300:case 36308:case 36293:return fS;case 36289:case 36303:case 36311:case 36292:return uS}}function dS(n,t){n.uniform1fv(this.addr,t)}function pS(n,t){let e=u0(t,this.size,2);n.uniform2fv(this.addr,e)}function mS(n,t){let e=u0(t,this.size,3);n.uniform3fv(this.addr,e)}function gS(n,t){let e=u0(t,this.size,4);n.uniform4fv(this.addr,e)}function xS(n,t){let e=u0(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yS(n,t){let e=u0(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _S(n,t){let e=u0(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vS(n,t){n.uniform1iv(this.addr,t)}function MS(n,t){n.uniform2iv(this.addr,t)}function bS(n,t){n.uniform3iv(this.addr,t)}function SS(n,t){n.uniform4iv(this.addr,t)}function wS(n,t){n.uniform1uiv(this.addr,t)}function TS(n,t){n.uniform2uiv(this.addr,t)}function AS(n,t){n.uniform3uiv(this.addr,t)}function ES(n,t){n.uniform4uiv(this.addr,t)}function RS(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=th(_g):o=yg;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function CS(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||bg,s[o])}function IS(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=th(vg):o=Sg;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function PS(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Mg,s[o])}function LS(n){switch(n){case 5126:return dS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return xS;case 35675:return yS;case 35676:return _S;case 5124:case 35670:return vS;case 35667:case 35671:return MS;case 35668:case 35672:return bS;case 35669:case 35673:return SS;case 5125:return wS;case 36294:return TS;case 36295:return AS;case 36296:return ES;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return IS;case 36289:case 36303:case 36311:case 36292:return PS}}var wp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hS(e.type)}},Tp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=LS(e.type)}},Ap=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Mp=/(\w+)(\])?(\[|\.)?/g;function ng(n,t){n.seq.push(t),n.map[t.id]=t}function DS(n,t,e){let i=n.name,r=i.length;for(Mp.lastIndex=0;;){let s=Mp.exec(i),o=Mp.lastIndex,a=s[1],l=s[2]==="]",f=s[3];if(l&&(a=a|0),f===void 0||f==="["&&o+2===r){ng(e,f===void 0?new wp(a,n,t):new Tp(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ap(a),ng(e,u)),e=u}}}var l0=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);DS(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function ig(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var NS=37297,US=0;function FS(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var rg=new le;function OS(n){Ee._getMatrix(rg,Ee.workingColorSpace,n);let t=`mat3( ${rg.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case dl:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+FS(n.getShaderSource(t),a)}else return s}function kS(n,t){let e=OS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BS={[Yd]:"Linear",[Zd]:"Reinhard",[jd]:"Cineon",[Vo]:"ACESFilmic",[$d]:"AgX",[Kd]:"Neutral",[Jd]:"Custom"};function zS(n,t){let e=BS[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ju=new N;function GS(){Ee.getLuminanceCoefficients(Ju);let n=Ju.x.toFixed(4),t=Ju.y.toFixed(4),e=Ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function HS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function WS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function tc(n){return n!==""}function og(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ag(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var XS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ep(n){return n.replace(XS,qS)}function qS(n,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ep(e)}var YS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(n){return n.replace(YS,ZS)}function ZS(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var jS={[Ss]:"SHADOWMAP_TYPE_PCF",[r0]:"SHADOWMAP_TYPE_VSM"};function JS(n){return jS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $S={[Qs]:"ENVMAP_MODE_REFRACTION"};function KS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$S[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QS={[cu]:"ENVMAP_BLENDING_MULTIPLY",[b2]:"ENVMAP_BLENDING_MIX",[S2]:"ENVMAP_BLENDING_ADD"};function t5(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":QS[n.combine]||"ENVMAP_BLENDING_NONE"}function e5(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=JS(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=KS(e),u=t5(e),h=VS(e),d=HS(s),p=r.createProgram(),m,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tc).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tc).join(`
`),x.length>0&&(x+=`
`)):(m=[cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),x=[cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zr?"#define TONE_MAPPING":"",e.toneMapping!==Zr?me.tonemapping_pars_fragment:"",e.toneMapping!==Zr?zS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,kS("linearToOutputTexel",e.outputColorSpace),GS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tc).join(`
`)),o=Ep(o),o=og(o,e),o=ag(o,e),a=Ep(a),a=og(a,e),a=ag(a,e),o=lg(o),a=lg(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+m+o,v=g+x+a,M=ig(r,r.VERTEX_SHADER,y),T=ig(r,r.FRAGMENT_SHADER,v);r.attachShader(p,M),r.attachShader(p,T),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(w){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(p)||"",R=r.getShaderInfoLog(M)||"",C=r.getShaderInfoLog(T)||"",L=A.trim(),U=R.trim(),O=C.trim(),F=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,T);else{let G=sg(r,M,"vertex"),j=sg(r,T,"fragment");ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+G+`
`+j)}else L!==""?Kt("WebGLProgram: Program Info Log:",L):(U===""||O==="")&&(W=!1);W&&(w.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:x}})}r.deleteShader(M),r.deleteShader(T),_=new l0(r,p),b=WS(r,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,NS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=US++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var n5=0,Rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cp(t),e.set(t,i)),i}},Cp=class{constructor(t){this.id=n5++,this.code=t,this.usedTimes=0}};function i5(n){return n===to||n===jl||n===Jl}function r5(n,t,e,i,r,s){let o=new xl,a=new Rp,l=new Set,f=[],c=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,E,w,A,R){let C=w.fog,L=A.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||U,O),W=h[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=j!==void 0?j.length:0,it=0;L.morphAttributes.position!==void 0&&(it=1),L.morphAttributes.normal!==void 0&&(it=2),L.morphAttributes.color!==void 0&&(it=3);let wt,Y,at,dt;if(W){let Lt=Kr[W];wt=Lt.vertexShader,Y=Lt.fragmentShader}else{wt=_.vertexShader,Y=_.fragmentShader;let Lt=a.getVertexShaderStage(_),de=a.getFragmentShaderStage(_);a.update(_,Lt,de),at=Lt.id,dt=de.id}let yt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Vt=A.isInstancedMesh===!0,Oe=A.isBatchedMesh===!0,jt=!!_.map,ce=!!_.matcap,Se=!!F,et=Se&&F.isPMREMTexture===!0,bt=!!_.aoMap,_t=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,Ct=!!_.normalMap,fe=!!_.displacementMap,Jt=!!_.emissiveMap,_e=!!_.metalnessMap,Te=!!_.roughnessMap,De=_.anisotropy>0,z=_.clearcoat>0,_n=_.diffuseRoughness>0,ve=_.dispersion>0,Ve=_.retroreflectivity>0,vt=_.iridescence>0,ln=_.sheen>0,ee=_.transmission>0,ae=De&&!!_.anisotropyMap,D=z&&!!_.clearcoatMap,I=z&&!!_.clearcoatNormalMap,V=z&&!!_.clearcoatRoughnessMap,lt=_n&&!!_.diffuseRoughnessMap,rt=vt&&!!_.iridescenceMap,Mt=vt&&!!_.iridescenceThicknessMap,At=ln&&!!_.sheenColorMap,tt=ln&&!!_.sheenRoughnessMap,nt=!!_.specularMap,St=!!_.specularColorMap,Ft=!!_.specularIntensityMap,k=ee&&!!_.transmissionMap,Q=ee&&!!_.thicknessMap,ct=!!_.gradientMap,xt=!!_.alphaMap,It=_.alphaTest>0,Pt=!!_.alphaHash,re=!!_.extensions,ft=Zr;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let ue=et?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Wt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:Y,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Oe,batchingColor:Oe&&A._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&A.instanceColor!==null,instancingMorph:Vt&&A.morphTexture!==null,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:jt,matcap:ce,envMap:Se,envMapMode:Se&&F.mapping,envMapPMREM:et,envMapMaxLod:et?ue.length-1:null,envMapSize:et?ue[0].width:null,aoMap:bt,lightMap:_t,bumpMap:Ut,normalMap:Ct,displacementMap:fe,emissiveMap:Jt,normalMapObjectSpace:Ct&&_.normalMapType===E2,normalMapTangentSpace:Ct&&_.normalMapType===$l,packedNormalMap:Ct&&_.normalMapType===$l&&i5(_.normalMap.format),metalnessMap:_e,roughnessMap:Te,anisotropy:De,anisotropyMap:ae,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:I,clearcoatRoughnessMap:V,diffuseRoughness:_n,diffuseRoughnessMap:lt,dispersion:ve,retroreflection:Ve,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:ln,sheenColorMap:At,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:St,specularIntensityMap:Ft,transmission:ee,transmissionMap:k,thicknessMap:Q,gradientMap:ct,opaque:_.transparent===!1&&_.blending===s0&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:Pt,combine:_.combine,mapUv:jt&&d(_.map.channel),aoMapUv:bt&&d(_.aoMap.channel),lightMapUv:_t&&d(_.lightMap.channel),bumpMapUv:Ut&&d(_.bumpMap.channel),normalMapUv:Ct&&d(_.normalMap.channel),displacementMapUv:fe&&d(_.displacementMap.channel),emissiveMapUv:Jt&&d(_.emissiveMap.channel),metalnessMapUv:_e&&d(_.metalnessMap.channel),roughnessMapUv:Te&&d(_.roughnessMap.channel),anisotropyMapUv:ae&&d(_.anisotropyMap.channel),clearcoatMapUv:D&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:St&&d(_.specularColorMap.channel),specularIntensityMapUv:Ft&&d(_.specularIntensityMap.channel),transmissionMapUv:k&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:xt&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ct||De),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(jt||xt),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:jt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===ke,decodeVideoTextureEmissive:Jt&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_i,flipSided:_.side===Gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(x(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=h[_.type],E;if(b){let w=Kr[b];E=W2.clone(w.uniforms)}else E=_.uniforms;return E}function v(_,b){let E=c.get(b);return E!==void 0?++E.usedTimes:(E=new e5(n,b,_,r),f.push(E),c.set(b,E)),E}function M(_){if(--_.usedTimes===0){let b=f.indexOf(_);f[b]=f[f.length-1],f.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:f,dispose:S}}function s5(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function o5(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function fg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ug(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,m,x,g){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=o(h),y.groupOrder=m,y.renderOrder=h.renderOrder,y.z=x,y.group=g),t++,y}function l(h,d,p,m,x,g,y){y.reversedDepth===!0&&(x=-x);let v=a(h,d,p,m,x,g);p.transmission>0?i.push(v):p.transparent===!0?r.push(v):e.push(v)}function f(h,d,p,m,x,g){let y=a(h,d,p,m,x,g);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function c(h,d){e.length>1&&e.sort(h||o5),i.length>1&&i.sort(d||fg),r.length>1&&r.sort(d||fg)}function u(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:f,finish:u,sort:c}}function a5(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new ug,n.set(i,[o])):r>=s.length?(o=new ug,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function l5(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Xt};break;case"SpotLight":e={position:new N,direction:new N,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function c5(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var f5=0;function u5(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h5(n){let t=new l5,e=c5(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new N,s=new ie,o=new ie;function a(f){let c=0,u=0,h=0,d=0,p=0,m=0,x=0,g=0,y=0,v=0,M=0,T=0,S=0,_=0,b=0,E=0;f.sort(u5);for(let A=0,R=f.length;A<R;A++){let C=f[A],L=C.color,U=C.intensity,O=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===to?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=L.r*U,u+=L.g*U,h+=L.b*U;else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=F;let Z=G.getViewportCount();for(let it=0;it<Z;it++)i.sunShadowMatrix[m+it]=G.getMatrix(it),i.sunShadowCascade[m+it]=G._cascadeData[it];m+=Z,p++}i.sun[d]=W,d++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.directionalShadow[x]=j,i.directionalShadowMap[x]=F,i.directionalShadowMatrix[x]=C.shadow.matrix,T++}i.directional[x]=W,x++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(L).multiplyScalar(U),W.distance=O,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[y]=W;let G=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,G.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[y]=G.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=F,_++}y++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(L).multiplyScalar(U),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[v]=W,v++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let G=C.shadow,j=e.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=W,g++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(U),W.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[M]=W,M++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=h;let w=i.hash;(w.sunLength!==d||w.directionalLength!==x||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==v||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=x,i.spot.length=y,i.rectArea.length=v,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,w.sunLength=d,w.directionalLength=x,w.pointLength=g,w.spotLength=y,w.rectAreaLength=v,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=b,i.version=f5++)}function l(f,c){let u=0,h=0,d=0,p=0,m=0,x=0,g=c.matrixWorldInverse;for(let y=0,v=f.length;y<v;y++){let M=f[y];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function hg(n){let t=new h5(n),e=[],i=[],r=[];function s(u){c.camera=u,e.length=0,i.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function f(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:f,pushLight:o,pushShadow:a}}function d5(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new hg(n),t.set(r,[a])):s>=o.length?(a=new hg(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var p5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m5=`uniform sampler2D shadow_pass;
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
}`,g5=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],x5=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],dg=new ie,Ql=new N,bp=new N;function y5(n,t,e){let i=new Ys,r=new st,s=new st,o=new Ce,a=new Jf,l=new $f,f={},c=e.maxTextureSize,u={[Ks]:Gn,[Gn]:Ks,[_i]:_i},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:p5,fragmentShader:m5}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ge(p,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(S,_,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===i2&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(zo),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=S.length;L<U;L++){let O=S[L],F=O.shadow;if(F===void 0){Kt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let W=F.getFrameExtents();r.multiply(W),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,F.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===r0){if(O.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Un(r.x,r.y,{format:to,type:Ar,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new ir(r.x,r.y,Kn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=qr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on}else O.isPointLight?(F.map=new ec(r.x),F.map.depthTexture=new Sl(r.x,Tr)):(F.map=new Un(r.x,r.y),F.map.depthTexture=new ir(r.x,r.y,Tr)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=qr,this.type===Ss?(F.map.depthTexture.compareFunction=G?cp:lp,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let j=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,b);let Z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let it=0;it<j;it++){let wt=F.getCamera(it);if(O.isPointLight){let Y=F.camera,at=F.matrix,dt=O.distance||Y.far;dt!==Y.far&&(Y.far=dt,Y.updateProjectionMatrix()),Ql.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Ql),bp.copy(Y.position),bp.add(g5[it]),Y.up.copy(x5[it]),Y.lookAt(bp),Y.updateMatrixWorld(),at.makeTranslation(-Ql.x,-Ql.y,-Ql.z),dg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dg,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,it),n.clear();else{it===0&&(n.setRenderTarget(F.map),n.clear());let Y=F.getViewport(it);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),R.viewport(o)}i=F.getFrustum(it),M(_,b,wt,O,Z,this.type)}F.isPointLightShadow!==!0&&this.type===r0&&y(F,b),F.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(E,w,A)};function y(S,_){let b=t.update(m);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(r.x,r.y,{format:to,type:Ar}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,m,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,b,d,m,null)}function v(S,_,b,E){let w=null,A=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=w.uuid,C=_.uuid,L=f[R];L===void 0&&(L={},f[R]=L);let U=L[C];U===void 0&&(U=w.clone(),L[C]=U,_.addEventListener("dispose",T)),w=U}if(w.visible=_.visible,w.wireframe=_.wireframe,E===r0?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:u[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=b}return w}function M(S,_,b,E,w,A){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===r0)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=t.update(S),U=S.material;if(Array.isArray(U)){let O=L.groups;for(let F=0,W=O.length;F<W;F++){let G=O[F],j=U[G.materialIndex];if(j&&j.visible){let Z=v(S,j,E,A);S.onBeforeShadow(n,S,_,b,L,Z,G),n.renderBufferDirect(b,null,L,Z,S,G),S.onAfterShadow(n,S,_,b,L,Z,G)}}}else if(U.visible){let O=v(S,U,E,A);S.onBeforeShadow(n,S,_,b,L,O,null),n.renderBufferDirect(b,null,L,O,S,null),S.onAfterShadow(n,S,_,b,L,O,null)}}let C=S.children;for(let L=0,U=C.length;L<U;L++)M(C[L],_,b,E,w,A)}function T(S){S.target.removeEventListener("dispose",T);for(let b in f){let E=f[b],w=S.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function _5(n,t){function e(){let k=!1,Q=new Ce,ct=null,xt=new Ce(0,0,0,0);return{setMask:function(It){ct!==It&&!k&&(n.colorMask(It,It,It,It),ct=It)},setLocked:function(It){k=It},setClear:function(It,Pt,re,ft,ue){ue===!0&&(It*=ft,Pt*=ft,re*=ft),Q.set(It,Pt,re,ft),xt.equals(Q)===!1&&(n.clearColor(It,Pt,re,ft),xt.copy(Q))},reset:function(){k=!1,ct=null,xt.set(-1,0,0,0)}}}function i(){let k=!1,Q=!1,ct=null,xt=null,It=null;return{setReversed:function(Pt){if(Q!==Pt){let re=t.get("EXT_clip_control");Pt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Q=Pt;let ft=It;It=null,this.setClear(ft)}},getReversed:function(){return Q},setTest:function(Pt){Pt?pt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!k&&(n.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(Q&&(Pt=O2[Pt]),xt!==Pt){switch(Pt){case Rf:n.depthFunc(n.NEVER);break;case Cf:n.depthFunc(n.ALWAYS);break;case If:n.depthFunc(n.LESS);break;case Oa:n.depthFunc(n.LEQUAL);break;case Pf:n.depthFunc(n.EQUAL);break;case Lf:n.depthFunc(n.GEQUAL);break;case Df:n.depthFunc(n.GREATER);break;case Nf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Pt}},setLocked:function(Pt){k=Pt},setClear:function(Pt){It!==Pt&&(It=Pt,Q&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){k=!1,ct=null,xt=null,It=null,Q=!1}}}function r(){let k=!1,Q=null,ct=null,xt=null,It=null,Pt=null,re=null,ft=null,ue=null;return{setTest:function(Wt){k||(Wt?pt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Wt){Q!==Wt&&!k&&(n.stencilMask(Wt),Q=Wt)},setFunc:function(Wt,Lt,de){(ct!==Wt||xt!==Lt||It!==de)&&(n.stencilFunc(Wt,Lt,de),ct=Wt,xt=Lt,It=de)},setOp:function(Wt,Lt,de){(Pt!==Wt||re!==Lt||ft!==de)&&(n.stencilOp(Wt,Lt,de),Pt=Wt,re=Lt,ft=de)},setLocked:function(Wt){k=Wt},setClear:function(Wt){ue!==Wt&&(n.clearStencil(Wt),ue=Wt)},reset:function(){k=!1,Q=null,ct=null,xt=null,It=null,Pt=null,re=null,ft=null,ue=null}}}let s=new e,o=new i,a=new r,l={},f=new WeakMap,c={},u={},h={},d=new WeakMap,p=[],m=null,x=!1,g=null,y=null,v=null,M=null,T=null,S=null,_=null,b=new Xt(0,0,0),E=0,w=!1,A=null,R=null,C=null,L=null,U=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=W>=2);let j=null,Z={},it=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Y=new Ce().fromArray(it),at=new Ce().fromArray(wt);function dt(k,Q,ct,xt){let It=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(k,Pt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<ct;re++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(Q+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Pt}let yt={};yt[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(Oa),Ct(!1),fe(Vd),pt(n.CULL_FACE),_t(zo);function pt(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function Vt(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function Oe(k,Q){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[k]===Q?!1:(n.bindFramebuffer(k,Q),h[k]=Q,!0)}function jt(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function ce(k,Q){let ct=p,xt=!1;if(k){ct=d.get(Q),ct===void 0&&(ct=[],d.set(Q,ct));let It=k.textures;if(ct.length!==It.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,re=It.length;Pt<re;Pt++)ct[Pt]=n.COLOR_ATTACHMENT0+Pt;ct.length=It.length,xt=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,xt=!0);xt&&n.drawBuffers(ct)}function Se(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let et={[Go]:n.FUNC_ADD,[s2]:n.FUNC_SUBTRACT,[o2]:n.FUNC_REVERSE_SUBTRACT};et[a2]=n.MIN,et[l2]=n.MAX;let bt={[c2]:n.ZERO,[f2]:n.ONE,[u2]:n.SRC_COLOR,[Xd]:n.SRC_ALPHA,[x2]:n.SRC_ALPHA_SATURATE,[m2]:n.DST_COLOR,[d2]:n.DST_ALPHA,[h2]:n.ONE_MINUS_SRC_COLOR,[qd]:n.ONE_MINUS_SRC_ALPHA,[g2]:n.ONE_MINUS_DST_COLOR,[p2]:n.ONE_MINUS_DST_ALPHA,[y2]:n.CONSTANT_COLOR,[_2]:n.ONE_MINUS_CONSTANT_COLOR,[v2]:n.CONSTANT_ALPHA,[M2]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(k,Q,ct,xt,It,Pt,re,ft,ue,Wt){if(k===zo){x===!0&&(Vt(n.BLEND),x=!1);return}if(x===!1&&(pt(n.BLEND),x=!0),k!==r2){if(k!==g||Wt!==w){if((y!==Go||T!==Go)&&(n.blendEquation(n.FUNC_ADD),y=Go,T=Go),Wt)switch(k){case s0:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case o0:n.blendFunc(n.ONE,n.ONE);break;case Hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",k);break}else switch(k){case s0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case o0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hd:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",k);break}v=null,M=null,S=null,_=null,b.set(0,0,0),E=0,g=k,w=Wt}return}It=It||Q,Pt=Pt||ct,re=re||xt,(Q!==y||It!==T)&&(n.blendEquationSeparate(et[Q],et[It]),y=Q,T=It),(ct!==v||xt!==M||Pt!==S||re!==_)&&(n.blendFuncSeparate(bt[ct],bt[xt],bt[Pt],bt[re]),v=ct,M=xt,S=Pt,_=re),(ft.equals(b)===!1||ue!==E)&&(n.blendColor(ft.r,ft.g,ft.b,ue),b.copy(ft),E=ue),g=k,w=!1}function Ut(k,Q){k.side===_i?Vt(n.CULL_FACE):pt(n.CULL_FACE);let ct=k.side===Gn;Q&&(ct=!ct),Ct(ct),k.blending===s0&&k.transparent===!1?_t(zo):_t(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let xt=k.stencilWrite;a.setTest(xt),xt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_e(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(k){A!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),A=k)}function fe(k){k!==e2?(pt(n.CULL_FACE),k!==R&&(k===Vd?n.cullFace(n.BACK):k===n2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),R=k}function Jt(k){k!==C&&(F&&n.lineWidth(k),C=k)}function _e(k,Q,ct){k?(pt(n.POLYGON_OFFSET_FILL),(L!==Q||U!==ct)&&(L=Q,U=ct,o.getReversed()&&(Q=-Q,ct=-ct),n.polygonOffset(Q,ct))):Vt(n.POLYGON_OFFSET_FILL)}function Te(k){k?pt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function De(k){k===void 0&&(k=n.TEXTURE0+O-1),j!==k&&(n.activeTexture(k),j=k)}function z(k,Q,ct){ct===void 0&&(j===null?ct=n.TEXTURE0+O-1:ct=j);let xt=Z[ct];xt===void 0&&(xt={type:void 0,texture:void 0},Z[ct]=xt),(xt.type!==k||xt.texture!==Q)&&(j!==ct&&(n.activeTexture(ct),j=ct),n.bindTexture(k,Q||yt[k]),xt.type=k,xt.texture=Q)}function _n(){let k=Z[j];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Ve(){try{n.compressedTexImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function vt(){try{n.texSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function ln(){try{n.texSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function D(){try{n.texStorage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function I(){try{n.texStorage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function V(){try{n.texImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function lt(){try{n.texImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function rt(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function Mt(k,Q){u[k]!==Q&&(n.pixelStorei(k,Q),u[k]=Q)}function At(k){Y.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function tt(k){at.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),at.copy(k))}function nt(k,Q){let ct=f.get(Q);ct===void 0&&(ct=new WeakMap,f.set(Q,ct));let xt=ct.get(k);xt===void 0&&(xt=n.getUniformBlockIndex(Q,k.name),n.uniformBlockBinding(Q,xt,xt),ct.set(k,xt))}function St(k,Q,ct){let It=f.get(Q).get(k);l[It]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,ct),l[It]=ct)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},j=null,Z={},h={},l={},d=new WeakMap,p=[],m=null,x=!1,g=null,y=null,v=null,M=null,T=null,S=null,_=null,b=new Xt(0,0,0),E=0,w=!1,A=null,R=null,C=null,L=null,U=null,Y.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:Vt,bindFramebuffer:Oe,getBoundFramebuffer:jt,drawBuffers:ce,useProgram:Se,setBlending:_t,setMaterial:Ut,setFlipSided:Ct,setCullFace:fe,setLineWidth:Jt,setPolygonOffset:_e,setScissorTest:Te,activeTexture:De,bindTexture:z,unbindTexture:_n,compressedTexImage2D:ve,compressedTexImage3D:Ve,texImage2D:V,texImage3D:lt,pixelStorei:Mt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:St,texStorage2D:D,texStorage3D:I,texSubImage2D:vt,texSubImage3D:ln,compressedTexSubImage2D:ee,compressedTexSubImage3D:ae,scissor:At,viewport:tt,reset:Ft}}function v5(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new st,c=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,m=new FinalizationRegistry(D=>p.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,I){return x?new OffscreenCanvas(D,I):pl("canvas")}function y(D,I,V){let lt=1,rt=ae(D);if((rt.width>V||rt.height>V)&&(lt=V/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Mt=Math.floor(lt*rt.width),At=Math.floor(lt*rt.height);h===void 0&&(h=g(Mt,At));let tt=I?g(Mt,At):h;return tt.width=Mt,tt.height=At,tt.getContext("2d").drawImage(D,0,0,Mt,At),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+At+")."),tt}else return"data"in D&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function v(D){return D.type===Kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(D,I,V,lt,rt,Mt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let At;lt&&(At=t.get("EXT_texture_norm16"),At||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=I;if(I===n.RED&&(V===n.FLOAT&&(tt=n.R32F),V===n.HALF_FLOAT&&(tt=n.R16F),V===n.UNSIGNED_BYTE&&(tt=n.R8),V===n.UNSIGNED_SHORT&&At&&(tt=At.R16_EXT),V===n.SHORT&&At&&(tt=At.R16_SNORM_EXT)),I===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.R8UI),V===n.UNSIGNED_SHORT&&(tt=n.R16UI),V===n.UNSIGNED_INT&&(tt=n.R32UI),V===n.BYTE&&(tt=n.R8I),V===n.SHORT&&(tt=n.R16I),V===n.INT&&(tt=n.R32I)),I===n.RG&&(V===n.FLOAT&&(tt=n.RG32F),V===n.HALF_FLOAT&&(tt=n.RG16F),V===n.UNSIGNED_BYTE&&(tt=n.RG8),V===n.UNSIGNED_SHORT&&At&&(tt=At.RG16_EXT),V===n.SHORT&&At&&(tt=At.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RG8UI),V===n.UNSIGNED_SHORT&&(tt=n.RG16UI),V===n.UNSIGNED_INT&&(tt=n.RG32UI),V===n.BYTE&&(tt=n.RG8I),V===n.SHORT&&(tt=n.RG16I),V===n.INT&&(tt=n.RG32I)),I===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),V===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),V===n.UNSIGNED_INT&&(tt=n.RGB32UI),V===n.BYTE&&(tt=n.RGB8I),V===n.SHORT&&(tt=n.RGB16I),V===n.INT&&(tt=n.RGB32I)),I===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),V===n.UNSIGNED_INT&&(tt=n.RGBA32UI),V===n.BYTE&&(tt=n.RGBA8I),V===n.SHORT&&(tt=n.RGBA16I),V===n.INT&&(tt=n.RGBA32I)),I===n.RGB&&(V===n.UNSIGNED_SHORT&&At&&(tt=At.RGB16_EXT),V===n.SHORT&&At&&(tt=At.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),I===n.RGBA){let nt=Mt?dl:Ee.getTransfer(rt);V===n.FLOAT&&(tt=n.RGBA32F),V===n.HALF_FLOAT&&(tt=n.RGBA16F),V===n.UNSIGNED_BYTE&&(tt=nt===ke?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&At&&(tt=At.RGBA16_EXT),V===n.SHORT&&At&&(tt=At.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(D,I){let V;return D?I===null||I===Tr||I===Wo?V=n.DEPTH24_STENCIL8:I===Kn?V=n.DEPTH32F_STENCIL8:I===a0&&(V=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Tr||I===Wo?V=n.DEPTH_COMPONENT24:I===Kn?V=n.DEPTH_COMPONENT32F:I===a0&&(V=n.DEPTH_COMPONENT16),V}function b(D,I){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==on&&D.minFilter!==Bn?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function E(D){let I=new WeakRef(D);i.get(D).__ref=I,p.add(I),m.register(D,I,I)}function w(D){let I=i.get(D).__ref;I!==void 0&&(p.delete(I),m.unregister(I))}function A(D){C(D.target)}function R(D){L(D.target)}function C(D){D.removeEventListener("dispose",A),w(D),O(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",R),w(D),W(D)}function U(){for(let D of p){let I=D.deref();I!==void 0&&(I.isRenderTarget===!0?L(I):C(I))}p.clear(),u.clear()}function O(D){let I=i.get(D);if(I.__webglInit===void 0)return;let V=D.source,lt=d.get(V);if(lt){let rt=lt[I.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&F(D),Object.keys(lt).length===0&&d.delete(V)}i.remove(D)}function F(D){let I=i.get(D);n.deleteTexture(I.__webglTexture);let V=D.source,lt=d.get(V);delete lt[I.__cacheKey],o.memory.textures--}function W(D){let I=i.get(D);I.__depthDisposeCallback&&I.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&C(V),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(I.__webglFramebuffer[rt]))for(let Mt=0;Mt<I.__webglFramebuffer[rt].length;Mt++)n.deleteFramebuffer(I.__webglFramebuffer[rt][Mt]);else n.deleteFramebuffer(I.__webglFramebuffer[rt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[rt])}else{if(Array.isArray(I.__webglFramebuffer))for(let rt=0;rt<I.__webglFramebuffer.length;rt++)n.deleteFramebuffer(I.__webglFramebuffer[rt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let rt=0;rt<I.__webglColorRenderbuffer.length;rt++)I.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[rt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let lt=D.textures;for(let rt=0,Mt=lt.length;rt<Mt;rt++){let At=i.get(lt[rt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(lt[rt])}i.remove(D)}let G=0;function j(){G=0}function Z(){return G}function it(D){G=D}function wt(){let D=G;return D>=r.maxTextures&&Kt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,D}function Y(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.mipmapsAutoUpdate),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function at(D,I){let V=i.get(D);if(D.isVideoTexture&&ln(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let lt=D.image;if(lt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(V,D,I);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+I)}function dt(D,I){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){_t(V,D,I);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+I)}function yt(D,I){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){_t(V,D,I);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+I)}function pt(D,I){let V=i.get(D);if(D.version>0&&V.__version!==D.version){Ut(V,D,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+I)}let Vt={[Ws]:n.REPEAT,[Wr]:n.CLAMP_TO_EDGE,[Uf]:n.MIRRORED_REPEAT},Oe={[on]:n.NEAREST,[fu]:n.NEAREST_MIPMAP_NEAREST,[tp]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[T2]:n.LINEAR_MIPMAP_NEAREST,[Ho]:n.LINEAR_MIPMAP_LINEAR},jt={[C2]:n.NEVER,[fp]:n.ALWAYS,[I2]:n.LESS,[lp]:n.LEQUAL,[P2]:n.EQUAL,[cp]:n.GEQUAL,[L2]:n.GREATER,[D2]:n.NOTEQUAL};function ce(D,I){let V=I.magFilter,lt=I.minFilter;if(I.type===Kn&&I.format!==qr&&I.format!==jr&&t.has("OES_texture_float_linear")===!1&&((V!==on||lt!==on&&lt!==fu)&&Xr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=on,lt=lt!==on&&lt!==Bn&&I.mipmaps.length>0?fu:on),n.texParameteri(D,n.TEXTURE_WRAP_S,Vt[I.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Vt[I.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Vt[I.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Oe[V]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Oe[lt]),I.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,jt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===on||I.minFilter!==tp&&I.minFilter!==Ho||I.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Se(D,I){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",A),E(I));let lt=I.source,rt=d.get(lt);rt===void 0&&(rt={},d.set(lt,rt));let Mt=Y(I);if(Mt!==D.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[Mt].usedTimes++;let At=rt[D.__cacheKey];At!==void 0&&(rt[D.__cacheKey].usedTimes--,At.usedTimes===0&&F(I)),D.__cacheKey=Mt,D.__webglTexture=rt[Mt].texture}return V}function et(D,I,V){return Math.floor(Math.floor(D/V)/I)}function bt(D,I,V,lt){let Mt=D.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,V,lt,I.data);else{Mt.sort((Ft,k)=>Ft.start-k.start);let At=0;for(let Ft=1;Ft<Mt.length;Ft++){let k=Mt[At],Q=Mt[Ft],ct=k.start+k.count,xt=et(Q.start,I.width,4),It=et(k.start,I.width,4);Q.start<=ct+1&&xt===It&&et(Q.start+Q.count-1,I.width,4)===xt?k.count=Math.max(k.count,Q.start+Q.count-k.start):(++At,Mt[At]=Q)}Mt.length=At+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),St=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Ft=0,k=Mt.length;Ft<k;Ft++){let Q=Mt[Ft],ct=Math.floor(Q.start/4),xt=Math.ceil(Q.count/4),It=ct%I.width,Pt=Math.floor(ct/I.width),re=xt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,It,Pt,re,ft,V,lt,I.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function _t(D,I,V){let lt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(lt=n.TEXTURE_3D);let rt=Se(D,I),Mt=I.source;e.bindTexture(lt,D.__webglTexture,n.TEXTURE0+V);let At=i.get(Mt);if(Mt.version!==At.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ft=Ee.getPrimaries(Ee.workingColorSpace),ue=I.colorSpace===zi?null:Ee.getPrimaries(I.colorSpace),Wt=I.colorSpace===zi||ft===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let nt=y(I.image,!1,r.maxTextureSize);nt=ee(I,nt);let St=s.convert(I.format,I.colorSpace),Ft=s.convert(I.type),k=S(I.internalFormat,St,Ft,I.normalized,I.colorSpace,I.isVideoTexture);ce(lt,I);let Q,ct=I.mipmaps,xt=I.isVideoTexture!==!0,It=At.__version===void 0||rt===!0,Pt=Mt.dataReady,re=b(I,nt);if(I.isDepthTexture)k=_(I.format===jr,I.type),It&&(xt?e.texStorage2D(n.TEXTURE_2D,1,k,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,k,nt.width,nt.height,0,St,Ft,null));else if(I.isDataTexture)if(ct.length>0){xt&&It&&e.texStorage2D(n.TEXTURE_2D,re,k,ct[0].width,ct[0].height);for(let ft=0,ue=ct.length;ft<ue;ft++)Q=ct[ft],xt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,St,Ft,Q.data):e.texImage2D(n.TEXTURE_2D,ft,k,Q.width,Q.height,0,St,Ft,Q.data);I.generateMipmaps=!1}else xt?(It&&e.texStorage2D(n.TEXTURE_2D,re,k,nt.width,nt.height),Pt&&bt(I,nt,St,Ft)):e.texImage2D(n.TEXTURE_2D,0,k,nt.width,nt.height,0,St,Ft,nt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){xt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,k,ct[0].width,ct[0].height,nt.depth);for(let ft=0,ue=ct.length;ft<ue;ft++)if(Q=ct[ft],I.format!==Mi)if(St!==null)if(xt){if(Pt)if(I.layerUpdates.size>0){let Wt=vp(Q.width,Q.height,I.format,I.type);for(let Lt of I.layerUpdates){let de=Q.data.subarray(Lt*Wt/Q.data.BYTES_PER_ELEMENT,(Lt+1)*Wt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Lt,Q.width,Q.height,1,St,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,nt.depth,St,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,k,Q.width,Q.height,nt.depth,0,Q.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,nt.depth,St,Ft,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,k,Q.width,Q.height,nt.depth,0,St,Ft,Q.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{xt&&It&&e.texStorage2D(n.TEXTURE_2D,re,k,ct[0].width,ct[0].height);for(let ft=0,ue=ct.length;ft<ue;ft++)Q=ct[ft],I.format!==Mi?St!==null?xt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,St,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,k,Q.width,Q.height,0,Q.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,St,Ft,Q.data):e.texImage2D(n.TEXTURE_2D,ft,k,Q.width,Q.height,0,St,Ft,Q.data)}else if(I.isDataArrayTexture)if(xt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,k,nt.width,nt.height,nt.depth),Pt)if(I.layerUpdates.size>0){let ft=vp(nt.width,nt.height,I.format,I.type);for(let ue of I.layerUpdates){let Wt=nt.data.subarray(ue*ft/nt.data.BYTES_PER_ELEMENT,(ue+1)*ft/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,nt.width,nt.height,1,St,Ft,Wt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,Ft,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,nt.width,nt.height,nt.depth,0,St,Ft,nt.data);else if(I.isData3DTexture)xt?(It&&e.texStorage3D(n.TEXTURE_3D,re,k,nt.width,nt.height,nt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,Ft,nt.data)):e.texImage3D(n.TEXTURE_3D,0,k,nt.width,nt.height,nt.depth,0,St,Ft,nt.data);else if(I.isFramebufferTexture){if(It)if(xt)e.texStorage2D(n.TEXTURE_2D,re,k,nt.width,nt.height);else{let ft=nt.width,ue=nt.height;for(let Wt=0;Wt<re;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,k,ft,ue,0,St,Ft,null),ft>>=1,ue>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ft){ft.appendChild(nt),u.add(I),ft.onpaint=de=>{let vn=de.changedElements;for(let gr of u)vn.includes(gr.image)&&(gr.needsUpdate=!0)},ft.requestPaint();return}let ue;try{ue=ft.getElementImageDefaultSize(nt)}catch(de){if(de.name!=="InvalidStateError")throw de;ft.requestPaint();return}let Wt=Math.ceil(ue.width),Lt=Math.ceil(ue.height);if(Wt===0||Lt===0)return;(It||D.__width!==Wt||D.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Wt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Wt,D.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Wt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(xt&&It){let ft=ae(ct[0]);e.texStorage2D(n.TEXTURE_2D,re,k,ft.width,ft.height)}for(let ft=0,ue=ct.length;ft<ue;ft++)Q=ct[ft],xt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,St,Ft,Q):e.texImage2D(n.TEXTURE_2D,ft,k,St,Ft,Q);I.generateMipmaps=!1}else if(xt){if(It){let ft=ae(nt);e.texStorage2D(n.TEXTURE_2D,re,k,ft.width,ft.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Ft,nt)}else e.texImage2D(n.TEXTURE_2D,0,k,St,Ft,nt);v(I)&&I.mipmapsAutoUpdate===!0&&M(lt),At.__version=Mt.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Ut(D,I,V){if(I.image.length!==6)return;let lt=Se(D,I),rt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+V);let Mt=i.get(rt);if(rt.version!==Mt.__version||lt===!0){e.activeTexture(n.TEXTURE0+V);let At=Ee.getPrimaries(Ee.workingColorSpace),tt=I.colorSpace===zi?null:Ee.getPrimaries(I.colorSpace),nt=I.colorSpace===zi||At===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let St=I.isCompressedTexture||I.image[0].isCompressedTexture,Ft=I.image[0]&&I.image[0].isDataTexture,k=[];for(let Lt=0;Lt<6;Lt++)!St&&!Ft?k[Lt]=y(I.image[Lt],!0,r.maxCubemapSize):k[Lt]=Ft?I.image[Lt].image:I.image[Lt],k[Lt]=ee(I,k[Lt]);let Q=k[0],ct=s.convert(I.format,I.colorSpace),xt=s.convert(I.type),It=S(I.internalFormat,ct,xt,I.normalized,I.colorSpace),Pt=I.isVideoTexture!==!0,re=Mt.__version===void 0||lt===!0,ft=rt.dataReady,ue=b(I,Q);ce(n.TEXTURE_CUBE_MAP,I);let Wt;if(I.isDepthTexture){if(It=_(I.format===jr,I.type),re)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,Q.width,Q.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,Q.width,Q.height,0,ct,xt,null)}else if(St){Pt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,It,Q.width,Q.height);for(let Lt=0;Lt<6;Lt++){Wt=k[Lt].mipmaps;for(let de=0;de<Wt.length;de++){let vn=Wt[de];I.format!==Mi?ct!==null?Pt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,0,0,vn.width,vn.height,ct,vn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,It,vn.width,vn.height,0,vn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,0,0,vn.width,vn.height,ct,xt,vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de,It,vn.width,vn.height,0,ct,xt,vn.data)}}}else{if(Wt=I.mipmaps,Pt&&re){Wt.length>0&&ue++;let Lt=ae(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,It,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ft){Pt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,k[Lt].width,k[Lt].height,ct,xt,k[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,k[Lt].width,k[Lt].height,0,ct,xt,k[Lt].data);for(let de=0;de<Wt.length;de++){let gr=Wt[de].image[Lt].image;Pt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,0,0,gr.width,gr.height,ct,xt,gr.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,It,gr.width,gr.height,0,ct,xt,gr.data)}}else{Pt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ct,xt,k[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,ct,xt,k[Lt]);for(let de=0;de<Wt.length;de++){let vn=Wt[de];Pt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,0,0,ct,xt,vn.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,de+1,It,ct,xt,vn.image[Lt])}}}v(I)&&I.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Mt.__version=rt.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Ct(D,I,V,lt,rt,Mt){let At=s.convert(V.format,V.colorSpace),tt=s.convert(V.type),nt=S(V.internalFormat,At,tt,V.normalized,V.colorSpace),St=i.get(I),Ft=i.get(V);if(Ft.__renderTarget=I,!St.__hasExternalTextures){let k=Math.max(1,I.width>>Mt),Q=Math.max(1,I.height>>Mt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,nt,k,Q,I.depth,0,At,tt,null):e.texImage2D(rt,Mt,nt,k,Q,0,At,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),vt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,rt,Ft.__webglTexture,0,Ve(I)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,rt,Ft.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(D,I,V){if(n.bindRenderbuffer(n.RENDERBUFFER,D),I.depthBuffer){let lt=I.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,Mt=_(I.stencilBuffer,rt),At=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(I),Mt,I.width,I.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(I),Mt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,D)}else{let lt=I.textures;for(let rt=0;rt<lt.length;rt++){let Mt=lt[rt],At=s.convert(Mt.format,Mt.colorSpace),tt=s.convert(Mt.type),nt=S(Mt.internalFormat,At,tt,Mt.normalized,Mt.colorSpace);vt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(I),nt,I.width,I.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(I),nt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,nt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(D,I,V){let lt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(I.depthTexture);rt.__renderTarget=I;let Mt=lt?I.depthTexture.image[0]:I.depthTexture.image;(!rt.__webglTexture||Mt.width!==I.width||Mt.height!==I.height)&&(Mt.width=I.width,Mt.height=I.height,I.depthTexture.needsUpdate=!0),lt?pt(I.depthTexture,0):at(I.depthTexture,0);let At=rt.__webglTexture,tt=Ve(I),nt=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,St=I.depthTexture.format===jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===qr)vt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,nt,At,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,St,nt,At,0);else if(I.depthTexture.format===jr)vt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,nt,At,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,St,nt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(D){let I=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let lt=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),lt){let rt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),I.__depthDisposeCallback=rt}I.__boundDepthTexture=lt}if(D.depthTexture&&!I.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)Jt(I.__webglFramebuffer[lt],D,lt);else D.texture.mipmaps.length>0?Jt(I.__webglFramebuffer[0],D,0):Jt(I.__webglFramebuffer,D,0);else if(V){I.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[lt]),I.__webglDepthbuffer[lt]===void 0)I.__webglDepthbuffer[lt]=n.createRenderbuffer(),fe(I.__webglDepthbuffer[lt],D,!1);else{let rt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=I.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Mt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),fe(I.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(D,I,V){let lt=i.get(D);I!==void 0&&Ct(lt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&_e(D)}function De(D){let I=D.texture,V=i.get(D),lt=i.get(I);D.addEventListener("dispose",R),E(D);let rt=D.textures,Mt=D.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=I.version,o.memory.textures++),Mt){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(I.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let nt=0;nt<I.mipmaps.length;nt++)V.__webglFramebuffer[tt][nt]=n.createFramebuffer()}else V.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(I.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<I.mipmaps.length;tt++)V.__webglFramebuffer[tt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(At)for(let tt=0,nt=rt.length;tt<nt;tt++){let St=i.get(rt[tt]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&vt(D)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let nt=rt[tt];V.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let St=s.convert(nt.format,nt.colorSpace),Ft=s.convert(nt.type),k=S(nt.internalFormat,St,Ft,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),Q=Ve(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,k,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),ce(n.TEXTURE_CUBE_MAP,I);for(let tt=0;tt<6;tt++)if(I.mipmaps.length>0)for(let nt=0;nt<I.mipmaps.length;nt++)Ct(V.__webglFramebuffer[tt][nt],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,nt);else Ct(V.__webglFramebuffer[tt],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);v(I)?M(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(At){for(let tt=0,nt=rt.length;tt<nt;tt++){let St=rt[tt],Ft=i.get(St),k=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,Ft.__webglTexture),ce(k,St),Ct(V.__webglFramebuffer,D,St,n.COLOR_ATTACHMENT0+tt,k,0),v(St)&&M(k)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),ce(tt,I),I.mipmaps.length>0)for(let nt=0;nt<I.mipmaps.length;nt++)Ct(V.__webglFramebuffer[nt],D,I,n.COLOR_ATTACHMENT0,tt,nt);else Ct(V.__webglFramebuffer,D,I,n.COLOR_ATTACHMENT0,tt,0);v(I)?M(tt):I.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&_e(D)}function z(D){let I=D.textures;for(let V=0,lt=I.length;V<lt;V++){let rt=I[V];if(v(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=T(D),At=i.get(rt).__webglTexture;e.bindTexture(Mt,At),M(Mt),e.unbindTexture()}}}let _n=[];function ve(D){if(D.samples>0){if(vt(D)===!1){let I=D.textures,V=D.width,lt=D.height,rt=n.COLOR_BUFFER_BIT,Mt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(D),tt=I.length>1;if(tt)for(let St=0;St<I.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<I.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let Ft=i.get(I[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,V,lt,0,0,V,lt,rt,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&_n.push(Mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let St=0;St<I.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let Ft=i.get(I[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ve(D){return Math.min(r.maxSamples,D.samples)}function vt(D){let I=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ln(D){let I=o.render.frame;c.get(D)!==I&&(c.set(D,I),D.update())}function ee(D,I){let V=D.colorSpace,lt=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==hl&&V!==zi&&(Ee.getTransfer(V)===ke?(lt!==Mi||rt!==vi)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",V)),I}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=wt,this.resetTextureUnits=j,this.getTextureUnits=Z,this.setTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=dt,this.setTexture3D=yt,this.setTextureCube=pt,this.rebindTextures=Te,this.setupRenderTarget=De,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=vt,this.dispose=U}function M5(n,t){function e(i,r=zi){let s,o=Ee.getTransfer(r);if(i===vi)return n.UNSIGNED_BYTE;if(i===hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===np)return n.BYTE;if(i===ip)return n.SHORT;if(i===a0)return n.UNSIGNED_SHORT;if(i===uu)return n.INT;if(i===Tr)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Ar)return n.HALF_FLOAT;if(i===op)return n.ALPHA;if(i===ap)return n.RGB;if(i===Mi)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===pu)return n.RED;if(i===mu)return n.RED_INTEGER;if(i===to)return n.RG;if(i===gu)return n.RG_INTEGER;if(i===xu)return n.RGBA_INTEGER;if(i===Xl||i===ql||i===Yl||i===Zl)if(o===ke)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yu||i===_u||i===vu||i===Mu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_u)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bu||i===Su||i===wu||i===Tu||i===Au||i===jl||i===Eu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bu||i===Su)return o===ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tu)return s.COMPRESSED_R11_EAC;if(i===Au)return s.COMPRESSED_SIGNED_R11_EAC;if(i===jl)return s.COMPRESSED_RG11_EAC;if(i===Eu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===ku||i===Bu||i===zu||i===Gu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ru)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Iu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Du)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ou)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ku)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vu||i===Hu||i===Wu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Vu)return o===ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xu||i===qu||i===Jl||i===Yu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var b5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S5=`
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

}`,Ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pn({vertexShader:b5,fragmentShader:S5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Le(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pp=class extends Yr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,f=null,c=null,u=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",x=new Ip,g={},y=e.getContextAttributes(),v=null,M=null,T=[],S=[],_=new st,b=null,E=null,w=new di;w.viewport=new Ce;let A=new di;A.viewport=new Ce;let R=[w,A],C=new lu,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=T[Y];return at===void 0&&(at=new Va,T[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=T[Y];return at===void 0&&(at=new Va,T[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=T[Y];return at===void 0&&(at=new Va,T[Y]=at),at.getHandSpace()};function O(Y){let at=S.indexOf(Y.inputSource);if(at===-1)return;let dt=T[at];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,f||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let Y=0;Y<T.length;Y++){let at=S[Y];at!==null&&(S[Y]=null,T[Y].disconnect(at))}L=null,U=null,x.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(v),d=null,h=null,u=null,r=null,M=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(Y){f=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,yt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?jr:qr,yt=y.stencil?Wo:Tr);let Vt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Vt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Un(h.textureWidth,h.textureHeight,{format:Mi,type:vi,depthTexture:new ir(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Un(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),f=null,o=await r.requestReferenceSpace(a),wt.setContext(r),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Y){for(let at=0;at<Y.removed.length;at++){let dt=Y.removed[at],yt=S.indexOf(dt);yt>=0&&(S[yt]=null,T[yt].disconnect(dt))}for(let at=0;at<Y.added.length;at++){let dt=Y.added[at],yt=S.indexOf(dt);if(yt===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=S.length){S.push(dt),yt=Vt;break}else if(S[Vt]===null){S[Vt]=dt,yt=Vt;break}if(yt===-1)break}let pt=T[yt];pt&&pt.connect(dt)}}function G(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let at=Y.near,dt=Y.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),C.near=A.near=w.near=at,C.far=A.far=w.far=dt,(L!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,U=C.far),C.layers.mask=Y.layers.mask|6,w.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let yt=Y.parent,pt=C.cameras;G(C,yt);for(let Vt=0;Vt<pt.length;Vt++)G(pt[Vt],yt);C.projectionMatrix.copy(w.projectionMatrix),C.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,C,yt)};function j(Y,at,dt){dt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=za*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(Y){return g[Y]};let Z=null;function it(Y,at){if(c=at.getViewerPose(f||o),p=at,c!==null){let dt=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let yt=!1;dt.length!==C.cameras.length&&(C.cameras.length=0,yt=!0);for(let jt=0;jt<dt.length;jt++){let ce=dt[jt],Se=null;if(d!==null)Se=d.getViewport(ce);else{let bt=u.getViewSubImage(h,ce);Se=bt.viewport,jt===0&&(t.setRenderTargetTextures(M,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(M))}let et=R[jt];et===void 0&&(et=new di,et.layers.enable(jt),et.viewport=new Ce,R[jt]=et),et.matrix.fromArray(ce.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ce.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Se.x,Se.y,Se.width,Se.height),jt===0&&(C.matrix.copy(et.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),yt===!0&&C.cameras.push(et)}let pt=r.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let jt=u.getDepthInformation(dt[0]);jt&&jt.isValid&&jt.texture&&x.init(jt,r.renderState)}if(pt&&pt.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let jt=0;jt<dt.length;jt++){let ce=dt[jt].camera;if(ce){let Se=g[ce];Se||(Se=new wl,g[ce]=Se);let et=u.getCameraImage(ce);Se.sourceTexture=et}}}}for(let dt=0;dt<T.length;dt++){let yt=S[dt],pt=T[dt];yt!==null&&pt!==void 0&&pt.update(yt,at,f||o)}Z&&Z(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let wt=new pg;wt.setAnimationLoop(it),this.setAnimationLoop=function(Y){Z=Y},this.dispose=function(){}}},w5=new ie,wg=new le;wg.set(-1,0,0,0,1,0,0,0,1);function T5(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,xp(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),u(x,g)):g.isMeshPhongMaterial?(s(x,g),c(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,M)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),m(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,y,v):g.isSpriteMaterial?f(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Gn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Gn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(x.envMap.value=v,x.envMapRotation.value.setFromMatrix4(w5.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(wg),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,v){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=v*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function f(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let y=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function A5(n,t,e,i){let r={},s={};function o(y,v){let M=v.program;i.uniformBlockBinding(y,M,r[y.id])}function a(y,v){let M=r[y.id];M===void 0&&(p(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",x));let T=v.program;i.updateUBOMapping(y,T);let S=t.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function l(y){let v=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function f(y){let v=r[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,_=M.length;S<_;S++){let b=M[S];if(Array.isArray(b))for(let E=0,w=b.length;E<w;E++)c(b[E],S,E,T);else c(b,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(y,v,M,T){if(h(y,v,M,T)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){let w=_[E],A=m(w,!0);u(w,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function h(y,v,M,T){let S=y.value,_=v+"_"+M;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let b=T[_],E=!1;for(let w=0;w<S.length;w++)d(S[w],b,w)===!0&&(E=!0);return E}return d(S,T,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let T=v[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,T=16;for(let _=0,b=v.length;_<b;_++){let E=Array.isArray(v[_])?v[_]:[v[_]];for(let w=0,A=E.length;w<A;w++){let R=E[w],C=Array.isArray(R.value)?R.value:[R.value],L=Array.isArray(v[_])||Array.isArray(R.value),U=M;for(let F=0,W=C.length;F<W;F++){let G=C[F],j=m(G,L),Z=M%T,it=Z%j.boundary,wt=Z+it;M+=it,wt!==0&&T-wt<j.storage&&(M+=T-wt),F===0&&(U=M),M+=j.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function m(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(y){let v=y.target;v.removeEventListener("dispose",x),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}var E5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$r=null;function R5(){return $r===null&&($r=new qs(E5,16,16,to,Ar),$r.name="DFG_LUT",$r.minFilter=Bn,$r.magFilter=Bn,$r.wrapS=Wr,$r.wrapT=Wr,$r.generateMipmaps=!1,$r.needsUpdate=!0),$r}var c0=class{constructor(t={}){let{canvas:e=N2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=vi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=d,x=new Set([xu,gu,mu]),g=new Set([vi,Tr,a0,Wo,hu,du]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,_=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,R=null,C=null,L=null,U=null;this._outputColorSpace=fn;let O=0,F=0,W=null,G=-1,j=null,Z=new Ce,it=new Ce,wt=null,Y=new Xt(0),at=0,dt=e.width,yt=e.height,pt=1,Vt=null,Oe=null,jt=new Ce(0,0,dt,yt),ce=new Ce(0,0,dt,yt),Se=!1,et=new Ys,bt=new zf,_t=!1,Ut=!1,Ct=new ie,fe=new N,Jt=new Ce,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function De(){return W===null?pt:1}let z=i;function _n(P,B){return e.getContext(P,B)}let ve,Ve,vt,ln,ee,ae,D,I,V,lt,rt,Mt,At,tt,nt,St,Ft,k,Q,ct,xt,It,Pt;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){let B="webgl2";if(z=_n(B,P),z===null)throw _n(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(P){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ne("WebGLRenderer: "+P.message),P}function re(){ve=new Bb(z),ve.init(),xt=new M5(z,ve),Ve=new Rb(z,ve,t,xt),vt=new _5(z,ve),Ve.reversedDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),C=z.createFramebuffer(),L=z.createFramebuffer(),U=z.createFramebuffer(),ln=new Vb(z),ee=new s5,ae=new v5(z,ve,vt,ee,Ve,xt,ln),D=new kb(w),I=new Gv(z),It=new Ab(z,I),V=new zb(z,I,ln,It),lt=new Wb(z,V,I,It,ln),k=new Hb(z,Ve,ae),nt=new Cb(ee),rt=new r5(w,D,ve,Ve,It,nt),Mt=new T5(w,ee),At=new a5,tt=new d5(ve),Ft=new Tb(w,D,vt,lt,p,l),St=new y5(w,lt,Ve),Pt=new A5(z,ln,Ve,vt),Q=new Eb(z,ve,ln),ct=new Gb(z,ve,ln),ln.programs=rt.programs,w.capabilities=Ve,w.extensions=ve,w.properties=ee,w.renderLists=At,w.shadowMap=St,w.state=vt,w.info=ln}m!==vi&&(E=new qb(m,e.width,e.height,a,r,s));let ft=new Pp(w,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(P){P===void 0||P===pt||(pt=P,this.setSize(dt,yt,!1))},this.getSize=function(P){return P.set(dt,yt)},this.setSize=function(P,B,J=!0){if(ft.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=P,yt=B,e.width=Math.floor(P*pt),e.height=Math.floor(B*pt),J===!0&&(e.style.width=P+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(dt*pt,yt*pt).floor()},this.setDrawingBufferSize=function(P,B,J){dt=P,yt=B,pt=J,e.width=Math.floor(P*J),e.height=Math.floor(B*J),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,B)},this.setEffects=function(P){if(m===vi){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let B=0;B<P.length;B++)if(P[B].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Z)},this.getViewport=function(P){return P.copy(jt)},this.setViewport=function(P,B,J,H){P.isVector4?jt.set(P.x,P.y,P.z,P.w):jt.set(P,B,J,H),vt.viewport(Z.copy(jt).multiplyScalar(De()).round())},this.getScissor=function(P){return P.copy(ce)},this.setScissor=function(P,B,J,H){P.isVector4?ce.set(P.x,P.y,P.z,P.w):ce.set(P,B,J,H),vt.scissor(it.copy(ce).multiplyScalar(De()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(P){vt.setScissorTest(Se=P)},this.setOpaqueSort=function(P){Vt=P},this.setTransparentSort=function(P){Oe=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,B=!0,J=!0){let H=0;if(P){let q=!1;if(W!==null){let Et=W.texture.format;q=x.has(Et)}if(q){let Et=W.texture.type,Ot=g.has(Et),Rt=Ft.getClearColor(),Nt=Ft.getClearAlpha(),te=Rt.r,se=Rt.g,Ae=Rt.b;Ot?(y[0]=te,y[1]=se,y[2]=Ae,y[3]=Nt,z.clearBufferuiv(z.COLOR,0,y)):(v[0]=te,v[1]=se,v[2]=Ae,v[3]=Nt,z.clearBufferiv(z.COLOR,0,v))}else H|=z.COLOR_BUFFER_BIT}B&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),E!==null&&E.dispose(),Ft.dispose(),At.dispose(),tt.dispose(),ae.dispose(),ee.dispose(),D.dispose(),lt.dispose(),V.dispose(),It.dispose(),Pt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",K1),ft.removeEventListener("sessionend",Q1),Eo.stop()};function ue(P){P.preventDefault(),ml("WebGLRenderer: Context Lost."),A=!0}function Wt(){ml("WebGLRenderer: Context Restored."),A=!1;let P=ln.autoReset,B=St.enabled,J=St.autoUpdate,H=St.needsUpdate,q=St.type;re(),ln.autoReset=P,St.enabled=B,St.autoUpdate=J,St.needsUpdate=H,St.type=q}function Lt(P){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let B=P.target;B.removeEventListener("dispose",de),vn(B)}function vn(P){gr(P),ee.remove(P)}function gr(P){let B=ee.get(P).programs;B!==void 0&&(B.forEach(function(J){rt.releaseProgram(J)}),(P.isShaderMaterial||P.isNodeMaterial)&&rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,J,H,q,Et){B===null&&(B=_e);let Ot=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=c_(P,B,J,H,q);vt.setMaterial(H,Ot);let Nt=J.index,te=1;if(H.wireframe===!0){if(Nt=V.getWireframeAttribute(J),Nt===void 0)return;te=2}let se=J.drawRange,Ae=J.attributes.position,Ht=se.start*te,Me=(se.start+se.count)*te;Et!==null&&(Ht=Math.max(Ht,Et.start*te),Me=Math.min(Me,(Et.start+Et.count)*te)),Nt!==null?(Ht=Math.max(Ht,0),Me=Math.min(Me,Nt.count)):Ae!=null&&(Ht=Math.max(Ht,0),Me=Math.min(Me,Ae.count));let cn=Me-Ht;if(cn<0||cn===1/0)return;It.setup(q,H,Rt,J,Nt);let qe,He=Q;if(Nt!==null&&(qe=I.get(Nt),He=ct,He.setIndex(qe)),q.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*De()),He.setMode(z.LINES)):He.setMode(z.TRIANGLES);else if(q.isLine){let qn=H.linewidth;qn===void 0&&(qn=1),vt.setLineWidth(qn*De()),q.isLineSegments?He.setMode(z.LINES):q.isLineLoop?He.setMode(z.LINE_LOOP):He.setMode(z.LINE_STRIP)}else q.isPoints?He.setMode(z.POINTS):q.isSprite&&He.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))He.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qn=q._multiDrawStarts,kt=q._multiDrawCounts,ri=q._multiDrawCount,Ne=Nt?I.get(Nt).bytesPerElement:1,Ro=ee.get(H).currentProgram.getUniforms();for(let Yn=0;Yn<ri;Yn++)Ro.setValue(z,"_gl_DrawID",Yn),He.render(qn[Yn]/Ne,kt[Yn])}else if(q.isInstancedMesh)He.renderInstances(Ht,cn,q.count);else if(J.isInstancedBufferGeometry){let qn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,kt=Math.min(J.instanceCount,qn);He.renderInstances(Ht,cn,kt)}else He.render(Ht,cn)};function $1(P,B,J,H){R!==null&&P.isNodeMaterial&&R.setObject(H,P),_t===!0&&nt.setState(P,J,!1),P.transparent===!0&&P.side===_i&&P.forceSinglePass===!1?(P.side=Gn,P.needsUpdate=!0,Y0(P,B,H),P.side=Ks,P.needsUpdate=!0,Y0(P,B,H),P.side=_i):Y0(P,B,H)}this.compile=function(P,B,J=null){J===null&&(J=P),R!==null&&R.renderStart(P,B,J),S=tt.get(J),S.init(B),b.push(S),J.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),P!==J&&P.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,_t=nt.init(this.clippingPlanes,Ut),_t===!0&&nt.setGlobalState(this.clippingPlanes,B),R!==null&&St.render(S.state.shadowsArray,J,B);let H=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){let Rt=Et[Ot];$1(Rt,J,B,q),H.add(Rt)}else $1(Et,J,B,q),H.add(Et)}),S=b.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(P,B,J=null){let H=this.compile(P,B,J);return new Promise(q=>{function Et(){if(H.forEach(function(Ot){let Nt=ee.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&H.delete(Ot)}),H.size===0){q(P);return}setTimeout(Et,10)}ve.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Qh=null;function a_(P){Qh&&Qh(P)}function K1(){Eo.stop()}function Q1(){Eo.start()}let Eo=new pg;Eo.setAnimationLoop(a_),typeof self<"u"&&Eo.setContext(self),this.setAnimationLoop=function(P){Qh=P,ft.setAnimationLoop(P),P===null?Eo.stop():Eo.start()},ft.addEventListener("sessionstart",K1),ft.addEventListener("sessionend",Q1),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(P,B);let J=ft.enabled===!0&&ft.isPresenting===!0,H=E!==null&&(W===null||J)&&E.begin(w,W);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,B,W),S=tt.get(P,b.length),S.init(B),S.state.textureUnits=ae.getTextureUnits(),b.push(S),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?bt.setFromArrayCamera(B):et.setFromProjectionMatrix(Ct,er,B.reversedDepth),Ut=this.localClippingEnabled,_t=nt.init(this.clippingPlanes,Ut),T=At.get(P,_.length),T.init(),_.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ot=w.xr.getDepthSensingMesh();Ot!==null&&td(Ot,B,-1/0,w.sortObjects)}td(P,B,0,w.sortObjects),T.finish(),R!==null&&R.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(Vt,Oe),Te=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Te&&Ft.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),_t===!0&&nt.beginShadows();let q=S.state.shadowsArray;if(St.render(q,P,B),_t===!0&&nt.endShadows(),(H&&E.hasRenderPass())===!1){let Ot=T.opaque,Rt=T.transmissive;if(S.setupLights(),B.isArrayCamera){let Nt=B.cameras;if(Rt.length>0)for(let te=0,se=Nt.length;te<se;te++){let Ae=Nt[te];em(Ot,Rt,P,Ae)}Te&&Ft.render(P);for(let te=0,se=Nt.length;te<se;te++){let Ae=Nt[te];tm(T,P,Ae,Ae.viewport)}}else Rt.length>0&&em(Ot,Rt,P,B),Te&&Ft.render(P),tm(T,P,B)}W!==null&&F===0&&(ae.updateMultisampleRenderTarget(W),ae.updateRenderTargetMipmap(W)),H&&E.end(w),P.isScene===!0&&P.onAfterRender(w,P,B),It.resetDefaultState(),G=-1,j=null,b.pop(),b.length>0?(S=b[b.length-1],ae.setTextureUnits(S.state.textureUnits),_t===!0&&nt.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,R!==null&&R.renderEnd()};function td(P,B,J,H){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let Ot=B.isArrayCamera?bt:et;if(!P.frustumCulled||P.intersectsFrustum(Ot)){H&&Jt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ct);let Rt=lt.update(P),Nt=P.material;Nt.visible&&T.push(P,Rt,Nt,J,Jt.z,null,B)}}else if(P.isMesh||P.isLine||P.isPoints){let Ot=B.isArrayCamera?bt:et;if(!P.frustumCulled||P.intersectsFrustum(Ot)){let Rt=lt.update(P),Nt=P.material;if(H&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Jt.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Jt.copy(Rt.boundingSphere.center)),Jt.applyMatrix4(P.matrixWorld).applyMatrix4(Ct)),Array.isArray(Nt)){let te=Rt.groups;for(let se=0,Ae=te.length;se<Ae;se++){let Ht=te[se],Me=Nt[Ht.materialIndex];Me&&Me.visible&&T.push(P,Rt,Me,J,Jt.z,Ht,B)}}else Nt.visible&&T.push(P,Rt,Nt,J,Jt.z,null,B)}}}let Et=P.children;for(let Ot=0,Rt=Et.length;Ot<Rt;Ot++)td(Et[Ot],B,J,H)}function tm(P,B,J,H){let{opaque:q,transmissive:Et,transparent:Ot}=P;S.setupLightsView(J),_t===!0&&nt.setGlobalState(w.clippingPlanes,J),H&&vt.viewport(Z.copy(H)),q.length>0&&Gc(q,B,J),Et.length>0&&Gc(Et,B,J),Ot.length>0&&Gc(Ot,B,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function em(P,B,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ht=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Un(1,1,{generateMipmaps:!0,type:Ht?Ar:vi,minFilter:Ho,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Et=S.state.transmissionRenderTarget[H.id],Ot=H.viewport||Z;Et.setSize(Ot.z*w.transmissionResolutionScale,Ot.w*w.transmissionResolutionScale);let Rt=w.getRenderTarget(),Nt=w.getActiveCubeFace(),te=w.getActiveMipmapLevel();w.setRenderTarget(Et),w.getClearColor(Y),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),Te&&Ft.render(J);let se=w.toneMapping;w.toneMapping=Zr;let Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),_t===!0&&nt.setGlobalState(w.clippingPlanes,H),Gc(P,J,H),ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Me=0,cn=B.length;Me<cn;Me++){let qe=B[Me],{object:He,geometry:qn,material:kt,group:ri}=qe;if(kt.side===_i&&He.layers.test(H.layers)){let Ne=kt.side;kt.side=Gn,kt.needsUpdate=!0,nm(He,J,H,qn,kt,ri),kt.side=Ne,kt.needsUpdate=!0,Ht=!0}}Ht===!0&&(ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et))}w.setRenderTarget(Rt,Nt,te),w.setClearColor(Y,at),Ae!==void 0&&(H.viewport=Ae),w.toneMapping=se}function Gc(P,B,J){let H=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Et=P.length;q<Et;q++){let Ot=P[q],{object:Rt,geometry:Nt,group:te}=Ot,se=Ot.material;se.allowOverride===!0&&H!==null&&(se=H),Rt.layers.test(J.layers)&&nm(Rt,B,J,Nt,se,te)}}function nm(P,B,J,H,q,Et){R!==null&&q.isNodeMaterial&&R.setObject(P,q),P.onBeforeRender(w,B,J,H,q,Et),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(w,B,J,H,P,Et),q.transparent===!0&&q.side===_i&&q.forceSinglePass===!1?(q.side=Gn,q.needsUpdate=!0,w.renderBufferDirect(J,B,H,q,P,Et),q.side=Ks,q.needsUpdate=!0,w.renderBufferDirect(J,B,H,q,P,Et),q.side=_i):w.renderBufferDirect(J,B,H,q,P,Et),P.onAfterRender(w,B,J,H,q,Et)}function im(P){let B=0;for(let J of P)J.texture!==null&&B++;return B}function Y0(P,B,J){B.isScene!==!0&&(B=_e);let H=ee.get(P),q=S.state.lights,Et=S.state.shadowsArray,Ot=q.state.version,Rt=rt.getParameters(P,q.state,Et,B,J,S.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Rt),te=H.programs;H.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let se=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;H.envMap=D.get(P.envMap||H.environment,se),H.envMapRotation=H.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,te===void 0&&(P.addEventListener("dispose",de),te=new Map,H.programs=te,H.programVariants=new Map);let Ae=te.get(Nt);if(Ae!==void 0){if(H.currentProgram===Ae&&H.lightsStateVersion===Ot)return sm(P,Rt),Ae}else Rt.uniforms=rt.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,J,Rt),P.onBeforeCompile(Rt,w),Ae=rt.acquireProgram(Rt,Nt),te.set(Nt,Ae),H.uniforms=Rt.uniforms;let Ht=H.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=nt.uniform),sm(P,Rt),H.needsLights=u_(P),H.lightsStateVersion=Ot,H.needsLights&&(Ht.ambientLightColor.value=q.state.ambient,Ht.sunLights.value=q.state.sun,Ht.sunLightShadows.value=q.state.sunShadow,Ht.directionalLights.value=q.state.directional,Ht.directionalLightShadows.value=q.state.directionalShadow,Ht.spotLights.value=q.state.spot,Ht.spotLightShadows.value=q.state.spotShadow,Ht.rectAreaLights.value=q.state.rectArea,Ht.ltc_1.value=q.state.rectAreaLTC1,Ht.ltc_2.value=q.state.rectAreaLTC2,Ht.pointLights.value=q.state.point,Ht.pointLightShadows.value=q.state.pointShadow,Ht.hemisphereLights.value=q.state.hemi,Ht.sunShadowMatrix.value=q.state.sunShadowMatrix,Ht.sunShadowCascade.value=q.state.sunShadowCascade,Ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ht.spotLightMatrix.value=q.state.spotLightMatrix,Ht.spotLightMap.value=q.state.spotLightMap,Ht.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=im(S.state.lightProbeGridArray),H.currentProgram=Ae,H.uniformsList=null,Ae}function l_(P,B,J,H,q){let Et=ee.get(P),Ot=Et.currentProgram.id+","+H+","+q,Rt=Et.programVariants.get(Ot);return Rt===void 0?(Rt=Y0(P,B,J),Et.programVariants.set(Ot,Rt)):(Et.currentProgram=Rt,Et.uniformsList=null,Et.outputColorSpace=H,Et.toneMapping=q),Rt}function rm(P){if(P.uniformsList===null){let B=P.currentProgram.getUniforms();P.uniformsList=l0.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function sm(P,B){let J=ee.get(P);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function c_(P,B,J,H,q){B.isScene!==!0&&(B=_e),ae.resetTextureUnits();let Et=B.fog,Ot=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,Rt=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ee.workingColorSpace,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,te=D.get(H.envMap||Ot,Nt),se=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ae=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ht=!!J.morphAttributes.position,Me=!!J.morphAttributes.normal,cn=!!J.morphAttributes.color,qe=Zr;H.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(qe=w.toneMapping);let He=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,qn=He!==void 0?He.length:0,kt=ee.get(H),ri=S.state.lights;if(_t===!0&&(Ut===!0||P!==j)){let $e=P===j&&H.id===G;nt.setState(H,P,$e)}let Ne=!1,Ro=!1;H.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==ri.state.version||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==te||H.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==nt.numPlanes||kt.numIntersection!==nt.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==Ae||kt.morphTargets!==Ht||kt.morphNormals!==Me||kt.morphColors!==cn||kt.morphTargetsCount!==qn||kt.numLightProbeGrids!==im(S.state.lightProbeGridArray)?Ne=!0:(kt.outputColorSpace!==Rt||kt.toneMapping!==qe)&&(Ro=!0):(Ne=!0,kt.__version=H.version);let Yn=kt.currentProgram;(Ne===!0||Ro===!0)&&(Yn=Ro===!0?l_(H,B,q,Rt,qe):Y0(H,B,q),R&&H.isNodeMaterial&&R.onUpdateProgram(H,Yn,kt));let Vc=!1,Bs=!1,Co=!1,Pe=Yn.getUniforms(),Nn=kt.uniforms;if(vt.useProgram(Yn.program)&&(Vc=!0,Bs=!0,Co=!0),H.id!==G&&(G=H.id,Bs=!0),Vc||j!==P){vt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pe.setValue(z,"projectionMatrix",P.projectionMatrix),Pe.setValue(z,"viewMatrix",P.matrixWorldInverse);let Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(z,fe.setFromMatrixPosition(P.matrixWorld)),Ve.logarithmicDepthBuffer&&Pe.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Pe.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),j!==P&&(j=P,Bs=!0,Co=!0)}if(kt.needsLights&&(ri.state.sunShadowMap.length>0&&Pe.setValue(z,"sunShadowMap",ri.state.sunShadowMap,ae),ri.state.directionalShadowMap.length>0&&Pe.setValue(z,"directionalShadowMap",ri.state.directionalShadowMap,ae),ri.state.spotShadowMap.length>0&&Pe.setValue(z,"spotShadowMap",ri.state.spotShadowMap,ae),ri.state.pointShadowMap.length>0&&Pe.setValue(z,"pointShadowMap",ri.state.pointShadowMap,ae)),q.isSkinnedMesh){Pe.setOptional(z,q,"bindMatrix"),Pe.setOptional(z,q,"bindMatrixInverse");let $e=q.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Pe.setValue(z,"boneTexture",$e.boneTexture,ae))}q.isBatchedMesh&&(Pe.setOptional(z,q,"batchingTexture"),Pe.setValue(z,"batchingTexture",q._matricesTexture,ae),Pe.setOptional(z,q,"batchingIdTexture"),Pe.setValue(z,"batchingIdTexture",q._indirectTexture,ae),Pe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Pe.setValue(z,"batchingColorTexture",q._colorsTexture,ae));let xr=J.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&k.update(q,J,Yn),(Bs||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Pe.setValue(z,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Nn.envMapIntensity.value=B.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=R5()),Bs){if(Pe.setValue(z,"toneMappingExposure",w.toneMappingExposure),kt.needsLights&&f_(Nn,Co),Et&&H.fog===!0&&Mt.refreshFogUniforms(Nn,Et),Mt.refreshMaterialUniforms(Nn,H,pt,yt,S.state.transmissionRenderTarget[P.id]),kt.needsLights&&kt.numLightProbeGrids>0){let $e=M,Cn=0;for(let Gr of S.state.lightProbeGridArray)Gr.texture!==null&&($e.textures[Cn]=Gr.texture,$e.min[Cn]=Gr.boundingBox.min,$e.max[Cn]=Gr.boundingBox.max,$e.resolution[Cn]=Gr.resolution,$e.intensity[Cn]=Gr.intensity,Cn++);for(let Gr in $e)$e[Gr].length=Cn;Nn.probesSH.value=$e.textures,Nn.probesMin.value=$e.min,Nn.probesMax.value=$e.max,Nn.probesResolution.value=$e.resolution,Nn.probesIntensity.value=$e.intensity}l0.upload(z,rm(kt),Nn,ae)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(l0.upload(z,rm(kt),Nn,ae),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Pe.setValue(z,"center",q.center),Pe.setValue(z,"modelViewMatrix",q.modelViewMatrix),Pe.setValue(z,"normalMatrix",q.normalMatrix),Pe.setValue(z,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let $e=H.uniformsGroups;for(let Cn=0,Gr=$e.length;Cn<Gr;Cn++){let am=$e[Cn];Pt.update(am,Yn),Pt.bind(am,Yn)}}return Yn}function f_(P,B){P.ambientLightColor.needsUpdate=B,P.sunLights.needsUpdate=B,P.sunLightShadows.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function u_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(P,B,J){let H=ee.get(P);H.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ee.get(P.texture).__webglTexture=B,ee.get(P.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,B){let J=ee.get(P);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,J=0){W=P,O=B,F=J;let H=null,q=!1,Et=!1;if(P){let Rt=ee.get(P);if(Rt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,Rt.__webglFramebuffer),Z.copy(P.viewport),it.copy(P.scissor),wt=P.scissorTest,vt.viewport(Z),vt.scissor(it),vt.setScissorTest(wt),G=-1;return}else if(Rt.__webglFramebuffer===void 0)ae.setupRenderTarget(P);else if(Rt.__hasExternalTextures)ae.rebindTextures(P,ee.get(P.texture).__webglTexture,ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let se=P.depthTexture;if(Rt.__boundDepthTexture!==se){if(se!==null&&ee.has(se)&&(P.width!==se.image.width||P.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(P)}}let Nt=P.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Et=!0);let te=ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(te[B])?H=te[B][J]:H=te[B],q=!0):P.samples>0&&ae.useMultisampledRTT(P)===!1?H=ee.get(P).__webglMultisampledFramebuffer:Array.isArray(te)?H=te[J]:H=te,Z.copy(P.viewport),it.copy(P.scissor),wt=P.scissorTest}else Z.copy(jt).multiplyScalar(pt).round(),it.copy(ce).multiplyScalar(pt).round(),wt=Se;if(J!==0&&(H=C),vt.bindFramebuffer(z.FRAMEBUFFER,H)&&vt.drawBuffers(P,H),vt.viewport(Z),vt.scissor(it),vt.setScissorTest(wt),q){let Rt=ee.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,J)}else if(Et){let Rt=B;for(let Nt=0;Nt<P.textures.length;Nt++){let te=ee.get(P.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,te.__webglTexture,J,Rt)}}else if(P!==null&&J!==0){let Rt=ee.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,J)}G=-1};function om(P){let B=ee.get(P);return(B.__readFormat!==P.format||B.__readType!==P.type)&&(B.__readFormat=P.format,B.__readType=P.type,B.__formatReadable=Ve.textureFormatReadable(P.format),B.__typeReadable=Ve.textureTypeReadable(P.type)),B}this.readRenderTargetPixels=function(P,B,J,H,q,Et,Ot,Rt=0){if(!(P&&P.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let te=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);try{let se=P.textures[Rt],Ae=se.format,Ht=se.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Me=om(se);if(Me.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-H&&J>=0&&J<=P.height-q&&z.readPixels(B,J,H,q,xt.convert(Ae),xt.convert(Ht),Et)}finally{vt.bindFramebuffer(z.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(P,B,J,H,q,Et,Ot,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(B>=0&&B<=P.width-H&&J>=0&&J<=P.height-q){let te=vt.getBoundFramebuffer(z.READ_FRAMEBUFFER);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let se=P.textures[Rt],Ae=se.format,Ht=se.type;P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Me=om(se);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,cn),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(B,J,H,q,xt.convert(Ae),xt.convert(Ht),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(z.READ_FRAMEBUFFER,te);let qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await F2(z,qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,cn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(cn),z.deleteSync(qe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,B=null,J=0){let H=Math.pow(2,-J),q=Math.floor(P.image.width*H),Et=Math.floor(P.image.height*H),Ot=B!==null?B.x:0,Rt=B!==null?B.y:0;ae.setTexture2D(P,0),vt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ot,Rt,q,Et),vt.unbindTexture()},this.copyTextureToTexture=function(P,B,J=null,H=null,q=0,Et=0){let Ot,Rt,Nt,te,se,Ae,Ht,Me,cn,qe=P.isCompressedTexture?P.mipmaps[Et]:P.image;if(J!==null)Ot=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,te=J.min.x,se=J.min.y,Ae=J.isBox3?J.min.z:0;else{let Pe=Math.pow(2,-q);Ot=Math.floor(P.width*Pe),Rt=Math.floor(P.height*Pe),P.isDataArrayTexture?Nt=qe.depth:P.isData3DTexture?Nt=Math.floor(qe.depth*Pe):Nt=1,te=0,se=0,Ae=0}H!==null?(Ht=H.x,Me=H.y,cn=H.z):(Ht=0,Me=0,cn=0);let He=xt.convert(B.format),qn=xt.convert(B.type),kt;B.isData3DTexture?(ae.setTexture3D(B,0),kt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ae.setTexture2DArray(B,0),kt=z.TEXTURE_2D_ARRAY):(ae.setTexture2D(B,0),kt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let ri=vt.getParameter(z.UNPACK_ROW_LENGTH),Ne=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ro=vt.getParameter(z.UNPACK_SKIP_PIXELS),Yn=vt.getParameter(z.UNPACK_SKIP_ROWS),Vc=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,qe.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qe.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,te),vt.pixelStorei(z.UNPACK_SKIP_ROWS,se),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ae);let Bs=P.isDataArrayTexture||P.isData3DTexture,Co=B.isDataArrayTexture||B.isData3DTexture;if(P.isDepthTexture){let Pe=ee.get(P),Nn=ee.get(B),xr=ee.get(Pe.__renderTarget),$e=ee.get(Nn.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,xr.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Cn=0;Cn<Nt;Cn++)Bs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ee.get(P).__webglTexture,q,Ae+Cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ee.get(B).__webglTexture,Et,cn+Cn)),z.blitFramebuffer(te,se,te+Ot,se+Rt,Ht,Me,Ht+Ot,Me+Rt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||ee.has(P)){let Pe=ee.get(P),Nn=ee.get(B);vt.bindFramebuffer(z.READ_FRAMEBUFFER,L),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let xr=0;xr<Nt;xr++)Bs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.__webglTexture,q,Ae+xr):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,q),Co?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nn.__webglTexture,Et,cn+xr):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nn.__webglTexture,Et),q!==0?z.blitFramebuffer(te,se,te+Ot,se+Rt,Ht,Me,Ht+Ot,Me+Rt,z.COLOR_BUFFER_BIT,z.NEAREST):Co?z.copyTexSubImage3D(kt,Et,Ht,Me,cn+xr,te,se,Ot,Rt):z.copyTexSubImage2D(kt,Et,Ht,Me,te,se,Ot,Rt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Co?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(kt,Et,Ht,Me,cn,Ot,Rt,Nt,He,qn,qe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(kt,Et,Ht,Me,cn,qe.width,qe.height,Nt,He,qe.data):z.texSubImage3D(kt,Et,Ht,Me,cn,Ot,Rt,Nt,He,qn,qe):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,Ht,Me,Ot,Rt,He,qn,qe.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,Ht,Me,qe.width,qe.height,He,qe.data):z.texSubImage2D(z.TEXTURE_2D,Et,Ht,Me,Ot,Rt,He,qn,qe);vt.pixelStorei(z.UNPACK_ROW_LENGTH,ri),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ro),vt.pixelStorei(z.UNPACK_SKIP_ROWS,Yn),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Vc),Et===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(kt),vt.unbindTexture()},this.initRenderTarget=function(P){ee.get(P).__webglFramebuffer===void 0&&ae.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ae.setTextureCube(P,0):P.isData3DTexture?ae.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ae.setTexture2DArray(P,0):ae.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){O=0,F=0,W=null,vt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var tn=n=>(t,e,i,r=10333109,s=2,o=.014)=>{let a=new t0(t.map(p=>new st(...p))),l=i-2*o,f=new Fl(a,{depth:l,bevelEnabled:!0,bevelSegments:1,bevelSize:o,bevelThickness:o});f.computeBoundingBox();let{min:c,max:u}=f.boundingBox,h=f.attributes.uv,d=f.attributes.position;for(let p=0;p<d.count;p++){let m=(d.getX(p)-c.x)/(u.x-c.x),x=(d.getY(p)-c.y)/(u.y-c.y),g=(d.getZ(p)-c.z)/(u.z-c.z),y=Math.abs(f.attributes.normal.getZ(p))>.8;h.setXY(p,y?m:(m+x)*.5,y?x:g)}n.put(f,0,0,e-l/2,1,1,1,r,void 0,s)};var K=(n,t)=>({x:n,y:t}),$t=(n,t,e)=>Math.max(t,Math.min(e,n)),no=n=>K(n%64+.5,Math.floor(n/64)+.5),xe=n=>Math.floor(n.x)+64*Math.floor(n.y),gt=(n,t)=>Math.hypot(t.x-n.x,t.y-n.y),oe=n=>()=>(n=n*16807%2147483647)/2147483647,Ie=[K(6.5,28.5),K(57.5,28.5)],li=[K(5.4,23.6),K(58.6,23.6)],io=[K(38,10),K(26,30)];var Yo=[[0,30,64,30],[4,10,60,10],[18,0,18,44],[46,0,46,44],[0,38,64,38]],Gi=(n,t)=>n>=29&&n<35&&!(t>=8&&t<12||t>=27&&t<33),Ts=[[7,14,6,3],[11,17,4,2],[20.5,17,3,6],[24,21,4,2],[25,4,5,2],[26,36,4,2],[5,35,3,2],[12,40,5,1.8],[4,5,4,2],[13,4,4,2],[9,20,4,2]].flatMap(([n,t,e,i],r)=>[0,1].map(s=>({x:s?64-n:n,y:t,w:e,h:i,i:r}))),nc=(n,t,e=0)=>Math.abs(n.x-t.x)<t.w/2+e&&Math.abs(n.y-t.y)<t.h/2+e,Ag=n=>Array.from({length:2816},(t,e)=>{let i=no(e),{x:r,y:s}=i;return r>=29&&r<35?Gi(r,s)?2:4:n.some(o=>nc(i,o))||r<1.1||r>62.9||s<1.1||s>42.9?3:Yo.some(([o,a,l,f])=>r>=o-1.51&&r<=l+1.51&&s>=a-1.51&&s<=f+1.51)?1:0}),Qr={tiles:Ag(Ts),ore:li,posts:io,blocks:Ts},Tg=Ts.filter(n=>n.i!==10),C5={tiles:Ag(Tg),ore:li,posts:io,blocks:Tg},Vi=n=>n==="port-before-annex"?C5:Qr;function Eg(n,t){n.map||Ts.some(e=>e.i===10&&n.all.some(i=>{let r=t[i.type];return i.hp>0&&!r.fly&&nc(i,e,r.house?r.rad:0)}))&&(n.map="port-before-annex",n.rev++)}var Np=n=>n.cargo?$t(1-((n.dump||0)-.32)*4,0,1):$t((n.work||0)/3.3,0,1);function I5({put:n}){let t=oe(391);for(let e=0;e<5;e++)for(let i=0;i<7;i++){let r=(i-3)/3,s=(e-2)/2,o=new $n(1,0),a=.117+t()*.048,l=.31+.21*(1-Math.min(1,r*r+s*s))+.13*t();n(o,-.391+r*.578+(t()-.5)*.042,l-.183,s*.428,a*1.18,.173+t()*.039,a,[6574910,10846021,5457209,8285260,5785142][Math.floor(t()*5)],[t()*.6,t()*2,t()*.8],0)}for(let e=0;e<16;e++){let i=new kl(1,0),r=t()-.5,s=t()-.5;n(i,-.4+r,.54-.47*(r*r+s*s),s*.72,.065,.071,.075,16758326,[t(),t(),t()],-2)}}var so=12026440,ro=7882030,Jo=9400137,jo=4732972,eh=11511452,P5=2306363,Zo=1513504,Hi=4933961,Lp=9012358,oo=[-1,1],L5=[-1.168,-.602,-.038,.546,1.133],nh=.282,Dp=-1.218;function Up({put:n,box:t,rod:e}){let i=[[.14,-.125],[.241,-.134],[.294,-.112],[.313,-.082],[.313,.082],[.294,.112],[.256,.137],[.217,.139],[.185,.121],[.145,.114]],r=new Sr(i.map(([o,a])=>new st(o,a)),26);r.rotateX(Math.PI/2),n(r,0,0,0,1,1,1,2433573,void 0,1);let s=(o,a,l,f,c=l,u=18)=>e([0,0,o],[0,0,a],l,f,c,1,u);s(-.122,.117,.169,Hi,.178),s(.113,.13,.172,Jo,.177),s(.13,.139,.146,jo,.142),s(.14,.156,.082,Jo,.069),s(.156,.172,.054,Hi,.05,8);for(let o=0;o<22;o++){let a=Math.PI*o/11,l=Math.cos(a),f=Math.sin(a);for(let c of oo){let u=a+c*.039;t(.314*Math.cos(u),.314*Math.sin(u),.064*c,.04,.063,.132,o%4?2696746:3551540,1,[0,0,u]),t(.288*Math.cos(u),.288*Math.sin(u),.12*c,.055,.055,.036,3025194,1,[0,0,u])}o%2===0&&(t(.115*l,.115*f,.141,.033,.042,.014,Zo,1,[0,0,a]),t(.08*l,.08*f,.156,.018,.018,.016,Lp,-1,[0,0,a]))}}function D5(n){let{box:t,rod:e,led:i}=n,r=tn(n);r([[-.154,.084],[-.105,-.065],[1.542,-.057],[1.757,.468],[1.636,.495],[1.43,.049],[.06,.052],[-.116,.171]],0,1.393,ro,0),t(.708,.05,0,1.48,.041,1.286,Hi,1);for(let s of oo){let o=.676*s;r([[-.254,.49],[-.111,.049],[.034,-.056],[1.48,-.056],[1.757,.484],[1.617,.542],[-.22,.538]],o,.122,ro,0,.018),r([[-.263,.482],[-.222,.575],[1.69,.58],[1.811,.501],[1.726,.47]],.7*s,.157,so,0),r([[-.147,.094],[.06,-.069],[1.52,-.061],[1.589,.078]],.719*s,.112,so,0),t(.73,.569,.7*s,1.99,.044,.145,Jo,1);for(let a=0;a<6;a++){let l=-.086+a*.315;r([[l-.099,.455],[l+.024,.063],[l+.101,.063],[l+.019,.46]],.748*s,.087,so,0,.009),t(l+.038,.123,.799*s,.072,.043,.018,jo,1),t(l-.041,.423,.796*s,.047,.014,.013,eh),(a===0||a===5)&&i(l,.515,.782*s,.106,.027,.015,16755515)}e([0,0,.66*s],[0,0,.825*s],.069,jo,.063,1,14),e([0,0,.824*s],[0,0,.84*s],.041,Jo,.035,0,12)}}function N5({box:n,led:t}){n(0,-.223,0,.076,.447,1.29,ro,0);for(let e=-3;e<=3;e++)n(-.049,-.209,.178*e,.054,.411,.043,so,0);for(let e of oo)t(-.051,-.112,e*.517,.019,.067,.122,16065041)}function Rg(n,t,e){let{group:i,box:r,rod:s,tube:o,led:a}=n,l=tn(n);r(.063,.484,0,2.79,.271,.994,Hi,1);for(let c=0;c<5;c++){let u=L5[c];s([u,nh,-.689],[u,nh,.689],.079,jo,.079,1,10);for(let h of oo)e(i,"tire"+c+":"+h,t("truck:tire",Up),u,nh,h*.671),i.children.at(-1).scale.set(.821,.824,1.04),h<0&&(i.children.at(-1).rotation.y=Math.PI)}e(i,"skip",t("truck:bed",D5),Dp,.771,0);let f=i.children.at(-1);e(f,"gate",t("truck:gate",N5),-.16,.5,0),e(f,"ore",t("rocks",I5),-Dp,.243,0);for(let c of oo)r(-.003,.657,c*.478,2.728,.105,.13,jo,1),r(.976,.737,c*.687,.994,.094,.353,so,0),r(.971,.687,c*.679,.967,.026,.304,Hi,1),r(-1.407,.453,c*.662,.054,.553,.312,Zo,1,[0,0,-.087]),r(-1.425,.533,c*.667,.066,.079,.297,jo,1),a(-1.463,.549,c*.668,.024,.058,.221,15606802),s([-.008,.526,c*.437],[.341,.703,c*.437],.047,Lp,.024,1);l([[.473,.754],[.645,.717],[1.387,.731],[1.363,1.057],[1.155,1.169],[.555,1.089]],0,1.26,so,0,.027),l([[.703,1.09],[.787,1.485],[1.246,1.436],[1.353,1.117]],0,1.08,P5,1),l([[.657,1.466],[.683,1.511],[1.312,1.489],[1.37,1.415]],0,1.303,so,0),r(1.398,.92,0,.064,.549,.974,Zo,1),r(1.445,.904,0,.039,.493,.912,2564904,1);for(let c=0;c<12;c++)r(1.472,.674+c*.041,0,.028,.019,.884,Hi,1);for(let c=-2;c<=2;c++)r(1.486,.899,.193*c,.022,.519,.015,3551796,1);r(1.423,.548,0,.163,.172,1.496,Lp,1),r(1.503,.538,0,.043,.129,1.372,Zo,1);for(let c=-4;c<=4;c++)r(1.528,.534,c*.146,.021,.097,.076,Hi,0,[.49,0,0]);for(let c of oo){let u=c*.651;r(1.413,.999,u,.157,.251,.372,ro,0),r(1.5,1.008,u,.032,.187,.313,Hi,1);for(let h of oo)r(1.522,1.009,u+.073*h,.036,.128,.126,eh,1),a(1.55,1.012,u+.073*h,.023,.096,.097,16768407);r(1.442,.824,u,.058,.048,.254,Hi,1);for(let h=-1;h<2;h++)r(1.314,1.28,.262*(h+1)*c,.053,.381,.033,ro,0,[0,0,.295]);s([1.367,1.146,c*.083],[1.337,1.313,c*.419],.012,Zo),r(.991,1.286,.552*c,.054,.349,.052,ro,0),r(.962,1.079,.581*c,.692,.058,.074,so,0),r(.918,.915,.646*c,.446,.253,.038,ro,0),r(.997,.997,.686*c,.117,.034,.03,Zo);for(let h of[.573,.952,1.305])s([h,.779,.814*c],[h,1.156,.814*c],.015,Jo),r(h,.819,.817*c,.051,.059,.052,ro,0);s([.561,1.166,.814*c],[1.314,1.166,.814*c],.016,eh),s([1.054,1.121,.617*c],[1.157,1.344,.838*c],.014,Hi),r(1.157,1.36,.858*c,.053,.157,.106,Zo,1);for(let h of[.638,.814])s([h,.79,.852*c],[h,.14,.909*c],.017,Jo);for(let h=0;h<5;h++)r(.728,.138+h*.136,(.905-h*.011)*c,.211,.026,.071,eh,0);o(.568,1.187,c*.599,.047,.67,Hi,.049,10,1),o(.568,1.321,c*.599,.06,.298,Jo,.061,10,1),s([.568,1.513,c*.599],[.459,1.611,c*.599],.048,jo,.044,1),r(.884,1.535,.444*c,.093,.036,.122,Hi,1),a(.884,1.583,.444*c,.065,.054,.078,16750865)}r(1.166,1.515,0,.104,.039,.838,Hi,1);for(let c=-2;c<=2;c++)a(1.218,1.533,c*.172,.045,.052,.104,16769969)}function Fp(n,t,e,i=0,r=0){let s=.58*Math.sin(Math.PI*$t(i,0,1))**2,o=n.getObjectByName("skip"),a=o.getObjectByName("gate"),l=o.getObjectByName("ore");o.rotation.z=s,a.rotation.z=.25-s*1.57,l.visible=e>.005,l.scale.y=e,l.position.x=-Dp-.22*s,n.position.y=0;for(let f=0;f<5;f++)for(let c of oo){let u=n.getObjectByName("tire"+f+":"+c);u.rotation.order="YXZ",u.rotation.y=(c<0?Math.PI:0)+(f>2?r*(f===4?1:.6):0),u.rotation.z=-c*t/nh}}function Cg(n,t){let e=n.userData.wheelTravel??={x:t.x,y:t.y,distance:0};e.distance+=Math.hypot(e.x-t.x,e.y-t.y),e.x=t.x,e.y=t.y;let i=n.rotation.y+t.angle;Fp(n,e.distance,Np(t),t.dump||0,t.walk?$t(-Math.sin(i)*.5,-.36,.36):0)}var Tt=[{name:"北境联军",code:"NORTH",story:"断潮港封锁令下达前，最后一列疏散车已过南桥。联军必须固守油库，用装甲和炮兵打通补给线。",hue:"#ffc15c",resource:"合金",tag:"护住矿线，用炮火开路",deploy:"展开基地",seed:"移动指挥车",skill:"天穹齐射",tip:"发射井供电后可用，需视野。预警 3 秒，三轮弹幕逐次收束，散开可减伤。",requires:"silo",color:16756274},{name:"零号研究所",code:"HELIX",story:"零号研究所试图用群体神经网指挥合成人。收容失败后，实验体有了自己的意志。研究所派出免疫感染的卫士，靠冻雾与脉冲回收样本。",synthetic:!0,hue:"#77ebff",resource:"算力",tag:"维持电网，让火力失效",deploy:"接入智核",seed:"休眠智核",skill:"静电封锁",tip:"切断目标区域电力，令敌军失能 8 秒",requires:"tech",color:4316927},{name:"感染群落",code:"FEVER",story:"断电第七夜，零号研究所的收容门失守。逃出的感染者开始共享感官。它们把最先发出共同号令的暴君称作王，循着王的呼唤夺回港口。",hue:"#ff8269",resource:"血肉",tag:"吞噬战场，唤起下一波尸潮",deploy:"唤醒尸群",seed:"源患者",skill:"尸潮奔袭",tip:"消耗 60 狂躁，从最近的巢区召来尸潮，现有同伴狂奔",requires:"choir",color:16729382}],mt={},Er=[[],[],[]];function Ig(n,t,e,i,r,s,o,a,l,f){let c={id:n+t,side:n,key:t,name:e,cost:i,time:r,hp:s,rad:o,needs:a?a.split(" "):[],tip:l,slot:Er[n].length,speed:0,power:0,...f};mt[c.id]=c,Er[n].push(c)}var un=(n,t,e,i,r,s,o,a,l,f,c={})=>Ig(n,t,e,i,r,s,o,l,f,{house:!0,power:a,...c}),mn=(n,t,e,i,r,s,o,a,l,f,c={})=>Ig(n,t,e,i,r,s,o,l,f,{factory:l.split(" ")[0],speed:a,body:o<.52?"inf":"armor",count:1,...c}),As={};function an(n,t,e,i,r,s,o={}){return As[n]={name:t,damage:e,reach:i,cd:r,kind:s,...o},{gun:n}}var U5=an("mg","双联机枪",11,7,.23,"bullet",{soft:1.45,aa:!0}),Pg=an("rifle","突击步枪",14,5.6,.56,"bullet",{soft:1.32,aa:!0}),Lg=an("pulse","裂相脉冲",19,6,.65,"laser",{aa:!0,shatter:!0}),F5=an("arc","电弧线圈",41,7,1.34,"arc",{chain:3,aa:!0}),Dg=an("claw","传染撕咬",16,.53,.69,"bite",{virus:!0}),Ng=an("spit","腐蚀唾液",32,7,1.32,"acid",{acid:!0,aa:!0,velocity:13});un(0,"hq","战地指挥部",0,2,2650,2.02,0,"","展开装甲车体，升起指挥塔。解锁燃气电厂。",Pg);un(0,"grid","燃气电厂",150,4,680,1.23,85,"hq","接通 85 电力，解锁野战兵营。");un(0,"camp","野战兵营",185,5,760,1.42,-8,"grid","训练先锋步枪兵。装甲车间完工后增训猎车兵。");mn(0,"inf","先锋步枪兵",65,3,112,.35,3.25,"camp","快速占点，小队齐射可拦截无人机。",Pg);un(0,"mine","精炼厂",235,6,850,1.56,-12,"camp grid","建在琥珀矿附近。完工后在这里生产矿车。");mn(0,"truck","重载矿车",155,5,410,.73,3.3,"mine","五轴轮式矿车，每趟卸下 100 合金，哨狼在 5 格内护送另加 35。出厂即可解锁车间，不必等首趟卸货。",{miner:!0});un(0,"tower","机枪堡",185,8,630,1.03,-12,"camp grid","守桥和矿线。装甲车间建成后，可在最近的机枪堡前部署一道燃烧带。",U5);un(0,"plant","装甲车间",365,9,1170,1.85,-20,"mine camp truck","解锁坦克、兵营猎车兵和机枪堡燃烧封锁。");mn(0,"at","猎车兵",140,6,100,.37,2.91,"camp plant","肩射导弹对空、反甲，避开近身尸群。",an("rocket","猎隼导弹",77,8.5,2.6,"missile",{hard:1.86,velocity:15,aa:!0}));mn(0,"tank","砾岩坦克",315,11,620,.91,2.8,"plant","压制地面部队。对建筑仅 32% 伤害，攻坚请带自行炮。",an("shell","滑膛炮",95,7.6,2.2,"shell",{structure:.32,splash:1.56,hard:1.24,velocity:23}));un(0,"tech","火控中心",420,14,923,1.48,-25,"plant grid","解锁长弓自行炮。与截听阵列共同解锁天穹发射井。");mn(0,"arty","长弓自行炮",390,14,285,.88,2.25,"plant tech","攻城主力，需步兵掩护。近身 3 格内无法开炮。",an("how","远程榴弹炮",146,13,4.3,"lob",{splash:2.7,min:3,structure:1.7,velocity:10}));un(1,"hq","中央智核",0,2,2090,2,0,"","建立研究网络，接通后可修建聚变堆。",Lg);un(1,"grid","聚变堆",155,4,595,1.28,82,"hq","供能 82。在线时，所有部队脱战 5 秒开始回盾。");un(1,"mine","光子阵列",250,7,720,1.36,-9,"grid","把富余电力转为算力。重复建设收益递减。");un(1,"camp","打印站",190,5,730,1.46,-11,"mine","打印合成人，与机港联合制造切割机甲。");mn(1,"inf","脉冲卫士",80,3,100,.35,3.55,"camp","免疫感染，可对空。击碎冻雾结晶，额外打掉装甲 64、步兵 28 生命，同时解除减速。",Lg);un(1,"tower","电弧塔",235,8,605,1,-18,"camp grid","余电达到 18 时，6 格内出现 5 个地面目标会自动放电，减速敌军并给附近友军补盾。8 格内双塔联动对步兵放电伤害从 44 升至 84。冷却 23 秒。",F5);un(1,"air","无人机港",340,11,920,1.76,-22,"mine camp","生产无人机，解锁打印站重型机甲。");mn(1,"drone","蜂鸟无人机",135,5,127,.51,6.3,"air","飞越河道偷袭矿车。避免正面接近防空。",{...an("beam","双束激光",16,5.8,.62,"laser",{aa:!0}),fly:!0,body:"air"});un(1,"tech","量子实验室",410,13,920,1.47,-26,"air camp","解锁霜线专员、引力投射车、静电封锁。");mn(1,"frost","霜线专员",145,6,98,.37,3.16,"camp tech","冻雾减速并标记地面部队 3 秒，配合脉冲卫士击碎。敌方尖啸可清除结晶。",an("ice","冻雾发射器",25,7.1,1.25,"ice",{splash:2.2,freeze:!0,chill:3,aa:!0}));mn(1,"mech","切割机甲",310,11,420,.84,3.15,"camp air","持续光束切开车体和建筑。",an("cut","相位切割器",37,7.4,.64,"laser",{structure:1.45,hard:1.35}));mn(1,"orb","引力投射车",365,13,290,.85,2.6,"air tech","引力弹聚拢地面敌人，配合电弧塔。",an("orb","坍缩弹",111,11.8,3.52,"orb",{splash:3,pull:!0,velocity:12}));un(2,"hq","感染源",0,2,2480,2.06,0,"","唤醒身边的行尸。尸群可以感染人类并夺取聚集区。",Ng);mn(2,"inf","游荡尸群",85,4,80,.32,3.2,"hq","每次唤醒 4 人。阵亡 0.7 秒后留下 8 秒疫区，伤害人类步兵。染疫者 7 秒内死亡转化。",{...Dg,count:4});un(2,"pit","腐化坑",145,5,740,1.35,0,"hq","分解血肉，并吞噬周围 14 格内的遗骸。");mn(2,"runner","疾行者",102,5,99,.34,5.15,"pit","每次唤醒 2 人。自动扑击步兵和矿车，命中后减速。侧移可躲，冰冻或失能可打断。",{...an("tear","撕裂扑击",24,.59,.65,"bite",{virus:!0}),count:2});un(2,"choir","尖啸巢",240,9,840,1.52,0,"pit","积攒狂躁，达到 60 点时可指定尸潮奔袭方向。");mn(2,"howl","尖啸者",140,6,145,.4,3.6,"choir","6 格内移速和攻速提高 25%。单选后消耗 20 狂躁，解除范围内减速并奔袭 4 秒。冷却 24 秒，无法解除失能。",Dg);mn(2,"spit","喷吐者",96,5,106,.4,3.46,"pit choir","向空中和地面喷吐酸液，使目标承伤提高 35%。",Ng);mn(2,"bomb","膨爆者",127,6,139,.48,4.7,"choir","扑入敌阵自爆。用于打破紧密防守。",an("boom","膨爆",230,.64,1,"fire",{splash:2.6,suicide:!0}));un(2,"forge","血肉熔炉",385,12,1020,1.8,0,"pit choir","孵化大型变异体，配合控点可唤醒暴君。");mn(2,"brute","破门者",236,8,610,.74,3.14,"forge","盾臂正面抵消 55% 枪弹、坦克炮和榴弹伤害，耐燃烧。用重拳摧毁机枪堡，注意侧翼的猎车兵。",an("maul","破门重拳",81,.93,1.4,"bite",{structure:2.1,splash:1.18}));mn(2,"gas","携疫者",225,8,241,.5,3.05,"choir forge","远程扩散疫病，染疫步兵死亡转化。",an("virus","疫雾",46,8.4,2.25,"acid",{splash:2.45,virus:!0,velocity:12,aa:!0}));mn(2,"rex","暴君",490,17,1270,1.05,2.8,"forge post","需要占领聚集区。正面抵消 35% 枪炮伤害，耐燃烧。巨力震地使敌人减速。",an("crusher","震地",121,1.23,1.5,"bite",{splash:2,chill:2}));mn(0,"torch","焚风喷火兵",115,5,145,.38,3.42,"camp mine","范围燃烧，难以穿甲。自动清除 3 格内的感染区，每 1.25 秒净化一处。",{cleanse:3,...an("flame","燃剂喷枪",23,3.9,.58,"fire",{splash:1.6,soft:1.55,hard:.24,structure:.32})});mn(0,"field","抢修工兵",125,6,105,.36,3.32,"camp mine","自动抢修 4 格内伤势最重的友方车辆，每秒修复 16 耐久。可驻守矿区。",an("pistol","自卫短枪",7,4,.78,"bullet"));mn(0,"escort","哨狼步战车",255,9,385,.71,4.3,"plant","默认速射清杂。4 格内有猎车兵时切换反甲导弹。护送己方矿车卸货额外获得 35 合金。",an("burst","速射机炮",16,6.6,.28,"bullet",{aa:!0,soft:1.48,hard:.42,structure:.26}));un(0,"scan","截听阵列",280,10,565,1.16,-14,"mine grid","通电时视野扩大至 17 格。每 30 秒侦察敌方核心区 6 秒，掩护炮击。");un(0,"beam","折光哨塔",345,12,710,1.02,-22,"tower scan","远距离穿甲。射速慢，配合机枪堡守住矿线。",an("lance","聚焦光束",112,10,2.9,"laser",{hard:1.8,soft:.65,structure:.45}));un(0,"silo","天穹发射井",980,36,1300,1.68,-52,"tech scan","耗电 52。解锁天穹齐射，120 秒冷却。守住电厂，等截听阵列提供视野。");un(2,"thorn","裂甲孢巢",210,9,880,1.23,0,"pit choir","远射腐蚀装甲并增伤。对步兵弱，守住核心，逼迫敌军改用远程炮击。",an("thorn","穿甲孢子",65,9.6,1.64,"acid",{acid:!0,hard:2.28,soft:.36,velocity:17}));mt["2brute"].guard=.55;mt["2rex"].guard=.35;var ao=(n,t)=>t==="post"?"占领一处聚集区":Tt[n].milestones?.[t]?.name??mt[n+t].name,Ug=[["hq","grid","camp","inf","mine","truck","plant","tank","tech","arty","scan","grid2","silo"],["hq","grid","mine","camp","inf","air","drone","mech","grid2","tech","orb"],["hq","pit","runner","choir","spit","wave","forge","brute","post","rex"]];Object.assign(Tt[0],{atlas:"north",meter:Fg,summary:n=>"矿车卸货 "+n.truckLoads+" 次",portrait:"inf",start:1350,limit:70,cooldown:120,rule:"artillery",plan:["grid","camp","mine","truck","plant","tower","grid","tech"],policy:["inf","tank","at","arty","tank","inf","at","tank"]});Object.assign(Tt[1],{atlas:"lab",meter:Fg,summary:n=>"累计算力 "+Math.floor(n.income),portrait:"inf",start:1350,limit:70,cooldown:69,rule:"pulse",shield:!0,plan:["grid","mine","camp","air","grid","tower","tech"],policy:["inf","drone","mech","frost","orb","mech","drone"]});Object.assign(Tt[2],{atlas:"horde",meter:({team:n})=>({name:"狂躁",value:Math.floor(n.fury)}),summary:n=>"发动 "+n.waves+" 波尸潮　同化 "+n.converted+" 人　回收 "+n.reclaimed+" 具遗骸　扑击命中 "+(n.tackles||0)+" / "+(n.leaps||0),skillCost:"60",portrait:"runner",start:565,limit:110,cooldown:52,rule:"horde",swarm:!0,plan:["pit","choir","thorn","forge","pit"],policy:["inf","runner","spit","brute","spit","bomb","gas","rex","howl","inf"]});function Fg({on:n,supply:t,load:e}){return{name:"电",value:t,max:e,alert:!n}}function Og(n){let t=Tt[n.team.side];return[{name:t.resource,value:Math.floor(n.team.money)},t.meter?.(n),{name:"军",value:n.pop,max:n.limit}].filter(Boolean)}var kg=new WeakMap;function kp(n){let t=kg.get(n);if(t?.rev===n.rev)return t;let e=Vi(n.map),i=new Uint8Array(2816);for(let s of n.all)if(mt[s.type].house&&s.hp>0){let o=mt[s.type].rad;for(let a=Math.max(0,Math.floor(s.x-o));a<=s.x+o&&a<64;a++)for(let l=Math.max(0,Math.floor(s.y-o));l<=s.y+o&&l<44;l++)(a+.5-s.x)**2+(l+.5-s.y)**2<o*o&&(i[a+l*64]=1)}let r={tiles:e.tiles,block:i,rev:n.rev};return kg.set(n,r),r}function lo(n,t,e){if(e<0||e>=2816)return!1;if(t.fly)return!0;if(n.block[e])return!1;let i=n.tiles[e];return t.boat?i===2||i===4:i!==3&&i!==5&&(i!==2||t.amph)}function Wi(n,t,e){return e.x>0&&e.x<64&&e.y>0&&e.y<44&&lo(kp(n),t,xe(e))}function rc(n,t,e,i=10){if(Wi(n,t,e))return K(e.x,e.y);for(let r=.7;r<=i;r+=.65)for(let s=0;s<6.28;s+=.6/r){let o=K(e.x+r*Math.cos(s),e.y+r*Math.sin(s));if(Wi(n,t,o))return o}}var Bp=2816,Op=new Int32Array(Bp),ic=new Float32Array(Bp),ih=new Uint8Array(Bp),O5=[1,-1,64,-64,65,-63,63,-65];function k5(n,t,e){let i=n.length;for(;i>0&&n[i-1>>1][1]>e;)n[i]=n[i-1>>1],i=i-1>>1;n[i]=[t,e]}function B5(n){let t=n[0][0],e=n.pop();if(n.length){let i=0;for(;i*2+1<n.length;){let r=i*2+1;if(r+1<n.length&&n[r+1][1]<n[r][1]&&r++,e[1]<=n[r][1])break;n[i]=n[r],i=r}n[i]=e}return t}function z5(n,t,e,i=.35){let r=mt[t.type],s=kp(n);if(r.fly)return[K(e.x,e.y)];let o=xe(t),a=xe(e),l=lo(s,r,a)&&i<=1,f=[[o,0]];Op.fill(-1),ic.fill(1/0),ih.fill(0),ic[o]=0;let c=o,u=1/0;for(;f.length;){let d=B5(f);if(ih[d])continue;ih[d]=1;let p=no(d),m=gt(p,e);if(m<u&&(u=m,c=d),l&&d===a||!l&&m<Math.max(1,i)){c=d;break}for(let x=0;x<8;x++){let g=d+O5[x];if(ih[g]||!lo(s,r,g)||Math.abs(g%64-d%64)>1||x>=4&&(!lo(s,r,d+(g%64-d%64))||!lo(s,r,d+(g>d?64:-64))))continue;let y=ic[d]+(x>=4?1.414:1)*(s.tiles[g]===1?.88:1);y>=ic[g]||(ic[g]=y,Op[g]=d,k5(f,g,y+Math.hypot(g%64+.5-e.x,Math.floor(g/64)+.5-e.y)))}}let h=[];for(let d=c;d!==o&&d>=0;d=Op[d])h.push(no(d));return c===a&&l&&(h[0]=K(e.x,e.y)),h.reverse()}function G5(n,t,e,i){let r=kp(n),s=i.x-e.x,o=i.y-e.y,a=Math.sign(s),l=Math.sign(o),f=Math.floor(e.x),c=Math.floor(e.y),u=Math.floor(i.x),h=Math.floor(i.y),d=s?(f+(a>0?1:0)-e.x)/s:1/0,p=o?(c+(l>0?1:0)-e.y)/o:1/0;for(;f!==u||c!==h;){let m=f!==u&&(c===h||d<=p+1e-8),x=c!==h&&(f===u||p<=d+1e-8);if(m&&x&&(!lo(r,t,f+a+c*64)||!lo(r,t,f+(c+l)*64))||(m&&(f+=a,d+=1/Math.abs(s)),x&&(c+=l,p+=1/Math.abs(o)),!lo(r,t,f+c*64)))return!1}return!0}function sc(n,t,e,i,r){let s=mt[t.type];if(gt(t,e)<=i)return!0;(!t.path||t.rev!==n.rev||gt(t.goal,e)>2||!t.path.length&&n.clock>t.retry)&&(t.path=z5(n,t,e,i),t.stalled=!t.path.length,t.goal=K(e.x,e.y),t.rev=n.rev,t.retry=n.clock+2);let o=Vi(n.map).tiles[xe(t)],a=s.speed*r*(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(!s.fly&&(o===1||o===4)?1.18:1),l=s.side===0&&!s.miner&&(e.cmd==="move"||e.march);if(l&&t.path.length>1)for(let f=Math.min(5,t.path.length-1);f>0;f--){let c=t.path[f];if(gt(t,c)>5.8||!G5(n,s,t,c))continue;let u=t.x+(c.x-t.x)*Math.min(1,a/Math.max(.001,gt(t,c))),h=t.y+(c.y-t.y)*Math.min(1,a/Math.max(.001,gt(t,c)));if(!Wi(n,s,K(u,h)))continue;t.angle=Math.atan2(c.y-t.y,c.x-t.x),t.walk=!0,t.x=u,t.y=h;let d=gt(t,c),p=0;for(let m=0;m<f;m++)gt(t.path[m],c)>=d-.26&&(p=m+1);return p&&t.path.splice(0,p),gt(t,e)<=i}for(;a>0&&t.path.length;){let f=t.path[0],c=gt(t,f);if(c<.01){t.path.shift();continue}let u=Math.min(c,a);t.angle=Math.atan2(f.y-t.y,f.x-t.x),t.walk=!0;let h=t.x+(f.x-t.x)*u/c,d=t.y+(f.y-t.y)*u/c;if(l&&!Wi(n,s,K(h,d)))return t.path=null,!1;if(t.x=h,t.y=d,a-=u,u>=c&&t.path.shift(),gt(t,e)<=i)return!0}return!t.path.length&&(gt(t,e)<i+1.4||t.stalled)}var rh=n=>n.miner?1.04:n.body==="armor"&&n.side!==2?n.rad*1.23:n.rad;function V5(n){return n.id==="0at"?.493:n.id==="0inf"?.411:n.side===0&&n.body==="armor"?n.rad*1.32:rh(n)}function Bg(n,t,e,i=!1){let r=new Map,s=t.filter(p=>p.hp>0&&!p.build&&mt[p.type].speed&&!mt[p.type].miner);if(s.length<2)return r;let o=s.reduce((p,m)=>K(p.x+m.x/s.length,p.y+m.y/s.length),K(0,0)),a=Math.atan2(e.y-o.y,e.x-o.x),l=Math.cos(a),f=Math.sin(a),c=[],u=s.map(p=>({a:p,rad:i?V5(mt[p.type]):rh(mt[p.type]),lateral:p.y*l-p.x*f}));u.sort((p,m)=>m.rad-p.rad||p.lateral-m.lateral);let h=Math.min(9,Math.max(3,Math.sqrt(u.reduce((p,m)=>p+4*m.rad**2,0))*1.28)),d=0;for(let p of u){let m=p.rad*2+.17,x=c.at(-1);(!x||x.width+m>h||x.radius>p.rad*1.55)&&(x={width:0,units:[],radius:p.rad,front:d},c.push(x),d+=m),x.width+=m,x.units.push(p)}for(let p of c){let m=-p.width/2,x=d/2-p.front-p.radius-.085;p.units.sort((g,y)=>g.lateral-y.lateral);for(let{a:g,rad:y}of p.units){m+=y+.085;let v=K($t(e.x+x*l-m*f,1,63),$t(e.y+x*f+m*l,1,43));r.set(g,rc(n,mt[g.type],v,5)||e),m+=y+.085}}return r}function zg(n,t,e){let i=mt[t.type],r=mt[e.type];if(!!i.fly!=!!r.fly||r.house||e.in||e.hp<=0)return;let s=t.x-e.x,o=t.y-e.y,a=t.team===e.team?(rh(i)+rh(r))*(i.side===2?.91:1.035):(i.rad+r.rad)*.89;if(Math.abs(s)>a||Math.abs(o)>a)return;let l=Math.hypot(s,o);if(l>=a)return;if(i.miner&&r.miner&&t.team===e.team&&!!t.cargo!=!!e.cargo){let m=l?o/l:1,x=l?-s/l:0;for(let[g,y]of[[t,1],[e,-1]]){let v=K(g.x+m*y*.073,g.y+x*y*.073);Wi(n,i,v)&&(g.x=v.x,g.y=v.y)}return}let f=l?Math.atan2(o,s):t.id,c=Math.min((a-l)*.42,i.miner||r.miner?.065:.49),u=Math.cos(f)*c,h=Math.sin(f)*c,p=t.team===e.team&&t.walk&&e.walk&&l>0&&i.body==="armor"&&r.body==="armor"?Math.min(.062,c*.65):0;if(p){let m=K(t.x+o/l*p,t.y-s/l*p);Wi(n,i,m)&&(t.x=m.x,t.y=m.y)}!t.deploy&&Wi(n,i,K(t.x+u,t.y+h))&&(t.x+=u,t.y+=h),!e.deploy&&Wi(n,r,K(e.x-u,e.y-h))&&(e.x-=u,e.y-=h)}var Dn=Object.freeze({wind:.42,flight:.28,radius:1.06,range:5.4,cooldown:7,damage:42});function zp(n,t){return $t((n-t-Dn.wind)/Dn.flight,0,1)}function Gg(n,t,e,i){let r=Math.ceil(gt(e,i)/.17);for(let s=1;s<=r;s++)if(!Wi(n,t,K(e.x+(i.x-e.x)*s/r,e.y+(i.y-e.y)*s/r)))return!1;return!0}function Vg(n,t,e){let i=mt[e.type],r=gt(t,e);if(t.type!=="2runner"||t.cd>0||t.hold||t.chill>0||t.emp>n.clock||t.nextLeap>n.clock||i.fly||i.house||!i.miner&&i.body!=="inf"||e.hp<=0||e.team===t.team||r<2.55||r>Dn.range)return!1;let s=1-(i.rad+.25)/r,o=K(t.x+(e.x-t.x)*s,t.y+(e.y-t.y)*s);if(!Gg(n,mt[t.type],t,o))return!1;t.leap={...o,radius:Dn.radius+i.rad*.5,from:K(t.x,t.y),t:n.clock,id:e.id},t.nextLeap=n.clock+Dn.cooldown,t.path=null;let a=n.teams[t.team];return a.leaps=(a.leaps||0)+1,!0}function Hg(n,t,e,i){let r=t.leap;if(!r)return!1;if(t.chill>0||t.emp>n.clock||t.hold||t.cmds[0]?.cmd==="move")return delete t.leap,!1;let s=zp(n.clock,r.t);if(!s)return!0;let o=K(r.from.x+(r.x-r.from.x)*s,r.from.y+(r.y-r.from.y)*s);if(!Gg(n,mt[t.type],t,o))return delete t.leap,!0;if(t.x=o.x,t.y=o.y,s<1-1e-6)return!0;delete t.leap,t.landed=n.clock,t.cd=.46;let a=n.all.find(f=>f.id===r.id),l=a&&a.hp>0&&a.team!==t.team&&gt(t,a)<=Dn.radius+mt[a.type].rad*.5;if(i(n,"claws",t,.34,{tx:a&&l?a.x:t.x,ty:a&&l?a.y:t.y,contact:!!l,h:.12}),l){let f=n.teams[t.team];f.tackles=(f.tackles||0)+1,e(n,t.team,a,Dn.damage,{virus:!0,kind:"bite",chill:.85})}return!0}var co=[K(10,10),K(54,10)],$o=(n,t)=>n.teams[t].cutUntil>n.clock,H5=new Set(["0tower","0beam","1tower","2thorn"]),Gp=(n,t)=>H5.has(t.type)&&!t.build&&t.hp>0&&!(t.emp>n.clock)&&gt(t,Ie[t.team])<=15&&!$o(n,t.team);function Wg(n,t,e,i){if(!i||!Gp(n,t)||!["bullet","shell","laser","missile"].includes(e.kind))return!1;let r=(i.sx-t.x)*(t.team?-1:1);return r>0&&Math.abs(i.sy-t.y)<r*1.35}function Xg(n,t,e){for(let[i,r]of co.entries()){let s=n.teams[i],o=i?"敌方":"我方";if($o(n,i))continue;s.cutUntil&&(delete s.cutUntil,e(n,o+"补给恢复，正面屏障重新上线",!!i));let a=!1,l=!1;for(let f of n.all){let c=mt[f.type];!c.speed||c.fly||c.miner||f.temp||f.hp<=0||f.build||f.emp>n.clock||gt(f,r)>3||(f.team===i?l=!0:a=!0)}if(!a||l){s.raid=0;continue}s.raid||e(n,o+"北路补给站遇袭 · 地面部队进圈阻断",!i),s.raid=(s.raid||0)+t,s.raid>=2-1e-7&&(s.raid=0,s.cutUntil=n.clock+24,e(n,o+"断援 24 秒 · 防线失去屏障，出兵减半",!i))}}var sr={range:9.5,half:3.6,width:1.06,arm:.95,span:6.5,delay:46};function Ko(n,t=0,e=0){return{x:n.x-t*n.b+e*n.a,y:n.y+t*n.a+e*n.b}}function sh(n,t){let e=gt(n,t);return{x:t.x,y:t.y,a:e?(t.x-n.x)/e:1,b:e?(t.y-n.y)/e:0,from:n.id}}function oh(n,t,e=0,i=sr.width){let r=t.x-n.x,s=t.y-n.y,o=Math.max(0,Math.abs(s*n.a-r*n.b)-sr.half),a=Math.max(0,Math.abs(r*n.a+s*n.b)-i);return o*o+a*a<=e*e}function oc(n,t){return!n.on||!n.list.some(e=>e.type==="0plant"&&!e.build&&e.hp>0&&!(e.emp>t))?[]:n.list.filter(e=>e.type==="0tower"&&!e.build&&e.hp>0&&!(e.emp>t))}function Vp(n,t,e,i=!1){let r=t.team;if(!t.on)return"供电不足，先补建电厂";if(!t.have.has("plant"))return"需要装甲车间";if(!t.list.some(a=>a.type==="0plant"&&!a.build&&a.hp>0&&!(a.emp>n.clock)))return"装甲车间失能";let s=oc(t,n.clock).sort((a,l)=>gt(a,e)-gt(l,e))[0];if(!s)return"需要可工作的机枪堡";if(r.lineReady>n.clock)return"补充燃烧弹中 · "+Math.ceil(r.lineReady-n.clock)+" 秒";if(gt(s,e)>sr.range)return"请点机枪堡射程圈内的地面";if(Gi(e.x,e.y))return"请瞄准桥面或陆地";let o={...sh(s,e),i:s.team};return i?r.ambush=o:qg(n,r,o),""}function qg(n,t,e){delete t.ambush;let i=n.clock+sr.arm;(n.lines??=[]).push({...e,start:i,end:i+sr.span}),t.lineReady=n.clock+sr.delay,t.barrages=(t.barrages||0)+1}var Hp=2.45;function ah(n){return{...n,...Ko(n,0,2.15)}}function Yg(n,t,e){let i=t.team,r=i.ambush;if(!r)return;if(!t.have.has("plant")||!t.list.some(a=>a.id===r.from&&a.hp>0))return delete i.ambush,"机枪堡或车间已失去，预设解除";if(r.paused=!oc(t,n.clock).some(a=>a.id===r.from),r.paused)return;let s=ah(r),o=0;for(let a of n.all){let l=mt[a.type];if(!(a.team===r.i||a.hp<=0||l.house||l.fly||!e(n,a))&&oh(s,a,0,Hp)&&++o===3)return qg(n,i,r),"敌群进入预设区，机枪堡开火"}}function Zg(n,t,e){if(n.lines?.length){n.lines=n.lines.filter(i=>n.clock<i.end+1.6);for(let i of n.lines)if(!(n.clock<i.start))for(let r of n.all){let s=mt[r.type];if(r.team===i.i||s.fly||s.house||r.hp<=0)continue;let o=n.clock<i.end&&oh(i,r,s.rad*.66);if(o&&(r.burning=n.clock+1.5),o||r.burning>n.clock){let a=s.body==="armor"?4:s.side===2?54:28;e(n,i.i,r,t*a*(o?1:.65),{kind:"burn"})}}}}function jg(n,t,e){if(!e.length||t.team.lineReady>n.clock)return;let i=t.list.find(r=>mt[r.type].key==="hq");if(!(!i||i.hp<=0))for(let r of oc(t,n.clock)){let s=e.filter(f=>!mt[f.type].fly&&gt(f,r)<8);if(s.length<5)continue;let o=s.sort((f,c)=>gt(f,r)-gt(c,r))[0],a=$t(3/Math.max(1,gt(o,i)),0,.65),l={x:o.x+(i.x-o.x)*a,y:o.y+(i.y-o.y)*a};if(!Vp(n,t,l))return}}var ut=n=>mt[n.type],Tn=n=>ut(n).key,Re=n=>!!n&&n.hp>0&&!n.build&&!n.sleep,Si=(n,t)=>n.all.find(e=>e.id===t),ta=(n,t=0)=>n.all.filter(e=>e.team===t&&e.hp>0),Xi=(n,t=0)=>ta(n,t).filter(e=>Re(e)&&ut(e).speed&&!ut(e).miner),ea=(n,t)=>t.reduce((e,i)=>!e||gt(n,i)<gt(n,e)?i:e,null),bi=(n,t=0)=>n.all.find(e=>e.team===t&&Tn(e)==="hq");function gn(n,t,e,i=.45,r={}){n.headless||n.fx.push({kind:t,x:e.x,y:e.y,t:n.clock,life:i,...r})}function wn(n,t,e=!1){n.logs.unshift({text:t,warn:e,t:n.clock}),n.logs.length=Math.min(7,n.logs.length)}function lc(n,t,e,i,r=0){let s=n.teams[t],o=mt[s.side+e],a={id:++n.uid,team:t,type:o.id,x:i.x,y:i.y,hp:o.hp*(r?.25:1),max:o.hp,shield:!r&&Tt[s.side].shield?o.hp*.32:0,build:r,q:[],cmds:[],cd:0,angle:t?Math.PI-.35:.33,lastHit:-10};return n.all.push(a),o.house&&n.rev++,a}function Wp(n=0,t=n===0?2:0,e=0){let i={version:3,clock:0,frame:0,uid:0,rev:0,difficulty:e,won:null,started:!1,all:[],lost:[],scars:[],logs:[],fx:[],zones:[],shots:[],lines:[],events:[],groups:{},known:Array(2816).fill(0),posts:io.map((r,s)=>({...r,name:s?"南站":"北站",owner:-1,meter:0}))};i.teams=[n,t].map((r,s)=>({side:r,code:Tt[r].code,progress:Tt[r].initialProgress?.()??{},money:Tt[r].start,kills:0,deaths:0,converted:0,reclaimed:0,income:0,fury:0,waves:0,ability:0,unlocks:[],seen:[],first:{},truckLoads:0,raids:0,prod:0,attack:[139,94][e],firstWave:[132,87][e],auto:0}));for(let r=0;r<2;r++)lc(i,r,"hq",Ie[r]).sleep=!0;return ix(i),i}function xn(n,t=0){let e=n.teams[t],i=ta(n,t),r=new Set,s=0,o=0,a=0;for(let c of i){let u=ut(c);!u.house&&!c.temp&&a++;for(let h of c.q)a+=mt[h.type].count;Re(c)&&(r.add(u.key),u.power>0&&!ze(n,c)&&(s+=u.power),u.power<0&&(o-=u.power))}let l=n.posts.filter(c=>c.owner===t);l.length&&r.add("post");let f=Tt[e.side].milestones;if(f&&r.has("hq"))for(let[c,u]of Object.entries(f))u.met({team:e,sites:l,list:i,clock:n.clock})&&r.add(c);return{team:e,list:i,have:r,supply:s,load:o,pop:a,sites:l,limit:Tt[e.side].limit,on:s>=o}}function Es(n,t,e){let i=n.teams[t];i.money+=e,i.income+=e}function Jg(n){if(n.started)return!1;n.started=!0;for(let t of n.all)t.sleep=!1,t.build=ut(t).time,t.hp=t.max*.25;return!0}var ze=(n,t)=>t.emp>n.clock;function d0(n,t){return n.needs.filter(e=>!t.have.has(e)).map(e=>ao(n.side,e))}var cc=(n,t)=>n.key!=="hq"&&!d0(n,t).length;function ts(n,t,e,i=xn(n,t)){let r=d0(e,i);if(e.side!==i.team.side||e.key==="hq")return"无法建造";if(r.length)return"需要"+r.join("、");if(i.team.money<e.cost)return Tt[e.side].resource+"不足 · 还差 "+Math.ceil(e.cost-i.team.money);if(e.house&&i.list.filter(s=>s.build).length>=2)return"两组施工人员正在忙碌";if(!e.house){if(i.pop+e.count>i.limit)return"达到单位上限";if(!i.list.some(s=>Re(s)&&Tn(s)===e.factory&&s.q.length<6))return"队列已满"}return""}var Xp=n=>Tn(n)==="hq"?10.7:Tt[ut(n).side].swarm?8:6.5;function or(n,t,e,i){let r=e.rad;return i.x<r+1||i.x>64-r-1||i.y<r+1||i.y>44-r-1?"请留在港区内":!n.all.some(s=>s.team===t&&Re(s)&&ut(s).house&&gt(s,i)<=Xp(s))&&!n.posts.some(s=>s.owner===t&&gt(s,i)<6)?"请靠近基地或己方聚集区":i.x+r>29&&i.x-r<35||Vi(n.map).blocks.some(s=>nc(i,s,r))?"桥梁、水道或建筑遮挡":li.some(s=>gt(s,i)<r+1.26)||io.some(s=>gt(s,i)<r+1.5)?"请避开矿区与信号站":n.all.some(s=>s.hp>0&&!ut(s).fly&&gt(s,i)<r+ut(s).rad+.24)?"占地冲突，换块空地":""}function lh(n,t,e,i){let r=ts(n,t,e)||or(n,t,e,i);return r||(n.teams[t].money-=e.cost,lc(n,t,e.key,i,e.time),"")}function Qo(n,t,e,i){let r=xn(n,t),s=ts(n,t,e,r);if(s)return s;let o=r.list.filter(a=>Re(a)&&Tn(a)===e.factory&&a.q.length<6).sort((a,l)=>(l.id===i)-(a.id===i)||a.q.length-l.q.length)[0];return o.q.push({type:e.id,left:e.time}),r.team.lastFactory=o.id,r.team.money-=e.cost,""}function qp(n,t,e){if(!t?.q[e])return;let[i]=t.q.splice(e,1);n.teams[t.team].money+=mt[i.type].cost}function $g(n,t){if(!(!t||!ut(t).house||Tn(t)==="hq"||t.hp<=0)){for(n.teams[t.team].money+=Math.round(ut(t).cost*(t.build?.85:.5*t.hp/t.max));t.q.length;)qp(n,t,0);t.sold=!0,t.hp=0,n.rev++}}function Fn(n,t,e,i,r=null,s=!1){let o=r||e==="hold"||e==="stop"?null:Bg(n,t,i,e==="move");for(let a of t){if(!Re(a))continue;if(ut(a).house){(i||e==="stop")&&(a.rally=e==="stop"?null:K(i.x,i.y));continue}if(s||(a.cmds=[],a.path=null,a.target=null,a.hold=!1,(e==="move"||e==="stop"||e==="hold")&&delete a.leap),e==="hold"||e==="stop"){a.hold=e==="hold";continue}if(ut(a).miner){a.mine=ea(i,li);continue}let l=o?.get(a)||K($t(i.x,.5,64-.5),$t(i.y,.5,44-.5));a.cmds.length<16&&a.cmds.push({...l,cmd:e,id:r?.id})}}function Kg(n,t,e){let i=t.filter(s=>s.team===0&&Re(s)&&ut(s).speed&&!ut(s).miner);if(!i.length)return 0;let r=e?[K(18,10),n.posts[0],co[1],li[1]]:[n.posts[1],K(39,30),Ie[1]];for(let[s,o]of r.entries()){Fn(n,i,"attack",o,null,s>0);for(let a of i)a.cmds.at(-1).march=!0;if(o===co[1])for(let a of i)ut(a).fly||(a.cmds.at(-1).raid=!0);if(n.posts.includes(o))for(let a of i){if(ut(a).fly)continue;let l=a.cmds.at(-1);l.capture=n.posts.indexOf(o)}}return i.length}var Qg=Math.PI/2- -.33;function tx(n,t,e){return e.x<t.rad||e.x>64-t.rad||e.y<t.rad||e.y>44-t.rad||!Wi(n,t,e)||Vi(n.map).blocks.some(i=>nc(e,i,t.rad))||Gi(e.x-t.rad,e.y)||Gi(e.x+t.rad,e.y)?!1:!n.all.some(i=>i.hp>0&&!ut(i).fly&&gt(i,e)<ut(i).rad+t.rad+.045)}function ex(n,t,e){return K(n.x+Math.cos(t)*e,n.y+Math.sin(t)*e)}function Yp(n,t,e){let i=ex(t,Qg,3.12);return tx(n,e,i)?i:null}function W5(n,t,e){let i=Yp(n,t,e);if(i)return i;for(let r of[3.12,4.14,5.16])for(let s=0;s<24;s++){let o=ex(t,Qg+Math.ceil(s/2)*(s%2?1:-1)*Math.PI/12,r);if(tx(n,e,o))return o}}function nx(n,t,e,i){let r=t.team?-1:1;for(let s=0;s<e.count;s++){let o=i||rc(n,e,K(t.x+r*(ut(t).rad+1),t.y+(s-(e.count-1)*.5)*.88));if(o||(o=rc(n,e,t,20)),!o)continue;let a=lc(n,t.team,e.key,o);i&&(a.angle=Math.atan2(o.y-t.y,o.x-t.x)),!e.miner&&t.rally&&Fn(n,[a],"attack",t.rally),gn(n,"spawn",a,.7,{f:e.side})}}function X5(n,t,e){let i=ea(t,n.all.filter(o=>o.team===t.team&&Re(o)&&Tn(o)==="mine"));if(!i&&t.cargo&&(t.dump=0),t.dump&&!t.cargo){t.dump+=e,t.dump>=1&&(t.dump=0);return}if(!i)return;let r=t.cargo?i:t.mine||ea(i,li),s=t.cargo?ut(i).rad+1:1.84;if(gt(t,r)>s&&!(t.dump&&t.dock===i.id)){t.dump=0,sc(n,t,r,s-.46,e);return}if(t.cargo){if(t.dock=i.id,t.dump=(t.dump||0)+e,t.dump<.57)return;let o=n.all.some(a=>a.team===t.team&&a.type==="0escort"&&Re(a)&&!ze(n,a)&&gt(t,a)<=5);Es(n,t.team,o?135:100),t.cargo=!1,t.path=null,n.teams[t.team].truckLoads++,gn(n,"money",t,1.1,{text:o?"+135 护送":"+100"})}else(t.work=(t.work||0)+e)>3.3&&(t.work=0,t.cargo=!0,t.path=null)}function ix(n){for(let r=0;r<n.known.length;r++)n.known[r]===2&&(n.known[r]=1);let t=xn(n),e=r=>r.type==="0scan"&&Re(r)&&t.on&&!ze(n,r),i=t.list.some(e)&&n.clock%30<6&&bi(n,1);for(let r of[...t.list,...n.posts.filter(s=>s.owner===0),...n.posts[0].owner===0&&n.teams[0].reconUntil>n.clock?[K(48,28)]:[],...i?[{x:i.x,y:i.y}]:[]]){let s=r.type?e(r)?17:Tn(r)==="hq"?14:ut(r).house?8:Math.max(8,(As[ut(r).gun]?.reach||4)+2):r===n.posts[0]?14:9;for(let o=Math.max(0,Math.floor(r.y-s));o<Math.min(44,r.y+s);o++){let a=Math.sqrt(Math.max(0,s*s-(o+.5-r.y)**2));n.known.fill(2,64*o+Math.max(0,Math.floor(r.x-a)),64*o+Math.min(64,Math.ceil(r.x+a)))}}}var uo=(n,t)=>t.team===0||n.known[xe(t)]===2;function rx(n,t=0){let e=xn(n,t),i=e.team,r=i.side,s=!e.on&&mt[r+"grid"]?"grid":Ug[r].find(c=>c==="grid2"?e.list.filter(u=>Tn(u)==="grid"&&Re(u)).length<2:c==="wave"?!i.waves:c==="post"?!e.sites.length:!e.have.has(c)&&(!i.seen.includes(c)||mt[r+c]?.house||c==="truck"));if(!s)return{title:"摧毁敌方核心",body:"全选部队，进攻小地图上的红色核心。"};if(s==="wave")return{title:"发动尸潮",body:"狂躁达到 60 后，向对岸指定奔袭目标。",skill:!0};if(s==="post")return{post:!0,title:"夺下一座聚集区",body:"让地面单位在金色圆环内驻留 6 秒。"};let o=mt[r+(s==="grid2"?"grid":s)],a=o.needs.find(c=>!e.have.has(c)&&Tt[r].milestones?.[c]);if(a){let c=Tt[r].milestones[a];return{title:c.name,body:c.tip||o.tip}}let l=e.list.find(c=>c.build&&c.type===o.id||c.q.some(u=>u.type===o.id));return{title:l?(o.house?"正在建造":"正在集结")+o.name:s==="hq"?Tt[r].deploy:(o.house?"建造":"召集")+o.name,body:o.tip,d:o,busy:!!l}}function fc(n,t,e){return ea(e,[bi(n,t),...n.posts.filter(i=>i.owner===t)].filter(Boolean))}function Zp(n,t,e){return t.list.find(i=>i!==e&&i.type===e.type&&!i.build&&!ze(n,i)&&i.hp>0&&gt(i,e)<=8)}function sx(n,t,e,i=!1){return!Number.isFinite(e.x+e.y)||e.x<0||e.x>=64||e.y<0||e.y>=44?"请选择战场内的地面":Vp(n,xn(n,t),e,i)}var p0=6;function ch(n,t){return Xi(n,t.team).filter(e=>gt(t,e)<=p0&&!ze(n,e))}function jp(n,t,e){if(!Re(e)||e.team!==t||e.type!=="2howl"||!n.all.includes(e)||n.won!==null)return"请先选中尖啸者";if(ze(n,e))return"尖啸者已失能";if(e.nextCry>n.clock)return"恢复中 · "+Math.ceil(e.nextCry-n.clock)+" 秒";let i=n.teams[t];if(i.fury<20)return"狂躁不足 20";let r=ch(n,e).filter(s=>s.chill>0||!(s.rage>=4));if(!r.length)return"范围内已在奔袭";i.fury-=20,i.cries=(i.cries||0)+1,e.nextCry=n.clock+24,e.screamed=n.clock;for(let s of r)s.chill=0,s.frost=0,s.rage=Math.max(s.rage||0,4);return gn(n,"cry",e,.78,{r:p0,h:1.42,count:r.length}),""}function h0(n,t,e){let i=xn(n,t),r=i.team,s=r.side,o=Tt[s];if(s===0&&!i.have.has("silo"))return"需要天穹发射井（火控中心＋截听阵列）";if(!i.have.has(o.requires))return"需要"+ao(s,o.requires);if(!i.on)return"电网离线";if(mt[s+o.requires]&&!i.list.some(a=>Tn(a)===o.requires&&Re(a)&&!ze(n,a)))return ao(s,o.requires)+"已失能";if(r.ability>n.clock)return"恢复中 · "+Math.ceil(r.ability-n.clock)+" 秒";if(o.cast){let a=o.cast({s:n,i:t,p:e,team:r,stats:i,army:Xi(n,t),income:l=>Es(n,t,l)});if(a)return a}else if(o.swarm){if(r.fury<60)return"狂躁不足 60";r.fury-=60,r.waves++;let a=fc(n,t,e),l=12+Math.min(r.waves*3,12);for(let f=0;f<l;f++)n.events.push({i:t,f:s,x:a.x,y:a.y,post:n.posts.indexOf(a),to:K(e.x,e.y),runner:f%4===0,due:n.clock+.15*f});for(let f of Xi(n,t))f.rage=16;t?(n.danger=K(a.x,a.y),wn(n,"第 "+r.waves+" 波尸潮 · "+(a.name||"东岸")+"方向，"+l+" 名感染者",!0)):wn(n,"第 "+r.waves+" 波尸潮 · "+l+" 名追猎者奔向猎场")}else{if(!t&&n.known[xe(e)]!==2)return"需要目标区域视野";if(s===0){for(let a=0;a<3;a++)n.events.push({i:t,f:s,x:e.x,y:e.y,due:n.clock+3+.72*a,salvo:a,r:5.6-a});n.danger=K(e.x,e.y),t||wn(n,"天穹锁定 · 三轮收束打击，空格查看落点")}else n.events.push({i:t,f:s,x:e.x,y:e.y,due:n.clock+.7});t&&wn(n,"敌军发动"+o.skill,!0)}return r.ability=n.clock+o.cooldown,""}function q5(n,t){if(t.f===2){if(t.post>=0&&n.posts[t.post]?.owner!==t.i)return;let r=t.runner?"runner":"inf",s=mt["2"+r],o=rc(n,s,K(t.x+Math.cos(t.due*21)*2.4,t.y+Math.sin(t.due*21)*2.4));if(!o||n.all.length>=300)return;let a=lc(n,t.i,r,o);a.temp=n.clock+49,a.rage=16,Fn(n,[a],"attack",t.to),gn(n,"spawn",o,.51,{f:2});return}let e=t.r??5;gn(n,t.f?"emp":"blast",t,1.3,{r:e}),t.f===0&&gn(n,"shockfront",t,1.65,{r:e});let i=0;for(let r of[...n.all])r.team!==t.i&&gt(r,t)<e+ut(r).rad&&(n.known[xe(r)]===2&&i++,t.f===0?fo(n,t.i,r,150*Math.max(.35,1-.65*gt(r,t)/e)):(r.emp=n.clock+8,r.shield=0));t.f===0&&t.i===0&&wn(n,"天穹 "+(t.salvo+1)+"/3 · "+(i?"命中视野内目标 "+i:"视野内未确认命中"))}function Y5(n,t,e){if(!Tt[e.side].swarm||e.house||t.temp||e.fly)return;let i=e.body==="armor"?2.36:1.85,r=n.zones.find(s=>s.i===t.team&&gt(s,t)<1.18);if(r){r.end=n.clock+8.7,r.r=Math.max(r.r,i);return}n.zones.length>=36&&n.zones.splice(n.zones.findIndex(s=>s.end===Math.min(...n.zones.map(o=>o.end))),1),n.zones.push({x:t.x,y:t.y,r:i,i:t.team,start:n.clock+.7,end:n.clock+8.7})}function Z5(n,t){if(!n.zones.length)return;let e=n.all.filter(i=>Re(i)&&!(i.emp>n.clock)&&ut(i).cleanse);n.zones=n.zones.filter(i=>{if(n.clock>=i.end)return!1;let r=e.find(a=>a.team!==i.i&&!(a.purge>n.clock)&&gt(a,i)<ut(a).cleanse),s=n.lines?.find(a=>a.i!==i.i&&a.start<=n.clock&&n.clock<a.end&&oh(a,i,.4));if(!r&&!s)return!0;r&&(r.purge=n.clock+1.25);let o=n.teams[r?.team??s.i];return o.sterilized=(o.sterilized||0)+1,gn(n,"purified",i,.72,{r:i.r}),!1});for(let i of n.all){if(i.hp<=0||!ox(ut(i)))continue;let r=n.zones.find(s=>s.i!==i.team&&n.clock>=s.start&&gt(i,s)<s.r);r&&(!i.team&&!(n.zoneWarn>n.clock)&&(wn(n,"步兵染疫 · 撤出紫圈，喷火兵靠近可净化",!0),n.zoneWarn=n.clock+14),fo(n,r.i,i,4*t,{virus:!0}))}}function ox(n){return n.body==="inf"&&!n.fly&&!Tt[n.side].swarm&&!Tt[n.side].synthetic}function fo(n,t,e,i,r={},s){if(!e||e.hp<=0)return;let o=ut(e),a=n.teams[t];if(r.virus&&ox(o)&&(e.disease=n.clock+7),r.freeze&&!o.house&&!o.fly&&(e.frost=n.clock+3),r.shatter&&e.frost>n.clock&&e.chill>0&&(e.frost=0,e.chill=0,i+=o.body==="armor"?64:28,a.shatters=(a.shatters||0)+1,gn(n,"fracture",e,.58)),r.acid&&(e.acid=n.clock+6),r.chill&&(e.chill=r.chill),o.body==="inf"&&(i*=r.soft||1),o.house&&(i*=r.structure||(r.kind==="bullet"||r.virus?.55:1)),o.body==="armor"&&(i*=r.hard||(["bullet","bite"].includes(r.kind)?.7:1)),s&&o.guard&&(r.kind==="bullet"||r.kind==="shell"||r.kind==="lob")&&Number.isFinite(s.sx)&&Math.cos(Math.atan2(s.sy-e.y,s.sx-e.x)-e.angle)>.34&&(i*=1-o.guard,e.blocked=n.clock),Wg(n,e,r,s)&&(i*=.38,e.blocked=n.clock),e.acid>n.clock&&(i*=1.35),t===1&&!n.difficulty&&(i*=.79),e.shield>0){let l=Math.min(e.shield,i);e.shield-=l,i-=l}if(e.lastHit=n.clock,e.hp-=i,!e.team&&o.house&&n.clock>(n.warn||0)&&(n.danger=K(e.x,e.y),n.warn=n.clock+10,wn(n,o.name+" 正遭到攻击 · 空格定位",!0)),!(e.hp>0)&&(Y5(n,e,o),a.kills++,n.teams[e.team].deaths++,!e.temp&&!o.house&&n.lost.length<80&&n.lost.push({x:e.x,y:e.y,id:e.id,due:n.clock+36}),Tt[a.side].swarm&&!e.temp&&(Es(n,t,o.house?75:21),a.fury=Math.min(a.fury+4,100),e.disease>n.clock&&n.all.length<300))){let l=lc(n,t,"inf",e);l.temp=n.clock+46,l.rage=7,a.converted++,gn(n,"turn",l,1.2)}}function ax(n,t){let e=As[t.k],i=Si(n,t.to),r=e.kind==="missile"&&i?i:t;if(e.splash){gn(n,e.kind==="acid"?"acidBurst":e.kind==="orb"?"orbBurst":e.kind==="ice"?"emp":"blast",r,.59,{r:e.splash});for(let s of n.all.slice()){if(s.team===t.i||s.hp<=0||ut(s).fly&&!e.aa)continue;let o=gt(s,r);if(!(o>e.splash+ut(s).rad)){if(e.pull&&!ut(s).house&&o>.8){let a=K((s.x+r.x)*.5,(s.y+r.y)*.5);Wi(n,ut(s),a)&&Object.assign(s,a,{path:null})}fo(n,t.i,s,e.damage*(t.to===s.id?1:.64),e,t)}}}else i&&i.team!==t.i&&fo(n,t.i,i,e.damage,e,t);if(e.chain&&i){let s=[i];for(let o=0;o<e.chain;o++){let a=s.at(-1),l=ea(a,n.all.filter(f=>f.team!==t.i&&f.hp>0&&!s.includes(f)&&gt(a,f)<3.8));if(!l)break;gn(n,"arc",a,.28,{tx:l.x,ty:l.y}),fo(n,t.i,l,e.damage*.7,e),s.push(l)}}}function j5(n,t,e,i){let r=ut(t),s=i.velocity?gt(t,e)/i.velocity:0;t.fired=n.clock,t.cd=i.cd/(t.rage>0?1.42:t.howl?1.25:1);let o={i:t.team,to:e.id,k:t.missiles?"rocket":r.gun,sx:t.x,sy:t.y,x:e.x,y:e.y,due:n.clock+s},a=r.id==="0tower"?1.709:{tank:1.93,arty:2.87,tower:1.14,at:.82,inf:.87,frost:.87}[r.key]||0,l=Math.min(a,gt(t,e)*.76);gn(n,i.kind,K(t.x+Math.cos(t.angle)*l,t.y+Math.sin(t.angle)*l),s||.19,{tx:e.x,ty:e.y,soldier:r.id==="0inf"||r.id==="0at"?t.id:void 0,emitter:r.id==="1mech"||r.id==="1drone"?t.id:void 0,air:r.fly,up:ut(e).fly,h:r.id==="0tower"?1.121:r.key==="arty"?2.71:r.house||r.key==="tank"?1.35:r.body==="inf"?1:.95}),s?n.shots.push(o):ax(n,o),i.suicide&&(t.hp=0)}var Jp=n=>n.on?1:.26,$p=(n,t)=>n.on||t.power>=0?1:.55;function J5(n,t,e,i,r){let s=i.team;if(t.repair&&t.hp<t.max&&s.money>r*9&&(t.hp=Math.min(t.max,t.hp+r*32),s.money-=r*9),t.hp>=t.max&&(t.repair=!1),ze(n,t))return;let o=e.key;if(Tt[e.side].shield&&o==="mine"&&i.on){let l=i.list.filter(f=>Re(f)&&Tn(f)==="mine").length;Es(n,t.team,r*(10+$t(i.supply-i.load,0,118)*.099)/Math.pow(l,.68))}if(o==="pit"){let l=i.list.filter(f=>Re(f)&&Tn(f)==="pit").length;Es(n,t.team,r*9/l**.66)}let a=t.q[0];if(a&&(a.left-=r*Jp(i)*($o(n,t.team)?.5:1))<=0){let l=mt[a.type],f=t.type==="0plant"?W5(n,t,l):null;if(t.type==="0plant"&&!f){!a.blocked&&!t.team&&wn(n,"装甲车间出口受阻，移开周围部队",!0),a.blocked=!0,a.left=0;return}t.q.shift(),o==="forge"&&(t.hatched=n.clock),nx(n,t,l,f),t.team||wn(n,l.name+" 到位"+(l.count>1?" × "+l.count:""))}}function $5(n,t,e,i){let r=ut(t),s=i.team;if(t.walk=!1,t.cd-=e,t.rage>0&&(t.rage-=e),t.chill>0&&(t.chill-=e),t.build){let c=Math.min(t.build,e*$p(i,r));t.build-=c,t.hp=Math.min(t.max,t.hp+c*t.max*.75/r.time),t.build<1e-6&&(t.build=0,gn(n,"spawn",t,1,{f:r.side}),t.team||wn(n,r.name+" 已就绪"),r.key==="hq"&&Tt[s.side].swarm&&nx(n,t,mt[s.side+"inf"]));return}if(r.house&&J5(n,t,r,i,e),t.leap&&Hg(n,t,fo,gn)||ze(n,t)||r.house&&!i.on&&r.power<0)return;if(Tt[r.side].shield&&i.on&&n.clock-t.lastHit>5&&(t.shield=Math.min(t.max*.32,t.shield+e*t.max*.045)),r.miner){X5(n,t,e);return}if(t.type==="1tower"&&i.supply-i.load>=18&&!(t.discharge>n.clock)){let c=n.all.filter(u=>u.team!==t.team&&u.hp>0&&!ut(u).house&&!ut(u).fly&&gt(u,t)<=6);if(c.length>=5){let u=Zp(n,i,t);u&&gn(n,"arc",t,.62,{tx:u.x,ty:u.y,h:2.7}),t.discharge=n.clock+23,s.discharges=(s.discharges||0)+1;for(let h of i.list)gt(t,h)<=7&&(h.shield=Math.min(h.max*.32,h.shield+c.length*14));gn(n,"emp",t,.76,{r:6});for(let h of c)gn(n,"arc",t,.35,{tx:h.x,ty:h.y,h:2.7}),h.chill=3.25,fo(n,t.team,h,u&&ut(h).body==="inf"?84:44)}}let o=t.cmds[0],a=o?.id&&Si(n,o.id),l=()=>{t.cmds.shift(),t.path=null};if(o?.id&&(!a||a.hp<=0)){l();return}if(o?.cmd==="move"){sc(n,t,o,.4,e)&&l();return}if(r.id==="0field"){let c=i.list.filter(u=>Re(u)&&ut(u).body==="armor"&&u.hp<u.max&&gt(u,t)<4).sort((u,h)=>u.hp/u.max-h.hp/h.max)[0];c&&(c.hp=Math.min(c.max,c.hp+16*e),n.frame%7===0&&gn(n,"heal",t,.23,{tx:c.x,ty:c.y}))}r.id==="0escort"&&(t.missiles=i.list.some(c=>c.type==="0at"&&Re(c)&&!ze(n,c)&&gt(t,c)<4));let f=As[t.missiles?"rocket":r.gun];if(f){let c=h=>h&&h.hp>0&&h.team!==t.team&&(!ut(h).fly||f.aa),u=a||Si(n,t.target);if(a&&!c(a)){l();return}if(!a&&(!c(u)||n.frame%6===t.id%6||gt(t,u)>f.reach+5)){let h=1/0;u=null;for(let d of n.all){if(!c(d))continue;let p=gt(t,d)-ut(d).rad-r.rad;if(p<(f.min||0)&&f.min||p>f.reach+(t.hold||r.house?0:Tt[r.side].swarm?5:2.4))continue;let x=(r.id==="2runner"&&!(t.nextLeap>n.clock)&&p>f.reach&&(ut(d).miner||ut(d).body==="inf")?-2.1:0)+(["2thorn","0beam"].includes(r.id)&&ut(d).body==="armor"?-6:0)+p+(p>f.reach?4:0)+(ut(d).house&&!ut(d).gun?3:0);x<h&&(u=d,h=x)}t.target=u?.id}if(u){let h=gt(t,u)-ut(u).rad-r.rad;if(t.angle=Math.atan2(u.y-t.y,u.x-t.x),h<=f.reach&&(!f.min||h>=f.min)){t.cd<=0&&j5(n,t,u,f);return}if(h>f.reach&&r.speed&&!t.hold){if(r.id==="2runner"&&Vg(n,t,u))return;sc(n,t,u,ut(u).rad+r.rad+f.reach*.88,e);return}if(a){l();return}}}if(o?.raid&&gt(t,co[1-t.team])<=3){o.leave??=n.clock+4,($o(n,1-t.team)||n.clock>=o.leave)&&l();return}if(o?.capture!=null){let c=n.posts[o.capture];if(c.owner===t.team){l();return}if(gt(t,c)<2.65){o.until??=n.clock+9,n.clock>o.until&&l();return}}o&&sc(n,t,o,.43,e)&&l()}function K5(n,t){for(let e of n.posts){let i=new Set;for(let s of n.all)!Re(s)||ut(s).house||ut(s).miner||ut(s).fly||gt(e,s)>2.8||i.add(s.team);let[r]=i;i.size===1&&e.owner!==r?(e.candidate!==r&&(e.meter=0,e.candidate=r),e.meter+=t/6,e.meter>=1&&(e.owner=r,e===n.posts[0]&&(n.teams[r].reconUntil=n.clock+10,r||wn(n,"北站接入 · 敌方桥头侦察 10 秒")),e.meter=0,wn(n,(r?"敌方":"我方")+"夺取"+e.name,!!r))):(!i.size||i.size===1)&&(e.meter=Math.max(0,e.meter-t/4)),e.owner>=0&&Es(n,e.owner,t*(e===n.posts[1]?7:5))}}function ac(n,t,e,i=Ie[t]){let r=e.key==="mine"&&e.side===0;for(let s=0;s<135;s++){let o=4+s%5*1.38,a=2.39996*s+(r?3.3:e.key==="tower"?.17:1.34),l=K(i.x+(t?-1:1)*Math.cos(a)*o,i.y+Math.sin(a)*o);if(!or(n,t,e,l))return l}}function Q5(n,t,e){let i=t.list.filter(f=>f.type===e.id&&f.hp>0),r=Ie[1],s=i.length>1&&i.filter(f=>f.y<26).length<(n.posts[0].owner===0?2:1),o=s?K(r.x-4,r.y-7):K(r.x-8,r.y+1.5),a=1/0,l;for(let f=r.x-9;f<=r.x+3;f+=.5)for(let c=r.y-6;c<=r.y+6;c+=.5){let u=K(f,c),h=gt(u,o),d=gt(u,r),p=i.filter(x=>gt(x,u)<=8),m=h*.9+d*.7-(s?1.5:5)*p.length+p.reduce((x,g)=>x+Math.max(0,4.6-gt(g,u))*2,0);s&&!p.length||m>=a||or(n,1,e,u)||(a=m,l=u)}return l}function tw(n,t){let e=t.team,i=e.side,r=g=>mt[i+g],s=g=>t.list.filter(y=>Tn(y)===g).length;if(Tt[i].think)return Tt[i].think({s:n,st:t,train:g=>Qo(n,1,r(g)),build:g=>{let y=r(g),v=ac(n,1,y);return v&&lh(n,1,y,v)},power:g=>h0(n,1,g),army:Xi(n,1),order:Fn});let{policy:o}=Tt[i],l=Tt[n.teams[0].side].swarm&&(i===0||i===1),f=l&&i===1&&n.difficulty&&t.have.has("camp"),c=f&&(s("tower")<2||s("grid")<2),u=l?i===0?["grid","camp","mine","truck","tower","plant",...n.difficulty?["truck"]:[],"tank","grid","tower","tech"]:["grid","mine","camp","tower","grid",...n.difficulty?["mine","tower"]:[],"air",...n.difficulty?["tower","grid"]:["tower"],...f&&n.posts[0].owner===0?["tower"]:[],"tech"]:Tt[i].plan,h=g=>t.list.flatMap(y=>y.q).filter(y=>y.type===i+g).length;if(l){let g=Xi(n).filter(y=>gt(y,Ie[1])<14||t.list.some(v=>gt(v,y)<8));if(g.length>=4){e.underAttack=n.clock+4;for(let y of t.list)ut(y).house&&y.hp<y.max&&(c&&(y.hp>y.max*.4||Tn(y)!=="hq")?y.repair=!1:e.money>90&&(y.repair=!0));if(i===1&&t.have.has("tech")){let y=g.slice().sort((v,M)=>gt(v,Ie[1])-gt(M,Ie[1]))[0];h0(n,1,y)}}}let p=f&&s("grid")<2&&t.list.some(g=>g.type==="1tower"||g.type==="1air")?"grid":u.find((g,y)=>s(g)+t.list.flatMap(v=>v.q).filter(v=>v.type===i+g).length<u.slice(0,y+1).filter(v=>v===g).length);if(p&&!ts(n,1,r(p),t)){let g=r(p);if(g.house){let y;if(l&&p==="tower"){let v=[K(45.3,31),i===1&&n.difficulty?K(48.7,27.3):K(51,23.5),f?K(51.5,31.4):K(48.4,29.4),K(47,32.4)];y=f&&s("tower")?Q5(n,t,g):v.find(M=>!or(n,1,g,M))}f&&p==="grid"&&s("tower")>=2&&(y=[K(57,31),K(56,26),K(58,28)].find(v=>!or(n,1,g,v))),f&&p==="tech"&&(y=[K(58,30),K(56,33),K(59,28),K(54,34)].find(v=>!or(n,1,g,v))),f&&p==="air"&&(y=[K(57,32),K(59,26),K(59,34)].find(v=>!or(n,1,g,v))),p==="thorn"&&(y=[K(48,29),K(49,27),K(50,30)].find(v=>!or(n,1,g,v))),y??=ac(n,1,g),y&&lh(n,1,g,y)}else Qo(n,1,g)}if(l&&i===0&&t.have.has("plant")&&s("tank")<(n.difficulty?3:1)&&!h("tank")&&e.money>=315&&Qo(n,1,r("tank")),l&&i===1&&!c&&t.have.has("air")&&s("drone")<(f&&n.clock>155&&s("tower")>=2?3:2)&&!h("drone")&&Qo(n,1,r("drone")),(!c||e.money>490)&&(e.money>490||!p||t.pop<(l?2:4))&&t.pop<(n.difficulty?61:37))for(let g=0;g<o.length;g++){let y=r(o[e.prod++%o.length]);if(!Qo(n,1,y))break}let m=Xi(n,1);if(f&&n.posts[0].owner===0&&!(e.retake>n.clock)&&!(e.underAttack>n.clock)&&t.on){let g=m.filter(y=>!ut(y).fly&&!y.cmds.length&&gt(y,Ie[1])<15).sort((y,v)=>ut(v).speed-ut(y).speed).slice(0,2);if(g.length){Fn(n,g,"attack",n.posts[0]);for(let y of g)y.patrolUntil=n.clock+15;e.retake=n.clock+32,e.patrols=(e.patrols||0)+1}}let x=f?bi(n,0):null;if(f&&x&&n.clock>=180&&!(e.nextWing>n.clock)&&t.on&&t.list.filter(g=>g.type==="1tower"&&Re(g)&&!ze(n,g)).length>=2){let g=m.filter(y=>ut(y).fly&&gt(y,Ie[1])<15&&!y.cmds.some(v=>v.id&&v.id===x?.id));if(g.length>=(e.sorties>=2?3:2)&&bi(n,1)?.hp>bi(n,1)?.max*.5){let y=bi(n,0);y&&(Fn(n,g,"move",K(6,39)),Fn(n,g,"move",K(2.5,29),null,!0),Fn(n,g,"focus",y,y,!0),e.sorties=(e.sorties||0)+1,e.nextWing=n.clock+38,wn(n,"研究所无人机越河突袭 · 保护感染源",!0))}}if(n.clock>=e.attack&&m.length&&!(e.underAttack>n.clock)){let g=m.filter(M=>!(f&&ut(M).fly&&M.cmds.some(T=>T.id&&T.id===x?.id))&&!(M.patrolUntil>n.clock)&&(!M.cmds.length||gt(M,Ie[1])<13)),y=!n.difficulty&&!e.raids?g.slice(0,Math.ceil(g.length*.42)):g,v=f&&n.posts[0].owner===0||e.raids%3===1;if(v&&Fn(n,y,"attack",K(43,10)),Fn(n,y,"attack",v?K(23,10):K(26,30),null,v),v&&n.difficulty){let M=y.filter(T=>!ut(T).fly).slice(0,3);Fn(n,M,"attack",co[0],null,!0);for(let T of M)T.cmds.at(-1).raid=!0}if(Fn(n,y,"attack",Ie[0],null,!0),Tt[i].shield){let M=y.filter(S=>ut(S).fly),T=ta(n).find(S=>Tn(S)==="grid");T&&Fn(n,M,"focus",T,T)}if(i===2&&e.raids%2===1){let M=ta(n).find(S=>ut(S).miner),T=y.filter(S=>S.type==="2runner"||S.type==="2inf").slice(0,5);M&&T.length&&(Fn(n,T,"move",K(24,30)),Fn(n,T,"focus",M,M,!0),n.danger=K(M.x,M.y),wn(n,"尸群绕袭矿车 · 调哨狼护矿，空格定位",!0))}e.raids++,e.attack=n.clock+(n.difficulty?38:57)}if(!Tt[i].swarm&&(n.clock>e.attack-28||e.raids)){let g=ea(Ie[1],Xi(n));g&&m.some(y=>gt(y,g)<9)&&h0(n,1,g)}}function ia(n){let t=n.teams[1];return t.waveHeld?1/0:Math.ceil(t.firstWave-n.clock-1e-7)}function ew(n,t){let e=t.team,i=Tt[e.side];if(!i.swarm||i.think||!t.have.has("hq"))return;if(!(t.have.has(i.requires)&&t.list.some(s=>Tn(s)===i.requires&&Re(s)&&!ze(n,s)))){!e.waveHeld&&ia(n)<=25&&wn(n,"尸潮集结中断 · 趁机巩固防线",!0),e.waveHeld=!0;return}e.waveHeld&&(e.waveHeld=!1,e.firstWave=Math.max(e.firstWave,n.clock+18)),!(n.clock+1e-7<e.firstWave)&&(h0(n,1,Ie[0])?(e.waveHeld=!0,wn(n,"尸潮尚未成形 · 暂时解除警报",!0)):e.firstWave=n.clock+(n.difficulty?65:86))}function lx(n,t=.05){if(n.won!==null||!n.started)return;n.clock+=t,n.frame++,n.fx=n.fx.filter(s=>n.clock-s.t<s.life),n.shots=n.shots.filter(s=>n.clock<s.due?!0:(ax(n,s),!1)),n.events=n.events.filter(s=>n.clock<s.due?!0:(q5(n,s),!1)),Xg(n,t,wn),Zg(n,t,fo),Z5(n,t);let e=n.teams.map((s,o)=>xn(n,o));ew(n,e[1]);let i=Yg(n,e[0],uo);i&&wn(n,i),n.frame%16===0&&e[1].team.side===0&&Tt[e[0].team.side].swarm&&jg(n,e[1],Xi(n));for(let[s,o]of e.entries()){let a=o.team;if(!o.have.has("hq"))continue;Tt[a.side].update?.({s:n,i:s,team:a,stats:o,dt:t,income:f=>Es(n,s,f)});let l=Tt[a.side].baseIncome??(s?n.difficulty?3:1.8:3.5);l&&Es(n,s,t*l);for(let f of o.have)a.seen.includes(f)||(a.seen.push(f),a.first[f]=Math.round(n.clock*20)/20);if(!s&&a.track&&o.have.has(a.track)&&(wn(n,"目标达成 · "+mt[a.side+a.track].name),delete a.track),Tt[a.side].swarm&&(a.fury=Math.min(100,a.fury+t*(.46+(o.have.has("choir")?.24:0)+.25*o.sites.length)),n.frame%6===0)){let f=o.list.filter(u=>Tn(u)==="pit"&&Re(u)),c=o.list.filter(u=>Tn(u)==="howl"&&Re(u)&&!ze(n,u));for(let u of o.list)ut(u).house||(u.howl=!ze(n,u)&&c.some(h=>gt(u,h)<=p0));if(s&&n.difficulty&&a.fury>=20&&ia(n)>12){for(let u of c)if(ch(n,u).filter(h=>h.chill>0).length>=3&&!jp(n,s,u))break}for(let u of n.lost)if(!u.used&&f.some(h=>gt(u,h)<14)){let h=ea(u,f);h.fed=n.clock,gn(n,"consume",h,.94,{tx:u.x,ty:u.y}),u.used=!0,Es(n,s,32),a.reclaimed++,gn(n,"money",u,1,{text:"+32"})}}if(s)n.clock>a.auto&&(tw(n,o),a.auto=n.clock+(n.difficulty?2.5:3.9));else{let f=Er[a.side].filter(c=>cc(c,o)&&!a.unlocks.includes(c.key));f.length&&(a.unlocks.push(...f.map(c=>c.key)),wn(n,"解锁 · "+f.map(c=>c.name).join(" / ")))}}n.lost=n.lost.filter(s=>s.due>n.clock&&!s.used);let r=n.all.slice();for(let s=0;s<r.length;s++){let o=r[s];if(o.temp<n.clock&&(o.hp=0),!(o.hp<=0)&&($5(n,o,t,e[o.team]),!ut(o).house))for(let a=0;a<s;a++)zg(n,o,r[a])}for(let s of n.all)if(s.hp<=0){let o=ut(s);o.house&&n.rev++,s.sold||(gn(n,o.body==="inf"?"down":"blast",s,.8,{r:o.rad*1.59}),(o.house||o.body==="armor")&&(n.scars.push({x:s.x,y:s.y,t:n.clock,r:o.rad}),n.scars.length>48&&n.scars.shift()))}n.all=n.all.filter(s=>s.hp>0),bi(n)?bi(n,1)||(n.won=!0):n.won=!1,K5(n,t),!n.headless&&n.frame%5===0&&ix(n)}function cx(n){if(n?.version!==3||n.teams?.length!==2||!Array.isArray(n.all)||!Array.isArray(n.known)||n.known.length!==2816)throw Error("无法识别战局");let t=structuredClone(n);t.zones??=[];for(let[e,i]of t.teams.entries()){let r=i.code?Tt.findIndex(s=>s.code===i.code):i.side;if(!Tt[r])throw Error("此版本缺少存档所用阵营");if(r!==i.side)for(let s of t.all.filter(o=>o.team===e))for(let o of[s,...s.q])o.type=r+o.type.slice(String(i.side).length);for(let s of t.events)s.i===e&&(s.f=r);i.side=r,i.code=Tt[r].code,i.first??={},i.track&&!mt[r+i.track]&&delete i.track,i.progress??=Tt[r].initialProgress?.()??{}}for(let e of t.all)if(!mt[e.type]||e.q.some(i=>!mt[i.type]))throw Error("存档兵种不可用");return Eg(t,mt),t}function ux(n,t,e){let i="#ffcf76",r="#ff8060",s="#77efdc",o=(m,x,g,y,v)=>{n.fillStyle=v,n.fillRect(m,x,g,y)},a=(m,x,g=1,y=[])=>{n.setLineDash(y),n.beginPath();for(let[v,M]of m)n.lineTo(v,M);n.strokeStyle=x,n.lineWidth=g,n.stroke(),n.setLineDash([])},l=(m,x,g,y,v=18)=>{n.font="bold "+v+"px system-ui",n.fillStyle=y,n.textAlign="center",n.fillText(g,m,x)},f=(m,x,g,y)=>{n.save(),n.translate(m,x),n.rotate(Math.PI/4),o(-g,-g,2*g,2*g,y),n.restore()};o(0,0,640,440,"#172732");for(let m=0;m<44;m++)for(let x=0;x<64;x++)t.known[m*64+x]&&o(x*10,m*10,10,10,"#203740");for(let[m,x,g,y]of Yo){let v=[[m*10,x*10],[g*10,y*10]];a(v,"#42606b",28),a(v,"#273a46",26),a(v,"#6b8185",1,[7,8])}o(290,0,60,440,"#0a1d29");for(let m=0;m<440;m+=10)if(Gi(32,m/10))for(let x=0;x<3;x++)a([[296+x*17,m+6],[300+x*17,m+4],[305+x*17,m+6]],"#20465d",1);for(let m of[289,351])o(m-1,0,2,440,"#496474");for(let[m,x]of[[100,40],[300,60]]){o(279,m-x/2,82,x,"#566169");for(let g of[-1,1])a([[279,m+g*(x/2-1)],[361,m+g*(x/2-1)]],i,3,[8,5]);a([[279,m],[361,m]],"#aeb2ab",1,[5,4])}for(let m of Vi(t.map).blocks){let x=10*(m.x-m.w/2),g=10*(m.y-m.h/2);o(x,g,m.w*10,m.h*10,"#49616b"),o(x+1,g+1,m.w*10-2,m.h*10-2,"#11232e");for(let y=4;y<10*m.w-2;y+=5)o(x+y,g+3,1,10*m.h-6,"#26404a")}for(let m=0;m<=640;m+=40)o(m,0,1,440,"#7bbbd924");for(let m=0;m<=440;m+=40)o(0,m,640,1,"#7bbbd924");for(let m=0;m<16;m++)o(m*40,0,2,7,"#8db1b9");for(let m=1;m<11;m++)o(0,m*40,7,2,"#8db1b9");for(let m of li)f(10*m.x,10*m.y,6,i);for(let m of t.all){if(!uo(t,m))continue;let x=ut(m);if(x.key==="hq")continue;let g=x.house?8:4,y=m.team?r:s;o(m.x*10-g,m.y*10-g,2*g,2*g,y),x.house&&o(m.x*10-g+2,m.y*10-g+2,2*g-4,2*g-4,"#203640")}let c=10*e.origin.x,u=10*e.origin.y,h=e.origin===t.posts[0],d=h?100:300,p=c<290?[[c,u],[172,d]]:[[c,u],[412,d],[190,d]];a(p,"#ff7d55",3,[10,6]);for(let m of c<290?[205]:[395,315,210])a([[m+8,d-8],[m,d],[m+8,d+8]],"#ff9d79",5);for(let m of[Ie[0],Ie[1],...t.posts]){let x=m.x*10,g=m.y*10,y=m===Ie[0]||m.owner===0?s:m===Ie[1]||m.owner===1?r:i,v=e.origin.x===m.x&&e.origin.y===m.y,M=m.name||(m===Ie[0]?"我方基地":"感染源");n.beginPath(),n.arc(x,g,22,0,Math.PI*2),n.strokeStyle=y,n.lineWidth=2,n.stroke(),f(x,g,10,y),f(x,g,5,"#10232b");let T=v?80:60;a([[x,g-22],[x,g-T]],y,1.6);let S=v?126:100;o(x-S/2,g-T-15,S,30,"#09141cf7"),l(x,g-T+7,M,y,19),v&&l(x,g-T-24,"▲ 出发点",r,16)}l(320,h?151:365,h?"北桥":"南桥","#e3eff3"),l(469,419,"虚线为可能的进攻方向","#ffb399",16)}function ra(n,t,e){let i,r=0,s=(o,a,l,f=0)=>{r++,(!i||a<i.left)&&(i={unit:o.id,left:a,remaining:l,wait:f})};for(let o of t.list){o.type===e.id&&o.build&&s(o,o.build/$p(t,e),o.build);let a=Math.max(0,(o.emp||0)-n.clock);for(let l of o.q){let f=l.left/Jp(t),c=Math.max(0,(t.team.cutUntil||0)-n.clock-a),u=a+f+Math.min(f,c/2);l.type===e.id&&s(o,u,l.left,a),a=u}}if(i)return{...i,count:r,seconds:Math.max(1,Math.ceil(i.left-1e-6))}}function Qp(n,t){let e=[],i=new Set,r=t.side;function s(o){if(i.has(o))return;i.add(o);let a=mt[r+o],l=n.have.has(o);if(!l&&a)for(let f of a.needs)s(f);e.push({key:o,item:a,done:l,name:ao(r,o)})}for(let o of t.needs)s(o);return e}function t1(n,t){if(!t||t.side!==n.teams[0].side||t.key==="hq"||!n.started||n.won!==null)return!1;let e=n.teams[0];return xn(n).have.has(t.key)?!1:(e.track=t.key,!0)}function hx(n,t){let e=n.posts.filter(r=>r.owner!==0).sort((r,s)=>gt(r,Ie[0])-gt(s,Ie[0]))[0];if(!e)return;let i=t.list.filter(r=>Re(r)&&ut(r).speed&&!ut(r).fly&&!ut(r).miner).length;return{title:"占领"+e.name,body:i?"派地面兵进金圈，守满 6 秒。敌人在圈内时暂停计时。":"先生产地面部队，矿车和飞行器不能占站。",post:e,action:"定位"+e.name}}function Kp(n,t,e){let i=Tt[e.side],r=ra(n,t,e);if(r){let l=Si(n,r.unit),f=ze(n,l)&&!l.build?"失能中":r.wait>.05?"排队中":e.house?"施工中":"生产中";return{d:e,busy:!0,job:r,title:e.name+" · "+r.seconds+" 秒",body:f+"。"+(r.wait>.05?"已计入前方队列与暂停时间。":e.tip),action:"定位"}}if(e.key==="hq")return{d:e,title:i.deploy,body:i.tag+"。点击下方插画开始。"};let s=ts(n,0,e,t),o=e.house?"建造":i.swarm?"唤醒":e.miner?"制造":e.body==="inf"?"训练":"生产",a=e.tip;return s?a=s+"。"+(s.includes("不足")?t.have.has("truck")?"等矿车卸货，或取消未完成的训练。":"可等待收入，或取消未完成的训练。":s.includes("队列")?"选生产设施，点队列里的 × 取消订单。":"等空位或调整队列。"):e.power<0&&mt[e.side+"grid"]&&t.supply-t.load+e.power<0?a="完工将缺电 "+(t.load-t.supply-e.power)+"。建议先补建"+mt[e.side+"grid"].name+"。":e.id==="0truck"?a="自动运矿。保住矿车、精炼厂和兵营，就能造装甲车间。":e.id==="0inf"?a=t.have.has("mine")?"选中步枪兵，点南站金圈占领。坦克掩护时能更久守住桥口。":"步枪兵能抢占南站。也可以先建精炼厂，攒钱出车。":e.id==="0plant"&&(a="兵营、精炼厂和矿车已齐。完工后可造坦克和猎车兵。"),{d:e,title:o+e.name,body:a,reason:s,action:s?"查看条件":e.house?"选址":o}}function e1(n,t=xn(n)){let e=t.team,i=e.side,r=mt[i+e.track],s=r&&!t.have.has(r.key)?r:null,o=rx(n);if(!n.started||!t.have.has("hq"))return Kp(n,t,mt[i+"hq"]);if(!t.on&&mt[i+"grid"]){let a=Kp(n,t,mt[i+"grid"]),l=t.list.filter(c=>ut(c).power>0&&c.emp>n.clock),f=t.load-t.supply;if(l.reduce((c,u)=>c+ut(u).power,0)>=f&&!a.busy){let c=0,u=l.sort((h,d)=>h.emp-d.emp).find(h=>(c+=ut(h).power)>=f);return{title:"电源失能 · "+Math.ceil(u.emp-n.clock)+" 秒",body:"电源恢复后自动联网。防御停机，队列减速。",action:"定位",job:{unit:u.id},emergency:!0,pin:s}}return{...a,emergency:!0,pin:s,title:"缺电 "+f+" · "+a.title,body:a.reason||"防御停机，队列减速。优先接通电源。"}}if(s||o.d){let a=s||o.d,l=Qp(t,a),f=l.filter(h=>!h.done),c=f.find(h=>!h.item||cc(h.item,t)&&!ra(n,t,h.item))||f[0];return c?.key==="post"?{...hx(n,t),pin:s}:c&&!c.item?{title:c.name,body:Tt[i].milestones[c.key]?.tip||a.tip,pin:s}:{...Kp(n,t,c?.item||a),pin:s,needs:l}}if(o.skill){let a=Number(Tt[i].skillCost)||0,l=Math.max(0,Math.ceil(a-e.fury));return{...o,action:l?"定位南站":"指定目标",body:l?"还差 "+l+" 狂躁。"+(n.posts[1].owner===0?"南站正加速积攒。守住它，援军可从这里出发。":"抢占南站能加快积攒，也能让尸潮从前线出发。"):"指定猎场。尸潮从最近的己方据点或感染源出发。",post:l?n.posts[1]:null}}return o.post?hx(n,t):{...o,action:"定位敌方",post:Ie[1]}}function uc(n,t=xn(n)){if(!Tt[n.teams[1].side].swarm)return;let e=mt[t.team.side+"tower"],i=fc(n,1,Ie[0]),r=t.team.side===0&&t.have.has("tower")&&t.have.has("plant"),s=i?.name?i:n.posts.find(f=>f.owner===1)||n.posts[1],o=ia(n),a,l;if(!t.on)a="先恢复供电。当前炮塔停火，队列减速。",l="恢复供电";else if(!e||!t.have.has("tower"))a="防御塔建在基地靠桥的一侧，步兵撤到塔后，让尸群在路口集中。",l=e?"准备"+e.name:"查看防线";else if(t.team.side===1){let f=t.supply-t.load;a=f<18?"余电还差 "+(18-f)+"。补聚变堆，给电弧塔留出 18 余电。":"5 个敌人靠近触发放电。两座塔相距 8 格以内能增强放电。",l=f<18?"补建聚变堆":"查看电弧塔"}else r?(a=t.team.ambush?"已设伏。三个可见地面敌人进入虚线区时开火。可重新选址。":t.team.lineReady>n.clock?"燃烧弹正在补充，先用坦克守桥。可利用这段时间派兵夺站。":"把火带预设在机枪堡前。三个可见地面敌人进入虚线区后自动开火，此时才开始冷却。",l=t.team.lineReady>n.clock?"冷却 "+Math.ceil(t.team.lineReady-n.clock)+" 秒":t.team.ambush?"重新设伏":"预设火带"):(a="步枪兵在机枪堡后排开，车间完工后可向桥头施放燃烧封锁。",l="准备装甲车间");return{text:a,action:l,origin:i,station:s,line:r,wait:o,tower:e}}function n1(n,t){let e=new Set(t),i=new Map;for(let r of n.all)!e.has(r.id)||r.team!==0||!(r.hp>0)||r.in||!mt[r.type]?.speed||(i.has(r.type)||i.set(r.type,[]),i.get(r.type).push(r));return new Map([...i].sort(([r],[s])=>mt[r].slot-mt[s].slot))}var dx=[];function px(){let n=oe(41367),t=96;for(let e=0;e<4;e++){let s=function(a,l){let f=Math.floor(a),c=Math.floor(l),u=a-f,h=l-c;return u=u*u*(3-2*u),h=h*h*(3-2*h),(1-h)*((1-u)*r(f,c)+u*r(f+1,c))+h*((1-u)*r(f,c+1)+u*r(f+1,c+1))},i=new Float32Array(4096).map(()=>n()),r=(a,l)=>i[(a&63)+((l&63)<<6)],o=Array.from({length:3},()=>{let a=document.createElement("canvas");a.width=a.height=t;let l=a.getContext("2d");return{c:a,ctx:l,img:l.createImageData(t,t)}});for(let a=0;a<t;a++)for(let l=0;l<t;l++){let f=Math.hypot(l/t-.5,a/t-.5)*2,c=0;for(let m=0;m<5;m++){let x=3.4*2**m/t;c+=s(l*x,a*x)*.54**m}let u=$t(1.16-f*1.47+(c-1)*.81,0,1)*$t((1-f)*6,0,1),h=24+Math.max(0,74*(c-.51)-a*.31),d=(u*.66+c*.44)*u**.37,p=(l+a*t)*4;o[0].img.data.set([h,h*.948,h*.91,326*u],p),o[1].img.data.set([92+h,84+h,76+h,235*u],p),o[2].img.data.set([112+d*245,6+d**2*291,5+d**4*159,330*u],p)}for(let{c:a,ctx:l,img:f}of o)l.putImageData(f,0,0),dx.push(a)}}function ar(n,t,e,i,r,s,o,a){s<=0||o<=0||(n.save(),n.globalAlpha=Math.min(1,o),n.translate(i,r),n.rotate(a),n.drawImage(dx[3*(t&3)+e],-s,-s,2*s,2*s),n.restore())}var mx=new WeakMap,i1=n=>n?new N(.768-.045,.768*.066*.922,0):new N(.926-.084,0,0);function gx(n,t){let e=mx.get(n);if(!e&&t?.rig){let i=t.rig.bones.weapon||t.rig.bones.spine,r=n.kind==="missile"?[.768,1.157,.274]:[.925,.91,.137],[s,o,a]=r;e=i.localToWorld(t.rig.bones.weapon?i1(n.kind==="missile"):new N(s-.01,(o-.687)*.922,a*.855)),mx.set(n,e)}return e}function xx(n,t,e,i,r,s,o,a){let l=t.kind,f=l==="bullet",c=l==="missile",u=l==="lob",h=$t(s/t.life,0,1),d=Math.hypot(i.x-e.x,i.y-e.y),p=u?3.4*r:c?Math.min(d*.112,.53*r):0,m=S=>K(e.x+(i.x-e.x)*S,e.y+(i.y-e.y)*S-Math.sin(S*Math.PI)*p),x=m(.025),g=Math.atan2(x.y-e.y,x.x-e.x),y=1-$t(s/(f?.078:c?.097:.135),0,1),v=r*(f?.121:c?.17:.347),M=t.t*137+t.x*35|0;if(y>0){n.save(),n.translate(e.x,e.y),n.rotate(g),n.globalCompositeOperation="lighter";let S=v*(.82+y);n.scale(1,.49),a(K(S*.6,0),S*1.48,"#ed620f",y*.61),n.globalAlpha=y*.89,n.fillStyle="#fff6d9",n.beginPath(),n.moveTo(0,-v*.18);for(let _=0;_<9;_++){let b=(_-4)/4;n.lineTo(S*(.63+.29*Math.sin(M+_*1.8))*(1.83-1.22*Math.abs(b)),v*.87*b)}n.lineTo(0,v*.18),n.fill(),n.restore()}let T=m(h);if(c){let S=Math.min(31,Math.ceil(d/Math.max(3,r*.13)));for(let b=0;b<S*h;b++){let E=b/S,w=h-E,A=m(E),R=b*1.63+M;ar(n,b,1,A.x+w*r*.081*Math.sin(R),A.y-w*r*(.091+.057*Math.cos(R)),r*(.089+.199*w),.59*(1-w),R+w)}let _=m(Math.max(0,h-.047));o(_,T,"#493a2c",Math.max(2,r*.047)),a(_,r*.144,"#ff7128",.94)}else{let S=m(Math.max(0,h-(f?.112:.17)));o(S,T,"#ff812348",f?3:5),o(S,T,f?"#ffe2a6":"#fff4cd",f?1.04:1.78),f||a(T,r*.118,"#ffa63d",.9)}if(!f&&!c)for(let S=0;S<6;S++){let _=g+.67*Math.sin(S+M),b=r*(.164+.67*h)*(.85+.46*Math.cos(S*3.87));ar(n,S,1,e.x+Math.cos(_)*b,e.y+Math.sin(_)*b-r*.21*h,r*(.17+.47*h),.53*(1-h),S+h)}}var yx=new Jn({color:16765833,transparent:!0,blending:o0,depthWrite:!1}),nw=new Al(.041,.246,9,1).rotateZ(-Math.PI*.5).translate(.123,0,0),iw=new Sn({color:12164193,metalness:.71,roughness:.35}),rw=new xi(.007,.008,.045,12),fh;function _x(n,t){if(!fh){let h=document.createElement("canvas");h.width=h.height=128;let d=h.getContext("2d"),p=d.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"#fffff5"),p.addColorStop(.1,"#ffe89b"),p.addColorStop(.42,"#ff7a234c"),p.addColorStop(1,"#ef331100"),d.fillStyle=p,d.fillRect(0,0,128,128);let m=new mi(h);m.colorSpace=fn,fh=new qa({map:m,depthWrite:!1,blending:o0,transparent:!0})}let e=n.rig.bones.weapon,i=new ge(nw,yx),r=new Bo(16752730,0,1.7,1.5),s=new Ya(fh),o=new bn,a=new ge(rw,iw);o.position.copy(i1(t)),s.position.x=.046,o.add(i,s,r),e.add(o);let l;t?(l=new Ya(fh),l.position.set(-.621,-.038,0),e.add(l)):n.add(a);let f=new N,c=new N,u=!1;return h=>{let d=h<0?0:Math.max(0,1-h/(t?.163:.106));r.intensity=(t?1.62:.89)*d*d,i.visible=s.visible=d>0,l&&(l.visible=d>0,l.scale.setScalar(1.01*d)),s.scale.setScalar((t?1.01:.623)*d),i.scale.set(d*(t?1.32:.88),d*(t?2.51:1.1),d),yx.opacity=d,!t&&(a.visible=h>=0&&h<.622,(h<0||h>.7)&&(u=!1),a.visible&&(u||(n.worldToLocal(e.localToWorld(f.set(.227,.016,.041))),c.set(-.326,.922,1.068),u=!0),a.position.copy(f).addScaledVector(c,h),a.position.y-=4.905*h*h,a.visible=a.position.y>.016,a.rotation.set(12*h,4*h,19*h+.74)))}}var Cr=[-1,1],en=4210489,r1=7429703,sw=2434599,x0=8814963,Rr=.256,m0=1.078,g0=.312,hc=m0*2,s1=Math.PI*Rr,uh=2*(hc+s1),hh=46,Sx=uh/hh,vx=new ie;function ow(n){let t=(n%uh+uh)%uh;return t<hc?[-m0+t,g0+Rr,0]:(t-=hc,t<s1?[m0+Rr*Math.sin(t/Rr),g0+Rr*Math.cos(t/Rr),-t/Rr]:(t-=s1,t<hc?[m0-t,g0-Rr,-Math.PI]:(t=(t-hc)/Rr,[-m0-Rr*Math.sin(t),g0-Rr*Math.cos(t),-Math.PI-t])))}function aw({box:n,rod:t}){n(0,0,0,Sx*.92,.054,.392,4802110,1);for(let e of Cr)n(0,.032,e*.094,.087,.023,.143,3551790,1),n(-.048,.036,e*.097,.017,.034,.188,x0,1,[0,.078*e,0]),n(.027,.003,.205*e,.063,.058,.034,en,1),t([.026,.003,.22*e],[.026,.003,.229*e],.017,x0,.017,1,6)}function lw({rod:n,box:t}){let e=(i,r,s,o,a=0,l=20)=>n([0,0,i],[0,0,r],s,o,s,a,l);e(-.155,.155,.174,sw,1);for(let i of Cr){e(.154*i,.175*i,.143,6511943),e(.175*i,.181*i,.103,4012336,1),e(.181*i,.192*i,.065,r1,0,12);for(let r=0;r<6;r++){let s=r*Math.PI/3;t(Math.cos(s)*.119,Math.sin(s)*.119,.178*i,.021,.019,.013,en,1,[0,0,s])}}}function Mx(n,t,e,i,r){let s=t(e,i).children[0],o=new zn(s.geometry,s.material,r);return o.name=e,o.castShadow=o.receiveShadow=!0,o.instanceMatrix.setUsage(Xo),n.add(o),o}function y0(n,t,e=t){let i=n.getObjectByName("track:link"),r=n.getObjectByName("track:wheel");if(!(!i||!r)){for(let s=0;s<2;s++){let o=(2*s-1)*.704,a=s?e:t;for(let l=0;l<hh;l++){let[f,c,u]=ow(a+l*Sx);i.setMatrixAt(s*hh+l,vx.makeRotationZ(u).setPosition(f,c,o))}for(let l=0;l<5;l++)r.setMatrixAt(s*5+l,vx.makeRotationZ(-a/.174).setPosition((l-2)*.357,.263,o))}for(let s of[i,r])s.instanceMatrix.needsUpdate=!0,s.boundingSphere||=new Fi(new N(0,.32,0),1.8)}}var bx=new WeakMap;function wx(n,t){let e=bx.get(n);if(!e){bx.set(n,{x:t.x,y:t.y,angle:n.rotation.y,l:0,r:0});return}let i=t.x-e.x,r=t.y-e.y,s=n.rotation.y,o=Math.atan2(Math.sin(s-e.angle),Math.cos(s-e.angle)),a=Math.hypot(i,r)>.95?0:i*Math.cos(s)-r*Math.sin(s);e.x=t.x,e.y=t.y,e.angle=s,!(Math.abs(a)+Math.abs(o)<1e-4)&&(e.l+=a-.704*o,e.r+=a+.704*o,y0(n,e.l,e.r))}function _0(n){for(let t of n.children)t.isInstancedMesh&&t.name.startsWith("track:")&&t.dispose()}function Tx(n,t,e){let{group:i,box:r,rod:s,tube:o,ball:a}=n,l=tn(n),f=e?10650723:4545621;Mx(i,t,"track:link",aw,2*hh),Mx(i,t,"track:wheel",lw,10),y0(i,0),l([[-1.28,.716],[-1.136,.307],[.97,.295],[1.328,.576],[1.328,.644],[.597,.862],[-1.262,.814]],0,1.132,f,0,.02),r(-.18,.82,0,1.39,.078,1.31,f,0),o(-.043,.885,0,.592,.093,3618867,.589,32,1);for(let u of Cr){let h=.704*u;for(let d of Cr){let p=m0*d,m=x=>[p,g0,h+x*u];s(m(-.158),m(.162),.221,en,.221,1,24),s(m(.161),m(.176),.193,r1,.193,0,24),s(m(.175),m(.181),.14,3157290,.14,1,18),s(m(.179),m(.195),.083,f,.073,0,12);for(let x=0;x<10;x++){let g=x*.62832;r(p+.169*Math.cos(g),g0+.169*Math.sin(g),h+.178*u,.027,.019,.016,x0,1,[0,0,g])}}r(-.027,.633,h,2.604,.051,.455,en,1);for(let d=0;d<6;d++){let p=-1.057+d*.407,m=d===0?.416:d===5?.437:.358+.012*Math.cos(d*4+u);if(l([[p-.194,.659],[p+.189,.664],[p+.201,m+.029],[p-.161,m]],u*.959,.038,[f,7692110,3422773,f,7501149,f][d],0,.008),r(p,.674,h,.393,.049,.484,d===1||d===4?3554103:f,0),(d===3||d===4)&&(r(p,.702,h,.085,.009,.464,14866361,0),r(p,.526,u*.981,.085,.264,.008,13352608,0)),d===2)for(let x of[-.064,.064])r(p+x,.711,h,.09,.061,.366,8615527,1);for(let x of Cr)r(p+x*.133,.63,.985*u,.051,.066,.019,en,1),s([p+x*.133,.613,.992*u],[p+x*.133,.613,1.006*u],.011,x0,.011,1,6);if(d<2){r(p,.759,h,.388,.116,.362,f,0),r(p,.822,h,.391,.023,.37,en,1),r(p,.835,h,.385,.01,.351,f,0);for(let x of Cr)r(p+x*.121,.766,h+.184*u,.046,.069,.024,en,1)}}r(-1.043,.843,.24*u,.428,.047,.425,2435366,1);for(let d=0;d<11;d++)r(-1.234+d*.038,.871,.24*u,.019,.031,.414,en,1,[0,0,.39]);r(-1.278,.639,.367*u,.061,.158,.267,en,1);for(let d=0;d<4;d++)r(-1.314,.595+.03*d,.367*u,.028,.015,.243,2369574,1,[0,0,-.26]);r(-1.267,.702,h,.052,.085,.13,en,1),r(-1.3,.709,h,.023,.049,.093,10303779,1),r(1.196,.666,h,.277,.057,.464,f,0,[0,0,-.159]),r(1.336,.585,h,.056,.144,.438,3618613,1,[0,0,.228]),r(1.295,.737,u*.507,.136,.157,.174,en,1,[0,0,-.116]),s([1.353,.737,u*.507],[1.372,.737,u*.507],.069,1514267,.069,1,16),s([1.371,.737,u*.507],[1.377,.737,u*.507],.051,14866360,.049,-1,16);for(let d of Cr)s([1.386,.683,u*.507+.033*d],[1.386,.797,u*.507+.033*d],.007,en);s([1.387,.803,u*.426],[1.387,.803,u*.588],.011,en),r(1.26,.523,u*.379,.114,.132,.086,en,1);for(let d=0;d<14;d++){let p=m=>[1.326+.051*Math.cos(m*.4488),.475+.071*Math.sin(m*.4488),u*.38];s(p(d),p(d+1),.016,r1,.017,1)}for(let d=0;d<4;d++)r(.713+.159*d,.861-.047*d,u*.256,.145,.072,.484,d===0?en:f,0,[0,0,-.28])}let c=u=>[1.368+.009*Math.sin(u*2)-.053*Math.max(0,Math.sin(u)),.645+.089*Math.sin(u)+.005*u-.06,.279*Math.cos(u)+.006*u-.081];for(let u=0;u<76;u++)s(c(u*.342),c((u+1)*.342),.011,u%7?4277058:x0,.011,1,6);for(let u of Cr){r(1.392,.647,u*.182,.022,.269,.039,en,1);for(let h=0;h<5;h++){let d=.698+.122*h;s([d,.91-.038*h,u*.401],[d+.005,.924-.038*h,u*.401],.016,en,.014,1,6)}}}function Ax(n){let{box:t,rod:e,tube:i,ring:r}=n,s=tn(n),o=4677208;i(0,0,0,.51,.124,en,.508,32,1),s([[-.657,.089],[-.637,.359],[-.422,.396],[.255,.392],[.563,.236],[.432,.054],[-.57,.052]],0,.893,o,0,.014);for(let l of Cr){for(let f=0;f<3;f++){let c=-.456+.226*f;s([[c-.104,.102],[c-.114,.363],[c+.078,.356],[c+.112,.151],[c+.066,.088]],l*.497,.186,[3226422,8551263,o][f],0,.011);for(let u of Cr)e([c+u*.061,.258,.588*l],[c+u*.061,.258,.61*l],.014,en,.014,1,6)}s([[.138,.1],[.168,.374],[.389,.367],[.637,.19],[.588,.081]],l*.273,.29,l>0?5658439:o,0,.012),s([[.134,.091],[.185,.347],[.306,.328],[.499,.195],[.469,.083]],l*.482,.124,o,0,.009),t(.315,.211,.552*l,.208,.032,.013,en,1,[0,0,-.135]);for(let f=0;f<4;f++){let c=-.433+f*.089,u=[c+.04,.49,l*.629];e([c,.299,l*.49],u,.034,3553330,.039,1,12),e(u,[c+.043,.503,l*.638],.039,2171938,.037,1,12)}}i(-.118,.414,.19,.165,.042,en,.16,24,1),i(-.118,.449,.19,.141,.033,o,.141,24,0),t(-.102,.478,.19,.099,.022,.023,en,1);for(let l=0;l<8;l++){let f=l*.7854;t(-.118+.15*Math.cos(f),.452,.19+.15*Math.sin(f),.041,.042,.068,2569272,1,[0,-f,0])}t(.147,.446,-.183,.209,.121,.166,5658953,0),t(.252,.457,-.183,.018,.079,.144,2237988,1),t(.265,.457,-.183,.014,.051,.117,4810860,-1),t(.167,.509,-.183,.254,.017,.187,en,1);for(let l of Cr){let f=l*.414;e([-.493,.314,f],[-.534,.562,f],.022,en,.016,1),e([-.534,.562,f],[-.563,.881+l*.072,f],.008,2303784,.004,1)}let a=(l,f,c,u,h=1,d=c)=>e([l,.205+.106*(l-.27),0],[f,.205+.106*(f-.27),0],c,u,d,h,24);a(.335,.631,.149,3750962,0,.124),a(.603,.835,.105,5723972,7,.087),a(.686,1.666,.071,3751227,1,.056),a(.866,1.135,.084,o,0,.078);for(let l of[.637,.748,.839,.87,1.126,1.359,1.518])a(l,l+.023,l<.81?.103:l<1.18?.088:.069,en);a(1.526,1.677,.073,3487541),a(1.677,1.685,.067,x0),a(1.685,1.69,.052,921103,-1)}function Ex(n){let t=new dn(n);t.needsUpdate=!0,t.anisotropy=4;let e=new Sn({vertexColors:!0,roughness:.68,metalness:.28});return e.onBeforeCompile=i=>{i.uniforms.finishAtlas={value:t};let r=`varying vec3 loc; varying vec3 face; varying vec2 coatInfo;
`;i.vertexShader=r+`attribute vec2 armour;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 loc=position;face=normal;coatInfo=armour;
 #ifdef USE_INSTANCING
 loc=(instanceMatrix*vec4(position,1.)).xyz;
 face=mat3(instanceMatrix)*normal;
 #endif`),i.fragmentShader=r+`uniform sampler2D finishAtlas;
 vec3 coating(vec2 p,vec2 tile){
 vec2 v=vec2(1.)-abs(fract(p*.5)*2.-1.);
 return texture2D(finishAtlas,tile*.5+.008+v*.484).rgb;
 }
 `+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 N=abs(normalize(face));
 vec2 texel=N.y>.71?loc.xz:N.x>N.z?loc.zy:loc.xy;
 float textile=step(1.5,coatInfo.x),bare=step(.5,coatInfo.x)*(1.-textile);
 vec3 film=coating(texel*.716+vec2(.287,.375),vec2(bare+textile,1.-textile));
 vec3 dirt=coating(texel*.861+vec2(.3,.24),vec2(0.));
 float noise=dirt.r-.442;
 float paint=1.-bare-textile;
 float mud=coatInfo.y*(1.-smoothstep(.03,.56,loc.y-noise*.89))*(.59+noise*.37);
 // Extrusion bevels have a normal component across the plane of the
 // armour (the flat face and cut walls have 1 and 0 respectively).
 float bevel=smoothstep(.22,.59,N.z)*(1.-smoothstep(.82,.995,N.z));
 float rubbed=bevel*smoothstep(.281,.495,film.g+.32*noise);
 float worn=max(smoothstep(.448,.596,film.b),rubbed)*paint;
 vec3 point=loc*vec3(5.21,4.57,5.8);
 float camo=sin(point.x+.62*point.y+sin(point.z-.3*point.x)*1.38+noise*1.4+sin(point.x*.44+point.z*.65));
 float shadowBand=smoothstep(.18,.36,camo);
 float sand=1.-smoothstep(-.68,-.61,camo);
 vec3 enamel=mix(vec3(1.),vec3(.29,.335,.395),shadowBand);
 enamel=mix(enamel,vec3(.942,.752,.643),sand);
 vec3 finish=mix(vec3(1.),enamel,paint*.836);
 vec3 chroma=mix(film,vec3(dot(film,vec3(.299,.587,.114))),.84);
 vec3 grain=chroma*mix(2.27,3.04,bare);
 grain*=1.-textile*.08;
 diffuseColor.rgb*=clamp(grain*grain,vec3(.32),vec3(2.35))*finish;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.315,.283),worn*.87);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(dirt*dirt,vec3(dirt.g*dirt.g),.32)*.375,mud*.72);
 float under=1.-smoothstep(.12,.56,loc.y);
 float lip=(1.-smoothstep(.0,.12,abs(loc.y-.37)))*(1.-smoothstep(.84,.95,abs(loc.z)));
 diffuseColor.rgb*=1.-coatInfo.y*(.32*under+.28*lip);
 diffuseColor.rgb*=1.-.29*max(-face.y,0.);
 diffuseColor.rgb*=1.-.23*(1.-coatInfo.y)*(1.-smoothstep(.0,.22,loc.y));
 `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor=clamp(.24+.38*bare+.33*worn-.21*textile-.4*mud,.02,.8);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(.654-.12*bare-.22*worn+.18*textile+.26*mud+.34*noise,.34,.965);`)},e}function v0(n,t,e){let i=$t((n-t)/(e-t),0,1);return i*i*(3-2*i)}var dh=new WeakMap;function dc(n){let t=dh.get(n);t&&(t.vehicle.removeFromParent(),_0(t.vehicle),dh.delete(n))}function ph(n,t,e,i=!0,r=0){let s=n.getObjectByName("bridge:car");if(!s)return;let o=n.getObjectByName("bridge:line"),a=n.getObjectByName("bridge:block"),l=n.getObjectByName("bridge:load"),f=t&&(t.type==="0tank"||t.type==="0arty"),c=f?$t(1-t.left/mt[t.type].time,0,1):0,u=dh.get(n);u&&(!f||u.type!==t.type)&&(dc(n),u=null);let h=r===0;if(s.visible=o.visible=a.visible=h,l.visible=!1,!f){s.position.x=o.position.x=a.position.x=.72,o.scale.y=3.13-1.855,a.position.y=1.855;return}if(!u){let _=e(mt[t.type]).clone();_.name="bay:vehicle";let b=_.getObjectByName("turret");u={type:t.type,vehicle:_,turret:b,seat:b.position.y},n.add(_),dh.set(n,u)}let{vehicle:d,turret:p,seat:m}=u,x=i?v0(c,.825,1):0,g=.2+2.92*x;d.position.set(0,.232*(1-v0(x,.05,.58)),g),d.rotation.y=-Math.PI/2,u.previous!==g&&(y0(d,g-.2),u.previous=g);let y=h?.266*(1-v0(c,.304,.587)):0;p.position.y=m+y,p.visible=c>=.22;let v=.72*(1-v0(c,.01,.212))+.78*v0(c,.69,.812),M=c>=.22&&c<.608&&h,S=.232+m+(t.type==="0tank"?1.004:1.074)+y+.21*v0(c,.607,.722);s.position.x=o.position.x=a.position.x=v,o.scale.y=3.13-S,a.position.y=S,l.position.copy(a.position),l.visible=M}function mh(n,t,e,i,r,s){let o=Math.sin(t*2.1+e),a=i<1.5?Math.sin(Math.PI*(i/1.5))**4:0,l=s<1?Math.sin(Math.PI*s):0,f=Math.max(0,r);for(let c of n.children)if(c.name==="maw"){let u=1+.033*o-.46*a;c.scale.set(u,1+.2*a,u)}else if(c.name==="embryo")c.scale.set(.86+.19*f,.87+.35*f+.03*o-.22*l,.86+.19*f);else if(c.name.startsWith("petal")){let u=Number(c.name.slice(5))*Math.PI/3;c.position.set(Math.cos(u)*.72,.62,Math.sin(u)*.72),c.rotation.set(0,-u,.26-.36*f-1.25*l+.035*o,"YXZ")}}var es=10333109,pc=12766929,Hn=6518405,hn=3359566,Vn=2108214,M0=1055267,mc=406337,ho=9544364,Ir=2682342;var ns=[-1,1],Pr=Math.PI,cw=[0,0,Pr/2];function b0(n){return{plate:tn(n),pivot:(i,r,s,o,a)=>{for(let[l,f,c]of[[0,1,hn],[.026,.82,Hn],[.048,.7,Vn],[.065,.38,ho],[.074,.2,mc]])n.rod([i,r,s+l*a],[i,r,s+(l+.028)*a],o*f,c,o*f,1,14);for(let l=0;l<6;l++){let f=l*Pr/3;n.box(i+Math.cos(f)*o*.59,r+Math.sin(f)*o*.59,s+.08*a,.023,.023,.022,ho)}}}}function fw(n){let{rod:t,led:e,box:i,tube:r}=n,{plate:s}=b0(n);s([[-.48,.28],[-.3,.1],[.22,.14],[.46,.4],[.53,.85],[.12,1.078],[-.49,.93]],0,.788,hn,1,.038),s([[-.41,.78],[-.21,1.042],[.161,1.104],[.61,.937],[.53,.739],[.18,.653]],0,.686,es,2,.035),s([[-.19,1.05],[.16,1.114],[.63,.94],[.61,.895],[.106,1.03]],0,.344,pc),s([[.29,.818],[.65,.89],[.618,.672],[.438,.543],[.24,.6]],0,.61,M0,1),s([[.343,.68],[.51,.5],[.456,.237],[.286,.166],[.008,.234]],0,.548,Hn),i(.65,.8,0,.047,.094,.49,mc,1,[0,0,-.19]),e(.677,.815,0,.026,.032,.401,Ir),i(.464,.381,0,.11,.204,.34,Vn,1,[0,0,-.26]);for(let o=0;o<5;o++)i(.534,.387,(o-2)*.062,.033,.161,.022,hn,0,[0,0,-.26]);for(let o of ns){let a=o*.422;s([[-.49,.851],[-.264,.982],[.114,.96],[.462,.806],[.407,.494],[.255,.291],[-.127,.375],[-.418,.511]],a,.18,es),s([[-.115,.447],[.397,.528],[.29,.213],[.097,.103],[-.248,.239]],a,.103,hn,1),i(.474,.548,o*.369,.116,.13,.133,hn,1,[0,0,-.26]),e(.538,.555,o*.37,.036,.049,.097,Ir),s([[-.685,.343],[-.632,.97],[-.485,1.034],[-.382,.866],[-.444,.301]],o*.263,.293,Hn);for(let l=0;l<7;l++)i(-.691+l*.006,.48+l*.069,o*.261,.058,.036,.243,M0,1,[0,0,.16]);t([-.471,.97,o*.34],[-.51,1.267,o*.34],.022,Vn,.012),t([-.015,.695,a],[-.015,.695,.91*o],.222,Vn,.213,1,16),s([[-.467,.98],[.046,1.013],[.322,.882],[.423,.452],[.228,.441],[-.024,.529],[-.398,.471]],o*.758,.465,hn,1,.029),s([[-.495,.884],[-.398,1.029],[.091,1.065],[.352,.924],[.454,.58],[.14,.492],[-.181,.522],[-.412,.653]],o*.784,.492,pc,2,.026),s([[-.389,.67],[-.235,.885],[.213,.861],[.292,.645],[.024,.549]],o*1.045,.041,es,2,.009);for(let l=0;l<4;l++)i(-.307+l*.072,1.069+l*.004,.803*o,.04,.032,.302,Vn,1,[0,0,.07]);for(let l of ns)i(.008+l*.074,.718,1.076*o,.182,.044,.019,624260,-1,[0,0,.613*l]);for(let[l,f]of[[-.377,.74],[.312,.707],[.196,.922],[-.272,.951]])i(l,f,1.047*o,.032,.031,.029,Vn,1);i(.386,.826,.79*o,.033,.119,.245,Vn,1,[0,0,.295]);for(let l=-1;l<2;l++)i(.414,.83,(.77+l*.062)*o,.033,.072,.029,Hn,1,[0,0,.295]);t([-.097,.638,.807*o],[.047,-.008,.967*o],.148,Vn,.16,1,12),t([-.263,.552,.927*o],[-.061,.074,1.029*o],.056,hn,.045,1,10),t([.092,.548,.918*o],[.168,.175,1.033*o],.067,ho,.047,0,10),s([[-.159,.411],[.055,.351],[.202,.108],[.088,-.058],[-.13,-.023],[-.214,.162]],o*.966,.255,Hn,1)}r(0,.134,0,.326,.27,Vn,.362,16,1),r(0,.105,0,.354,.071,ho,.354,16,1)}function uw(n){let{rod:t,led:e,box:i,tube:r}=n,{plate:s}=b0(n),o=(a,l,f,c,u,h=1)=>t([a,0,0],[l,0,0],f,c,u,h,16);o(-.19,.67,.168,Vn,.163),o(.33,.68,.145,hn,.147),o(.637,.82,.176,Hn,.128),o(.815,.868,.131,M0,.125),o(.862,.892,.076,Ir,.076,-2);for(let a of ns){s([[-.223,.117],[-.152,.221],[.211,.22],[.446,.109],[.392,-.056],[.09,-.18],[-.18,-.11]],.175*a,.081,es,2,.018),s([[.335,.151],[.506,.177],[.671,.08],[.606,-.011],[.369,.011]],a*.148,.119,Hn);for(let l=0;l<3;l++)i(-.072+l*.072,.06,.227*a,.039,.145,.017,hn,1,[0,0,-.34]);e(.459,.091,.215*a,.127,.021,.014,Ir),t([.32,-.142,.112*a],[.717,-.11,.094*a],.036,ho,.032,1)}s([[-.162,.141],[-.102,.254],[.38,.263],[.557,.149],[.465,.131]],0,.313,pc);for(let a=0;a<3;a++)o(.453+.071*a,.483+.071*a,.176,M0,.176);r(.888,0,0,.059,.022,11534334,.059,16,-2,cw)}function hw(n,t){let{rod:e}=n,{plate:i,pivot:r}=b0(n);e([0,0,0],[0,-.621,0],.177,Vn,.125,1,14),i([[-.179,-.009],[.034,.107],[.21,.019],[.216,-.369],[.058,-.525],[-.122,-.487]],0,.345,Hn,1),i([[-.141,.012],[.101,.077],[.242,-.041],[.212,-.276],[.038,-.377],[-.137,-.28]],.12*t,.215,es),r(0,0,.212*t,.181,t),e([-.166,-.131,.111*t],[-.178,-.52,.111*t],.064,ho,.034,0,10)}function dw(n,t){let{rod:e,box:i,led:r}=n,{plate:s,pivot:o}=b0(n);e([0,0,0],[0,-.683,0],.121,Vn,.105,1,14),s([[-.214,-.158],[-.007,-.052],[.174,-.283],[.17,-.563],[-.068,-.631],[-.164,-.448]],0,.317,hn,1),s([[.007,-.108],[.149,-.143],[.229,-.253],[.177,-.49],[.074,-.63],[-.074,-.516],[-.104,-.313]],.113*t,.17,es),s([[-.192,-.211],[-.117,-.146],[-.079,-.341],[-.058,-.53],[-.208,-.561]],.11*t,.161,Hn,1),s([[.096,.186],[.238,.049],[.204,-.164],[.102,-.212],[.07,.042]],0,.383,pc),o(0,0,.18*t,.174,t);for(let a=0;a<3;a++)i(.104,-.292-a*.057,.208*t,.11,.025,.017,Vn,1);r(.083,-.491,.21*t,.097,.026,.021,Ir),e([-.157,-.161,0],[-.146,-.631,0],.047,ho,.037,0)}function pw(n,t){let{box:e}=n,{plate:i,pivot:r}=b0(n);i([[-.247,-.177],[-.207,-.026],[-.081,.104],[.116,.09],[.269,-.081],[.273,-.183]],0,.383,hn,1),i([[-.197,.029],[.049,.112],[.154,.074],[.27,-.081],[.153,-.138],[-.189,-.078]],0,.438,es),r(0,.003,.214*t,.099,t);for(let s of ns)i([[.109,-.211],[.166,-.071],[.291,-.066],[.409,-.164],[.394,-.211]],s*.128,.16,Hn,1,.009),e(.301,-.187,s*.126,.203,.042,.112,Vn,1);e(-.149,-.19,0,.213,.04,.371,M0,1)}function Rx({group:n,box:t,rod:e},i,r){r(n,"thorax",i("helix:thorax",fw),0,1.317,0),e([0,1.31,-.571],[0,1.31,.571],.153,hn,.153,1,16),t(0,1.308,0,.4,.213,.585,Hn,1);for(let a of ns){r(n,"upper"+a,i("helix:upper"+a,c=>hw(c,a)),0,1.31,a*.431);let l=n.children.at(-1);r(l,"lower",i("helix:shin"+a,c=>dw(c,a)),0,-.625,0);let f=l.children.at(-1);r(f,"sole",i("helix:shoe"+a,c=>pw(c,a)),0,-.68,0),r(n,"cutter"+a,i("helix:gun",uw),.041,1.309,.958*a)}gc(n,{id:0},0,0,0)}function Cx(n,t,e){let i=n.userData.motion??={blend:0,phase:(t.id||0)*.62};return i.blend+=(+!!t.walk-i.blend)*(1-Math.exp(-e*15)),i.phase+=e*(t.chill>0?.42:1)*11.36,i}function gc(n,t,e,i,r){let{phase:s,blend:o}=Cx(n,t,i),a=1-$t((r-(t.fired??-2))/.27,0,1),l=1-$t((r-(t.fired??-2)-.7)/.33,0,1),f=o*Math.sin(s)*.064,c=o*(.043*Math.cos(s*2)-.025)-.049*a;n.position.y=c;let u=n.getObjectByName("thorax");u.rotation.y=f*1.32,u.rotation.z=.044*a-.058*o+.009*Math.sin(e*2.2);for(let h of ns){let d=n.getObjectByName("upper"+h),p=d.getObjectByName("lower"),m=p.getObjectByName("sole"),x=(s/(Pr*2)+(h===1?.5:0))%1,g=$t((x-.55)/.45,0,1),y=h*.128*(1-o)+o*(x<.55?.47-.94*x/.55:-.47*Math.cos(g*Pr)),v=d.position.y+c-.222-.24*o*Math.sin(g*Pr)**2,M=-p.position.y,T=-m.position.y,S=Math.acos($t((y*y+v*v-M*M-T*T)/(2*M*T),-1,1));d.rotation.z=Math.atan2(y,v)+Math.atan2(T*Math.sin(S),M+T*Math.cos(S)),p.rotation.z=-S,m.rotation.z=S-d.rotation.z-.21*o*Math.sin(g*Pr*2);let _=n.getObjectByName("cutter"+h);_.rotation.z=-.82*(1-l)+.046*h*o*Math.sin(s)+.06*a,_.rotation.y=h*(l?.142:-.046),_.position.x=.041-.081*a+h*f}}function mw(n){let{tube:t,box:e}=n;t(0,0,0,.091,.114,hn,.069,18,1);for(let i=0;i<9;i++){let r=2*Pr*i/9,s=Math.cos(r),o=Math.sin(r);e(.234*s,0,.234*o,.309,.018,.083,hn,1,[.24,-r,.023]),e(.365*s,.005,.365*o,.017,.026,.072,Hn,1,[0,-r,0])}}function gw(n){let{rod:t,ball:e,box:i}=n;e(0,0,0,.388,.335,.369,hn,1);for(let r of ns)i(.02,0,r*.151,.236,.21,.068,Hn,1,[0,0,-.22]);t([.087,0,0],[.225,0,0],.156,M0,.115,1,20),t([.206,0,0],[.228,0,0],.119,ho,.11,0,20),t([.228,0,0],[.256,0,0],.102,mc,.089,-1,20),e(.25,0,0,.06,.107,.107,Ir,-2)}function Ix(n,t,e){let{plate:i}=b0(n),{group:r,box:s,led:o,rod:a,tube:l,put:f}=n;i([[-.621,.034],[-.319,.207],[.248,.199],[.476,.031],[.289,-.12],[-.293,-.098]],0,.402,hn,1),i([[-.532,.112],[-.232,.257],[.154,.242],[.531,.077],[.492,.012],[.292,.021],[.08,.107]],0,.383,pc,2,.018),i([[.304,.006],[.494,.024],[.477,-.085],[.261,-.144]],0,.312,mc,1),o(.51,-.02,0,.023,.037,.248,Ir),e(r,"lens",t("helix:eye",gw),.202,-.22,0);for(let c of ns){i([[-.548,.027],[-.328,.187],[.113,.217],[.379,.054],[.301,-.092],[-.142,-.072]],c*.217,.065,es);for(let d=0;d<5;d++)s(-.33+d*.055,.084,c*.262,.028,.111,.022,hn,1,[0,0,-.42]);s(.227,.062,c*.254,.126,.057,.023,mc,1,[0,0,-.412]),o(.232,.064,c*.269,.076,.016,.01,Ir);let u=.794*c;a([0,.043,.148*c],[0,.091,u],.098,hn,.083,1,10),a([-.269,.07,.18*c],[-.079,.078,.516*c],.045,Hn,.034,1),s(-.027,.149,.337*c,.306,.071,.323,es,2,[-.13*c,0,0]);let h=(d,p,m,x,g,y=2*Pr,v=0)=>{let M=[[d-.019,p-m/2],[d+.014,p-m/2],[d+.023,p-m*.23],[d+.023,p+m*.27],[d+.013,p+m/2],[d-.019,p+m/2],[d-.023,p+m*.22],[d-.023,p-m*.29],[d-.019,p-m/2]],T=new Sr(M.map(S=>new st(...S)),Math.ceil(y*6),v,y);f(T,-.047,.111,u,1,1,1,x,void 0,g)};h(.436,.038,.159,hn,1),h(.463,.046,.112,es,2);for(let d=0;d<6;d++){let p=d*Pr/3;h(.465,-.036,.045,Ir,-2,.939,p),h(.454,.117,.026,Hn,1,.94,p),s(-.047+.462*Math.sin(p),.024,u+.462*Math.cos(p),.041,.154,.054,Vn,1,[0,p,0])}for(let d of[0,2*Pr/3,4*Pr/3])a([-.047,-.028,u],[-.047+Math.sin(d)*.444,.098,u+Math.cos(d)*.444],.019,Vn,.024,1);l(-.047,.016,u,.096,.187,hn,.114,16,1),l(-.047,-.064,u,.065,.063,Hn,.087,16,1),l(-.047,-.096,u,.041,.022,Ir,.043,12,-2),e(r,"fan"+c,t("helix:fan",mw),-.047,.164,u),a([-.094,-.015,c*.215],[-.017,-.192,c*.362],.06,hn,.039,1),i([[-.242,-.227],[-.185,-.118],[.169,-.152],[.261,-.259],[.013,-.31]],c*.413,.169,Hn,1,.009);for(let d of ns){let p=-.231+d*.063;a([.044,p,.416*c],[.344,p,.416*c],.052,hn,.044,1,12),a([.292,p,.416*c],[.354,p,.416*c],.061,Vn,.055,1,12),o(.362,p,.416*c,.022,.046,.046,Ir)}}}function gh(n,t,e,i,r){let{phase:s,blend:o}=Cx(n,t,i);n.rotation.z=-.166*o+.025*Math.sin(s*.28),n.rotation.order="YXZ",n.rotation.x=.055*Math.cos(s*.21);let a=n.getObjectByName("lens");a.rotation.z=r-(t.fired??-10)<.79?-.35:-.139,a.rotation.y=r-(t.fired??-10)<.79?0:.45*Math.sin(s*.154);for(let l of ns)n.getObjectByName("fan"+l).rotation.y=e*32*l}var w0=class extends Ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new gi;t.deleteAttribute("uv");let e=new Sn({side:Gn}),i=new Sn,r=new Bo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ge(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new zn(t,i,6),a=new Qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ge(t,S0(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let f=new ge(t,S0(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let c=new ge(t,S0(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let u=new ge(t,S0(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new ge(t,S0(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new ge(t,S0(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function S0(n){return new zl({color:0,emissive:16777215,emissiveIntensity:n})}var rs=[-1,1],ci=3158583,is=5067086,Rs=8419694,Lr=1513499,xw=7759180,xc=5461309;function Px({put:n},t,e,i,r,s,o=0){let a=new N(Math.cos(o),Math.sin(o),0),l=[[-s,r*.79,394759],[-.018,r*.812,1645085],[-.004,r*.824,3684146],[0,r*.862,7829362],[0,r*.964,10457207],[-.005,r,5985611],[-s,r*.99,3420979]].reverse(),f=new Sr(l.map(([h,d])=>new st(d,h)),36),c=[];for(let h=0;h<=36;h++)for(let d=0;d<l.length;d++){let p=new Xt(l[d][2]).multiplyScalar(.88+.22*Math.sin(h*38+d*3));c.push(p.r,p.g,p.b)}f.setAttribute("color",new Yt(c,3)),f.rotateZ(o-Math.PI/2),n(f,t,e,i,1,1,1,16777215);let u=new Tl(r*.85,36);u.rotateY(Math.PI/2),u.rotateZ(o),n(u,t-s*a.x,e-s*a.y,i,1,1,1,263175)}function Lx(n){let{box:t,rod:e,pad:i,put:r}=n,s=.137,o=(l,f,c,u,h=0,d=13)=>e([l,.91+h,s],[f,.91+h,s],c,u,c,d,18);i(.282,.908,s,.305,.102,.083,ci,13),i(.081,.899,s,.143,.096,.073,4868417,7),t(.056,.891,s,.035,.112,.086,Lr,7),o(.093,.202,.032,ci),t(.225,.811,s,.059,.147,.056,Lr,13,[0,0,-.23]);for(let l=0;l<=5;l++)t(.222+.003*l,.798+.012*l,s,.061,.005,.06,is,13,[0,0,-.23]);t(.284,.81,s,.097,.01,.034,is,13),t(.329,.84,s,.01,.062,.034,is,13),e([.254,.876,s],[.272,.833,s],.007,Rs);let a=(l,f=0,c=0)=>[.376+.045*l*l+f,.872-.181*l,s+c];for(let l=0;l<6;l++){let f=(l+.5)/6,c=Math.atan(f*.494);t(...a(f),.081,.037,.062,is,13,[0,0,c]);for(let u of rs)for(let h of[-1,0,1])e(a(l/6,h*.021,.031*u),a((l+1)/6,h*.021,.031*u),.0034,ci)}t(...a(1),.094,.022,.074,Lr,7,[0,0,.454]),o(.4,.885,.0215,ci),o(.405,.674,.049,8745568,0,13);for(let l of rs){for(let f=0;f<7;f++)for(let c of[-1,1])t(.439+f*.033,.905+c*.016,s+l*.046,.021,.012,.009,Lr,13);t(.355,.915,s+l*.044,.119,.029,.012,Lr,13),t(.35,.914,s+l*.051,.079,.019,.01,Rs,13);for(let f of[.197,.25,.292,.429,.671])e([f,.889,s+l*.038],[f,.889,s+l*.047],.006,Rs)}t(.443,.96,s,.482,.013,.054,is,13);for(let l=0;l<21;l++)t(.224+.022*l,.969,s,.014,.013,.057,ci,13);i(.284,.993,s,.108,.045,.065,ci,13),o(.202,.362,.041,ci,.119),o(.201,.229,.045,Lr,.119),o(.328,.37,.046,Lr,.119),o(.369,.372,.036,3232104,.119,-1),o(.372,.373,.027,5535364,.119,-1);for(let l of rs)e([.28,1.032,s+l*.027],[.28,1.032,s+l*.053],.019,is,.018,13,14);t(.66,.984,s,.024,.067,.015,ci,13);for(let l of[.703,.805,.819,.853])o(l,l+.013,.027,is);o(.842,.888,.031,Lr),Px(n,.926,.91,s,.034,.038);for(let l=0;l<4;l++)for(let f of rs)t(.852+.012*l,.91,s+.031*f,.006,.021,.004,ci);for(let l=0;l<2;l++){let f=new ai([[.093,.902],[.137,.727],[.216,.618],[.448,.645],[.616,.875]].map(([c,u])=>new N(c,u,s+.076+l*.009)));r(new ki(f,24,.006,6,!1),0,0,0,1,1,1,l?xw:xc,void 0,7)}}function Dx(n){let{box:t,rod:e}=n,i=.274,r=s=>1.106+.066*s;Px(n,.768,r(.768),i,.114,.127,.0659);for(let s of rs){if(s>0)for(let o=0;o<8;o++){let a=Math.PI*o/4;e([.663,r(.663)+.103*Math.cos(a),i+.103*Math.sin(a)],[.731,r(.731)+.107*Math.cos(a),i+.107*Math.sin(a)],.0045,o%2?Rs:ci)}t(.275,1.242,.226+s*.049,.148,.072,.018,ci,13);for(let o of[.229,.335])e([o,1.246,.226+s*.045],[o,1.246,.226+s*.062],.009,Rs)}for(let s=0;s<6;s++)t(.183,.954+.014*s,.269,.078,.007,.062,Lr,7,[0,0,.12]);t(.364,1.238,.227,.009,.038,.038,9646660),t(.37,1.247,.22,.003,.009,.014,15112056);for(let[s,o]of[[.037,.144],[.244,.066]]){t(s,1.083,i+.092,o,.048,.004,12760987,7);for(let a=0;a<3;a++)t(s,1.07+.012*a,i+.095,o*(.61+.09*a),.005,.002,ci)}}function Nx({put:n,box:t,rod:e,ball:i},r){let s=(a,l,f,c)=>{let u=new yi(1,24,16),h=u.attributes.position;for(let d=0;d<h.count;d++){let p=h.getX(d),m=h.getY(d),x=h.getZ(d),g=v=>Math.sign(v)*Math.pow(Math.abs(v),.49),y=1+.028*Math.sin(29*m+c+p*6+x)*Math.sin(4*x+c);h.setXYZ(d,g(p)*y,g(m),g(x)*y)}u.computeVertexNormals(),n(u,...a,...l,f,void 0,7)};if(!r){s([-.214,.839,0],[.125,.189,.171],5855558,6),s([-.312,.862,.016],[.072,.109,.126],8089949,7),s([-.211,1.005,0],[.115,.054,.176],7498063,1);for(let a of rs){for(let l=0;l<2;l++){let f=a*(.07+.021*l);e([-.374,.779,f],[-.366,.962,f],.012,xc,.011,7,9),e([-.366,.962,f],[-.279,1.047,f],.012,xc,.011,7,9)}t(-.385,.88,.08*a,.017,.049,.057,Lr,13),t(-.396,.885,.08*a,.009,.027,.037,Rs,13)}}for(let a of rs){s([.217,.778,.113*a],[.057,.09,.063],r?8483932:5592385,a+3),s([.233,.84,.113*a],[.048,.035,.064],r?7958878:7235919,a+2),t(.275,.797,.113*a,.019,.066,.024,xc,7),t(.285,.792,.113*a,.012,.022,.035,ci,13);for(let l=0;l<4;l++)t(.194+l*.013,.969-.016*l,.158*a,.013,.006,.066,xc,7,[0,0,.67])}let o=new ai([[-.266,1.049,-.131],[-.072,1.132,-.145],[.08,1.081,-.174],[.196,.988,-.151],[.22,.91,-.134]].map(a=>new N(...a)));n(new ki(o,32,.007,7,!1),0,0,0,1,1,1,Lr)}function o1(n,t,e,i,r,s=26,o=7){let a=new ai(t.map(c=>new N(...c))),l=new Le(1,1,16,s),f=l.attributes.position;for(let c=0;c<=s;c++){let u=c/s,h=a.getPoint(u),d=a.getTangent(u),p=Math.hypot(d.x,d.y)||1,m=x=>Math.sign(x)*Math.pow(Math.abs(x),.506);for(let x=0;x<=16;x++){let g=x*Math.PI/8,y=i*m(Math.cos(g));f.setXYZ(c*17+x,h.x-d.y*y/p,h.y+d.x*y/p,h.z+e*m(Math.sin(g)))}}l.computeVertexNormals(),n.put(l,0,0,0,1,1,1,r,void 0,o)}function Ux(n,t){let{box:e,rod:i,put:r}=n,s=t?7300949:5328446,o=t?9732710:7758926;if(!t){let a=new bs(.119,.028,12,56),l=a.attributes.position;for(let f=0;f<l.count;f++){let c=l.getX(f),u=l.getY(f),h=l.getZ(f);l.setXYZ(f,c*1.08+.049,1.062+h-.056*c-.026*Math.sin(17*u),u)}a.computeVertexNormals(),r(a,0,0,0,1,1,1,3555385,void 0,7)}o1(n,[[.115,.719,0],[.18,.746,0],[.193,.843,0],[.201,.913,0],[.185,.981,0],[.158,1.013,0]],.174,.044,s);for(let a of rs){let l=[[-.239,1.002,.146*a],[-.119,1.059,.17*a],[.007,1.084,.174*a],[.103,1.071,.165*a],[.173,1.032,.152*a],[.211,.976,.134*a],[.232,.904,.119*a],[.222,.805,.116*a]];o1(n,l,.051,.021,s),o1(n,l.map(([f,c,u],h)=>[f+(h>3?.018:0),c+(h<5?.018:0),u]),.028,.009,o);for(let f of rs){let c=new ai(l.map(([u,h,d],p)=>new N(u+(p>3?.012:0),h+(p<5?.012:0),d+f*.043)));r(new ki(c,30,.0038,5,!1),0,0,0,1,1,1,o,void 0,7)}e(.211,1.006,.141*a,.022,.059,.078,ci,13,[0,0,.573]),e(.224,1.012,.141*a,.017,.034,.055,o,7,[0,0,.573]);for(let f of[-1,1])e(.23,1.014,.141*a+.032*f,.014,.057,.009,Rs,13,[0,0,.573]);for(let f of[.866,.916,.966]){e(.24,f,.061*a,.012,.029,.115,s,7);for(let c=1;c<=2;c++)e(.248,f,c*.046*a,.005,.031,.006,o,7)}if(a<0){e(.251,.942,.126*a,.041,.083,.062,ci,13,[0,0,.236]);for(let f=0;f<5;f++)e(.274,.913+.012*f,.126*a,.007,.005,.041,Rs,13,[0,0,.236])}}}function Fx({rod:n,box:t,put:e},i,r){let s=r?6248267:4736056,o=new ai(Array.from({length:72},(a,l)=>{let f=l*Math.PI/36,c=Math.cos(f);return new N(i-.02+.17*c+.014*Math.max(0,-c),1.263-.072*Math.max(0,-c),.152*Math.sin(f))}),!0);e(new ki(o,78,.0095,8,!0),0,0,0,1,1,1,2434340,void 0,7);for(let a of rs){let l=[[-.176,1.224,.059],[-.171,1.304,.063],[-.121,1.368,.062],[-.047,1.398,.044],[.055,1.377,.054],[.113,1.334,.059],[.136,1.267,.061]],f=new ai(l.map(([c,u,h])=>new N(i+c,u,a*h)));if(e(new ki(f,28,.004,6,!1),0,0,0,1,1,1,s,void 0,7),r){n([i-.059,1.303,a*.149],[i+.051,1.298,a*.146],.022,s,.018,7,10);for(let c=0;c<3;c++)n([i-.059+.039*c,1.302,a*.153],[i-.059+.039*c,1.302,a*.176],.01,Rs);for(let c=0;c<3;c++)t(i+.119+c*.009,1.309+c*.016,a*.045,.024,.016,.038,is,13);n([i+.118,1.267,a*.014],[i+.148,1.354,a*.026],.018,is)}}if(r){for(let a=0;a<6;a++){let l=a*2*Math.PI/6;n([i+.18,1.312+.044*Math.cos(l),.044*Math.sin(l)],[i+.218,1.297+.044*Math.cos(l),.044*Math.sin(l)],.003,is)}n([i+.227,1.298,0],[i+.23,1.298,0],.026,2700871,.026,-3,18)}}var xh=[-1,1],An=3421233,yw=5457975,_w=6120008,Ox=1513754;function kx(n,t,e){let{box:i,rod:r}=n,s=t==="tank";for(let l of xh){let f=s?-.869:-.948;if(s)for(let c=0;c<2;c++)i(-.743,.222,l*(.126+.222*c),.186,.249,.205,c===1?5459774:4275511,7),i(-.743,.326,l*(.128+.222*c),.19,.039,.203,An,1),i(-.743,.236,l*(.128+.222*c),.196,.231,.037,2632999,7);for(let c=0;c<3;c++){let u=.084+c*.133;r([f,u,.51*l],[-.396,u,.51*l],.014,An),r([f,u,0],[f,u,.51*l],.015,An)}for(let c=0;c<6;c++)r([f,.067,.097*l*c],[f,.403,.097*l*c],.012,An);for(let c=0;c<5;c++)r([f+c*.091,.063,.512*l],[f+c*.091,.404,.512*l],.012,An)}let o=s?-.686:-.687,a=s?.41:.591;for(let l=0;l<23;l++){let f=l*.039-.438;r([o,a,f],[o,a,f+.042],.105+.016*Math.sin(l*4),l%8===3?2566949:l%4===0?yw:6775631,.125,7,12)}if(s){r([-.243,.478,-.156],[-.243,.686,-.156],.032,An),i(-.116,.671,-.156,.321,.092,.077,An,1),r([.021,.688,-.156],[.521,.688,-.156],.018,Ox,.014,1),i(-.196,.638,-.267,.166,.145,.113,_w,1);for(let l=0;l<7;l++)i(.055+l*.027,.688,-.156,.014,.052,.046,An,1)}}function Bx(n){let{rod:t,tube:e,box:i}=n,r=tn(n),s=11109983,o=7959395;e(-.11,0,0,.503,.149,An,.497,32,1),r([[-.792,.069],[-.786,.438],[-.715,.493],[.119,.488],[.347,.213],[.212,.058]],0,1.015,s,0,.016);for(let a of xh){let l=a*.523;r([[-.741,.11],[-.741,.426],[-.645,.462],[.083,.454],[.244,.219],[.171,.11]],l,.052,9534048,0,.007);for(let f=0;f<3;f++){let c=-.589+f*.241;i(c,.284,l+.032*a,.215,.243,.021,An,1),i(c,.287,l+.046*a,.201,.226,.023,f===2?9008212:s,0);for(let u of xh)i(c+.068*u,.393,a*.584,.047,.024,.018,o,1),t([c+.074*u,.217,a*.581],[c+.074*u,.217,a*.592],.01,An,.01,1,6);i(c,.248,a*.593,.068,.008,.021,An,1)}for(let f of[-.72,-.45,-.19,.081])t([f,.435,a*.539],[f,.498,a*.583],.01,An),t([f,.495,a*.583],[f+.256,.495,a*.583],.01,An);e(-.54,.538,a*.377,.033,.088,An,.021,10,1),t([-.54,.576,a*.377],[-.615,a<0?1.111:.992,a*.401],.0085,Ox,.003,1,7);for(let f=0;f<3;f++){let c=-.464+.158*f;i(c,.571,a*.334,.147,.144,.196,f===1?5788740:5326642,7,[0,.04,.09*f]),i(c,.57,a*.338,.024,.159,.211,3485477,7)}r([[.017,.458],[.221,.478],[.398,.331],[.386,.157],[.188,.105]],a*.188,.139,s,0,.013),t([.216,.283,a*.25],[.216,.283,a*.288],.104,An,.097,1,18),t([.216,.283,a*.289],[.216,.283,a*.297],.065,o,.065,1,18)}e(-.247,.507,.018,.172,.036,An,.168,24,1),e(-.247,.535,.018,.146,.026,s,.146,24,0),i(-.11,.584,.042,.084,.097,.158,An,1),i(-.065,.589,.042,.012,.045,.103,3293764,1),i(-.782,.287,0,.046,.393,.722,An,1);for(let a of xh)i(-.815,.27,a*.156,.043,.308,.292,s,0),i(-.842,.25,a*.211,.024,.069,.014,An,1)}function po(n,t,e,i){let r=new ai(t.map(l=>new N(...l))),s=new ki(r,10,1,6,!1),o=s.attributes.position,a=[];for(let l=0;l<=10;l++){let f=l/10,c=r.getPointAt(f);for(let u=0;u<7;u++){let h=u+l*7,d=new N().fromBufferAttribute(o,h).sub(c),p=e*(.06+.94*Math.sin((f*.72+.28)*Math.PI)**.83),m=.8+.22*Math.cos(u*Math.PI/3+l*.68)+.24*f;d.multiplyScalar(p).add(c),o.setXYZ(h,d.x,d.y,d.z),a.push(m,m,m)}}s.setAttribute("color",new Yt(a,3)),s.computeVertexNormals(),n(s,0,0,0,1,1,1,i)}function zx({put:n,ball:t,rod:e,box:i},r){t(r+.103,1.128,0,.166,.149,.199,1382169,7);for(let f of[-1,1]){e([r+.141,1.147,f*.066],[r-.035,1.167,f*.122],.016,2367266,.012),e([r+.123,1.102,f*.063],[r-.051,1.142,f*.115],.011,2367266,.011),e([r+.17,1.179,0],[r+.133,1.158,f*.08],.009,5327428,.006),e([r+.133,1.158,f*.08],[r+.159,1.102,f*.055],.007,5327428,.005);for(let c=0;c<3;c++){let u=f*(.011+c*.018);i(r+.184-.005*c,1.124,u,.009,.062-.008*c,.011,4472124,-1,[f*.14,f*.36,.06])}t(r+.117,1.212,.047*f,.012,.012,.02,16739102,-2)}let l=oe(539);t(r-.139,1.34,0,.145,.123,.15,2365719,7),e([r-.16,1.345,0],[r-.203,1.356,0],.073,7611422,.066,6,14);for(let f=0;f<32;f++){let c=6.283*f/32,u=Math.sin(c),h=Math.cos(c),d=.23+l()*.25;po(n,[[r-.17,1.35,h*.026],[r-.24,1.383+.045*u,h*.056],[r-.17-d*.59,1.37+.089*u,h*.078],[r-.17-d*.83,1.282+.098*u,h*.095-.035],[r-.18-d,1.27+u*.079+l()*.082,h*.105-.06+l()*.046]],.007+l()*.014,[3154465,1512730,3286052,2366234][f%4])}for(let f of[-1,1])for(let c=0;c<8;c++){let u=(.018+c*.011)*f;po(n,[[r-.06,1.342,u],[r+.045,1.365-c*.006,u],[r+.104,1.319-c*.007,u*1.52],[r+.127,1.243-.011*c,u*1.6]],.008,2498076)}}function Gx({rod:n,box:t},e){for(let i of[-1,1]){let s=[[-.405,-.024,.112],[-.354,-.007,.118],[-.323,.016,.114],[-.264,.065,.109],[-.214,.068,.116],[-.164,.047,.114],[-.067,.027,.115],[.003,.01,.107]];for(let o=1;o<s.length;o++){let a=([l,f,c])=>[f+i*.024,l,(c+.005)*e];n(a(s[o-1]),a(s[o]),.01,14734780,.01,6,5)}}t(.021,-.551,e*.04,.276,.024,.165,5326660,7);for(let i=0;i<3;i++)t(.03+.026*i,-.501,e*.117,.014,.037,.011,11481633,6,[0,0,.34])}function Vx({rod:n},t,e,i){let r=(s,o,a)=>[e[0]+(i[0]-e[0])*s+o,e[1]+(i[1]-e[1])*s-o*1.4,e[2]+t*a];n(r(.75,0,0),r(.87,0,0),.062,4791584,.055,6,12);for(let s of[-.018,0,.018])n(r(.01,s,.081),r(.29,s,.085),.009,14337965,.01,6,6),n(r(.29,s,.085),r(.77,s,.057),.01,14337965,.007,6,6)}var yh=2105893,ss=4278335,_h=8680029;var a1=2566442,Hx=5460564,T0=3685176,l1=1644826,A0=[-1,1];function Wx(n){let{position:t,uv:e,color:i}=n.attributes;for(let r=0;r<t.count;r++){let s=(e.getX(r)*2-1)*Math.PI,o=Math.abs(s),a=o<=1.23?o*.68/1.23:.68+.3*(o-1.23)/(Math.PI-1.23),l=t.getY(r),f=(1.075-.46*rr.smoothstep(o,1.33,2.57))*(1-.21*rr.smoothstep(l,1.232,1.27));i.setXYZ(r,f,f,f),e.setXY(r,.5-.5*Math.sign(s)*a,(l-1.06)/.3)}}function Xx(n,t){let{put:e,rod:i,box:r,ball:s}=n,o=t.head,a=t.k==="at";for(let l of A0){let f=l*.135;i([o-.088,1.282,f],[o+.045,1.28,f],.019,ss,.016,7,10);for(let c=0;c<4;c++)r(o-.092+c*.039,1.282,.158*l,.028,.026,.016,a1,1);s(o-.019,1.2,.131*l,a?.099:.135,a?.124:.169,a?.059:.082,l1,7),s(o-.019,1.2,(a?.15:.162)*l,a?.078:.103,a?.087:.124,.042,T0,1),i([o-.054,1.246,.162*l],[o-.041,1.303,.157*l],.012,Hx),i([o+.011,1.154,.12*l],[o+.077,1.081,.057*l],.018,ss,.012,7)}for(let l of A0){for(let f=0;f<5;f++){let c=l*(1.09+f*.324),u=(h,d)=>[o-.02+.175*Math.cos(h),1.31+.016*Math.cos(h)+d,.158*Math.sin(h)];for(let h of[-.013,.013])i(u(c,h),u(c+.323*l,h),.0045,_h,.0045,7);i(u(c,-.014),u(c,.014),.004,ss)}if(a)for(let f=0;f<7;f++){let c=.106+f*.003,u=.009*Math.sin(f*12.15);po(e,[[o+.062+u,1.282,l*c],[o+.068+u,1.213,l*(c-.008)],[o+.051+u,1.144,l*(c-.006)],[o+.034+u,1.066+.033*Math.sin(f*17),l*(c-.041)]],.0045,f%2?2432282:4207406)}}if(a){r(o+.139,1.335,0,.075,.107,.085,a1,1);for(let l=0;l<4;l++)i([o+.13+.022*l,1.335-.009*l,0],[o+.153+.022*l,1.326-.009*l,0],l%2?.044:.048,T0,.044,1,16);i([o+.218,1.301,0],[o+.226,1.298,0],.038,1057335,.033,-1,14),s(o-.133,1.173,0,.141,.19,.217,3155236,7);for(let l=-7;l<=7;l++)po(e,[[o-.144,1.221,l*.012],[o-.204,1.152,l*.014],[o-.208,1.05,l*.011],[o-.267,.943+.05*Math.cos(l),l*.018]],.021,3680805)}else vw(n,o),i([o+.018,1.176,.162],[o+.151,1.102,.097],.008,l1),i([o+.151,1.102,.097],[o+.169,1.112,.054],.008,T0),s(o+.169,1.112,.052,.037,.031,.055,yh,7)}function qx({rod:n,box:t,pad:e,put:i,ball:r},s){let o=s.k==="at";if(o)for(let a=0;a<4;a++){let l=new bs(.132+a*.013,.023,11,53),f=l.attributes.position;for(let c=0;c<f.count;c++){let u=f.getX(c),h=f.getY(c),d=f.getZ(c);f.setXYZ(c,u+.003*Math.sin(h*32+a),h,.015*Math.sin(21*h+.52*a)+d+.004*Math.sin(u*31+h*9))}l.computeVertexNormals(),l.rotateX(1.57+.072*Math.sin(a*1.29)),l.rotateZ(-.073+a*.049),i(l,.069,1.092-.021*a,0,1.02,1,1.08,a%2?7959144:6775385,void 0,7)}for(let a of A0)t(-.151,.858,.15*a,.136,.168,.083,ss,7),t(-.177,.926,.154*a,.121,.064,.083,_h,7),e(-.065,.681,.191*a,.144,.112,.062,ss,7),t(-.065,.705,.224*a,.13,.028,.018,_h,7);if(o){e(-.207,.845,0,.16,.338,.307,5130556,7);for(let a of A0){let l=c=>[-.256-(c-.627)*.18,c,.085*a+.047*(c-.8)],f=(c,u,h,d,p=1)=>n(l(c),l(u),h,d,h,p,14);f(.577,1.135,.072,5857611,0);for(let c of[.57,1.092])f(c,c+.054,.085,2697511);for(let c of[.691,.954])f(c,c+.038,.078,7826773,7);f(1.036,1.059,.074,12959393),f(1.145,1.15,.052,5527618)}return}n([-.221,.98,-.119],[-.272,1.382,-.118],.006,yh,.004),e(-.28,.903,-.155,.104,.219,.095,T0,1),n([-.267,.99,-.125],[-.259,1.046,-.124],.015,l1);for(let a=0;a<4;a++)t(-.335,.859+a*.028,-.151,.008,.012,.063,a1,1);n([-.303,.767,-.133],[-.303,.767,.133],.057,6643532,.057,7,14);for(let a of A0)n([-.303,.767,.07*a],[-.303,.767,.101*a],.061,ss,.061,7,12)}function Yx({box:n,rod:t}){let i=o=>1.106+o*.066,r=(o,a,l,f,c=20,u=1,h=l)=>t([o,i(o),.274],[a,i(a),.274],l,f,h,u,c);r(-.448,.641,.087,7830102,28,11,.098);for(let o of[-.455,-.332,-.06,.332,.499,.591])r(o,o+.041,.106,ss,24),r(o+.005,o+.021,.109,3815217,24);for(let o of[-.297,.37])r(o,o+.026,.099,12236186,24),r(o+.036,o+.044,.099,12236186,24);r(-.483,-.446,.104,yh),n(.247,1.219,.235,.226,.074,.079,T0,1),n(.279,1.238,.227,.157,.065,.071,yh,1),n(.36,1.237,.227,.011,.042,.049,9973577,-1),n(.184,1,.269,.072,.16,.055,ss,1,[0,0,.145]),n(.431,1.003,.264,.072,.127,.05,T0,1);for(let o=0;o<7;o++)n(.063+o*.031,1.149,.363,.021,.027,.01,s(o),1);function s(o){return o===0?11513237:Hx}}function vw({put:n,rod:t,box:e},i){let r=(l,f,c=0)=>{let u=l*2-1,h=Math.abs(u),p=1.279+.026*Math.exp(-u*u*39)+.018*h**5;return[i+.158-.103*h*h+.013*Math.sin(f*Math.PI)+c,p+f*(1.377-.024*h**4-p),.156*u]},s=new Le(1,1,34,7),o=s.attributes.position,a=[];for(let l=0;l<o.count;l++){let f=s.attributes.uv.getX(l),c=s.attributes.uv.getY(l),u=.32+.72*c+.34*Math.sin(f*17)**8,[h,d,p]=r(f,c);o.setXYZ(l,h,d,-p),a.push(u,u,u*1.07)}s.setAttribute("color",new Yt(a,3)),s.computeVertexNormals(),n(s,0,0,0,1,1,1,5068640,void 0,-3);for(let[l,f,c,u]of[[-.011,.018,2631202,7],[.004,.008,5593176,13]]){let h=[];for(let p=0;p<=42;p++)h.push(r(p/42,0,l));for(let p=1;p<6;p++)h.push(r(1,p/6,l));for(let p=42;p>=0;p--)h.push(r(p/42,1,l));for(let p=5;p>0;p--)h.push(r(0,p/6,l));let d=new ai(h.map(p=>new N(...p)),!0);n(new ki(d,128,f,8,!0),0,0,0,1,1,1,c,void 0,u)}for(let l of A0)t([i+.061,1.325,.15*l],[i-.065,1.311,.153*l],.024,ss,.026,7,10),e(i+.032,1.323,l*.16,.049,.057,.025,ss,7),e(i-.021,1.323,l*.168,.078,.046,.014,_h,7)}function Zx(n,t,e,i,r){let{rod:s,put:o,box:a}=n,[l,f,c]=i,u=t.k==="at",h=4734770,d=7561547,p=3157802,m=(S,_,b)=>[l+S,f+_,c+e*b],x=(S,_,b)=>o(new yi(1,9,6),...S,_,_,_,b,void 0,7),g=r.map((S,_)=>S*.24+i[_]*.76),y=r.map((S,_)=>S*.12+i[_]*.88);s(g,y,.063,p,.057,7,12),s(y,m(.011,.002,.009),.055,h,.046,7,11),a(l-.007,f,c+e*.033,.094,.088,.043,h,7);for(let S=0;S<4;S++){let _=.013-S*9e-4,b=.037-S*.023,E=m(.008,b,.046),w=m(.052-S*.004,b,.039),A=m(.065-S*.004,b-.003,.004),R=m(.05,b-.006,-.024);if(s(E,w,_*1.12,d,_,7,8),x(w,_*1.05,p),e===1&&S===0&&!u){s(w,m(.111,.044,.025),_,p,_*.82,7);continue}s(w,A,_,h,_*.96,7,8),x(A,_,p),s(A,R,_,d,_*.79,7,8)}let v=m(-.032,.023,-.013),M=m(-.011,.054,-.033),T=m(.028,.041,-.038);s(v,M,.023,h,.018,7),x(M,.018,d),s(M,T,.017,d,.014,7);for(let S=0;S<3;S++)a(l-.009,f+.02-S*.019,c+e*.057,.042,.009,.006,p,13)}function jx(n,t,e,i,r,s){let o=t.attributes.position,a=new Le(1,1,24,30),l=[],f=new N(1,0,0).applyQuaternion(e),c=new N(0,0,1).applyQuaternion(e),u=8+Math.atan2(r*c.z,r*f.z)*8/Math.PI,h=p=>new N().fromBufferAttribute(o,p),d=p=>new N().fromBufferAttribute(t.attributes.normal,p);for(let p=0;p<a.attributes.position.count;p++){let m=(a.attributes.uv.getX(p)-.5)*r,x=a.attributes.uv.getY(p)-.5,g=u+m*r*3.12,y=4.55-x*3.3,v=Math.floor(g),M=g-v,T=y-Math.floor(y),S=Math.floor(y)*17+(v+16)%16,_=M+T<=1?[[S,1-M-T],[S+1,M],[S+17,T]]:[[S+18,M+T-1],[S+1,1-T],[S+17,1-M]],b=new N;for(let[R,C]of _)b.addScaledVector(h(R).addScaledVector(d(R),.0027),C);a.attributes.position.setXYZ(p,b.x,b.y,b.z);let E=Math.max(Math.abs(m),Math.abs(x))>.43,w=s?Math.abs(m-x)<.14&&Math.abs(x)<.316:Math.abs(m)<.337&&[.24,-.05].some(R=>Math.abs(x+.58*Math.abs(m)-R)<.079),A=new Xt(E?2105887:w?14013629:s?7554101:3621941);l.push(A.r,A.g,A.b)}a.setAttribute("color",new Yt(l,3)),a.computeVertexNormals(),n(a,...i,1,1,1,16777215,void 0,7)}var Mw=11577001,vh=6755874,yc=2301481,E0=8681857,Jx=7559004;function $x({rod:n,box:t},e){let[i,r,s]=e,o=(l,f=0,c=0)=>[i+.04+l*.22+f,r+l,s+c],a=(l,f,c,u,h=c,d=1)=>n(o(l),o(f),c,u,h,d,12);a(-.137,.137,.041,yc),a(-.147,-.121,.057,E0),a(.089,.107,.052,E0),a(.111,.144,.061,yc),a(.144,.306,.045,15143201,.045,-2),a(.29,.338,.052,yc,.051),a(.342,.361,.034,E0,.012),a(.36,.488,.005,13749200,.001,-1);for(let l of[-1,1])n(o(.142,0,.041*l),o(.296,0,.041*l),.009,E0,.009,1),n(o(.146,.044*l),o(.291,.044*l),.007,vh);for(let l=0;l<6;l++){let f=.155+.021*l;n(o(f,.042,0),o(f,.039,l%2?.02:.014),.004,4330263)}for(let l=0;l<4;l++){let f=.044-l*.027;n(o(f,-.062,.042),o(f,.039,.037),.018,Jx,.016),n(o(f,.039,.037),o(f,.049,-.032),.016,5388603,.012)}n(o(-.048,-.074,-.028),o(.034,.018,-.046),.025,Jx,.019)}function Kx({put:n,rod:t},e){let i=oe(860);for(let r=0;r<58;r++){let s=.66+r*4.96/57,o=Math.cos(s),a=Math.sin(s),l=i(),f=.235+.247*l,c=r%3?.11:.34,u=[9995396,11840170,5457484,13681854,9732996][r%5];po(n,[[e+.052*o,1.358,.068*a],[e+.146*o-.036,1.382+.04*l,.139*a],[e-.068+.208*o,1.224+.081*l,.211*a],[e-.137+.199*o,1.219-f*.47,.187*a+.04*Math.sin(r)],[e-.218+.178*o-c*l,1.222-f,.248*a+.075*Math.cos(r)]],.006+.015*i(),u)}for(let r of[-1,1]){for(let s=0;s<6;s++)po(n,[[e-.04,1.376,.036*r],[e+.092,1.359-.006*s,.08*r],[e+.096+.03*i(),1.266,.135*r],[e+.163-s*.019,1.254-i()*.254,.146*r]],.008+.002*i(),11706784);t([e+.122,1.247,r*.038],[e+.109,1.266,r*.087],.009,14768910,.004,-2)}}function Qx({put:n,rod:t,box:e,ball:i}){let r=[Mw,8615809,11512237,8877950];for(let s=0;s<20;s++){let o=(u,h,d)=>{let p=.179+h*.079;return[Math.cos(u)*p-.174*h+.023,.773-h*(.341+d),Math.sin(u)*(p+.026+.035*Math.cos(9*u)*h)]},a=.62+s*.252,l=new Le(1,1,2,5),f=l.attributes.position;for(let u=0;u<f.count;u++){let h=Math.floor(u/3)/5,d=a+.129*(u%3);f.setXYZ(u,...o(d,h,.046*Math.sin(19*d)+.017*Math.cos(24*d)))}l.computeVertexNormals(),n(l,0,0,0,1,1,1,r[s%4],void 0,6);let c=l.clone();c.index.array.reverse(),c.computeVertexNormals(),n(c,0,0,0,1,1,1,6771802,void 0,6)}for(let s of[-1,1]){let o=[[.002,1.072,s*.124],[.16,1.064,s*.155],[.231,1.012,s*.149],[.282,.94,s*.133],[.24,.821,s*.104],[.219,.775,s*.043],[.212,.768,0]];for(let a=1;a<o.length;a++)t(o[a-1],o[a],.013,a<5?yc:E0,.012,1);t([.217,.79,s*.124],[.238,.946,s*.072],.032,13022649,.057,6),t([.236,.96,s*.086],[.168,1.074,s*.177],.058,13615554,.036,6);for(let a=0;a<4;a++){let l=a*.026;t([.263-l*.523,.949-l,s*(.043+l)],[.245-l,.792-a*.036,s*(.032+l)],.017,vh,.002,6)}}t([.226,.803,-.083],[.28,.788,-.086],.046,yc,.041),i(.28,.786,-.086,.028,.066,.06,E0,1)}function t3({box:n,rod:t},e){let i=[0,0,.58];n(.064,-.084,e*.159,.131,.139,.018,13417914,6,i),n(.064,-.084,e*.171,.036,.117,.013,vh,6,i),n(.064,-.084,e*.171,.12,.037,.013,vh,6,i),t([.28,-.218,e*.13],[.402,-.182,e*.103],.019,6823985,.008,6)}var mo=4341302,c1=9851186,f1=6774348;function e3(n){let{box:t,put:e,rod:i}=n,r=oe(972);for(let s=0;s<238;s++){let o=2.4*s,a=1.478*Math.sqrt(r()),l=.92*Math.max(0,1-a*.797),f=.064+(.13+.22*l)*r(),c=Math.cos(o)*a,u=Math.sin(o)*a*.849,h=new $n(1,0),d=h.attributes.position;for(let p=0;p<d.count;p++){let m=.947+.23*Math.sin(d.getX(p)*7+d.getZ(p)*17+s);d.setXYZ(p,d.getX(p)*m,d.getY(p)*m,d.getZ(p)*m)}h.computeVertexNormals(),e(h,c,.052+l*r(),u,f,f*.83,f*.775,[f1,mo,11040326,6576208,9988151,8807751][s%6],[r()*3,r()*5,r()*3],10),s%7===1&&l>.05&&e(new Ol(1),c,l+.036,u,f*.751,f*1.077,f*.573,s%5?14193975:15446864,[r(),r(),r()],11)}for(let s=0;s<4;s++){let o=(s-1.5)*.619;t(o,.353,-.931,.608,.666,.121,s%2?c1:f1,11,[-.117,0,0]),t(o-.29,.402,-.855,.054,.784,.062,mo,13,[-.117,0,0])}for(let s of[-1,1]){t(s*1.216,.219,-.44,.073,.396,1.057,mo,13),i([1.206*s,.67,-.927],[1.206*s,0,.087],.036,c1);for(let o=0;o<4;o++)t(s*1.196,.372,-.795+o*.21,.093,.086,.08,o%2?13934156:3485478,11)}}function n3(n,t){let{rod:e}=n,i=oe(368+t),r=[0,0,0];for(let s=0;s<6;s++){let o=[r[0]+i()*.163-.056,r[1]+.33+i()*.187,r[2]+i()*.104-.061];if(e(r,o,.121-s*.017,s%2?mo:3945774,.104-s*.017,13,8),s>0)for(let a=0;a<(s<4?3:2);a++){let l=s*2.1+a*2.72+i(),f=.614*i()+.297,c=[r[0]+Math.cos(l)*f,r[1]+.172+i()*.538,r[2]+Math.sin(l)*f];if(e(r,c,.054-s*.006,mo,.013,13,6),!(i()<.31))for(let u of[-1,1]){let h=[c[0]+.233*Math.cos(l+u),c[1]+.17+i()*.32,c[2]+.226*Math.sin(l+u)];e(c,h,.021,mo,.005,13,5),e(h,[h[0]+u*.17,h[1]+i()*.16,h[2]+.134],.008,3616554,.003,13,4)}}r=o}}function i3(n,t){let{box:e,put:i}=n,r=oe(876+t);for(let s=0;s<55;s++){let o=r()*6.28,a=r()*.817+.083,l=.031+r()*.16*(1.43-a),f=Math.cos(o)*a,c=Math.sin(o)*a*.617;s%4===0?e(f,.553*l,c,l*1.662,l*.761,l,c1,12,[r()*.52,o,.305]):i(new $n(1,0),f,l*.468,c,l,l*(.154+r()*.563),l*.567,[mo,7695191,f1,9406843][s%4],[r()*.516,o,r()*.127],10)}}function r3(n){let{put:t,rod:e,box:i}=n;for(let r of[-1,1]){let s=new Le(1,1,40,17),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)+.5,f=.5-o.getY(a),c=Math.abs(Math.sin(l*3*Math.PI)),u=.032*Math.sin(f*11+l*17)+.015*Math.sin(f*28-l*29);o.setXYZ(a,-.525+(l-.5)*1.357,1.713-f*(.518+.119*c+.031*Math.sin(7*l)),.76+.315*Math.min(1,f*4)+c*(.071+u)+u*.518)}s.computeVertexNormals(),t(s,r>0?-.177:-1.227,0,0,1,1,1,6379594,[0,r>0?0:Math.PI,0],7);for(let a=0;a<=3;a++){let l=(a/3-.5)*1.357-.525,f=c=>r>0?c-.177:-1.227-c;e([f(l),1.717,r*.746],[f(l),1.581,r*1.097],.023,5327154,.023,7),e([f(l),1.581,r*1.097],[f(l),1.074,r*1.109],.021,3749417,.022,7),i(f(l),1.129,r*1.118,.055,.083,.021,mo,13)}}}function s3({pad:n,box:t,rod:e,tube:i,led:r}){let h=[-1,1];n(1.487,1.102,0,.716,.823,1.49,6512452,0),t(1.78,1.41,0,.052,.438,1.427,3685438,1,[0,0,.286]),n(1.168,1.59,0,1.32,.105,1.618,6512452,0),t(1.772,1.61,0,.188,.087,1.625,11707781,0),t(1.845,.968,0,.074,.417,1.586,6512452,0),t(1.903,.921,0,.061,.354,.836,2171426,1),n(1.895,.591,0,.287,.21,1.942,3685438,1);for(let d=0;d<7;d++)t(1.943,.767+d*.048,0,.031,.021,.806,8487814,1);for(let d of h){t(1.866,1.371,.364*d,.061,.405,.646,3685438,13,[0,0,.308]),t(1.886,1.371,.364*d,.047,.356,.598,3491413,-1,[0,0,.308]),e([1.969,1.218,.107*d],[1.952,1.259,.497*d],.008,3685438),e([1.962,1.231,.087*d],[1.951,1.239,.414*d],.012,2171426),t(1.901,.673,.313*d,.059,.119,.208,8487814,13),t(1.871,1.475,.364*d,.026,.081,.586,5858934,-1,[0,0,.308]),e([1.934,1.19,.08*d],[1.874,1.296,.384*d],.011,2171426),e([1.89,1.301,.209*d],[1.854,1.34,.567*d],.011,2171426);for(let p=0;p<3;p++)t(1.921,.704+d*.004,.564*d+d*p*.116,.043,.106,.094,14126113,0,[.38,0,0]),t(1.55,1.095+d*.001,d*(.813+p*.079),.632,.036,.069,6512452,0),t(1.327,1.064,.756*d,.088,.094,.026,14126113,0,[0,0,-.49]);t(1.913,.972,d*.606,.1,.231,.317,3685438,1);for(let p=0;p<2;p++){let m=d*(.54+p*.135);e([1.94,.973,m],[1.979,.973,m],.069,11707781,.067,1,12),e([1.981,.973,m],[1.992,.973,m],.055,16772543,.051,-2,12),e([2.01,.584,m],[2.01,1.121,m],.021,3685438,.021,1)}e([2.008,1.12,.752*d],[1.964,1.13,.394*d],.027,8487814,.029,1),n(1.841,.564,d*.531,.357,.161,.081,11707781,1),t(1.061,1.332,d*.75,1.02,.328,.044,3491413),t(1.521,1.338,d*.774,.053,.398,.05,11707781,0,[0,0,.25]),t(1.131,1.361,d*.775,.05,.368,.032,6512452,0),t(.826,1.13,d*.783,.483,.591,.026,6512452,0),t(.822,1.303,d*.802,.359,.2,.028,3491413),t(.696,1.108,d*.816,.137,.03,.039,8487814),e([.603,1.51,.809*d],[.602,.908,.807*d],.017,11707781,.019,1);for(let p of[.672,1.601])t(p,1.645,.662*d,.089,.083,.085,14126113);for(let p=0;p<3;p++){let m=(.208+p*.177)*d;t(1.44,1.708,m,.193,.136,.156,3685438,1),r(1.549,1.714,m,.032,.089,.111,13022618)}t(-.738,1.411,d*.835,2.085,.542,.05,6512452,0);for(let p=0;p<4;p++){let m=-1.501+p*.49;n(m,1.315,.891*d,.458,.55,.158,3685438,1),t(m,1.335,.975*d,.411,.473,.032,6512452,0);for(let x=0;x<5;x++)t(m,1.246+x*.059,.996*d,.309,.023,.017,3685438,1);t(m,1.16,.991*d,.368,.069,.03,p===2||p===3?14126113:8487814,0);for(let x of h)e([m+x*.171,1.538,.988*d],[m+x*.171,1.538,1.004*d],.015,11707781,.014,1,7)}i(.401,1.54,d*.827,.094,1.053,8487814,.091,18,1),i(.401,1.938,d*.827,.105,.216,3685438,.102,18,1),i(.401,2.061,d*.827,.084,.022,2171426);for(let p=0;p<4;p++)i(.401,1.322+p*.129,d*.827,.105,.029,11707781,.105,14,0);n(-1.171,1.894,d*.67,.379,.419,.285,3685438,1);for(let p=0;p<3;p++){let m=-1.419+p*.28;i(m,2.08,.689*d,.061,.432,8487814,.056,12,1),i(m,2.448,.689*d,.024,.745+p*.272,3685438,.013),r(m,2.826+p*.136,.689*d,.047,.057,.044,16728088)}}i(.873,1.667,0,.321,.068,3685438,.298,16,1),i(.873,1.71,0,.273,.036,6512452,.265,16,0);for(let d of h)t(.881,1.737,d*.156,.256,.023,.066,11707781,0)}function o3({box:n,tube:t,rod:e},i){n(0,0,.224*i,.171,.121,.473,4277320,13),n(0,0,.486*i,.118,.099,.317,12025897,0),t(0,-.164,.624*i,.098,.55,5330008,.104,16,0),t(0,-.468,.624*i,.064,.242,10790051,.061,12,1),n(0,-.603,.624*i,.331,.061,.31,4737098,1);for(let r of[-1,1])e([r*.05,0,.109*i],[r*.05,-.158,.525*i],.023,10849124)}function R0(n,t,e){let i=[],r=[],s=[],o=[];for(let f=0;f<n;f++)for(let c=0;c<=t;c++){let u=c/t,h=f/(n-1),d=Math.PI*(2*u-1),[p,m,x,g=1,y=g,v=g]=e(f,d,Math.cos(d),Math.sin(d));i.push(p,m,x),s.push(g,y,v),r.push(u,h);let M=f*(t+1)+c;c<t&&f<n-1&&o.push(M,M+t+1,M+1,M+1,M+t+1,M+t+2)}let a=new We;a.setIndex(o);for(let[f,c,u]of[["position",i,3],["uv",r,2],["color",s,3]])a.setAttribute(f,new Yt(c,u));a.computeVertexNormals();let l=a.attributes.normal;for(let f=0;f<n;f++){let c=f*(t+1),u=new N().fromBufferAttribute(l,c).add(new N().fromBufferAttribute(l,c+t)).normalize();for(let h of[c,c+t])l.setXYZ(h,u.x,u.y,u.z)}return a}var nn=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),Mh=(n,t)=>Math.sign(n)*Math.pow(Math.abs(n),t);function sa(n,t,e,i,r,s=1,o=!1){let a=R0(t.length,e,(l,f,c,u)=>{let[h,d,p,m,x,g=1]=t[l],y=Math.sin(f*7+h*18)+Math.sin(f*4-h*47)*.63+.53*Math.sin(f*13+h*32),v=1+.032*s*y,M=s*.009*Math.sin(f*3+h*21),T=o&&l<=1?Math.abs(Math.cos(7*f+.38))**9*(l?.036:.081):0;return[d+m*v*Mh(c,.86),h+M+T,p+x*v*Mh(u,.86),g*(.95+.071*y*s)]});n(a,0,0,0,1,1,1,i,void 0,r)}function l3({put:n,rod:t,box:e},i){let{head:r,r:s,c:o,k:a,z:l,lab:f,giant:c,mask:u}=i,h=l&&!u&&!c,d=c?3:u?7:l?6:f?5:4,p=[[.546,.016,0,.14,.163,.43],[.582,.018,0,.173,.206,.95],[.623,.018,0,.17,.203,.87],[.656,.021,0,.165,.207,.67],[.677,.025,0,.182,.217,1],[.704,.026,0,.166,.2,.54],[.722,.029,0,.186,.206,.98],[.755,r*.23,0,.166,.194,.81],[.816,r*.31,0,.162,.19,.86],[.916,r*.44,0,.185,.218,1],[.95,r*.48,0,.19,.239,1],[.998,r*.54,0,.171,.264,.97],[1.037,r*.572,0,.146,.247,.85],[1.065,r*.61,0,.126,.195,.93],[1.08,r*.6,0,.095,.126,.63],[1.104,r*.6,0,.077,.074,.43]];for(let m of p)m[3]*=s,m[4]*=s;if(sa(n,p,32,o,d,1,h),!(!f&&!l)&&!c){for(let m of[-1,1])if(t([r*.6,1.095,m*.096],[r*.4+.125,1.036,m*.123],.033,o,.049,d,11),t([r*.4+.125,1.036,m*.123],[.245,.951,.046*m],.048,o,.009,d,9),a==="runner")for(let x=0;x<3;x++){let g=.012+.044*x;t([g,1.092,m*.112],[g-.017,1.045,m*.254],.011,13680285,.011,6)}if(l&&!u){for(let m=0;m<5;m++){let x=.753+m*.05,g=.216+m*.013;t([g,x,.004],[g+.009,x+.051,.004],.009,3484710,.008),e(g+.013,x,.016,.009,.011,.011,12037796)}if(a!=="runner"&&a!=="howl")for(let m of[-1,1])e(.228,.89,.112*m,.023,.115,.096,o,6,[0,.38*m,.09*m]),e(.243,.923,.115*m,.027,.034,.102,o,6,[0,.38*m,.09*m])}}}function c3({put:n,box:t,rod:e},i,r){let{c:s,r:o,z:a,lab:l,mask:f,k:c}=i,u=a?c==="howl"?8155003:c==="runner"?9642018:f?s:4868935:!l&&c==="at"?5131070:s,h=a?f?7:6:l?5:4,d=[[-.475,-.028,.036,.053,.06,.47],[-.424,-.031,.04,.066,.071,.54],[-.38,-.019,.031,.082,.077,.83],[-.355,-.007,.026,.089,.088,1],[-.341,.005,.025,.082,.081,.6],[-.323,.016,.019,.092,.09,.86],[-.294,.043,.025,.083,.086,.82],[-.262,.065,.025,.093,.084,.63],[-.228,.069,.022,.094,.091,.86],[-.199,.056,.018,.101,.098,.69],[-.164,.047,.014,.105,.097,.94],[-.123,.031,.007,.112,.101,1],[-.07,.027,.005,.113,.105,1],[-.006,.01,0,.113,.106,.74],[.072,0,0,.091,.087,.58]];for(let m of d)m[2]*=r,m[3]*=o**.55,m[4]*=o**.58;sa(n,d,20,u,h,1.26);let p=[[-.579,.023,.042,.139,.081,.52],[-.55,.023,.043,.14,.083,.89],[-.536,.028,.044,.134,.079,.98],[-.522,.032,.044,.127,.074,1],[-.505,.029,.043,.124,.073,1],[-.477,-.008,.042,.097,.072,.91],[-.448,-.024,.041,.076,.069,.94],[-.407,-.028,.04,.082,.074,.85],[-.39,-.024,.041,.084,.077,1],[-.384,-.025,.041,.067,.072,.67]];for(let m of p)m[2]*=r,m[3]*=o**.5,m[4]*=o**.59;c==="runner"&&Gx({box:t,rod:e},r),sa(n,p,18,c==="runner"?2498852:3683117,7,.24);for(let m=0;m<5;m++){let x=-.488+m*.018,g=.082-m*.006;e([g,x,.012*r],[g-.004,x+.006,.067*r],.005,7890515)}if(!a&&!l){let m=new yi(.5,18,12);for(let x of[0,1])n(m.clone(),.145+.013*x,-.244,r*.023,.076,.138-.037*x,.147-.042*x,x?5262915:3093041,void 0,x?7:13);for(let x of[-.302,-.193])n(new xi(.091,.091,.024,18),.055,x,.024*r,1,1,1,4934464,void 0,7);n(new yi(.5,14,10),.026,-.116,r*.101,.168,.161,.084,s,void 0,7),t(.026,-.091,.143*r,.132,.033,.019,6512202,7);for(let x=0;x<7;x++)t(-.082+.036*x,-.567,.042*r,.021,.029,.121,1644822,7)}else a||(t(.153,-.241,r*.024,.053,.132,.14,3553581,7,[.12*r,0,.04]),t(.175,-.238,r*.023,.032,.087,.09,s,0),t(.044,-.108,r*.111,.143,.132,.052,s,h),t(.043,-.067,r*.147,.146,.05,.026,s,h))}function a3({put:n},t,e,i,r,s,o,a){let l=new N(...t),f=new N(...e).sub(l),c=f.length(),u=R0(i.length,16,(d,p,m,x)=>{let g=i[d]*r*(1+.053*Math.sin(p*6+d*1.34));return[g*m,c*d/(i.length-1),g*x,.81+.18*Math.cos(p*3+d*.8)]}),h=new pi().setFromUnitVectors(new N(0,1,0),f.normalize());u.applyQuaternion(h),a&&jx(n,u,h,t,a.j,a.at),n(u,...t,1,1,1,s,void 0,o)}function f3(n,t,e,i,r){let{c:s,z:o,giant:a,fat:l,mask:f,skin:c,r:u,lab:h,k:d}=t,{ball:p,rod:m,box:x}=n,g=a?3:o?f?7:6:h?5:4;a3(n,[-.022,.09,-.01*e],i,!o&&!h?[.035,.073,.095,.108,.105,.098,.097,.084,.09,.074,.083]:[.03,.079,.114,.119,.11,.099,.112,.091,.1,.074,.092],u,s,g,!o&&!h?{j:e,at:d==="at"}:null),p(...i,.16*u,.17*u,.167*u,s,g);let y=o&&!f&&!l&&d!=="runner"&&d!=="howl";if(d==="runner"&&Vx(n,e,i,r),a3(n,i,r,[.071,.083,.087,.081,.073,.062,.058,.052,.045],u,y?c:s,y?-1:g),d==="runner")for(let _ of[-.038,0,.038])m([.015+_,.051,e*.091],[.082+_,-.087,e*.135],.009,12036768,.012,6),m([.082+_,-.087,e*.135],[.157+_,-.232,e*.156],.012,12036768,.009,6);if(!o&&!h)return;let v=d==="runner"?4997188:o&&!f?c:3616293,[M,T,S]=r;if(p(M,T,S,.149*u,.119*u,.109*u,v,o?-1:7),d==="howl"&&(t3(n,e),e===1))return $x(n,r);if(!(!o||d==="brute")){if(d==="runner"){for(let _=0;_<4;_++){let b=(_-1.5)*.031,E=.102+.012*Math.cos(_*2),w=[M+.035,T+.006,S+e*b],A=[M+E,T+.025-_*.008,S+e*b*1.4],R=[M+E+.042,T-.012-_*.01,S+e*b*1.53];m(w,A,.018,v,.016),m(A,R,.016,5326414,.012),m(R,[R[0]-.007,R[1]-.046,R[2]],.011,2170139,.002)}m([M,T-.018,S-e*.026],[M+.046,T-.069,S-e*.074],.022,v,.014);return}for(let _=-1;_<3;_++){let b=M+.039*u,E=T+(.013-_*.004)*u,w=S+e*(_-.5)*.027*u,A=.104*u*(1-.089*Math.abs(_));m([b,E,w],[b+A*.64,E-.023,w+e*(_-.42)*.006],.016*u,v,.014*u),m([b+A*.64,E-.023,w+e*(_-.42)*.006],[b+A*.88,E-.066*u,w+e*(_-.42)*.009],.014*u,v,.008*u)}m([M,T-.019,S-e*.037],[M+.049,T-.064,S-e*.061],.019*u,v,.013*u)}}function bh(n,t){let{put:e,ball:i,rod:r,box:s}=n,{head:o,z:a,k:l,skin:f,variant:c,giant:u,mask:h}=t,d=9273712,p=a&&!u;(a||t.lab)&&r([o*.53,1.007,0],[o-.009,1.206,0],.093,f,.069,-1,14);let m=[[1.074,.063,.047,.023],[1.083,.037,.084,.051],[1.099,.021,.104,.073],[1.115,.009,.108,.082],[1.134,.003,.101,.089],[1.15,.001,.107,.092],[1.166,0,.107,.102],[1.176,-.001,.109,.11],[1.19,0,.111,.115],[1.201,-.002,.11,.112],[1.212,-.003,.108,.11],[1.224,-.004,.109,.111],[1.238,-.006,.119,.117],[1.253,-.009,.121,.119],[1.279,-.012,.119,.119],[1.308,-.014,.104,.106],[1.327,-.014,.082,.086],[1.342,-.012,.051,.051],[1.348,-.012,.001,.001]],x=!a&&!t.lab,g=l==="at";if(x){for(let[_,b]of[.039,.065,.085,.093,.096,.099].entries())m[_][3]=g?b*.961:b;for(let _=m.length-2;_>=0;_--)m[_][0]>1.26||m.splice(_+1,0,m[_].map((b,E)=>(b+m[_+1][E])/2))}let y=R0(m.length,x?56:36,(_,b,E,w)=>{let[A,R,C,L]=m[_],U=w*L,O=Math.abs(U),F=Math.max(0,E),W=nn(O,.047,.03)*nn(A,1.214,.02)*F,G=nn(O,.071,.031)*nn(A,1.179,.021)*F,j=nn(U,0,.019)*nn(A,1.188,.043)*F,Z=nn(A,1.16,.021)*nn(O,.073,.024)*F,it=nn(A,1.122,.022)*F*nn(U,0,.052);if(x){let at=nn(U,0,.018)*nn(A,1.197,.04),dt=nn(U,0,.021)*nn(A,1.17,.014),yt=nn(O,.021,.011)*nn(A,1.16,.009),pt=nn(U,0,.037)*(nn(A,1.128,.008)+.91*nn(A,1.112,.007)),Vt=1-rr.smoothstep(A,1.079,1.161),Oe=nn(A,1.236,.011)*nn(O,.043,.034),jt=R+Mh(E,.75)*C+.011*G-.012*W+F*((g?.016:.018)*at+(g?.019:.023)*dt+.009*yt+.006*pt+.005*Oe+.012*nn(U,0,.046)*nn(A,1.143,.014)+.003*nn(A,1.097,.014));return[o+jt-(g?.014:.008)*Vt*F,A+.015*Vt*(1-F),U*(g?.997:1.085)]}let wt=(.9-.77*W-.28*Z+.16*G-.58*it)*(.97+.12*Math.sin(b*5+A*41)),Y=a?nn(U,-.063,.016)*F+.41*Math.max(0,Math.sin(b*18+A*87)*Math.cos(b*3-A*51)):.05;return[o+R+Mh(E,.82)*C-.024*W+.013*G+.039*j-(p?.023:.007)*Z,A+.005*w,U,wt,wt*(1-.63*Y),wt*(1-.48*Y)]});if(!a&&!t.lab){Wx(y),e(y,0,0,0,1,1,1,16777215,void 0,l==="at"?9:8);return}e(y,0,0,0,1,1,1,f);for(let _ of[-1,1])i(o-.007,1.187,_*.113,.043,.069,.034,f),i(o-.004,1.185,_*.128,.028,.041,.012,5584687),r([o+.118,1.232,.012*_],[o+.082,1.247,.088*_],.014,a?4206893:4797738,.006),i(o+.09,1.214,.049*_,.043,.034,.061,2366748),i(o+.111,1.214,.043*_,.013,.013,.028,a?16101206:9280663,a?-2:-1),r([o+.111,1.191,.016*_],[o+.137,1.171,.019*_],.012,f,.009),r([o+.13,1.169,_*.024],[o+.093,1.131,_*.062],.006,a?7223596:8278079,.004);if(a&&!h&&l!=="runner"){i(o+.117,1.125,0,.04,.063,.11,3345682);for(let _=-3;_<=3;_++){let b=_*.013;s(o+.135-.002*Math.abs(_),1.146-.002*Math.abs(_),b,.008,.012,.011,12430986),s(o+.128-.001*Math.abs(_),1.107+.002*Math.abs(_),b,.008,.008,.01,11838089)}for(let _ of[-1,1])r([o+.126,1.131,.038*_],[o+.111,1.079,_*.045],.009,6825250,.003)}if(!a||h||u)return;let v=oe(518+c*321),M=l==="howl"?6706263:l==="runner"?2365975:c===3?4731179:3090727;if(c===1)return;let T=l==="howl"?.35:l==="runner"?.103:.108,S=R0(10,32,(_,b,E,w)=>{let A=(1-_/9)*(1.82-.61*E+.12*Math.sin(b*9)),R=Math.sin(A),C=.69+.21*Math.sin(b*17+_*.24);return[o-.026+.142*E*R,1.223+.151*Math.cos(A),.134*w*R,C]});if(e(S,0,0,0,1,1,1,M,void 0,7),l!=="howl")for(let _=0;_<39;_++){let b=_*2*Math.PI/39,E=Math.cos(b),w=Math.sin(b),A=T*(.57+v()*.63)*(E>.71?.34:1),R=[o-.026+E*.102,1.307+v()*.04,w*.087],C=[o-.03+E*(.142+v()*.018),1.265+.037*E+v()*.021,w*.135],L=[C[0]-.06+v()*.059,C[1]-A,C[2]+w*.026+v()*.056-.031];r(R,C,.012,M,.016,7,7),r(C,L,.016,M,.001,7,6)}}function u3({put:n},t){let e=[[1.01,.051,.107,.095],[1.04,.048,.094,.086],[1.062,.044,.082,.078],[1.085,.044,.075,.071],[1.102,.046,.073,.067],[1.117,.05,.075,.066],[1.138,.057,.075,.064],[1.163,.063,.071,.062],[1.184,.066,.052,.047]],i=R0(e.length,30,(r,s,o,a)=>{let[l,f,c,u]=e[r],h=r/(e.length-1);return[f+o*c,l+.009*o,a*u,.44+.2*Math.cos(h*Math.PI)+.064*Math.cos(s*4+h)]});n(i,0,0,0,1,1,1,t.skin)}function u1({put:n,box:t,pad:e,rod:i,ball:r,led:s},o){let{head:a,k:l,lab:f,c}=o,u=3356470,h=1974048,d=8488062;if(!f){let p=[[1.258,a-.021,0,.169,.148,.46],[1.27,a-.018,0,.177,.156,.9],[1.279,a-.023,0,.172,.158,.97],[1.31,a-.026,0,.163,.147,1],[1.349,a-.035,0,.142,.129,1.07],[1.375,a-.037,0,.113,.101,1.1],[1.391,a-.038,0,.071,.075,1],[1.401,a-.036,0,.001,.001,.88]],m=R0(p.length,40,(x,g,y,v)=>{let[M,T,,S,_,b]=p[x],E=Math.max(-y,0),w=Math.max(0,1-x/5);return[T+S*y+.014*w*E,M-.072*E*w,v*_,b]});for(let x of[4,35]){let g=new Le(1,1,1,2);for(let y=0;y<=2;y++)for(let v=0;v<2;v++){let M=(4+y)*41+x+v,T=new N().fromBufferAttribute(m.attributes.position,M);T.addScaledVector(new N().fromBufferAttribute(m.attributes.normal,M),85e-5),g.attributes.position.setXYZ(y*2+v,T.x,T.y,T.z)}g.computeVertexNormals(),n(g,0,0,0,1,1,1,l==="at"?10503225:12040361,void 0,7)}n(m,0,0,0,1,1,1,l==="at"?7761766:4738628,void 0,4);return}for(let p of[-1,1]){for(let m=0;m<4;m++){let x=.239-Math.abs(m-1.5)*.007,g=.861+m*.048;t(x,g,p*.086,.032,.024,.146,c,f?2:4);for(let y=0;y<3;y++)t(x+.017,g,p*(.032+y*.047),.006,.026,.009,u,7)}e(.244,.794,.13*p,.115,.132,.111,c,f?2:4),t(.304,.798,.134*p,.013,.088,.065,h,1),t(.312,.81,.134*p,.011,.034,.039,d,1),i([-.122,1.076,.139*p],[.112,1.073,.18*p],.037,h,.032,7,12)}l==="inf"&&(t(.251,1.031,0,.022,.059,.099,u,1),s(.266,1.032,0,.008,.017,.068,f?5430783:16756022))}function h3(n,t){let{k:e}=t,{box:i,pad:r,rod:s,put:o}=n,a=e==="brute"?4736062:9126703;if(e==="brute"){let l=t.head,f=10261377,c=6576470;sa(o,[[1.235,l-.008,0,.195,.168,.47],[1.246,l-.008,0,.202,.171,1.35],[1.257,l-.009,0,.191,.165,.93],[1.34,l-.022,0,.17,.157],[1.352,l-.022,0,.166,.155,1.4],[1.36,l-.024,0,.159,.15,.71],[1.404,l-.028,0,.105,.11],[1.424,l-.027,0,.045,.051],[1.425,l-.027,0,.001,.001]],32,c,0,.105);for(let u=0;u<4;u++){let h=u*.097;sa(o,[[.664+h,.078,0,.312,.332,.28],[.692+h,.078,0,.325,.334,1.41],[.703+h,.078,0,.322,.341],[.772+h,.071,0,.31,.331,.95],[.793+h,.061,0,.281,.32,.31]],22,c,0,.24)}for(let u of[-1,1]){r(l-.031,1.2,u*.143,.191,.204,.062,c,0);for(let h=0;h<4;h++)s([l-.07+.061*h,1.265,u*.148],[l-.07+.061*h,1.265,u*.167],.012,f,.011,1,9);for(let h=0;h<3;h++){let d=(.397-.032*h)*u,p=1+h*.077;sa(o,[[p-.044,.074,d,.211,.186,.27],[p-.023,.074,d,.225,.195,1.55],[p-.011,.074,d,.221,.192],[p+.052,.057,d,.196,.169],[p+.087,.057,d,.124,.116],[p+.092,.057,d,.001,.001]],20,c,0,.17);for(let m=-1;m<=1;m++)s([.229,p+.012,d+.094*m],[.292-.025*Math.abs(m),p+.012,d+.094*m],.014,f,.014,1,8)}s([.091,1.101,u*.275],[.418,.744,.113*u],.036,3157803,.048,7)}for(let u=0;u<6;u++)i(.412,.855-u*.024,0,.091,.022,.081,9205858,1,[0,0,.3])}if(e==="bomb")for(let l=0;l<3;l++){let f=l*.089;sa(o,[[.708+f,.137,0,.27,.324],[.744+f,.137,0,.275,.339]],20,l===1?11768376:3681577,7,.136)}}function d3(n,{rod:t,box:e,tube:i,ball:r,led:s,ring:o}){let c=[-1,1];if(n==="2choir"){for(let u=0;u<8;u++){let h=.47+u*.34,d=-.73+.042*u,p=1.15-Math.abs(u-3)*.12;r(0,h,d,.52,.42,.52,15785905,-1),t([0,h,d],[0,h+.21,d-.54],.16,15785905,.015,-1);for(let m of c){let x=[m*p,h+.17,-.08],g=[m*p*.81,h+.12,.58];t([0,h,d],x,.15,15785905,.112,-1),t(x,g,.112,15785905,.088,-1),t(g,[m*p*.4,h-.13,.83],.088,15785905,.009,-1)}}for(let u of[-1,0,1]){let h=u?2.65:3.21,d=u*.85;t([0,.2,0],[d,h,0],.27,7546427,.15,3),i(d,h+.29,0,.14,.62,15785905,.44,12,-1),i(d,h+.61,0,.36,.04,2105642,.36,12),o(d,h+.64,0,.25,.038,16741697,void 0,!0)}}if(n==="2thorn")for(let u=0;u<5;u++){let h=u*Math.PI*.4,d=Math.cos(h),p=Math.sin(h),m=.91+u%2*.22;r(d*.72,m,p*.72,.84,1.42,.84,7377172,3),r(d*.82,m+.16,p*.82,.69,1.14,.69,11132710),r(d*.96,m+.44,p*.96,.21,.31,.21,15138682,-2);let x=[d*.69,2.16+u%3*.28,p*.69];t([d*.84,m+.59,p*.84],x,.108,5138452,.194,-1),t(x,[x[0]*1.07,x[1]+.085,x[2]*1.07],.132,13238065,.14,-2)}if(n==="2forge")for(let u of c)for(let h=0;h<3;h++){let d=u*(1.08+h*.12),p=(h-1)*.79;r(d,.72,p,.87,1.36,.87,11021893,3),r(d,.95,p,.69,1.04,.69,14766938),t([d,.34,p],[d*1.08,1.04,p+.34],.132,4855079,.04,3)}if(n==="1air"||n==="0plant"){let u=n==="1air",h=u?14479097:14126118;for(let d of c){e(d*1.28,1.29,-.9,.18,2.58,.26,h,1),e(d*.57,.13,1.28,.12,.16,1.22,2105642);for(let p=0;p<4;p++)s(d*.57,.222,.96+p*.28,.1,.022,.13,u?5565439:16758855);t([d*1.28,1.82,-.9],[d*.75,2.56,-.9],.06,2105642)}e(0,2.62,-.9,2.95,.22,.36,h,1),e(.47,2.5,-.9,.52,.28,.48,2105642),t([.47,2.44,-.9],[.47,1.84,-.9],.041,h),o(.47,1.78,-.9,.11,.032,h,[0,0,0])}if(n==="0camp"||n==="1camp"){let h=n==="0camp"?16755757:5565439;t([-1.11,.12,.45],[-1.11,2.65,.45],.053,2105642,.03),e(-1.11+.42,2.32,.45,.85,.56,.045,2105642);for(let d of[.417,.484])for(let p of[.24,.43,.62])s(-1.11+p,2.32,d,.09,.35,.024,h)}if(n==="0grid"||n==="1grid"){let u=n==="0grid"?16764240:5565439;for(let h of c){let d=h*1.01;t([d,.15,-.74],[d,2.51,-.74],.177,2105642,.071,1);for(let p=0;p<5;p++)i(d,1.67+p*.18,-.74,.185,.077,u,.18,12);r(d,2.6,-.74,.18,.21,.18,u,-2)}}}var fi=[-1,1];function bw({box:n,rod:t}){for(let e of fi){n(0,.07,e*.134,.51,.11,.044,3750713,1);for(let i of fi)t([i*.176,.056,e*.111],[i*.176,.056,e*.177],.048,7433825,.048,1,12);n(e*.194,.133,0,.043,.127,.311,15328219,24),t([-.222,.174,e*.078],[.225,.174,e*.078],.065,2237731,.065,1,12)}for(let e=0;e<9;e++)t([-.139+e*.033,.174,.078],[-.12+e*.033,.174,.078],.069,7433825,.069,1,12);n(.064,.134,.216,.326,.159,.114,6315087,13)}function Sw({rod:n}){for(let t of fi)for(let e of fi)n([t*.127,0,e*.076],[t*.061,-1,e*.014],.009,2237731,.009,1,6)}function ww({box:n,rod:t}){for(let i of fi)t([0,-.028,0],[0,-.028,i*.049],.081,3750713,.081,1,14),n(0,-.029,i*.05,.137,.135,.021,11765832,11),t([0,-.028,i*.059],[0,-.028,i*.072],.029,2237731,.025,1,8);let e=[[0,-.08],[0,-.151],[-.045,-.195],[-.032,-.242],[.011,-.252],[.044,-.22],[.045,-.197]];for(let i=1;i<e.length;i++)t([...e[i-1],0],[...e[i],0],.018,3750713,i===6?.006:.018,1,9)}function Tw({rod:n}){for(let t of fi)for(let e of fi)n([0,-.242,0],[t*.223,-.544,e*.318],.011,7433825,.013,1,7)}function p3(n){let{box:t,rod:e,tube:i,led:r,group:s,forge:o,mount:a}=n;t(0,.065,0,3.55,.13,3.22,11512221,25);for(let l=-1;l<=1;l++)for(let f of fi)t(l*1.168,.153,f*.79,1.154,.054,1.562,15328219,25);t(0,.184,.083,.642,.023,2.421,2237731,13);for(let l=0;l<22;l++)t(0,.201,-1.087+l*.111,.571,.023,.032,3750713,1);for(let l of fi){t(l*.515,.2,.04,.204,.038,2.989,3750713,1),t(l*.516,.224,.04,.057,.021,2.99,9671048,1),t(l*.94,.19,.082,.039,.017,2.998,11765832,11);for(let f=0;f<8;f++)t(l*.825,.189,1.472-f*.182,.133,.013,.063,11765832,11,[0,.423*l,0])}t(0,1.327,-1.54,3.414,2.34,.109,9671310,22),t(0,2.591,-1.487,3.395,.592,.072,15328219,23);for(let l of fi){t(l*.798,1.475,-1.474,1.566,.927,.047,2700347,1);for(let f=0;f<8;f++){let c=l*(.117+f*.192);for(let u=0;u<4;u++)t(c,1.134+u*.226,-1.44,.173,.199,.018,(f+u*13)%4?10056793:4341049,1)}}t(0,2.854,-.926,3.53,.089,1.32,9144704,1);for(let l=0;l<5;l++)t((l-2)*.693,2.91,-.928,.684,.049,1.328,l===1?11903366:11122353,23),t((l-2)*.693-.342,2.941,-.928,.022,.037,1.32,3750713,1);t(-.417,2.993,-.957,1.988,.142,.781,3750713,1);for(let l=0;l<9;l++){let f=-1.299+.22*l;for(let c of fi)t(f,3.119,-.96+c*.19,.204,.02,.403,l%4===0?5462875:7571593,1,[c*.335,0,0]);t(f-.108,3.118,-.962,.017,.028,.798,7433825,1)}t(-.42,3.193,-.96,2.011,.045,.058,3750713,1);for(let l of[-1.193,-.649]){i(1.091,3.036,l,.198,.22,3750713,.169,18,13),i(1.091,3.178,l,.133,.147,7433825,.123,18,13),i(1.091,3.278,l,.214,.09,8550502,.133,20,1);for(let f=0;f<6;f++){let c=f*Math.PI/3;t(1.091+.132*Math.cos(c),3.17,l+.132*Math.sin(c),.022,.124,.023,3750713)}}for(let l of fi){let f=1.558*l;for(let c=0;c<3;c++){let u=-1.04+c*.993;t(1.662*l,.659,u,.126,.984,.984,c===1?13157818:15328219,22),t(l*1.664,1.585,u,.069,.849,.98,3029309,1);for(let h=0;h<5;h++)for(let d=0;d<3;d++)t(l*1.706,1.316+d*.268,u-.385+h*.193,.022,.245,.17,(h+d+c)%5?5664887:3553849,1);t(l*1.668,2.257,u,.12,.49,.997,15328219,23),t(l*1.727,1.135,u,.094,.056,1,8747378,1),t(l*1.729,2.021,u,.074,.053,1.01,3750713,1),t(l*1.706,1.348,u-.49,.095,2.36,.061,4802371,1)}t(f,1.348,1.288,.377,2.384,.454,15328219,22),t(f,.337,1.287,.429,.378,.488,11775653,25),t(f,2.453,1.287,.477,.229,.535,14075822,25),t(l*1.52,2.535,0,.163,.11,3.068,3750713,1),t(l*1.52,2.602,0,.088,.04,3.073,7433825,1);for(let c of[-1.189,-.436,.538,1.288]){t(1.376*l,1.331,c,.083,2.31,.116,15328219,24);for(let u of fi)t(1.376*l,1.333,c+u*.066,.167,2.348,.022,15328219,24);e([1.373*l,2.027,c],[1.194*l,2.469,c],.039,7433825,.039,1),t(1.389*l,2.46,c,.486,.058,.25,3750713,1)}t(l*1.289,1.007,1.322,.092,1.696,.154,3750713,1),t(l*1.288,.719,1.399,.113,1.048,.035,11765832,11);for(let c=0;c<6;c++)t(l*1.29,.31+c*.167,1.424,.132,.068,.021,2237731,1,[0,0,-.422*l]);t(1.197*l,.624,-.561,.355,.055,1.616,3750713,13);for(let c=0;c<6;c++)t(l*1.199,.591-.071*c,.302+.092*c,.295,.042,.102,7433825,1),c%2===0&&t(l*1.04,.732-.072*c,.302+.092*c,.019,.337,.019,11765832);for(let c=0;c<5;c++)t(1.038*l,.79,.223-c*.391,.021,.347,.021,11765832);for(let c of[.838,.962])t(1.038*l,c,-.556,.019,.018,1.572,11765832),e([l*1.038,c,.211],[l*1.038,c-.419,.792],.011,11765832);for(let c of[-1.26,-.558,.147])t(l*1.115,.388,c,.06,.426,.05,3750713,1);for(let c of[-.602,.775]){let u=1.086*l;e([l*1.391,2.382,c],[u,2.382,c],.021,3750713),e([u,2.382,c],[u,2.201,c],.012,3750713),i(u,2.177,c,.106,.093,3750713,.043,12,1),r(u,2.123,c,.139,.033,.137,16770235)}for(let c of[.991,1.432]){i(l*1.132,.352,c,.095,.308,l>0?8536621:4741718,.095,14,1);for(let u of[.229,.36,.492])i(l*1.132,u,c,.102,.02,3750713,.102,14,1)}t(1.526*l,2.699,.164,.179,.147,.832,3750713,1);for(let c=0;c<4;c++)t(l*1.529,2.683,-.119+.186*c,.214,.079,.101,7433825,1)}t(-1.545,1.63,1.53,.405,.219,.041,16777215,17);for(let l of fi)t(1.555+.113*l,1.39,1.59,.021,2.455,.031,7433825,1),e([-1.76,.491,l*.751],[-1.76,2.575,l*.751],.041,3750713);for(let l=0;l<17;l++)t(1.555,.257+l*.138,1.59,.237,.021,.026,7433825,1);for(let l of[-.073,.387]){for(let f of[2.584,2.951])t(0,f,l,3.281,.079,.127,15328219,24),t(0,f+.047,l,3.326,.023,.169,14734785,24);for(let f=0;f<12;f++){let c=-1.49+f*.27;t(c,2.769,l,.053,.451,.061,15328219,24,[0,0,f%2?-.644:.644]),t(c-.135,f%2?2.584:2.951,l+.068,.114,.123,.02,15328219,24);for(let u of fi)t(c-.135+u*.034,f%2?2.58:2.947,l+.082,.018,.024,.015,3750713)}}for(let l=0;l<8;l++)t(l*.432-1.512,2.564,.159,.051,.051,.478,3750713,1);for(let[l,f]of[["car",bw],["line",Sw],["block",ww],["load",Tw]]){let c="bridge:"+l;a(s,c,o(c,f),.68,l==="car"?3.017:l==="line"?3.13:1.855,.157)}return s.getObjectByName("bridge:load").visible=!1,s.getObjectByName("bridge:line").scale.y=3.13-1.855,!0}var Dr=[-1,1],qi=6776673,Nr=6248522,yn=3224374,Aw=2369318;var m3=10371379,h1=9472638;var Sh=6579271,Th=13027516,d1=[[-.531,3.132,-.569],[.436,3.51,-.569]];function wh({rod:n},t,e,i){for(let r=1;r<t.length;r++)n(t[r-1],t[r],e,i,e,13,10)}function Ew({tube:n,box:t}){for(let e=0;e<9;e++){let i=2*Math.PI*e/9;t(Math.cos(i)*.143,0,Math.sin(i)*.143,.223,.038,.073,qi,13,[.32,-i,0,"YXZ"])}n(0,0,0,.063,.09,yn,.059,12,13)}function g3(n){let{box:t,tube:e,rod:i,ring:r,led:s,mount:o,forge:a,group:l}=n;t(0,.216,0,2.237,.224,2.113,h1,10),t(-.127,.747,.324,1.735,.875,1.061,10986392,11),t(-.127,.481,.344,1.779,.36,1.083,12366758,12),t(-.126,1.201,.323,1.789,.079,1.121,Nr,13);for(let f of Dr){let c=-.139+f*.421;t(c,1.298,.314,.751,.16,.848,8947841,11),e(c,1.409,.287,.333,.128,yn,.31,28,13),r(c,1.473,.287,.292,.021,qi),e(c,1.469,.287,.277,.015,1185559,.277,24),o(l,"rotor",a("exhaust-blades",Ew),c,1.501,.287);for(let u=0;u<3;u++)r(c,1.541,.287,.115+.074*u,.009,yn);for(let u=0;u<2;u++)t(c,1.548,.287,u?.568:.014,.013,u?.014:.568,yn);t(c,.953,.876,.731,.221,.041,2108464);for(let u=0;u<5;u++)t(c-.346+u*.172,.945,.902,.016,.275,.018,Nr),(u===0&&f<0||u===2)&&t(c-.262+u*.172,.956,.906,.136,.193,.012,9994339,13);t(c,.902,.905,.727,.018,.021,qi)}for(let[f,c,u]of d1){e(f,.894,u,.371,1.338,h1,.31,24,10),e(f,1.422,u,.326,.154,yn,.326,26,13);let h=(c-1.48)/6;for(let d=0;d<6;d++){let p=.256-d*.014;e(f,1.48+h*(d+.5),u,p,h+.002,d===5?8468013:d===3?m3:d===1?11445652:Th,p-.014,32,10),r(f,1.48+h*d,u,p,.012,Nr)}r(f,c,u,.173,.026,yn),e(f,c-.02,u,.176,.064,1513239,.16,28,13);for(let d of[1.734,c-.513]){e(f,d,u,.324,.048,Nr,.324,28,13),r(f,d+.157,u,.314,.012,yn);for(let p=0;p<10;p++){let m=p*Math.PI*.2;t(f+.314*Math.cos(m),d+.078,u+.314*Math.sin(m),.018,.163,.018,Nr)}}for(let d of Dr)i([f+d*.073,.417,u+.323],[f+d*.073,c+.057,u+.251],.012,yn);for(let d=0;d<22;d++){let p=d/21;t(f,.442+p*(c-.407),u+.328-p*.071,.167,.016,.022,qi)}wh(n,[[f,.923,u],[f,.96,.18],[f,1.299,.275]],.107,qi)}for(let f=0;f<3;f++){let c=f*.367-.316;t(.904,.657,c,.302,.649,.331,5529696,11);for(let u=0;u<4;u++)t(1.067,.649,c+(u-1.5)*.069,.072,.498,.032,yn,13);e(.904,1.087,c,.048,.285,3618605,.041,10,13);for(let u=0;u<4;u++)e(.904,1.033+u*.049,c,.077,.026,9864033,.059,10,11);wh(n,[[.905,1.239,c],[.904,1.367,c],[.773,1.401,c],[.62,1.282,.332]],.017,yn)}for(let f=0;f<2;f++)wh(n,[[1.039,.387,.901],[1.039,.688+f*.091,.901],[.968,.759+f*.091,.901],[.401,.759+f*.091,.901],[.401,.751,.757]],.033,f?11565640:Nr);return t(-.652,.583,.906,.427,.535,.041,yn,11),s(-.649,.85,.936,.223,.037,.043,16767900),t(.006,.53,.907,.615,.21,.014,Th,15),!0}function Rw(n,t,e,i,r){let{box:s,rod:o,led:a}=n,l=(r-i)/6;for(let f of Dr)for(let c of Dr){o([t+f*.166,i,e+.166*c],[t+f*.082,r,e+.082*c],.018,qi,.015,13);for(let u=0;u<6;u++){let h=.166-.014*u,d=i+u*l;o([t+f*h,d,e+c*h],[t+(c>0?1:-1)*f*(h-.014),d+l,e+(c>0?-1:1)*c*(h-.014)],.012,Nr,.012,13,5)}}for(let f=0;f<3;f++)s(t,r-.13-f*.17,e,.512,.037,.037,f===1?m3:qi,13);o([t,r-.4,e],[t,r+.443,e],.026,yn,.012),a(t,r+.461,e,.061,.068,.062,16737861)}function x3(n){let{box:t,tube:e,rod:i,ring:r,mount:s,group:o,dish:a,led:l}=n,f=tn(n);t(0,.226,0,3.51,.269,3.096,h1,10);for(let c of Dr){for(let u=0;u<5;u++){let h=u*.651-1.28;i([h,.476,c*1.118],[h,.476,c*1.391],.316,Aw,.315,13,18),i([h,.476,c*1.39],[h,.476,c*1.405],.148,Nr,.136,13,12)}for(let u of Dr){let h=1.477*u;i([h,.913,1.069*c],[h,.301,1.65*c],.082,Nr,.068,13,10),e(h,.22,1.648*c,.169,.178,yn,.152,12,13),t(h,.143,1.648*c,.426,.073,.427,qi,11),t(h,.876,1.294*c,.248,.239,.251,yn,11)}for(let u=0;u<6;u++)t(-1.362+u*.531,.874,c*1.322,.515,.49,.123,u%2?Sh:5592900,11,[.139*c,0,0])}t(0,.973,0,3.183,.957,2.587,Sh,11),t(.118,1.472,0,3.121,.112,2.413,yn,13);for(let c=0;c<11;c++)t(1.622,1.097,-.916+c*.171,.098,.598,.061,qi,13);t(1.619,.548,0,.126,.147,2.527,yn,13);for(let c of Dr)l(1.702,.765,c*.907,.08,.076,.292,16772553);f([[-1.224,1.47],[1.116,1.47],[1.27,2.193],[-1.344,2.193]],-.261,1.591,5726293,11);for(let c of Dr){t(-.037,1.966,-.259+c*.806,2.476,.361,.041,2306618,13);for(let u=0;u<9;u++)t(-1.211+u*.29,1.967,-.259+c*.842,.037,.419,.048,yn,13),(u===2||u===5)&&t(-1.062+u*.29,1.93,-.259+c*.833,.24,.218,.026,11183766,11);t(-.041,2.189,-.26+c*.937,2.749,.054,.223,Nr,11,[c*.209,0,0]),t(-.064+1.254*c,1.957,-.263,.042,.335,1.542,2569527,13,[0,0,-.19*c]);for(let u=0;u<5;u++)t(-.064+1.267*c,1.957,-.98+u*.359,.065,.41,.038,yn,13,[0,0,-.19*c])}t(-.044,2.244,-.266,2.723,.119,1.926,Sh,11),Rw(n,-1.108,-.859,2.262,3.557),s(o,"radar",a(),.129,2.309,-.23,1.124);for(let c of Dr){let u=c*.994;t(u,2.389,.218,.457,.211,.642,qi,11);for(let h=0;h<8;h++)t(u,2.502,-.039+.072*h,.372,.023,.039,yn,13)}t(.362,1.136,1.346,1.076,.944,.169,yn,11);for(let c=0;c<11;c++)t(.359,.762+c*.067,1.439,.844,.04,.026,Nr,13);t(.366,1.618,1.321,1.279,.078,.628,Sh,11,[-.197,0,0]),l(.359,1.517,1.492,.436,.042,.048,16767639),t(-.716,1.029,1.409,.842,.369,.028,Th,14);for(let c=0;c<5;c++)t(.361,.641-c*.109,1.516+c*.125,.924,.109,.141,qi,13);for(let c of Dr)i([.368+c*.493,.976,1.531],[.368+c*.493,.479,2.053],.022,yn);return!0}function y3(n){let{box:t,rod:e,tube:i}=n;for(let r of Dr){let s=r*1.304;i(s,.536,.327,.099,.837,qi,.102,16,13);for(let o=0;o<3;o++){let a=.407+o*.293;wh(n,[[r*.671,a,1.141],[s*.98,a,1.141],[s,a+.085,1.05],[s,a+.081,-.518],[r*.827,a+.081,-.518]],.045,o===1?8930862:qi)}t(r*.84,.646,1.239,.496,.217,.019,Th,16)}}var Ur=4540487,Cw=1711387,_3=6710348,v3=7694677,p1=9012346,m1=3685171,g1=[-1,1];function M3(n,t){if(n!=="camp"&&n!=="tower")return!1;let{put:e,box:i,rod:r,led:s,tube:o,forge:a,mount:l,group:f}=t,c=oe(141);function u(g,y,v,M){let T=new yi(.5,10,7),S=T.attributes.position,_=b=>Math.sign(b)*Math.pow(Math.abs(b)*2,.56)*.5;for(let b=0;b<S.count;b++)S.setXYZ(b,_(S.getX(b)),_(S.getY(b))+.035*Math.sin(S.getX(b)*9),_(S.getZ(b)));T.computeVertexNormals(),e(T,g,y,v,.402,.169,.259,c()<.7?v3:_3,[c()*.085,M+c()*.09,c()*.079],7)}function h(g,y,v){for(let M=0;M<7;M++)e(new $n(1,0),g+c()*.21-.1,y+c()*.07,v+c()*.21-.1,.062,.032+c()*.041,.087,[8420935,6783038,5465142,9538386][Math.floor(c()*4)],[c()*.41,c()*5,c()],0)}if(n==="tower"){o(0,.526,0,1.003,.851,p1,.873,36,10),o(0,1.119,0,.82,.421,Cw,.82,36,1),o(0,1.411,0,.967,.224,p1,.923,36,10),o(0,1.536,0,.804,.068,m1,.79,28,1);let g=a("coast:slit",({box:y,rod:v})=>{for(let M=2;M<=22;M++){let T=M*Math.PI/12;y(.823*Math.cos(T),0,.823*Math.sin(T),.101,.395,.222,M%4?m1:Ur,1,[0,-T,0])}for(let M of g1){y(.823,0,.139*M,.232,.248,.203,Ur,1);for(let[T,S,_]of[[.885,1.248,.084],[1.249,1.555,.051],[1.555,1.697,.07],[1.698,1.709,.047]])v([T,0,.139*M],[S,0,.139*M],_,T>1.69?921102:2698026,_,1,14)}});l(f,"turret",g,0,1.121,0);for(let y=0;y<4;y++){let v=[1.008,.977,.779,.748][y],M=y<2?16:12;for(let T=0;T<M;T++){let S=(T+y*.5)*Math.PI*2/M,_=v*Math.cos(S),b=v*Math.sin(S);(T!==2||y%2===0)&&u(_,[.254,.403,1.595,1.733][y],b,-S+1.571),y===2&&T%3!==0&&h(_,1.749,b)}}return r([-.436,1.503,-.24],[-.436,2.474,-.24],.024,Ur,.009),!0}let d=tn(t),p=(g,y)=>[g*Math.cos(y*Math.PI/32),.42+g*Math.sin(y*Math.PI/32)],m=g=>Array.from({length:33},(y,v)=>p(g,v)),x=g=>[...m(g),...m(g-.065).reverse()];d(x(1.142),-.143,2.316,5658949,0),d([[-1.08,.17],[1.08,.17],...m(1.08)],-1.235,.117,Ur,1),d([[-1.087,.17],[-.469,.17],[-.469,1.113],[.469,1.113],[.469,.17],[1.087,.17],...m(1.087)],.954,.104,_3,0);for(let g=0;g<20;g++)d(x(1.169),-1.238+.117*g,.037,g%5?7566179:Ur,1,.006);i(0,.18,-.037,2.36,.122,2.607,p1,10),i(0,.257,.248,.904,.039,1.986,Ur,1),i(0,.684,-.55,1.764,.902,.077,6570790,1),s(.286,.989,-.209,.083,.171,.084,16760436),i(0,.269,.208,.832,.018,1.144,7753775,1);for(let g of g1){i(g*1.105,.361,-.119,.126,.415,2.303,m1,1),i(g*.477,.667,1.04,.06,.934,.091,Ur,1),i(g*.687,.672,1.16,.446,.871,.052,3422254,1,[0,-.51*g,0]);for(let y=0;y<7;y++)i(g*.687,.324+y*.115,1.182,.417,.025,.027,Ur,1,[0,-.51*g,0]);for(let y=0;y<6;y++)for(let v=0;v<2;v++)u(g*1.146,.305+v*.148,y*.387-1.154+v*.131,1.571);for(let y=0;y<3;y++)for(let v=0;v<2;v++)u(g*(.801+.397*v+.056*(y%2)),.288+y*.147,1.336+.026*v,.131*g);for(let y=0;y<2;y++){i(g*.645,.487+y*.411,-.128,.316,.067,.607,v3,7);for(let v of g1)r([g*(.522+.251*y),.27,-.128+v*.297],[g*(.522+.251*y),1.21,-.128+v*.297],.024,Ur)}s(g*.409,.967,.521,.073,.127,.067,16760436)}i(0,1.152,1.073,1.122,.076,.261,Ur,1),s(0,1.104,1.096,.397,.034,.088,16761988),i(0,1.345,1.029,.275,.056,.021,14801340),i(0,1.345,1.029,.056,.263,.021,14801340),r([-.992,.213,-.846],[-.992,2.216,-.846],.026,Ur,.011);for(let g=0;g<75;g++){let y=c()*Math.PI,v=c()*2.264-1.202;Math.sin(y*4+v*3)<-.21||h(1.174*Math.cos(y),.436+1.174*Math.sin(y),v)}return!0}var Wn=2238765,ti=7436413;var Ah=12633018,Iw=11282972,C0=2507605,Cs=15199469,os=5695487,Pw=6777175,as=[-1,1],Lw=Math.PI;function Fr(n,t){for(let e=0;e<n;e++){let i=e*2*Lw/n;t(Math.cos(i),Math.sin(i),i,e)}}function b3(n,t,e){let{box:i,pad:r,led:s,tube:o,ring:a,rod:l,group:f,forge:c,mount:u,dish:h}=e;if(n==="hq")return x3(e);if(n==="grid")return g3(e);if(M3(n,e))return!0;if(n==="mine"){y3(e),r(0,.29,0,2.82,.39,2.48,7630696,10);for(let p of as){let m=p*.604;o(m,1.37,-.22,.584,2.14,p<0?9457461:11578275,.584,32,11),o(m,2.565,-.22,.591,.34,Wn,.235,32,1),o(m,2.768,-.22,.227,.124,8409656,.227,16,1);for(let x=0;x<6;x++)a(m,.476+x*.373,-.22,.588,.037,x===4?10045490:Wn);Fr(12,(x,g,y,v)=>{let M=m+x*.586,T=-.22+g*.586;i(M,1.37,T,.045,2.05,.043,ti,1),v<6&&i(M,1.76,T,.02,.228,.19,8409656,0,[0,-y,0])});for(let x of as)i(m+.123*x,1.49,.412,.023,2.18,.042,Ah);for(let x=0;x<15;x++)i(m,.482+.137*x,.418,.256,.029,.021,ti);i(p*.856,.686,.879,.468,.762,.691,Pw,1),s(p*.857,.896,1.241,.181,.096,.034,16757060),l([p*1.216,.29,.64],[p*1.214,2.802,.64],.065,ti)}for(let p of[-.54,.068]){i(0,2.901,p,2.69,.059,.075,8409656),i(0,3.227,p,2.69,.036,.045,8409656);for(let m=-6;m<=6;m++)i(m*.216,3.051,p,.034,.34,.035,Wn)}i(0,2.87,-.24,2.73,.076,.621,ti,1);for(let p=0;p<18;p++){let m=p/17;i(0,.31+1.13*m,1.519-.97*m,.948,.105,.113,Wn,1,[.88,0,0]),p%3===0&&i(0,.36+1.13*m,1.568-.97*m,1.02,.077,.076,8409656)}for(let p of as)l([p*.52,.367,1.59],[p*.52,1.551,.53],.063,ti);return!0}if(n==="tech"){r(0,.54,0,2.41,.84,2.09,C0,11),r(.341,.868,.22,1.24,.68,1.63,ti,1);for(let d of as){for(let p of as)l([d*.804,.754,p*.716],[d*.474,2.43,p*.397],.116,ti),l([d*.771,.843,p*.715],[-d*.43,2.34,p*.399],.04,Wn);i(.37+d*.616,.879,.614,.041,.421,.644,Wn,1),i(-.87,.942,.57*d,.496,.416,.771,4540745,1)}o(0,2.41,0,.919,.184,ti,.94,12,0),a(0,2.499,0,.929,.041,Ah),o(0,1.589,0,.481,1.71,C0,.322,16,1);for(let d=0;d<7;d++)s(-.687+d*.224,.817,1.057,.151,.139,.04,16757058);return u(f,"radar",h(),0,2.519,0,1.68),!0}return n==="plant"?p3(e):!1}function S3(n,t,e){let{box:i,pad:r,led:s,tube:o,ball:a,ring:l,rod:f,group:c,forge:u,mount:h}=e;if(n==="grid"||n==="tower"){let d=n==="tower",p=d?2.83:2.123,m=d?.281:.612;o(0,.384,0,t,.511,Cs,t*.855,12,2),o(0,p/2+.39,0,m,p,C0,m*.879,24,1);for(let x=0;x<5;x++){let g=.846+(p-.616)*x*.247;l(0,g,0,m*1.07,.096,ti),l(0,g+.076,0,m*1.096,.036,os,void 0,!0)}if(Fr(d?3:6,(x,g,y,v)=>{let M=d?.673:2.05;i(t*.72*x,.498+M*.46,t*.72*g,.24,M,.31,Cs,2,[0,-y,-.086]),s(t*.88*x,.47+M*.46,t*.88*g,.04,M*.57,.058,os),d&&f([.74*x,.733,.74*g],[.28*x,1.557,.28*g],.069,ti)}),d){let x=u("coil",({ring:g,ball:y,rod:v})=>{y(0,0,0,.392,.411,.38,os,-2);for(let M of as)g(0,0,0,.53,.051,Cs,[1.031,M*.495,0]);Fr(6,(M,T)=>v([M*.286,0,T*.286],[M*.614,.134,T*.614],.053,ti,.026))});h(c,"radar",x,0,p+.572,0)}else o(0,p+.439,0,.81,.108,Cs,.737,24,2),l(0,p+.511,0,.536,.057,os,void 0,!0),o(0,p+.528,0,.406,.077,C0,.406,24,1);return!0}if(n==="camp"||n==="air"){let d=n==="air";if(o(0,.39,0,t*.993,.461,ti,t,8,1),o(0,.669,0,t*.97,.16,Cs,t*.91,8,2),o(0,.774,0,t*.804,.074,Wn,t*.804,24,0),l(0,.825,0,t*.645,.023,os,void 0,!0),Fr(8,(p,m,x,g)=>{i(p*t*.942,.63,m*t*.942,.2,.421,.439,Cs,2,[0,-x,0]),s(p*t*.965,.861,m*t*.965,.16,.021,.281,os)}),d){for(let p of as)i(.418*p,.828,0,.154,.032,1.153,Ah),i(p*.855,1.016,-1.054,.65,.56,.76,Cs,2),i(p*.855,1.076,-1.054,.67,.177,.79,C0),s(p*.855,1.334,-1.054,.379,.033,.114,os);i(0,.828,0,.839,.028,.147,Ah)}else{for(let p of as)f([p*.82,.82,0],[p*1.026,1.49,-.071],.178,Cs,.139,2,12),f([p*1.026,1.49,-.071],[p*.49,1.833,-.146],.139,ti,.069,1,12),a(p,1.48,0,.316,.341,.32,Wn),f([p*.49,1.833,-.146],[p*.35,1.246,.041],.057,os,.005,-2,8);l(0,2.154,0,.818,.142,Cs),l(0,2.079,0,.768,.079,os,void 0,!0);for(let p of as)f([.555*p,.699,-.816],[.555*p,2.213,-.627],.092,ti);o(0,1.28,0,.189,.716,C0,.268,14,2),a(0,1.763,0,.329,.355,.32,os,-2)}return!0}return!1}function w3(n,t,e){if(n==="hq")return!1;let{tube:i,ring:r,rod:s,box:o,ball:a}=e,l=oe(173+n.length),f=9053986,c=16732694,u=12626822,h=n==="pit",d=n==="choir";if(i(0,.14,0,1.14*t,.28,Wn,.88*t,15,1),Fr(21,(p,m,x,g)=>{let y=t*(1.12+l()*.47),v=[p*y,.075,m*y],M=.042;for(let S=0;S<4;S++){let _=x+.43*Math.sin(g+S*.82),b=(S+1)**2*.038*(.55+l());y*=.73;let E=[Math.cos(_)*y,b,Math.sin(_)*y];s(v,E,M,g%6?f:Wn,M*1.58,3),g%4===0&&s([v[0],v[1]+M,v[2]],[E[0],E[1]+M*1.5,E[2]],M*.165,c,M*.2,-2),M*=1.58,v=E}let T=.32+l()*.32;a(.86*t*p,T*.8,.86*t*m,.48,T,.43,f,3),h&&(s([p*t*.84,T,m*t*.84],[p*t*.63,.69+l()*.42,m*t*.63],.107,u,.012),a(p*t*.52,.47+l()*.18,m*t*.52,.21,.17,.19,c,-2))}),h)i(0,.46,0,t*.73,.11,Wn,t*.69,24,3),r(0,.54,0,t*.47,.036,c,void 0,!0),Fr(9,(p,m,x,g)=>{let y=l()*.5,v=.48+l()*.21;a(p*y,v,m*y,.338,.481,.31,f,3),a(p*y+.092,v+.108,m*y+.085,.13,.22,.14,c,-2)}),a(0,.75,0,t*.72,.27,t*.72,Wn,1),e.mount(e.group,"maw",e.forge("mouth-parts",({ring:p,rod:m,ball:x})=>{p(0,.94,0,t*.68,.13,f),Fr(18,(g,y,v,M)=>{x(g*t*.74,.93,y*t*.74,.16,.12+M%3*.03,.16,M%3?8924196:10962743,3),m([g*t*.67,1,y*t*.67],[g*t*.46,1.22,y*t*.46],.065,u,.009)}),Fr(12,(g,y)=>{m([g*t*.64,.96,y*t*.64],[g*t*.38,.62,y*t*.38],.12,u,.012)})}),0,0,0);else if(n==="forge"){e.mount(e.group,"embryo",e.forge("embryo",({ball:p,rod:m,ring:x})=>{p(0,.95,0,t*.58,1.15,t*.58,8923195,3),Fr(9,(g,y,v,M)=>{m([g*t*.42,1.63,y*t*.42],[g*t*.145,2.09,y*t*.145],.054,M%2?u:c,.012)}),p(0,2.02,0,.21,.17,.21,c,-2)}),0,0,0);for(let p=0;p<6;p++)e.mount(e.group,"petal"+p,e.forge("hatch-leaf",({rod:m,ball:x})=>{m([0,0,0],[.28,.82,0],.156,4791840,.114),m([.28,.82,0],[-.04,1.56,0],.115,u,.008),x(.21,.68,0,.15,.37,.2,7743013,3)}),0,.62,0);a(0,1.4,0,t*.34,.74,t*.34,c,-2),Fr(7,(p,m)=>{a(p*t*.68,.62,m*t*.68,.38,.67,.38,f,3),a(p*t*.68,.95,m*t*.68,.19,.37,.19,c,-2),s([p*t*.95,.15,m*t*.95],[p*t*.48,1.32,m*t*.48],.12,u,.03)})}else if(d)a(0,.43,0,1.82,.91,1.86,f,3);else{i(0,.93,0,1.051,1.476,ti,.712,24,1),i(0,2.05,0,.712,.788,7357753,.899,24,0),i(0,2.453,0,.844,.047,Wn,.851),r(0,2.43,0,.893,.083,Wn),r(0,2.467,0,.694,.065,c,void 0,!0),Fr(13,(p,m,x,g)=>{s([p*1.067,.36,m*1.067],[p*.718,1.72,m*.718],.073,Wn,.053,1),s([p*.718,1.72,m*.718],[p*.87,2.44,m*.87],.049,Wn,.062,1);let y=l()*1.18+.71,v=1.203-y*.209;a(p*v,y,m*v,.48,.76,.49,f,3),a(p*(v+.185),y,m*(v+.185),.184,.39,.18,c,-2),g%2&&s([p*.69,2.46,m*.69],[p*.87,2.68+l()*.711,m*.87],.146,f,.024,3)});for(let p of as){i(p*.996,1.842,-.757,.183,2.66,ti,.166,18,1);for(let m=0;m<6;m++)r(p*.996,1.19+m*.354,-.757,.191,.04,m===5?Iw:Wn)}}return!0}function _c(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new We;l.morphTargetsRelative=a;let f=0;for(let c=0;c<n.length;++c){let u=n[c],h=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,p,c),f+=p}}if(e){let c=0,u=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=n[h].attributes.position.count}l.setIndex(u)}for(let c in s){let u=T3(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<u;++h){let d=[];for(let m=0;m<o[c].length;++m)d.push(o[c][m][h]);let p=T3(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function T3(n){let t,e,i,r=-1,s=0;for(let f=0;f<n.length;++f){let c=n[f];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Kn:c.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let o=new t(s),a=new In(o,e,i),l=0;for(let f=0;f<n.length;++f){let c=n[f];if(c.isInterleavedBufferAttribute){let u=l/e;for(let h=0,d=c.count;h<d;h++)for(let p=0;p<e;p++){let m=c.getComponent(h,p);a.setComponent(h+u,p,m)}}else o.set(c.array,l);l+=c.count*e}return r!==void 0&&(a.gpuType=r),a}var Dw=new Float64Array(1),D7=new Int32Array(Dw.buffer);var vc=new N;function lr(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;vc.copy(t),vc[i]=0,vc.normalize();let f=.5*o/(o+a),c=1-vc.angleTo(n)/l;return Math.sign(vc[e])===1?c*f:a/(o+a)+f+f*(1-c)}var Eh=class n extends gi{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,f=new N,c=new N(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new N,x=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),f.copy(l),f.x-=Math.sign(f.x)*x,f.y-=Math.sign(f.y)*x,f.z-=Math.sign(f.z)*x,f.normalize(),u[g+0]=c.x*Math.sign(l.x)+f.x*s,u[g+1]=c.y*Math.sign(l.y)+f.y*s,u[g+2]=c.z*Math.sign(l.z)+f.z*s,h[g+0]=f.x,h[g+1]=f.y,h[g+2]=f.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[y+0]=lr(m,f,"z","y",s,i),d[y+1]=1-lr(m,f,"y","z",s,e);break;case 1:m.set(-1,0,0),d[y+0]=1-lr(m,f,"z","y",s,i),d[y+1]=1-lr(m,f,"y","z",s,e);break;case 2:m.set(0,1,0),d[y+0]=1-lr(m,f,"x","z",s,t),d[y+1]=lr(m,f,"z","x",s,i);break;case 3:m.set(0,-1,0),d[y+0]=1-lr(m,f,"x","z",s,t),d[y+1]=1-lr(m,f,"z","x",s,i);break;case 4:m.set(0,0,1),d[y+0]=1-lr(m,f,"x","y",s,t),d[y+1]=1-lr(m,f,"y","x",s,e);break;case 5:m.set(0,0,-1),d[y+0]=lr(m,f,"x","y",s,t),d[y+1]=1-lr(m,f,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var A3=n=>new Xt(n),be=2238250,Bt=4475211,zt=8818320,Is=1128008,Yi=13292502,cr=15196102,la=11805464,bc=16739098,go=4717311,ei=12877860,y1=1513756,Ih=[9079115,11986158,10236986],Ch=[16758571,3537663,16726804],oa,I3,P3,x1=new Map;function L3(n,t,e,i,r,s,o,a){let l=document.createElement("canvas"),f=window.smallFront?.5:1;l.width=4096*f,l.height=2048*f;let c=l.getContext("2d");c.scale(f,f);for(let x=0;x<4;x++)c.drawImage(o,x%2*512,Math.floor(x/2)*512,512,512,x*512,0,512,512);for(let x=0;x<3;x++)c.drawImage(a,x%2*512,Math.floor(x/2)*512,512,512,2048+x*512,0,512,512);let u=oe(182);for(let[x,[g,y]]of[["港 区 急 诊","#29565b"],["EVAC   02","#a4462a"],["南 岸 油 站","#8e4628"],["WARD   C","#24595b"]].entries()){c.save(),c.translate(3584,x*128),c.fillStyle=y,c.fillRect(0,0,512,128),c.fillStyle="#eee4c8",c.font="bold 81px system-ui",c.textAlign="center",c.fillText(g,256,93,445);for(let v of[9,117])c.fillRect(8,v,496,3);for(let v=0;v<1357;v++)c.fillStyle=v%2?"#241c16a8":"#cd996e83",c.fillRect(u()*512,u()*128,u()*5,u()**7*19);c.restore()}c.translate(0,512),c.fillStyle="white",c.fillRect(0,0,1536,1536),c.drawImage(n,0,0,1536,1536),c.drawImage(e,1536,0,1536,1536),c.drawImage(i,3072,0,1024,512),c.drawImage(r,3072,512,1024,768);let h=oe(119);for(let[x,g]of["HQ 07","GT–2","ORE","BAY 3","W–07","E–04","S–12","P 04"].entries()){c.save(),c.translate(3072+x%4*256,1280+Math.floor(x/4)*128),c.fillStyle=["#464e3f","#333e43","#504a41","#823927"][x%4],c.fillRect(0,0,256,128),c.fillStyle="#dad8bd",c.font="900 76px monospace",c.textAlign="center",c.fillText(g,128,92,224),c.fillRect(0,11,256,5),c.fillRect(0,111,256,5),c.fillStyle="#28272689";for(let y=0;y<704;y++)c.fillRect(h()*253,h()*126,h()*6,h()*2);c.restore()}c.fillStyle="#fff",c.fillRect(0,0,16,16);let d=new mi(l);d.colorSpace=fn,d.anisotropy=8,d.repeat.y=.75,oa=new Sn({map:d,vertexColors:!0,metalness:.19,roughness:.73});let p=d.clone();p.colorSpace=zi,p.needsUpdate=!0,oa.bumpMap=p,oa.bumpScale=.026,oa.metalness=.32,oa.roughness=.63;let m=new dn(t);m.wrapS=m.wrapT=Ws,m.anisotropy=4,m.needsUpdate=!0,oa.onBeforeCompile=x=>{x.uniforms.gritMap={value:m},x.vertexShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rawP=position;rawN=normal;clothMat=step(.375,uv.x)*(1.-step(.75,uv.x)*step(uv.y,.66666));`),x.fragmentShader=`varying vec3 rawP; varying vec3 rawN; varying float clothMat; uniform sampler2D gritMap;
`+x.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 weights=pow(abs(normalize(rawN)),vec3(5.));
    weights/=max(.0001,dot(weights,vec3(1.)));
    vec3 sm=rawP*vec3(.421,.526,.468)+vec3(.212,.371,.219);
    float wearNoise=dot(weights,vec3(texture2D(gritMap,sm.zy).r,texture2D(gritMap,sm.xz).r,texture2D(gritMap,sm.xy).r));
    float chip=smoothstep(.586,.735,wearNoise)*(1.-clothMat);
    float runoff=texture2D(gritMap,vec2((rawP.x+rawP.z)*.582,rawP.y*.071)).g;
    float stain=(1.-smoothstep(.31,.51,runoff)) * (1.-weights.y) * (1.-clothMat);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.796,.615,.449),stain);
    float muddy=(1.-smoothstep(.04,.48,rawP.y))*(.47+.38*wearNoise);
    diffuseColor.rgb*=mix(clamp(.36+1.31*wearNoise,.45,1.43),1.,clothMat*.65);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.264,.194,.119),chip*.62);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.63,.55,.42),muddy*.7);
    `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(.56+.39*muddy-.28*chip+.16*(wearNoise-.4),.31,.93);roughnessFactor=mix(roughnessFactor,.87,clothMat);
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-.92*clothMat;`).replace("#include <opaque_fragment>",`
 #ifdef USE_SKINNING
 float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.25);
 outgoingLight=outgoingLight*1.115 + vec3(.096,.109,.126)*edgeLight*(.62+.38*normal.y);
 #endif
 #include <opaque_fragment>
 `)},P3=Ex(s),I3=new Jn({vertexColors:!0})}function ye(n,t){if(x1.has(n))return x1.get(n);let e=/^(gun)?0(tank|arty)$|^track:/.test(n),i=[[],[]];function r(d,p,m,x,g,y,v,M,T=[0,0,0],S=-1){d.index&&(d=d.toNonIndexed()),d.scale(g,y,v).applyMatrix4(new ie().makeRotationFromEuler(new nr(...T))).translate(p,m,x);let _=A3(M),b=[],E=d.attributes.uv;if(e&&S!==-2){let w=S===7?2:S===0?0:1,A=new Float32Array(E.count*2);for(let R=0;R<E.count;R++)A[R*2]=w,A[R*2+1]=+!n.startsWith("gun");d.setAttribute("armour",new In(A,2)),S=-1}S===0&&/^(mobile|portCrane|0plant|0tank|gun0tank|gun0arty|0arty|0truck)$/.test(n)&&(S=11),S===1&&/^(arms0|helmet:|field:|0|gun0|truck:|port|ruin:|mobile|coast:)/.test(n)&&(S=13),S>=29?_.multiplyScalar(1.65):S>=22?_.multiplyScalar([1.58,1.55,1.69,1.64,1.05,1.06,1.15][S-22]):S>=14?_.multiplyScalar(2.05):S>=10?_.multiplyScalar([3.06,2.29,3.01,5.18][S-10]):S>=8?_.multiplyScalar(S===8?.78:.88):S>=0&&_.multiplyScalar(S>=4?[5.32,3.28,2.19,5.07][S-4]:S===0?2.2:S===1?1.95:S===3?1.7:1.15),S===3&&_.copy(A3(16767169)).multiplyScalar(1.65);for(let w=0;w<E.count;w++){let A=d.attributes.color;A?b.push(_.r*A.getX(w),_.g*A.getY(w),_.b*A.getZ(w)):b.push(_.r,_.g,_.b),S>=29?E.setXY(w,(7+.012+.976*E.getX(w))/8,1+(32-S+.026+.948*E.getY(w))/12):S>=22?E.setXY(w,(S-22+.012+.976*E.getX(w))/8,1+(.012+.976*E.getY(w))/3):S>=14?E.setXY(w,.75+((S-14)%4+.012+.976*E.getX(w))/16,((S<18?1:0)+.012+.976*E.getY(w))/12):S>=10?E.setXY(w,.75+(S%2+.012+.976*E.getX(w))/8,1/6+((S<12?1:0)+.012+.976*E.getY(w))/4):S>=8?E.setXY(w,.75+(S-8+E.getX(w))*.125,2/3+E.getY(w)/3):S>=0?E.setXY(w,((S>=4?.5:0)+.01+S%2*.25+E.getX(w)*.23)*.75,.02+(1-Math.floor(S%4/2))*.5+E.getY(w)*.46):E.setXY(w,S===-3?.003:.002,.996)}d.setAttribute("color",new Yt(b,3)),i[+(S===-2)].push(d)}let s=(d,p,m,x,g,y,v,M=-1,T)=>r(new gi,d,p,m,x,g,y,v,T,M),o=(d,p,m,x,g,y,v,M=0)=>r(new Eh(x,g,y,2,Math.min(x,g,y)*.19),d,p,m,1,1,1,v,void 0,M),a=(d,p,m,x,g,y,v=x,M=24,T=-1,S)=>r(new xi(v,x,g,M),d,p,m,1,1,1,y,S,T),l=(d,p,m,x,g,y,v,M=-1)=>r(new yi(.5,16,12),d,p,m,x,g,y,v,void 0,M),f=(d,p,m,x,g,y,v=[Math.PI/2,0,0],M=!1)=>r(new bs(x,g,8,36),d,p,m,1,1,1,y,v,M?-2:-1);function c(d,p,m,x,g=m,y=-1,v=7){let M=new N(...d),T=new N(...p),S=M.clone().lerp(T,.5),_=new xi(g,m,M.distanceTo(T),v);_.applyQuaternion(new pi().setFromUnitVectors(new N(0,1,0),T.sub(M).normalize())),r(_,S.x,S.y,S.z,1,1,1,x,void 0,y)}let u=(d,p,m,x,g,y,v)=>s(d,p,m,x,g,y,v,-2),h=new bn;t({box:s,pad:o,ball:l,tube:a,rod:c,ring:f,led:u,put:r,group:h});for(let d=0;d<2;d++)if(i[d].length){let p=new ge(_c(i[d]),d?I3:e?P3:oa);if(mt[n]?.house){let m=0;p.geometry.userData.segments=i[d].map(x=>m+=x.attributes.position.count)}p.castShadow=!d,p.receiveShadow=!d,h.add(p)}return x1.set(n,h),h}var Qt=[-1,1];function Ye(n,t,e,i,r,s,o=1){let a=e.clone();a.name=t,a.position.set(i,r,s),a.scale.setScalar(o),n.add(a)}function Mc(){return ye("dish",({put:n,box:t,tube:e,rod:i,ball:r,ring:s,led:o})=>{e(0,.131,0,.277,.219,Bt,.18,16,1);for(let h of Qt)i([0,.155,.122*h],[.047,.524,.25*h],.077,zt);let a=1.04,l=(h,d)=>[.06+h*Math.cos(a)+d*Math.sin(a),.676-h*Math.sin(a)+d*Math.cos(a),0],f=new Sr(Array.from({length:17},(h,d)=>new st(d*.041,d*d*86e-5)),42),c=f.clone();c.scale(1,-1,1),c.rotateX(Math.PI),n(c,.06,.676,0,1,1,1,Bt,[0,0,-a],1),n(f,.06,.679,0,1,1,1,Yi,[0,0,-a],0),s(...l(0,.217),.658,.032,zt,[_1/2,0,-a,"ZXY"]);let u=l(0,.691);aa(12,(h,d,p,m)=>{let x=l(h*.65,.217);x[2]=d*.65,i(x,[.06,.66,0],.011,zt),m%4||i(x,u,.014,Bt)}),r(...u,.128,.123,.123,Bt),o(...l(0,.768),.044,.044,.044,bc)})}function Rh(n){return ye("gun"+n.id,t=>{let{box:e,pad:i,rod:r,led:s,tube:o,ring:a}=t,l=n.key,f=n.side,c=l==="arty"?11565381:l==="tank"?4549465:Ih[f],u=["arty","heavy","ship","fort","orb"].includes(l);if(n.side===0&&["tank","arty"].includes(l)&&kx(t,l,c),n.id==="0tank")return Ax(t);if(n.id==="0arty")Bx(t);else{o(0,0,0,.48,.19,Bt,.42,12,0),i(-.07,.18,0,1.05,.36,.85,c),e(-.18,.373,0,.55,.025,.66,Yi,1);for(let h of Qt){e(.01,.221,.424*h,.55,.23,.082,zt,0),e(.14,.234,.468*h,.126,.19,.022,Ch[f]);for(let d=0;d<4;d++)r([-.42+d*.07,.34,.36*h],[-.43+d*.07,.47,.48*h],.032,Bt)}r([-.21,.44,-.24],[.34,.47,-.24],.034,be),e(-.09,.47,-.24,.22,.121,.115,Bt,1),s(.396,.26,.27,.1,.07,.22,Ch[f])}if(l==="arty"){let h=(p,m=0,x=0)=>[.196+p*.872-m*.49,.213+p*.49+m*.872,x],d=(p,m,x,g,y=0,v=0,M=x,T=0)=>r(h(p,y,v),h(m,y,v),x,g,M,T,20);d(.01,2.186,.111,4801334,0,0,.072,1),d(.05,.605,.184,6706752,0,0,.145);for(let p=0;p<6;p++)d(.625+p*.096,.679+p*.096,.121,5262144,0,0,.121,1);for(let p of Qt)e(.223,.355,.208*p,.504,.402,.154,c,0,[0,0,.397]),d(.016,.889,.068,Bt,-.119,p*.103),d(.738,1.432,.041,zt,-.115,p*.093);d(.717,1.596,.092,6641988,0,0,.083,1),d(1.657,1.885,.085,4013625,0,0,.079,1),d(1.586,1.656,.09,6839107),d(1.853,2.174,.113,5131329);for(let p=0;p<3;p++)d(1.886+.089*p,1.931+.089*p,.115,2697768,0,0,.115,1);d(2.182,2.19,.059,1118736,0,0,.078,1);return}else if(["aa","at","jam","fort"].includes(l))for(let h of Qt){e(.06,.33,h*.43,.94,.37,.4,c,0,[0,0,.25]);for(let d of[.31,.48])for(let p of[-.1,.1])r([.48,d,h*.43+p],[.56,d+.02,h*.43+p],.078,y1)}else{let h=u?2.06:l==="tank"?1.65:1.09;for(let d of l==="tower"||l==="heavy"?Qt:[0]){let p=d*.14;r([.27,.2,p],[h,.36,p],.081,Bt,.049),r([.42,.22,p],[.84,.267,p],.112,zt,.081),r([h-.2,.34,p],[h,.36,p],.09,be,.085),f===1&&s(h-.06,.424,p,.15,.03,.06,go)}}o(-.16,.396,.08,.18,.06,be),r([-.44,.3,-.3],[-.52,.91,-.3],.013,be)})}var _1=Math.PI,aa=(n,t)=>{for(let e=0;e<n;e++){let i=e*_1*2/n;t(Math.cos(i),Math.sin(i),i,e)}};function E3(n,t=!1,e=0){let i=n.side===2,r=t?"patient":n.key,s=n.side===1,o=["brute","rex"].includes(r),a=o||r==="bomb",l=["gas","spit"].includes(r),f={runner:10429479,inf:[4544361,8879210,10460555,5653049,5977656][e],gas:12880417,howl:12891579,brute:3686732,spit:5661491,bomb:8863001,rex:7352113,patient:4802378}[r]||be,c=r==="howl"?9728891:r==="runner"?8484219:i?9470062:n.id==="0inf"?8409661:12092780,u=i?f:s?Ih[1]:{at:10125408,inf:5268561,torch:10440231,field:4547703}[r]??4607303,h=i?bc:Ch[n.side],d=a?1.51:1,p=n.id+(t?"initial":"")+(e?"v"+e:"");return ye(p,({box:m,pad:x,tube:g,ball:y,rod:v,led:M,group:T,ring:S,put:_})=>{let b=i?.187+.015*e:.083,E=i?.233:.24,w={head:b,r:d,c:u,z:i,lab:s,giant:o,mask:l,fat:a,skin:c,k:r,variant:e};if(l3({put:_,rod:v,box:m},w),r==="torch"||r==="field"){let A=r==="torch"?12997675:5731707;if(r==="torch"){for(let C of Qt)g(-.242,1.188,C*.118,.032,.087,12225608,.038,8,1),g(-.242,1.232,C*.118,.058,.018,11543316,.058,12,1),g(-.242,.989,C*.118,.096,.057,15391145,.094,14,0),v([.225,1.19,C*.026],[.248,1.166,C*.077],.043,be,.051,1),y(.223,1.25,C*.049,.046,.042,.063,2439232,1);y(.213,1.186,0,.055,.074,.073,be,1),v([-.24,1.194,-.118],[-.24,1.194,.118],.019,9205079,.019,1);let R=[-.3,.786,.145];for(let C=1;C<=12;C++){let L=C/12,U=[-.3+.84*L,.786+.096*L-.174*Math.sin(Math.PI*L),.145+.189*Math.sin(Math.PI*L)];v(R,U,.024,C%4?2698027:7559479,.024,1),R=U}}else{x(-.267,.928,0,.194,.47,.392,4544608,0);for(let R of[.788,1.086])m(-.369,R,0,.03,.04,.361,12162915,7);for(let R=0;R<3;R++)m(-.379,.938,(R-1)*.09,.042,.136,.065,R===1?11751974:2502450,1);v([-.287,1.09,.134],[-.34,1.58,.134],.011,be,.006,1)}for(let R of Qt){r==="torch"&&g(-.242,.91,R*.118,.093,.5,A,.081,14,0);for(let C of[.75,1.06])g(-.242,C,R*.118,.099,.04,Bt);m(0,1.09,R*.204,.225,.109,.1,A)}r==="field"&&(m(-.34,.95,0,.017,.24,.064,cr),m(-.34,.95,0,.018,.064,.24,cr))}if(i&&!t){let A=r==="runner"?.27:o?.51:.14;for(let R=0;R<4;R++){let C=.76+R*.114,L=-.155-(o?.1:0);v([L,C,.04],[L-A*(.62+R*.12),C+A*.67,.07],A*.27,10106663,.003,3),M(L-.054,C,.055,.066,.051,.065,r==="runner"?16729634:16748591)}}if(r==="runner"){let A=ye("mask"+p,R=>{bh(R,w),zx(R,b)});Ye(T,"mask",A,0,0,0)}else!i&&!s?(Ye(T,"portrait",ye("portrait:"+r,R=>bh(R,w)),b*(1-.848),1.086*(1-.848)+.033,0,.848),Ye(T,"nape",ye("nape:"+r,R=>u3(R,w)),0,0,0)):bh({put:_,rod:v,box:m,ball:y},w);for(let A of Qt){let R=ye("stride"+p+A,L=>c3(L,w,A));Ye(T,"leg"+A,R,0,.576,d*.108*A);let C=ye("arms"+p+A,({ball:L,rod:U,box:O,led:F,put:W,pad:G})=>{let j=i?[.16,-.261,.068*A]:!s&&A<0?[r==="at"?.205:.241,-.208,.061]:[.084,-.235,.076*A],Z=i?[.467,A===1?-.184:-.094,.062*A]:r==="at"?[A===1?.184:.43,A===1?-.007:.019,A===1?.032:.472]:[A===1?.212:.515,A===1?-.162:-.126,A===1?-.099:.349];if(f3({put:W,box:O,ball:L,rod:U},w,A,j,Z),!i&&!s)Ye(T,"glove"+A,ye("field:hand"+r+A,it=>Zx(it,w,A,Z,j)),0,.979,E*A);else if(!i){for(let it=0;it<3;it++)O(.058,-.09-.041*it,A*.096,.139,.019,.085,Bt,1);for(let it=0;it<4;it++)O(Z[0]+it*.024-.039,Z[1]-.017,Z[2]+A*.046,.021,.07,.028,Bt)}if(r==="brute"){let[it,wt,Y]=Z,at=7759713;for(let dt=0;dt<3;dt++){let yt=dt*.077;U([it-.32+yt,wt-.097+yt*.42,Y],[it-.23+yt,wt-.065+yt*.42,Y],.167-dt*.012,at,.144-dt*.011,0,16),U([it-.31+yt,wt-.093+yt*.42,Y],[it-.3+yt,wt-.088+yt*.42,Y],.167-dt*.012,zt,.169-dt*.012,1,16)}G(it,wt,Y,.208,.18,.222,4337965,7);for(let dt=-1.5;dt<2;dt++){let yt=Y+dt*.058,pt=it+.118-Math.abs(dt)*.012;G(pt,wt+.017,yt,.089,.154,.058,4733490,7),G(pt-.024,wt+.083,yt,.115,.071,.056,at,0),U([pt-.02,wt+.067,yt],[pt+.031,wt+.066,yt],.013,zt,.011,1,8)}if(A<0){let dt=Y-.005;G(it+.182,wt-.058,dt,.06,.624,.355,at,0);for(let yt of[-1,1]){O(it+.149,wt-.058,dt+yt*.218,.05,.584,.103,at,0,[0,yt*.55,0]);for(let pt=0;pt<4;pt++)U([it+.211,wt+.195-.138*pt,dt+yt*.134],[it+.229,wt+.195-.138*pt,dt+yt*.134],.013,zt,.013,1)}O(it+.217,wt+.086,dt,.015,.079,.302,4406329,1);for(let yt=-1;yt<2;yt++)O(it+.228,wt+.086,dt+.063*yt,.011,.07,.032,11963217,0,[.38,0,0])}}if(r==="gas"&&A===1)for(let it=0;it<7;it++)L(.531+.051*Math.sin(it),-.167+.08*Math.cos(it),.09+.067*Math.sin(2*it),.091,.106,.095,13084461,0);if(!i&&s){G(0,.012,A*.088,.208,.165,.094,u,s?2:0);for(let it of[-1,1])U([.093*it,-.052,A*.083],[.084*it,.07,A*.088],.013,zt,.017,1);F(.01,.04,A*.151,.143,.026,.017,h)}});Ye(T,"arm"+A,C,i?.09:0,.979,E*d*A)}if(i){if(r==="inf"||t){let A=oe(341+e*71);for(let R=0;R<9;R++){let C=A()*.18-.07,L=.807+A()*.24;y(C,L,-.19,.056,.095,.057,u,3),v([C,L,.207],[C+.029,L-A()*.149,.23],.024,7414056,.006)}for(let R=0;R<6;R++){let C=R*1.05;v([Math.sin(C)*.17,.73,Math.cos(C)*.173],[Math.sin(C)*.21,.61-.16*A(),Math.cos(C)*.187],.047,u,.009,6)}v([b-.14,1.221,.045],[b-.05,1.303,.045],.065,u,.043,3),y(-.083,1.042,-.11,.29,.24,.22,la,3);for(let R=0;R<3;R++)y(-.176,1.093+R*.021,-.19+.07*R,.064,.073,.065,16729620,-2);if(e===2&&(m(.117,1.313,0,.183,.077,.247,Yi),m(.114,1.355,0,.051,.015,.124,la)),e===4)for(let R of Qt)v([.014,1.03,R*.133],[-.159,1.215,R*.2],.06,cr,.004)}for(let A of Qt)v([b*.55,.99,A*.084],[.16,.712,A*.077],.025,5384490,.008);if(r==="howl"&&(Ye(T,"mane",ye("mane",A=>Kx(A,b)),0,0,0),Qx({put:_,rod:v,box:m,ball:y})),r==="runner")for(let A of Qt)v([.059,1.05,A*.101],[-.088,.694,A*.114],.009,4989984);if(r==="patient"){S(.123,1.084,0,.178,.041,ei);for(let A=0;A<4;A++)m(-.082,.738+A*.075,0,.26,.042,.411,A===3?ei:Bt)}if(l||r==="bomb"){y(b-.047,1.22,0,.37,.399,.357,u),y(b+.122,1.223,0,.156,.215,.276,be),y(b+.183,1.153,0,.122,.138,.143,Bt,1);for(let A of Qt){let R=r==="spit"?9808961:r==="gas"?14664263:16744750;v([b+.159,1.235,A*.064],[b+.211,1.235,A*.064],.054,Bt,.052,1,14),M(b+.215,1.235,A*.064,.015,.034,.051,R),v([b+.162,1.137,.034*A],[b+.205,1.121,.123*A],.046,Bt,.049,1,12),v([b+.205,1.121,.123*A],[b+.215,1.12,.146*A],.041,zt),v([-.198,.819,A*.134],[.126,.775,A*.252],.021,be),v([.126,.775,A*.252],[.311,1.112,A*.122],.021,Bt),v([-.185,1.083,A*.137],[.131,1.101,A*.149],.04,Bt,.038,1),v([.131,1.101,A*.149],[.277,.76,A*.166],.033,be);for(let C=0;C<3;C++)m(-.037,.851+C*.051,A*.223,.164,.022,.041,Bt,1);r==="spit"&&(v([b+.171,1.127,A*.033],[b+.353,1.107,A*.036],.039,Bt,.032,0,12),v([b+.352,1.107,A*.036],[b+.402,1.101,A*.036],.029,R,.023,-2)),g(-.167*d,.922,A*.108,.102,.535,u,.104,12,0);for(let C of[.721,.963,1.116])g(-.167*d,C,A*.108,.105,.041,Bt)}}if(a){h3({put:_,rod:v,box:m,pad:x},w),r!=="brute"&&y(.152,.813,0,.637,.543,.654,u,r==="rex"?3:-1);for(let A of Qt)if(y(.07,1.049,A*.347,.409,.356,.369,Bt,r==="rex"?3:0),r==="rex")for(let R=-2;R<=2;R++)v([R*.075,1.15,A*.34],[R*.15-.11,1.49-Math.abs(R)*.081,A*.56],.077,cr,.004)}if(r==="spit"||r==="bomb"||r==="rex")for(let A=0;A<7;A++){let R=.056*(A%3)+.075;y(-.138*d,.913+.16*Math.sin(A),Math.cos(A)*.189,R*1.6,R*1.8,R*1.63,r==="spit"?10928946:bc,-2)}}else{let A=!s;if(s&&u1({put:_,box:m,pad:x,rod:v,ball:y,led:M},w),A)qx({rod:v,box:m,pad:x,put:_,ball:y},w),Nx({rod:v,box:m,put:_,ball:y},r==="at"),Ux({put:_,rod:v,box:m},r==="at"),Ye(T,"fieldHelmet",ye("helmet:"+r,R=>{u1(R,w),Xx(R,w),Fx(R,b,r==="at")}),b*(1-.848),1.086*(1-.848)+.033,0,.848);else{for(let R of Qt){v([-.142,.943,.147*R],[.083,1.083,.154*R],.039,Bt,.032,1),v([.083,1.083,.154*R],[.226,.87,.17*R],.035,Bt,.032,0);for(let C=0;C<3;C++)m(.163,.722+C*.044,.128*R,.064,.019,.137,zt,1);m(-.089,1.332,.096*R,.118,.081,.121,be,1),v([b+.026,1.219,R*.132],[b+.109,1.12,R*.062],.016,be),A||v([b+.115,1.128,R*.059],[b+.17,1.11,R*.071],.038,Bt,.034,1,12),m(-.267,.937,R*.084,.046,.102,.098,4544064,0);for(let C=0;C<3;C++)m(-.297,.904+C*.03,R*.084,.021,.011,.061,zt)}if(A||(m(b+.123,1.132,0,.068,.093,.14,be,1),m(b+.101,1.24,0,.074,.1,.239,Is,2),m(b+.06,1.357,0,.116,.113,.132,Bt,1)),s&&r!=="at"){for(let R=0;R<5;R++)m(.438+R*.033,.962,.137,.018,.024,.125,zt,1);v([.303,1.026,.137],[.493,1.026,.137],.053,Bt,.046,1,12),v([.493,1.026,.137],[.51,1.026,.137],.044,go,.039,-2,12),v([.832,.918,.137],[.965,.922,.137],.053,be,.048,1,10)}x(-.132,.897,0,.25,.396,.344,Bt,1),m(.179,.91,0,.129,.35,.389,s?Yi:u,s?2:0);for(let R=-1;R<=1;R++)m(.248,.831,.122*R,.083,.15,.11,be,0);for(let R of Qt)v([-.225,.96,R*.157],[-.274,1.427,R*.148],.006,Bt),m(-.28,.904,R*.104,.062,.282,.086,u,0),m(-.041,.72,R*.207,.136,.135,.096,Bt,1),y(b,1.24,R*.136,.148,.145,.069,be,0);r==="frost"?(y(b-.052,1.216,0,.324,.38,.376,cr,2),y(b+.098,1.211,0,.128,.204,.243,Is),g(-.205,1.032,0,.142,.461,Yi,.142,12,2)):A||(y(b-.031,1.296,0,.33,.208,.35,u,s?2:0),m(b+.086,1.288,0,.232,.039,.311,be),m(b-.085,1.395,0,.15,.028,.064,h)),A||M(b+.14,1.235,0,.031,.031,.174,h)}if(r==="at")Ye(T,"launcher",ye("field:launcher",R=>{Yx(R),Dx(R)}),0,0,0);else if(s)m(.354,.889,.137,.594,.141,.126,be,0),v([.512,.9,.137],[.912,.92,.137],r==="frost"?.09:.036,Bt),m(.372,.994,.137,.224,.076,.084,Is),m(.385,.752,.137,.08,.17,.084,Bt),M(.658,.941,.16,.242,.026,.043,h);else{let R=r==="torch"?ye("field:nozzle",({rod:C,box:L,pad:U})=>{let O=(F,W,G,j)=>C([F,.91,.137],[W,.91,.137],G,j,G,1,16);U(.267,.902,.137,.376,.108,.09,4145472,1),L(.298,.828,.137,.051,.105,.05,be),O(.416,.87,.04,4605761),O(.51,.63,.055,10451781);for(let F=0;F<5;F++)O(.68+F*.04,.701+F*.04,.059,2500389);O(.878,.966,.067,8148793),O(.965,.973,.042,1447704),C([.81,.862,.137],[1,.846,.137],.017,13464374,.013,1)}):ye("field:carbine",Lx);Ye(T,"carbine",R,0,0,0)}}})}function R3(n,t=!1){let e=t?"mobile":n.key,i=e==="arty"?11565381:e==="tank"?4549465:Ih[n.side],r=!t,s=t?1.84:1.24,o=t?.883:.69;return ye(t?"mobile":n.id,a=>{let{box:l,ball:f,tube:c,pad:u,rod:h,led:d,ring:p,group:m}=a,x=n.side===1;if(e==="escort"){for(let g=0;g<10;g++)l(1.069,.536,(g-4.5)*.05,.039,.205,.028,be,1);l(1.1,.348,0,.138,.115,1.08,3750457,1);for(let g of Qt){h([-.871,.942,.397*g],[-.99,1.832,.415*g],.014,be,.006,1),l(-.84,.987,.4*g,.126,.13,.152,4343357,1);for(let y=0;y<5;y++)l(-.761+y*.278,.897,g*.51,.247,.207,.063,[4476230,7692871,4608325,5857622,3556675][y],0),l(-.761+y*.278,.967,g*.546,.196,.036,.023,zt,1);for(let y=-1;y<=1;y++){let v=y*.744;h([v,.32,g*.747],[v,.32,g*.778],.108,3683885,.082,1,10);for(let M=0;M<18;M++){let T=M*Math.PI/9;l(v+.321*Math.cos(T),.32+.321*Math.sin(T),g*.59,.04,.061,.236,2565671,1,[0,0,T]),M%3===0&&h([v+.13*Math.cos(T),.32+.13*Math.sin(T),g*.746],[v+.13*Math.cos(T),.32+.13*Math.sin(T),g*.768],.016,9861466,.016,1,6)}}}u(0,.52,0,2.13,.55,1.12,5795686,11),u(-.09,.86,0,1.73,.29,.98,8557447,10);for(let g of Qt){for(let y=-1;y<=1;y++){let v=y*.744;h([v,.32,g*.44],[v,.32,g*.719],.324,2105376,.324,11,16),h([v,.32,g*.72],[v,.32,g*.75],.178,zt,.166,0,12),l(v,.708,g*.62,.66,.164,.183,6714473,11),d(v,.73,g*.714,.108,.034,.021,15718308)}l(.73,.9,g*.23,.34,.16,.414,Is,0,[0,0,-.38]),d(1.07,.58,g*.372,.029,.13,.186,cr),l(-.58,.858,g*.49,.11,.29,.05,ei)}Ye(m,"turret",Rh(n),-.17,1.08,0,.79);return}if(e==="truck")return Rg(a,ye,Ye);if(e==="drone")return Ix(a,ye,Ye);if(e==="mech")return Rx(a,ye,Ye);if(n.id==="0tank"||n.id==="0arty"){Tx(a,ye,e==="arty"),Ye(m,"turret",Rh(n),-.043,.926,0,e==="arty"?1.39:1.22);return}u(0,.579,0,s*1.94,.56,o*1.68,i,x?2:0);for(let g of Qt){let y=g*o,v=r?7:5,M=.204;if(r){u(0,.347,y,2.48,.518,.315,be,1);for(let T=0;T<19;T++){let S=(T-9)*.118;l(S,.076,y,.112,.072,.448,Bt,1),l(S,.65,y,.112,.058,.432,y1,1),l(S,.076,y+g*.222,.063,.029,.026,zt)}for(let T of Qt)for(let S=-4;S<=4;S++){let _=S*.341;l(T*(1.044+.228*Math.cos(_)),.339+.236*Math.sin(_),y,.081,.094,.442,Bt,1,[0,0,_*T])}l(.969,.83,g*.281,.62,.16,.59,i,0,[0,0,-.29]);for(let T=0;T<4;T++)l(.846+T*.081,.943-T*.024,g*.276,.042,.039,.45,Bt,1,[0,0,-.29]);l(.015,.798,y,1.231,.057,.396,zt,0);for(let T=0;T<7;T++)l(-.501+T*.161,.842,y,.137,.049,.381,i,0);l(-.79,.84,y,.455,.215,.37,i,1);for(let T=0;T<3;T++)l(-.903+T*.123,.956,y,.032,.04,.358,Bt)}for(let T=0;T<v;T++){let S=(T/(v-1)-.5)*(r?2:2.94);if(!r){Ye(m,"axle"+T+":"+g,ye("truck:tire",Up),S,.331,y,1.059),g<0&&(m.children.at(-1).rotation.y=Math.PI);continue}if(h([S,M+.038,y-.184],[S,M+.038,y+.184],M,y1,M,1,20),h([S,M+.038,y-.19],[S,M+.038,y+.19],M*.68,r&&!x?6313026:zt,M*.68,0,16),h([S,M+.038,y-.209],[S,M+.038,y+.209],M*.31,be),r)for(let _ of[-1,1])h([S,.26,y+_*.205],[S,.26,y+_*.234],.055,zt,.051,1,12)}if(l(0,.729,y,s*2,.108,.455,i,0),r)for(let T=0;T<10;T++)l((T-4.5)*.231,.609,y+g*.209,.212,.267,.084,i,0,[.18*g,0,0]),l((T-4.5)*.231,.624,y+g*.258,.091,.042,.014,zt);for(let T=0;T<3;T++)l(s*.6-T*.142,.786,y,.059,.021,.29,ei,0,[0,.45,0]);d(s,.68,y*.792,.068,.066,.145,16771512)}if(l(-s*.61,.875,0,.717,.055,o*1.39,Bt,1),r)if(e==="orb"){for(let g of Qt)u(-.118,1.037,g*.63,1.846,.52,.416,Yi,2);for(let g=0;g<3;g++)p(.311*g-.265,1.326,0,.465,.069,g===1?14320383:zt,[0,_1/2,0],g===1);f(0,1.31,0,.431,.436,.433,13731071,-2)}else{if(e==="arty")for(let g of Qt)l(-.559,1.171,g*.593,1.186,.756,.289,Bt,0);Ye(m,"turret",Rh(n),-.043,.926,0,e==="arty"?1.39:1.22);for(let g of Qt)for(let y=0;y<4;y++)l(-1.046+y*.132,.917,g*.328,.068,.044,.42,zt)}else{u(s*.631,1.09,0,s*.7,.811,o*1.62,i),l(s*.657,1.269,0,s*.73,.307,o*1.656,Is),l(s*.646,1.493,0,s*.76,.108,o*1.77,i,0),l(s*.991,.82,0,.094,.294,o*1.15,be,1),l(s*1.013,1.27,0,.041,.35,.056,i);for(let g of Qt){for(let y=0;y<4;y++)l(s*.82-y*.146,.526,g*o*.56,.084,.225,.073,ei,-1,[0,0,-.39]);h([s*.75,1.101,o*.8*g],[s*.869,1.321,o*1.112*g],.025,zt),l(s*.87,1.35,o*1.1*g,.086,.211,.109,be),d(s*.804,1.59,o*.59*g,.13,.092,.13,ei)}if(t){s3({box:l,pad:u,tube:c,rod:h,led:d}),r3(a),l(-1.579,1.357,1.011,.372,.202,.021,14671830,14);for(let g of Qt)for(let y of Qt)Ye(m,"jack"+g+":"+y,ye("legmount"+g,v=>o3(v,g)),y*.913,.676,.973*g);for(let g of Qt){for(let y=0;y<8;y++)l(-1.52+y*.245,1.683,g*.605,.074,.06,.284,Bt,1),l(-1.56+y*.244,1.172,g*.831,.07,.67,.08,zt);l(1.08,.828,g*.949,.72,.07,.193,zt,1);for(let y=0;y<3;y++)l(1.11+.113*y,1.566,g*.095,.066,.023,.19,Bt);l(1.183,1.269,g*.745,.052,.375,.032,i),h([.455,.76,g*.72],[.455,1.88,g*.72],.074,Bt);for(let y=0;y<4;y++)c(.455,1.81-y*.074,g*.72,.083,.028,zt);l(-1.58,1.737,.291*g,.28,.17,.391,zt,0);for(let y=0;y<3;y++)l(.818,1.323,.811*g+y*.001,.128,.077,.069,be)}l(-.923,1.69,0,1.28,.09,.972,Bt,1),c(-.469,1.737,0,.42,.093,zt,.39,24,0),u(-.69,1.16,0,2.18,.991,1.492,i);for(let g of Qt){l(-.684,1.316,g*.76,1.978,.277,.104,Bt,1);for(let y=0;y<3;y++)l(-.53+y*.263,1.318,g*.814,.159,.278,.044,ei,-1,[0,0,-.59]);c(-1.24,1.91,g*.496,.021,1.722,zt),d(-1.24,2.772,g*.496,.057,.072,.057,la)}Ye(m,"radar",Mc(),-.469,1.79,0,.928)}}})}function C3(n,t=!1){let e=n.key,i=n.side,r=Ih[i],s=n.rad*.92,o=Ch[i],a=oe(702+n.slot);return ye(n.id+(t?"pod":""),({box:l,pad:f,tube:c,ball:u,rod:h,ring:d,led:p,group:m,put:x})=>{let g={box:l,pad:f,tube:c,ball:u,rod:h,ring:d,led:p,group:m,put:x,forge:ye,mount:Ye,dish:Mc};if(d3(n.id,g),e==="thorn"){for(let _=0;_<12;_++){let b=_*Math.PI/6,E=Math.cos(b),w=Math.sin(b);h([E*s,.05,w*s],[E*.29,1.5,w*.29],.246,8141111,.103,3),h([E*.4,.77,w*.4],[E*.81,1.9+_%3*.21,w*.81],.175,13939844,.014,3),u(E*.51,1.2,w*.51,.38,.54,.38,7837490,3)}u(0,1.46,0,1.11,1.42,1.11,11848515,-2);return}if(i===2){if(w3(e,s,g))return;let _=3;c(0,.17,0,s,.34,Bt,s*.9,12,1);{f(.01,_*.37,-.18,s*1.4,_*.69,s*1.14,6579809,1);for(let b=0;b<5;b++)l(0,_*.1+b*_*.12,0,s*1.45,.09,s*1.21,be);for(let b of Qt)l(.53*b*s,_*.51,-.52*s,.2,_,.18,zt,1,[0,0,b*.18])}aa(23,(b,E,w,A)=>{let R=[b*s*(1.3+a()*.3),.02,E*s*(1.3+a()*.3)],C=a();for(let O=1;O<=6;O++){let F=1-O/7,W=[b*s*F*1.49+Math.sin(w+O)*.17,_*C*(1-F)**2+.17,E*s*F*1.46+Math.cos(O+w)*.15];h(R,W,.014*O*O,5118496,.021*O*O,3,9),O>2&&A%2&&h([R[0],R[1]+.016*(O-1)**2,R[2]],[W[0],W[1]+.02*O*O,W[2]],.022,bc,.016,-2),R=W}let L=_*(.54+C*.4),U=[b*s*.59,L,E*s*.59];u(...U,.69,.82,.65,r,3),A%3===0&&h(U,[b*s*.84,L+.3+C*.56,E*s*.84],.151,14465430,.001),A%2&&u(b*s*.7,L+.2,E*s*.7,.24,.25,.24,16738610,-2)});for(let b of Qt){l(b*.926,2.23,-.8,.361,2.091,.37,zt,1);for(let E=0;E<5;E++)l(b*.949,1.34+E*.36,-.592,.261,.186,.084,E===2?15874575:be,E===2?-2:1)}Ye(m,"dish",Mc(),-.9,3.23,-.813,.56);{let b=0,E=_+.14-Math.abs(b);u(b,E,0,.83,1.12,.92,la,3),u(b,E,.318,.47,.69,.35,16732962,-2);for(let w of Qt)for(let A=0;A<4;A++)h([b+.47*w,E-.42+A*.241,0],[b+.08*w,E-.56+A*.24,.59],.087,cr,.01)}return}if(n.id!=="0plant"&&c(0,.092,0,s*1.12,.184,be,s*1.09,8,i===0?10:1),["scan","beam","silo"].includes(e)){let _=e==="scan",b=e==="silo",E=_?6811596:b?16732202:8043263;c(0,.28,0,s,.51,Bt,s*.85,12,10),c(0,.59,0,s*.8,.23,8094072,s*.88,12,11);for(let w=0;w<12;w++){let A=w*Math.PI/6,R=Math.cos(A),C=Math.sin(A);l(R*s*.85,.61,C*s*.85,.214,.32,.24,zt,11,[0,-A,0]),p(R*s*.85,.78,C*s*.85,.099,.04,.086,E)}if(b){for(let w of Qt)for(let A of Qt){let R=.612*w,C=.612*A;c(R,.93,C,.53,.56,8156e3,.52,12,11),c(R,1.22,C,.46,.05,be,.46,12,0),c(R,1.52,C,.277,.73,15655366,.27,12,11),c(R,2.13,C,.277,.534,4474179,.014,18,1),d(R,1.86,C,.277,.025,9058603),d(R,1.71,C,.278,.012,zt),d(R,1.204,C,.462,.046,2631717);for(let L=0;L<6;L++){let U=L*Math.PI/3,O=Math.cos(U)*.39,F=Math.sin(U)*.39;h([R+O,1.18,C+F],[R+O,1.55,C+F],.033,6641735,.022,1,8),h([R+O,1.54,C+F],[R+O*.72,1.56,C+F*.72],.024,zt,.026,1)}c(R,1.48,C,.286,.126,11810341,.286,12,11)}for(let w of Qt){let A=w*1.26;for(let R of[-.66,.66])h([A,.54,R],[A,1.48,R],.029,zt,.025,1),l(A,1.24,R,.17,.15,.22,4870215,1);for(let R=0;R<8;R++)h([A,.72+R*.114,-.66],[A,.72+R*.114,.66],.018,5326906,.018,1)}for(let w of Qt){l(0,.97,1.32*w,2.22,.73,.22,zt,11);for(let A=-4;A<=4;A++)l(.22*A,.99,1.445*w,.13,.43,.04,ei,-1,[0,0,-.4])}}else{c(0,1.48,0,.46,1.81,zt,.226,8,11);for(let w=0;w<10;w++){let A=.81+.153*w,R=.468-.019*w;h([-.138,A,R+.09],[.138,A,R+.09],.013,11903873,.013,1,8),w%3===1&&d(0,A,0,R+.059,.044,3420975)}for(let w of Qt)h([w*.136,.68,.57],[w*.136,2.36,.347],.024,zt,.024,1);d(0,2.281,0,.58,.04,5066051);for(let w of Qt)for(let A of Qt)h([w*.48,.59,A*.48],[w*.23,2.41,A*.23],.083,Bt),h([w*.49,.67,A*.49],[w*.24,2.41,A*.24],.032,E,.025,-2);for(let w=0;w<6;w++)c(0,.82+w*.29,0,.46-.026*w,.1,Bt,.45-.026*w,12,11);if(_)Ye(m,"radar",Mc(),0,2.4,0,1.36);else{u(0,2.78,0,.61,.97,.61,E,-2);for(let w of Qt)for(let A of Qt)h([w*.21,2.28,A*.21],[w*.32,3.42,A*.32],.11,cr,.032,11)}}return}if(i===0&&b3(e,s,g)||i===1&&S3(e,s,g))return;if(i===1&&e==="hq"&&!t){c(0,.511,0,s*.961,.68,Yi,s*.829,12,2),c(0,1.12,0,s*.846,.573,Is,s*.636,12,1),d(0,1.41,0,.961,.054,go,void 0,!0),u(0,1.348,0,1.911,1.511,1.911,Is,2),aa(10,(_,b,E,w)=>{let A=w%2?.998:1.808;l(_*s*.729,A/2+.411,b*s*.729,.318,A,.485,Yi,2,[0,-E,.214]),l(_*s*.823,A/2+.411,b*s*.823,.067,A*.86,.234,Bt,1,[0,-E,.214]),h([_*.918,1.367,b*.918],[_*.231,2.077,b*.231],.041,zt,.021)});for(let _=0;_<3;_++)d(0,2.244+_*.162,0,.578+.23*_,.026,go,void 0,!0);return}if(i===1){let _=e==="hq"||e==="tech",b=e==="air"||e==="camp",E=t?.75:b?.44:_?2.14:e==="tower"?2.52:1.68;if(c(0,.33,0,s,.35,zt,s*.96,16,2),d(0,.51,0,s*.87,.038,go,void 0,!0),c(0,E/2+.2,0,s*.54,E,Is,s*.32,12,2),aa(e==="mine"?7:4,(w,A,R,C)=>{let L=e==="mine",U=L?.75:b?1.03:.9;if(l(w*s*.71,U/2+.39,A*s*.71,.41,U,.61,cr,2,[0,-R,-.21]),L||b){l(w*s*.9,U+.55,A*s*.9,L?.94:.66,.116,L?.54:1,Yi,2,[0,-R,.39]);for(let O=-2;O<=2;O++)l(w*s*.9-A*O*.093,U+.62,A*s*.9+w*O*.093,.81,.031,.079,2380667,-1,[0,-R,.39])}else h([w*s*.88,.7,A*s*.88],[w*s*.54,E+.54,A*s*.54],.153,Yi,.081,2,9),h([w*s*.73,.66,A*s*.73],[w*s*.47,E+.51,A*s*.47],.04,go,.038,-2)}),b){if(c(0,.72,0,s*.66,.16,Bt,s*.69,24,1),d(0,.82,0,s*.56,.028,go,void 0,!0),e==="camp")for(let w of Qt)l(w*.56,1.24,0,.12,1.5,.47,zt,2)}else{let w=_?.66:.42;u(0,E+.34,0,w*1.65,w*1.65,w*1.65,e==="tech"?11961087:go,-2);let A=ye("torus"+e,({ring:R,box:C})=>{for(let L of Qt)R(0,0,0,w*1.25,.085,Yi,[L*.55,0,.4]);aa(8,(L,U,O)=>C(L*w*1.48,0,U*w*1.48,.16,.19,.32,cr,2,[0,-O,0]))});Ye(m,"radar",A,0,E+.34,0)}return}let y=e==="tower",v=e==="hq",M=e==="camp",T=e==="grid",S=y?.65:M?1.05:1.33;f(0,.26,0,s*1.82,.35,s*1.76,zt,1),f(0,S*.5+.36,0,s*1.65,S,s*1.4,r,0);for(let _ of Qt){l(_*s*.783,.91,0,.26,1.16,s*1.48,Bt,1);for(let b=0;b<4;b++)l(_*s*.807,.91,s*(b*.42-.63),.31,1.31,.143,zt,0),l(_*s*.81,.59,s*(b*.42-.63),.33,.14,.15,ei)}if(y){Ye(m,"turret",Rh(n),0,1.06,0,1.23),aa(14,(_,b,E,w)=>{for(let A=0;A<2;A++)l(_*s,.24+A*.21,b*s,.31,.2,.41,11969401,0,[0,-E,0])});return}if(M){for(let b=-4;b<=4;b++){let E=b*.245;l(Math.sin(E)*s*.98,1.31+Math.cos(E)*s*.98-s*.55,0,s*.255,.131,s*1.52,r,0,[0,0,-E]);for(let w of Qt)l(Math.sin(E)*s*.98,1.31+Math.cos(E)*s*.98-s*.55,w*s*.74,s*.265,.174,.094,Bt,-1,[0,0,-E])}for(let b=-2;b<=2;b++)for(let E=-4;E<=4;E++){let w=E*.245;l(Math.sin(w)*s*.98,1.31+Math.cos(w)*s*.98-s*.55,b*s*.324,s*.27,.167,.046,Bt,-1,[0,0,-w])}if(M){l(0,1.31+.44*s+.121,0,.51,.04,.72,cr),l(0,1.31+.44*s+.151,0,.14,.03,.47,la),l(0,1.31+.44*s+.152,0,.39,.03,.126,la);for(let b of Qt)for(let E=0;E<4;E++)f(b*s*.84,.423,s*(E*.39-.51),.332,.588,.44,8745808,1)}else{l(0,1.31+.46*s+.13,0,.846,.22,s*1.33,Bt,1);for(let b=-5;b<=5;b++)l(0,1.31+.46*s+.258,b*.178,.72,.075,.089,zt)}}else{f(0,1.665,0,s*1.74,.195,s*1.54,zt,0);for(let _ of Qt){for(let b=-2;b<=2;b++)h([_*s*.834,1.71,b*s*.355],[_*s*.834,2.04,b*s*.355],.023,ei);l(_*s*.834,2.035,0,.04,.046,s*1.46,ei)}}for(let _ of Qt){for(let b=0;b<6;b++){let E=s*(b*.236-.587);l(_*s*.856,.912,E,.15,.628,.15,Bt,0);for(let w=0;w<5;w++)l(_*s*.924,.69+w*.11,E,.034,.04,.121,zt)}l(_*s*.93,.344,0,.159,.164,1.45*s,be,1),h([_*s*.911,.46,-.74*s],[_*s*.911,.46,.747*s],.048,12029010)}if(T)for(let _ of Qt){let b=_*s*.408,E=s*.655;c(b,1,E,s*.41,1.5,zt,s*.377,32,1),c(b,1.77,E,s*.377,.096,Bt,s*.35,32);for(let w=0;w<5;w++)d(b,.447+w*.297,E,s*(.41-w*.007),.034,w===3?ei:zt);for(let w=0;w<8;w++)l(b,.52+w*.146,E+s*.405,.214,.03,.036,Yi);for(let w of Qt)l(b+w*.114,1.003,E+s*.42,.029,1.2,.03,zt);h([b,1.838,E],[b,2.14,E],.061,zt),h([b,2.14,E],[b,2.14,-.12],.061,zt),p(b+.23,1.413,E+s*.327,.081,.162,.065,o)}else if(v){f(0,1.067,s*.698,1.16*s,1.267,.78,Bt,1),l(0,.873,s*.704+.404,.84,1.122,.072,be);for(let _ of Qt){l(_*.204,.863,s*.708+.456,.375,1.01,.054,zt,0),p(_*.203,1.095,s*.71+.498,.29,.112,.027,16762234),l(_*.539*s,1.11,s*.781,.211,1.57,.416,zt,0);for(let b=0;b<4;b++)l(_*.536*s,.682+b*.194,s*.78+.224,.16,.084,.028,Bt);for(let b=0;b<4;b++)l(_*(.59+b*.12),1.001,s*.655+.4,.095,.76,.121,11049080,1)}for(let _=0;_<5;_++)l(0,.346-.076*_,s*.91+.263+_*.13,1.29,.076,.135,zt,1);l(0,1.663,s*.847+.232,1.48,.097,.742,r,0),p(0,1.589,s*.847+.521,1.12,.041,.036,16756568)}else{l(0,.889,s*.717,s*1.19,1.116,.149,be,1);for(let _ of Qt){for(let b=0;b<4;b++){let E=s*.816+b*.166;l(_*s*.51,.311-b*.062,E,.253,.111,.213,Bt,1),l(_*s*.51,.372-b*.062,E,.18,.015,.055,ei)}for(let b=0;b<5;b++)l(_*s*.647,.49+b*.172,s*.876,.1,.081,.035,b%2?be:ei,-1,[0,0,-.4])}p(0,1.527,s*.844,.74,.058,.049,16763761);for(let _=0;_<(M?7:4);_++)l(0,1.383-_*.119,s*.805,s*1.08,.09,.047,Bt,1);for(let _ of Qt)l(s*.598*_,.88,s*.831,.106,1.09,.119,zt),p(s*.6*_,1.51,s*.839,.16,.076,.119,o);for(let _=-4;_<=4;_++)l(_*s*.128,.435,s*.863,.083,.026,.261,_%2?ei:be,-1,[0,.35,0])}if(T){for(let _ of Qt){let b=_*s*.41,E=-s*.37,w=_===1?3.3:2.71,A=.31;c(b,w/2,E,A,w,zt,A*.81,20,1);for(let R=0;R<4;R++)c(b,w-.164*R,E,A*.91,.09,R%2?la:cr);c(b,w+.052,E,A*.76,.017,be),d(b,w+.038,E,A*.841,.032,Bt);for(let R of Qt)h([b+R*.146,1.79,E],[b+R*.146,1.787,E+.96],.116,R===1?Bt:13007397)}for(let _ of Qt){let b=_*s*.396;c(b,1.85,.431,.321,.16,be),d(b,1.95,.431,.33,.04,zt);let E=ye("fan",({box:w,tube:A})=>{aa(7,(R,C,L)=>w(R*.157,0,C*.157,.26,.043,.103,zt,-1,[.37,-L,0])),A(0,0,0,.074,.1,ei)});Ye(m,"rotor",E,b,1.967,.431)}}else if(v){f(0,2.043,-.13,s*1.22,.81,s*1.02,r),f(0,2.36,-.13,s*1.31,.411,s*1.083,Is,2);for(let _=-4;_<=4;_++)p(_*s*.137,2.35,s*.54-.1,s*.104,.139,.039,10083054);f(0,2.631,-.13,s*1.392,.176,s*1.147,Yi,0),Ye(m,"radar",Mc(),.11,2.753,-.1,1.08);for(let _ of Qt){let b=s*.55*_,E=_===1?3.22:4.04;h([b,1.77,-.59],[b,E,-.59],.069,zt,.021),p(b,E,-.59,.091,.094,.094,bc),l(b,2.77,.35,.31,.136,.62,Bt,1);for(let w=0;w<6;w++)l(b,2.847,.1+w*.093,.281,.051,.039,zt)}}})}function Or(n,t=!1,e=0){let i=Tt[n.side].model;return i?i({d:n,initial:t,id:e,forge:ye}):t?n.side===0?R3(n,!0):n.side===2?E3(n,!0):C3(n,!0):n.house?C3(n):n.side===2||n.body==="inf"?E3(n,!1,n.id==="2inf"?e%5:0):R3(n)}function D3(n){if(n.index)return n;let{position:t}=n.attributes,e=t.count,i=Object.values(n.attributes),r=2**Math.ceil(Math.log2(2*e)),s=new Uint32Array(r),o=new Uint32Array(e),a=new Uint32Array(t.array.buffer,t.array.byteOffset,3*e);function l(c,u){for(let{array:h,itemSize:d}of i)for(let p=0;p<d;p++)if(h[c*d+p]!==h[u*d+p])return!1;return!0}let f=0;for(let c=0;c<e;c++){let u=(Math.imul(a[3*c],73856093)^Math.imul(a[3*c+1],19349663)^Math.imul(a[3*c+2],83492791))&r-1;for(;s[u]&&!l(c,s[u]-1);)u=u+1&r-1;if(!s[u]){if(s[u]=f+1,c!==f)for(let{array:h,itemSize:d}of i)for(let p=0;p<d;p++)h[f*d+p]=h[c*d+p];f++}o[c]=s[u]-1}for(let[c,{array:u,itemSize:h,normalized:d}]of Object.entries(n.attributes))n.setAttribute(c,new In(u.slice(0,f*h),h,d));return n.setIndex(new In(f<65535?new Uint16Array(o):o,1)),n}var I0,v1=new WeakMap;function N3(n){I0=new dn(n),I0.colorSpace=fn,I0.anisotropy=4,I0.needsUpdate=!0}function U3(n,t){if(!I0||n.isMeshBasicMaterial)return n;v1.has(n)||v1.set(n,[]);let e=v1.get(n);if(e[+t])return e[+t];let i=n.clone();return i.customProgramCacheKey=()=>"patrol:cloth:"+Number(t),i.onBeforeCompile=r=>{n.onBeforeCompile(r),r.uniforms.fabric={value:I0},r.vertexShader=`varying vec2 region;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
region=uv;`),r.fragmentShader=`
    varying vec2 region;
    uniform sampler2D fabric;
    vec3 textile(vec2 p,vec2 origin) {
     vec2 v=1.-abs(mod(p,2.)-1.);
     return texture2D(fabric,origin+.009+v*.482).rgb;
    }
   `+r.fragmentShader.replace("#include <map_fragment>",`
    vec3 wp=pow(abs(normalize(rawN)),vec3(4.));
    wp/=max(.0001,dot(wp,vec3(1.)));
    bool printed=region.x>.375 && region.x<.563 && region.y>.5;
    bool straps=region.x>.562 && region.x<.75 && region.y<.5;
    bool face=region.x>.75&&region.y>.667;
    bool lens=region.x>.0028&&region.x<.0032;
    float strand=0.;
    if(printed||straps){
      bool band=straps && (abs(rawP.z)>.11 && rawP.y>1.11 && rawP.y<1.25);
      vec2 origin=printed?vec2(${t?".5":"0."},.5):vec2(band?.5:0.,0.);
      vec3 v=rawP*(printed?${t?"1.01":"1.19"}:band?4.1:2.61)+vec3(.43,.29,.15);
      vec3 weave=wp.x*textile(v.zy,origin)+wp.y*textile(v.xz,origin)+wp.z*textile(v.xy,origin);
      strand=dot(weave,vec3(.31,.54,.15));
      diffuseColor.rgb*=weave*(printed?${t?".80":"1.96"}:.93);
    }else{
     #include <map_fragment>
    }
    `).replace("#include <normal_fragment_maps>",`
    if(printed||straps){
     vec2 slope=vec2(dFdx(strand),dFdy(strand));
     normal=perturbNormalArb(-vViewPosition,normal,slope*(printed?.00064:.00031),faceDirection);
    }else if(!lens){
     normal=perturbNormalArb(-vViewPosition,normal,dHdxy_fwd()*(face?.061:.27),faceDirection);
    }
    `).replace("float chip=smoothstep(.586,.735,wearNoise)*(1.-clothMat);","float chip=smoothstep(.671,.829,wearNoise)*(1.-clothMat)*.15;").replace("#include <lights_physical_fragment>",`
      if(lens){roughnessFactor=.19;metalnessFactor=.62;}
      if(face){roughnessFactor=.68;metalnessFactor=.0;}
      #include <lights_physical_fragment>
    `).replace("#include <opaque_fragment>",`
     if(face)outgoingLight=outgoingLight*.827+diffuseColor.rgb*vec3(.14,.094,.075);
     if(lens)outgoingLight+=vec3(.174,.204,.253)*pow(1.-max(0.,normal.z),2.);
     #include <opaque_fragment>
    `)},e[+t]=i,i}var xo=Math.PI;function ca(n){let t=$t(n,0,1);return t*t*(3-2*t)}var Sc=(n,t,e)=>n+(t-n)*e;function F3(n,t,e,i,r,s){let o=n["shin"+t],a=n["foot"+t],l=n["thigh"+t],f=Math.hypot(o.position.x,o.position.y),c=Math.hypot(a.position.x,a.position.y),u=e+l.position.y-r,h=$t(Math.hypot(i,u),Math.abs(f-c)+.001,f+c-1e-4),d=Math.acos($t((h*h-f*f-c*c)/(2*f*c),-1,1)),p=Math.atan2(i,u)+Math.atan2(c*Math.sin(d),f+c*Math.cos(d));l.rotation.z=p-Math.atan2(o.position.x,-o.position.y),o.rotation.z=p-d-Math.atan2(a.position.x,-a.position.y)-l.rotation.z,a.rotation.z=s-o.rotation.z-l.rotation.z}function O3(n,t,e,i,r,s,o,a){let l=n.bones,f=n.cycle+t.id*.79,c=t.leap?e-t.leap.t:0,u=zp(e,t.leap?.t??e),h=1-ca((e-(t.landed??-10))/.24),d=t.leap?ca(c/Dn.wind)*(1-ca(u*4)):0,p=Math.sin(xo*u),m=1-i;if(l.ponytail){let v=$t(e-(n.tailTime??e),0,.066);n.tailTime=e;let M=.48*m+.23*r-.29*i+.18*Math.cos(f*2)*i-.63*p+.57*h;n.vTail??=0;for(let T=v;T>0;T-=.008){let S=Math.min(.008,T);n.vTail+=((M-l.ponytail.rotation.z)*243-19*n.vTail)*S,l.ponytail.rotation.z+=n.vTail*S}l.ponytail.rotation.y=.22*Math.sin(f-.72)*i+.14*r}let x=.36+.28*i+d*.28+p*.38+h*.28+o*.25,g=.5+.5*Math.sin(f*2),y=.664-.19*d-.123*h+.008*r+.058*g*i+.036*p;l.pelvis.position.set(.035+.075*o-.058*d,y,0),l.pelvis.rotation.set(.024*i*Math.cos(f),.112*i*Math.sin(f),0),l.spine.rotation.set(.032*r+.068*i*Math.sin(f),-.33*m-.32*i*Math.sin(f)+.32*o,-x+.23*s),l.head.rotation.set(.042*r,.23*m+.23*i*Math.sin(f),x*.72-.043*r);for(let v of[-1,1]){let M=(f/(2*xo)+(v===1?.5:0))%1,T=.37,S=$t((M-T)/(1-T),0,1),_=Math.sin(S*xo),b=M<T?.268-.536*M/T:-.268+.536*ca(S)-.116*Math.sin(S*2*xo),E=Sc(-v*.161,b,i)+v*.086*(d+p),w=.146+.272*i*_*_+p*(v>0?.18:.28);F3(l,v,y,E,w,-i*.96*_+.13*b-p*.35);let A=$t(-b*3.42,-1,1),R=Sc(v*.78-.45,A*.98-.09,i),C=$t(p+.67*o,0,1);l["shoulder"+v].rotation.set(v*(-.14-.3*d-.33*p),-.18*v+A*.08,Sc(R-.66*d,.98+v*.12,C)-a*.94),l["forearm"+v].rotation.z=Sc(.21+i*.13,-.35,C)-.18*d}return p*.71}function k3(n,t,e,i,r,s,o){if(n==="brute"||n==="rex"){let a=n==="brute",l=r*r;t.spine.rotation.y+=a?-.23+.49*l:0,t.spine.rotation.z+=.09-.18*l;for(let f of[-1,1]){let c=a&&f===-1;t["shoulder"+f].rotation.z=(c?.22:-.5+.99*l)+i*f*e*(c?.065:.19)-o*.87,t["forearm"+f].rotation.z=c?.03:.24-.5*l}}if(n==="howl"||n==="spit"){let a=n==="howl"?.5+.5*Math.sin(s*3.6):r;t.spine.rotation.z+=.22*a,t.head.rotation.z+=.43*a;for(let l of[-1,1])t["shoulder"+l].rotation.x-=l*(.46+.19*a),t["shoulder"+l].rotation.z-=.68-.36*a,n==="howl"&&l===1&&(t.shoulder1.rotation.x=-.22,t.shoulder1.rotation.z=-.28+.1*a+.6*r,t.forearm1.rotation.z=.14+.14*a-.49*r)}}function B3(n,t,e,i,r,s,o,a){let l=n.bones,f=l.weapon,c=f.position.z>.18,u=e-(t.fired??-10),h=Math.max(ca(t.prepare||0),1-ca((u-(c?.82:.58))/.42))*(1-a),d=r*(1-.72*h),p=(n.cycle+t.id*.79)/(2*xo),m=Math.sin(p*2*xo),x=Math.cos(p*2*xo),g=c?.691:.705,y=d*.027*Math.cos(4*xo*p),v=-s*(c?.031:.019);l.pelvis.position.set(v,g-.023*d-y-(c?.027:.019)*h-.057*a,0),l.pelvis.rotation.set(0,0,0);for(let T of[-1,1]){let S=(p+(T>0?.5:0))%1,_=S<.334?S/.334:(S-.334)/.666,b=S<.334?0:Math.sin(Math.PI*_),E=c?.226:.251,w=Sc(-T*(c?.159:.115)-.025,E*(S<.334?1-2*_:2*ca(_)-1),d)-v;F3(l,T,l.pelvis.position.y,w,.15+d*b*.177,d*b*(-.62+.86*_)),l["foot"+T].rotation.y=-T*(.136*(1-d)+.066),l["shoulder"+T].rotation.set(T*(o*.026+a*.094),-.024*d*m*T,0),l["forearm"+T].rotation.set(0,0,0)}let M=(c?-.033:-.071)-d*.131+(c?.078:.083)*s-.043*h+.015*i+.129*o;l.spine.rotation.set((c?.075:-.026)+d*.038*x,(c?-.06:.092)*(1-h)-.076*d*m,M),l.head.rotation.set((c?.12:.095)*h,-l.spine.rotation.y+.098*i*(1-h),-M-(c?.127:.167)*h+.03*i),l.head.position.z=(c?.047:.038)*h,f.position.x=(c?.035:.074)-s*(c?.025:.037),f.position.y=((c?1.106:.91)-.687)*.922+(c?.018:.149)*h,f.rotation.set(0,-l.spine.rotation.y*.78+d*.052*m,-M+(c?-.123:-.316)*(1-h)+d*(c?.137:-.199)+.021*i*(1-h)+(c?-.058:-.012)*h+s*(c?.052:.071)-a*.72)}var M1=new WeakMap,Zi=(n,t,e)=>rr.smoothstep(n,t,e),Ps=(...n)=>new N(...n);function z3(n,t){n.updateMatrixWorld(!0);let e=[["pelvis",-1,Ps(0,.6,0)],["spine",0,Ps(.01,.687,0)],["head",1,Ps(t?.147:.073,1.095,0)]];for(let c of[-1,1]){let u=n.getObjectByName("leg"+c).position,h=n.getObjectByName("arm"+c).position,d=e.length;e.push(["thigh"+c,0,u],["shin"+c,d,Ps(.056,.32,u.z+c*.023)],["foot"+c,d+1,Ps(-.018,.12,u.z+c*.04)],["shoulder"+c,1,h],["forearm"+c,d+3,Ps(h.x+(t?.16:.084),h.y-(t?.261:.235),h.z+c*.07)])}let i=!!n.getObjectByName("fieldHelmet"),r=!!n.getObjectByName("launcher");i&&e.push(["weapon",1,r?Ps(.045,1.106,.274):Ps(.084,.91,.137)]);let s=!!n.getObjectByName("mask");s&&e.push(["ponytail",2,Ps(.001,1.35,0)]);let o=c=>c<=.605?c*1.219:.737495+(c-.605)*.922;for(let c of e){let u=c[2].clone();u.y=o(u.y),u.z*=.855,s&&(u.z*=/thigh|shin|foot/.test(c[0])?.94:.9),c[2]=u}let a=[[],[]],l=[];n.traverse(c=>{if(!c.isMesh)return;let u=c.parent.name,h=u.startsWith("leg"),d=u.startsWith("arm"),p=u.endsWith("-1")?3:8,m=c.material.isMeshBasicMaterial?1:0,x=c.geometry.clone().applyMatrix4(c.matrixWorld),g=x.attributes.position,y=new Uint16Array(g.count*4),v=new Float32Array(g.count*4);for(let M=0;M<g.count;M++){let T=g.getX(M),S=g.getY(M),_=g.getZ(M),b=0,E=1,w=Zi(S,.62,.76);if(h){let F=S<.212;b=p+Number(F),E=b+1,w=1-Zi(S,F?.075:.26,F?.164:.385)}else i&&(u==="launcher"||u==="carbine"||u.startsWith("glove"))?(b=1,E=13,w=1):i&&d?(b=p+3,E=13,w=p===3?Zi(T,.025,r?.399:.473):Zi(T,.015,r?.161:.184)):d?(b=p+3,E=b+1,w=t?Zi(T,.202,.315):Zi(T,.039,.137)*(1-Zi(S,.84,.915))):u==="launcher"?(b=0,E=1,w=1):u==="fieldHelmet"||u==="portrait"||u==="mane"?(b=1,E=2,w=1):u==="nape"?(b=1,E=2,w=Zi(S,1.046,1.133)):u==="mask"?(b=1,E=2,w=Zi(S,1.018,1.112)):!i&&S>1.07&&Math.abs(_)<.2&&T>-.06&&T<.406&&(b=1,E=2,w=Zi(S,1.07,1.154));s&&u==="mask"&&T<0&&S>1.11&&(b=2,E=13,w=Zi(-T,.015,.22));let A=s?h?.94:d?.9:u==="mask"?1:.91:1;g.setXYZ(M,T,o(S),_*.855*A);let R=x.attributes.normal,C=R.getY(M)/(S<=.605?1.219:.922),L=R.getZ(M)/(.855*A),U=R.getX(M),O=Math.hypot(U,C,L)||1;R.setXYZ(M,U/O,C/O,L/O),y[M*4]=b,y[M*4+1]=E,v[M*4]=1-w,v[M*4+1]=w}x.setAttribute("skinIndex",new Xs(y,4)),x.setAttribute("skinWeight",new Yt(v,4)),a[m].push(x),l[m]=i?U3(c.material,r):c.material});let f={joints:e,layers:a.map((c,u)=>c.length?{geo:i?D3(_c(c)):_c(c),mat:l[u]}:null).filter(Boolean)};return M1.set(n,f),f}function b1(n,t){n.getObjectByName("arm1")&&!M1.has(n)&&z3(n,t)}function Ph(n,t){let{joints:e,layers:i}=M1.get(n)||z3(n,t),r=new bn,s=[],o={};for(let[l,f,c]of e){let u=new ja;u.name=l,u.position.copy(c),f!==-1&&u.position.sub(e[f][2]),(s[f]||r).add(u),s.push(u),o[l]=u}r.updateMatrixWorld(!0);let a=new vl(s);for(let l of i){let f=new _l(l.geo,l.mat);f.bind(a,new ie),f.castShadow=f.receiveShadow=!l.mat.isMeshBasicMaterial,f.frustumCulled=!1,r.add(f)}return r.rig={bones:o,skeleton:a,infected:t,cycle:0,blend:0},r}function wc(n,t,e,i,r,s=0,o=1){let a=n.rig,l=a.bones,f=a.infected,c=t.type?.slice(1),h=(t.chill>0?.42:t.rage>0?1.52:t.howl?1.25:1)*(c==="runner"?20.6:c==="brute"||c==="rex"?8.15:f?12.7:l.weapon?13.55*o:11.9);a.blend+=((t.walk?1:0)-a.blend)*(1-Math.exp(-r*16));let d=a.blend*(1-s),p=Math.sin(e*3.15+t.id);a.cycle+=r*h;let m=a.cycle+t.id*.79,x=Math.sin(m),g=Math.cos(m),y=1-Zi(i-(t.fired??-10),0,f?.45:.19),v=1-Zi(i-t.lastHit,0,.24);l.pelvis.position.set(-y*(f?-.072:.048),.735+.006*p-d*(.016+.034*g*g),0),l.pelvis.rotation.set(.025*d*g,.11*d*x,0),l.spine.rotation.set((f?.13:.035)*Math.sin(m*.5)*d+.04*v,-x*d*.178+(f?.22:.03)*y,(f?-.135:-.021)-(f?.23:.12)*d+y*(f?-.26:.078)+.19*v+p*.018),l.head.rotation.set(f?.09*Math.cos(t.id):0,-.066*x*d+.09*p,.1*d+(f?.038:0)-.06*v);for(let M of[-1,1]){let T=M*x*d,S=Math.max(0,g*M)*d,_=.08+S*(f?.91:.78)+s*.43;l["thigh"+M].rotation.z=.048+T*(f?.68:.57)+.43*_+M*.041*(f?1:0),l["shin"+M].rotation.z=-_,l["foot"+M].rotation.z=.48*_-.52*T-.18*S,l["shoulder"+M].rotation.set(M*(.07*v+.38*s),(t.type==="0inf"||t.type==="0at"?-.015:-.12)*T,f?-.26-.43*T+.21*Math.sin(e*3+t.id+M)+y*.58-s*.86:-.035*T+.039*y-s*.81),l["forearm"+M].rotation.z=f?.09+.34*T-.22*y:.036*T}if(l.weapon&&B3(a,t,i,p,d,y,v,s),f&&k3(c,l,x,d,y,e,s),c==="howl"&&t.screamed!=null){let M=Math.sin(Math.PI*$t((i-t.screamed)/.76,0,1))*(1-s);l.head.rotation.z+=.37*M,l.spine.rotation.z+=.29*M,l.shoulder1.rotation.z+=.61*M,l["shoulder-1"].rotation.z+=.75*M}n.position.y=c==="runner"?O3(a,t,i,d,p,v,y,s)*(1-s):0,n.rotation.z=s*1.48,n.position.x=-s*.29}function G3(n,t){return $t((n-t)/.46,0,1)**1.45}function V3(n,t,e){let i=n.attributes.position,r=0;for(let s=0;s<i.count;s++){let o=i.getY(s);o>.27&&(r=Math.max(r,(.79*i.getX(s)+.91*i.getZ(s))/t+.79*o))}return e===2?Math.min(1.437,r*.583):Math.min(1.99,r*.812)}function H3(n,t,e,i,r){let s=n.userData.segments||[n.attributes.position.count],{position:o,normal:a,color:l,uv:f}=n.attributes,c=[],u=[],h=[],d=[],p=1/t,m=new N(.79*p,.79,.91*p).normalize(),x=0,g=oe(8182);function y(w){let A=o.getX(w),R=o.getY(w),C=o.getZ(w),L=e+.225*(x-.5)-(.79*A+.91*C)*p-.79*R,U=b?1:L;return[A,R,C,a.getX(w),a.getY(w),a.getZ(w),l.getX(w),l.getY(w),l.getZ(w),f.getX(w),f.getY(w),U]}function v(w,A){let R=w[11]/(w[11]-A[11]),C=w.map((U,O)=>U+(A[O]-U)*R),L=.017+.035*Math.sin(17*C[0]+21*C[2])+.026*Math.sin(33*C[1]+13*C[0]);return C[0]-=L*m.x,C[1]-=L*m.y,C[2]-=L*m.z,C[11]=0,C}function M(w,A=!1){let[R,C,L,U,O,F,W,G,j,Z,it,wt]=w;if(c.push(R,C,L),A){u.push(...T);let Y=(.009+.029*x)*(w[3]||.6);h.push(Y*1.36,Y,Y*.819),d.push(.126+.074*Math.sin(1.62*R+L+x*7),.7+.12*Math.cos(C*3-L))}else{let at=1-$t(1-wt*1.54,0,1)*(.78+.17*Math.sin(16*R+9*C+14*L));h.push(W*at,G*at**1.22,j*at**1.45),u.push(U,O,F),d.push(Z,it)}}let T;function S(w,A,R){let C=new N().fromArray(w),L=new N().fromArray(A),U=new N().fromArray(R),O=L.sub(C).cross(U.sub(C)).normalize();O.dot(m)<0&&O.negate(),T=O.addScaledVector(m,.13).normalize().toArray(),M(w,!0),M(A,!0),M(R,!0)}let _=0,b=!1;for(let w of s){x=g(),b=!0;for(let R=_;R<w;R++)if(o.getY(R)>.264){b=!1;break}let A=[];for(let R=_;R<w;R+=3){let C=[y(R),y(R+1),y(R+2)];if(C.every(F=>F[11]>=0)){M(C[0]),M(C[1]),M(C[2]);continue}if(C.every(F=>F[11]<0))continue;let L=[],U,O;for(let F=0;F<3;F++){let W=C[F],G=C[(F+1)%3];W[11]>=0?(L.push(W),G[11]<0&&L.push(O=v(W,G))):G[11]>=0&&L.push(U=v(W,G))}U&&O&&A.push([U,O]);for(let F=1;F<L.length-1;F++)M(L[0]),M(L[F]),M(L[F+1])}if(A.length&&!i){let R=[0,0,0];for(let[O]of A)for(let F=0;F<3;F++)R[F]+=O[F]/A.length;R[1]>.42&&r.push(A[0][0]);let C=Math.min(.48,Math.max(...A.map(([O])=>Math.hypot(O[0]-R[0],O[1]-R[1],O[2]-R[2])))),L=(O,F,W,G)=>{let j=[0,0,0,G],Z=C*W;return j[0]=R[0]+F*(O[0]-R[0])-Z*m.x,j[1]=R[1]+F*(O[1]-R[1])-Z*m.y,j[2]=R[2]+F*(O[2]-R[2])-Z*m.z,j},U=L(R,0,.724,.081);for(let[O,F]of A){let W=L(O,.83,.13,.74),G=L(F,.83,.13,.71),j=L(O,1,0,1.32),Z=L(F,1,0,1.27);S(U,W,G),S(W,j,Z),S(Z,G,W)}}_=w}let E=new We;for(let[w,A,R]of[["position",c,3],["normal",u,3],["uv",d,2],["color",h,3]])E.setAttribute(w,new Yt(A,R));return E}function W3(n,t,e,{rod:i,box:r,ball:s}){let o=oe(82+n.slot),a=new N(.79/n.rad,.79,.91/n.rad).normalize();for(let l=0;l<e.length;l+=Math.max(1,Math.floor(e.length/38))){let[f,c,u]=e[l];if(f<-.1&&u<-.1)continue;let h=(d,p=0)=>[f+d*a.x+.91*p,c+d*a.y,u+d*a.z-.79*p];if(n.side===2)i(h(-.12),h(.14,.1),.057,8856858,.01,3),l%4===0&&s(...h(.124,.096),.065,.074,.063,16599308,-2);else{let d=o(),p=o(),m=o();r(...h(-.039),.072+d*.179,.059+.071*p,.053+.1*m,l%2?3354411:4471601,1,[p,m,-d]),d>.51&&(i(h(-.181),h(.119),.021,4862242,.018,1),i(h(.119),h(.157,p*.188),.017,5520433,.011,1)),l%5===0&&i(h(-.019,-.018),h(.072,.022),.016,n.side===1?7720959:16740387,.009,-2)}}}var S1=new WeakMap,Tc=n=>n.build||n.sleep?0:n.hp<=.33*n.max?2:n.hp<=.68*n.max?1:0;function P0(n,t,e){if(!e)return n;S1.has(n)||S1.set(n,[]);let i=S1.get(n);if(i[e])return i[e];let r=n.clone(),s=t.rad,o=V3(r.children.find(f=>f.isMesh).geometry,s,e),a=[];r.traverse(f=>{f.name.startsWith("bridge:")&&(f.visible=!1),f.name==="radar"&&e===2&&(f.rotation.x=.86,f.position.y*=.61),f.name==="rotor"&&e===2&&(f.visible=!1),!(!f.isMesh||f.parent!==r)&&(f.geometry=H3(f.geometry,s,o,f.material.isMeshBasicMaterial,a),f.geometry.attributes.position.count||(f.visible=!1))});let l=ye("wound"+t.id+e,({rod:f,box:c,ball:u})=>{W3(t,e,a,{rod:f,box:c,ball:u});let h=oe(334+t.slot*77+e);for(let d=0;d<e*11;d++){let p=(.06+.89*h())*s,m=(.72+.29*h())*s,x=.32+h()*.74;t.side===2?(f([p,x,m],[p+.22,x*.65,m+.24],.084,10238253,.018,3),u(p,x,m,.12,.12,.12,16731926,-2)):(c(p,.18,m,.25+h()*.3,.15+.22*h(),.14+h()*.37,d%2?4731430:2369066,1,[h(),h(),h()]),f([p,.21,m],[p+.22*h(),x,m+.12],.024,3286561),d%3===0&&f([p,.23,m],[p-.11,.25,m+.17],.022,t.side===1?7722751:16742187,.009,-2))}});return r.add(l.clone()),i[e]=r,r}function X3(n){let e=new zn(new gi,new Sn({roughness:.88,metalness:.32}),768),i=new Qe,r=new Xt;return e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,n.add(e),s=>{let o=0;for(let a=s.scars.length-1;a>=0&&o<768;a--){let l=s.scars[a],f=s.clock-l.t;if(s.known[xe(l)]!==2||f>24)continue;let c=l.r,u=oe(37+Math.round(l.x*40+l.y*130)),h=Math.min(1,(24-f)/4);for(let d=0;d<(c>1?32:12)&&o<768;d++){let p=u()*6.283,m=.44+u()*.76,x=Math.min(1,f/m),g=c*(.32+u()*.92)*x,y=(1-x)*c*(.74+x*3.8),v=c*(.04+u()*.092)*h;i.position.set(l.x+Math.cos(p)*g,v*.53+y,l.y+Math.sin(p)*g),i.scale.set(v*(.9+u()*2.6),v,v*(.42+u())),i.rotation.set(p+x*7,u()*3+x*6,p*.46+x*4),i.updateMatrix(),e.setMatrixAt(o,i.matrix),e.setColorAt(o++,r.setHex(d%3===0?7886663:d%4?3749432:7634045))}}e.count=o,e.visible=o>0,o&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var q3=.727,Ze=Math.sin(q3),wi=Math.cos(q3);function Y3(n,t,e){let i=Math.max(t/64,e/(44*Ze),Math.min(t/(t<600?13:21),e/13)*n.z),r=t/(2*i),s=e/(2*Ze*i),o=.345*$t((n.z-.48)*2.25,0,1),a=Math.cos(o),l=Math.sin(o),f=r*a+s*l,c=s*a+r*l;Object.assign(n,{w:t,h:e,dx:r,dy:s,u:i,a,b:l,extentX:f,extentY:c}),n.x=$t(n.x,r*.88,64-r*.88),n.y=$t(n.y,s*.88,44-s*.88)}function Z3(n,t,e=0){let i=t.x-n.x,r=t.y-n.y;return K(n.w/2+(i*n.a-r*n.b)*n.u,n.h/2+((i*n.b+r*n.a)*Ze-e*wi)*n.u)}function j3(n,t){let e=(t.x-n.w/2)/n.u,i=(t.y-n.h/2)/(Ze*n.u);return K(n.x+e*n.a+i*n.b,n.y-e*n.b+i*n.a)}var Nw=(wi*wi-Ze*Ze)/(2*Ze*wi);function $3(){let n=oe(270468),t=256,e=new Uint8Array(t*t*4),i=o=>{let a=Float32Array.from({length:o*o},n);return(l,f)=>{l*=o/t,f*=o/t;let c=Math.floor(l),u=Math.floor(f),h=(c+1)%o,d=(u+1)%o,p=l-c,m=f-u;return p*=p*(3-2*p),m*=m*(3-2*m),((1-p)*a[u*o+c]+p*a[u*o+h])*(1-m)+((1-p)*a[d*o+c]+p*a[d*o+h])*m}},r=[4,9,18,36,72,144].map(i);for(let o=0;o<t*t;o++){let a=o%t,l=Math.floor(o/t),f=0,c=0;for(let u=0;u<6;u++){let h=r[u](a,l);f+=h*.52**u,u>1&&(c+=h*.54**(u-2))}e[o*4]=Math.round(f*124),e[o*4+1]=Math.round(c*127),e[o*4+2]=Math.floor(n()*256),e[o*4+3]=255}let s=new qs(e,t,t,Mi);return s.wrapS=s.wrapT=Ws,s.minFilter=ep,s.magFilter=Bn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var w1=[[20.19,17.12,1.31,.68],[13.47,40,.48,.51],[5.77,35,.72,.447]],J3={blast:1.18,shell:.85,lob:.87,bullet:.53,missile:.62},Lh=6;function K3(n,t,e){e.fill(0);let i=0;function r(s){return Math.abs(s.x-t.x)<t.extentX+3&&Math.abs(s.y-t.y)<t.extentY+3&&n.known[xe(s)]===2}for(let s=n.fx.length-1;s>=0&&i<12;s--){let o=n.fx[s],a=n.clock-o.t,l=Math.min(o.life,o.kind==="blast"?.51:.155);!J3[o.kind]||a>=l||a<0||!r(o)||(e.set([o.x,o.y,o.air?2.5:o.h||.74,J3[o.kind]*(1-a/l)**2],i),i+=4)}for(let[s,o,a,l]of w1)r({x:s,y:o})&&(e.set([s,o,a,l*(.9+.13*Math.sin(n.clock*15+o))],i),i+=4);return i/4}var Q3=`
 uniform sampler2D weather;
 uniform vec4 flames[${Lh}];
 uniform vec4 site;
 uniform vec2 span;
 uniform float elapsed;
 const float pitchS=${Ze},pitchC=${wi},rise=${Nw};
 vec3 harbour(vec3 lit,float z){
   vec2 plane=(coord-.5)*span;
   vec2 ahead=site.wz;
   float distanceToPlane=74.-z;
   vec2 p=site.xy+plane.x*vec2(site.z,-site.w)+ahead*(distanceToPlane*pitchC-plane.y*pitchS);
   float h=distanceToPlane*pitchS+plane.y*pitchC;
   // Broad banks of ash cast cool patches beneath the warm late sun.
   vec2 cloud=(p-h*vec2(1.069,.724)+vec2(-.13,.048)*elapsed)*.022;
   float cover=texture2D(weather,cloud).r+.22*texture2D(weather,cloud*2.721).g;
   float shaft=smoothstep(.372,.791,cover);
   float level=dot(lit,vec3(.2126,.7152,.0722));
   float mid=smoothstep(.021,.175,level);
   vec3 sun=mix(vec3(.56,.738,.84),vec3(1.58,1.245,.972),shaft);
   lit*=mix(vec3(.96,1.,1.04),sun,.57+mid*.43);
   if(abs(h)<.009&&p.x>0.&&p.x<64.&&p.y>0.&&p.y<44.){
     vec2 q=p*vec2(.084,.151);
     vec3 grit=texture2D(weather,q*2.714).rgb;
     float road=min(min(abs(p.y-30.)*.69,abs(p.y-10.)),min(abs(p.y-38.),min(abs(p.x-18.),abs(p.x-46.))));
     float pave=1.-smoothstep(1.25,1.82,road);
     float field=texture2D(weather,q).r*.61+texture2D(weather,p*.052+.332).g*.24+grit.g*.15;
     float pool=field+.082*pave+.043*(grit.b-.5);
     float wet=smoothstep(.649,.698,pool);
     float damp=smoothstep(.4,.677,pool);
     lit*=1.-damp*vec3(.4,.314,.264);
     if(wet>.008){
       // Reflections trace the depth of the visible scene only. The sky
       // replaces samples outside the frame and at unresolvable cuts.
       vec3 sky=mix(vec3(.163,.255,.329),vec3(.531,.49,.388),shaft*shaft);
       vec3 bounced=sky;
       vec2 ripples=(grit.gb-.5)*.077;
       for(int j=1;j<=14;j++){
          float f=float(j),y=.036*f+.016*f*f;
          vec2 sampleUV=coord+(vec2(0.,y)+ripples*(.36+.97*y))/span;
          if(sampleUV.y>=1.)break;
          float gap=depth(sampleUV)-z-rise*y;
          if(gap<=.004){
            float visible=(1.-smoothstep(.30,1.9,-gap))*smoothstep(.0,.035,1.-sampleUV.y);
            bounced=mix(sky,color(sampleUV)*.76,visible);
            break;
          }
       }
       float reflectance=.175+.083*shaft+.096*(grit.g-.5);
       lit=mix(lit,mix(lit*.51,bounced,reflectance),wet);
       lit+=vec3(.025,.031,.038)*smoothstep(.58,.68,pool)*(1.-wet);
     }
   }
   vec3 bounce=vec3(0.);
   for(int i=0;i<${Lh};i++){
     vec4 lamp=flames[i];
     if(lamp.w<=0.)break;
     vec3 delta=vec3(p,h)-lamp.xyz;
     float fall=max(0.,1.-dot(delta,delta)*.237);
     bounce+=vec3(1.,.483,.198)*fall*fall*lamp.w;
   }
   lit+=(lit*.84+vec3(.29,.192,.125))*min(bounce,vec3(1.28));
   // A restrained wash into distant smoke, fixed to the upper edge.
   return mix(lit,vec3(.30,.348,.376),.054*smoothstep(.67,1.,coord.y));
 }`;function ty(n){let t=new pn({transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`varying vec2 v;varying vec3 ink;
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
 }`}),e=new zn(new Le(1,1),t,384);e.instanceMatrix.setUsage(Xo),e.frustumCulled=!1,e.renderOrder=2,n.add(e);let i=new Qe,r=new Xt;return i.rotation.x=-Math.PI/2,(s,o)=>{let a=0,l=new Set(o.ids),f=o.hoverRole&&new Set(o.roster||o.ids);for(let{unit:c}of s.values()){if(!c||c.hp<=0||a===384)continue;let u=ut(c);if(!l.has(c.id)&&!(f?.has(c.id)&&o.hoverRole===c.type)&&!c.sleep&&!(c.team&&(u.side!==2||u.house))&&!(c.rage>0&&u.body!=="inf"))continue;let h=2*(u.rad+.11)/.83;i.position.set(c.x,.057,c.y),i.scale.setScalar(h),i.updateMatrix(),e.setMatrixAt(a,i.matrix),e.setColorAt(a,r.setHex(f?.has(c.id)&&o.hoverRole===c.type?16766581:c.rage>0?16730391:c.team?16736852:7667660)),a++}e.count=a,e.visible=a>0,a&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}var T1=new WeakMap;function ey(n){if(!T1.has(n)){let t=new oi().setFromObject(n);T1.set(n,Math.max(.1,t.max.y))}return T1.get(n)}function Uw(n,t,e){let i=$t(1-t/(n.key==="hq"?n.time*.7125:n.time),0,1);return e*(.044+.956*i)}function ny(n,t){let e=n.clone(),i={tint:{value:new Xt},seconds:{value:0},front:{value:-1},bio:{value:Number(Tt[t.side].swarm||!1)}},r=new pn({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 world;varying vec3 n;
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
  }`});return e.traverse(s=>{s.isMesh&&(s.material=r,s.castShadow=s.receiveShadow=!1,s.renderOrder=4)}),{mesh:e,mat:r,uniforms:i}}function iy(n,t,e,i){let r=ny(n,e),s=new Ni(new N(0,-1,0),0),o=new Map,a=new Map,l=ey(n);return i.add(r.mesh),t.traverse(f=>{if(!f.isMesh)return;let c=f.material;if(a.set(f,c),!o.has(c)){let u=c.clone();u.onBeforeCompile=c.onBeforeCompile,u.clippingPlanes=[s],u.clipShadows=!0,o.set(c,u)}f.material=o.get(c)}),r.uniforms.tint.value.setHex(Tt[e.side].color),{update(f,c){let u=Uw(e,f,l);s.constant=u,r.uniforms.seconds.value=c,r.uniforms.front.value=u,r.mesh.rotation.copy(t.rotation),r.mesh.scale.copy(t.scale);for(let h of r.mesh.children)h.name==="radar"&&(h.rotation.y=c*.86)},dispose(){i.remove(r.mesh),r.mat.dispose();for(let[f,c]of a)f.material=c;for(let f of o.values())f.dispose()}}}var ls;function ry(n,t,e,i){let r=e.plan,s=e.cursor;if(ls&&(!r||ls.d!==r||!s)&&(n.remove(ls.mesh),ls.mat.dispose(),ls=null),!r||!s)return;if(!ls){let f=Or(r);ls={...ny(f,r),d:r,height:ey(f)},n.add(ls.mesh)}let{mesh:o,uniforms:a}=ls;o.rotation.y=-.33,o.position.set(s.x,.025,s.y),a.seconds.value=i;let l=or(t,0,r,s);return a.tint.value.setHex(l?16721173:2490326),ls.height}var Ec=[-1,1],Rn=4342849,Fw=2434853,yo=7630438,En=13089190,Ac=3758679;var A1=14142389;function fa({put:n,box:t},e,i,r,s,o,a){let l=oe(e);for(let f=0;f<a;f++){let c=i+(l()-.5)*s,u=r+(l()-.5)*o,h=.038+l()**2*.152,d=[l()*.77,l()*6,l()*.52];f%4===0?t(c,.043,u,h*1.74,.054,h*.85,f%3===0?9457465:5261632,1,d):n(new $n(1,0),c,h*.21,u,h*.91,h*.48,h*.7,f%2?yo:En,d,28)}}function sy({box:n,rod:t},e,i,r,s,o,a,l=!1){let f=oe(4587+a*263);for(let c of Ec)n(e,i+c*o*.5,r,s+.084,.064,.114,c===1?Rn:yo,28),n(e+s*.5*c,i,r,.045,o,.072,Rn,1);for(let c=-2;c<=2;c++)n(e+c*s/6,i,r,.019,o,.033,Rn,1);n(e,i+.09,r,s,.026,.048,Rn,1);for(let c=0;c<6;c++){let u=e+s*(c-2.5)/6;f()<.73&&n(u,i+o*.25+.046,r-.018,s/6-.01,o*.5-.114,.016,f()>.28?5136735:2700343,1),f()<(l?.81:.43)?n(u,i-o*.25+.04,r-.018,s/6-.01,o*.5+.053,.017,f()>.4?3357755:1515556,1):c%2&&t([u,i-o*.48,r],[u-.092,i-.032,r+.11],.012,Rn)}}function E1(n,t,e,i,r,s,o){let a=oe(o),l=tn(n),f=[[t,e],[t+r,e],[t+r,e+.15*s]];for(let c=1;c<=13;c++){let u=c/13,h=t+r*(1-u),d=e+s*(.09+.85*u+.16*(a()-.46));f.push([h,d]),c%3===1&&(n.rod([h,d-.09,i],[h+.013,d+.17,i],.011,Rn),n.rod([h+.013,d+.17,i],[h+.159,d+.23,i+.039],.011,Rn))}l(f,i,.109,En,28,.004)}function oy({box:n,rod:t},e,i,r){for(let s of Ec){t([e+s*.22,i+.043,r-.116],[e-s*.22,i+.295,r-.116],.014,Rn),t([e+s*.22,i+.043,r+.116],[e-s*.22,i+.295,r+.116],.014,Rn);for(let o of Ec)t([e+s*.22,i+.047,r+.108*o],[e+s*.22,i+.047,r+.136*o],.045,Fw,.045,1,10)}n(e,i+.312,r,.731,.042,.306,Rn,1),n(e,i+.351,r,.69,.052,.276,9213050,7),n(e-.241,i+.391,r,.165,.042,.275,A1,7,[0,0,-.13])}function ay(n){let{box:t,rod:e,tube:i}=n;t(0,.067,-.086,3.894,.134,1.726,yo,28),t(-1.109,1.15,-.866,1.596,2.145,.119,En,27),t(-1.879,1.258,-.112,.132,2.43,1.58,En,26),t(-1.081,1.347,-.107,1.621,.123,1.609,En,28);for(let r=0;r<10;r++)t(1.164-r*.142,.192+r*.12,-.491,.16,.075,.5,10065037,28),r%3===0&&t(1.164-r*.142,.348+r*.12,-.23,.023,.384,.019,Rn,1);e([1.206,.497,-.23],[-.132,1.659,-.23],.016,Rn),E1(n,-.372,.108,-.871,2.231,2.19,83),E1(n,-1.892,2.215,-.886,1.773,.536,17),t(-1.762,1.303,.578,.244,2.399,.162,En,26),t(-.484,1.179,.578,.269,2.164,.173,En,26);for(let r=0;r<2;r++){let s=r*1.228;t(-1.129,.323+s,.583,1.091,.397,.154,En,26),sy(n,-1.122,.888+s,.608,.991,.668,r+2),t(-1.117,1.29+s,.566,1.341,.127,.203,En,28)}t(-1.142,2.547,-.087,1.524,.138,1.67,En,28,[.013,0,-.036]),t(-1.149,2.67,-.862,1.538,.109,.109,yo,28),t(-1.875,2.743,-.149,.102,.233,1.478,En,28),t(-.34,1.747,-.073,.097,.724,1.388,12369076,27),t(1.803,.587,-.428,.136,.948,.914,En,26),t(1.525,.492,.521,.683,.723,.163,En,27,[0,0,-.097]);for(let r=0;r<11;r++){let s=.077+r*.154;e([s,1.209,-.815],[s,.784-.335*Math.sin(r*.219),-.047],.015,Rn)}t(.826,.509,-.095,1.291,.116,.674,9736845,28,[.31,.126,-.427]);for(let r of Ec){let s=-1.823+r*.044;e([s,.13,.745],[s,2.428,.745],.031,Ac);for(let o=0;o<4;o++)i(s,.291+.46*o,.745,.037,.035,Rn,.037,10,1)}for(let r of Ec){let s=-.327+r*.94;t(s,.745,.79,.049,1.242,.055,Ac,1),e([s,.993,.788],[s-.232,1.286,.788],.019,Rn)}t(-.322,1.325,.497,2.017,.073,.88,8356983,23,[.034,0,-.035]),t(-.322,1.424,.932,2.018,.283,.062,Rn,1,[0,0,-.035]),t(-.327,1.425,.972,1.787,.268,.021,15330273,29,[0,0,-.035]),t(-1.756,1.594,.809,.355,.701,.069,Ac,1);for(let r=0;r<3;r++)t(-1.756,1.682,.853,.054,.264,.021,A1,-1,[0,0,r*Math.PI/3]);oy(n,-.756,.131,.512);for(let r=0;r<3;r++){let s=.799+.142*r;i(s,.363,.392,.063,.46,r%2?Ac:Rn,.064,12,1),i(s,.628,.392,.061,.071,A1,.017,12,1)}t(.339,.204,.594,.411,.323,.323,Ac,1,[.08,.281,.075]),t(1.498,.178,.834,.748,.068,.118,Rn,1,[0,-.091,-.199]),fa(n,7773,1.136,.312,1.245,1.136,58),fa(n,391,-.961,.808,1.523,.294,19)}function ly(n){let{box:t,rod:e,tube:i}=n;t(0,.089,0,5.833,.178,2.791,yo,28),t(-1.42,1.66,-1.258,2.793,3.113,.143,En,27),t(-2.793,1.719,.013,.115,3.246,2.665,En,26);for(let r=0;r<3;r++){let s=.2+r*1.12,o=4.231-.884*r;t(-2.8+o/2,s,.021,o,.124,2.54,En,28);for(let l=0;l<3-r;l++){let f=-2.192+1.319*l;t(f,s+.183,1.254,1.321,.314,.14,12696496,26),sy(n,f,s+.686,1.229,1.141,.624,r*6+l),t(f-.613,s+.563,1.273,.129,1.093,.17,En,26),t(f,s+1.046,1.238,1.323,.143,.209,yo,28),l||oy(n,f,s+.074,.487)}let a=-2.8+o;for(let l=0;l<6;l++){let f=.4*l-1.093;e([a-.148,s,f],[a+.168+l*.017,s-.052,f],.016,Rn)}t(a-.239,s+.291,-.781,.121,.507,.906,En,27)}E1(n,-.078,.179,-1.276,2.916,2.943,702),t(-2.291,3.566,.017,1.065,.165,2.672,En,28),t(-2.179,3.748,-.011,.718,.297,.743,Rn,13),i(-2.195,3.931,.061,.267,.092,yo,.352,16,1),t(-1.872,1.457,1.408,1.709,.411,.049,16777215,32,[0,0,.043]);for(let r=0;r<4;r++){let s=-.839+.457*r;t(1.591,.837,s,2.422,.147,.418,En,28,[.072,.062,-.517])}t(1.667,.263,1.16,2.092,.137,.438,yo,28,[.29,.02,.132]),fa(n,2611,1.461,.046,2.515,2.472,104)}var ua=[-1,1],je=4671040,cs=2566435,Rc=2372407,fs=10107174,_o=12893616,R1=9794386,Ow=15326405;function cy({rod:n},t,e,i){for(let r of ua){let s=o=>[t,i,e*r+r*o];n(s(-.114),s(.066),i,cs,i,1,16),n(s(.065),s(.071),i*.73,je,i*.73,1,14),n(s(.071),s(.086),i*.472,R1,i*.417,1,12);for(let o=0;o<6;o++){let a=o*Math.PI/3,l=[t+.052*Math.cos(a),i+.052*Math.sin(a)];n([...l,r*(e+.086)],[...l,r*(e+.096)],.012,je,.013,1,5)}}}function kw(n){let{box:t,rod:e,tube:i}=n,r=tn(n);cy(n,-.85,.464,.241),cy(n,.95,.464,.241),t(0,.304,0,2.795,.211,.938,je,1),t(-.516,.844,0,1.693,1.159,1.082,14076331,26),r([[.34,.34],[.34,1.226],[.698,1.207],[1.083,.741],[1.373,.677],[1.402,.383]],0,.963,_o,11,.024),t(.846,.983,0,.037,.538,.906,Rc,1,[0,0,.631]);for(let s of ua){t(-.526,.685,.546*s,1.683,.158,.024,fs,1),t(-1.146,1.127,.55*s,.267,.308,.019,3757907,1);for(let o=0;o<3;o++)t(-1.146,1.127,.568*s,.052,.252,.019,_o,-1,[0,0,o*1.047]);t(-.381,1.105,.556*s,.901,.327,.02,Rc,1);for(let o of ua)t(-.381+.218*o,1.105,.57*s,.389,.273,.018,4411216,1);t(.624,.918,.494*s,.413,.429,.018,Rc,1),t(.553,.62,.492*s,.438,.123,.021,fs,1),e([.808,.784,.509*s],[.658,1.162,.507*s],.018,je),t(1.407,.561,s*.37,.026,.117,.174,9472894,1),t(.219,1.506,s*.277,.132,.081,.323,s===1?6105629:2704218,1)}t(1.414,.485,0,.024,.148,.503,cs,13),t(1.415,.313,0,.09,.11,.983,je,1,[.022,-.036,.07]),t(-.483,1.44,0,1.843,.041,1.118,11183514,25);for(let s=0;s<8;s++)t(-.87+.067*s,1.485,0,.038,.056,.483,je,13);t(-1.37,.974,.236,.025,.873,.476,8157026,25),t(-1.397,.947,-.681,.04,1.014,.501,_o,26,[0,-.091,-.018]),t(-1.415,.998,-.679,.062,.144,.51,fs,1,[0,-.091,-.018]),t(-1.404,.879,-.23,.019,.821,.415,cs,1),fa(n,71,.041,.654,2.491,.311,44)}function Bw(n){let{box:t,rod:e,tube:i,ball:r}=n,s=tn(n);s([[-2.58,.439],[-2.695,.746],[-2.441,1.043],[-1.908,1.365],[-.586,1.329],[-.019,1.055],[.431,.641],[-.017,.338],[-1.67,.18]],0,1.292,9339251,25,.046),s([[-2.652,.629],[-2.626,.835],[-2.491,1.033],[-1.929,1.38],[-1.541,1.365],[-1.743,.704]],0,1.325,Rc,1,.017);for(let a of ua){let l=a*.689;for(let f of[-2.235,-1.721])e([f,.716,l],[f+.119,f<-2?1.274:1.378,l],.028,_o,.036,1);e([-2.572,.693,l],[-1.531,.709,l],.033,_o,.034,1),e([-2.502,1.011,l],[-1.946,1.376,l],.037,_o,.037,1),e([-1.966,1.38,l],[-1.423,1.358,l],.033,_o,.038,1),t(-1.986,.515,l,.972,.149,.047,fs,1,[0,0,.101]),t(-1.072,.825,l,.908,.916,.063,cs,1);for(let f=0;f<3;f++)t(-1.294+f*.225,.605,l+.052*a,.174,.258,.071,5131584,7);t(-.274,.844,l,.574,.843,.121,9406328,25,[0,.095*a,-.103]),t(-.291,1.016,l+.073*a,.43,.275,.038,Rc,1),t(-.29,.641,l+.066*a,.55,.117,.03,fs,1),t(-1.038,.372,.763*a,1.132,.065,.307,je,1,[.047*a,0,.079]),e([-1.792,.243,.49*a],[-1.624,.109,.751*a],.055,je),e([-.19,.329,.42*a],[-.265,.132,.736*a],.055,je),e([-2.327,.089,.762*a],[.23,.113,.734*a],.052,je,.047,1,12),e([-2.514,.224,.766*a],[-2.325,.087,.76*a],.051,je),e([-1.384,1.334,.325*a],[.038,1.294,.293*a],.265,je,.206,1,16),e([-.204,1.31,.305*a],[.183,1.396,.306*a],.182,6834485,.152,1,16),e([.184,1.396,.306*a],[.19,1.398,.306*a],.124,cs,.119,1,16);for(let f=0;f<7;f++)t(-1.355+f*.081,1.41,.568*a,.041,.129,.023,cs,1,[0,0,-.272])}e([-2.699,.736,0],[-1.93,1.398,0],.03,je),r(-2.629,.518,.093,.263,.238,.241,je,1),e([-.162,.772,0],[.974,.654,.042],.444,6642511,.225,1,14),e([1.141,.473,.161],[2.705,.479,.49],.208,11510925,.096,11,14);for(let a=0;a<7;a++)e([.883,.522+a*.038,.046],[1.344,.344+.038*a,.201],.022,a%2?je:R1);for(let a of[1.74,1.962,2.159])e([a,.481,.161+(a-1.14)*.21],[a+.113,.481,.183+(a-1.14)*.21],.181-(a-1.74)*.087,fs,.177-(a-1.74)*.087,1,12);s([[2.317,.443],[2.694,.404],[2.878,1.27],[2.68,1.244]],.494,.105,fs,1,.009),t(2.332,.542,.357,.237,.055,1.165,je,1,[-.27,-.162,.07]);for(let a=0;a<3;a++)t(2.651,.852,.563,.076,.663,.046,cs,1,[0,0,a*1.047+.328]);e([2.653,.852,.414],[2.653,.852,.646],.072,je),i(-.94,1.655,0,.081,.392,je,.092,12,1);for(let a of[1.564,1.688,1.805])i(-.94,a,0,.227,.061,je,.204,12,1);for(let[a,l,f]of[[1.863,.616,.453],[-1.588,-.64,.265],[.388,-1.176,.426],[-.449,1.301,.482]]){let u=Math.hypot(a,l),h=(d,p=0)=>[-.94+d*a-p*l/u,1.811-d*f,d*l+p*a/u];for(let d of ua)e(h(.039,d*.038),h(.32,d*.079),.027,je);t(...h(.634),Math.hypot(u,f)*.709,.041,.194,3486770,1,[0,-Math.atan2(l,a),-Math.atan(f/u),"YXZ"]),t(...h(.953),.068,.047,.182,R1,1,[0,-Math.atan2(l,a),-Math.atan(f/u),"YXZ"])}fa(n,814,.036,.116,5.451,2.477,96)}function zw(n){let{box:t,rod:e,tube:i}=n;t(0,.081,0,4.789,.162,1.482,fy,28);for(let r of[-1.96,-.635,.805]){t(r,1.115,-.438,.128,1.965,.124,je,1,[.035,0,.025]),t(r,.319,-.397,.255,.413,.301,fy,28),t(r,.674,.043,.481,.962,.372,r>0?je:fs,1),t(r,.898,.254,.407,.384,.097,_o,1),t(r,.969,.311,.294,.105,.038,cs,1),t(r,.804,.316,.219,.047,.038,je,13);for(let s of ua)e([r+s*.195,1.051,.204],[r+s*.327,.459,.306],.019,cs),e([r+s*.327,.459,.306],[r+s*.241,.324,.326],.019,cs)}for(let r=0;r<14;r++)t(-2.24+r*.23,2.087,-.091,.229,.083,1.443,11905176,23,[.026,0,.038]);t(-.762,2.098,.623,3.223,.304,.073,fs,1),t(-1.129,2.118,.674,1.854,.277,.032,Ow,31);for(let r of ua){let s=r*.544;for(let o=0;o<8;o++)e([-2.235+o*.399,1.876,s],[-2.034+o*.399,2.051,s],.018,je);t(-.723,1.893,s,3.261,.053,.064,je),e([.813,1.908,s],[2.395,.406,s],.058,je)}t(1.628,1.263,-.015,2.012,.085,1.154,9864564,23,[.033,0,-.774]),t(1.65,1.352,.579,2.109,.265,.092,fs,1,[.059,0,-.78]),fa(n,913,1.616,.284,1.349,.719,43)}var fy=8485747;function uy(n){let t=n.x<32;switch(n.i){case 0:return t?null:ly;case 2:return t?Bw:null;case 3:return t?ay:null;case 6:return t?kw:null;case 7:return t?zw:null;default:return null}}var Cc=8864035,ui=3157032,Gw=2039839,fr=5065796,ha=9735031,Ti=7750709,C1=12629396,Dh=4610391,us=[-1,1];function hy(n,t,e,i,r,s,o){for(let a=0;a<e;a++){let l=t(),f=t(),c=.02+.18*t()**2;a%4===0?n.box(i+(l-.5)*s,c*.33,r+(f-.5)*o,c*1.7,c*.66,c*.88,a%8===0?Ti:ui,12,[.274,l*7,.12]):n.put(new $n,i+(l-.5)*s,.027+c*.16,r+(f-.5)*o,c,c*.43,c*.91,a%2===1?fr:ha,[.4,5*l,.64],10)}}function dy(n){let{box:t,rod:e,put:i}=n,r=tn(n),s=oe(4568);r([[-1.91,.22],[-1.92,.54],[-1.73,.649],[1.78,.71],[1.923,.58],[1.881,.218],[1.56,.173],[-1.51,.144]],0,1.22,5130556,11,.024),t(0,.585,0,3.68,.104,1.191,ui,13);for(let o of us){for(let l of us){let f=l*1.263,c=u=>[f,.263,u*o];e(c(.45),c(.68),.266,Gw,.26,13,24),e(c(.669),c(.692),.176,Ti,.16,11,20),e(c(.69),c(.709),.103,fr,.096,13,16);for(let u=0;u<6;u++){let h=u*1.0472;t(f+.13*Math.cos(h),.262+.13*Math.sin(h),.699*o,.031,.031,.024,ui,13)}}let a=.599*o;t(.03,.65,a,3.678,.078,.059,C1,11),t(.106,1.309,a,3.412,.099,.065,Ti,11,[.006,.004,.026]);for(let l=0;l<8;l++){let f=-1.794+l*.457;l>1&&!(o===1&&l===7)&&(t(f+.212,.484,a+.023*o,.436,.208,.054,l>2?Dh:Cc,11),t(f+.211,.591,a+.052*o,.434,.033,.015,C1,11)),!(l===1||l===2&&o===1)&&(e([f,.612,a],[f+.028+s()*.034,1.32+f*.021,a+.018*o],.034,l<3?ui:C1,.026,11,7),(l===4||l===6&&o<0)&&(t(f+.251,.992,a,.413,.575,.019,2569784,13),e([f+.064,1.179,a+.019*o],[f+.269,1.043,a+.019*o],.006,ha),e([f+.269,1.043,a+.019*o],[f+.392,.757,a+.019*o],.005,ha)),l<6&&(t(f+.138,.79,.388*o,.083,.447,.302,l<3?ui:4405039,7,[.04,0,.113+s()*.24]),t(f+.268,.694,.389*o,.225,.086,.295,ui,7)))}for(let l of[-1.813,1.81])e([l,.539,a],[l*.956,1.34,a],.046,fr,.035,11);t(1.925,.547,.482*o,.03,.113,.173,ui,13),e([1.933,.552,.505*o],[1.955,.552,.505*o],.045,ha,.049,11,12)}t(1.903,.279,0,.083,.098,1.253,fr,13),t(1.799,1.337,0,.066,.166,1.218,Dh,11),t(1.841,1.333,0,.034,.119,.862,2697506,13),e([1.902,.625,.079],[1.775,1.304,.057],.027,fr);for(let o=0;o<8;o++){let a=-1.563+o*.441;if(o===1||o===2)continue;let l=o===0?1.136:1.368+a*.024;t(a,l,0,.449,.077,1.261,o===0?Cc:o===3?ui:ha,11,[o===0?.33:0,0,o===0?-.341:.021]),o>2&&e([a,l+.031,-.595],[a,l+.031,.595],.022,fr,.023,11)}t(.64,1.456,.048,.801,.132,.839,8418904,11);for(let o=0;o<10;o++)t(.328+.064*o,1.53,.048,.026,.023,.675,ui,13);for(let o=0;o<4;o++){let a=-1.566+o*.269,l=[a-.078,1.105+s()*.15,.16];e([a,1.265,-.572],l,.024,Ti,.019,11),e(l,[a+.043,1.116,.61],.018,Ti,.02,11)}t(1.491,.708,.787,.063,1.114,.412,Dh,11,[0,.376,.153]),t(1.527,.974,.791,.071,.409,.369,ui,13,[0,.376,.153]),t(1.532,.148,.71,.375,.091,.32,ui,13),hy(n,s,78,-1.21,0,1.54,1.866)}function py(n){let{rod:t,box:e,tube:i,ring:r,put:s}=n,o=oe(754);e(0,.128,0,5.73,.246,2.684,fr,10);for(let l of us){let f=l*1.218;for(let c=0;c<5;c++){let u=-2.701+c*1.335,d=c===3&&l===1?.851:2.388;e(u,d*.5,f,.155,d,.165,ha,10);for(let p of us)e(u+.079*p,d*.5,f,.025,d,.179,Cc,11);if(c!==4&&(e(u+.666,.556,f,1.206,.644,.129,c===0?Cc:Ti,12),!(c===2&&l===1)&&(e(u+.666,1.081,f,1.208,.393,.143,ha,10),!(c===3&&l===1)))){e(u+.674,2.229,f,1.192,.19,.137,Ti,11);for(let p=0;p<5;p++){let m=u+.104+p*.267;c!==1&&p<4&&o()>.37&&e(m+.133,1.7,f,.256,.831,.011,2370603,13),t([m,1.28,f],[m+o()*.029,2.151,f],.018,ui)}e(u+.667,1.827,f,1.226,.035,.035,ui,11)}}for(let c=0;c<7;c++){let u=-2.6+c*.841,h=[u,3.104,0];if(c>3&&l===1||(t([u,2.279,f],h,.049,Ti,.043,11),t([u,2.29,f],[u,2.29,0],.036,fr),t([u,2.29,.593*l],[u,2.67,.593*l],.036,Ti),c===6||c===4||c===2&&l===1))continue;let d=new Le(1,1,32,6),p=d.attributes.position;for(let m=0;m<p.count;m++){let x=p.getX(m)+.5,g=p.getY(m)+.5,y=l===1?1-g:g,v=c===3?(.627+.347*o())*x*x:c===5?.301*y*x:0;p.setXYZ(m,.89*x,3.117-.84*y+.024*Math.cos(x*50.265)-v,l*1.355*y)}d.computeVertexNormals(),s(d,u-.043,0,0,1,1,1,c%3===0?Ti:6911351,void 0,11)}}for(let l=0;l<4;l++){let f=-1.947+l*.821;e(f,.406,.261,.662,.36,1.02,ui,10),t([f,.863,-.5],[f,.863,.759],.306,l===2?Cc:Dh,.306,11,16),t([f,.863,.751],[f,.863,.802],.232,fr,.217,13,16),t([f,.9,.05],[f,1.513,.05],.078,Ti,.079,11)}t([-2.3,1.486,.06],[1.118,1.486,.06],.107,Ti,.109,11);let a=2.016;i(a,2.253,-.384,.478,4.438,7422002,.342,24,12),i(a,4.481,-.384,.351,.13,ui,.359,24,11),i(a,4.552,-.384,.312,.014,1316374,.31,24,13);for(let l=0;l<7;l++)r(a,.719+l*.582,-.384,.46-l*.018,.027,fr);for(let l=0;l<15;l++)t([a-.159,.53+.257*l,.134],[a+.159,.53+.257*l,.134],.017,fr);for(let l of us)t([a+l*.158,.374,.134],[a+l*.158,4.251,.134],.021,Ti);for(let l=0;l<7;l++)e(.483+.147*l,.739-.036*l,.719,.16,.042,1.383,l%2===0?fr:Ti,11,[.574,.041,.104]);hy(n,o,159,.898,.677,3.923,1.574)}function my(n,t){let e=oe(713128),i=(o,a,l,f,c,u=0)=>{n.save(),n.translate(o,a),n.rotate(u),n.fillStyle=c,n.fillRect(-l/2,-f/2,l,f);let h=Math.floor(l*f*75);for(let d=0;d<h;d++)n.fillStyle=d%3?"#322e2887":"#483c3296",n.fillRect((e()-.5)*l,(e()-.5)*f,.016+e()*.064,.014+e()*.026);n.restore()},r="#e4d9b787",s="#d1a05193";for(let[o,a,l,f]of t){let c=Math.hypot(l-o,f-a),u=a===f,h=a===30?2.19:1.48,d=m=>u?Math.abs(m+o-18)<1.76||Math.abs(m+o-46)<1.76:Math.abs(m-10)<1.82||Math.abs(m-38)<1.82||Math.abs(m-30)<2.52;n.save(),n.translate(o,a),n.rotate(u?0:Math.PI/2);let p=n.createLinearGradient(0,-h,0,h);for(let[m,x]of[[0,"#201a17a0"],[.115,"#161a226e"],[.4,"#1c1c1d2a"],[.57,"#191e2035"],[.93,"#16182269"],[1,"#231d18a0"]])p.addColorStop(m,x);n.fillStyle=p,n.fillRect(0,-h,c,2*h);for(let m=.17;m<c;m+=.932){if(d(m))continue;let x=m%2<1?1:-1;for(let g of us){let y=g*(h-.206);if(e()<.88&&i(m,y,.87,.044,"#e4dfbc76"),e()<.86){let v=g*(h-.066);i(m,v,.906,.116,"#24231fd9"),i(m,v,.859,.084,e()<.21?"#887967aa":"#81796c7a")}}if(x===1&&e()<.85&&i(m,0,.761,.049,u?s:r),e()<.145){let g=x*(h-.34);i(m,g,.416,.244,"#1b191a");for(let y=0;y<7;y++)i(m-.169+y*.056,g,.024,.201,"#98928bd0")}}for(let m=0;m<15;m++){let x=e()*c,g=(e()-.5)*h*1.5;if(!d(x))for(let y of us)n.beginPath(),n.lineWidth=.032+e()*.038,n.strokeStyle="#211f2153",n.moveTo(x,g+y*.33),n.quadraticCurveTo(x+.867,g+y*.33,x+1.66,g+.237+y*.33),n.stroke()}n.restore()}for(let o of[18,46])for(let a of[10,30,38]){let l=a===30?2.21:1.466;for(let f of us)i(o+.665*f,a+(l+.237)*f,1.302,.093,r),i(o+1.853*f,a-.63*f,.092,1.217,r);for(let f=0;f<9;f++)e()<.16||i(o+(f-4)*.272,a-(l+.813),.162,.711,"#d3d3c394")}for(let o of[10,30])for(let a of[28.37,35.63]){let l=a<30?-1:1,f=o===10?1.39:2.12;for(let c of us)for(let u=0;u<5;u++)i(a+l*(u*.184),o+c*(f-.273),.093,.407,s,l*c*.51);i(a+l*1.102,o,.075,1.6*f,r)}for(let o=0;o<16;o++)i(7.224+o*.256,21.286,.093,.371,s,-.51);i(9.142,21.561,4.236,.08,r);for(let o=0;o<3;o++)i(11.437+o*.334,21.584,.189,1.22,r);for(let[o,a,l]of[[19.29,29.08,0],[42.897,30.98,Math.PI],[22.12,9.351,0],[39.132,10.692,Math.PI],[17.351,19.524,Math.PI/2]]){n.save(),n.translate(o,a),n.rotate(l),i(0,0,1.186,.116,r);for(let f of us)i(.46,.123*f,.489,.123,r,-f*.61);n.restore()}}function gy(){let n=Array.from({length:2},()=>new Un(320,1536)),t={value:new st},e=new Ui,i=new ko;i.projectionMatrix.identity();let r=new pn({uniforms:{slope:t},side:_i,vertexColors:!0,vertexShader:`uniform vec2 slope;
  varying vec3 c;
  void main(){
   vec3 p=(modelMatrix*vec4(position,1.)).xyz;
   vec2 q=p.xz+(p.y-.03)*slope;
   gl_Position=vec4((q.x-32.)/4.,1.-q.y/22.,.82-.23*p.y,1.);
   c=min(color.rgb*.36,vec3(.55));
  }`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"}),s={time:{value:0},eye:{value:new N},reflection:{value:n[0].texture},shade:{value:n[1].texture}},o=1/0;function a(d){d.updateWorldMatrix(!0,!0),d.traverse(p=>{if(!p.isMesh||!p.geometry.hasAttribute("color"))return;let m=new ge(p.geometry,r);m.matrixAutoUpdate=!1,m.matrix.copy(p.matrixWorld),m.frustumCulled=!1,e.add(m)})}function l(d,p,m){if(s.time.value=m,s.eye.value.set(p.b*wi,Ze,p.a*wi),Math.abs(o-p.b)<.024)return;let x=!Number.isFinite(o);o=p.b;let g=d.getRenderTarget(),y=d.getClearColor(new Xt),v=d.getClearAlpha();d.setClearColor(0,0);for(let M=0;M<(x?2:1);M++)M===1?t.value.set(31/29,21/29):t.value.set(p.b*wi/Ze,p.a*wi/Ze),d.setRenderTarget(n[M]),d.clear(),d.render(e,i);d.setRenderTarget(g),d.setClearColor(y,v)}let f=new pn({uniforms:s,vertexShader:`varying vec2 p;void main(){
    vec4 w=instanceMatrix*vec4(position,1.);
    p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;
  }`,fragmentShader:`varying vec2 p;
  uniform float time;
  uniform vec3 eye;
  uniform sampler2D reflection,shade;
  vec2 hash(vec2 p){
    vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.xx+v.yz)*v.zy)*2.-1.;
  }
  vec2 waves(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*f*(f*(6.*f-15.)+10.);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  void main(){
   float t=time;
   vec2 uv=vec2((p.x-28.)*.125,1.-p.y/44.);
   vec2 longwave=waves(p*vec2(.71,2.08)+vec2(t*.19,-t*.39));
   vec2 q=mat2(.96,.28,-.28,.96)*p+.072*longwave;
   vec2 cap=waves(q*vec2(5.,21.)+vec2(.11,-.83)*t);
   vec2 chop=waves(q*vec2(2.63,8.2)+vec2(-.25,.86)*t+.51*longwave);
   vec2 r=longwave*.072+chop*.107+cap*.055+.026*waves(p*vec2(23.,52.)+t);
   vec3 normal=normalize(vec3(r.x,1.,r.y));
   vec3 bounce=reflect(-eye,normal);
   float fres=.075+.86*pow(clamp(1.-dot(eye,normal),0.,1.),4.);
   float bank=min(min(3.-abs(p.x-32.),abs(p.y-8.)),min(abs(p.y-12.),min(abs(p.y-27.),abs(p.y-33.))));
   float wake=1.-smoothstep(.012,.43,bank+.095*longwave.x);
   vec2 delta=vec2(r.x*.089,-r.y*.091);
   vec4 mirror=texture2D(reflection,uv+delta);
   float sh=texture2D(shade,uv+delta*.062).a;
   vec3 sky=mix(vec3(.19,.334,.41),vec3(.84,.878,.859),clamp(1.-bounce.y,0.,1.));
   vec3 bed=mix(vec3(.012,.023,.022),vec3(.021,.073,.071),smoothstep(.14,1.95,bank+.29*chop.x));
   vec3 water=bed*(.84+.22*longwave.x+.23*chop.y+.14*cap.x);
   water*=1.-.67*sh;
   water=mix(water,mix(sky,mirror.rgb*.75,mirror.a),fres+.055);
   water*=1.-.69*mirror.a;
   float sun=max(dot(bounce,normalize(vec3(-.46,.57,-.74))),0.);
   water+=(1.-sh)*(1.-mirror.a)*vec3(1.,.82,.54)*(.18*pow(sun,34.)+1.25*pow(sun,420.));
   water+=vec3(.18,.204,.17)*wake*smoothstep(.06,.85,cap.y+.33*chop.x+.25*longwave.x)*(.96-.56*sh);
   gl_FragColor=vec4(water,1.);
   #include <colorspace_fragment>
  }`}),c=Qr.tiles.flatMap((d,p)=>d===2?[no(p)]:[]),u=new Le(1.001,1.001);u.rotateX(-Math.PI/2);let h=new zn(u,f,c.length);return c.forEach(({x:d,y:p},m)=>h.setMatrixAt(m,new ie().makeTranslation(d,.034,p))),{mesh:h,register:a,refresh:l,dispose(){for(let d of n)d.dispose();e.clear(),r.dispose(),f.dispose(),u.dispose(),h.dispose()}}}var Ai=8996146,Vw=12818256,hs=6448486,D0=2631464,Hw=10263439,Mo=5723730,Nh=13879469,L0=2633006,vo=[-1,1];function xy(n,t){let{box:e,rod:i,tube:r,ring:s}=n,o=t==="washout",a=t==="deck";if(e(0,.135,0,1.989,.253,.352,Hw,10),e(0,.244,0,2.001,.047,.381,7829877,10),a){for(let l of[-.941,-.381,.381,.941])e(l,.396,0,.057,.362,.076,hs,13),e(l,.31,.046,.098,.128,.036,L0,13);for(let l of vo)e(0,.418,.086*l,2,.121,.042,8882304,11);e(0,.593,0,2,.054,.081,Mo,13);for(let l=0;l<6;l++)e((l-2.5)*.33,.444,.114,.125,.067,.015,l%2?12158005:Nh,13,[0,0,.09])}else{for(let l=0;l<6;l++)e(-.825+l*.33,.088,.174,.258,.173,.064,6898991,13);for(let l of vo){let f=.543*l;s(f,.157,.289,.201,.064,2368033,[0,0,.1]);for(let c=0;c<9;c++){let u=c*Math.PI*2/9;e(f+.263*Math.cos(u),.157+.263*Math.sin(u),.288,.029,.053,.104,D0,13,[0,0,u])}i([f,.348,.361],[f,.306,.026],.016,hs),r(f,.298,.031,.076,.109,D0,.075,10,13),r(f,.366,.031,.092,.039,Ai,.092,12,13)}o?i([-.994,.51,0],[.23,.083,.344],.022,Ai,.022,13):(e(-.965,.36,0,.067,.233,.078,Mo,13),e(.11,.385,0,.065,.259,.075,Mo,13),i([-1,.504,0],[1,.504,0],.024,Ai,.024,13))}}function yy(n){let{box:t,rod:e,tube:i,ring:r}=n;tn(n)([[-1.95,-.452],[-2.18,.315],[-1.83,.301],[-1.762,.227],[-.91,.271],[.355,.317],[1.704,.436],[2.206,.602],[1.758,-.311]],0,1.238,8406317,11),t(0,.348,0,3.326,.077,1.249,4866359,13),t(-.352,.623,.05,1.566,.61,.987,9472375,11),t(.017,1.117,.04,.986,.439,1.03,4737345,13),t(.017,1.185,.04,1.02,.273,1.074,1581091,13),t(.014,1.358,.04,1.204,.073,1.148,11906972,11);for(let o of vo){for(let a=0;a<4;a++)t(-.485+a*.33,1.173,o*.543+.04,.032,.309,.043,11249295,13);for(let a=0;a<3;a++)t(.53*o,1.167,.04+(a-1)*.493,.057,.325,.033,Nh,13);for(let a=0;a<5;a++){let l=-1.659+a*.776;a===1&&o>0||(e([l,.273,.632*o],[l,.552+.043*a,.654*o],.022,Ai,.022,13),a<4&&e([l,.552+.043*a,.654*o],[l+.778,.593+.043*a,.652*o],.017,Mo),r(l,.153,o*.689,.178,.069,D0,[0,0,.085]))}e([.167,.394,o*.461],[.086,2.03,0],.012,D0)}e([.112,1.346,0],[.059,2.343,0],.031,hs,.017,13),e([.062,2.245,0],[.517,2.065,-.123],.021,Ai,.013),e([-.926,.897,-.087],[-1.054,1.741,-.06],.174,Ai,.166,11,16),i(-1.061,1.702,-.06,.176,.118,L0,.191,16,13,[0,0,.147]);for(let o=0;o<4;o++)t(-.803,.632+o*.073,.55,.44,.034,.027,L0,13)}function _y(n){let{rod:t,box:e,ring:i,tube:r,led:s}=n;for(let o of vo){e(0,.104,o*.747,3.94,.19,.153,Mo,13);for(let a of vo){e(a*1.268,.286,o*.748,.737,.323,.302,Ai,11);for(let l of vo)t([1.27*a+l*.219,.291,.654*o],[1.27*a+l*.219,.291,.96*o],.133,D0,.133,13,12);t([1.277*a,.32,.767*o],[.722*a,2.73,.571*o],.166,Ai,.116,11,8),t([1.277*a,.621,.751*o],[.066*a,2.411,.571*o],.059,hs,.059,13),t([1.277*a,.476,.74*o],[.722*a,2.44,-.57*o],.045,Ai,.045,13)}e(0,2.43,o*.646,2.36,.251,.164,Ai,11)}r(0,2.715,0,.903,.358,5327168,.93,22,13),e(0,2.988,0,3.571,.206,1.865,hs,13),e(-.946,3.475,0,1.59,.838,1.439,6846329,11);for(let o=0;o<6;o++)e(-1.669+o*.254,3.919,0,.031,.048,1.396,hs,13);for(let o of vo){e(-1.192,3.552,o*.731,.719,.372,.041,L0,1),t([-.348,3.28,.515*o],[-.102,5.784,.161*o],.081,Ai,.069,13),t([-.102,5.784,.161*o],[5.265,4.738,.297*o],.022,L0),t([-.102,5.784,.161*o],[-1.684,3.911,.65*o],.028,L0);for(let a of[3.291,3.495])e(.019,a,o*.934,3.51,.027,.028,Mo,13);for(let a=0;a<10;a++)e(-1.716+a*.386,3.306,o*.928,.026,.451,.023,Mo);for(let a=0;a<2;a++)e(2.17,4.094+a*.594,o*.35,6.443,.091,.076,Ai,13);for(let a=0;a<16;a++){let l=a*.396-.981,f=4.096+a%2*.591;t([l,f,o*.352],[l+.396,8.783-f,o*.352],.039,a%4===0?hs:Ai,.037,13,6),a%2===1&&e(l,4.68,0,.069,.067,.703,hs,13)}t([4.95,4.035,o*.33],[4.862,2.027,o*.125],.017,D0)}e(.784,3.302,1.015,.616,.231,.015,Nh,21),e(4.96,4.046,0,.532,.192,.907,Vw,11),e(4.86,2.031,0,.328,.242,.315,9791288,11),i(4.859,1.823,0,.136,.038,hs,[0,0,0]),e(.784,3.568,.528,1.17,1.051,.902,Ai,11),e(.784,3.728,.528,1.214,.548,.944,2570307,13);for(let o=0;o<5;o++)e(.197+.293*o,3.72,1.014,.038,.586,.032,9602421,13);e(.786,4.055,.521,1.343,.087,1.083,Nh,11);for(let o=0;o<12;o++)e(1.527-o*.031,.397+o*.217,.875,.507,.043,.042,hs,13);for(let o of vo)t([1.524+o*.24,.313,.88],[1.17+o*.24,2.897,.887],.026,Mo);s(-.099,5.869,0,.114,.146,.107,16737089)}var Uh=10195589,Ww=8668722,bo=4077362,da=7552553,So=5392708,vy=1778469,Fh=[-1,1];function My(n,t){let{put:e,box:i,rod:r}=n,s=oe(174+t*79),o=(p,m,x,g)=>{let y=new $n(1,0);e(y,p,m,x,g,.4*g,g*.68,[So,Ww,Uh,bo,6905944][Math.floor(s()*5)],[s()*.3,s()*6,s()*.25],1)};if(t===1||t===6){tn(n)([[-1.3,.23],[-1.26,.53],[-.84,.62],[.304,.607],[1.168,.491],[1.28,.285],[1.2,.173],[-1.14,.163]],0,.949,t===6?7554873:4346708,1,.027),i(-.29,.547,0,1.361,.07,.897,bo,1);for(let m of Fh){let x=.422*m;r([.079,.948,x],[.536,.54,x],.032,da,.027,1),r([-.956,.918,x],[-1.21,.508,x],.033,bo,.039,1),r([-.434,.523,x],[-.476,.938,x],.04,bo,.035,1),i(-.879,.717,x,.407,.234,.017,vy,1,[0,0,.13]),i(-.19,.429,m*.486,.021,.327,.023,bo),i(-.022,.475,m*.491,.091,.017,.023,So);for(let g of Fh){let y=g*.853;r([y,.246,x-.13],[y,.246,x+.13],.238,2170653,.224,1,15),r([y,.247,x-.143],[y,.246,x+.143],.121,da,.128,1,12)}i(-.095,.661,.206*m,.164,.291,.265,3353379,1,[0,0,.15])}i(-.429,.939,0,1.13,.055,.947,t===6?8667689:So,1,[0,0,-.047]),i(.822,.702,0,.708,.068,.917,da,1,[0,0,.485]),i(1.263,.341,0,.099,.141,.811,1579034,1),i(1.215,.175,0,.126,.134,.994,a(),1,[.107,-.106,.1]);for(let m=0;m<52;m++)o(s()*2.77-1.39,.04,(s()-.5)*1.497,.034+s()*.153);return}function a(){return s()>.5?bo:So}if(t===7){for(let p of[-1,0,1]){let m=p*1.42;i(m,.208,0,1.366,.399,.58,So,1,[.017,.09*p,0]),i(m,.514,0,1.332,.3,.252,Uh,1,[.04,.09*p,.021*p]);for(let x=0;x<4;x++)i(m-.461+x*.289,.535,.139,.161,.259,.024,3093299,1,[0,.09*p,-.46]);for(let x of Fh)r([m+x*.52,.545,.038],[m+x*.529,.93+s()*.2,.012],.026,da,.021,1)}for(let p=0;p<92;p++){let m=p*.775,x=(p+1)*.775;r([p*.047-2.1,.864+.2*Math.cos(m),Math.sin(m)*.24],[(p+1)*.047-2.1,.864+.2*Math.cos(x),Math.sin(x)*.24],.014,bo,.013,1,4)}for(let p=0;p<78;p++)o((s()-.5)*4.68,.063,(s()-.5)*1.41,.066+s()*.16);return}let l=t===0||t===2?5.63:3.66,f=t===0||t===2?2.63:1.68,c=l>5?6:4,u=l/c,h=t===3?1:t===0?3:2,d=t===0?7356725:t===2?9012597:6706250;i(0,.107,0,l,.212,f,So,1);for(let p=0;p<c;p++){let m=-l*.5+u*(p+.5),x=Math.max(0,h-Math.floor((1+Math.cos((p+t)*1.28))*1.24));for(let g=0;g<x;g++){let y=g*1.094+.214;(g===0||s()>.55)&&i(m,y,0,u,.106,f,a(),10);for(let v of Fh){let M=(f*.5-.112)*v;if(!(v===1&&g>0&&s()<.57)&&(i(m-.391,y+.526,M,.139,1.069,.214,8484976,10),i(m+.379,y+.526,M,.175,1.056,.238,d,10),i(m,y+.161,M,.931,.259,.191,11835529,12),i(m,y+.974,M,.923,.147,.219,8879730,10),i(m,y+.274,M+.008*v,.651,.052,.275,Uh,1),s()<.43&&i(m,y+.581,M-.071*v,.66,.591,.014,vy,1),s()<.83&&r([m-.128,y+.225,M],[m-.121,y+.977,M],.016,bo),s()<.77&&i(m,y+.644,M,.702,.039,.064,da,1,[0,0,.07]),g===x-1))for(let T=0;T<6;T++){let S=m+(T-2.5)*.141,_=.049+.46*s()**2;i(S,y+1.047+_/2,M,.133,_,.149,s()<.62?d:So,1),s()<.52&&r([S,y+1.071,M],[S+s()*.3-.15,y+1.198+_,M+s()*.12],.015,da,.009,1,5)}}if((p===0||p===c-1)&&i(m+Math.sign(m)*.382,y+.562,0,.154,1.102,f,d,1),g===x-1&&s()<.65){i(m,y+.925,.06,u,.113,f*.75,So,1,[.277,0,-.04]);for(let v=0;v<8;v++)o(m+(s()-.5)*.81,y+1.04,(s()-.5)*f*.45,.056+s()*.204)}}x===0&&(i(m,.412,.031,.873,.183,f*.82,Uh,1,[.251,.14,-.105]),r([m-.227,.224,-f*.45],[m+.174,1.139,f*.39],.071,da,.057,1));for(let g=0;g<43;g++){let y=(s()-.5)*f,v=.177+s()*.509;o(m+(s()-.5)*u,v*.61,y,.075+s()*(x?.151:.266))}}for(let p=0;p<5;p++){let m=(s()-.5)*l*.73;i(m,.496,s()-.5,.109,.112,1.252,a(),1,[s()*.5,s()*3,s()*.25])}}function by(n,t,e,i){let r=oe(571752),s=[];for(let a=0;a<4;a++){let l=document.createElement("canvas");l.width=l.height=610;let f=l.getContext("2d"),c=t.width/2,u=t.height/2;f.drawImage(t,a%2*c+4,Math.floor(a/2)*u+4,c-8,u-8,0,0,610,610),f.globalCompositeOperation="destination-in";let h=f.createRadialGradient(305,305,85,305,305,303);h.addColorStop(0,"#000"),h.addColorStop(.55,"#000d"),h.addColorStop(1,"#0000"),f.fillStyle=h,f.fillRect(0,0,610,610),s.push(l)}function o(a,l,f,c,u,h,d=1){n.save(),n.globalAlpha=d,n.translate(l,f),n.rotate(h),n.drawImage(s[a],-c/2,-u/2,c,u),n.restore()}for(let a=0;a<172;a++){let l=1+r()*62,f=1+r()*42;if(l>29&&l<35)continue;i.some(([u,h,d,p])=>Math.abs(u===d?l-u:f-h)<1.4)||o(r()<.57?3:2,l,f,3.4+r()*6,4+r()*4,r()*6,.41+r()*.48)}for(let[a,l,f,c]of i){let u=l===c,h=Math.hypot(f-a,c-l);for(let d=0;d<h;d+=1.53+r()*1.3){let p=u?a+d:a,m=u?l:l+d;if(p>28&&p<36)continue;let x=(r()<.5?-1:1)*(l===30?2.12:1.63);o(0,p,m,3.36+r()*3,3+r()*1.46,r()*4,.44+r()*.3),o(r()<.58?2:1,p+(u?0:x),m+(u?x:0),3.2+r()*2.6,1.6+r()*1.7,u?0:Math.PI/2,.54+r()*.33)}}for(let{x:a,y:l,w:f,h:c,i:u}of e){o(1,a,l,f*1.85+2,c*1.96+1,0,.96);for(let h=0;h<4;h++)o(u===6||u===1?0:1,a+(r()-.5)*f*1.1,l+(r()-.5)*c*1.22,1.9+r()*2,1.6+r()*2,r()*6,.79)}for(let a of[8.8,55.2])o(2,a,23.9,6,3.94,.41,.7),o(3,a,26.8,5.3,5.3,1.1,.94),o(1,a+(a<32?4:-4),32.46,5.75,2.13,.17,.74);for(let[a,l,f]of[[6.1,31.05,1.01],[14.6,24.85,1.24],[20.7,30.97,.79],[26.7,27.3,.9],[11,18,1.26],[26,9,.92],[9,12,1.46],[40,11,.82],[46.6,27.5,1.41],[50.3,31.08,1.23],[58.9,26,.89],[37,31,.69],[15,38,.87],[48,37,1.32]]){o(1,a,l,f*3.42,f*3.76,r(),.77),n.save(),n.translate(a,l),n.rotate(r()*6),n.scale(f,f*.857);for(let u=0;u<110;u++){n.rotate(2.402);let h=r();n.fillStyle=u%4?"#1c171849":"#1e19176a",n.fillRect(.22,-.046,h*h*1.617,.014+r()*.071)}let c=n.createRadialGradient(0,0,.07,0,0,1.45);for(let[u,h]of[[0,"#110f0efa"],[.25,"#221d18e0"],[.45,"#42392aa2"],[.62,"#37271d8f"],[1,"#221c1800"]])c.addColorStop(u,h);n.fillStyle=c,n.fillRect(-1.45,-1.45,2.9,2.9);for(let u=0;u<189;u++){n.rotate(.916);let h=.51+r()**2*.94;n.fillStyle=u%3?"#1b1a19bf":"#b3a793a4",n.fillRect(h,0,r()*.104,r()*.073)}n.restore()}}function wo(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function Xw(n,t){let e=window.smallFront?48:64,i=wo(64*e,44*e),r=i.getContext("2d"),s=oe(738);r.scale(e,e);for(let u=0;u<64;u+=15)for(let h=0;h<44;h+=10){let d=u%30?-1:1,p=h%20?-1:1;r.save(),r.translate(u+(d<0?15:0),h+(p<0?10:0)),r.scale(d,p),r.drawImage(t.wild,0,0,15,10),r.restore()}let o=wo(896,608),a=o.getContext("2d");a.drawImage(t.paving,0,0,896,608),a.globalCompositeOperation="destination-in";for(let[u,h]of[[896,0],[0,608]]){let d=a.createLinearGradient(0,0,u,h);d.addColorStop(0,"#0000"),d.addColorStop(.139,"#000"),d.addColorStop(.853,"#000"),d.addColorStop(1,"#0000"),a.fillStyle=d,a.fillRect(0,0,896,608)}for(let u of[1,15,37,51])for(let h of[2,22,31])r.drawImage(o,u-.72,h-.62,15.44,10.74);r.globalAlpha=.38;for(let u=0;u<1200;u++){let h=s()*64,d=s()*44,p=s()*1.4+.2,m=r.createRadialGradient(h,d,0,h,d,p);m.addColorStop(0,u%4?"#101b23":"#9aaeb0"),m.addColorStop(1,"#1e1c2200"),r.fillStyle=m,r.fillRect(h-p,d-p,p*2,p*2)}r.globalAlpha=1;for(let[u,h,d,p]of Yo){let m=Math.hypot(d-u,p-h),x=Math.atan2(p-h,d-u),g=h===30?2.19:1.48;r.save(),r.translate(u,h),r.rotate(x),r.fillStyle="#302e2ab3",r.fillRect(0,-g-.21,m,2*g+.42);for(let y=0;y<m;y+=8){r.save(),r.translate(y,0),y/8%2&&(r.translate(8,0),r.scale(-1,1));let v=528+Math.floor(67*(1+Math.sin(y*1.12+h)));r.drawImage(t.district,525,v,481,318,0,-g,8,g*2),r.restore()}r.fillStyle="#2029364a",r.fillRect(0,-g,m,g*2);for(let y of[-1,1]){r.fillStyle="#c8c0a484",r.fillRect(0,y*(g-.19),m,.077);for(let v=0;v<m;v+=1.65)r.fillRect(v,y*.092,.94,.052);for(let v=0;v<8;v++)r.fillStyle="#0a0c1218",r.fillRect(0,y*(s()+.46),m,.062)}for(let y=6;y<m;y+=13)r.fillStyle="#d4cfaf79",r.font="bold .62px monospace",r.fillText("➜",y,.98);r.restore()}r.save(),r.translate(21.76,16.51),r.fillStyle="#36363563",r.fillRect(-2.392,-2.874,4.917,5.721),r.strokeStyle=r.fillStyle="#c8c5a687",r.lineWidth=.133,r.beginPath(),r.arc(0,0,2.164,0,2*Math.PI),r.stroke();for(let u of[-1,1])r.fillRect(.683*u-.111,-1.016,.222,2.032);r.fillRect(-.7,-.123,1.4,.246);for(let u=0;u<4;u++)r.rotate(Math.PI*.5),r.fillRect(-.427,-2.476,.854,.121);r.restore(),r.save(),r.fillStyle="#d8c9a272";for(let u=19.69;u<22.12;u+=.332)r.fillRect(u,20.07,.158,1.526);for(let u=22.24;u<26.28;u+=.442)r.fillRect(u,22.52,.28,.125);r.restore(),by(r,t.blight,Ts,Yo),r.font="900 1.44px monospace",r.fillStyle="#dad6bf6b",r.fillText("W–07",11.3,25.7),r.fillText("E–04",49,25.7);for(let u=0;u<3500;u++){let h=s()*64,d=s()*44;r.fillStyle=u%2?"#14121682":"#c5ada252",r.fillRect(h,d,s()*.13,s()*.064)}for(let u of[...Ts,...li,...io]){r.save(),r.translate(u.x,u.y),r.scale(u.w||2,u.h||2);let h=r.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,"#11131ac9"),h.addColorStop(1,"#11141500"),r.fillStyle=h,r.fillRect(-1,-1,2,2),r.restore()}r.save();for(let[u,h]of[[22,30],[40,30],[25,10],[39,10]]){r.save(),r.translate(u,h),u>32&&r.rotate(Math.PI);let d=r.createRadialGradient(0,.7,0,0,.7,1.35);d.addColorStop(0,"#130f0ed6"),d.addColorStop(1,"#261d1500"),r.fillStyle=d,r.fillRect(-1.4,-.7,2.8,2.8),r.lineWidth=.13,r.strokeStyle=h===30?"#ffc365a6":"#99e1d6a6";for(let p=0;p<3;p++)r.beginPath(),r.moveTo(p*.56,-.54),r.lineTo(p*.56+.29,0),r.lineTo(p*.56,.54),r.stroke();r.restore()}r.restore(),my(r,Yo);let l=oe(4107);for(let[u,h,d,p]of[[10,30,0,"S-07"],[41,30,0,"S-08"],[22,10,0,"N-04"],[46,17,1.571,"E-12"],[18,20,1.571,"W-07"]]){r.save(),r.translate(u,h),r.rotate(d),r.font="900 1.23px monospace",r.fillStyle="#fbd99b82",r.fillText(p,-1.4,.47);for(let m of[-1,1]){r.fillStyle="#d9bb774f",r.fillRect(-2,m*1.07,4,.065);for(let x=0;x<7;x++)r.save(),r.translate(2.1+x*.265,m*.57),r.rotate(m*.51),r.fillRect(-.09,-.35,.135,.7),r.restore();r.fillStyle="#191c2073";for(let x=0;x<190;x++)r.fillRect(l()*9-4,m*(.54+l()*.245),.24,.024)}for(let m=0;m<250;m++)r.fillStyle=m%3?"#29292566":"#9d897544",r.fillRect(l()*6-2,l()*2.4-1.2,.16*l(),.085*l());r.restore()}let f=oe(781);for(let[u,h,d]of[[20.42,16.92,2.47],[5.38,34.821,1.93],[13.622,39.903,1.857],[24.81,20.84,1.617]])for(let p=0;p<60;p++){let m=f()*6.283,x=f()*d,g=u+Math.cos(m)*x,y=h+Math.sin(m)*x,v=r.createRadialGradient(g,y,0,g,y,.33+f()*.61);v.addColorStop(0,"#1b140e83"),v.addColorStop(1,"#2d211600"),r.fillStyle=v,r.fillRect(g-1,y-1,2,2)}for(let u of[10,30,38])for(let h=0;h<18;h++){let d=s()*64,p=u+(s()-.5)*2.4;r.save(),r.translate(d,p),r.rotate(s()*.24-.12),r.fillStyle="#0f141d26";for(let m=0;m<34;m++)for(let x of[-1,1])r.fillRect(.083*m,x*.35,.043,.148);r.restore()}for(let u=0;u<84;u++){let h=s()*64,d=s()*44;if(!Qr.tiles[xe({x:h,y:d})]&&d<22)continue;r.save(),r.translate(h,d),r.scale(.2+s()*2,.08+s()*.48);let p=r.createLinearGradient(0,-1,0,1);p.addColorStop(0,"#1923236b"),p.addColorStop(.86,"#8a949418"),p.addColorStop(1,"#ebf2da2e"),r.fillStyle=p,r.beginPath();for(let m=0;m<25;m++){let x=m/24*Math.PI*2;r.lineTo(Math.cos(x)*(.75+s()*.3),Math.sin(x)*(.42+s()*.56))}r.closePath(),r.fill(),r.restore()}for(let u of[8,12,27.58,32.45,39.72])for(let h of[16,48]){r.save(),r.translate(h,u),r.scale(1,1.6);let d=r.createRadialGradient(0,0,.07,0,0,2.1);d.addColorStop(0,"#ffc26e30"),d.addColorStop(1,"#ffab4200"),r.fillStyle=d,r.fillRect(-2.1,-2.1,4.2,4.2),r.restore()}r.save(),r.globalCompositeOperation="soft-light",r.globalAlpha=.32;for(let u=0;u<64;u+=6)for(let h=0;h<44;h+=6){r.save(),r.translate(u+(u%12?6:0),h+(h%12?6:0)),r.scale(u%12?-1:1,h%12?-1:1);let d=t.scale.width*.5;r.drawImage(t.scale,5,d+5,d-10,d-10,0,0,6,6),r.restore()}r.restore();let c=new mi(i);return c.colorSpace=fn,c.anisotropy=8,c}var Ic=5595239,Oh=2567218,Sy=9851702;function wy(n){return n==="ore"?ye("portOre",e3):n==="crane"?ye("portCrane",_y):n==="tug"?ye("portTug",yy):["deck","pier","washout"].includes(n)?ye("port"+n,t=>xy(t,n)):ye("port"+n,({box:t,rod:e,ring:i,led:r,tube:s,ball:o,pad:a})=>{if(n==="post"||n==="lamp"){let l=n==="post";if(!l){s(0,.36,0,.26,.7,Ic,.194,12,1);for(let f=0;f<3;f++)s(0,.34+.14*f,0,.247-f*.014,.076,Sy)}l&&(s(0,.24,0,.7,.48,Ic,.51,8,0),i(0,.42,0,.52,.044,Sy));for(let f of[-1,1])if(e([f*.093,0,0],[0,2.9,0],.071,Oh,.046),t(.32*f,2.89,0,.74,.071,.11,Oh),t(.622*f,2.9,0,.336,.126,.25,Ic),r(.62*f,2.83,.076,.244,.104,.15,l?16760900:16772809),l){t(0,2.1,.18*f,.99,.676,.063,Ic,11),t(0,2.117,.219*f,.909,.414,.028,14078141,20);for(let c=0;c<4;c++)t((c-1.5)*.199,1.836,.222*f,.099,.08,.037,c%2?Oh:14201202,13,[0,0,-.483])}}else{let l=[10240811,3301751,12032603,7698772][n];t(0,.55,0,2.86,1.1,1.24,l,0);for(let f=-1;f<=1;f+=2){t(f*1.435,.53,0,.08,1.06,1.19,Ic,1);for(let c=-1;c<=1;c+=2)t(f*1.482,.56,c*.27,.055,.97,.041,12238260);for(let c=-8;c<=8;c++)t(c*.152,.56,.622*f,.059,.96,.049,l);t(.65,.68,f*.66,.58,.24,.013,14010283,0),t(0,1.104,f*.63,2.95,.055,.042,Oh)}}})}function Ty(n){let t=Qr,e=n.foliage,i=oe(932),r=new bn,s=[],o=[],a=gy(),l=new Map,f=[],c=[[],[],[],[]],u=Xw(t,n),h=u.clone();h.colorSpace=zi,h.needsUpdate=!0;let d=new ge(new Le(64,44),new Sn({map:u,roughness:.83,bumpMap:h,bumpScale:.137,metalness:.06}));d.rotation.x=-Math.PI/2,d.position.set(64/2,0,44/2),d.receiveShadow=!0,r.add(d);function p(E,w,A,R=0,C=0){let L=wy(E).clone();return L.position.set(w,C,A),L.rotation.y=R,r.add(L),Math.abs(w-32)<=7&&E!=="ore"&&a.register(L),L}for(let E of li)p("ore",E.x,E.y);for(let E of io)p("post",E.x,E.y);for(let E of Ts){let{x:w,y:A,w:R,h:C,i:L}=E;if([0,1,2,3,6,7,8,10].includes(L)){let O=uy(E);if(O){let j=ye("coast:district"+L,O).clone();j.rotation.y=L===2?-Math.PI/2:L===6?.036:0,j.position.set(w,0,A),r.add(j);continue}let F=L===10&&w<32||L===1&&w>32,G=(L===0&&w<32||L===2&&w>32?ye("coast:pump",py):F?ye("coast:bus",dy):ye("ruin:"+L,j=>My(j,L))).clone();L===10&&s.push(G),G.position.set(w,0,A),G.rotation.y=(C>R?Math.PI/2:0)+(w>32?Math.PI:0)+(F?-.039:[1,6].includes(L)?.15:0),r.add(G);continue}if(L===4||L===5){p("crane",w,A,(w>32?Math.PI:0)+(L===5?w>32?.98:-.98:0));continue}let U=C>R;for(let O=0;O<Math.max(1,Math.floor(Math.max(R,C)/3));O++)for(let F=0;F<Math.floor(Math.min(R,C)/1.21);F++){let W=O*3-(Math.max(R,C)>=6?1.5:0),G=F*1.3-(Math.min(R,C)>=2.43?.65:0);for(let j=0;j<1+(L+O+F)%2;j++)p((L+F+O+j)%4,w+(U?G:W),A+(U?W:G),U?1.57:0,j*1.13)}}for(let[E,w]of[[29,Math.PI/2],[35,-Math.PI/2]]){for(let[A,R]of[[0,8],[12,27],[33,44]])for(let C=A+1;C<R;C+=2)p((C+E)%5?"pier":"washout",E,C,w);for(let A of[8,12,27,33])if(p("lamp",E,A),E===29)for(let R=0;R<3;R++)p("deck",30+2*R,A,A===8||A===27?Math.PI:0)}for(let[E,w,A]of[[30.364,23.72,1.16],[33.34,36.83,-1.35]]){let R=wy("tug").clone();R.position.set(E,-.094,w),R.rotation.set(.248,A,-.127,"YXZ"),r.add(R),a.register(R)}let m=[];for(let E of[16,48])for(let w of[8,12,27.58,32.45,39.72])m.push(p("lamp",E,w));for(let E=0;E<Qr.tiles.length;E++){let w=no(E);(w.x<1||w.x>63||w.y<1||w.y>43)&&Qr.tiles[E]===3&&i()<.61&&c[0].push([w.x,w.y,2+i()*3])}for(let E=0;E<850;E++){let w=i()*64,A=i()*44,R=Qr.tiles[xe({x:w,y:A})];!R&&(A<22||A>31||w<2||w>62||i()<.055)&&c[i()<.6?1:3].push([w,A,.39+i()**2*1.5]),!R&&A<21&&i()<.23&&c[0].push([w,A,2+i()*2]),R===1&&i()<.09&&c[3].push([w,A,.35+i()*.44])}let x=oe(5827),g=[[],[],[]],y=[[],[],[]];for(let[E,w]of c[0].entries()){let A=w[0]<1.1||w[0]>62.9||w[1]<1.1||w[1]>42.9;if(Ts.some(R=>Math.abs(w[0]-R.x)<R.w*.5+.35&&Math.abs(w[1]-R.y)<R.h*.5+.37)){w[2]=0;continue}if(!(x()<(A?.56:.17))){if(!A&&x()<.35){w[2]=0;continue}g[E%3].push(new ie().makeRotationY(x()*6).scale(new N(.94,w[2]/2.76,.94)).setPosition(w[0],0,w[1])),w[2]=0}}c[0]=c[0].filter(E=>E[2]>0);for(let[E,w]of[[11.7,22.4],[7.2,21.1],[15.38,21.22],[20.36,24.53],[2.78,35.96],[40.83,24.2],[48.42,23.45],[50.33,22.562],[56,21.1]])for(let A=0;A<2;A++)g[A].push(new ie().makeRotationY(x()*6).scale(new N(.868,.482+x()*.679,.98)).setPosition(E+x()*.867,0,w+.528*x()));for(let[E,w]of[[6.1,31.05],[14.6,24.85],[20.7,30.97],[26.7,27.3],[5,35],[9,20],[24,21],[43,17],[40,21],[37,31],[59,35],[55,20],[8.4,23.41],[52,24],[16,32.5],[46,27.3]]){let A=2+Math.floor(x()*6),R=x()*6.283;for(let C=0;C<A;C++){let L=R+(x()-.5)*3.82,U=.529+x()*1.186,O=.366+x()*.593;y[C%3].push(new ie().makeRotationY(L).scale(new N(O*(.62+x()*.8),O*(.39+x()*.58),O)).setPosition(E+Math.cos(L)*U,0,w+Math.sin(L)*U))}}for(let E=0;E<3;E++)for(let[w,A,R]of[["tree",n3,g],["debris",i3,y]]){let C=ye("port"+w+E,L=>A(L,E)).children[0];_(C.geometry,C.material,R[E])}let v=wo(1240,1240),M=v.getContext("2d");M.drawImage(e,0,0,1240,1240);let T=M.getImageData(0,0,1240,1240),S=T.data;for(let E=0;E<S.length;E+=4){let w=Math.min(S[E],S[E+2])-S[E+1];w>21&&(S[E+3]=Math.max(0,255-(w-21)*6),S[E]=Math.min(S[E],S[E+1]+22),S[E+2]=Math.min(S[E+2],S[E+1]+6))}M.putImageData(T,0,0);for(let[E,w]of c.entries()){let A=wo(600,600);A.getContext("2d").drawImage(v,E%2*620+10,Math.floor(E/2)*620+10,600,600,0,0,600,600);let R=new mi(A);R.colorSpace=fn,R.anisotropy=4;let C=new Le(1,1);C.rotateX(-.74);let L=new Jn({map:R,side:_i,alphaTest:.48,color:E===0?9669751:E===1?8617591:10395546});f.push(R,C,L),_(C,L,w.map(([U,O,F],W)=>new ie().makeScale((W%2?-1:1)*F*(.917+.214*Math.cos(U*2.16)),F*(E?.79+.192*Math.sin(O*7):1),F).setPosition(U,F*.34,O-.15*F)))}function _(E,w,A,R=!0){let C=new zn(E,w,A.length);A.forEach((L,U)=>C.setMatrixAt(U,L)),R&&o.push([C,A]),C.receiveShadow=!0,C.castShadow=R,r.add(C)}for(let[E,w]of l)_(E.geometry,E.material,w);r.add(a.mesh);let b=[];return{g:r,lampVisible(E,w){return!b.some(A=>Math.abs(A.x-E)<A.r&&Math.abs(A.y-w)<A.r)},sea:a,land:d,layout(E){for(let w of s)w.visible=Vi(E)===Qr},clearSites(E){b=E;for(let w of m)w.visible=this.lampVisible(w.position.x,w.position.z);for(let[w,A]of o){let R=0;for(let C of A){let L=C.elements[12],U=C.elements[14];E.some(O=>Math.abs(O.x-L)<O.r&&Math.abs(O.y-U)<O.r)||w.setMatrixAt(R++,C)}w.count=R,w.instanceMatrix.needsUpdate=!0,w.boundingSphere=null}},dispose(){for(let E of r.children)E.isInstancedMesh&&E!==a.mesh&&E.dispose();f.forEach(E=>E.dispose()),d.material.map.dispose(),d.material.dispose(),d.geometry.dispose(),a.dispose()}}}var I1=6;function Ay(n,t){let e=0,i=new Set(t);for(let[r,s]of n){if(!s.mesh.rig)continue;let o=s.unit,a=i.has(r)&&o.team===0&&o.hp>0&&!o.in&&!o.sleep&&!s.fellAt;a&&e++,s.highlight!==a&&(s.highlight=a,s.mesh.traverse(l=>{l.isSkinnedMesh&&(a?l.layers.enable(I1):l.layers.disable(I1))}))}return e}function Ey(n){let t=new Un(1,1,{depthTexture:new ir(1,1),samples:0}),e=new Un(1,1,{depthTexture:new ir(1,1),samples:0}),i=new Jn({colorWrite:!1}),r=new st,s={image:{value:t.texture},range:{value:t.depthTexture},personnel:{value:e.depthTexture},showThrough:{value:!1},lineWidth:{value:1},pixel:{value:new st},weather:{value:$3()},site:{value:new Ce},span:{value:new st},elapsed:{value:0},flames:{value:new Float32Array(Lh*4)},radius:{value:1},strength:{value:1}},o=new Ui,a=new wr(-1,1,1,-1,0,2),l=new pn({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;
 uniform sampler2D image, range, personnel;
 uniform bool showThrough;
 uniform float lineWidth;
 uniform vec2 pixel;
 uniform float radius,strength;
 vec3 color(vec2 p){return texture2D(image,p).rgb;}
 float depth(vec2 p){return texture2D(range,p).x*234.;}
 ${Q3}
 void main(){
 vec3 base=color(coord);
 // Bounded local detail, attenuated in deep shadow to keep moving silhouettes clean.
 vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
 vec3 surround=(color(coord-dx)+color(coord+dx)+color(coord-dy)+color(coord+dy))*.25;
 vec3 detail=clamp(base-surround,-.28*base,.21*(1.-base));
 base+=detail*.66;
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
 exposed=harbour(exposed,z);
 float l=dot(exposed,vec3(.2126,.7152,.0722));
 exposed=mix(vec3(l),exposed,1.182);
 exposed*=mix(vec3(.81,.946,1.14),vec3(1.09,1.02,.89),smoothstep(.035,.52,l));
 exposed=max(exposed-.005,vec3(0.))/(.754+exposed*.40);
 if(showThrough){
 float man=texture2D(personnel,coord).x*234.;
 if(man<233.9 && man>z+.025){
 vec2 o=pixel*lineWidth;
 float edge=max(max(texture2D(personnel,coord+vec2(o.x,0.)).x,texture2D(personnel,coord-vec2(o.x,0.)).x),
 max(texture2D(personnel,coord+vec2(0.,o.y)).x,texture2D(personnel,coord-vec2(0.,o.y)).x));
 float line=smoothstep(.38,.85,edge*234.-man);
 float hatch=step(.72,fract((gl_FragCoord.x+gl_FragCoord.y)*.18/lineWidth));
 exposed=mix(exposed,vec3(.154,.852,.558),.185+.065*hatch+.52*line);
 }
 }
 gl_FragColor=vec4(max(vec3(0.),exposed),1.);
 #include <colorspace_fragment>
 }`}),f=new ge(new Le(2,2),l);return f.frustumCulled=!1,o.add(f),(c,u,h,d,p,m)=>{if(!d){n.render(c,u);return}if(s.site.value.set(h.x,h.y,h.a,h.b),s.span.value.set(h.w/h.u,h.h/h.u),s.elapsed.value=m.clock,K3(m,h,s.flames.value),n.getDrawingBufferSize(r),(t.width!==r.x||t.height!==r.y)&&t.setSize(r.x,r.y),s.pixel.value.set(1/r.x,1/r.y),s.radius.value=Math.max(3,h.u*n.getPixelRatio()*.38),s.strength.value=d===2?1:.9,n.setRenderTarget(t),n.render(c,u),s.showThrough.value=p>0,p){e.setSize(r.x,r.y),s.lineWidth.value=n.getPixelRatio()*1.45;let x=u.layers.mask,g=n.shadowMap.autoUpdate,y=c.overrideMaterial;try{u.layers.set(I1),n.shadowMap.autoUpdate=!1,c.overrideMaterial=i,n.setRenderTarget(e),n.render(c,u)}finally{c.overrideMaterial=y,n.shadowMap.autoUpdate=g,u.layers.mask=x}}n.setRenderTarget(null),n.render(o,a)}}var Ry=12,Cy=840,qw=new Set(["0tank","0arty","0truck"]);function Yw(){let n=[],t=new Map,e,i=-1;return(r,s)=>{if(e!==r&&(e=r,n=[],t.clear(),i=-1),r.frame===i)return n;i=r.frame;let o=new Set;for(let l of s){if(!qw.has(l.type)||l.hp<=0||r.known[xe(l)]!==2)continue;o.add(l.id);let f=t.get(l.id);if(f){let c=l.x-f.x,u=l.y-f.y,h=Math.hypot(c,u);if(h<.188)continue;if(h<.975){let d=l.type==="0truck",p=Math.atan2(u,c);for(let m of[-1,1]){let x=(l.x+f.x)*.5-m*u/h*.68,g=(l.y+f.y)*.5+m*c/h*.68;!Gi(x,g)&&r.known[xe({x,y:g})]===2&&n.push({x,y:g,t:r.clock,angle:p,length:h+.018,width:d?.217:.335,truck:d})}}}t.set(l.id,{x:l.x,y:l.y})}for(let l of t.keys())o.has(l)||t.delete(l);let a=Math.max(0,n.length-Cy);for(;a<n.length&&r.clock-n[a].t>=Ry;)a++;return a&&(n=n.slice(a)),n}}function Iy(n){let t=Yw(),e=new pn({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 uv0;varying vec3 param;
 void main(){uv0=uv;param=instanceColor;
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 uv0;varying vec3 param;
 void main(){
 vec2 p=uv0-.5;
 float side=abs(p.y)*2.;
 float groove=fract(uv0.x*param.x*9.+side*param.y);
 float v=(1.-smoothstep(.62,.97,side))*(.12+.21*(1.-smoothstep(.41,.56,groove)));
 gl_FragColor=vec4(.026,.016,.009,v*param.z);
 #include <colorspace_fragment>
 }`}),i=new zn(new Le(1,1),e,Cy);i.frustumCulled=!1,i.renderOrder=-2,i.instanceMatrix.setUsage(Xo),n.add(i);let r=new Qe,s=new Xt;return(o,a)=>{let l=t(o,Array.from(a.values(),c=>c.unit)),f=0;for(let c of l)o.known[xe(c)]===2&&(r.rotation.set(-Math.PI/2,-c.angle,0,"YXZ"),r.position.set(c.x,.012,c.y),r.scale.set(c.length,c.width,1),r.updateMatrix(),i.setMatrixAt(f,r.matrix),i.setColorAt(f++,s.setRGB(c.length,c.truck?.547:.07,1-((o.clock-c.t)/Ry)**2)));i.visible=f>0,i.count=f,f&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}}function Py(n,t){let e=t?.[n];if(!e)return"media/"+n;if(!e.startsWith("data:image/webp;base64,"))return e;let i=atob(e.slice(e.indexOf(",")+1)),r=new Uint8Array(i.length);for(let o=0;o<r.length;o++)r[o]=i.charCodeAt(o);let s=URL.createObjectURL(new Blob([r],{type:"image/webp"}));return t[n]=s,s}var Zw=Wc(3),kh=n=>document.querySelector(n),Fy,Oy,ky,By,zy=Math.PI,ht={x:17,y:53,z:1,u:30},ji=new Map;var Ji,N0,Ei;var U0,Bh,Ri,hi,ii,$,ni;var jw,D1,P1,N1;var F0=n=>Py(n,window.bundle),To=1,Ly,Gy,U1;function F1(n){To=n,Ji&&(Ji.shadowMap.enabled=n!==0,$.canvas.width=1)}var Dy;function Dc(){return new Promise(n=>{let t=setTimeout(n,180);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(t),n()}))})}var Pc=new Map;function Vy(n){return Pc.has(n)||Pc.set(n,Zw(()=>Hc(F0(n+".webp"))).catch(t=>{throw Pc.delete(n),t})),Pc.get(n)}function O1(n){return Dy??=(async()=>{let t={};return await Promise.all(["alloy","paving","weave","fabrics","crew","dock","scale","industrial","district"].map(async e=>{t[e]=await Vy(e),n?.(Object.keys(t).length)})),N3(t.fabrics),L3(t.alloy,t.paving,t.weave,t.crew,t.dock,t.scale,t.industrial,t.district),t})().catch(t=>{throw Dy=null,t})}async function Hy(n){window.loadingScreen("正在解码战场贴图 · 请保持页面在前台",0);let t=O1(),e=0,i=!1;for(let f of Pc.values())f.then(()=>{i||n?.(++e)},()=>{});let r=await t;if(i=!0,n?.(Object.keys(r).length),await Promise.all(["wild","foliage","blight"].map(async f=>{r[f]=await Vy(f),n?.(Object.keys(r).length)})),window.loadingScreen("资源已就绪 · 正在初始化战场…",86),await Dc(),Ji=new c0({canvas:kh("#scene"),antialias:!window.smallFront,alpha:!0,powerPreference:window.smallFront?"default":"high-performance"}),kh("#scene").addEventListener("webglcontextlost",()=>window.loadingScreen("设备图形资源不足，请关掉多余页面后重试。",null,!0)),Ji.shadowMap.enabled=!window.smallFront,Ji.localClippingEnabled=!0,Ji.shadowMap.type=Ss,px(),ky=Ey(Ji),Ei=new Ui,Ei.background=new Xt(1383971),N0=new wr(-1,1,1,-1,1,235),Bh=new Oo(14018047,9074523,1.32),Ri=new $s(16769453,2.39),Ri.castShadow=!0,Ri.shadow.mapSize.set(2048,2048),Ri.shadow.bias=-23e-5,Ri.shadow.normalBias=.03,Object.assign(Ri.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:1,far:150}),Ei.add(Bh,Ri,Ri.target),$=kh("#hud").getContext("2d"),ni=kh("#radar").getContext("2d"),jw=wo(64,44),D1=wo(64,44),window.smallFront)Bh.intensity=1.5;else{let f=new w0,c=new eo(Ji);Ei.environment=c.fromScene(f,.08).texture,Ei.environmentIntensity=.34,c.dispose(),f.dispose()}let s=new $s(11257046,.8);s.position.set(12,5,-6),Ei.add(s),Ri.color.setHex(16768949),Ri.intensity=4.08,Bh.intensity=1.04,Ji.toneMapping=Vo,Ji.toneMappingExposure=1.04,window.loadingScreen("正在构建断潮港地形…",91),await Dc(),U0=Ty(r),Ei.add(U0.g),Oy=X3(Ei),By=Iy(Ei),Fy=ty(Ei);let o=wo(128,128),a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"#060604ea"),l.addColorStop(.47,"#08070abb"),l.addColorStop(1,"#110c0e00"),a.fillStyle=l,a.fillRect(0,0,128,128),Gy=new Sn({map:new mi(o),transparent:!0,depthWrite:!1}),U1=new Le(1,1),U1.rotateX(-zy/2)}function Jw(n=Ie[0]){ht.z=.88,ht.x=n.x+2,ht.y=n.y-2.5,Nc()}function Nc(){let n=$.canvas,t=Math.min(Math.max(devicePixelRatio,window.smallFront?1:[1,1.5,2][To]),window.smallFront?[1.9,2.25,2.6][To]:[1.25,2.25,2.75][To],Math.sqrt((window.smallFront?[145e4,2e6,24e5][To]:[38e5,68e5,95e5][To])/Math.max(1,n.clientWidth*n.clientHeight)));hi=n.clientWidth,ii=n.clientHeight,!(!ii||!hi)&&((n.width!==Math.round(hi*t)||n.height!==Math.round(ii*t))&&(Ji.setPixelRatio(t),Ji.setSize(hi,ii,!1),n.width=Math.round(hi*t),n.height=Math.round(ii*t),$.setTransform(t,0,0,t,0,0)),Y3(ht,hi,ii))}var Gt=(n,t=0)=>Z3(ht,n,t),Ls=n=>j3(ht,n),k1=(n,t)=>$i(Ls(K(hi/2+n,ii/2+t)));function Gh(n,t=K(hi/2,ii/2)){let e=Ls(t);ht.z=$t(ht.z*n,.38,3.1),Nc();let i=Ls(t);ht.x+=e.x-i.x,ht.y+=e.y-i.y,Nc()}function $i(n){n&&(ht.x=n.x,ht.y=n.y,Nc())}var zh=n=>ut(n).fly?2.35:ut(n).house?ut(n).rad*.59:ut(n).body==="inf"?.58:.53;function Wy(n,t){let e=null,i=1/0;for(let r of n.all){if(!uo(n,r))continue;let s=Gt(r,zh(r)),o=ut(r),a=gt(t,s)/(Math.max(14,ht.u*(o.rad+.15))*(o.house?1.1:1));a<=1.12&&a<i&&(i=a,e=r)}return e}function Je(n,t,e,i=1,r=!1){let s=Gt(n);$.beginPath(),$.ellipse(s.x,s.y,t*ht.u,t*ht.u*Ze,0,0,7),r?($.fillStyle=e,$.fill()):($.lineWidth=i,$.strokeStyle=e,$.stroke())}function rn(n,t,e,i=1){$.strokeStyle=e,$.lineWidth=i,$.beginPath(),$.moveTo(n.x,n.y),$.lineTo(t.x,t.y),$.stroke()}function On(n,t,e="#fff"){$.font="bold 12px sans-serif",$.textAlign="center";let i=$.measureText(t).width;$.fillStyle="#0a1015da",$.fillRect(n.x-i/2-5,n.y-13,i+10,19),$.fillStyle=e,$.fillText(t,n.x,n.y)}function $w(n){if(N1!==n.frame){let e=D1.getContext("2d"),i=e.createImageData(64,44);for(let r=0;r<n.known.length;r++)i.data[4*r]=4,i.data[4*r+1]=13,i.data[4*r+2]=21,i.data[4*r+3]=[179,110,0][n.known[r]];e.putImageData(i,0,0),N1=n.frame}let t=Gt(K(0,0));$.save(),$.translate(t.x,t.y),$.transform(ht.a,ht.b*Ze,-ht.b,ht.a*Ze,0,0),$.drawImage(D1,0,0,64*ht.u,44*ht.u),$.restore()}function Ge(n,t,e,i){if(t<=0)return;let r=$.createRadialGradient(n.x,n.y,0,n.x,n.y,t);r.addColorStop(0,"#fff3d8"),r.addColorStop(.25,e),r.addColorStop(1,e+"00"),$.globalAlpha=i,$.fillStyle=r,$.fillRect(n.x-t,n.y-t,2*t,2*t),$.globalAlpha=1}function Lc(n,t,e,i=!1){let r=sr.half,s=i?Hp:sr.width,o=[[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,l])=>Gt(Ko(n,a,l)));$.beginPath();for(let a of o)$.lineTo(a.x,a.y);if($.closePath(),$.fillStyle=e,$.fill(),$.strokeStyle=t,$.lineWidth=1.6,$.stroke(),!i)for(let a=-3;a<=3;a++){let l=Gt(Ko(n,a,-.64));rn(l,Gt(Ko(n,a+.37,.38)),t,1.2)}}function Kw(n,t){for(let e of n.lines||[]){if(n.clock>e.end||e.i&&n.known[xe(e)]!==2)continue;let i=n.clock-e.start,r=Si(n,e.from);if(i<0){let o=e.i?"#ff7560":"#ffb34a";if(Lc(e,o,"#ff662322"),r){let a=1+i/sr.arm;for(let l=-3;l<=3;l++){let f=Ko(e,l*1.01,0),c=u=>Gt(K(r.x+(f.x-r.x)*u,r.y+(f.y-r.y)*u),1.1*(1-u)+Math.sin(u*zy)*2.8);rn(c(Math.max(0,a-.067)),c(a),o,1.9),Ge(c(a),.212*ht.u,o,.95)}}On(Gt(e,.63),e.i?"燃烧弹来袭 · 立即分散":"封锁准备",o);continue}let s=Math.min(1,(e.end-n.clock)*2);for(let o=0;o<31;o++){let a=o*73.37%1,l=(o/30-.5)*6.95,f=.703*Math.sin(o*5.49),c=Ko(e,l,f);if(Gi(c.x,c.y))continue;let u=Gt(c,.09),h=(i*(1.38+a*.72)+a)%1,d=ht.u*(.68+.21*Math.sin(a*6.28+i*6));Ge(u,d*1.48,"#ff5c0e",s*.31),ar($,o,0,u.x+h*h*d*.74,u.y-d*(.38+h*1.55),d*(.61+.63*h),s*.39*(1-h),a+h),$.save(),$.globalCompositeOperation="lighter",ar($,o,2,u.x+h*d*.24,u.y-d*h*.83,d*(.8-h*.52),s*(.9-.65*h),a*3+h*.91),$.restore();let p=Gt(c,h*(1.47+a));rn(K(p.x+d*.22*h,p.y),K(p.x+d*.25*h,p.y-.05*ht.u),"#ffc87f",.92)}}}function B1(n,t,e){return K(n.x+Math.cos(-.33)*t+Math.sin(-.33)*e,n.y+Math.cos(-.33)*e-Math.sin(-.33)*t)}var Qw={hq:[.359,1.517,1.492],camp:[0,1.104,1.096],plant:[1.086,2.123,.775],tech:[-.178,.817,1.057]};function t6(n,t){Kw(n,t),$.save();let e=(i,r,s,o,a)=>{if(!r||Math.abs(ht.x-i.x)>ht.extentX+4||Math.abs(ht.y-i.y)>ht.extentY+7)return;let l=Gt(i,o);a&&Ge(l,s*ht.u*(.54+.12*Math.sin(t*15+i.y)),"#ff7112",r*.74);for(let f=0;f<7;f++){let c=(t*.45+f/7+i.x)%1,u=s*ht.u*(.19+c*.58),h=l.x+ht.u*(c*c*1.86+Math.sin(f*4)*.14),d=l.y-c*ht.u*s*2.95;ar($,f,a?0:1,h,d,u*1.39,r*(1-c)*.88,f*2.63+c),a&&c<.36&&ar($,f,2,h,d,u*1.59,r*(1-c/.36),f-c*3)}$.globalAlpha=1};if(n.map!=="port-before-annex")for(let i of[9,55]){let r=K(i,20);n.known[xe(r)]===2&&e(r,.63,1.08,.58,!1)}for(let[i,r,s,o]of w1){let a=K(i,r);n.known[xe(a)]===2&&e(a,.79,o,s,!0)}for(let i of n.scars||[])n.clock-i.t<13&&n.known[xe(i)]===2&&e(i,1-(n.clock-i.t)/13,i.r,.16,!0);for(let i of n.all){let r=ut(i);if(!(i.build||!uo(n,i)))if((r.house||r.body==="armor")&&Tc(i)){let s=Tc(i)===2,o=r.house?K(i.x+.32*r.rad,i.y+.71*r.rad):i;e(o,1-i.hp/i.max,r.rad*.76,zh(i),s),s&&r.house&&e(K(i.x-.41*r.rad,i.y-.26*r.rad),.88,.55*r.rad,1.02,!0)}else if(i.type==="0grid")for(let[s,o,a]of d1)e(B1(i,s,a),.36,.696,o,!1);else i.walk&&r.body==="armor"&&!r.boat&&r.side===0&&e(K(i.x-Math.cos(i.angle)*.91,i.y-Math.sin(i.angle)*.91),.32,.35,.08,!1)}for(let i of n.fx){if(n.known[xe(i)]!==2&&n.known[xe({x:i.tx,y:i.ty})]!==2)continue;let r=Gt(i,i.air?2.5:i.h||.74),s=Gt({x:i.tx,y:i.ty},i.up?2.38:.55),o=i.kind,a=(n.clock-i.t)/i.life,l=(i.r||.8)*ht.u;if(o==="shockfront"){let h=1-(1-a)**3;Je(i,i.r*h,"rgba(255,211,121,"+(1-a)+")",4-3*a),Ge(r,l*.8,"#ffdf8a",Math.max(0,1-a*4));for(let d=0;d<30;d++){let p=Math.sin(2.4*d)*l,m=Math.cos(2.4*d)*l*Ze,x=y=>K(r.x+p*y,r.y+m*y-l*1.6*y*(1-y)),g=Math.min(1,a*(1+d%4*.27));g<1&&rn(x(Math.max(0,g-.057)),x(g),"rgba(255,189,95,"+(1-g)+")",1.7)}continue}if(o==="claws"){let h=ht.u*(.4+.49*a);if(i.contact){for(let d=-1;d<=1;d++){let p=K(s.x+d*h*.22,s.y);rn(K(p.x-.3*h,p.y+.42*h),K(p.x+.35*h,p.y-.42*h),"#ff693d",2*(1-a)+.4)}Ge(s,h,"#e93216",1-a)}ar($,1,0,r.x,r.y,h,.53*(1-a),a);continue}if(o==="cry"){let h=i.count>0?"#ff6751":"#ffbb85";for(let d of[a,a-.18,a-.36])d>0&&Je(i,i.r*d,h+Math.max(16,Math.round(216*(1-d))).toString(16),2.2);Ge(r,ht.u*(.5+a),h,.68*(1-a)),On(K(r.x,r.y-.7*ht.u-34-18*a),"破冰奔袭 × "+i.count,h);continue}if(o==="money"){On(K(r.x,r.y-a*33),i.text,"#ffe481");continue}if(o==="down")continue;if(["spawn","turn"].includes(o)){let h=o==="turn"||o==="down"?"#ff4825":Tt[i.f]?.hue||"#ffbb48";Je(i,.2+a*1.3,h+"77",2),Ge(r,ht.u*a,h,.49*(1-a)),o==="turn"&&On(K(r.x,r.y-a*34),"同化","#ff7e5a");continue}if(["acidBurst","orbBurst","boom","blast","spore","emp"].includes(o)){let h=o==="emp"?"#24cafa":o==="acidBurst"?"#a4db43":o==="orbBurst"?"#ce76ff":"#ff6b12";Ge(r,l*(.25+a)*1.52,h,Math.min(1,1.6-1.6*a)),Je(i,(i.r||.7)*a,h+"b0",1.6);for(let d=0;d<13;d++){let p=a*l*(.77+d%5*.15),m=Math.sin(d*43)*p,x=Math.cos(d*43)*p*Ze-l*a*.6;if(rn(K(r.x+m*.87,r.y+x*.87),K(r.x+m,r.y+x),"#ffde98",1.46),d%3===0){let g=r.x+m*.581,y=r.y+x*.741;ar($,d,0,g,y,l*(.18+a*.713),Math.sin(Math.PI*a)*.87,d*3+a),(o==="boom"||o==="blast")&&ar($,d,2,g,y,l*(.19+a*.9),Math.max(0,1.32-a*1.84),d*2.11+a*2)}}continue}if(o==="bullet"||o==="missile"||o==="lob"||o==="shell"){let h=i.soldier?gx(i,ji.get(i.soldier)?.mesh):null,d=h?Gt(K(h.x,h.z),h.y):r;xx($,i,d,s,ht.u,n.clock-i.t,rn,Ge);continue}let f={laser:"#50e6ff",arc:"#78eaff",ice:"#9bdfff",acid:"#beff43",heal:"#75ff85",drain:"#fa4671",spike:"#c9f75a",rail:"#ffe4d3"}[o]||"#ffaf40",c=h=>K(r.x+(s.x-r.x)*h,r.y+(s.y-r.y)*h),u=i.emitter&&ji.get(i.emitter)?.mesh;if(u){for(let h of[-1,1]){let d=i.air?u.localToWorld(new N(.365,-.23,h*.416)):u.getObjectByName("cutter"+h).localToWorld(new N(.892,0,0)),p=Gt(K(d.x,d.z),d.y);rn(p,s,f+"65",5),rn(p,s,f,1.4),Ge(p,ht.u*.38,f,1-a)}continue}if(o==="arc"){let h=r;for(let d=1;d<11;d++){let p=c(d/10);p.y+=Math.sin(t*44+d*2)*5,rn(h,p,f,1.7),h=p}}else if(["laser","heal","drain","rail"].includes(o))rn(r,s,f+"65",6),rn(r,s,f,2);else if(o==="fire")for(let h=0;h<6;h++)Ge(c((a+h*.14)%1),ht.u*.72,"#ff6614",.68);else if(o==="bite")Ge(s,16,f,1-a);else{let h=c(a);rn(c(Math.max(0,a-.16)),h,f,2),Ge(h,9,f,1)}Ge(r,ht.u*.62,f,(1-a)*.78)}for(let i of n.events)if(i.f!==2){if(i.salvo!==void 0){let r=i.due-n.clock,s=i.i?"#ff684e":"#ffdc8c";if(r<1.14)for(let o=-1;o<=1;o++){let a=f=>Gt(K(i.x+o*1.29+f*5,i.y+o*.52-f*1.8),f*14),l=a(r);rn(a(r+.54),l,"#ff8c4352",8),rn(a(r+.25),l,"#fff4d3",2.5),Ge(l,ht.u*.8,"#ff9f42",.93)}if(n.events.some(o=>o.f===0&&o.i===i.i&&o.due<i.due))continue;Je(i,i.r,s,2.5),Je(i,i.r*Math.min(1,r/3),s+"b0",1),On(Gt(i),"天穹  "+(i.salvo+1)+"/3   "+r.toFixed(1)+" 秒",s);continue}Je(i,5,i.i?"#ff6246":"#91ebff",2),On(Gt(i),"打击  "+Math.ceil(i.due-n.clock)+"s")}$.restore()}var kr="#71efc2",ur="#ff6454",Ny=0;function L1(n){dc(n.mesh),_0(n.mesh),n.assembly?.dispose(),Ei.remove(n.root),n.mesh.rig?.skeleton.dispose()}function e6(n,t,e){let i=$t(t-Ny,0,.08);if(Ny=t,Ly!==n){for(let o of ji.values())L1(o);ji.clear(),N1=-1,Ly=n,P1=-1}Object.assign(N0,{left:-ht.dx,right:ht.dx,top:ht.dy*Ze,bottom:-ht.dy*Ze}),N0.position.set(ht.x+75*wi*ht.b,75*Ze,ht.y+75*wi*ht.a),N0.lookAt(ht.x,0,ht.y),N0.updateProjectionMatrix(),Ri.position.set(ht.x-32,23,ht.y-18),Ri.target.position.set(ht.x,0,ht.y);let r=Math.max(12,ht.extentX+3,ht.extentY+3);if(Object.assign(Ri.shadow.camera,{left:-r,right:r,top:r,bottom:-r}),Ri.shadow.camera.updateProjectionMatrix(),U0.sea.refresh(Ji,ht,t),P1!==n.rev){P1=n.rev,U0.layout(n.map);let o=n.all.filter(a=>ut(a).house).map(a=>({...a,r:ut(a).rad+.44}));for(let a of n.all)a.type==="0plant"&&o.push({...B1(a,0,2.87),r:1.67});U0.clearSites(o)}let s=new Set;for(let o of n.all){if(!uo(n,o)||Math.abs(o.x-ht.x)>ht.extentX+3||Math.abs(o.y-ht.y)>ht.extentY+5)continue;s.add(o.id);let a=ji.get(o.id),l=ut(o),f=l.key,c=l.side===2,u=o.sleep||f==="hq"&&o.build>l.time*.7125,h=l.house?Tc(o):0;if(!a||a.start!==u||h!==a.level){a&&L1(a);let M=new bn,T=P0(Or(l,u,o.id),l,h),S=T.getObjectByName("arm1")?Ph(T,c):T.clone(),_=new ge(U1,Gy);M.add(S,_),Ei.add(M),_.position.y=.044,_.scale.setScalar(u&&c?2:l.rad*3.42),a={root:M,mesh:S,start:u,level:h,heading:-o.angle},l.house&&o.build&&!u&&(a.assembly=iy(T,S,l,M)),ji.set(o.id,a)}let{root:d,mesh:p}=a;a.unit=o;let m=u&&c?1.36:l.id==="2inf"?1.015+o.id%6*.028:{runner:1.17,rex:2.08,brute:1.56,bomb:1.18,howl:1.12}[f]||(l.body==="inf"&&!l.fly?1.13:1),x=t*(o.rage>0?19:13)+o.id,g=o.walk?Math.sin(x):0;d.position.set(o.x,0,o.y),p.scale.set(m,m*(c&&l.house?1+.021*Math.sin(t*3+o.id):1),m),p.position.y=l.fly?2.1+.11*Math.sin(3*t):o.walk&&!["0truck","0arty","0tank"].includes(o.type)?.064*Math.abs(g):0;let y=l.house&&!u,v=y?-.33:-o.angle;if(a.heading+=Math.atan2(Math.sin(v-a.heading),Math.cos(v-a.heading))*(1-Math.exp(-i*14)),p.rotation.y=y?v:a.heading,p.rotation.z=c&&(!l.house||u)?-.055-.13*Math.max(0,o.cd)-Math.abs(g)*.088:0,a.assembly&&(o.build?a.assembly.update(o.build,t):(a.assembly.dispose(),a.assembly=null)),p.rig){let M=p.rig.bones.weapon&&o.walk?Vi(n.map).tiles[xe(o)]:0;wc(p,o,t,n.clock,i,0,M===1||M===4?1.18:1);continue}if(l.id==="0plant"&&!o.build){let M=o.team===0?o.q[0]:null;ph(p,M,Or,!!(M&&M.left<2.6&&Yp(n,o,mt[M.type])),h)}if(l.id==="2pit"||l.id==="2forge"){let M=o.q[0];mh(p,n.clock,o.id,n.clock-(o.fed??-10),M?1-M.left/mt[M.type].time:0,n.clock-(o.hatched??-10))}if((l.id==="0tank"||l.id==="0arty")&&wx(p,o),l.id==="0truck"){Cg(p,o);continue}if(l.id==="1mech"){gc(p,o,t,i,n.clock);continue}if(l.id==="1drone"){gh(p,o,t,i,n.clock);continue}for(let M of p.children){let T=M.name;if(T==="radar"&&(M.rotation.y=t*.86),T.startsWith("jack")){let[S,_]=T.slice(4).split(":").map(Number),b=o.sleep?0:$t((4-o.build)/.83,0,1);M.rotation.y=S*_*1.54*(1-b*b*(3-2*b)),M.position.y=.676+.24*(1-b),M.position.z=S*(.977+.18*b)}if(T==="turret"){let S=Math.max(0,1-(n.clock-(o.fired??-5))/.25);M.rotation.y=-o.angle-p.rotation.y,M.position.x=(l.house?0:-.043)-S*.145*Math.cos(M.rotation.y),M.position.z=S*.145*Math.sin(M.rotation.y)}T==="rotor"&&(M.rotation.y=t*14),T.startsWith("leg")&&(M.rotation.z=g*(T==="leg1"?1:-1)*.58),T.startsWith("arm")&&(M.rotation.z=(T==="arm1"?-1:1)*g*(c?.37:.095)+(c?.28*Math.sin(x*.45)+o.cd*.36:0))}}for(let[o,a]of ji)if(!s.has(o)){if(a.mesh.rig&&a.unit.hp<=0&&n.known[xe(a.unit)]===2&&(a.fellAt??=n.clock,n.clock-a.fellAt<1.28)){let l=G3(n.clock,a.fellAt);wc(a.mesh,a.unit,t,n.clock,i,l),a.mesh.position.y-=Math.max(0,n.clock-a.fellAt-.82)*.8;continue}L1(a),ji.delete(o)}e.ghostHeight=ry(Ei,n,e,t),Oy(n),By(n,ji),Fy(ji,e),ky(Ei,N0,ht,To,To&&Ay(ji,e.ids),n)}function n6(n){let t=ni.canvas.width/64,e=ni.canvas.height/44;ni.setTransform(t,0,0,e,0,0);for(let r=0;r<2816;r++){let s=r%64,o=Math.floor(r/64);ni.fillStyle=["#31423f","#545753","#173c4b","#202b2d","#a3916e"][Vi(n.map).tiles[r]],ni.fillRect(s,o,1,1),ni.fillStyle=["#05101e99","#08111e52","#00000000"][n.known[r]],ni.fillRect(s,o,1,1)}let i=(r,s,o)=>{ni.fillStyle=o,ni.fillRect(r.x-s,r.y-s,2*s,2*s)};for(let r of li)i(r,1,"#ffbb3c");for(let r of n.posts)i(r,1.1,[kr,ur][r.owner]||"#eee5c8");for(let r of n.all)(uo(n,r)||Tn(r)==="hq")&&i(r,Tn(r)==="hq"?1.6:ut(r).house?.91:.54,r.team?ur:kr);ni.strokeStyle="white",ni.lineWidth=.36,ni.beginPath();for(let r of[K(0,0),K(hi,0),K(hi,ii),K(0,ii)]){let s=Ls(r);ni.lineTo(s.x,s.y)}ni.closePath(),ni.stroke()}function z1(n,t,e){Nc(),e6(n,e,t),$.clearRect(0,0,hi,ii);for(let o of n.scars){if(n.known[xe(o)]!==2||n.clock-o.t>50)continue;let a=Gt(o),l=o.r*ht.u;$.save(),$.globalAlpha=Math.min(.54,(50-(n.clock-o.t))/9),$.translate(a.x,a.y),$.scale(1,Ze);let f=$.createRadialGradient(0,0,0,0,0,l*1.32);f.addColorStop(0,"#161213db"),f.addColorStop(.56,"#191516b9"),f.addColorStop(1,"#110d0b00"),$.fillStyle=f,$.fillRect(-l*1.4,-l*1.4,l*2.8,l*2.8);for(let c=0;c<23;c++)$.rotate(2.39),$.fillStyle=c%2?"#171515b3":"#322722a6",$.fillRect(l*(.18+c%8*.087),0,l*.147,l*.09);$.restore()}let i=$.createRadialGradient(hi*.45,ii*.44,ii*.12,hi*.45,ii*.44,Math.max(hi,ii)*.72);i.addColorStop(0,"#ffedc905"),i.addColorStop(.53,"#0b1c310e"),i.addColorStop(1,"#000818aa"),$.fillStyle=i,$.fillRect(0,0,hi,ii),$w(n),$.save(),$.globalCompositeOperation="screen";for(let o of[16,48])for(let a of[8,12,27.58,32.45,39.72])if(!(!U0.lampVisible(o,a)||n.known[xe({x:o,y:a})]!==2))for(let l of[-1,1])Ge(Gt({x:o+l*.622,y:a},2.87),ht.u*.32,"#ffce8e",.19);for(let o of n.all){if(!ji.has(o.id)||!ut(o).house||!Re(o)||ze(n,o))continue;let a=ut(o),l=a.rad;if(a.side===0&&(a.key==="camp"||a.key==="plant"||a.key==="hq"||a.key==="tech")){let[f,c,u]=Qw[a.key],h=B1(o,f,u);Ge(Gt(h,c),ht.u*.352,"#ffd797",.315),Ge(Gt(h,.21),ht.u*.68,"#ffac58",.145)}a.side===1&&Ge(Gt(o,l),ht.u*l,"#43baff",.16)}$.restore(),$.save();for(let o of n.zones){if(n.known[xe(o)]!==2)continue;let a=n.clock<o.start,l=Gt(o),f=o.end-n.clock;$.globalAlpha=$t(f*2,0,1),Je(o,o.r,a?"#ffc87220":"#92237448",0,!0),$.setLineDash(a?[3,4]:[]),Je(o,o.r,a?"#ffcf86":"#ef85c0bb",1.25),$.setLineDash([]);for(let c=0;c<8&&!a;c++){let u=c*2.4+o.x,h=(c*.37+n.clock*.61)%1,d=o.r*(.28+c*.08),p=Gt(K(o.x+Math.cos(u)*d,o.y+Math.sin(u)*d),h*.95);Ge(p,ht.u*.23,"#e849aa",.38*(1-h))}$.beginPath(),$.ellipse(l.x,l.y,o.r*ht.u,o.r*ht.u*Ze,0,-Math.PI/2,-Math.PI/2+6.28*Math.min(1,f/8)),$.strokeStyle=a?"#ffdf84":"#ffaad4",$.lineWidth=2,$.stroke()}for(let o of n.fx)if(o.kind==="purified"&&n.known[xe(o)]===2){let a=(n.clock-o.t)/o.life;$.globalAlpha=1-a,Je(o,o.r*a,"#ffb456",3),Ge(Gt(o),ht.u*o.r,"#ff9240",.6*(1-a))}$.restore();for(let o of n.fx)if(o.kind==="consume"&&n.known[xe(o)]===2&&n.known[xe(K(o.tx,o.ty))]===2){let a=(n.clock-o.t)/o.life,l=K(o.tx+(o.x-o.tx)*a,o.ty+(o.y-o.ty)*a);n.known[xe(l)]===2&&Ge(Gt(l,.32+a+Math.sin(a*3.14)),ht.u*.41,"#ff8242",.9)}for(let o of n.fx)if(o.kind==="fracture"&&n.known[xe(o)]===2){let a=(n.clock-o.t)/o.life;for(let l=0;l<9;l++){let f=c=>Gt(K(o.x+c*Math.cos(l*2.4),o.y+c*Math.sin(l*2.4)),.6+Math.sin(a*3.14)*(.5+l%3*.32));rn(f(a*1.48),f(a*1.48+.32*(1-a)),"#99f8ff",2.7*(1-a))}}t6(n,e);for(let[o,a]of co.entries()){let l=n.teams[o],f=$o(n,o),c=f?"#ffd07a":o?ur:kr;Je(a,3,c+"b0",2);let u=f?"断援 "+Math.ceil(l.cutUntil-n.clock)+"s":l.raid?"争夺 "+Math.floor(l.raid*50)+"%":"补给站";On(Gt(a,1.8),(o?"敌方":"我方")+u,c)}for(let o of n.posts){let a=[kr,ur][o.owner]||"#ffdc8c";Je(o,2.8,a+"9c",2),On(Gt(o,3.18),o.name+(o===n.posts[0]?" · 侦察":" · 增收")+(o.meter?" "+Math.round(100*o.meter)+"%":o.owner===-1?" · 争夺":o.owner?" · 敌占":" · 我方"),a)}n.teams[0].side===0&&ht.z>.65&&On(Gt(li[0],1.43),"琥珀矿","#ffd984");let r=xn(n);if(t.plan){let o=[...r.sites.map(a=>[a,6]),...r.list.filter(a=>Re(a)&&ut(a).house).map(a=>[a,Xp(a)])];$.beginPath();for(let[a,l]of o){let f=Gt(a),c=ht.u*l;$.moveTo(f.x+c,f.y),$.ellipse(f.x,f.y,c,c*Ze,0,0,Math.PI*2)}$.fillStyle=kr+"0f",$.fill(),$.save();for(let a=0;a<o.length;a++){let[l,f]=o[a],c=!1;$.beginPath();for(let u=0;u<=144;u++){let h=u*Math.PI/72,d=K(l.x+Math.cos(h)*f,l.y+Math.sin(h)*f);if(o.some(([m,x])=>l!==m&&gt(m,d)<x)){c=!1;continue}let p=Gt(d);c?$.lineTo(p.x,p.y):$.moveTo(p.x,p.y),c=!0}$.strokeStyle=kr+"ac",$.lineWidth=1.35,$.stroke()}$.restore()}for(let o of n.all){if(!ji.has(o.id))continue;let a=ut(o),l=a.side===2,f=t.ids.includes(o.id),c=o.team?ur:t.hoverRole===o.type&&(t.roster||t.ids).includes(o.id)?"#ffda83":kr,u=a.rad;if(o.leap){let p=o.leap,m=$t((n.clock-p.t)/Dn.wind,0,1),x=o.team?"#ff6949":"#ffbd68";$.setLineDash([4,4]),rn(Gt(o),Gt(p),x+"88",1.25),$.setLineDash([]);let g=p.radius??Dn.radius;Je(p,g,x+"7d",1.1),Je(p,g*(1-m*.77),x,1.65)}if(f){if(o.type==="2howl"&&t.ids.length===1&&(Je(o,p0,ze(n,o)?"#88888896":"#ff835aba",1.75),!ze(n,o)))for(let g of r.list)!ut(g).house&&Re(g)&&gt(o,g)<=p0&&!ze(n,g)&&Je(g,ut(g).rad+.09,g.chill>0?"#9fe8ff":"#ff975891",1.6);if(o.type==="1tower"&&Re(o)){for(let g of r.list)g!==o&&g.type===o.type&&Re(g)&&gt(o,g)<=8&&!ze(n,g)&&rn(Gt(o,1.6),Gt(g,1.6),r.supply-r.load>=18?"#89f3ff":"#ff7a43",2);Je(o,6,"#68ebff96",1.4)}let p=As[a.gun];$.setLineDash([5,5]),p&&t.ids.length===1&&!o.sleep&&Je(o,p.reach+u,c+"79");let m=o,x=t.ids.length<=4||t.ids[0]===o.id;for(let g of x?o.rally?[o.rally]:o.cmds:[])rn(Gt(m),Gt(g),c,1.4),Je(g,.28,c),m=g;$.setLineDash([])}let h=Gt(o,a.key==="choir"?4.12:a.key==="thorn"?3.14:a.fly?3.24:a.house?u*1.3+1:u*1.4+1.14);if(Gp(n,o)){let p=o.team?Math.PI:0;for(let m=-5;m<5;m++){let x=g=>Gt(K(o.x+(u+.36)*Math.cos(p+g*.18),o.y+(u+.36)*Math.sin(p+g*.18)),.38);rn(x(m),x(m+1),n.clock-o.blocked<.24?"#fff5ad":"#7ce6ff",3)}}o.frost>n.clock&&o.chill>0&&Je(o,u+.2,"#7fefff",2),o.disease>n.clock&&On({x:h.x,y:h.y-12},"疫 "+Math.ceil(o.disease-n.clock),"#ffacd5");let d=$t(ht.u*u*1.42,17,104);if(o.burning>n.clock){let p=Gt(o,.52);ar($,o.id,2,p.x,p.y,ht.u*.405,.74,e*4)}if(n.clock-o.blocked<.15){let p=Gt(o,.98);Ge(p,ht.u*.45,"#ffdc8d",.96)}if(o.sleep){if(!a.side){let p=Math.cos(o.angle),m=Math.sin(o.angle);for(let x of[-1,1]){let g=K(o.x+2*p-x*.609*m,o.y+2*m+x*.609*p);Ge(Gt(g,.98),ht.u*.18,"#ffdda6",.46),Ge(Gt(K(o.x+1.572*p-x*.38*m,o.y+1.572*m+x*.38*p),1.708),ht.u*.26,"#ffe2a9",.33);let y=Gt(K(g.x+p*.82,g.y+m*.82),.02);$.save(),$.translate(y.x,y.y),$.scale(1,Ze),$.rotate(o.angle+Math.atan2(ht.b,ht.a)),$.scale(1.94,.66),Ge(K(0,0),ht.u*.96,"#ffc26c",.24),$.restore()}}On(Gt(o,a.side===0?4.21:a.side===2?2.52:3.58),Tt[a.side].seed,"#ffe4a1");continue}if(a.house&&ht.z>.51&&!o.build){let p={hq:"◆",grid:"供电",camp:"出兵",tower:"✛",mine:"⬢",plant:"造车",tech:"✦",scan:"◎",beam:"◇",silo:"↑",thorn:"防御",air:"机库",pit:"采集",choir:"狂躁",forge:"孵化"}[a.key]||"◆",m={grid:"#ffde74",camp:"#8debc6",mine:"#ffae72",plant:"#92cfff",air:"#92cfff",pit:"#ffb07b",choir:"#ffe4b0",forge:"#ff93b4",thorn:"#cbf565",tower:"#ffabac",tech:"#d9a8ff",scan:"#62ffde",beam:"#87ccff",silo:"#ff9476"}[a.key];On(K(h.x,h.y-17),(o.team?"敌 ":"")+p+" "+a.name+(a.key==="scan"&&!o.team?ze(n,o)||!r.on?" · 离线":n.clock%30<6?" · 截听中":" · "+Math.ceil(30-n.clock%30)+"s":""),o.team?ur:m||"#eff7f5")}else if(!a.house&&!o.build){a.key==="escort"&&!o.team&&On(K(h.x,h.y-15),o.missiles?"反甲导弹":"速射机炮",o.missiles?"#ffbb69":kr);let p=o.team?ur:a.key==="at"?"#ffa255":a.miner?"#ffda69":a.body==="inf"?"#75f3d1":"#83cfff";$.save(),$.translate(h.x,h.y-7),$.fillStyle=p,$.strokeStyle="#071217",$.lineWidth=1.6,$.beginPath(),o.team?($.moveTo(-5,-3),$.lineTo(5,-3),$.lineTo(0,4)):a.key==="at"||a.fly?($.moveTo(0,-5),$.lineTo(5,0),$.lineTo(0,5),$.lineTo(-5,0)):a.body==="inf"?$.arc(0,0,3.5,0,Math.PI*2):$.rect(-5,-3,10,6),$.closePath(),$.fill(),$.stroke(),$.restore(),f&&t.ids.length===1&&On(K(h.x,h.y-24),a.name,p)}if((f||t.hoverRole===o.type&&(t.roster||t.ids).includes(o.id)||o.team&&(!l||a.house)||o.build||o.hp<o.max-.01||o.q.length)&&($.fillStyle="#090f14",$.fillRect(h.x-d/2-1,h.y-1,d+2,6),$.fillStyle=o.build?"#ffe286":c,$.fillRect(h.x-d/2,h.y,d*(o.build?1-o.build/a.time:o.hp/o.max),4),o.shield>0&&($.fillStyle="#69dcff",$.fillRect(h.x-d/2,h.y-3,d*o.shield/(o.max*.32),2))),(ze(n,o)||!r.on&&!o.team&&a.power<0)&&On(K(h.x,h.y-9),ze(n,o)?"失能":"缺电",ur),o.disease>n.clock&&On(K(h.x,h.y-7),"感染",ur),l&&o.team&&!a.house){let p=Gt(o,zh(o)+.72);Ge(p,ht.u*.33,"#ff3009",.29)}o.shield>0&&n.clock-o.lastHit<.3&&Ge(Gt(o,zh(o)),ht.u*(u+.56),"#42cffe",.46),a.house&&a.side===2&&!o.sleep&&Ge(Gt(o,u),ht.u*u,"#ff3413",.17+.06*Math.sin(e*6))}if(t.plan&&t.cursor){let o=t.cursor,a=t.plan,l=or(n,0,a,o),f=l?ur:kr;Je(o,a.rad,f+"5b",1,!0),Je(o,a.rad,f,2);for(let u of[-1,1])for(let h of[-1,1]){let d=u*(a.rad+.06),p=h*(a.rad+.06),m=Gt(K(o.x+d,o.y+p));rn(m,Gt(K(o.x+d*.56,o.y+p)),f,2),rn(m,Gt(K(o.x+d,o.y+p*.56)),f,2)}let c=Gt(o,(t.ghostHeight||a.rad)+.28);if(c.y=Math.max(24,c.y),On(c,l||"可放置 · "+a.name,f),a.id==="1tower"){Je(o,8,"#7dd6ff8a",1.3);for(let u of r.list)u.type===a.id&&Re(u)&&gt(u,o)<=8&&!ze(n,u)&&rn(Gt(o,1.5),Gt(u,1.5),"#82edff",2)}}let s=n.teams[0].ambush;if(s&&!t.skill){let o=s.paused?"#ff8a67":"#ffcd6a";$.setLineDash([5,4]),Lc(ah(s),o+"ae","#ffbd5814",!0),$.setLineDash([]),Lc(s,o,"#ff8c2026"),On(Gt(s,.4),s.paused?"预设暂停":"预设 · 等待敌群",o)}if(t.skill==="line"||t.skill==="standby"){let o=oc(r,n.clock);for(let a of o)Je(a,sr.range,"#ffb253c0",1.6);if(t.cursor&&o.length){let a=t.cursor,l=o.sort((c,u)=>gt(a,c)-gt(a,u))[0],f=gt(a,l)<=sr.range&&!Gi(a.x,a.y);t.skill==="standby"&&f&&($.setLineDash([6,5]),Lc(ah(sh(l,a)),"#ffcf8c","#ffbd581e",!0),$.setLineDash([])),Lc(sh(l,a),f?"#ffb253":ur,f?"#ff991922":"#ff33002c"),rn(Gt(l,1.2),Gt(a),f?"#ffb253":ur)}}else t.skill&&t.cursor&&Je(t.cursor,5,"#ffbb5c",2);if(t.marker&&e-t.marker.t<.7&&Je(t.marker,.23+(e-t.marker.t)*1.16,kr,2),t.box){let{a:o,b:a}=t.box;$.fillStyle="#65d7cc22",$.fillRect(o.x,o.y,a.x-o.x,a.y-o.y),$.strokeStyle=kr,$.strokeRect(o.x,o.y,a.x-o.x,a.y-o.y)}(n.frame%3===0||t.mapTime===void 0||e-t.mapTime>.14)&&(n6(n),t.mapTime=e)}function Xy(){let{x:n,y:t,z:e}=ht;return{x:n,y:t,z:e}}function qy(n){let t=n.view;if(t&&[t.x,t.y,t.z].every(Number.isFinite)?(ht.z=$t(t.z,.38,3.1),$i(t)):Jw(),n.started)for(let e of n.all){let i=ut(e),r=Or(i,e.sleep||i.key==="hq"&&e.build>i.time*.7125,e.id);b1(r,i.side===2),i.house&&P0(r,i,Tc(e))}}var Uy=0;function Yy(n){let t=++Uy;if(window.smallFront||!window.requestIdleCallback||navigator.deviceMemory<4)return;let e=n.teams.flatMap(s=>Er[s.side]||[]).filter(s=>s.side<3),i=[];for(let s of e)for(let o=0;o<(s.id==="2inf"?5:1);o++)i.push(()=>b1(Or(s,!1,o),s.side===2));for(let s of[1,2])for(let o of e)o.house&&i.push(()=>P0(Or(o),o,s));function r(s){t!==Uy||!i.length||n.won!==null||((s.didTimeout||s.timeRemaining()>3)&&!document.hidden&&i.shift()(),requestIdleCallback(r,{timeout:550}))}requestIdleCallback(r,{timeout:550})}var r6=new xi(.016,.039,3,10).rotateZ(-Math.PI/2).translate(1.5,0,0),s6=new Jn({color:5569279}),hr,ds,O0,Ue,Ci,ps,Vh=0,Ki=document.createElement("canvas");Ki.tabIndex=0;Ki.setAttribute("aria-label","拖动或按左右键旋转模型，滚轮缩放");function o6(){hr=new c0({canvas:Ki,antialias:!0,alpha:!0,powerPreference:"high-performance"}),hr.setPixelRatio(Math.min(Math.max(devicePixelRatio,1.4),2)),hr.shadowMap.enabled=!0,hr.shadowMap.type=Ss,hr.toneMapping=Vo,hr.toneMappingExposure=1.16,ds=new Ui,O0=new wr(-1,1,1,-1,.01,40);let n=new eo(hr),t=new w0;ds.environment=n.fromScene(t,.06).texture,n.dispose(),t.dispose(),ds.environmentIntensity=.49,ds.add(new Oo(13098495,5982528,1.09));for(let[f,c,u,h,d]of[[16772832,2.53,4,6,3],[12702948,3.05,-4,3,-5],[9940419,.73,0,1,4]]){let p=new $s(f,c);p.position.set(u,h,d),u===4&&(p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.normalBias=.004,p.shadow.bias=-24e-5,ds.userData.key=p),ds.add(p)}ps=new bn,ds.add(ps),Ci=new bn,ds.add(Ci);let e=new ge(new xi(.728,.733,.021,96),new Sn({color:857886,roughness:.91,metalness:.08,envMapIntensity:.16}));e.position.y=-.012,e.receiveShadow=!0,Ci.add(e);for(let f of[.58,.707]){let c=new ge(new Bl(f-.004,f,96),new Jn({transparent:!0,opacity:.62}));c.rotation.x=-Math.PI/2,c.position.y=.001,Ci.add(c)}let i=[];for(let f=0;f<72;f++){let c=f*Math.PI/36;for(let u of[.666,f%6?.689:.705])i.push(u*Math.cos(c),.001,u*Math.sin(c))}let r=new We;r.setAttribute("position",new Yt(i,3));let s=document.createElement("canvas");s.width=s.height=128;let o=s.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"#01060cf5"),a.addColorStop(.53,"#03081280"),a.addColorStop(1,"#01040900"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new ge(new Le(1,1),new Jn({transparent:!0,map:new mi(s),depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.002,Ci.add(l),Ci.add(new Ml(r,new $a({color:11977928})))}var G1;function Hh(){G1?.remove(),G1=null,Vh++,Ue&&(dc(Ue),_0(Ue),Ue.rig?.skeleton.dispose(),ps.remove(Ue),Ue=null),Ki.remove()}async function Zy(n,t,e=0,i=!1){Hh();let r=Vh;if(await O1(),!n.isConnected||r!==Vh)return;hr||o6();let s=P0(Or(t,i),t,i?0:e);if(Ue=s.getObjectByName("arm1")?Ph(s,t.side===2):s.clone(),i&&t.id==="0hq")for(let Z of Ue.children){if(!Z.name.startsWith("jack"))continue;let[it,wt]=Z.name.slice(4).split(":").map(Number);Z.rotation.y=it*wt*1.54,Z.position.y=.916}t.id==="0tank"&&(Ue.position.x=-.219),t.id==="0arty"&&(Ue.position.x=-.646),ps.add(Ue),ps.rotation.y=i&&t.id==="0hq"?.245:["0grid","0hq","0mine","0camp","0plant"].includes(t.id)?.74:t.id==="0at"?-.602:t.id==="0tank"?.204:t.id==="0arty"?-1.534:t.id==="0inf"?.055:t.miner?.54:t.fly?.22:t.id==="1mech"||t.id==="2runner"?-.11:Ue.rig?.23:.48;let o=new oi().setFromObject(Ue),a=o.max.y,l=Math.max(o.max.z-o.min.z,o.max.x-o.min.x),f=Math.max(a*1.22,l*(t.id==="0tank"?1.02:.94))*(t.house&&!i?1.12:1),c=ds.userData.key,u=c.shadow.camera,h=f*.93;Object.assign(u,{top:h,bottom:-h,left:-h,right:h,near:.1,far:25}),c.shadow.normalBias=.0028*f,u.updateProjectionMatrix(),Ci.children[3].scale.setScalar(Ue.rig?.63:1.12),Ci.visible=!t.fly,Ci.scale.setScalar(f*.916),Ci.position.y=t.fly?-.28*f:Math.min(0,o.min.y);for(let Z=1;Z<=2;Z++)Ci.children[Z].material.color.setHex(Tt[t.side].color);n.replaceChildren(Ki);let d=t.id==="2pit"?.94:t.id==="2forge"?.57:["0camp","0plant","0tower"].includes(t.id)?.246:t.id==="0tank"?.146:t.id==="0arty"?.142:t.miner?.19:t.fly?-.44:t.house&&!i?.49:Ue.rig?.145:.36,p=t.id==="0plant"?.896:t.id==="0arty"?.948:1,m,x=0,g=!1;Ki.onpointerdown=Z=>{m={x:Z.clientX,y:Z.clientY},Ki.setPointerCapture(Z.pointerId)},Ki.onpointermove=Z=>{m&&(ps.rotation.y+=(Z.clientX-m.x)*.012,d=rr.clamp(d+(Z.clientY-m.y)*.006,t.fly?-.51:.044,1.37),m={x:Z.clientX,y:Z.clientY})},Ki.onlostpointercapture=()=>{m=null},Ki.onwheel=Z=>{Z.preventDefault(),p=rr.clamp(p*Math.exp(-Z.deltaY*.0018),.75,y?2.74:2.3)},Ki.onkeydown=Z=>{["ArrowLeft","ArrowRight"].includes(Z.key)&&(ps.rotation.y+=Z.key==="ArrowRight"?.24:-.24,Z.preventDefault(),Z.stopPropagation())};let y=n.parentElement.querySelector("[data-portrait]");y&&(y.onclick=()=>{let Z=p<1.79;p=Z?2.74:1,d=Z?.045:.145,y.textContent=Z?"全身":"近看"});let v=n.parentElement.querySelector("[data-profile]");if(v){let Z=ps.rotation.y,it=0;v.onclick=()=>{it=(it+(t.id==="0at"?2:1))%3,ps.rotation.y=[Z,Math.PI*.5-.43,-Math.PI*.5-.43][it],v.textContent=["侧面","另一侧","复位"][t.id==="0at"?(3-it)%3:it]}}let M=n.parentElement.querySelector("[data-cargo]"),T=!1,S=-100,_=0;M&&(M.onclick=()=>{T||(S=performance.now()*.001),T=!T,M.textContent=T?"装满":"卸货"});let b=n.parentElement.querySelector("[data-leap],[data-strike]"),E=[];if(t.id==="1drone"||t.id==="1mech")for(let Z of[-1,1]){let it=t.fly?Ue:Ue.getObjectByName("cutter"+Z),wt=new ge(r6,s6);wt.position.set(t.fly?.365:.892,t.fly?-.23:0,t.fly?.416*Z:0),wt.scale.setScalar(t.fly?.6:1),it.add(wt),E.push(wt)}let w=Ue.rig?.bones.weapon?_x(Ue,t.id==="0at"):null,A=-100;b&&(b.onclick=()=>{let Z=performance.now()*.001;w&&Z<A+.27||(A=Z+(w?.42:0))});let R=n.parentElement.querySelector("[data-assemble]"),C=n.parentElement.querySelector("[data-order]"),L="0tank",U=.71,O=!1,F=!0,W;if(R){let Z=document.createElement("label");G1=Z,Z.className="assemblySlider",Z.innerHTML='<b></b><input type="range" min="0" max="1000" step="1" aria-label="装甲车间装配进度"><output></output>',(n.closest(".pairGrid")||n.closest(".showcase")).after(Z);let it=Z.querySelector("input"),wt=Z.querySelector("b"),Y=Z.querySelector("output");it.oninput=()=>{U=Number(it.value)/1e3,F=!1,O=!1,R.textContent=U>=1?"重播":"继续"},W=()=>{let at=mt[L].name,yt=(U<.22?"底盘就位":U<.587?"吊装炮塔":U<.69?"解除吊索":U<.825?"收回吊钩":"整车待发")+" · "+Math.round(100*U)+"%";wt.textContent!==at&&(wt.textContent=at),Y.textContent!==yt&&(Y.textContent=yt,it.setAttribute("aria-valuetext",yt)),it.value=String(Math.round(U*1e3))},R.onclick=()=>{(F||U>=1)&&(U=0,F=!1),O=!O,R.textContent=O?"暂停":"继续"},C.onclick=()=>{L=L==="0tank"?"0arty":"0tank",C.textContent=L==="0tank"?"换自行炮":"换坦克"}}let G=n.parentElement.querySelector("[data-preview]");G&&(G.onclick=()=>{g=!g,G.textContent=g?"静止":Ue.rig||t.miner||t.id==="0tank"||t.id==="0arty"||t.id==="1mech"?"行进":"旋转"});function j(Z){if(r!==Vh||!n.isConnected||(requestAnimationFrame(j),document.hidden||Z-x<30))return;let it=n.clientWidth,wt=n.clientHeight;if(!it||!wt)return;let Y=x?Math.min(.065,(Z-x)/1e3):0;x=Z,(Ki.width!==Math.floor(it*hr.getPixelRatio())||Ki.height!==Math.floor(wt*hr.getPixelRatio()))&&hr.setSize(it,wt,!1);let at=Z*.001,dt=at-A,yt=t.id==="2runner",pt=Dn.wind+Dn.flight,Vt=yt&&dt<pt,Oe=yt&&dt<pt+.55?Math.sin(Math.PI*dt/(pt+.55))**2:0,jt=it/wt,ce=Math.max(f*.521,l*.587/jt)*(1+.36*Oe)/p;Object.assign(O0,{left:-ce*jt,right:ce*jt,bottom:-ce,top:ce}),O0.updateProjectionMatrix();let Se=t.fly?0:a*(t.id==="0plant"?.434:.49)+.34*Oe+Math.max(0,p-1)*a*(w?.167:.173);if(O0.position.set(Math.cos(.43)*Math.cos(d)*12,Se+Math.sin(d)*12,Math.sin(.43)*Math.cos(d)*12),Ci.visible=!t.fly||d>.07,O0.lookAt(0,Se,0),Ue.rig)wc(Ue,{id:3,type:t.id,walk:g&&!Vt,prepare:w&&dt<0?1+dt/.42:0,lastHit:-10,leap:Vt?{t:A}:null,landed:yt&&!Vt?A+pt:-10,fired:yt||dt<0?-10:A},at,at,Y);else if(t.id==="0tank"||t.id==="0arty")g&&(_+=Y*1.47,y0(Ue,_));else if(t.id==="0truck"){let et=T?Math.min(1,(at-S)/1.65):0;g&&!(et>0&&et<1)&&(_+=Y*1.64),Fp(Ue,_,Math.min(1,Math.max(0,1-(et-.32)*4)),et)}else t.id==="1mech"?gc(Ue,{id:3,walk:g,fired:A},at,Y,at):(t.id==="1drone"&&gh(Ue,{id:3,fired:A},at,Y,at),!m&&g&&(ps.rotation.y+=Y*.57));R&&(O&&(U=Math.min(1,U+Y/mt[L].time),U>=1&&(O=!1,R.textContent="重播")),W(),ph(Ue,{type:L,left:mt[L].time*(1-U)},Or,!1,e)),(t.id==="2pit"||t.id==="2forge")&&mh(Ue,at,0,at%3.5,Math.min(1,at%5/4),(at+1)%5),w&&w(dt);for(let et of E)et.visible=at-A<.29;for(let et of Ue.children)et.name==="radar"&&(et.rotation.y+=Y*.6),et.name==="rotor"&&(et.rotation.y+=Y*15);Ue.rig?Ci.children[3].material.opacity=1-Math.min(1,Ue.position.y)*.84:Ci.children[3].material.opacity=1,hr.render(ds,O0)}requestAnimationFrame(j)}var he=n=>document.querySelector(n),a6=n=>[...document.querySelectorAll(n)],Zt=(n,t,e="")=>'<button data-action="'+n+'" class="'+e+'">'+t+"</button>";function ks(n){try{return JSON.parse(localStorage.getItem("af3.r19."+n))}catch{return null}}function B0(n,t){try{return t==null?localStorage.removeItem("af3.r19."+n):localStorage.setItem("af3.r19."+n,JSON.stringify(t)),!0}catch{return!1}}function W0(n){return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0")}window.smallFront=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<600;var X=null,ot={},Fe=0,Ns=2,V1=!1,Oc=!1,Us=ks("mute")||!1,dr,z0=ks("quality")??(window.smallFront?0:1),jy=0,jh=0,Wh=0,Jy="",ga=0,Ao=!0,$y=-1,V0=1,Xh=-1,X1=0,Qi=new Set,pa=null,G0=!!ks("dragMap"),ma=!!ks("edgeScroll"),Fs=null,k0=n=>n.house?["tower","beam"].includes(n.key)?1:0:n.body==="inf"?2:3,zr=he("#hud"),mr=he("#modal"),Uc=he("#radar"),Jh=new Audio(F0("harbor.m4a")),$h=new Audio(F0("alarm.m4a"));Jh.loop=!0;Jh.volume=.26;$h.volume=.47;for(let n of new Set([...Tt.map(t=>t.atlas),"cover","reinforcements"]))document.body.style.setProperty("--"+n,'url("'+F0(n+".webp")+'")');function Bc(){a6('[data-action="mute"]').forEach(n=>n.textContent=Us?"静音":"声音开"),Us||!X||mr.open?(Jh.pause(),$h.pause()):Jh.play().catch(()=>{})}function Z1(){Us||($h.currentTime=0,$h.play().catch(()=>{}))}window.addEventListener("pointerdown",()=>{!Us&&window.AudioContext&&(dr??=new AudioContext,dr.resume().catch(()=>{}))});function q0(n,t=.12,e=.035,i=!1){if(!dr||Us)return;let r=dr.currentTime,s=dr.createGain(),o=dr.createOscillator();if(o.type=i?"triangle":"sine",o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(n*.32,r+t),s.gain.setValueAtTime(e,r),s.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(s).connect(dr.destination),o.start(),o.stop(r+t),i){let a=dr.createBuffer(1,Math.ceil(dr.sampleRate*t),dr.sampleRate),l=a.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=Math.random()*2-1;let f=dr.createBufferSource(),c=dr.createBiquadFilter();c.frequency.value=n*5,f.buffer=a,f.connect(c).connect(s),f.start()}}var l6=["0torch","0field","0escort","0scan","0beam","0silo","2thorn","2pit","2forge","0tank","0arty","0truck"],Os=n=>{let t=l6.indexOf(n.id);return t>=0?'<div class="pic" style="background-image:var(--reinforcements);background-size:400% 300%;background-position:'+t%4*100/3+"% "+Math.floor(t/4)*50+'%"></div>':'<div class="pic" style="background-image:var(--'+Tt[n.side].atlas+");background-position:"+n.slot%4*100/3+"% "+Math.floor(n.slot/4)*50+'%"></div>'};function j1(n){let t=As[n.gun];return Os(n)+"<h3>"+n.name+"　<small>"+n.cost+" "+Tt[n.side].resource+" / "+n.time+" 秒</small></h3><p>"+n.tip+"</p><small>耐久 "+n.hp+(n.power?"　电力 "+(n.power>0?"+":"")+n.power:"")+(n.count>1?"　每批 "+n.count+" 人":"")+"</small><p>"+(t?t.name+" · "+t.damage+" 伤害 / "+t.cd+" 秒 · 射程 "+t.reach+"<br>":"")+(n.id==="2runner"?"飞扑 · "+Dn.damage+" 基础伤害 · 蓄势 "+Dn.wind+" 秒 · 冷却 "+Dn.cooldown+" 秒<br>":"")+"前置　"+(n.needs.map(e=>ao(n.side,e)).join(" ＋ ")||"起始核心")+(X&&Fe===n.side&&d0(n,xn(X)).length?'<br><span class="alert">尚缺　'+d0(n,xn(X)).join("、")+"</span>":"")+"</p>"}function Ky(n){if(!X||X.won!==null||Fe!==n.side||!X.started||n.key==="hq")return"";let t=xn(X),e=Qp(t,n),i=t.have.has(n.key),r=t.team.track===n.key;return'<section class="routePanel"><small>本局条件　'+e.filter(s=>s.done).length+" / "+e.length+'</small><div class="branches">'+e.map(s=>{let o=s.item&&ra(X,t,s.item),a=(s.done?"✓ ":o?"◷ ":"◇ ")+s.name+(!s.done&&o?" "+o.seconds+"s":"");return s.item?Zt("info"+s.item.id,a,s.done?"done":""):"<span>"+a+"</span>"}).join("")+"</div>"+(i?"<b>已在战场部署</b>":r?Zt("unpin","停止追踪"):Zt("track"+n.id,"追踪"+n.name+"　→","gold"))+"</section>"}function qh(n){n&&(Pi([n]),$i(n))}function Qy(){Xn();let n=e1(X);if(n.job)return qh(Si(X,n.job.unit));if(n.post){$i(n.post),n.post.name&&Xe("选中地面部队，点击"+n.post.name+"金圈并守满 6 秒");return}if(n.skill)return X0("skill");if(n.reason&&n.d)return Yh(Fe,n.d.id);n.d&&J1(n.d)}function c6(){let n=xn(X),t=uc(X,n);if(!t)return;let e=t.origin?.name,i=t.wait>0&&t.wait<=25?"尸潮预警　"+t.wait+" 秒":"拦截尸潮",r=e?t.origin.name+"已被感染群落占领。":"敌方目前从东岸感染源增援。";pr(i,'<div class="brief"><div class="theater"><canvas width="640" height="440" id="board"></canvas><div><i></i>我军　<i></i>敌军　<i></i>聚集区</div></div><section><small>断潮港　 /　防守方案</small><h3>01　守住桥口</h3><p>'+t.text+"</p>"+Zt("intercept",t.action,"gold")+"<h3>02　切断兵源</h3><p>"+r+"派地面部队夺取"+t.station.name+"，独守 6 秒。"+(e?"占领后，尚未出现的援兵会中断。":"守住据点，迫使尸群从对岸出发。")+"</p>"+Zt("outpost","定位"+t.station.name)+Zt("close","返回战场")+"</section></div>",!0),ux(he("#board").getContext("2d"),X,t)}function f6(){let n=xn(X),t=uc(X,n);if(Br(),!t)return;if(!n.on)return Qy();let e=n.list.find(o=>o.type===t.tower?.id&&Re(o));if(t.line&&e)return qh(e),X0("standby");if(e&&Fe===1&&n.supply-n.load>=18)return qh(e);let i=e?Fe===1?mt["1grid"]:mt["0plant"]:t.tower;if(!i)return $i(Ie[0]);let r=ra(X,n,i);if(r)return qh(Si(X,r.unit));let s=ts(X,0,i,n);if(!s)return J1(i);t1(X,i)?Xe("已追踪"+i.name+" · "+s):Xe(s)}function t_(){let n=X.teams[0],t=Object.entries(n.first||{}).filter(([e])=>mt[Fe+e]||e==="post");return t.length?'<details class="timeline"><summary>本局进度　'+t.length+" 项</summary><ol>"+t.map(([e,i])=>"<li><time>"+W0(i)+"</time>　"+(e==="post"?"首次占站":mt[Fe+e].name)+"</li>").join("")+"</ol></details>":""}function u6(n,t,e){let i=Tt[Fe],r=ot.plan,s=t.title,o=t.body,a="",l=t.pin?"追踪　"+t.pin.name:"下一步",f=X.teams[1],c=X.started&&Tt[f.side].swarm&&ia(X)<=25;if(!X.started)l="部署　/　01",o=["南桥近，夺站每秒 +7，提防正面炮火。北桥窄，派小队绕后断援。","收容失守。合成人免疫感染，用冻雾标记再用脉冲击碎。","收容门已破。追随王的号令，夺站增援，阵亡尸群留下疫区。"][Fe]||o;else if(r)l="选址　/　"+r.name,s="确认建造位置",o="点战场放置，或用下方推荐位置。红色区域无法施工。",r.id==="1tower"&&(o="8 格内连线可联动。完工后剩余 "+(n.supply-n.load+r.power)+" 电力，放电需要 18。");else if(ot.skill||ot.go||ot.boxMode)l="战术指令",s=ot.skill?ot.skill==="standby"?"预设火带":ot.skill==="line"?"燃烧封锁":i.skill:ot.go?"指定进攻路线":"框选部队",o=ot.skill==="standby"?"在桥口点选火带位置。3 个可见地面敌人进入虚线区后自动开火。":ot.skill==="line"?"点击机枪堡圈内地面。火带垂直于炮塔射击方向。":ot.skill?i.tip:ot.go?"点击战场或小地图，部队沿途交战。":"拖动方框，松开选中。";else if(c&&!t.emergency){let d=uc(X,n);l="警报　/　"+(d.origin?.name||"东岸"),s="拦截尸潮",o=d.text,a=Zt("defense","看方案")}else t.action&&(a=Zt("next",t.action));t.pin&&!e&&!c&&(a+=Zt("unpin","取消追踪"));let u=t.needs?.filter(d=>d.done&&t.d?.needs.includes(d.key))||[],h=!e&&!c&&u.length>=2&&!t.busy&&!t.reason?'<div class="requisites">'+u.map(d=>"<em>✓ "+d.name+"</em>").join("")+"</div>":"";ms("#guide",'<div class="directive"><div><small>'+l+"</small><b>"+s+"</b></div><div>"+a+"</div></div><span>"+o+"</span>"+h),he("#guide").classList.toggle("urgent",!!t.emergency||!!c&&!e)}function Kh(){he("#teams").innerHTML=Tt.map((n,t)=>'<button data-action="side'+t+'" style="--hue:'+n.hue+'" class="faction '+(Fe===t?"on":"")+'">'+Os(mt[t+n.portrait])+"<div><b>"+n.name+"</b><br><span>"+n.tag+"</span></div><small>"+n.code+"</small></button>").join(""),Ns===Fe&&(Ns=Fe===2?0:2),he("#rival").innerHTML=Tt.map((n,t)=>t===Fe?"":'<option value="'+t+'" '+(Ns===t?"selected":"")+">"+n.name+"</option>").join(""),he("#resume").hidden=!ks("auto")&&!ks("manual"),Bc()}he("#rival").onchange=n=>Ns=+n.target.value;function pr(n,t,e=!1){Hh(),mr.className=e?"wide":"",mr.innerHTML="<header><h2>"+n+"</h2>"+Zt("close","×")+"</header>"+t,mr.open||mr.showModal(),Qi.clear(),Bc(),he("#tip").hidden=!0}function Br(){Hh(),mr.close(),Bc(),jh=performance.now(),Ao=!0}var kc=!1;function H0(n,t=0,e=n==="0hq"||n==="2hq"){let i=mt[n],r=he("#detail .showroom"),s=he("#detail [data-action=preview]");kc=!0,s&&(s.textContent="查看原画"),r.innerHTML='<div class="shelf">模型载入中…</div><div class="tools">'+(i.key==="hq"?Zt("toggleBase",e?"展开后":"展开前"):"")+(["0inf","0at"].includes(i.id)?"<button data-portrait>近看</button><button data-profile>侧面</button><button data-strike>开火</button>":"")+(["0tank","0arty"].includes(i.id)?"<button data-profile>侧面</button>":"")+(n==="0plant"&&!t?"<button data-assemble>装配</button><button data-order>换自行炮</button>":"")+(i.miner?"<button data-cargo>卸货</button>":"")+(i.house&&!e?Zt("damaged",t?"修复":"重损"):"")+"<button data-preview>"+(i.id==="0tank"||i.id==="0arty"||i.id==="0truck"||i.id==="1mech"||i.body==="inf"||i.side===2&&(!i.house||e)?"行进":"旋转")+"</button>"+(n==="2runner"?"<button data-leap>扑击</button>":i.id==="1mech"||i.id==="1drone"?"<button data-strike>开火</button>":i.side===2&&!i.house?"<button data-strike>攻击</button>":"")+"<small>拖动查看</small></div>",r.dataset.damage=String(t),r.dataset.initial=String(e),Zy(r.firstElementChild,i,t,e).catch(()=>{r.isConnected&&(r.innerHTML="<p>当前设备无法预览模型。</p>")})}function h6(n){let t=mt[n],e=Er[t.side],i=e.findIndex(r=>r.id===n);kc=!0,pr(t.name+"　 /　"+Tt[t.side].name,'<nav class="pairNav">'+Zt("info"+n,"‹ 返回档案")+"<div>"+Zt("pair"+e[(i+e.length-1)%e.length].id,"上一项")+"<small>"+String(i+1).padStart(2,"0")+" / "+e.length+"</small>"+Zt("pair"+e[(i+1)%e.length].id,"下一项")+'</div></nav><section id="detail" class="paired"><div class="pairGrid"><div class="board">'+Os(t)+'<b>原画</b></div><div class="showcase" data-unit="'+n+'"><div class="showroom"></div><b>实机模型</b></div></div>'+j1(t).slice(Os(t).length)+Ky(t)+"</section>",!0),H0(n)}function Yh(n=Fe,t=n+"hq",e=!1){kc=!1,pr("作战档案",Tt.map((i,r)=>Zt("atlas"+r,i.name,r===n?"on":"")).join("")+"<p>"+(Tt[n].story||Tt[n].tag)+"　 /　"+Tt[n].skill+" · "+Tt[n].tip+'</p><div class="catalog"><div class="gallery">'+Er[n].map(i=>Zt("info"+i.id,Os(i)+"<b>"+i.name+"</b>",i.id===t?"on":"")).join("")+'</div><section id="detail"><div data-unit="'+t+'" class="showcase">'+Zt("pair"+t,"并排对照","pairOpen")+Zt("preview","查看实机模型")+'<div class="showroom">'+Os(mt[t])+"</div></div>"+j1(mt[t]).slice(Os(mt[t]).length)+Ky(mt[t])+"</section></div><p>占领北站或南站需要地面战斗单位驻守 6 秒，可增加收入并扩展建造范围。摧毁对岸核心即胜利。</p>"+Zt("close",X?"返回战场":"返回部署"),!0),e&&H0(t)}function e_(n){let t=n==="2pit";pr("感染群落　/　建筑观察",'<section id="detail" class="mutation"><nav>'+Zt("morphPit","腐化坑",t?"on":"")+Zt("morphForge","血肉熔炉",t?"":"on")+'</nav><div class="showcase" data-unit="'+n+'"><div class="showroom"></div></div><h3>'+mt[n].name+"　<small>"+(t?"资源回收":"重型孵化")+"</small></h3><p>"+(t?"观察齿环收拢再张开。腐化坑吞噬附近遗骸，为尸群补充血肉。":"母卵膨大，骨瓣裂开后收回。血肉熔炉可孵化破门者，占领聚集区后可唤醒暴君。")+"</p>"+Zt("morphSide","选择感染群落","gold")+Zt("close","返回部署")+"</section>",!0),H0(n)}function Xn(){ot.plan=null,ot.skill=!1,ot.boxMode=!1,ot.go=!1,ot.box=null,ot.cursor=null,Ao=!0}function Pi(n){Xn(),ot.roster=null,ot.role=null,ot.hoverRole=null,ot.ids=[...new Set(n.map(t=>t.id))],q0(490,.082,.017)}var Ii=()=>ot.ids.map(n=>Si(X,n)).filter(n=>n&&n.hp>0);function Xe(n){Jy=n,ga=performance.now()+2450,Ao=!0}function xa(n="auto"){if(!X||X.won!==null)return!1;X.view=Xy();let t=B0(n,X);return t||Xe("存储不可用，无法保存战局"),t}function n_(){return["auto","manual"].map(n=>{let t=ks(n);return t?.version===3?Zt("load"+n,(n==="auto"?"自动":"手动")+" · "+Tt[t.teams[0].side].name+" "+W0(t.clock)):""}).join("")}function Fc(){!X||X.won!==null||(xa(),pr("战局暂停　"+W0(X.clock),"<p>地面点击为沿途交战，右键强制移动。点敌人集火，点己方设施再点地面设集结点。右键或中键拖图，也可点「拖图」切换左键。点「边滚」开启边缘卷屏。单指拖图，双指缩放。矿车卸货时哨狼贴身护送多收 35。哨狼靠近猎车兵切换导弹，工兵可修车。坦克不擅拆楼，带长弓拆裂甲孢巢。</p><p><b>侦察</b>　精炼厂＋燃气电厂 → 截听阵列（280 合金，10 秒，耗电 14）。通电后每 30 秒侦察敌方核心 6 秒。</p><p><b>天穹齐射</b>　火控中心＋截听阵列 → 发射井（980 合金，36 秒，耗电 52）。锁定可见目标，3 秒后连续打击三次，冷却 120 秒。</p><p>北站提供 14 格视野，夺取时侦察敌方桥头 10 秒。北路补给站被敌军独占 2 秒，防御塔正面屏障失效，生产减速 24 秒。派地面兵守站可打断，南站每秒收入 7。Shift 追加，Ctrl + 数字编队，数字调用。WASD 或方向键平移，Q 进攻，X 停止，P 暂停，滚轮缩放，空格定位警报。</p>"+Zt("close","继续战斗","gold")+Zt("save","手动存档")+Zt("atlas","作战档案")+(X.started&&Tt[Ns].swarm?Zt("defense","尸潮防守"):"")+t_()+"<p>读取进度</p>"+n_()+"<p>显示与节奏</p>"+Zt("grade","画质 · "+["流畅","标准","高"][z0])+Zt("rate","速度 × "+V0)+Zt("mute",Us?"静音":"声音开")+"<hr>"+Zt("restart","重新开始")+Zt("menu","返回部署")))}function q1(){B0("auto",null);let n=X.teams[0];pr(X.won?"行动成功":"核心失守","<p>"+Tt[n.side].name+"　 /　"+W0(X.clock)+"　击毁 "+n.kills+"　损失 "+n.deaths+"</p><p>"+(Tt[n.side].summary?.(n)??Tt[n.side].resource+"收入 "+Math.floor(n.income))+"</p>"+t_()+Zt("again","再战一次","gold")+Zt("menu","返回部署")+Zt("review","查看战场"))}function i_(){xa(),X=null,Br(),he("#battle").hidden=!0,he("#menu").hidden=!1,Kh()}async function H1(n){if(!Oc){Oc=!0,window.loadingScreen("正在准备战场…",V1?null:0),Br(),he("#error").textContent="正在装载断潮港…";try{V1||(await Hy(t=>window.loadingScreen("战场贴图　"+t+" / 12",Math.round(t/12*84))),F1(z0),V1=!0),pa=null,Fs=null,X=n,Fe=X.teams[0].side,Ns=X.teams[1].side,he("#menu").hidden=!0,he("#battle").hidden=!1,he("#error").textContent="",document.body.style.setProperty("--hue",Tt[Fe].hue),ot={ids:[],marker:null},Xn(),Xh=-1,X1=X.clock,V0=1,Wh=0,ga=0,window.loadingScreen("正在绘制首帧…",97),await Dc(),qy(n),Pi([bi(X)]),Y1(),z1(X,ot,performance.now()/1e3),jh=performance.now(),Yy(n),window.loadingScreen("战场就绪",100),await Dc(),window.loadingScreen(""),xa(),Bc()}catch(t){console.error(t),X=null,i_(),window.loadingScreen(/webgl|context/i.test(t.message)?"无法开启 3D 画面，请用支持 WebGL 2 的浏览器。":/decode|image/i.test(t.message)?"贴图未能载入，请检查网络后重试。":"战场初始化失败，可重新加载。",null,!0),he("#error").innerHTML='战区未能载入，请重试或<a href="https://outbreak.mission-july.com/classic/">打开经典版</a>'}finally{Oc=!1}}}function J1(n){let t=ts(X,0,n);if(t)return Xe(t);if(pa=k0(n),n.house)ga=0,Xn(),ot.plan=n,ot.cursor=ac(X,0,n),ot.cursor&&(Math.abs(ot.cursor.x-ht.x)>ht.dx-2||Math.abs(ot.cursor.y-ht.y)>ht.dy-2)&&$i(ot.cursor);else{let e=Qo(X,0,n,ot.ids[0]);if(e)return Xe(e);let i=Si(X,X.teams[0].lastFactory);i&&Pi([i]),Xe(n.name+" 已加入队列"),q0(810,.15)}Ao=!0}function r_(n){if(!ot.plan||!n)return;let t=lh(X,0,ot.plan,n);if(t){Xe(t),ot.cursor=n;return}Pi([X.all.at(-1)]),q0(178,.28,.09,!0),Xe("施工开始"),he("#tip").hidden=!0}function X0(n){if(Ao=!0,n==="mute"){Us=!Us,B0("mute",Us),Bc();return}if(n==="close"){if(X?.won!=null){Br();return}Br();return}if(!X&&(n==="morphPit"||n==="morphForge"))return e_(n==="morphPit"?"2pit":"2forge");if(!X&&n==="morphSide")return Br(),Fe=2,Kh();if(n.startsWith("side"))return Fe=+n.slice(4),Kh();if(n.startsWith("pair"))return h6(n.slice(4));if(n==="toggleBase")return H0(he("#detail .showcase").dataset.unit,0,he("#detail .showroom").dataset.initial!=="true");if(n==="preview"||n==="damaged"){let e=he("#detail .showcase").dataset.unit;return n==="damaged"?H0(e,Number(he("#detail .showroom").dataset.damage)?0:2,!1):kc?Yh(mt[e].side,e):H0(e)}if(n.startsWith("atlas"))return Yh(n.length===5?Fe:Number(n.slice(5)));if(n.startsWith("info"))return Yh(mt[n.slice(4)].side,n.slice(4),kc);if(n==="resume")return pr("继续作战",n_());if(n==="start"&&ks("auto"))return pr("开始新战局？","<p>将覆盖自动存档。手动存档保持不变。</p>"+Zt("new","确认进入","gold")+Zt("close","取消"));if(n==="start"||n==="new")return H1(Wp(Fe,Ns,he("#level").selectedIndex));if(n.startsWith("load")){let e=ks(n.slice(4));if(e?.version===3)try{return H1(cx(e))}catch(i){return pr("无法读档",i.message)}return pr("无法读档","此存档不可用。")}if(!X)return;if(X.won!==null&&!["menu","again","review","pause","home","in","out"].includes(n))return q1();if(n.startsWith("dept-")){Xn(),ga=0,pa=Number(n.slice(5));return}if(n==="drag"||n==="edges"){Fs=null,Xn(),n==="drag"?(G0=!G0,B0("dragMap",G0),Xe(G0?"左键拖动地图 · 点框选可临时选兵":"左键拖框选兵 · 右键拖动地图")):(ma=!ma,B0("edgeScroll",ma),Xe(ma?"边缘卷屏已开启":"边缘卷屏已关闭"));return}if(n.startsWith("role-")){let e=ot.roster||ot.ids,i=n1(X,e),r=n.slice(5);r==="all"||r===ot.role?Pi([...i.values()].flat()):i.has(r)&&(Pi(i.get(r)),ot.roster=e,ot.role=r);return}let t=Ii()[0];switch(n){case"defense":return c6();case"intercept":return f6();case"outpost":{let e=uc(X);Br(),Xn(),e&&($i(e.station),Xe("地面部队在金圈内独守 6 秒"));return}case"next":return Qy();case"unpin":delete X.teams[0].track,mr.open&&Br();return;case"pause":return X.won===null?Fc():q1();case"menu":return i_();case"save":{let e=xa("manual");Fc(),mr.querySelector("h2").textContent=e?"已保存手动进度":"保存失败";break}case"restart":return pr("确认重新开始？","<p>将替换当前战局和自动存档。</p>"+Zt("again","重新部署","gold")+Zt("close","取消"));case"again":return H1(Wp(Fe,Ns,X.difficulty));case"review":Br();return;case"grade":return z0=(z0+1)%3,F1(z0),B0("quality",z0),Fc();case"rate":return V0=V0===1?1.5:V0===1.5?.75:1,Fc();case"deploy":Jg(X)&&(q0(126,.47,.16,!0),$i(Ie[0]),xa());break;case"home":$i(bi(X)||Ie[0]);break;case"all":Pi(Xi(X)),ot.ids.length||Xe("暂无作战部队");break;case"box":ga=0,Xn(),ot.boxMode=!0;break;case"lanes":{let e=Ii().filter(r=>ut(r).speed&&!ut(r).miner).length,i=e||Xi(X).length;return pr("选择进攻路线",'<div class="march"><small>'+(e?"已选部队":"全体作战单位")+"　× "+i+"</small><h3>北桥　/　迂回截援</h3><p>夺北站侦察敌方桥头 10 秒。地面部队独占敌方补给站 2 秒，拆掉正面屏障、出兵减半，持续 24 秒。"+(Ns===0?"拦截矿车，让敌军买不起增援。":"从背面威胁生产线。抵达矿区后自行选择目标。")+"</p>"+Zt("northRaid","抢北站 → 断援 → 袭矿")+"<h3>南桥　/　正面攻坚</h3><p>先占南站，每秒增收 7，再攻敌方核心。正面屏障拦截枪炮、激光和导弹。用榴弹绕过屏障，或等北路断援后进攻。</p>"+Zt("southRaid","占南站 → 攻核心","gold")+"<p>地面部队会停下占站，飞机直接穿越。先框选一队再下令即可分兵。"+(i?"点「进攻」也可以随时自定目标。":"请先生产作战单位。")+"</p></div>")}case"northRaid":case"southRaid":{let e=Ii().filter(i=>ut(i).speed&&!ut(i).miner);if(e.length||(e=Xi(X)),Br(),!Kg(X,e,n==="northRaid"))return Xe("请先生产作战单位");Pi(e),Xe(n==="northRaid"?"北桥绕袭 · 侦察、断援、袭矿":"南桥攻坚 · 夺站后突进核心");return}case"go":if(Ii().some(e=>ut(e).speed)||Pi(Xi(X)),!ot.ids.length)return Xe("需要先生产作战单位");Xn(),ga=0,ot.go=!0;break;case"cry":{let e=jp(X,0,t);e?Xe(e):(Z1(),Xe("已解除范围内减速 · 奔袭 4 秒"));return}case"hold":case"stop":Fn(X,Ii(),n),Xe(n==="stop"?"已停止":"原地驻守");break;case"in":case"out":Gh(n==="in"?1.24:.806);break;case"danger":$i(X.danger||X.posts[1]);break;case"cancel":Xn();break;case"auto":{let e=ac(X,0,ot.plan);e?r_(e):Xe("推荐位置已满，请在战场空地选址");break}case"repair":t&&(t.repair=!t.repair);break;case"sell":t&&($g(X,t),Pi([]));break;case"disarm":delete X.teams[0].ambush,Xe("预设已解除，未消耗燃烧弹");return;case"standby":case"line":if(X.teams[0].lineReady>X.clock)return Xe("燃烧弹尚未补充");if(!xn(X).on)return Xe("先恢复电网");Xn(),ot.skill=n;break;case"skill":Xn(),ot.skill=!0;break;default:if(n.startsWith("track")){let e=mt[n.slice(5)];t1(X,e)&&(Br(),Xn(),Xe("追踪目标 · "+e.name));return}n.startsWith("buy")&&J1(mt[n.slice(3)]),n.startsWith("refund")&&t&&qp(X,t,+n.slice(6))}}document.addEventListener("click",n=>{let t=n.target.closest("[data-action]");t&&!Oc&&X0(t.dataset.action)});mr.addEventListener("cancel",n=>{n.preventDefault(),X0("close")});function ms(n,t){let e=he(n);e._html!==t&&(e.innerHTML=t,e._html=t)}function Y1(){let n=xn(X),t=n.team,e=X.teams[1],i=Tt[Fe],r=e1(X,n),s=Ii()[0],o=ot.skill||ot.plan||ot.go||ot.boxMode,a=C=>"<b>"+C+"</b>";ms("#metrics",Og(n).map(C=>'<span class="'+(C.alert?"alert":"")+'">'+C.name+" "+a(C.value)+(C.max==null?"":"/"+C.max)+"</span>").join("")+"<span>"+W0(X.clock)+"</span>"),ms("#identity","<b>"+i.name+"</b><small>"+i.code+" / 07</small>"),u6(n,r,o);let l=he("#departments"),f=n.have.has("hq");l.hidden=!f;let c=Er[Fe].filter(C=>cc(C,n)),u=r.d&&k0(r.d),h=pa??u??0;if(f){let C=Fe===2?["巢区","尸群","巨兽"]:["建筑","防御","步兵",Fe===1?"机动":"载具"];l.children.length!==C.length&&l.replaceChildren(...C.map(()=>document.createElement("button"))),C.forEach((L,U)=>{let O=Fe===2&&U?U+1:U,F=c.filter(Z=>k0(Z)===O),W=F.some(Z=>ra(X,n,Z)),G=l.children[U],j=L+(W?" •":O===u?" ◂":"");G.dataset.action="dept-"+O,G.className=h===O?"on":F.length?"":"locked",G.setAttribute("aria-pressed",String(h===O)),G.textContent!==j&&(G.textContent=j)})}for(let[C,L]of[["drag",G0],["edges",ma],["box",ot.boxMode],["go",ot.go]]){let U=he('[data-action="'+C+'"]');U.classList.toggle("on",!!L),U.setAttribute("aria-pressed",!!L)}let d=Tt[e.side].swarm,p=Math.ceil(d?e.firstWave-X.clock-1e-7:e.attack-X.clock),m=X.started&&X.clock<13&&X.won===null&&!o;ms("#objective",m?(Number.isFinite(p)?(d?"首波尸潮最快 ":"敌军预计出击 ")+W0(p)+" 后":"尸潮集结中断")+"<br>北站扩大视野，南站每秒多收 2。":"");let x=X.started?c.filter(C=>k0(C)===h):[mt[Fe+"hq"]],g=x.map(C=>{let L=ra(X,n,C),U=L?.count||0,O=L?.remaining||0,F=ts(X,0,C,n),W=!X.started;return'<button data-id="'+C.id+'" data-action="'+(W?"deploy":"buy"+C.id)+'" class="card '+(W?"big on":(F?"dim ":"")+(r.d===C&&!r.busy?"on":""))+'">'+Os(C)+'<div class="text">'+(W?i.deploy:C.name)+"<small><span>"+(W?"开始行动　→":"◆ "+C.cost)+"</span><span>"+C.time+"s</span></small></div>"+(U?"<i>× "+U+" · "+(Si(X,L.unit)?.q[0]?.blocked?"受阻":L.seconds+"s")+'</i><u style="width:'+Math.round((1-O/C.time)*100)+'%"></u>':r.d===C&&!W?"<i>下一步</i>":"")+"</button>"}).join("");if(!x.length&&X.started&&bi(X)&&(g="<p>核心正在展开 · "+Math.ceil(bi(X).build)+" 秒</p>"),!x.length&&f){let C=Er[Fe].find(L=>L.key!=="hq"&&k0(L)===h);g=C?'<div class="lockedCard">'+C.name+" · 尚未解锁<br>需要"+d0(C,n).join("、")+Zt("info"+C.id,"查看解锁路径")+"</div>":""}let y=he("#cards").dataset.next!==r.d?.id,v=he("#cards"),M=x.map(C=>C.id).join();if(!x.length||v.dataset.batch!==M)v.dataset.batch=M,ms("#cards",g);else if(v._html!==g){let C=document.createElement("template");C.innerHTML=g;for(let[L,U]of Array.from(v.children).entries()){let O=C.content.children[L];U.className=O.className,U.innerHTML!==O.innerHTML&&U.replaceChildren(...O.childNodes)}v._html=g}if(pa!==null&&r.d&&y&&!o&&!r.busy&&k0(r.d)!==pa&&c.includes(r.d)&&(pa=null,Ao=!0),y&&r.d){he("#cards").dataset.next=r.d.id;let C=he("#cards .on");C&&C.scrollIntoView({block:"nearest",inline:"nearest"})}let T="";if(X.started&&Re(bi(X))&&!ot.plan&&!o&&x.length<=3&&innerHeight>620&&innerWidth>950&&(T='<div class="tactics"><small>战术提示</small><p>'+(["点建筑卡后在空地放置，或选推荐位置。点「分路」夺南站增收，或绕北桥断援。","用富余电力制造算力，保持供电可让部队脱战回盾。用无人机越过河道。","让行尸驻留南站 6 秒，夺取前线兵源。狂躁达到 60 后，从离目标最近的巢区发起奔袭。"][Fe]||i.tag)+"</p></div>"),s){let C=ut(s);if(T+=Ii().length>1?"已选择 "+Ii().length+" 个单位":(s.sleep?i.seed:C.name)+"　"+Math.ceil(s.hp)+" / "+s.max+(s.shield?"　盾 "+Math.ceil(s.shield):""),s.disease>X.clock&&(T+="　染疫 "+Math.ceil(s.disease-X.clock)+" 秒"),C.miner&&Ii().length===1&&(T+="<br>"+(s.dump?"卸货中":s.cargo?"满载返程":s.work?"装矿中 · "+Math.floor(Np(s)*100)+"%":"空载采集")),s.type==="2howl"&&Ii().length===1){let L=ch(X,s);T+="<br>"+(ze(X,s)?"尖啸失能":"覆盖 "+L.length+" · 减速 "+L.filter(U=>U.chill>0).length)+Zt("cry",s.nextCry>X.clock?"恢复 "+Math.ceil(s.nextCry-X.clock)+" 秒":"破冰奔袭 · 20 狂躁","gold")}s.type==="2runner"&&Ii().length===1&&(T+="<br>飞扑 · "+(s.leap?"已锁定落点":s.chill>0||ze(X,s)?"受阻":s.hold?"驻守中":s.nextLeap>X.clock?Math.ceil(s.nextLeap-X.clock)+" 秒":"就绪")),C.house&&Re(s)&&(s.type==="1tower"&&(T+="<br>"+(Zp(X,n,s)?"双塔联动":"过载放电")+" · "+(n.supply-n.load<18?"需要 18 余电":s.discharge>X.clock?Math.ceil(s.discharge-X.clock)+" 秒":"就绪")),s.type==="0tower"&&!n.have.has("plant")&&(T+="<br>装甲车间解锁燃烧封锁"),s.hp<s.max&&(T+=Zt("repair",s.repair?"停止修理":"维修")),C.key!=="hq"&&(T+=Zt("sell","拆除"))),s.q.length&&(T+="<br>"+(s.q[0]?.blocked?"出口受阻，请移开车间周围的部队<br>":"")+s.q.map((L,U)=>Zt("refund"+U,"× "+mt[L.type].name)).join("")),s.build&&C.key!=="hq"&&(T+=Zt("sell","取消施工"))}if(ot.roster||ot.ids.length>1){let C=n1(X,ot.roster||ot.ids);if(C.size>1||ot.roster&&C.size){let L=[...C.values()].reduce((F,W)=>F+W.length,0),U=ot.role?mt[ot.role].name+" · "+(C.get(ot.role)?.length||0):"已选 "+L+" 个单位",O=[...C].map(([F,W])=>{let G=mt[F];return'<button data-action="role-'+F+'" aria-pressed="'+(F===ot.role)+'" title="单选'+G.name+'">'+Os(G)+"<span>"+G.name+"</span><b>"+W.length+"</b></button>"}).join("");T='<div class="squadHead"><b>'+U+"</b>"+(ot.role?Zt("role-all","选回全队 "+L):"<span>点头像单选兵种</span>")+'</div><div class="squad">'+O+"</div>"+(ot.role&&s&&Ii().length===1?T:"")}}ms("#focus",T),ot.hoverRole=he("#focus .squad button:hover")?.dataset.action.slice(5);let S=Fe===0&&n.have.has("plant")&&n.have.has("tower");ms("#orders",(ot.plan?Zt("auto","推荐位置建造","gold"):"")+(ot.skill==="line"?Zt("standby","改为预设"):ot.skill==="standby"?Zt("line","改为手动"):"")+(t.ambush&&!o?Zt("disarm","撤伏"):"")+(o?Zt("cancel","取消"):(n.have.has(i.requires)?Zt("skill",i.skill+(t.ability>X.clock?" "+Math.ceil(t.ability-X.clock)+"s":i.skillCost?" "+i.skillCost:""),"on"):"")+(S?Zt("line","燃烧封锁"+(t.lineReady>X.clock?" "+Math.ceil(t.lineReady-X.clock)+"s":""),t.lineReady>X.clock?"":"fire-order"):"")+Zt("atlas","档案")));let _=fc(X,1,Ie[0]),b=Tt[e.side].swarm,E=b?ia(X):Math.ceil(e.attack-X.clock),w=!X.started||X.won!==null?"":E<=25&&E>0?(b?(_?.name||"东岸")+" · 第 "+(e.waves+1)+" 波尸潮":"敌军即将出击")+"　"+E+" 秒":b&&E<=0?(_?.name||"东岸")+"尸潮正在集结":"";E>25&&(Xh=-1),X.started&&b&&E<=18&&Xh!==e.waves&&(Xh=e.waves,_&&(X.danger=K(_.x,_.y)),Z1());let A=b&&X.started&&E<=25&&X.won===null;he("#warning").dataset.action=A?"defense":"danger";let R=X.logs.find(C=>C.warn&&X.clock-C.t<6);ms("#warning",A?w+"　防守方案 ›":R?.text||w),ms("#hint",performance.now()<ga?Jy:ot.plan?"点空地放置 · "+ot.plan.name:ot.skill?ot.skill==="standby"?"预设火带 · 3 个敌人进入虚线区时开火":ot.skill==="line"?"点击机枪堡圈内 · 横向燃烧 6.5 秒":"指定目标 · "+i.skill:ot.go?"点击战场或小地图进攻":ot.boxMode?"拖框选择部队":X.started?"":"点击「"+i.deploy+"」开始　·　现在可自由观察"),ms("#messages",X.logs.filter(C=>!C.warn&&X.clock-C.t<5).slice(0,2).map(C=>"<div>"+C.text+"</div>").join("")),Ao=!1,$y=jy}he("#cards").addEventListener("pointerover",n=>{let t=n.target.closest("[data-id]");if(!t||n.pointerType==="touch")return;let e=mt[t.dataset.id],i=ts(X,0,e);he("#tip").innerHTML=j1(e)+(i&&X.started?'<p class="alert">'+i+"</p>":""),he("#tip").hidden=!1});he("#cards").onpointerleave=()=>he("#tip").hidden=!0;he("#cards").onclick=()=>he("#tip").hidden=!0;function zc(n,t=zr){let e=t.getBoundingClientRect();return K(n.clientX-e.left,n.clientY-e.top)}var Ds=new Map,kn,Zh,W1;function s_(n,t=!1,e=!1,i=!1){let r=i?n:Ls(n),s=i?null:Wy(X,n),o=Ii();if(t&&(ot.plan||ot.skill||ot.boxMode||ot.go))return Xn();if(X.won===null){if(ot.plan)return r_(r);if(ot.skill){let a=ot.skill==="line"||ot.skill==="standby"?sx(X,0,r,ot.skill==="standby"):h0(X,0,r);if(!a&&ot.skill==="standby"&&Xe("火带已预设 · 等待敌群"),a)return Xe(a);Tt[Fe].swarm&&Z1(),Xn()}else if(!t&&s&&!s.team&&!ot.go){let a=W1?.id===s.id&&performance.now()-W1.time<345;W1={id:s.id,time:performance.now()},Pi(a?ta(X).filter(l=>l.type===s.type):e?[...o,s]:[s]);return}else if(o.length&&X.started){let a=s?.team===1?s:null;Fn(X,o,a?"focus":t?"move":"attack",a||r,a,e),q0(330,.1),Xn()}else{Pi([]);return}ot.marker={...r,t:performance.now()/1e3}}}zr.oncontextmenu=n=>n.preventDefault();zr.onpointerdown=n=>{n.isTrusted&&zr.setPointerCapture(n.pointerId),Fs=null;let t=zc(n);if(Ds.set(n.pointerId,t),Ds.size===2){Zh=gt(...Ds.values()),kn=null,ot.box=null;return}kn={a:t,last:t,pan:!ot.boxMode&&(n.pointerType==="touch"||n.button!==0||n.altKey||G0),right:n.button===2,middle:n.button===1}};zr.onpointermove=n=>{let t=zc(n);if(Fs=n.pointerType==="mouse"&&!kn&&ma?t:null,Ds.has(n.pointerId)&&Ds.set(n.pointerId,t),Ds.size===2){let[e,i]=Ds.values(),r=gt(e,i);r&&Zh&&Gh(r/Zh,K((e.x+i.x)/2,(e.y+i.y)/2)),Zh=r;return}if((ot.plan||ot.skill)&&(ot.cursor=Ls(t)),!(!kn||gt(kn.a,t)<6&&!kn.moved)){if(kn.moved=!0,kn.pan){let e=Ls(kn.last),i=Ls(t);$i(K(ht.x+e.x-i.x,ht.y+e.y-i.y))}else ot.box={a:kn.a,b:t};kn.last=t}};zr.onpointerup=n=>{if(Ds.delete(n.pointerId),!!kn){if(ot.box){let{a:t,b:e}=ot.box,i=ta(X).filter(r=>{let s=Gt(r,ut(r).fly?2:.5);return!ut(r).house&&(s.x-t.x)*(s.x-e.x)<=0&&(s.y-t.y)*(s.y-e.y)<=0});Pi(n.shiftKey?Ii().concat(i):i)}else!kn.moved&&!kn.middle&&s_(zc(n),kn.right,n.shiftKey);kn=null}};zr.onpointerleave=()=>Fs=null;zr.onpointercancel=n=>{Ds.delete(n.pointerId),kn=null,ot.box=null};zr.onwheel=n=>{n.preventDefault(),Gh(Math.exp(-n.deltaY*.0016),zc(n))};Uc.oncontextmenu=n=>n.preventDefault();Uc.onpointerdown=n=>{let t=zc(n,Uc),e=K(t.x/Uc.clientWidth*64,t.y/Uc.clientHeight*44);ot.skill||ot.go||n.button===2?s_(e,n.button===2,n.shiftKey,!0):$i(e)};window.addEventListener("keydown",n=>{if(!X||mr.open)return;let t=n.key.toLowerCase();if(t==="escape"){ot.plan||ot.go||ot.skill||ot.boxMode?Xn():X0("pause");return}if((t.startsWith("arrow")||["w","a","s","d"].includes(t))&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.preventDefault(),Qi.add(t);return}if(n.repeat)return;if(/^\d$/.test(t)){n.preventDefault(),n.ctrlKey||n.metaKey?(X.groups[t]=ot.ids.slice(),Xe("已保存编队 "+t)):Pi((X.groups[t]||[]).map(i=>Si(X,i)).filter(Boolean));return}if(t===" "&&n.target.matches?.("button:focus-visible"))return;let e={f:"all",h:"home",q:"go",g:"hold",x:"stop"," ":"danger","=":"in","-":"out",p:"pause"}[t];e&&(n.preventDefault(),X0(e))});window.onkeyup=n=>Qi.delete(n.key.toLowerCase());window.onblur=()=>{Qi.clear(),Fs=null};document.addEventListener("visibilitychange",()=>{document.hidden&&X?.won===null&&!mr.open&&Fc()});window.addEventListener("pagehide",()=>xa());function o_(n){requestAnimationFrame(o_),jy=n;let t=Math.min(.16,(n-jh)/1e3);if(jh=n,!X||mr.open||document.hidden||Oc)return;let e=t*665;if(ma&&Fs&&!kn&&!ot.plan&&!ot.boxMode&&!ot.skill&&!ot.go){let i=(o,a)=>o<18?-(18-o)/18:o>a-18?(o-a+18)/18:0,r=i(Fs.x,zr.clientWidth),s=i(Fs.y,zr.clientHeight);(r||s)&&k1(e*r,e*s)}if(Qi.size&&k1(e*((Qi.has("arrowright")||Qi.has("d"))-(Qi.has("arrowleft")||Qi.has("a"))),e*((Qi.has("arrowdown")||Qi.has("s"))-(Qi.has("arrowup")||Qi.has("w")))),X.won===null){for(Wh+=t*V0;Wh>=.05;)lx(X),Wh-=.05,X.frame&&X.frame%300===0&&X.won===null&&xa();X.won!==null&&(Y1(),q1());let i=X.fx.find(r=>r.t>X1&&X.known[xe(r)]===2);if(i){let r=["blast","missile","shell","lob"].includes(i.kind);q0(r?122:i.kind==="bite"?207:i.kind==="spawn"?830:520,r?.34:.127,r?.11:.031,i.kind!=="spawn"),X1=X.clock}}(Ao||n-$y>210)&&Y1(),z1(X,ot,n/1e3)}async function d6(){let n=[...new Set([...Tt.map(r=>r.atlas),"cover","reinforcements"])],t=Wc(3),e=1,i=()=>window.loadingScreen("加载入口资源　"+e+" / "+(n.length+1),Math.round(e/(n.length+1)*100));i();try{await Promise.all(n.map(async r=>{await t(()=>Hc(F0(r+".webp"))),e++,i()})),Kh(),window.loadingScreen(""),location.hash==="#hive"&&e_("2pit"),requestAnimationFrame(o_)}catch{window.loadingScreen("首页资源加载失败，请检查网络后重试。",null,!0)}}d6();})();
